import {type Workspace, WorkspaceConfig} from "models";
import {ApiService} from "services";
import {AppStore, PreferenceStore} from "stores";
import {WorkspaceSnapshotter} from "stores/Workspace/WorkspaceSnapshotter";

/** The copy of the session that a browser tab keeps. */
export interface AutosavedSession {
    /** When the copy was saved, in milliseconds since the epoch. */
    savedAt: number;
    /** The address that CARTA was opened with. See {@link SessionAutosave.address}. */
    address: string;
    workspace: Workspace;
}

/**
 * Keeps a copy of the session as a workspace, so that it can be restored after the page reloads.
 *
 * A browser can discard a tab in the background and load it again when the user returns, without
 * asking. The session is in the memory of the page only, so it would be lost.
 *
 * The copy is in the session storage, which belongs to one tab. It survives a reload and going back
 * to the page, and the browser removes it when the user closes the tab. So the tabs do not change
 * each other's copies, and the copies are not in the list of saved workspaces.
 */
export class SessionAutosave {
    public static readonly STORAGE_KEY = "autosavedSession";
    /** The shortest time between two saves by the timer, in milliseconds. */
    public static readonly INTERVAL = 30_000;
    /**
     * The timer waits at least this many times as long as the last save took. Then a session that is
     * slow to save, such as one with a large online catalog, spends at most 1% of the time on it.
     */
    private static readonly MinWaitFactor = 100;

    private timer: ReturnType<typeof setTimeout> | undefined;
    private isStarted = false;
    /** Whether this page had an image open at a save. */
    private hasHadImages = false;
    private hasWarned = false;

    /**
     * The address of the page, without the token. The backend makes a new token each time it starts.
     * A copy is offered only at the address it was saved at, because the user can open other files in
     * the same tab with another address. A window that CARTA opens also starts with the copy of the
     * tab that opened it.
     */
    private static get address(): string {
        const url = new URL(window.location.href);
        url.searchParams.delete("token");
        return `${url.origin}${url.pathname}${url.search}`;
    }

    /** Returns the copy that this tab keeps for this address. Returns undefined when there is none that can be restored. */
    public static read(): AutosavedSession | undefined {
        try {
            const stored: AutosavedSession | null = JSON.parse(sessionStorage.getItem(SessionAutosave.STORAGE_KEY) ?? "null");
            if (!stored?.workspace || stored.address !== SessionAutosave.address) {
                return undefined;
            }
            const workspace = WorkspaceConfig.upgradeForRuntime(stored.workspace);
            return ApiService.isValidWorkspace(workspace) ? {...stored, workspace} : undefined;
        } catch (err) {
            console.error(err);
            return undefined;
        }
    }

    /**
     * Starts to save the session: at an interval, when the tab is hidden, and when the page is left.
     * A browser discards only a tab that is hidden, so the copy is then up to date.
     */
    public start(): void {
        if (this.isStarted) {
            return;
        }
        this.isStarted = true;
        document.addEventListener("visibilitychange", this.onVisibilityChange);
        window.addEventListener("pagehide", this.save);
        this.schedule(SessionAutosave.INTERVAL);
    }

    public stop(): void {
        this.isStarted = false;
        clearTimeout(this.timer);
        document.removeEventListener("visibilitychange", this.onVisibilityChange);
        window.removeEventListener("pagehide", this.save);
    }

    /**
     * Saves the session now. Keeps the last copy when the session cannot be saved now, such as while
     * an animation plays or a file loads.
     */
    public save = (): void => {
        const appStore = AppStore.Instance;
        if (appStore.sessionCaptureBlocker) {
            return;
        }
        try {
            if (!appStore.frames.length) {
                // The user closed the images, so there is nothing to restore. When this page has had no
                // image yet, the copy is from before the reload, and the user can still want it.
                if (this.hasHadImages) {
                    sessionStorage.removeItem(SessionAutosave.STORAGE_KEY);
                }
                return;
            }
            this.hasHadImages = true;

            const {workspace} = new WorkspaceSnapshotter().capture();
            // Keep these values only when they are from a workspace that the user opened. Otherwise a
            // restore would use them instead of the preferences of the user.
            if (!PreferenceStore.Instance.hasSessionPreferences) {
                delete workspace.preferences;
            }
            // Keep which saved workspace is open, so that it can still be shared.
            const activeWorkspace = appStore.activeWorkspace;
            const session: AutosavedSession = {savedAt: Date.now(), address: SessionAutosave.address, workspace: {...workspace, id: activeWorkspace?.id, name: activeWorkspace?.name, editable: activeWorkspace?.editable}};
            sessionStorage.setItem(SessionAutosave.STORAGE_KEY, JSON.stringify(session));
            this.hasWarned = false;
        } catch (err) {
            // The storage can be full or disabled. Warn once, not at every save.
            console.error(err);
            if (!this.hasWarned) {
                this.hasWarned = true;
                appStore.logStore.addWarning("Could not keep a copy of the session in the browser. The latest changes cannot be restored if the page reloads.", ["workspace"]);
            }
        }
    };

    private schedule(delay: number): void {
        this.timer = setTimeout(() => {
            const start = performance.now();
            this.save();
            this.schedule(Math.max(SessionAutosave.INTERVAL, (performance.now() - start) * SessionAutosave.MinWaitFactor));
        }, delay);
    }

    private onVisibilityChange = (): void => {
        if (document.visibilityState === "hidden") {
            this.save();
        }
    };
}
