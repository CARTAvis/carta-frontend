import {type Mock, rs} from "@rstest/core";
import {Actions, Model, type TabNode} from "flexlayout-react";

import {FloatingObjzIndexManager} from "models/zindex/zindex";
import {AppStore, LayoutStore, ScriptingStore, WidgetsStore} from "stores";

describe("widgets of the scripting API", () => {
    let model: Model;
    let widgetsStore: WidgetsStore;
    let zIndexManager: FloatingObjzIndexManager;
    let store: ScriptingStore;
    const appStore = {isLoadingWorkspace: false} as Record<string, unknown>;
    const tab = (id: string) => model.getNodeById(id) as TabNode | undefined;

    beforeEach(() => {
        const tabJson = (id: string, component: string) => ({type: "tab", id, component, name: `Title of ${id}`, enablePopout: true});
        model = Model.fromJson({
            global: {},
            layout: {
                type: "row",
                children: [
                    {type: "tabset", children: [tabJson("image-view", "image-view")]},
                    {type: "tabset", selected: 0, children: [tabJson("stats-0", "stats"), tabJson("histogram-0", "histogram")]},
                    {type: "tabset", children: [tabJson("placeholder-0", "placeholder")]}
                ]
            }
        } as never);
        widgetsStore = new (WidgetsStore as unknown as new () => WidgetsStore)();
        zIndexManager = new FloatingObjzIndexManager();
        const layoutStore = {layoutModel: model};
        Object.assign(appStore, {isLoadingWorkspace: false, widgetsStore, layoutStore, zIndexManager, activeImage: null, imageViewConfigStore: {visibleImages: []}});
        rs.spyOn(LayoutStore, "Instance", "get").mockReturnValue(layoutStore as never);
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue(appStore as never);
        rs.spyOn(WidgetsStore, "Instance", "get").mockReturnValue(widgetsStore);
        store = new ScriptingStore(appStore as never);
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    /** Does what the drawn layout does when a widget pops out: it opens the window, or closes the pop-out when the browser blocks it. */
    function drawPopouts({isBlocked = false} = {}): Mock {
        const focus = rs.fn();
        model.addChangeListener(action => {
            if (action.type !== Actions.POPOUT_TAB) {
                return;
            }
            setTimeout(() => {
                for (const [layoutId, layout] of model.getLayouts()) {
                    if (!layout.isMainLayout()) {
                        if (isBlocked) {
                            const allowed = widgetsStore.onAction(Actions.closePopout(layoutId));
                            if (allowed) {
                                model.doAction(allowed);
                            }
                        } else {
                            rs.spyOn(layout, "getWindow").mockReturnValue({focus} as never);
                        }
                    }
                }
            });
        });
        return focus;
    }

    test("lists docked, floating and popped-out widgets, without settings panels and placeholders", async () => {
        drawPopouts();
        await store.showWidget("log");
        widgetsStore.createFloatingSettingsWidget("Histogram", "histogram-0", "histogram");
        await store.showWidget("histogram", {place: "window"});
        const widgets = store.listWidgets();
        expect(widgets).toHaveLength(4);
        expect(widgets).toEqual(
            expect.arrayContaining([
                {id: "image-view", type: "image-view", title: "Title of image-view", place: "docked"},
                {id: "stats-0", type: "stats", title: "Title of stats-0", place: "docked"},
                {id: "histogram-0", type: "histogram", title: "Title of histogram-0", place: "window"},
                {id: "log-0", type: "log", title: "Log", place: "floating"}
            ])
        );
        expect(JSON.parse(JSON.stringify(widgets))).toEqual(widgets);
    });

    test("shows an open widget where it is, in front of the others", async () => {
        expect(tab("histogram-0")?.isSelected()).toBe(false);
        expect(await store.showWidget("histogram")).toEqual(expect.objectContaining({id: "histogram-0", place: "docked"}));
        expect(tab("histogram-0")?.isSelected()).toBe(true);

        await store.showWidget("log");
        await store.showWidget("animator");
        expect(zIndexManager.findIndex("log-0")).toBeLessThan(zIndexManager.findIndex("animator-0"));
        await store.showWidget("log");
        expect(zIndexManager.findIndex("log-0")).toBeGreaterThan(zIndexManager.findIndex("animator-0"));
        expect(widgetsStore.floatingWidgets).toHaveLength(2);
    });

    test("opens a new widget when none is open, or when it is asked for", async () => {
        expect(await store.showWidget("log")).toEqual({id: "log-0", type: "log", title: "Log", place: "floating"});
        expect(await store.showWidget("log", {isNew: true})).toEqual(expect.objectContaining({id: "log-1", place: "floating"}));
        expect(widgetsStore.logWidgets.size).toBe(2);
    });

    test("moves a widget to its own window, and back to floating", async () => {
        const focus = drawPopouts();
        expect(await store.showWidget("stats", {place: "window"})).toEqual(expect.objectContaining({id: "stats-0", place: "window"}));
        expect(focus).toHaveBeenCalled();
        expect(await store.showWidget("stats")).toEqual(expect.objectContaining({place: "window"}));
        expect(await store.showWidget("stats", {place: "floating"})).toEqual(expect.objectContaining({id: "stats-0", place: "floating"}));
        expect(model.getLayouts().size).toBe(1);
        expect(await store.showWidget("log", {place: "window"})).toEqual(expect.objectContaining({id: "log-0", place: "window"}));
    });

    test("gives an error when the browser blocks the window, and keeps the widget", async () => {
        drawPopouts({isBlocked: true});
        await expect(store.showWidget("stats", {place: "window"})).rejects.toThrow("[window_blocked]");
        await expect(store.showWidget("log", {place: "window"})).rejects.toThrow("The widget is floating in the main window");
        expect(store.listWidgets().map(({id, place}) => [id, place])).toEqual(
            expect.arrayContaining([
                ["stats-0", "docked"],
                ["log-0", "floating"]
            ])
        );
    });

    test("closes widgets wherever they are", async () => {
        drawPopouts();
        await store.showWidget("log");
        await store.showWidget("histogram", {place: "window"});
        store.closeWidget("log-0");
        store.closeWidget("stats-0");
        store.closeWidget("histogram-0");
        expect(store.listWidgets().map(({id}) => id)).toEqual(["image-view"]);
        expect(widgetsStore.logWidgets.size).toBe(0);
        expect(model.getLayouts().size).toBe(1);
    });

    test("refuses what cannot be shown or closed", async () => {
        await expect(store.showWidget("nothing")).rejects.toThrow("[unknown_widget]");
        await expect(store.showWidget("nothing")).rejects.toThrow("spectral-profiler");
        await expect(store.showWidget("stats", {place: "docked" as never})).rejects.toThrow("[invalid_settings]");
        await expect(store.showWidget("image-view", {place: "floating"})).rejects.toThrow("[invalid_settings]");
        expect(() => store.closeWidget("image-view")).toThrow("The image viewer cannot be closed");
        expect(() => store.closeWidget("stats")).toThrow('[unknown_widget] No widget with the ID "stats" is open');
        expect(store.listWidgets()).toHaveLength(3);
        appStore.isLoadingWorkspace = true;
        await expect(store.showWidget("log")).rejects.toThrow("[workspace_loading]");
    });
});
