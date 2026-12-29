import {Actions, type TabNode} from "flexlayout-react";
import type {AppStore, WidgetConfig} from "stores";

import {ScriptingError} from "./ScriptingJob";

/** What a script reads about an open widget. */
export interface ScriptingWidget {
    id: string;
    /** The type, such as "spatial-profiler". */
    type: string;
    title: string;
    /** Where the widget is: in the layout, above it, or in a browser window of its own. */
    place: "docked" | "floating" | "window";
}

export interface ShowWidgetOptions {
    /** Opens another widget, also when one of this type is open. */
    isNew?: boolean;
}

/** The panels that belong to another widget, or that stand for a widget that could not be made. */
const HIDDEN_TYPES = ["floating-settings", "placeholder"];

function idOf(widget: WidgetConfig): string {
    return widget.componentId || widget.id;
}

function dockedTabs({layoutStore}: AppStore): TabNode[] {
    const tabs: TabNode[] = [];
    layoutStore.layoutModel?.visitNodes(node => {
        if (node.getType() === "tab") {
            tabs.push(node as TabNode);
        }
    });
    return tabs;
}

/** Lists the open widgets: those of the layout first, then the floating ones. */
export function listWidgets(appStore: AppStore): ScriptingWidget[] {
    const docked = dockedTabs(appStore).map((tab): ScriptingWidget => ({id: tab.getId(), type: tab.getComponent() ?? "", title: tab.getName(), place: tab.isPoppedOut() ? "window" : "docked"}));
    const floating = appStore.widgetsStore.floatingWidgets.map((widget): ScriptingWidget => ({id: idOf(widget), type: widget.type, title: widget.title ?? "", place: "floating"}));
    return [...docked, ...floating].filter(({type}) => !HIDDEN_TYPES.includes(type));
}

/** Selects the tab of an open widget, or brings it above the other floating widgets. */
export function revealWidget(appStore: AppStore, {id, place}: ScriptingWidget): void {
    if (place === "floating") {
        appStore.zIndexManager.updateIndexOnSelect(id);
    } else {
        appStore.layoutStore.layoutModel?.doAction(Actions.selectTab(id));
    }
}

/**
 * Shows a widget: selects its tab, brings it above the other floating widgets, or opens a floating one when none is open.
 *
 * @throws A `ScriptingError` when CARTA cannot open a widget of this type.
 */
export function showWidget(appStore: AppStore, type: string, {isNew = false}: ShowWidgetOptions = {}): ScriptingWidget {
    const openWidgets = listWidgets(appStore);
    const existing = isNew ? undefined : openWidgets.find(widget => widget.type === type);
    if (existing) {
        revealWidget(appStore, existing);
        return existing;
    }
    const entries = [...appStore.widgetsStore.CARTAWidgets.values()];
    const entry = entries.find(({widgetConfig}) => widgetConfig.type === type);
    if (!entry) {
        const types = entries.map(({widgetConfig}) => widgetConfig.type).sort();
        throw new ScriptingError("unknown_widget", `CARTA cannot open a widget of the type "${type}". The types are: ${types.join(", ")}`, "type");
    }
    entry.onClick();
    const opened = listWidgets(appStore).find(({id}) => !openWidgets.some(widget => widget.id === id));
    if (!opened) {
        throw new ScriptingError("request_failed", `The widget "${type}" did not open`);
    }
    return opened;
}

/**
 * Closes a widget, as its close button does.
 *
 * @throws A `ScriptingError` when no such widget is open, or when it cannot be closed.
 */
export function closeWidget(appStore: AppStore, id: string): void {
    const widget = listWidgets(appStore).find(other => other.id === id);
    if (!widget) {
        throw new ScriptingError("unknown_widget", `No widget with the ID "${id}" is open`);
    }
    const {widgetsStore, layoutStore} = appStore;
    if (widget.place === "floating") {
        const config = widgetsStore.floatingWidgets.find(other => idOf(other) === id);
        if (config) {
            widgetsStore.closeFloatingWidget(config);
        }
        return;
    }
    if (
        !dockedTabs(appStore)
            .find(tab => tab.getId() === id)
            ?.isEnableClose()
    ) {
        throw new ScriptingError("widget_not_closable", `The widget "${id}" cannot be closed`);
    }
    if (widget.place === "window") {
        throw new ScriptingError("widget_not_closable", `The widget "${id}" is in a window of its own. Close the window first`);
    }
    // The layout component also gives each action of the user to `onAction`, which cleans up.
    const action = widgetsStore.onAction(Actions.deleteTab(id));
    if (action) {
        layoutStore.layoutModel?.doAction(action);
    }
}
