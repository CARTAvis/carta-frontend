import {Actions, type TabNode} from "flexlayout-react";
import {runInAction} from "mobx";

import {type AppStore} from "stores";
import {type WidgetConfig} from "stores/Widgets/WidgetsStore";

import {ScriptingError} from "./ScriptingJob";

/** Where a widget is: in the layout of the main window, floating over it, or in its own browser window. */
export type ScriptingWidgetPlace = "docked" | "floating" | "window";

/** An open widget. */
export interface ScriptingWidget {
    /** The ID, such as "stats-0". It is unique among the open widgets. */
    id: string;
    /** The type, such as "stats". */
    type: string;
    title: string;
    place: ScriptingWidgetPlace;
}

export interface ShowWidgetOptions {
    /** Where to show the widget. When it is left out, an open widget stays where it is and a new one is floating. */
    place?: "floating" | "window";
    /** Whether to open a new widget when one of the type is already open. The default is false. */
    isNew?: boolean;
}

/** The types of the parts of the layout that are not widgets of their own. */
const HIDDEN_TYPES = ["placeholder", "floating-settings"];
const IMAGE_VIEW = "image-view";

/** How long to wait for the browser to open a window, in milliseconds. */
const WINDOW_TIMEOUT_MS = 5000;
const WINDOW_CHECK_MS = 50;

/** The open widgets, as scripts list, show and close them. The settings panels of the widgets are left out. */
export class ScriptingWidgets {
    constructor(private readonly appStore: AppStore) {}

    list = (): ScriptingWidget[] => [...this.tabs().map(ScriptingWidgets.widgetOfTab), ...this.floatingConfigs().map(ScriptingWidgets.widgetOfConfig)];

    show = async (type: string, options: ShowWidgetOptions = {}): Promise<ScriptingWidget> => {
        const {place, isNew = false} = options ?? {};
        if (place !== undefined && place !== "floating" && place !== "window") {
            throw new ScriptingError("invalid_settings", 'The place must be "floating" or "window"');
        }
        if (this.appStore.isLoadingWorkspace) {
            throw new ScriptingError("workspace_loading", "A workspace is loading");
        }
        if (type === IMAGE_VIEW && (place === "floating" || isNew)) {
            throw new ScriptingError("invalid_settings", "There is one image viewer. It can be docked or in its own window, but not floating");
        }
        const open = isNew ? undefined : this.list().find(widget => widget.type === type);
        const id = open?.id ?? this.open(type);
        if (place === "window") {
            await this.moveToWindow(id);
        } else if (place === "floating") {
            this.moveToFloating(id);
        }
        this.bringToFront(id);
        return this.widgetOf(id);
    };

    close = (id: string) => {
        const {type} = this.widgetOf(id);
        if (type === IMAGE_VIEW) {
            throw new ScriptingError("invalid_settings", "The image viewer cannot be closed");
        }
        const config = this.floatingConfigs().find(item => item.id === id);
        if (config) {
            this.appStore.widgetsStore.closeFloatingWidget(config);
        } else {
            this.doLayoutAction(Actions.deleteTab(id));
        }
    };

    /** Opens a new floating widget and returns its ID. */
    private open(type: string): string {
        const widgetsStore = this.appStore.widgetsStore;
        const entries = Array.from(widgetsStore.CARTAWidgets.values());
        const entry = entries.find(({widgetConfig}) => widgetConfig.type === type);
        if (!entry) {
            throw new ScriptingError("unknown_widget", `No widget of the type "${type}" is open, and it cannot be opened. These types can: ${entries.map(({widgetConfig}) => widgetConfig.type).join(", ")}`);
        }
        const before = new Set(widgetsStore.floatingWidgets.map(({id}) => id));
        entry.onClick();
        const added = this.floatingConfigs().find(config => config.type === type && !before.has(config.id));
        if (!added) {
            throw new ScriptingError("request_failed", `The widget "${type}" did not open`);
        }
        return added.id;
    }

    private async moveToWindow(id: string) {
        this.appStore.widgetsStore.popOutWidget(id);
        // The layout opens the window when it is drawn. It puts the widget back when the browser blocks the window.
        const end = Date.now() + WINDOW_TIMEOUT_MS;
        while (this.tab(id)?.isPoppedOut() && Date.now() < end) {
            if (this.tab(id)?.getLayout().getWindow()) {
                return;
            }
            await new Promise(resolve => setTimeout(resolve, WINDOW_CHECK_MS));
        }
        const widget = this.widgetOf(id);
        if (widget.place === "window") {
            this.closeWindow(id);
        }
        throw new ScriptingError("window_blocked", `The browser did not open a window for the widget ${id}. Ask the user to allow pop-ups for CARTA. The widget is ${this.widgetOf(id).place} in the main window`);
    }

    private moveToFloating(id: string) {
        if (this.tab(id)?.isPoppedOut()) {
            this.closeWindow(id);
        }
        const tab = this.tab(id);
        if (tab) {
            runInAction(() => this.appStore.widgetsStore.unpinWidget(tab));
        }
    }

    /** Closes the window of a widget. The widget goes back to where it was before. */
    private closeWindow(id: string) {
        const layoutId = this.tab(id)?.getLayout().getLayoutId();
        if (layoutId) {
            this.doLayoutAction(Actions.closePopout(layoutId));
        }
    }

    private bringToFront(id: string) {
        const config = this.floatingConfigs().find(item => item.id === id);
        const tab = this.tab(id);
        if (config) {
            this.appStore.zIndexManager.updateIndexOnSelect(config.componentId || config.id);
        } else if (tab) {
            if (!tab.isSelected()) {
                this.doLayoutAction(Actions.selectTab(id));
            }
            if (tab.isPoppedOut()) {
                tab.getLayout().getWindow()?.focus();
            }
        }
    }

    /** Runs an action as the FlexLayout component does: the widgets store can replace or refuse it. */
    private doLayoutAction(action: ReturnType<typeof Actions.deleteTab>) {
        const allowed = this.appStore.widgetsStore.onAction(action);
        if (allowed) {
            this.appStore.layoutStore.layoutModel?.doAction(allowed);
        }
    }

    private widgetOf(id: string): ScriptingWidget {
        const widget = this.list().find(item => item.id === id);
        if (!widget) {
            throw new ScriptingError("unknown_widget", `No widget with the ID "${id}" is open`);
        }
        return widget;
    }

    private tabs(): TabNode[] {
        const tabs: TabNode[] = [];
        this.appStore.layoutStore.layoutModel?.visitNodes(node => {
            if (node.getType() === "tab" && !HIDDEN_TYPES.includes((node as TabNode).getComponent() ?? "")) {
                tabs.push(node as TabNode);
            }
        });
        return tabs;
    }

    private tab(id: string): TabNode | undefined {
        return this.tabs().find(tab => tab.getId() === id);
    }

    private floatingConfigs(): WidgetConfig[] {
        return this.appStore.widgetsStore.floatingWidgets.filter(config => !HIDDEN_TYPES.includes(config.type));
    }

    private static widgetOfTab(this: void, tab: TabNode): ScriptingWidget {
        return {id: tab.getId(), type: tab.getComponent() ?? "", title: tab.getName(), place: tab.isPoppedOut() ? "window" : "docked"};
    }

    private static widgetOfConfig(this: void, {id, type, title}: WidgetConfig): ScriptingWidget {
        return {id, type, title: title ?? "", place: "floating"};
    }
}
