import {rs} from "@rstest/core";
import {type IJsonModel, Model} from "flexlayout-react";
import {runInAction} from "mobx";

import {FloatingObjzIndexManager} from "models/zindex/zindex";
import {AppStore, CatalogStore, LayoutStore, ScriptingStore, WidgetConfig, WidgetsStore} from "stores";

function errorOf(call: () => unknown): unknown {
    try {
        call();
    } catch (err) {
        return err;
    }
    return undefined;
}

const LAYOUT: IJsonModel = {
    global: {},
    layout: {
        type: "row",
        children: [
            {type: "tabset", children: [{type: "tab", id: "image-view", component: "image-view", name: "No image loaded", enableClose: false}]},
            {
                type: "tabset",
                children: [
                    {type: "tab", id: "render-config-0", component: "render-config", name: "Render Configuration"},
                    {type: "tab", id: "log", component: "log", name: "Log"}
                ]
            }
        ]
    }
};

describe("widget functions", () => {
    let appStore: AppStore;
    let store: ScriptingStore;

    beforeEach(() => {
        const layoutStore = {layoutModel: Model.fromJson(LAYOUT)};
        appStore = {widgetsStore: WidgetsStore.Instance, layoutStore, zIndexManager: new FloatingObjzIndexManager()} as unknown as AppStore;
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue(appStore);
        rs.spyOn(LayoutStore, "Instance", "get").mockReturnValue(layoutStore as LayoutStore);
        runInAction(() => (WidgetsStore.Instance.floatingWidgets = []));
        store = new ScriptingStore(appStore);
    });

    afterEach(() => rs.restoreAllMocks());

    const isSelected = (id: string) => (appStore.layoutStore.layoutModel!.getNodeById(id) as unknown as {isSelected: () => boolean}).isSelected();

    test("list docked and floating widgets, without the settings of a widget", () => {
        const floating = store.showWidget("histogram");
        expect(floating).toEqual({id: "histogram-0", type: "histogram", title: "Histogram", place: "floating"});
        WidgetsStore.Instance.addFloatingWidget(Object.assign(new WidgetConfig("histogram-0-settings", {type: "floating-settings"} as never)));
        expect(store.listWidgets()).toEqual([
            {id: "image-view", type: "image-view", title: "No image loaded", place: "docked"},
            {id: "render-config-0", type: "render-config", title: "Render Configuration", place: "docked"},
            {id: "log", type: "log", title: "Log", place: "docked"},
            floating
        ]);
    });

    test("show an open widget again, and open another one only when asked", () => {
        expect(isSelected("log")).toBe(false);
        expect(store.showWidget("log")).toMatchObject({id: "log", place: "docked"});
        expect(isSelected("log")).toBe(true);

        const first = store.showWidget("histogram");
        const second = store.showWidget("histogram", {isNew: true});
        expect(second.id).not.toBe(first.id);
        expect(appStore.zIndexManager.findIndex(first.id)).toBe(1);
        expect(store.showWidget("histogram")).toEqual(first);
        expect(appStore.zIndexManager.findIndex(first.id)).toBe(2);
    });

    test("close docked and floating widgets, with their stores", () => {
        const {id} = store.showWidget("histogram");
        expect(WidgetsStore.Instance.histogramWidgets.has(id)).toBe(true);
        store.closeWidget(id);
        expect(WidgetsStore.Instance.histogramWidgets.has(id)).toBe(false);
        store.closeWidget("log");
        expect(store.listWidgets().map(widget => widget.id)).toEqual(["image-view", "render-config-0"]);
    });

    test("closing a catalog table removes its store and its catalog", () => {
        const {id} = store.showWidget("catalog-overlay");
        WidgetsStore.Instance.getCatalogWidgetStore(id, 7);
        store.closeWidget(id);
        expect(WidgetsStore.Instance.catalogWidgets.has(id)).toBe(false);
        expect(CatalogStore.Instance.widgetBindings.catalogOf(id)).toBeUndefined();
        expect(WidgetsStore.Instance.floatingWidgets).toHaveLength(0);
    });

    test("refuse unknown widgets, and the image view", () => {
        expect(errorOf(() => store.showWidget("clock"))).toMatchObject({reason: "unknown_widget", message: expect.stringMatching(/animator, .*spatial-profiler/)});
        expect(errorOf(() => store.closeWidget("histogram-9"))).toMatchObject({reason: "unknown_widget"});
        expect(errorOf(() => store.closeWidget("image-view"))).toMatchObject({reason: "widget_not_closable"});
    });
});
