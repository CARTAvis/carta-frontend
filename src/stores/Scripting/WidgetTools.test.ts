import {rs} from "@rstest/core";
import {type IJsonModel, Model, Rect} from "flexlayout-react";
import {runInAction} from "mobx";

import {ConnectionStatus} from "enums";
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
        const floating = store.showWidget("histogram", {isFloating: true});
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

        const first = store.showWidget("histogram", {isFloating: true});
        const second = store.showWidget("histogram", {isNew: true, isFloating: true});
        expect(second.id).not.toBe(first.id);
        expect(appStore.zIndexManager.findIndex(first.id)).toBe(1);
        expect(store.showWidget("histogram")).toEqual(first);
        expect(appStore.zIndexManager.findIndex(first.id)).toBe(2);
    });

    test("close docked and floating widgets, with their stores", () => {
        const {id} = store.showWidget("histogram", {isFloating: true});
        expect(WidgetsStore.Instance.histogramWidgets.has(id)).toBe(true);
        store.closeWidget(id);
        expect(WidgetsStore.Instance.histogramWidgets.has(id)).toBe(false);
        store.closeWidget("log");
        expect(store.listWidgets().map(widget => widget.id)).toEqual(["image-view", "render-config-0"]);
    });

    test("closing a catalog table removes its store and its catalog", () => {
        const {id} = store.showWidget("catalog-overlay", {isFloating: true});
        WidgetsStore.Instance.getCatalogWidgetStore(id, 7);
        store.closeWidget(id);
        expect(WidgetsStore.Instance.catalogWidgets.has(id)).toBe(false);
        expect(CatalogStore.Instance.widgetBindings.catalogOf(id)).toBeUndefined();
        expect(WidgetsStore.Instance.floatingWidgets).toHaveLength(0);
    });

    test("open a widget beside the image, and move it out of the layout and back", () => {
        const panelOf = (id: string) => appStore.layoutStore.layoutModel!.getNodeById(id)?.getParent()?.getId();
        const widget = store.showWidget("histogram");
        expect(widget).toMatchObject({type: "histogram", title: "Histogram", place: "docked"});
        expect(panelOf(widget.id)).toBe(panelOf("log"));
        expect(isSelected(widget.id)).toBe(true);
        expect(WidgetsStore.Instance.floatingWidgets).toHaveLength(0);
        expect(WidgetsStore.Instance.histogramWidgets.has(widget.id)).toBe(true);

        expect(store.moveWidget(widget.id, {x: 40, y: 60, width: 1, height: 400})).toMatchObject({id: widget.id, place: "floating"});
        const [config] = WidgetsStore.Instance.floatingWidgets;
        expect([config.defaultX, config.defaultY, config.defaultWidth, config.defaultHeight]).toEqual([40, 60, config.minWidth, 400]);
        expect(store.moveWidget(widget.id, {x: 1e6})).toMatchObject({place: "floating"});
        expect(config.defaultX).toBe(window.innerWidth - config.minWidth);
        expect(config.defaultY).toBe(60);

        expect(store.dockWidget(widget.id)).toEqual(widget);
        expect(store.dockWidget(widget.id)).toEqual(widget);
        store.closeWidget(widget.id);
        expect(WidgetsStore.Instance.histogramWidgets.has(widget.id)).toBe(false);
    });

    test("open a widget that needs more space than the panels over the other panels", () => {
        const {layoutModel} = appStore.layoutStore;
        const rectOf = (id: string) => layoutModel!.getNodeById(id)!.getParent() as unknown as {getRect: () => Rect};
        rs.spyOn(layoutModel!.getRootRow(), "getRect").mockReturnValue(new Rect(0, 0, 1600, 900));
        rs.spyOn(rectOf("image-view"), "getRect").mockReturnValue(new Rect(0, 0, 900, 900));
        const panel = rs.spyOn(rectOf("log"), "getRect").mockReturnValue(new Rect(900, 0, 700, 150));
        expect(store.showWidget("histogram").place).toBe("floating");
        const [config] = WidgetsStore.Instance.floatingWidgets;
        expect([config.defaultX, config.defaultY]).toEqual([905, 40]);
        expect(config.defaultWidth).toBeLessThanOrEqual(700);
        store.showWidget("histogram", {isNew: true});
        expect(WidgetsStore.Instance.floatingWidgets[1].defaultY).toBe(65);
        panel.mockReturnValue(new Rect(900, 0, 700, 800));
        expect(store.showWidget("histogram", {isNew: true}).place).toBe("docked");
    });

    test("open a new panel beside the image when there is no other", () => {
        store.closeWidget("log");
        store.closeWidget("render-config-0");
        const {id} = store.showWidget("histogram");
        const {layoutModel} = appStore.layoutStore;
        const [panel, imagePanel] = [id, "image-view"].map(node => layoutModel!.getNodeById(node)?.getParent());
        expect(panel).not.toBe(imagePanel);
        const panels = imagePanel!.getParent()!.getChildren();
        expect(panels.indexOf(panel!)).toBe(panels.indexOf(imagePanel!) + 1);
    });

    describe("a spectral profiler for a script", () => {
        const frame = {
            frameInfo: {fileId: 3},
            numChannels: 10,
            spectralUnitStr: "km/s",
            spectralType: "VRAD",
            spectralSystem: "LSRK",
            getRegion: (id: number) => (id === 1 ? {isClosedRegion: true, isAnnotation: false} : id === 2 ? {isClosedRegion: true, isAnnotation: true} : undefined)
        };
        const fit = {function: "gaussian", continuum: {order: "none", yIntercept: 0, yInterceptError: 0, slope: 0, slopeError: 0}, components: [{}], initialComponents: [{center: 1, amplitude: 1, fwhm: 1}], log: ""};
        const units = {xUnit: "km/s", xType: "VRAD", xSystem: "LSRK", yUnit: "Jy"};

        beforeEach(() => {
            Object.assign(appStore, {frames: [frame], isLoadingWorkspace: false, isImageAvailable: () => true, backendService: {connectionStatus: ConnectionStatus.ACTIVE}});
        });

        test.each([
            [2, {}, "unknown_region", "regionId"],
            [-1, {}, "unknown_region", "regionId"],
            [1, {range: [2, 1]}, "invalid_settings", "settings.range"],
            [1, {...units, fit: {...fit, function: "sine"}}, "invalid_settings", "settings.fit"],
            [1, {...units, fit: {...fit, components: []}}, "invalid_settings", "settings.fit"],
            [1, {...units, xSystem: "BARY", fit}, "invalid_settings", "settings.xUnit"]
        ])("refuse region %s with %o, and open nothing", (regionId, settings, reason, parameter) => {
            const before = store.listWidgets();
            expect(errorOf(() => store.showSpectralProfile(3, regionId, settings as never))).toMatchObject({reason, parameter});
            expect(store.listWidgets()).toEqual(before);
        });
    });

    test("refuse unknown widgets, and the image view", () => {
        expect(errorOf(() => store.showWidget("clock"))).toMatchObject({reason: "unknown_widget", message: expect.stringMatching(/animator, .*spatial-profiler/)});
        expect(errorOf(() => store.closeWidget("histogram-9"))).toMatchObject({reason: "unknown_widget"});
        expect(errorOf(() => store.closeWidget("image-view"))).toMatchObject({reason: "widget_not_closable"});
        expect(errorOf(() => store.moveWidget("image-view", {x: 1}))).toMatchObject({reason: "widget_not_movable"});
        expect(errorOf(() => store.moveWidget("log", {width: -1}))).toMatchObject({reason: "invalid_settings", parameter: "bounds.width"});
        expect(errorOf(() => store.dockWidget("histogram-9"))).toMatchObject({reason: "unknown_widget"});
    });
});
