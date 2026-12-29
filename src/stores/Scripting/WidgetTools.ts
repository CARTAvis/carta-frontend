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
    /** Opens a new widget where the user would, above the layout, where it can cover the image. By default it is beside the image. */
    isFloating?: boolean;
}

export interface WidgetBounds {
    /** The top left corner, in pixels of the browser window */
    x?: number;
    y?: number;
    width?: number;
    height?: number;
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
export function showWidget(appStore: AppStore, type: string, {isNew = false, isFloating = false}: ShowWidgetOptions = {}): ScriptingWidget {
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
    return isFloating ? opened : placeBesideImage(appStore, opened);
}

/** @throws A `ScriptingError` when no such widget is open. */
function widgetOf(appStore: AppStore, id: string): ScriptingWidget {
    const widget = listWidgets(appStore).find(other => other.id === id);
    if (!widget) {
        throw new ScriptingError("unknown_widget", `No widget with the ID "${id}" is open`);
    }
    return widget;
}

/**
 * Makes a floating widget a tab of the largest panel without the image. Its ID can change. Does nothing with a widget that is docked.
 *
 * @throws A `ScriptingError` when no such widget is open, or when it is in a browser window of its own.
 */
export function dockWidget(appStore: AppStore, id: string): ScriptingWidget {
    const {widgetsStore} = appStore;
    const widget = widgetOf(appStore, id);
    if (widget.place === "window") {
        throw new ScriptingError("widget_not_movable", `The widget "${id}" is in a window of its own`);
    }
    const config = widgetsStore.floatingWidgets.find(other => idOf(other) === id);
    if (!config) {
        return widget;
    }
    widgetsStore.dockFloatingWidget(config);
    return placedWidgetOf(appStore, config);
}

/** Returns a widget after it has moved. A docked widget has the ID of its store, and a floating one can have another ID. */
function placedWidgetOf(appStore: AppStore, config: WidgetConfig): ScriptingWidget {
    return widgetOf(appStore, appStore.widgetsStore.floatingWidgets.includes(config) ? idOf(config) : config.id);
}

/** Moves a new floating widget to where it does not cover the image: into the layout, or over the other panels. Its ID can change. */
export function placeBesideImage(appStore: AppStore, widget: ScriptingWidget): ScriptingWidget {
    const {widgetsStore} = appStore;
    const config = widgetsStore.floatingWidgets.find(other => idOf(other) === widget.id);
    if (!config) {
        return widget;
    }
    widgetsStore.placeBesideImage(config);
    return placedWidgetOf(appStore, config);
}

/**
 * Moves or resizes a floating widget. A docked one floats first, and its ID can change. The widget stays in the window, and is not made
 * smaller than its smallest size.
 *
 * @throws A `ScriptingError` when no such widget is open, when it cannot float, or when a value is not valid.
 */
export function moveWidget(appStore: AppStore, id: string, bounds: WidgetBounds): ScriptingWidget {
    const {widgetsStore} = appStore;
    for (const name of ["x", "y", "width", "height"] as const) {
        const value = bounds?.[name];
        if (value !== undefined && !(Number.isFinite(value) && value >= 0)) {
            throw new ScriptingError("invalid_settings", `${name} must be a number of at least 0`, `bounds.${name}`);
        }
    }
    const widget = widgetOf(appStore, id);
    if (widget.place !== "floating") {
        const tab = widget.place === "docked" && widget.type !== "image-view" ? dockedTabs(appStore).find(node => node.getId() === id) : undefined;
        if (!tab) {
            throw new ScriptingError("widget_not_movable", `The widget "${id}" cannot float`);
        }
        widgetsStore.unpinWidget(tab);
    }
    const config = widgetsStore.floatingWidgets.find(other => other.id === id || other.componentId === id);
    if (!config) {
        throw new ScriptingError("request_failed", `The widget "${id}" does not float`);
    }
    const width = Math.min(Math.max(bounds.width ?? config.defaultWidth, config.minWidth), window.innerWidth);
    const height = Math.min(Math.max(bounds.height ?? config.defaultHeight, config.minHeight), window.innerHeight);
    config.setDefaultSize(width, height);
    config.setDefaultPosition(Math.min(bounds.x ?? config.defaultX ?? 0, window.innerWidth - width), Math.min(bounds.y ?? config.defaultY ?? 0, window.innerHeight - height));
    return widgetOf(appStore, idOf(config));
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
