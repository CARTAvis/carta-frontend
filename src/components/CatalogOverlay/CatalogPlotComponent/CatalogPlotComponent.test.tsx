import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import * as GSL from "gsl_wrapper";
import {observable, runInAction} from "mobx";

import {CatalogOverlay, CatalogPlotType, DragMode, WorkspaceItemKind} from "enums";
import {type WorkspaceCatalogWidgetConfig} from "models";
import {AppStore, CatalogStore, WidgetsStore, WorkspaceIdRegistry} from "stores";
import {CatalogHistogramInteraction} from "utilities";
import * as exportUtilities from "utilities/export/export";

import {CatalogPlotComponent} from "./CatalogPlotComponent";

/** A catalog loaded in this session, under the workspace ID a restored plot names it by. */
function loadCatalog(fileId: number, filename: string, workspaceCatalogId?: number) {
    const catalogHeader = [
        new CARTA.CatalogHeader({columnIndex: 0, dataType: CARTA.ColumnType.Double, name: "Fmag"}),
        new CARTA.CatalogHeader({columnIndex: 1, dataType: CARTA.ColumnType.Double, name: "Bmag"}),
        new CARTA.CatalogHeader({columnIndex: 2, dataType: CARTA.ColumnType.UnsupportedType, name: "Unsupported"})
    ];
    const catalogControlHeader = new Map([
        ["Fmag", {dataIndex: 0}],
        ["Bmag", {dataIndex: 1}],
        ["Unsupported", {dataIndex: 2}]
    ]);
    CatalogStore.Instance.catalogProfileStores.set(fileId, {
        catalogInfo: {fileId, directory: "/catalogs", fileInfo: {name: filename}},
        selectedPointIndices: [],
        catalogHeader,
        catalogControlHeader,
        rows: {data: new Map(), visibleRowCount: 0, getSortedIndices: (indices: number[]) => indices},
        get2DPlotData: rs.fn(() => ({wcsX: [], wcsY: []})),
        get1DPlotData: rs.fn(() => ({wcsData: new Float32Array()})),
        getColumnHeader: (columnName: string) => {
            const dataIndex = catalogControlHeader.get(columnName)?.dataIndex;
            return dataIndex !== undefined ? catalogHeader[dataIndex] : undefined;
        }
    } as any);
    if (workspaceCatalogId !== undefined) {
        WorkspaceIdRegistry.Instance.adopt(WorkspaceItemKind.Catalog, fileId, workspaceCatalogId);
    }
}

/** The workspace's own ID for the catalog a restored plot was saved against. */
const FIRST_CATALOG_WORKSPACE_ID = 5;

describe("CatalogPlotComponent catalog selection", () => {
    afterEach(() => {
        WidgetsStore.Instance.catalogWidgets.clear();
        // Plot widget IDs are handed out again from the start of each suite, so a component left
        // holding one here would be found by the next suite's lookups.
        CatalogStore.Instance.widgetBindings.componentIds().forEach(plotComponentId => CatalogStore.Instance.widgetBindings.closeComponent(plotComponentId));
        rs.restoreAllMocks();
    });

    test("updates the widget selection when a plot selection is made", () => {
        const catalogStore = CatalogStore.Instance;
        const widgetsStore = WidgetsStore.Instance;
        const profileStore = {
            catalogInfo: {fileId: 7, fileInfo: {name: "test-catalog"}},
            selectedPointIndices: [],
            rows: {data: new Map(), visibleRowCount: 4, getOriginIndices: rs.fn(() => [12])},
            get2DPlotData: rs.fn(() => ({wcsX: [0, 10, 20, 30], wcsY: [0, 10, 20, 30]})),
            setSelectedPointIndices: rs.fn()
        };
        const catalogDisplayStore = {
            requestCatalogTableAutoScroll: rs.fn()
        };
        const widgetStore = {
            dragMode: DragMode.Lasso,
            xColumnName: "Fmag",
            yColumnName: "Bmag",
            setIndicator: rs.fn(),
            plotType: CatalogPlotType.D2Scatter
        };
        catalogStore.catalogProfileStores.set(7, profileStore as any);
        catalogStore.widgetBindings.register("catalog-plot-component-0", 7, "catalog-plot-0");
        widgetsStore.catalogPlotWidgets.set("catalog-plot-0", widgetStore as any);
        catalogStore.catalogDisplayStores.set(7, catalogDisplayStore as any);
        widgetsStore.getCatalogWidgetStore("catalog-overlay-component-0", 1);
        const component = new CatalogPlotComponent({id: "catalog-plot-0", docked: false} as any);

        component["onLassoSelected"]([
            {x: 25, y: 25},
            {x: 35, y: 25},
            {x: 35, y: 35},
            {x: 25, y: 35}
        ]);
        component.componentWillUnmount();

        expect(catalogStore.widgetBindings.catalogOf("catalog-overlay-component-0")).toBe(7);
        expect(profileStore.rows.getOriginIndices).toHaveBeenCalledWith([3]);
        expect(profileStore.setSelectedPointIndices).toHaveBeenCalledWith([12], true);
        expect(catalogDisplayStore.requestCatalogTableAutoScroll).toHaveBeenCalledTimes(1);
    });

    test("clears the selection when a plot selection contains no sources", () => {
        const component = new CatalogPlotComponent({id: "catalog-plot-0", docked: false} as any);
        const onDeselect = rs.spyOn(component as any, "onDeselect").mockImplementation(() => undefined);

        component["selectCatalogPoints"]([]);

        expect(onDeselect).toHaveBeenCalledTimes(1);
        component.componentWillUnmount();
    });

    test("clears histogram pan state when released outside the plot", () => {
        const interaction = new CatalogHistogramInteraction({
            getChart: () => null,
            getData: () => ({bins: [], binSize: 0, binIndices: []}),
            getBorder: () => undefined,
            setBorder: rs.fn(),
            selectPoints: rs.fn()
        });
        interaction["panPreviousX"] = 10;
        interaction["hasHandledDrag"] = true;

        interaction["onWindowMouseUp"]({clientX: 0} as MouseEvent);

        expect(interaction.consumeHandledDrag()).toBe(false);
    });

    test("selects histogram bins when released outside the plot", () => {
        const selectPoints = rs.fn();
        const interaction = new CatalogHistogramInteraction({
            getChart: () => ({chartArea: {left: 0, right: 100}, canvas: {getBoundingClientRect: () => ({left: 100})}, scales: {x: {getValueForPixel: (pixel: number) => pixel}}, draw: rs.fn()}) as any,
            getData: () => ({
                bins: [
                    {x: 20, y: 1},
                    {x: 60, y: 1}
                ],
                binSize: 20,
                binIndices: [[7], [8]]
            }),
            getBorder: () => undefined,
            setBorder: rs.fn(),
            selectPoints
        });
        interaction["dragStartX"] = 10;
        interaction["dragCurrentX"] = 30;

        interaction["onWindowMouseUp"]({clientX: 170} as MouseEvent);

        expect(selectPoints).toHaveBeenCalledWith([7, 8]);
    });

    test("selects histogram bins on release when no mousemove was recorded", () => {
        const selectPoints = rs.fn();
        const interaction = new CatalogHistogramInteraction({
            getChart: () => ({chartArea: {left: 0, right: 100}, canvas: {getBoundingClientRect: () => ({left: 100})}, scales: {x: {getValueForPixel: (pixel: number) => pixel}}, draw: rs.fn()}) as any,
            getData: () => ({bins: [{x: 20, y: 1}], binSize: 20, binIndices: [[7]]}),
            getBorder: () => undefined,
            setBorder: rs.fn(),
            selectPoints
        });
        interaction["dragStartX"] = 10;

        interaction["onWindowMouseUp"]({clientX: 130} as MouseEvent);

        expect(selectPoints).toHaveBeenCalledWith([7]);
    });
});

describe("CatalogPlotComponent restored plots", () => {
    // The component resolves its stores through AppStore, so the assertions read the same instance.
    const widgetsStore = AppStore.Instance.widgetsStore;
    const catalogStore = CatalogStore.Instance;
    const componentId = "catalog-plot-component-0";
    const plotProps = {xColumnName: "None", yColumnName: "None", plotType: CatalogPlotType.D2Scatter};

    /** What a workspace kept for the plot: the catalog "first.xml" was saved as, and what it was drawn from. */
    const savedPlot = {type: "catalog-plot" as const, catalogId: FIRST_CATALOG_WORKSPACE_ID, xColumnName: "Fmag", yColumnName: "Bmag"};

    /** A plot tab the workspace's layout brought back, known by its stable ID. */
    function restorePlot(): {component: CatalogPlotComponent; plotId: string} {
        const plotId = (widgetsStore as any).initializeCatalogPlotWidget(plotProps, "catalog-plot-0", {plotType: plotProps.plotType, widgetId: "plot-a"});
        return {component: new CatalogPlotComponent({id: plotId, docked: false} as any), plotId};
    }

    /** Attach a restored plot to its catalog, the way WorkspaceRestorer does once it is loaded. */
    function bindRestoredPlot(_plotId: string, catalogFileId: number, config: Partial<WorkspaceCatalogWidgetConfig> = {}) {
        return catalogStore.widgetBindings.restore({"plot-a": {...savedPlot, ...config}}, [{id: FIRST_CATALOG_WORKSPACE_ID, source: {type: "file", filename: "first.xml"}}], new Map([[FIRST_CATALOG_WORKSPACE_ID, catalogFileId]]));
    }

    afterEach(() => {
        // Every component, not just the first: a leftover one keeps its widget-to-component
        // mapping alive, and widget IDs are handed out again from the start of each test.
        catalogStore.widgetBindings.componentIds().forEach(plotComponentId => catalogStore.widgetBindings.closeComponent(plotComponentId));
        catalogStore.catalogProfileStores.clear();
        widgetsStore.catalogPlotWidgets.clear();
        WorkspaceIdRegistry.Instance.clear(WorkspaceItemKind.Catalog);
        rs.restoreAllMocks();
    });

    test("drops restored columns the catalog lacks, and reports them", () => {
        loadCatalog(11, "first.xml", FIRST_CATALOG_WORKSPACE_ID);
        const {component, plotId} = restorePlot();

        // A restored plot is moved onto its catalog, and its columns checked against that catalog.
        const issues = bindRestoredPlot(plotId, 11, {yColumnName: "Bmag_gone", statisticColumnName: "Vmag_gone"});
        const store = widgetsStore.catalogPlotWidgets.get(plotId)!;

        expect(catalogStore.widgetBindings.displayedForWidget(plotId).catalogFileId).toBe(11);
        expect(store.xColumnName).toBe("Fmag");
        expect(store.yColumnName).toBe(CatalogOverlay.NONE);
        expect(store.statisticColumnName).toBe(CatalogOverlay.NONE);
        expect(issues.map(issue => issue.message)).toEqual([expect.stringContaining("column Bmag_gone, column Vmag_gone is unavailable")]);
        component.componentWillUnmount();
    });

    test("drops restored plot columns whose catalog type is unsupported", () => {
        loadCatalog(11, "first.xml", FIRST_CATALOG_WORKSPACE_ID);
        const {component, plotId} = restorePlot();

        const issues = bindRestoredPlot(plotId, 11, {yColumnName: "Unsupported"});
        const store = widgetsStore.catalogPlotWidgets.get(plotId)!;

        expect(store.xColumnName).toBe("Fmag");
        expect(store.yColumnName).toBe(CatalogOverlay.NONE);
        expect(issues.map(issue => issue.message)).toEqual([expect.stringContaining("column Unsupported is unavailable")]);
        component.componentWillUnmount();
    });

    test("shows the restored statistic once the catalog rows arrive", () => {
        loadCatalog(11, "first.xml", FIRST_CATALOG_WORKSPACE_ID);
        const rows = observable.box<Float32Array>(new Float32Array(), {deep: false});
        (catalogStore.catalogProfileStores.get(11) as any).get1DPlotData = () => ({wcsData: rows.get()});
        const {component, plotId} = restorePlot();

        bindRestoredPlot(plotId, 11, {statisticColumnName: "Bmag"});
        const store = widgetsStore.catalogPlotWidgets.get(plotId)!;
        expect(store.statisticString).toBe("");

        runInAction(() => rows.set(new Float32Array([1, 3])));
        expect(store.statistic).toEqual(expect.objectContaining({count: 2, validCount: 2, mean: 2, min: 1, max: 3}));
        expect(store.statisticString).toContain("Bmag - count: 2");
        component.componentWillUnmount();
    });

    test("keeps the restored cursor readout while the catalog rows arrive", () => {
        loadCatalog(11, "first.xml", FIRST_CATALOG_WORKSPACE_ID);
        const rows = observable.box<number[]>([], {deep: false});
        (catalogStore.catalogProfileStores.get(11) as any).get2DPlotData = () => ({wcsX: rows.get(), wcsY: rows.get()});
        const {component, plotId} = restorePlot();

        bindRestoredPlot(plotId, 11, {cursor: {x: 202.518, y: 47.22244}});
        runInAction(() => rows.set([202.5, 202.518]));

        const store = widgetsStore.catalogPlotWidgets.get(plotId)!;
        expect(store.indicatorInfo).toEqual({x: 202.518, y: 47.22244});
        component.componentWillUnmount();
    });

    test("still resolves a remounted tab and its cleanup after its original catalog closes", () => {
        const {component, plotId} = restorePlot();
        loadCatalog(11, "second.xml");
        loadCatalog(12, "first.xml", FIRST_CATALOG_WORKSPACE_ID);
        bindRestoredPlot(plotId, 12);
        component.handleCatalogFileChange(11);
        const displayed = component.widgetStore!;
        component.componentWillUnmount();

        catalogStore.widgetBindings.catalogClosed(12);

        const remounted = new CatalogPlotComponent({id: plotId, docked: false} as any);
        expect(remounted.componentId).toBe(componentId);
        expect(remounted.catalogFileId).toBe(11);
        expect(remounted.widgetStore).toBe(displayed);
        remounted.componentWillUnmount();

        catalogStore.widgetBindings.closeWidget(plotId);
        expect(catalogStore.widgetBindings.displayedForComponent(componentId)).toBeUndefined();
        expect(widgetsStore.catalogPlotWidgets.size).toBe(0);
    });

    test("keeps the shown plot serializable after the catalog it was created with closes", () => {
        const {component, plotId} = restorePlot();
        loadCatalog(11, "second.xml");
        loadCatalog(12, "first.xml", FIRST_CATALOG_WORKSPACE_ID);
        bindRestoredPlot(plotId, 12);
        component.handleCatalogFileChange(11);
        const displayed = component.widgetStore!;

        catalogStore.widgetBindings.catalogClosed(12);
        expect(widgetsStore.catalogPlotWidgets.has(plotId)).toBe(false);

        expect(widgetsStore.catalogPlotWidgets.get(catalogStore.widgetBindings.displayedForWidget(plotId).widgetId)).toBe(displayed);
        // The layout copy of a workspace keeps the tab's identity and what survives any catalog, naming none.
        expect(widgetsStore.toWidgetSettingsConfig("catalog-plot", plotId, "workspace")).toEqual({widgetId: "plot-a", ...displayed.toLayoutSettings()});
        component.componentWillUnmount();
    });

    test("persists the plot the component is showing rather than the one it was created with", () => {
        const {component, plotId} = restorePlot();
        loadCatalog(11, "second.xml");
        loadCatalog(12, "first.xml", FIRST_CATALOG_WORKSPACE_ID);
        bindRestoredPlot(plotId, 12);

        component.handleCatalogFileChange(11);
        expect(component.catalogFileId).toBe(11);
        const displayed = component.widgetStore;
        expect(displayed).toBeDefined();
        expect(displayed).not.toBe(widgetsStore.catalogPlotWidgets.get(plotId));

        expect(widgetsStore.toWidgetSettingsConfig("catalog-plot", plotId, "workspace")).toEqual({widgetId: "plot-a", ...displayed!.toLayoutSettings()});
        component.componentWillUnmount();
    });
});

describe("CatalogPlotComponent linear fit", () => {
    afterEach(() => {
        CatalogStore.Instance.widgetBindings.componentIds().forEach(plotComponentId => CatalogStore.Instance.widgetBindings.closeComponent(plotComponentId));
        CatalogStore.Instance.catalogProfileStores.delete(7);
        WidgetsStore.Instance.catalogPlotWidgets.delete("catalog-plot-0");
        rs.clearAllMocks();
    });

    function createPlot() {
        const profileStore = {
            catalogInfo: {fileId: 7, fileInfo: {name: "test-catalog"}},
            selectedPointIndices: [],
            rows: {data: new Map(), getSortedIndices: rs.fn((indices: number[]) => indices)},
            get2DPlotData: rs.fn(() => ({wcsX: [1, 2, 3], wcsY: [2, 4, NaN]}))
        };
        const widgetStore = {
            plotType: CatalogPlotType.D2Scatter,
            xColumnName: "Fmag",
            yColumnName: "Bmag",
            isFittingEnabled: true,
            setFitting: rs.fn(),
            setIndicator: rs.fn(),
            setMinMaxX: rs.fn()
        };
        CatalogStore.Instance.catalogProfileStores.set(7, profileStore as any);
        CatalogStore.Instance.widgetBindings.register("catalog-plot-component-0", 7, "catalog-plot-0");
        WidgetsStore.Instance.catalogPlotWidgets.set("catalog-plot-0", widgetStore as any);
        const component = new CatalogPlotComponent({id: "catalog-plot-0", docked: false} as any);
        // With fitting on, the plot fits what is shown as soon as it is created.
        rs.clearAllMocks();
        return {component, widgetStore};
    }

    test("draws no line through fewer than two points, and keeps fitting on for the next selection", () => {
        const {component, widgetStore} = createPlot();

        // One point selected, and a second whose value is missing.
        component["handleFittingClick"]([0]);
        component["handleFittingClick"]([1, 2]);
        component.componentWillUnmount();

        expect(GSL.getFittingParameters).not.toHaveBeenCalled();
        expect(widgetStore.setFitting).toHaveBeenCalledTimes(2);
        expect(widgetStore.setFitting).toHaveBeenCalledWith(null);
        expect(widgetStore.setMinMaxX).toHaveBeenCalledWith(null);
    });

    test("fits a line through two points", () => {
        const {component, widgetStore} = createPlot();

        component["handleFittingClick"]([0, 1]);
        component.componentWillUnmount();

        expect(GSL.getFittingParameters).toHaveBeenCalledWith(new Float64Array([1, 2]), new Float64Array([2, 4]));
        expect(widgetStore.setFitting).toHaveBeenCalledWith(expect.objectContaining({slope: 1}));
    });
});

test("downloads a PNG file in the window of the plot, which can be popped out", () => {
    const iframe = document.body.appendChild(document.createElement("iframe"));
    const blob = new Blob(["png"]);
    const canvas = iframe.contentWindow!.document.createElement("canvas");
    rs.spyOn(canvas, "toBlob").mockImplementation(callback => callback(blob));
    const downloadBlob = rs.spyOn(exportUtilities, "downloadBlob").mockImplementation(() => {});

    (CatalogPlotComponent.prototype as any).downloadCanvasAsPng(canvas, "catalog", "histogram");

    expect(downloadBlob).toHaveBeenCalledWith(blob, expect.stringMatching(/^catalog-histogram-.*\.png$/), iframe.contentWindow);
    downloadBlob.mockRestore();
    iframe.remove();
});
