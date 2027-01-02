import {deepEquals, type RJSFSchema, type UiSchema} from "@rjsf/utils";
import {cloneDeep, isEqual} from "lodash";
import {action, makeObservable, observable} from "mobx";

const HOST_ID_PREFIX = "custom-ui-";

/** The ID of the widget or dialog in CARTA. The prefix keeps the ID that a snippet picks apart from those of CARTA itself. */
export function toCustomUIHostId(id: string): string {
    return `${HOST_ID_PREFIX}${id}`;
}

export function fromCustomUIHostId(hostId: string): string {
    return hostId.slice(HOST_ID_PREFIX.length);
}

export interface CustomUIDefinitionInput {
    title?: string;
    width?: number;
    height?: number;
    // Declarative (RJSF) — present when schema is set
    schema?: RJSFSchema;
    uiSchema?: UiSchema;
    formData?: any;
    onChange?: (formData: any) => void;
    onSubmit?: (formData: any) => void;
    /** Draws `formData.plot` without a form around it. Set by `app.ui.plot`. */
    isPlot?: boolean;
    // Imperative escape hatch — present when render is set
    render?: (container: HTMLElement) => void | (() => void);
}

export interface CustomUIDefinition extends CustomUIDefinitionInput {
    id: string;
    surface: "widget" | "dialog";
    /** Changes when only functions in the data are new, such as a callback of a plot. A form does not see that as a change. */
    formKey: number;
}

export interface CustomUIHostHandlers {
    isShown: (id: string, surface: "widget" | "dialog") => boolean;
    floatWidget: (id: string, def: CustomUIDefinition) => void;
    renameWidget: (id: string, def: CustomUIDefinition) => void;
    closeWidget: (id: string) => void;
    openDialog: (id: string) => void;
    closeDialog: (id: string) => void;
}

/** Returned by {@link CustomUIStore.open}; lets a snippet drive and observe one open surface. Does nothing once that is closed. */
export interface CustomUIHandle {
    id: string;
    surface: "widget" | "dialog";
    /** Programmatically close this widget/dialog. */
    close: () => void;
    /**
     * Register a callback invoked when this widget/dialog is closed — by the user (the dialog's
     * close button / closing the floating widget), via `close()`, or by `unregister` while open.
     * Fires at most once per `open()` call; reopen to observe the next close. Replaces any
     * previously registered callback for this id.
     */
    onClose: (callback: () => void) => void;
}

export class CustomUIStore {
    private static staticInstance: CustomUIStore;

    public static get Instance() {
        if (!CustomUIStore.staticInstance) {
            CustomUIStore.staticInstance = new CustomUIStore();
        }
        return CustomUIStore.staticInstance;
    }

    @observable.shallow definitions = new Map<string, CustomUIDefinition>();

    private readonly cleanups = new Map<string, () => void>();
    private readonly closeCallbacks = new Map<string, () => void>();
    /** Ids currently shown (floated/open), with a token for each opening. Used to keep `open` idempotent, `onClose` once-per-open, and old handles away from a later opening. */
    private readonly openIds = new Map<string, symbol>();
    private handlers: CustomUIHostHandlers | null = null;

    private constructor() {
        makeObservable(this);
    }

    setHostHandlers = (handlers: CustomUIHostHandlers) => {
        this.handlers = handlers;
    };

    /** Registered by the imperative host so unregister/replace can tear the DOM content down. */
    setCleanup = (id: string, cleanup: () => void) => {
        this.cleanups.set(id, cleanup);
    };

    registerWidget = (id: string, def: CustomUIDefinitionInput) => this.register(id, "widget", def);
    registerDialog = (id: string, def: CustomUIDefinitionInput) => this.register(id, "dialog", def);

    @action private register(id: string, surface: "widget" | "dialog", input: CustomUIDefinitionInput) {
        const existing = this.definitions.get(id);
        this.runCleanup(id);
        let def: CustomUIDefinition = {...input, ...this.copyFormData(id, input.formData), id, surface};
        if (def.schema && def.render) {
            console.warn(`[customUI] "${id}" supplied both schema and render; using schema.`);
            def = {...def, render: undefined};
        }
        this.definitions.set(id, def);
        // Name collision: re-registering an existing id replaces it in place (idempotent). But if the
        // SURFACE changes (widget<->dialog) while the old one is open, close the old surface so it
        // isn't orphaned. This fires its onClose, which can already open the new one.
        if (existing && existing.surface !== surface) {
            this.closeOpenSurface(id, existing.surface);
        }
        // A dialog takes its title from the definition, but a widget or its tab has its own
        if (surface === "widget" && this.openIds.has(id)) {
            this.handlers?.renameWidget(id, def);
        }
    }

    open = (id: string): CustomUIHandle | undefined => {
        const def = this.definitions.get(id);
        if (!def) {
            return undefined;
        }
        // Idempotent: opening an already-open surface returns a fresh handle without floating/opening
        // a duplicate. A layout change earlier in the same snippet can have removed it, and the host reports
        // that only when the snippet ends.
        if (this.openIds.has(id) && this.handlers?.isShown(id, def.surface) === false) {
            this.notifyClosed(id);
        }
        if (!this.openIds.has(id)) {
            this.openIds.set(id, Symbol(id));
            if (def.surface === "widget") {
                this.handlers?.floatWidget(id, def);
            } else {
                this.handlers?.openDialog(id);
            }
        }
        return this.makeHandle(id, def.surface);
    };

    private makeHandle(id: string, surface: "widget" | "dialog"): CustomUIHandle {
        const opening = this.openIds.get(id);
        const isCurrent = () => opening !== undefined && this.openIds.get(id) === opening;
        return {
            id,
            surface,
            close: () => {
                if (isCurrent()) {
                    this.close(id);
                }
            },
            onClose: (callback: () => void) => {
                if (isCurrent()) {
                    this.closeCallbacks.set(id, callback);
                }
            }
        };
    }

    /**
     * Invoked by the host wiring layer (the AppStore close-detection reaction) when a surface is
     * closed by the USER. Fires the registered onClose callback once, then forgets it. No-op if the
     * id is not currently open (so it cannot double-fire). Not part of the snippet-facing facade.
     */
    notifyClosed = (id: string) => {
        if (!this.openIds.has(id)) {
            return;
        }
        this.openIds.delete(id);
        const callback = this.closeCallbacks.get(id);
        if (callback) {
            this.closeCallbacks.delete(id);
            try {
                callback();
            } catch (err) {
                console.error(`[customUI] onClose callback for "${id}" threw`, err);
            }
        }
    };

    close = (id: string) => {
        const def = this.definitions.get(id);
        if (!def) {
            return;
        }
        this.closeOpenSurface(id, def.surface);
    };

    /**
     * Ask the host to remove the surface, then fire its onClose (once, only if it was open), which can
     * open it again. The host closer is a no-op when the surface isn't shown, so this is safe to call
     * unconditionally.
     */
    private closeOpenSurface(id: string, surface: "widget" | "dialog") {
        const opening = this.openIds.get(id);
        if (surface === "widget") {
            this.handlers?.closeWidget(id);
        } else {
            this.handlers?.closeDialog(id);
        }
        // The host can have reported it already, and onClose can have opened it again
        if (this.openIds.get(id) === opening) {
            this.notifyClosed(id);
        }
    }

    @action update = (id: string, formData: any) => {
        const def = this.definitions.get(id);
        if (def) {
            this.definitions.set(id, {...def, ...this.copyFormData(id, formData)});
        }
    };

    /** Copies the data, so that a change that the snippet makes to its own object is seen as a change. */
    private copyFormData(id: string, formData: any) {
        const previous = this.definitions.get(id);
        const hasNewFunctions = deepEquals(previous?.formData, formData) && !isEqual(previous?.formData, formData);
        return {formData: cloneDeep(formData), formKey: (previous?.formKey ?? 0) + (hasNewFunctions ? 1 : 0)};
    }

    getData = (id: string): any => cloneDeep(this.definitions.get(id)?.formData);

    @action unregister = (id: string) => {
        const def = this.definitions.get(id);
        this.runCleanup(id);
        // Forget the definition first, so that onClose can't open it again without content
        this.definitions.delete(id);
        if (def) {
            this.closeOpenSurface(id, def.surface);
        }
    };

    @action clear = () => {
        for (const id of Array.from(this.definitions.keys())) {
            this.unregister(id);
        }
    };

    private runCleanup(id: string) {
        const cleanup = this.cleanups.get(id);
        if (cleanup) {
            try {
                cleanup();
            } catch (err) {
                console.error(`[customUI] cleanup for "${id}" threw`, err);
            }
            this.cleanups.delete(id);
        }
    }
}
