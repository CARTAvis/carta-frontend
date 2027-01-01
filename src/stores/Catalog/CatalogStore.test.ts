import {type MockInstance, rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {autorun, runInAction} from "mobx";

import {CatalogOverlay, CatalogPlotType, CatalogSystemType, CatalogType, CatalogUpdateMode, DragMode, ImageType, PreferenceKeys, WorkspaceItemKind} from "enums";
import {REGULAR_WIDGET_SETTINGS} from "models/Layout/RegularLayout.fixture";
import {CatalogWebGLService} from "services";
import {AppStore, CatalogOnlineQueryProfileStore, CatalogProfileStore, CatalogStore, PreferenceStore, WidgetsStore, WorkspaceIdRegistry} from "stores";
import {type ProcessedColumnData} from "utilities";

// These tests open, draw and bind catalogs rather than choose their overlay axes, and their catalogs carry nothing that
// choosing reads. Choosing is covered by CatalogDisplayStoreAxes.test.ts.
let shouldAutoSelectOriginally: boolean;
beforeAll(() => {
    shouldAutoSelectOriginally = PreferenceStore.Instance.shouldAutoSelectImageOverlayCoordinateColumns;
    PreferenceStore.Instance.setPreference(PreferenceKeys.CATALOG_AUTO_SELECT_IMAGE_OVERLAY_COLUMNS, false);
});
afterAll(() => {
    PreferenceStore.Instance.setPreference(PreferenceKeys.CATALOG_AUTO_SELECT_IMAGE_OVERLAY_COLUMNS, shouldAutoSelectOriginally);
});

/** A catalog that has whatever column is asked of it, so that the plot-column validation
 * register runs neither drops a column nor warns about one. */
const CreateEmptyProfileStore = () => ({getColumnHeader: () => ({dataType: CARTA.ColumnType.Double}), catalogInfo: {fileInfo: {name: "test-catalog"}}}) as any;

/** A column of doubles as the backend sends it. */
const DoubleColumn = (values: number[]): CARTA.ColumnData.$Properties => ({dataType: CARTA.ColumnType.Double, binaryData: new Uint8Array(new Float64Array(values).buffer)});

/** Restore what a Workspace saved for one plot, by the plot's stable ID. */
function restorePlotBinding(widgetId: string, workspaceCatalogId: number, catalogFileId: number) {
    return CatalogStore.Instance.widgetBindings.restore(
        {[widgetId]: {type: "catalog-plot", catalogId: workspaceCatalogId}},
        [{id: workspaceCatalogId, source: {type: "file", filename: "test-catalog"}}],
        new Map([[workspaceCatalogId, catalogFileId]])
    );
}

describe("CatalogStore.plotImageOverlay", () => {
    const catalogStore = CatalogStore.Instance;

    beforeEach(() => {
        // These tests spy on the store itself, which the next suite must not inherit.
        rs.restoreAllMocks();
        catalogStore.catalogProfileStores.clear();
        catalogStore.catalogGLData.clear();
        catalogStore.catalogCounts.clear();
        WorkspaceIdRegistry.Instance.clear(WorkspaceItemKind.Catalog);
        catalogStore.catalogDisplayStores.forEach(displayStore => displayStore.dispose());
        catalogStore.catalogDisplayStores.clear();
    });

    test("owns one display store for each catalog", () => {
        const displayStore = catalogStore.getOrCreateCatalogDisplayStore(1);

        expect(catalogStore.getCatalogDisplayStore(1)).toBe(displayStore);
        expect(catalogStore.getOrCreateCatalogDisplayStore(1)).toBe(displayStore);
    });

    test("does nothing for a catalog that is not loaded", () => {
        expect(catalogStore.plotImageOverlay(1)).toBe(false);
    });

    test("does nothing until the position columns have been chosen", () => {
        catalogStore.catalogProfileStores.set(1, {setUpdateMode: rs.fn()} as any);
        const widgetStore = catalogStore.getOrCreateCatalogDisplayStore(1);
        widgetStore?.setCatalogPlotType(CatalogPlotType.ImageOverlay);

        expect(widgetStore?.xAxis).toBe(CatalogOverlay.NONE);
        expect(catalogStore.plotImageOverlay(1)).toBe(false);
    });

    test("draws a restored overlay in the system it was drawn in, not the one the coordinate control names", () => {
        const names = ["RA", "DEC"];
        const catalogHeader = names.map((name, index) => new CARTA.CatalogHeader({columnIndex: index, dataType: CARTA.ColumnType.Double, name, units: "deg"}));
        const catalogData = new Map<number, ProcessedColumnData>(names.map((name, index) => [index, {dataType: CARTA.ColumnType.Double, data: [index, index + 1]}]));
        const profileStore = new CatalogProfileStore({dataSize: 2, directory: "", fileId: 1, fileInfo: new CARTA.CatalogFileInfo({name: "test-catalog"})}, catalogHeader, catalogData, CatalogType.FILE);
        catalogStore.catalogProfileStores.set(1, profileStore);

        // The coordinate control was moved on after the overlay was drawn, which does not redraw it.
        profileStore.setCatalogCoordinateSystem(CatalogSystemType.Galactic);

        rs.spyOn(AppStore.Instance, "getFrame").mockReturnValue({isValidWcs: false, wcsInfo: 0} as any);
        rs.spyOn(catalogStore, "imageIdOf").mockReturnValue(10);
        const convertSpy = rs.spyOn(catalogStore, "convertToImageCoordinate").mockImplementation(rs.fn());

        expect(catalogStore.plotImageOverlay(1, {xAxis: "RA", yAxis: "DEC", system: CatalogSystemType.ICRS})).toBe(true);

        expect(catalogStore.getCatalogDisplayStore(1)?.plottedImageOverlaySystem).toBe(CatalogSystemType.ICRS);
        expect(convertSpy).toHaveBeenCalledWith(1, [0, 1], [1, 2], null, "deg", "deg", expect.objectContaining({system: CatalogSystemType.ICRS}), 0, 0, 2);
    });

    test("reports an overlay whose columns a re-run query no longer returns as not drawn", () => {
        // An online catalog holds every row it is ever going to, so columns that are not there now
        // are not coming. The saved overlay named RA and DEC; this query came back with neither.
        const names = ["main_id", "dist"];
        const catalogHeader = names.map((name, index) => new CARTA.CatalogHeader({columnIndex: index, dataType: CARTA.ColumnType.Double, name, units: "deg"}));
        const catalogData = new Map<number, ProcessedColumnData>(names.map((name, index) => [index, {dataType: CARTA.ColumnType.Double, data: [index, index + 1]}]));
        catalogStore.catalogProfileStores.set(1, new CatalogOnlineQueryProfileStore({dataSize: 2, directory: "", fileId: 1, fileInfo: new CARTA.CatalogFileInfo({name: "simbad"})}, catalogHeader, catalogData, CatalogType.SIMBAD));

        rs.spyOn(AppStore.Instance, "getFrame").mockReturnValue({isValidWcs: false, wcsInfo: 0} as any);
        rs.spyOn(catalogStore, "imageIdOf").mockReturnValue(10);
        const convertSpy = rs.spyOn(catalogStore, "convertToImageCoordinate").mockImplementation(rs.fn());

        expect(catalogStore.plotImageOverlay(1, {xAxis: "RA", yAxis: "DEC", system: CatalogSystemType.ICRS})).toBe(false);

        expect(convertSpy).not.toHaveBeenCalled();
        // And the catalog is not left claiming an overlay that has no points in it.
        expect(catalogStore.getCatalogDisplayStore(1)?.hasPlottedImageOverlay).toBe(false);
    });
});

describe("CatalogStore.isLoadingShownCatalog", () => {
    const catalogStore = CatalogStore.Instance;

    afterEach(() => {
        rs.restoreAllMocks();
        runInAction(() => {
            catalogStore.catalogProfileStores.clear();
            catalogStore.catalogImageIds.clear();
        });
    });

    test("counts only the catalogs that a shown image draws", () => {
        const loading = (isLoading: boolean) => ({isLoadingOntoImage: isLoading}) as unknown as CatalogProfileStore;
        const shownImage = {frameInfo: {fileId: 10}, spatialSiblings: []};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({imageViewConfigStore: {visibleFrames: [shownImage]}} as never);
        runInAction(() => {
            catalogStore.catalogProfileStores.set(1, loading(false));
            catalogStore.catalogProfileStores.set(2, loading(true));
            catalogStore.catalogImageIds.set(1, 10);
            // The loading catalog is drawn on an image that no view shows.
            catalogStore.catalogImageIds.set(2, 11);
        });
        expect(catalogStore.isLoadingShownCatalog).toBe(false);

        runInAction(() => catalogStore.catalogImageIds.set(2, 10));
        expect(catalogStore.isLoadingShownCatalog).toBe(true);
    });
});

describe("CatalogStore.convertToImageCoordinate", () => {
    const catalogStore = CatalogStore.Instance;

    beforeEach(() => {
        rs.restoreAllMocks();
        catalogStore.catalogGLData.clear();
        catalogStore.catalogCounts.clear();
        WorkspaceIdRegistry.Instance.clear(WorkspaceItemKind.Catalog);
        rs.spyOn(CatalogWebGLService.Instance, "updatePositionArray").mockImplementation(rs.fn());
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    function plotRows(startIndex: number, count: number) {
        const xs = Array.from({length: count}, (_unused, index) => startIndex + index);
        catalogStore.convertToImageCoordinate(1, xs, xs, 0 as any, "", "", {system: CatalogSystemType.Pixel0} as any, startIndex + count, count);
    }

    test("counts the rows drawn rather than the batches delivered", () => {
        catalogStore.addCatalog(1, 10);

        plotRows(0, 4);
        plotRows(4, 3);

        expect(catalogStore.catalogCounts.get(1)).toBe(7);
    });

    test("does not inflate the count when a batch is drawn twice", () => {
        catalogStore.addCatalog(1, 10);

        plotRows(0, 4);
        plotRows(0, 4);

        // The GL layer is only ever given rows 0 to 3, so counting 8 would draw vertices that were
        // never written.
        expect(catalogStore.catalogCounts.get(1)).toBe(4);
    });

    test("stops at the row limit the overlay was drawn with", () => {
        catalogStore.addCatalog(1, 10);

        catalogStore.convertToImageCoordinate(1, [0, 1, 2, 3], [0, 1, 2, 3], 0 as any, "", "", {system: CatalogSystemType.Pixel0} as any, 4, 4, 2);

        expect(catalogStore.catalogCounts.get(1)).toBe(2);
    });
});

describe("CatalogStore.open", () => {
    const catalogStore = CatalogStore.Instance;
    const frame = {id: 7, frameInfo: {fileId: 7}} as any;
    const opened: number[] = [];
    let initialFloatingWidgetIds = new Set<string>();

    /** A catalog's rows, as a source would build them for the ID it was given. */
    const rowsFor = (fileId: number) => ({...CreateEmptyProfileStore(), catalogInfo: {fileId, dataSize: 3, fileInfo: {name: "test-catalog"}}, isFileBasedCatalog: true}) as any;

    async function open(load: (fileId: number) => Promise<any>): Promise<number | undefined> {
        const fileId = await catalogStore.open(frame, load);
        if (fileId !== undefined) {
            opened.push(fileId);
        }
        return fileId;
    }

    /** Put the image the catalogs are opened on in front, as it is when one is loaded onto it. */
    function putImageInFront() {
        AppStore.Instance.imageViewConfigStore.addFrame(frame);
        AppStore.Instance.setActiveImageById(ImageType.FRAME, frame.id);
    }

    beforeEach(() => {
        rs.spyOn(AppStore.Instance, "getFrame").mockImplementation(fileId => (fileId === 7 ? frame : undefined));
        catalogStore.catalogProfileStores.clear();
        // The IDs of a page are never used again. Each test is like a new page.
        (catalogStore as unknown as {lastFileId: number}).lastFileId = 0;
        WidgetsStore.Instance.catalogWidgets.clear();
        initialFloatingWidgetIds = new Set(WidgetsStore.Instance.floatingWidgets.map(widget => widget.id));
    });

    afterEach(() => {
        opened.splice(0).forEach(fileId => {
            catalogStore.removeCatalogDisplayStore(fileId);
            catalogStore.catalogGLData.delete(fileId);
            WorkspaceIdRegistry.Instance.release(WorkspaceItemKind.Catalog, fileId);
        });
        catalogStore.catalogProfileStores.clear();
        catalogStore.catalogImageIds.clear();
        WidgetsStore.Instance.catalogWidgets.clear();
        WidgetsStore.Instance.floatingWidgets.filter(widget => !initialFloatingWidgetIds.has(widget.id)).forEach(widget => WidgetsStore.Instance.removeFloatingWidget(widget.id));
        AppStore.Instance.imageViewConfigStore.removeFrame(frame.id);
        AppStore.Instance.setActiveImage(null);
        rs.restoreAllMocks();
    });

    test("gives no catalog the ID of one that was closed", async () => {
        const first = await open(async fileId => rowsFor(fileId));
        catalogStore.catalogProfileStores.clear();
        const second = await open(async fileId => rowsFor(fileId));
        expect(second).toBeGreaterThan(first as number);
    });

    test("sets up a loaded catalog on the image it was given, not the active one", async () => {
        WidgetsStore.Instance.getCatalogWidgetStore("catalog-overlay-0", 99);
        expect(AppStore.Instance.activeFrame).toBeFalsy();

        const fileId = await open(async id => rowsFor(id));

        expect(fileId).toBe(1);
        expect(catalogStore.frameOf(1)).toBe(frame);
        expect(catalogStore.catalogProfileStores.has(1)).toBe(true);
        expect(catalogStore.getCatalogDisplayStore(1)).toBeDefined();
        expect(catalogStore.catalogGLData.get(1)?.x).toHaveLength(3);
        expect(WorkspaceIdRegistry.Instance.workspaceIdOf(WorkspaceItemKind.Catalog, 1)).toBeDefined();
        // Its image is not in front, so the table showing the image in front's catalogs stays on them.
        expect(catalogStore.widgetBindings.catalogOf("catalog-overlay-0")).toBe(99);
        expect(WidgetsStore.Instance.catalogWidgets.size).toBe(1);
    });

    test("gives a catalog opened on an image not in front no widget of its own", async () => {
        await open(async id => rowsFor(id));

        expect(WidgetsStore.Instance.catalogWidgets.size).toBe(0);
    });

    test("shows a catalog in the widget already showing its image's catalogs", async () => {
        putImageInFront();
        WidgetsStore.Instance.getCatalogWidgetStore("catalog-overlay-0", 1);
        catalogStore.catalogProfileStores.set(1, rowsFor(1));
        catalogStore.catalogImageIds.set(1, 7);

        await expect(open(async id => rowsFor(id))).resolves.toBe(2);

        expect(WidgetsStore.Instance.catalogWidgets.size).toBe(1);
        expect(catalogStore.widgetBindings.catalogOf("catalog-overlay-0")).toBe(2);
    });

    test("gives the first catalog a widget of its own when there is none", async () => {
        putImageInFront();
        await open(async id => rowsFor(id));

        const componentIds = Array.from(WidgetsStore.Instance.catalogWidgets.keys());
        expect(componentIds.map(id => catalogStore.widgetBindings.catalogOf(id))).toEqual([1]);
    });

    test("points every widget at the first catalog on an image", async () => {
        putImageInFront();
        WidgetsStore.Instance.getCatalogWidgetStore("catalog-overlay-0", 5);
        WidgetsStore.Instance.getCatalogWidgetStore("catalog-overlay-1", 5);

        await open(async id => rowsFor(id));

        expect(catalogStore.widgetBindings.catalogOf("catalog-overlay-0")).toBe(1);
        expect(catalogStore.widgetBindings.catalogOf("catalog-overlay-1")).toBe(1);
    });

    test("does not give a catalog the ID of one still loading", async () => {
        let finishFirst!: () => void;
        const first = open(id => new Promise(resolve => (finishFirst = () => resolve(rowsFor(id)))));

        await expect(open(async id => rowsFor(id))).resolves.toBe(2);
        finishFirst();
        await expect(first).resolves.toBe(1);
    });

    test("tells whatever is watching when a catalog starts and stops being opened", async () => {
        const seen: boolean[] = [];
        const dispose = autorun(() => seen.push(catalogStore.isOpeningCatalog));
        let finish!: () => void;
        const opening = open(id => new Promise(resolve => (finish = () => resolve(rowsFor(id)))));

        finish();
        await opening;
        dispose();

        expect(seen).toEqual([false, true, false]);
    });

    test("skips the IDs of catalogs that are open", async () => {
        catalogStore.catalogProfileStores.set(1, rowsFor(1));

        await expect(open(async id => rowsFor(id))).resolves.toBe(2);
    });

    test("gives the ID back when there is no catalog to open", async () => {
        await expect(open(async () => undefined)).resolves.toBeUndefined();

        await expect(open(async id => rowsFor(id))).resolves.toBe(1);
    });

    test("gives the ID back and passes on an error from loading", async () => {
        await expect(
            open(async () => {
                throw new Error("unreadable catalog");
            })
        ).rejects.toThrow("unreadable catalog");

        await expect(open(async id => rowsFor(id))).resolves.toBe(1);
    });

    test("drops a catalog whose image was closed while it loaded", async () => {
        const closeCatalogFile = rs.spyOn(AppStore.Instance.backendService, "closeCatalogFile").mockReturnValue(true);
        rs.mocked(AppStore.Instance.getFrame).mockReturnValue(undefined);

        await expect(open(async id => rowsFor(id))).resolves.toBeUndefined();

        expect(catalogStore.catalogProfileStores.size).toBe(0);
        expect(catalogStore.catalogImageIds.size).toBe(0);
        // The backend was asked to load the file, so it is told the catalog will not be used.
        expect(closeCatalogFile).toHaveBeenCalledWith(1);
    });
});

describe("CatalogStore workspace catalog IDs", () => {
    const widgetsStore = WidgetsStore.Instance;

    beforeEach(() => {
        Array.from(widgetsStore.catalogPlotWidgets.keys()).forEach(widgetId => CatalogStore.Instance.widgetBindings.deletePlot(widgetId));
        Array.from(widgetsStore.catalogWidgets.keys()).forEach(componentId => widgetsStore.deleteCatalogWidget(componentId));
        WorkspaceIdRegistry.Instance.clear(WorkspaceItemKind.Catalog);
        CatalogStore.Instance.widgetBindings.componentIds().forEach(id => CatalogStore.Instance.widgetBindings.closeComponent(id));
    });

    test("reuses restored IDs and allocates the next unused ID for new catalogs", () => {
        WorkspaceIdRegistry.Instance.adopt(WorkspaceItemKind.Catalog, 11, 4);

        expect(WorkspaceIdRegistry.Instance.register(WorkspaceItemKind.Catalog, 11)).toBe(4);
        expect(WorkspaceIdRegistry.Instance.register(WorkspaceItemKind.Catalog, 12)).toBe(1);
        expect(WorkspaceIdRegistry.Instance.register(WorkspaceItemKind.Catalog, 13)).toBe(2);
    });

    test("does not hold back an ID that a restored plot names but no loaded catalog has", () => {
        // A Workspace describes only what was loaded, so an unavailable catalog's ID is free again.
        widgetsStore.addCatalogPlotWidget({xColumnName: "RA", yColumnName: "DEC", plotType: CatalogPlotType.D2Scatter}, "catalog-plot-0", {catalogId: 1});

        expect(WorkspaceIdRegistry.Instance.register(WorkspaceItemKind.Catalog, 11)).toBe(1);
    });
});

describe("Catalog plot workspace binding", () => {
    const catalogStore = CatalogStore.Instance;
    const widgetsStore = WidgetsStore.Instance;
    const scatterProps = {xColumnName: "RA", yColumnName: "DEC", plotType: CatalogPlotType.D2Scatter};

    /** An active image showing one catalog, which is what a plot can be bound to. */
    function showCatalog(catalogFileId: number) {
        const frame = {frameInfo: {fileId: 7}, spatialSiblings: []};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({activeFrame: frame, imageViewConfigStore: {visibleFrames: [frame], applyConfig: rs.fn()}, overlaySettings: {applyConfig: rs.fn(() => [])}} as any);
        [catalogFileId].forEach(catalogFileId => catalogStore.catalogImageIds.set(catalogFileId, 7));
        catalogStore.catalogProfileStores.set(catalogFileId, CreateEmptyProfileStore());
    }

    /** What a Workspace saving every loaded catalog would keep for a plot. */
    const saved = (widgetId: string) => {
        const catalogIds = Array.from(catalogStore.catalogProfileStores.keys(), fileId => WorkspaceIdRegistry.Instance.workspaceIdOf(WorkspaceItemKind.Catalog, fileId));
        return catalogStore.widgetBindings.savedCatalogWidgets(new Set(catalogIds.filter((id): id is number => id !== undefined)))[widgetId];
    };

    beforeEach(() => {
        rs.restoreAllMocks();
        catalogStore.widgetBindings.componentIds().forEach(id => catalogStore.widgetBindings.closeComponent(id));
        catalogStore.catalogProfileStores.clear();
        WorkspaceIdRegistry.Instance.clear(WorkspaceItemKind.Catalog);
        catalogStore.catalogImageIds.clear();
        widgetsStore.catalogPlotWidgets.clear();
    });

    test("saves the catalog a plot shows by its workspace ID, not by the session's catalog file ID", () => {
        showCatalog(5);
        WorkspaceIdRegistry.Instance.adopt(WorkspaceItemKind.Catalog, 5, 2);
        const widgetId = widgetsStore.addCatalogPlotWidget(scatterProps, "catalog-plot-0") as string;
        catalogStore.widgetBindings.register("catalog-plot-component-0", 5, widgetId);

        expect(saved("catalog-plot-0")).toMatchObject({type: "catalog-plot", catalogId: 2, xColumnName: "RA", yColumnName: "DEC"});
    });

    test("keeps a plot's identity in the layout copy of a workspace, and nothing that names its catalog", () => {
        showCatalog(5);
        WorkspaceIdRegistry.Instance.adopt(WorkspaceItemKind.Catalog, 5, 2);
        const widgetId = widgetsStore.addCatalogPlotWidget(scatterProps, "catalog-plot-0") as string;
        catalogStore.widgetBindings.register("catalog-plot-component-0", 5, widgetId);

        const layoutSettings = widgetsStore.toWidgetSettingsConfig("catalog-plot", widgetId, "workspace");

        expect(layoutSettings).toEqual({widgetId: "catalog-plot-0", ...widgetsStore.catalogPlotWidgets.get(widgetId)!.toLayoutSettings()});
        // A regular layout keeps no settings for a catalog plot.
        expect(widgetsStore.toWidgetSettingsConfig("catalog-plot", widgetId, "regular")).toBeUndefined();
        expect(layoutSettings).not.toHaveProperty("catalogId");
        expect(layoutSettings).not.toHaveProperty("xColumnName");
    });

    test("ignores what an older layout kept about the columns a plot is drawn from", () => {
        widgetsStore.addCatalogPlotWidget(scatterProps, "catalog-plot-0", {widgetId: "plot-a", xColumnName: "LEGACY", dragMode: DragMode.Zoom});

        const plotStore = widgetsStore.catalogPlotWidgets.get("catalog-plot-0");
        expect(plotStore?.xColumnName).toBe("RA");
        expect(plotStore?.dragMode).toBe(DragMode.Zoom);
    });

    test("saves the fallback a plot shows, without what it was drawn from, when its catalog is unavailable", () => {
        showCatalog(5);
        WorkspaceIdRegistry.Instance.adopt(WorkspaceItemKind.Catalog, 5, 2);
        const widgetId = widgetsStore.addCatalogPlotWidget(scatterProps, "catalog-plot-0") as string;
        catalogStore.widgetBindings.register("catalog-plot-component-0", 5, widgetId);

        catalogStore.widgetBindings.restore({"catalog-plot-0": {type: "catalog-plot", catalogId: 7, xColumnName: "FLUX"}}, [{id: 7, source: {type: "file", filename: "missing.vot"}}], new Map());

        expect(saved("catalog-plot-0")).toMatchObject({catalogId: 2, xColumnName: "RA"});
    });

    test("restores a plot onto the catalog it was saved against by its stable ID", () => {
        showCatalog(5);
        WorkspaceIdRegistry.Instance.adopt(WorkspaceItemKind.Catalog, 5, 2);

        const border = {xMin: 1, xMax: 2, yMin: 3, yMax: 4};
        widgetsStore.initWidgets(
            [{id: "catalog-plot", plotType: CatalogPlotType.D2Scatter, props: {id: "catalog-plot-3"}, widgetSettings: {widgetId: "plot-a", plotType: CatalogPlotType.D2Scatter, dragMode: DragMode.Zoom, scatterBorder: border}}],
            [],
            "workspace"
        );
        const issues = catalogStore.widgetBindings.restore({"plot-a": {type: "catalog-plot", catalogId: 2, xColumnName: "RA", yColumnName: "DEC"}}, [{id: 2, source: {type: "file", filename: "sources.vot"}}], new Map([[2, 5]]));

        expect(issues).toEqual([]);
        expect(catalogStore.widgetBindings.displayedForWidget("catalog-plot-3").catalogFileId).toBe(5);
        // The report finds the title of the plot by the plot's stable ID.
        expect(catalogStore.widgetBindings.shownPlotOf("plot-a")).toBe("catalog-plot-3");
        expect(catalogStore.widgetBindings.shownPlotOf("plot-b")).toBeUndefined();
        expect(widgetsStore.catalogPlotWidgets.get("catalog-plot-3")?.xColumnName).toBe("RA");
        expect(saved("plot-a")?.catalogId).toBe(2);
        // The drag mode and borders that the layout copy kept are still there after the plot is pointed at its catalog.
        expect(widgetsStore.toWidgetSettingsConfig("catalog-plot", "catalog-plot-3", "workspace")).toEqual(expect.objectContaining({widgetId: "plot-a", dragMode: DragMode.Zoom, scatterBorder: border}));
    });

    test("keeps the drag mode and borders that the layout copy of a workspace kept for a plot, after the plot moves onto the catalog it was saved against", () => {
        showCatalog(5);
        catalogStore.catalogImageIds.set(6, 7);
        catalogStore.catalogProfileStores.set(6, CreateEmptyProfileStore());
        WorkspaceIdRegistry.Instance.adopt(WorkspaceItemKind.Catalog, 6, 2);
        const border = {xMin: 1, xMax: 2, yMin: 3, yMax: 4};
        widgetsStore.initWidgets([{id: "catalog-plot", props: {id: "catalog-plot-3"}, widgetSettings: {widgetId: "plot-a", plotType: CatalogPlotType.D2Scatter, dragMode: DragMode.Zoom, scatterBorder: border}}], [], "workspace");
        expect(catalogStore.widgetBindings.displayedForWidget("catalog-plot-3").catalogFileId).toBe(5);

        const issues = catalogStore.widgetBindings.restore({"plot-a": {type: "catalog-plot", catalogId: 2, xColumnName: "RA", yColumnName: "DEC"}}, [{id: 2, source: {type: "file", filename: "sources.vot"}}], new Map([[2, 6]]));

        expect(issues).toEqual([]);
        expect(catalogStore.widgetBindings.displayedForWidget("catalog-plot-3").catalogFileId).toBe(6);
        expect(widgetsStore.toWidgetSettingsConfig("catalog-plot", "catalog-plot-3", "workspace")).toEqual(expect.objectContaining({widgetId: "plot-a", dragMode: DragMode.Zoom, scatterBorder: border}));
    });

    test("keeps the drag mode and borders of a plot that shows no catalog in the layout copy of a workspace", () => {
        const border = {xMin: 0, xMax: 1};
        widgetsStore.initWidgets([{id: "catalog-plot", props: {id: "catalog-plot-3"}, widgetSettings: {widgetId: "plot-a", plotType: CatalogPlotType.Histogram, dragMode: false, histogramBorder: border}}], [], "workspace");

        // No catalog is open, so the workspace keeps no catalog widget record for the plot.
        expect(saved("plot-a")).toBeUndefined();
        expect(widgetsStore.toWidgetSettingsConfig("catalog-plot", "catalog-plot-3", "workspace")).toEqual({widgetId: "plot-a", plotType: CatalogPlotType.Histogram, dragMode: false, scatterBorder: undefined, histogramBorder: border});
    });

    test("moves a plot onto its catalog, discarding the plot that catalog already held", () => {
        widgetsStore.addCatalogPlotWidget(scatterProps, "catalog-plot-0");
        widgetsStore.addCatalogPlotWidget(scatterProps, "catalog-plot-1");
        catalogStore.widgetBindings.register("catalog-plot-component-0", 1, "catalog-plot-0");
        catalogStore.widgetBindings.register("catalog-plot-component-0", 5, "catalog-plot-1");
        catalogStore.widgetBindings.show("catalog-plot-component-0", 1);

        restorePlotBinding("catalog-plot-0", 7, 5);

        expect(catalogStore.widgetBindings.displayedForComponent("catalog-plot-component-0")?.widgetId).toBe("catalog-plot-0");
        expect(catalogStore.widgetBindings.displayedForWidget("catalog-plot-0").catalogFileId).toBe(5);
        expect(widgetsStore.catalogPlotWidgets.has("catalog-plot-1")).toBe(false);
    });

    test("leaves a plot alone when it already shows the catalog it was saved against", () => {
        widgetsStore.addCatalogPlotWidget(scatterProps, "catalog-plot-0");
        catalogStore.widgetBindings.register("catalog-plot-component-0", 5, "catalog-plot-0");

        restorePlotBinding("catalog-plot-0", 7, 5);
        expect(catalogStore.widgetBindings.displayedForComponent("catalog-plot-component-0")?.widgetId).toBe("catalog-plot-0");
    });

    test("saves and restores the plot store the tab shows after switching from catalog A to catalog B", () => {
        // Catalog A (fileId 1, workspaceId 10) and Catalog B (fileId 2, workspaceId 20)
        const frame = {frameInfo: {fileId: 7}, spatialSiblings: []};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({activeFrame: frame, imageViewConfigStore: {visibleFrames: [frame], applyConfig: rs.fn()}, overlaySettings: {applyConfig: rs.fn(() => [])}} as any);
        [1, 2].forEach(catalogFileId => catalogStore.catalogImageIds.set(catalogFileId, 7));
        catalogStore.catalogProfileStores.set(1, CreateEmptyProfileStore());
        catalogStore.catalogProfileStores.set(2, CreateEmptyProfileStore());
        WorkspaceIdRegistry.Instance.adopt(WorkspaceItemKind.Catalog, 1, 10);
        WorkspaceIdRegistry.Instance.adopt(WorkspaceItemKind.Catalog, 2, 20);

        const plotStoreAId = widgetsStore.addCatalogPlotWidget({xColumnName: "RA_A", yColumnName: "DEC_A", plotType: CatalogPlotType.D2Scatter}, "catalog-plot-0");
        catalogStore.widgetBindings.register("catalog-plot-component-0", 1, plotStoreAId as string);
        const plotStoreBId = widgetsStore.addCatalogPlotWidget({xColumnName: "FLUX_B", yColumnName: "MAG_B", plotType: CatalogPlotType.D2Scatter}, "catalog-plot-1");
        catalogStore.widgetBindings.register("catalog-plot-component-0", 2, plotStoreBId as string);
        catalogStore.widgetBindings.show("catalog-plot-component-0", 2);

        // The tab is known by its first plot's ID, and saves catalog B with catalog B's settings.
        const layoutSettings = widgetsStore.toWidgetSettingsConfig("catalog-plot", "catalog-plot-0", "regular");
        const savedConfig = saved("catalog-plot-0");
        expect(savedConfig).toMatchObject({catalogId: 20, xColumnName: "FLUX_B", yColumnName: "MAG_B"});

        widgetsStore.catalogPlotWidgets.clear();
        catalogStore.widgetBindings.componentIds().forEach(id => catalogStore.widgetBindings.closeComponent(id));
        widgetsStore.initWidgets([{id: "catalog-plot", plotType: CatalogPlotType.D2Scatter, props: {id: "catalog-plot-0"}, widgetSettings: layoutSettings}], [], "regular");
        catalogStore.widgetBindings.restore({"catalog-plot-0": savedConfig}, [], new Map([[20, 2]]));

        expect(catalogStore.widgetBindings.displayedForWidget("catalog-plot-0").catalogFileId).toBe(2);
        expect(widgetsStore.catalogPlotWidgets.get("catalog-plot-0")?.xColumnName).toBe("FLUX_B");
        expect(saved("catalog-plot-0")?.catalogId).toBe(20);
    });

    test("switching from A to B and back to A saves catalog A's plot settings with catalog A's workspace ID", () => {
        showCatalog(1);
        catalogStore.catalogProfileStores.set(2, CreateEmptyProfileStore());
        WorkspaceIdRegistry.Instance.adopt(WorkspaceItemKind.Catalog, 1, 10);
        WorkspaceIdRegistry.Instance.adopt(WorkspaceItemKind.Catalog, 2, 20);

        const plotStoreAId = widgetsStore.addCatalogPlotWidget({xColumnName: "RA_A", yColumnName: "DEC_A", plotType: CatalogPlotType.D2Scatter}, "catalog-plot-0");
        catalogStore.widgetBindings.register("catalog-plot-component-0", 1, plotStoreAId as string);
        const plotStoreBId = widgetsStore.addCatalogPlotWidget({xColumnName: "FLUX_B", yColumnName: "MAG_B", plotType: CatalogPlotType.D2Scatter}, "catalog-plot-1");
        catalogStore.widgetBindings.register("catalog-plot-component-0", 2, plotStoreBId as string);

        catalogStore.widgetBindings.show("catalog-plot-component-0", 2);
        catalogStore.widgetBindings.show("catalog-plot-component-0", 1);

        expect(saved("catalog-plot-0")).toMatchObject({catalogId: 10, xColumnName: "RA_A", yColumnName: "DEC_A"});
    });

    test("saves a plot against the catalog it shows as the user moves between catalogs", () => {
        showCatalog(2);
        catalogStore.catalogProfileStores.set(3, CreateEmptyProfileStore());
        WorkspaceIdRegistry.Instance.adopt(WorkspaceItemKind.Catalog, 2, 20);
        WorkspaceIdRegistry.Instance.adopt(WorkspaceItemKind.Catalog, 3, 30);

        const plotStoreId = widgetsStore.addCatalogPlotWidget({xColumnName: "RA_A", yColumnName: "DEC_A", plotType: CatalogPlotType.D2Scatter}, "catalog-plot-0");
        catalogStore.widgetBindings.register("catalog-plot-component-0", 2, plotStoreId as string);
        expect(saved("catalog-plot-0")?.catalogId).toBe(20);

        // The user picks catalog C, then picks catalog B back.
        const plotStoreCId = widgetsStore.addCatalogPlotWidget({xColumnName: "FLUX_C", yColumnName: "MAG_C", plotType: CatalogPlotType.D2Scatter}, "catalog-plot-1");
        catalogStore.widgetBindings.register("catalog-plot-component-0", 3, plotStoreCId as string);
        catalogStore.widgetBindings.show("catalog-plot-component-0", 3);
        catalogStore.widgetBindings.show("catalog-plot-component-0", 2);

        expect(saved("catalog-plot-0")).toMatchObject({catalogId: 20, xColumnName: "RA_A", yColumnName: "DEC_A"});

        // The plot the user visited on the way belongs to catalog C.
        catalogStore.widgetBindings.show("catalog-plot-component-0", 3);
        expect(saved("catalog-plot-0")).toMatchObject({catalogId: 30, xColumnName: "FLUX_C"});
    });
});

describe("CatalogProfileStore streamed rows", () => {
    test("makes values computed from a column see the rows that arrive later", () => {
        const names = ["RA", "DEC"];
        const catalogHeader = names.map((name, index) => new CARTA.CatalogHeader({columnIndex: index, dataType: CARTA.ColumnType.Double, name}));
        const catalogData = new Map<number, ProcessedColumnData>(names.map((name, index) => [index, {dataType: CARTA.ColumnType.Double, data: [index, index + 1]}]));
        const store = new CatalogProfileStore({dataSize: 4, directory: "", fileId: 1, fileInfo: new CARTA.CatalogFileInfo({name: "test-catalog"})}, catalogHeader, catalogData, CatalogType.FILE);

        // Observed, so that a value computed from the column is cached the way the overlay's mapped
        // arrays are: it only recomputes if the data it read is marked as changed.
        const observedLengths: number[] = [];
        const dispose = autorun(() => observedLengths.push(store.get1DPlotData("RA").wcsData?.length ?? 0));
        expect(observedLengths).toEqual([2]);

        store.rows.accept(
            new CARTA.CatalogFilterResponse({
                fileId: 1,
                subsetDataSize: 2,
                subsetEndIndex: 4,
                requestEndIndex: 4,
                filterDataSize: 4,
                columns: {0: DoubleColumn([2, 3]), 1: DoubleColumn([3, 4])}
            })
        );

        expect(observedLengths).toEqual([2, 4]);
        dispose();
    });
});

describe("Catalog table widget selection", () => {
    const catalogStore = CatalogStore.Instance;
    const widgetsStore = WidgetsStore.Instance;

    function restoreTables(selectedCatalogIds: Record<string, number>, catalogIds: Map<number, number>) {
        const catalogWidgets = Object.fromEntries(Object.entries(selectedCatalogIds).map(([widgetId, catalogId]) => [widgetId, {type: "catalog-overlay" as const, catalogId}]));
        return catalogStore.widgetBindings.restore(catalogWidgets, [{id: 20, source: {type: "file", filename: "sources.vot"}}], catalogIds);
    }

    beforeEach(() => {
        rs.restoreAllMocks();
        catalogStore.catalogProfileStores.clear();
        catalogStore.catalogGLData.clear();
        catalogStore.catalogCounts.clear();
        catalogStore.catalogDisplayStores.forEach(displayStore => displayStore.dispose?.());
        catalogStore.catalogDisplayStores.clear();
        widgetsStore.catalogWidgets.clear();
        catalogStore.widgetBindings.componentIds().forEach(id => catalogStore.widgetBindings.closeComponent(id));
        Array.from(widgetsStore.catalogPlotWidgets.keys()).forEach(id => catalogStore.widgetBindings.deletePlot(id));
    });

    test("changes only the requested component when selecting by runtime ID", () => {
        catalogStore.catalogProfileStores.set(1, CreateEmptyProfileStore());
        catalogStore.catalogProfileStores.set(2, CreateEmptyProfileStore());
        WidgetsStore.Instance.getCatalogWidgetStore("catalog-overlay-0", 1);
        WidgetsStore.Instance.getCatalogWidgetStore("catalog-overlay-1", 1);

        expect(catalogStore.widgetBindings.show("catalog-overlay-0", 2)).toBe(true);
        expect(catalogStore.widgetBindings.catalogOf("catalog-overlay-0")).toBe(2);
        expect(catalogStore.widgetBindings.catalogOf("catalog-overlay-1")).toBe(1);
    });

    test("restores multiple widgets that show the same catalog", () => {
        catalogStore.catalogProfileStores.set(1, CreateEmptyProfileStore());
        // Catalog 1 is on the active image, which is what a widget can show.
        const frame = {frameInfo: {fileId: 7}, spatialSiblings: []};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({activeFrame: frame, imageViewConfigStore: {visibleFrames: [frame], applyConfig: rs.fn()}, overlaySettings: {applyConfig: rs.fn(() => [])}} as any);
        catalogStore.catalogImageIds.set(1, 7);
        catalogStore.catalogGLData.set(1, {x: new Float32Array(0), y: new Float32Array(0)});

        widgetsStore.initWidgets(
            [
                {id: "catalog-overlay", props: {id: "catalog-overlay-0"}, widgetSettings: {catalogFileId: 1}},
                {id: "catalog-overlay", props: {id: "catalog-overlay-1"}, widgetSettings: {catalogFileId: 1}}
            ],
            [],
            "regular"
        );

        expect(Array.from(widgetsStore.catalogWidgets.keys())).toEqual(["catalog-overlay-0", "catalog-overlay-1"]);
        expect(Array.from(widgetsStore.catalogWidgets.keys()).map(id => catalogStore.widgetBindings.catalogOf(id))).toEqual([1, 1]);
        catalogStore.catalogImageIds.clear();
    });

    test("recreates workspace widgets that are absent from the current layout", () => {
        const widgetStore = widgetsStore.getCatalogWidgetStore("catalog-overlay-0", 1);
        widgetStore.setWidgetId("catalog-widget-primary");
        const initialFloatingWidgetIds = new Set(widgetsStore.floatingWidgets.map(widget => widget.id));

        widgetsStore.restoreCatalogWidgets(["catalog-widget-primary", "catalog-widget-secondary"]);

        expect(Array.from(widgetsStore.catalogWidgets.values()).map(store => store.widgetId)).toEqual(["catalog-widget-primary", "catalog-widget-secondary"]);
        const restoredWidget = widgetsStore.floatingWidgets.find(widget => !initialFloatingWidgetIds.has(widget.id));
        expect(restoredWidget?.type).toBe("catalog-overlay");
        if (restoredWidget) {
            widgetsStore.removeFloatingWidget(restoredWidget.id);
        }
    });

    test("restores a catalog by the widget's stable ID after its component ID changes", () => {
        catalogStore.catalogProfileStores.set(1, CreateEmptyProfileStore());
        catalogStore.catalogProfileStores.set(2, CreateEmptyProfileStore());
        const widgetStore = WidgetsStore.Instance.getCatalogWidgetStore("catalog-overlay-0", 1);
        widgetStore.setWidgetId("catalog-widget-primary");

        expect(restoreTables({"catalog-widget-primary": 20}, new Map([[20, 2]]))).toEqual([]);
        expect(catalogStore.widgetBindings.catalogOf("catalog-overlay-0")).toBe(2);
    });

    test("does not confuse a stable widget ID with another widget's runtime component ID", () => {
        catalogStore.catalogProfileStores.set(1, CreateEmptyProfileStore());
        catalogStore.catalogProfileStores.set(2, CreateEmptyProfileStore());
        const stableWidget = widgetsStore.getCatalogWidgetStore("catalog-overlay-0", 1);
        const runtimeWidget = widgetsStore.getCatalogWidgetStore("catalog-overlay-1", 1);
        stableWidget.setWidgetId("catalog-overlay-1");
        runtimeWidget.setWidgetId("catalog-widget-secondary");

        expect(catalogStore.widgetBindings.show("catalog-overlay-1", 2)).toBe(true);
        expect(catalogStore.widgetBindings.catalogOf("catalog-overlay-0")).toBe(1);
        expect(catalogStore.widgetBindings.catalogOf("catalog-overlay-1")).toBe(2);

        expect(restoreTables({"catalog-overlay-1": 20}, new Map([[20, 2]]))).toEqual([]);
        expect(catalogStore.widgetBindings.catalogOf("catalog-overlay-0")).toBe(2);
    });

    test("replaces a closed catalog in every widget that was showing it", () => {
        [1, 2].forEach(catalogFileId => {
            catalogStore.catalogProfileStores.set(catalogFileId, CreateEmptyProfileStore());
            catalogStore.catalogImageIds.set(catalogFileId, 7);
        });
        widgetsStore.getCatalogWidgetStore("catalog-overlay-0", 1);
        widgetsStore.getCatalogWidgetStore("catalog-overlay-1", 1);

        catalogStore.widgetBindings.catalogClosed(1);

        expect(catalogStore.widgetBindings.catalogOf("catalog-overlay-0")).toBe(2);
        expect(catalogStore.widgetBindings.catalogOf("catalog-overlay-1")).toBe(2);
        catalogStore.catalogImageIds.clear();
    });

    test("keeps widget persistence IDs unique when a layout contains duplicates", () => {
        widgetsStore.initWidgets(
            [
                {id: "catalog-overlay", props: {id: "catalog-overlay-0"}, widgetSettings: {widgetId: "catalog-widget-primary"}},
                {id: "catalog-overlay", props: {id: "catalog-overlay-1"}, widgetSettings: {widgetId: "catalog-widget-primary"}}
            ],
            [],
            "regular"
        );

        const widgetIds = Array.from(widgetsStore.catalogWidgets.values()).map(widgetStore => widgetStore.widgetId);
        expect(new Set(widgetIds).size).toBe(widgetIds.length);
    });
});

describe("Catalog overlay widget in a layout", () => {
    const catalogStore = CatalogStore.Instance;
    const widgetsStore = WidgetsStore.Instance;
    const regularSettings = REGULAR_WIDGET_SETTINGS["catalog-overlay"];

    beforeEach(() => {
        rs.restoreAllMocks();
        catalogStore.catalogProfileStores.clear();
        catalogStore.catalogDisplayStores.forEach(displayStore => displayStore.dispose?.());
        catalogStore.catalogDisplayStores.clear();
        Array.from(widgetsStore.catalogWidgets.keys()).forEach(componentId => widgetsStore.deleteCatalogWidget(componentId));
        // Start a new layout, which forgets the catalogs that the last layout set the style of.
        widgetsStore.initWidgets([], [], "regular");
    });

    test("saves in a regular layout the catalog it shows, how its sources are drawn and where the table is split", () => {
        catalogStore.catalogProfileStores.set(1, CreateEmptyProfileStore());
        const displayStore = catalogStore.getOrCreateCatalogDisplayStore(1);
        displayStore.applyLayoutStyle(regularSettings);
        const widgetStore = widgetsStore.getCatalogWidgetStore("catalog-overlay-0", 1);
        widgetStore.setTableSeparatorPosition(regularSettings.tableSeparatorPosition);
        catalogStore.widgetBindings.initTable("catalog-overlay-0", 1);

        expect(widgetsStore.toWidgetSettingsConfig("catalog-overlay", "catalog-overlay-0", "regular")).toEqual(regularSettings);
        // The layout copy of a workspace names no catalog, and keeps how it is drawn with the catalog.
        expect(widgetsStore.toWidgetSettingsConfig("catalog-overlay", "catalog-overlay-0", "workspace")).toEqual({
            widgetId: "catalog-overlay-0",
            tableSeparatorPosition: regularSettings.tableSeparatorPosition,
            headerTableColumnWidths: [150, 75, 65, 100, 230],
            settingsTabId: widgetStore.settingsTabFor(1)
        });
    });

    test("saves no settings in a regular layout for a widget that shows no catalog", () => {
        widgetsStore.getCatalogWidgetStore("catalog-overlay-0");

        expect(widgetsStore.toWidgetSettingsConfig("catalog-overlay", "catalog-overlay-0", "regular")).toBeUndefined();
    });

    test("applies a regular layout by writing only how the sources are drawn to the display store of the saved catalog", () => {
        catalogStore.catalogProfileStores.set(1, CreateEmptyProfileStore());
        const displayStore = catalogStore.getOrCreateCatalogDisplayStore(1);
        displayStore.setxAxis("RA");

        (widgetsStore as any).addWidgetByType("catalog-overlay", {...regularSettings, widgetId: "table-a", headerTableColumnWidths: [1, 2, 3, 4, 5]}, "catalog-overlay-0", "regular");

        expect(displayStore.toLayoutStyle()).toEqual({catalogColor: "#ff00ff", highlightColor: "#00ff00", catalogSize: 20, catalogShape: 2, thickness: 3});
        expect(displayStore.xAxis).toBe("RA");
        const widgetStore = widgetsStore.catalogWidgets.get("catalog-overlay-0")!;
        expect(widgetStore.tableSeparatorPosition).toBe("40%");
        // What only the layout copy of a workspace keeps is not applied.
        expect(widgetStore.widgetId).toBe("catalog-overlay-0");
        expect(widgetStore.headerTableColumnWidths).toEqual([150, 75, 65, 100, 230]);
    });

    test("shows the catalog with the saved file ID, and keeps how its sources are drawn for when it opens", () => {
        (widgetsStore as any).addWidgetByType("catalog-overlay", regularSettings, "catalog-overlay-0", "regular");

        expect(catalogStore.getCatalogDisplayStore(1)?.toLayoutStyle()).toEqual({catalogColor: "#ff00ff", highlightColor: "#00ff00", catalogSize: 20, catalogShape: 2, thickness: 3});
        expect(catalogStore.widgetBindings.catalogOf("catalog-overlay-0")).toBe(1);
        // Saving the layout again keeps what it applied, though the catalog has not opened.
        expect(widgetsStore.toWidgetSettingsConfig("catalog-overlay", "catalog-overlay-0", "regular")).toEqual(regularSettings);
    });

    test("removes the display store that a regular layout made for a catalog that did not open, when the next layout is applied", () => {
        catalogStore.catalogProfileStores.set(2, CreateEmptyProfileStore());
        widgetsStore.initWidgets(
            [
                {id: "catalog-overlay", props: {id: "catalog-overlay-0"}, widgetSettings: regularSettings},
                {id: "catalog-overlay", props: {id: "catalog-overlay-1"}, widgetSettings: {...regularSettings, catalogFileId: 2}}
            ],
            [],
            "regular"
        );
        expect(Array.from(catalogStore.catalogDisplayStores.keys()).sort()).toEqual([1, 2]);

        widgetsStore.initWidgets([], [], "regular");

        // The display store of the open catalog stays.
        expect(Array.from(catalogStore.catalogDisplayStores.keys())).toEqual([2]);
    });

    test("removes the display store that a regular layout made for a catalog that did not open, also while another catalog is opening", () => {
        widgetsStore.initWidgets([{id: "catalog-overlay", props: {id: "catalog-overlay-0"}, widgetSettings: {...regularSettings, catalogFileId: 2}}], [], "regular");
        (catalogStore as any).pendingFileIds.add(1);

        widgetsStore.initWidgets([], [], "regular");

        (catalogStore as any).pendingFileIds.delete(1);
        expect(catalogStore.getCatalogDisplayStore(2)).toBeUndefined();
    });

    test("removes the display store that a regular layout made for a catalog that did not open, before a workspace is restored", () => {
        widgetsStore.initWidgets([{id: "catalog-overlay", props: {id: "catalog-overlay-0"}, widgetSettings: regularSettings}], [], "regular");

        widgetsStore.removeUnopenedLayoutDisplayStores();

        expect(catalogStore.getCatalogDisplayStore(1)).toBeUndefined();
    });

    test("gives a widget whose regular layout names no catalog the table split of the widget that names catalog 1", () => {
        widgetsStore.initWidgets(
            [
                {id: "catalog-overlay", props: {id: "catalog-overlay-0"}, widgetSettings: {tableSeparatorPosition: "10%"}},
                {id: "catalog-overlay", props: {id: "catalog-overlay-1"}, widgetSettings: regularSettings}
            ],
            [],
            "regular"
        );

        expect(widgetsStore.catalogWidgets.get("catalog-overlay-0")!.tableSeparatorPosition).toBe("40%");
    });

    test("sets the size of the sources as they are drawn, and leaves the size that the settings show", () => {
        catalogStore.catalogProfileStores.set(1, CreateEmptyProfileStore());
        const displayStore = catalogStore.getOrCreateCatalogDisplayStore(1);
        const showedSize = displayStore.showedCatalogSize;

        displayStore.applyLayoutStyle({catalogSize: 20});

        expect(displayStore.catalogSize).toBe(20);
        expect(displayStore.showedCatalogSize).toBe(showedSize);
        expect(displayStore.toLayoutStyle().catalogSize).toBe(20);
    });

    test("does not show a catalog that is not open for the layout copy of a workspace", () => {
        (widgetsStore as any).addWidgetByType("catalog-overlay", {catalogFileId: 1}, "catalog-overlay-0", "workspace");

        expect(catalogStore.widgetBindings.catalogOf("catalog-overlay-0")).toBeUndefined();
    });

    test("applies the settings of only the first widget of a regular layout that names a catalog", () => {
        widgetsStore.initWidgets(
            [
                {id: "catalog-overlay", props: {id: "catalog-overlay-0"}, widgetSettings: regularSettings},
                {id: "catalog-overlay", props: {id: "catalog-overlay-1"}, widgetSettings: {...regularSettings, catalogColor: "#000000", tableSeparatorPosition: "10%"}}
            ],
            [],
            "regular"
        );

        expect(catalogStore.getCatalogDisplayStore(1)?.catalogColor).toBe("#ff00ff");
        // The second widget names the same catalog as the first, so it has the table split of the first.
        expect(widgetsStore.catalogWidgets.get("catalog-overlay-1")!.tableSeparatorPosition).toBe("40%");
    });

    test("shows the catalog with the file ID 1 when a regular layout names no catalog, and saves its style only while that catalog is open", () => {
        widgetsStore.initWidgets(
            [
                {id: "catalog-overlay", props: {id: "catalog-overlay-0"}, widgetSettings: {tableSeparatorPosition: "40%"}},
                {id: "catalog-overlay", props: {id: "catalog-overlay-1"}}
            ],
            [],
            "regular"
        );

        expect(catalogStore.widgetBindings.catalogOf("catalog-overlay-0")).toBe(1);
        expect(catalogStore.widgetBindings.catalogOf("catalog-overlay-1")).toBe(1);
        expect(widgetsStore.toWidgetSettingsConfig("catalog-overlay", "catalog-overlay-0", "regular")).toBeUndefined();

        catalogStore.catalogProfileStores.set(1, CreateEmptyProfileStore());
        catalogStore.getOrCreateCatalogDisplayStore(1);
        expect(widgetsStore.toWidgetSettingsConfig("catalog-overlay", "catalog-overlay-0", "regular")).toEqual(expect.objectContaining({catalogFileId: 1, catalogColor: catalogStore.getCatalogDisplayStore(1)!.catalogColor}));
    });

    test("shows the first active catalog in a widget from the toolbar, which has no settings", () => {
        (widgetsStore as any).addWidgetByType("catalog-overlay", null, "catalog-overlay-0", "regular");

        expect(catalogStore.widgetBindings.catalogOf("catalog-overlay-0")).toBeUndefined();
    });

    test("applies nothing when a regular layout names no catalog", () => {
        (widgetsStore as any).addWidgetByType("catalog-overlay", {tableSeparatorPosition: "40%"}, "catalog-overlay-0", "regular");

        expect(widgetsStore.catalogWidgets.get("catalog-overlay-0")!.tableSeparatorPosition).not.toBe("40%");
        expect(catalogStore.catalogDisplayStores.size).toBe(0);
    });

    test("ignores how the sources are drawn in the layout copy of a workspace, which restores each catalog's display itself", () => {
        catalogStore.catalogProfileStores.set(1, CreateEmptyProfileStore());
        const displayStore = catalogStore.getOrCreateCatalogDisplayStore(1);
        const style = displayStore.toLayoutStyle();

        (widgetsStore as any).addWidgetByType("catalog-overlay", {...regularSettings, widgetId: "table-a", headerTableColumnWidths: [1, 2, 3, 4, 5]}, "catalog-overlay-0", "workspace");

        expect(displayStore.toLayoutStyle()).toEqual(style);
        const widgetStore = widgetsStore.catalogWidgets.get("catalog-overlay-0")!;
        expect(widgetStore.widgetId).toBe("table-a");
        expect(widgetStore.headerTableColumnWidths).toEqual([1, 2, 3, 4, 5]);
    });
});

describe("Catalog widget selection lifecycle", () => {
    const catalogStore = CatalogStore.Instance;
    const widgetsStore = WidgetsStore.Instance;

    beforeEach(() => {
        catalogStore.catalogImageIds.clear();
        widgetsStore.catalogWidgets.clear();
    });

    test("preserves a valid selection and falls back invalid widgets to the active image", () => {
        widgetsStore.getCatalogWidgetStore("catalog-overlay-0", 2);
        widgetsStore.getCatalogWidgetStore("catalog-overlay-1", 99);
        [2, 3].forEach(catalogFileId => catalogStore.catalogImageIds.set(catalogFileId, 7));

        catalogStore.resetActiveCatalogFile(7);

        expect(catalogStore.widgetBindings.catalogOf("catalog-overlay-0")).toBe(2);
        expect(catalogStore.widgetBindings.catalogOf("catalog-overlay-1")).toBe(2);
    });
});

describe("CatalogProfileStore.ensureColumnsRequested", () => {
    /** A catalog with more columns than it displays by default. */
    function createProfileStore(): CatalogProfileStore {
        const names = ["Name", "RA", "DEC", "Fmag", "Bmag", "Vmag", "PA", "Dist", "Note", "Ref", "Extra"];
        const catalogHeader = names.map((name, index) => new CARTA.CatalogHeader({columnIndex: index, dataType: CARTA.ColumnType.Double, name}));
        const store = new CatalogProfileStore({dataSize: 200, directory: "", fileId: 1, fileInfo: new CARTA.CatalogFileInfo({name: "test-catalog"})}, catalogHeader, new Map(), CatalogType.FILE);
        names.forEach(name => store.setHeaderDisplay(name === "Name", name));
        store.rows.setColumns(store.columnIndices);
        return store;
    }

    /** The columns the next request that is not given its own asks for. */
    function requestedColumns(store: CatalogProfileStore) {
        return store.rows.loadForPlot()?.columnIndices;
    }

    test("adds mapped columns that are not displayed to the request", () => {
        expect(requestedColumns(createProfileStore())).toEqual([0]);
        const store = createProfileStore();

        expect(store.ensureColumnsRequested(["RA", "DEC"])).toBe(true);

        expect(requestedColumns(store)).toEqual([0, 1, 2]);
    });

    test("leaves the request alone when every column is already asked for", () => {
        const store = createProfileStore();
        store.ensureColumnsRequested(["RA", "DEC"]);

        expect(store.ensureColumnsRequested(["Name", "RA", "DEC"])).toBe(false);
        expect(requestedColumns(store)).toEqual([0, 1, 2]);
    });

    test("leaves a column the table hides hidden", () => {
        const store = createProfileStore();

        store.ensureColumnsRequested(["RA", "DEC"]);

        // Asked for, so the rows carry them; still hidden, because the overlay needing a column is
        // not a reason to put it back in the table the user arranged.
        expect(requestedColumns(store)).toEqual([0, 1, 2]);
        expect(store.displayedColumnHeaders.map(header => header.name)).toEqual(["Name"]);
        expect(store.toTableConfig().displayedColumns).toEqual(["Name"]);
    });

    test("saves how many rows a file catalog has loaded, which its plots are drawn from", () => {
        const store = createProfileStore();
        runInAction(() => (store.rows.visibleRowCount = 150));

        expect(store.toTableConfig().loadedRows).toBe(150);
    });

    test("saves the filter its rows were asked for with, not text still being edited", () => {
        const store = createProfileStore();
        store.setColumnFilter("> 2", "Name");
        store.rows.applyFilters(store.getTableFilters(), store.columnIndices);

        store.setColumnFilter("> 5", "Name");
        store.setColumnFilter("> 1", "RA");

        expect(store.toTableConfig().columnSettings).toEqual({Name: {filter: "> 2", width: undefined}});
    });

    test("saves a filter it was given back as the one its rows are asked for with", () => {
        const store = createProfileStore();

        store.applyTableConfig({columnSettings: {Name: {filter: "> 2"}}});

        expect(store.toTableConfig().columnSettings).toEqual({Name: {filter: "> 2", width: undefined}});
    });

    test.each([
        ["file", CatalogType.FILE],
        ["online", CatalogType.SIMBAD]
    ])("restores an applied %s catalog filter without a pending table update", (_label, catalogType) => {
        const profileStoreConstructor = catalogType === CatalogType.FILE ? CatalogProfileStore : CatalogOnlineQueryProfileStore;
        const store = new profileStoreConstructor(
            {dataSize: 3, directory: "", fileId: 1, fileInfo: new CARTA.CatalogFileInfo({name: "test-catalog"})},
            [new CARTA.CatalogHeader({columnIndex: 0, dataType: CARTA.ColumnType.Double, name: "Name"})],
            new Map([[0, {dataType: CARTA.ColumnType.Double, data: [1, 3, 5]}]]),
            catalogType
        );
        store.setHeaderDisplay(true, "Name");

        store.applyTableConfig({columnSettings: {Name: {filter: "> 2"}}, maxRows: 3});

        expect(store.hasFilter).toBe(true);
        expect(store.shouldUpdateTableView).toBe(false);
        expect(store.toTableConfig().columnSettings).toEqual({Name: {filter: "> 2", width: undefined}});

        store.setColumnFilter("> 4", "Name");

        expect(store.shouldUpdateTableView).toBe(true);
        expect(store.toTableConfig().columnSettings).toEqual({Name: {filter: "> 2", width: undefined}});
    });

    test("saves no filter once its filters are reset", () => {
        const store = createProfileStore();
        store.setColumnFilter("> 2", "Name");
        store.rows.applyFilters(store.getTableFilters(), store.columnIndices);

        store.resetUserFilters();
        store.rows.reset(store.columnIndices);

        expect(store.toTableConfig().columnSettings).toBeUndefined();
    });

    test("saves where its table is scrolled to", () => {
        const store = createProfileStore();
        expect(store.toTableConfig().scrollPosition).toBeUndefined();

        store.setTableScrollPosition(12.5, 437);

        expect(store.toTableConfig().scrollPosition).toEqual({left: 12.5, top: 437});
    });

    test("scrolls a restored table back once its rows have loaded, and only once", () => {
        const store = createProfileStore();
        store.applyTableConfig({scrollPosition: {left: 12.5, top: 437}});
        // Saved again before the table is shown, it keeps where the workspace left it.
        expect(store.toTableConfig().scrollPosition).toEqual({left: 12.5, top: 437});

        // Its preview holds 50 rows while the saved query's rows are on their way.
        runInAction(() => (store.rows.isLoading = true));
        expect(store.takePendingTableScrollPosition()).toBeUndefined();

        runInAction(() => (store.rows.isLoading = false));
        expect(store.takePendingTableScrollPosition()).toEqual({left: 12.5, top: 437});
        expect(store.takePendingTableScrollPosition()).toBeUndefined();
        expect(store.toTableConfig().scrollPosition).toEqual({left: 12.5, top: 437});
    });

    test("saves no loaded row count for an online catalog, which holds all of its rows", () => {
        const catalogHeader = [new CARTA.CatalogHeader({columnIndex: 0, dataType: CARTA.ColumnType.Double, name: "RA"})];
        const store = new CatalogOnlineQueryProfileStore({dataSize: 2, directory: "", fileId: 1, fileInfo: new CARTA.CatalogFileInfo({name: "simbad"})}, catalogHeader, new Map(), CatalogType.SIMBAD);

        expect(store.toTableConfig().loadedRows).toBeUndefined();
    });
});

describe("CatalogStore.restoreCatalogFromWorkspace", () => {
    const catalogStore = CatalogStore.Instance;
    const names = ["RA", "DEC", "FLUX"];
    const catalogHeader = names.map((name, index) => new CARTA.CatalogHeader({columnIndex: index, dataType: CARTA.ColumnType.Double, name, units: "deg"}));
    const overlay = {xAxis: "RA", yAxis: "DEC", system: CatalogSystemType.ICRS};
    let sendCatalogFilter: MockInstance;

    function catalogData(): Map<number, ProcessedColumnData> {
        return new Map<number, ProcessedColumnData>(names.map((name, index) => [index, {dataType: CARTA.ColumnType.Double, data: [index, index + 1]}]));
    }

    /** A file-based catalog as it is right after being opened: showing a preview of its first rows. */
    function openFileCatalog(dataSize: number): CatalogProfileStore {
        const profileStore = new CatalogProfileStore({dataSize, directory: "", fileId: 1, fileInfo: new CARTA.CatalogFileInfo({name: "test-catalog"})}, catalogHeader, catalogData(), CatalogType.FILE);
        catalogStore.catalogProfileStores.set(1, profileStore);
        return profileStore;
    }

    beforeEach(() => {
        rs.restoreAllMocks();
        catalogStore.catalogProfileStores.clear();
        catalogStore.catalogGLData.clear();
        catalogStore.catalogCounts.clear();
        catalogStore.catalogDisplayStores.forEach(displayStore => displayStore.dispose());
        catalogStore.catalogDisplayStores.clear();
        catalogStore.resetRequests("test setup");
        rs.spyOn(AppStore.Instance, "getFrame").mockReturnValue({isValidWcs: false, wcsInfo: 0} as any);
        AppStore.Instance.setActiveImage({type: ImageType.FRAME, store: {frameInfo: {fileId: 10, fileInfo: {}}, restFreqStore: {customRestFreq: {}}}} as any);
        rs.spyOn(catalogStore, "imageIdOf").mockReturnValue(10);
        rs.spyOn(catalogStore, "convertToImageCoordinate").mockImplementation(rs.fn());
        sendCatalogFilter = rs.spyOn(AppStore.Instance.backendService, "setCatalogFilterRequest").mockReturnValue(1);
        // Restore runs while a workspace is loading, which keeps axis auto-selection out of its requests.
        runInAction(() => (AppStore.Instance.isLoadingWorkspace = true));
    });

    afterEach(() => {
        catalogStore.resetRequests("test cleanup");
        AppStore.Instance.setActiveImage(null);
        runInAction(() => (AppStore.Instance.isLoadingWorkspace = false));
    });

    test("does nothing for a catalog that is not loaded", async () => {
        await expect(catalogStore.restoreCatalogFromWorkspace(1, {overlay})).resolves.toEqual({success: false, didStart: false, message: "The catalog is not loaded"});
        expect(sendCatalogFilter).not.toHaveBeenCalled();
    });

    test("returns a failed completion when the backend cannot start the row request", async () => {
        const profileStore = openFileCatalog(200);
        sendCatalogFilter.mockReturnValue(false);

        await expect(catalogStore.restoreCatalogFromWorkspace(1)).resolves.toEqual({success: false, didStart: false, message: "The catalog request could not be sent"});

        expect(profileStore.rows.isLoading).toBe(false);
        expect(profileStore.rows.isStreaming).toBe(false);
    });

    test("returns a failed completion when sending the row request throws", async () => {
        const profileStore = openFileCatalog(200);
        sendCatalogFilter.mockImplementation(() => {
            throw new Error("connection lost");
        });
        rs.spyOn(console, "error").mockImplementation(rs.fn());

        await expect(catalogStore.restoreCatalogFromWorkspace(1)).resolves.toEqual({success: false, didStart: false, message: "The catalog request could not be sent"});

        expect(profileStore.rows.isLoading).toBe(false);
        expect(profileStore.rows.isStreaming).toBe(false);
    });

    test("drops the preview rows and asks for the catalog again from its first row", () => {
        const profileStore = openFileCatalog(200);
        profileStore.setColumnFilter("> 1", "FLUX");
        profileStore.rows.setActiveQuery(profileStore.getTableFilters(), "RA", CARTA.SortingType.Ascending, profileStore.columnIndices);
        // The rows the catalog opened with were read before those were applied.
        expect(profileStore.rows.loadedRowCount).toBe(50);

        catalogStore.restoreCatalogFromWorkspace(1, {overlay});

        expect(profileStore.rows.visibleRowCount).toBe(0);
        expect(profileStore.rows.loadedRowCount).toBe(0);
        expect(profileStore.rows.mode).toBe(CatalogUpdateMode.ViewUpdate);
        expect(sendCatalogFilter).toHaveBeenCalledTimes(1);
        const filter = sendCatalogFilter.mock.calls[0][0];
        expect(filter.subsetStartIndex).toBe(0);
        expect(filter.subsetDataSize).toBe(200);
        expect(filter.sortColumn).toBe("RA");
        expect(filter.filterConfigs).toHaveLength(1);
        expect(catalogStore.getCatalogDisplayStore(1)?.plottedImageOverlayXAxis).toBe("RA");
    });

    test("uses the saved overlay row limit independently of the table row limit", () => {
        openFileCatalog(200);
        const displayStore = catalogStore.getOrCreateCatalogDisplayStore(1);
        const convertSpy = rs.spyOn(catalogStore, "convertToImageCoordinate").mockImplementation(rs.fn());

        catalogStore.restoreCatalogFromWorkspace(1, {overlay: {...overlay, maxRows: 3}});

        expect(displayStore.plottedImageOverlayMaxRows).toBe(3);
        expect(convertSpy).not.toHaveBeenCalled();
        expect(sendCatalogFilter.mock.calls[0][0].subsetDataSize).toBe(200);
    });

    test("requests enough rows for a larger overlay while keeping the table limit", () => {
        const profileStore = openFileCatalog(200);
        profileStore.setMaxRows(100);

        catalogStore.restoreCatalogFromWorkspace(1, {overlay: {...overlay, maxRows: 200}});

        expect(profileStore.rows.rowLimit).toBe(100);
        expect(sendCatalogFilter.mock.calls[0][0].subsetDataSize).toBe(200);

        profileStore.rows.accept(new CARTA.CatalogFilterResponse({subsetDataSize: 200, subsetEndIndex: 200, requestEndIndex: 200, filterDataSize: 200}));
        expect(profileStore.rows.visibleRowCount).toBe(100);
        expect(profileStore.rows.loadedRowCount).toBe(200);
    });

    test("limits every streamed overlay batch to the saved overlay row limit", () => {
        rs.spyOn(catalogStore, "convertToImageCoordinate").mockRestore();
        const updatePositionArray = rs.spyOn(CatalogWebGLService.Instance, "updatePositionArray").mockImplementation(rs.fn());
        catalogStore.addCatalog(1, 10);
        expect(catalogStore.catalogGLData.has(1)).toBe(true);

        catalogStore.convertToImageCoordinate(1, [10, 11, 12], [20, 21, 22], 0 as any, "", "", {system: CatalogSystemType.Pixel0, equinox: undefined, epoch: undefined}, 2, 3, 2);

        expect(Array.from(catalogStore.catalogGLData.get(1)?.x ?? [])).toEqual([10, 11, 0, 0, 0, 0, 0, 0, 0, 0]);
        expect(updatePositionArray).toHaveBeenCalledWith(1, expect.any(Float32Array), 0);
        expect(updatePositionArray.mock.calls[0][1]).toHaveLength(4);
    });

    test("resolves a workspace restore only after the final catalog response", async () => {
        openFileCatalog(200);
        sendCatalogFilter.mockReturnValue(1);

        let isSettled = false;
        const completion = catalogStore.restoreCatalogFromWorkspace(1).then(result => {
            isSettled = result.success;
            return result;
        });

        await Promise.resolve();
        expect(isSettled).toBe(false);

        catalogStore.handleFilterStream({requestId: 1, message: new CARTA.CatalogFilterResponse({fileId: 1, progress: 1, subsetDataSize: 0, subsetEndIndex: 0})});
        await expect(completion).resolves.toEqual({success: true, didStart: true});
        expect(isSettled).toBe(true);
    });

    test("returns the superseded outcome to the first Restore when a later request takes over", async () => {
        openFileCatalog(200);
        sendCatalogFilter.mockReturnValueOnce(1).mockReturnValueOnce(2);

        const first = catalogStore.restoreCatalogFromWorkspace(1);
        const second = catalogStore.restoreCatalogFromWorkspace(1);

        await expect(first).resolves.toEqual({success: false, didStart: true, message: "The catalog restore was superseded"});
        catalogStore.handleFilterStream({requestId: 2, message: new CARTA.CatalogFilterResponse({fileId: 1, progress: 1, subsetDataSize: 0, subsetEndIndex: 0})});
        await expect(second).resolves.toEqual({success: true, didStart: true});
    });

    test("keeps refusing a closed catalog's responses once its file ID is opened again", () => {
        rs.spyOn(AppStore.Instance, "getFrame").mockReturnValue(undefined as any);
        rs.spyOn(CatalogWebGLService.Instance, "clearTexture").mockImplementation(rs.fn());
        openFileCatalog(200);
        sendCatalogFilter.mockReturnValue(4);
        catalogStore.restoreCatalogFromWorkspace(1);

        rs.spyOn(AppStore.Instance.backendService, "closeCatalogFile").mockReturnValue(true);
        catalogStore.close(1);
        // The lowest free file ID is handed to the next catalog opened, which has not yet asked for
        // anything of its own.
        openFileCatalog(200);

        expect(catalogStore.catalogRequests.accepts(1, 4)).toBe(false);
        catalogStore.catalogRequests.failAll("test cleanup");
    });

    test("cleans loading state when a restore fails", async () => {
        const profileStore = openFileCatalog(200);
        sendCatalogFilter.mockReturnValue(1);

        const completion = catalogStore.restoreCatalogFromWorkspace(1);
        expect(profileStore.rows.isLoading).toBe(true);
        expect(profileStore.rows.isStreaming).toBe(true);

        catalogStore.failRequest(1, "catalog request failed");

        await expect(completion).resolves.toEqual({success: false, didStart: true, message: "catalog request failed"});
        expect(profileStore.rows.isLoading).toBe(false);
        expect(profileStore.rows.isStreaming).toBe(false);
    });

    test("uses an idle timeout that is refreshed by catalog responses", async () => {
        rs.useFakeTimers();
        try {
            openFileCatalog(200);
            sendCatalogFilter.mockReturnValue(1);
            const completion = catalogStore.restoreCatalogFromWorkspace(1);

            rs.advanceTimersByTime(29_999);
            catalogStore.handleFilterStream({requestId: 1, message: new CARTA.CatalogFilterResponse({fileId: 1, progress: 0.5, subsetDataSize: 0, subsetEndIndex: 0})});
            rs.advanceTimersByTime(29_999);
            expect(rs.getTimerCount()).toBeGreaterThan(0);

            rs.advanceTimersByTime(1);
            await expect(completion).resolves.toEqual({success: false, didStart: true, message: "Timed out waiting for catalog data"});
        } finally {
            rs.useRealTimers();
        }
    });

    test("asks for a column the overlay is mapped from even when the saved table hides it", () => {
        openFileCatalog(200).setDisplayedColumns(["FLUX"]);

        catalogStore.restoreCatalogFromWorkspace(1, {overlay});

        expect(sendCatalogFilter.mock.calls[0][0].columnIndices).toEqual([0, 1, 2]);
    });

    test("asks for a column the display config maps even when no overlay was saved", () => {
        openFileCatalog(200).setDisplayedColumns(["RA", "DEC"]);
        catalogStore.getOrCreateCatalogDisplayStore(1).setColorMapColumn("FLUX");

        catalogStore.restoreCatalogFromWorkspace(1);

        expect(sendCatalogFilter.mock.calls[0][0].columnIndices).toEqual([0, 1, 2]);
        expect(catalogStore.getCatalogDisplayStore(1)?.hasPlottedImageOverlay).toBe(false);
    });

    test("requests the columns of the selection fingerprint and every row up to the last selected one", () => {
        const profileStore = openFileCatalog(200);
        profileStore.setDisplayedColumns(["RA"]);

        catalogStore.restoreCatalogFromWorkspace(1, {selection: {rowRanges: [[124, 124]], columns: ["FLUX"], contentHash: "0123456789abcdef"}});

        expect(sendCatalogFilter.mock.calls[0][0].columnIndices).toEqual([0, 2]);
        expect(sendCatalogFilter.mock.calls[0][0].subsetStartIndex).toBe(0);
        expect(sendCatalogFilter.mock.calls[0][0].subsetDataSize).toBe(125);
        expect(profileStore.displayedColumnHeaders.map(header => header.name)).toEqual(["RA"]);
    });

    test("asks again for the rows a catalog was scrolled or plotted to, not only the table's first chunk", () => {
        const profileStore = openFileCatalog(200);

        catalogStore.restoreCatalogFromWorkspace(1, {loadedRows: 150});

        expect(profileStore.rows.mode).toBe(CatalogUpdateMode.TableUpdate);
        expect(sendCatalogFilter.mock.calls[0][0].subsetStartIndex).toBe(0);
        expect(sendCatalogFilter.mock.calls[0][0].subsetDataSize).toBe(150);
        profileStore.rows.accept(new CARTA.CatalogFilterResponse({subsetDataSize: 150, subsetEndIndex: 150, requestEndIndex: 150, filterDataSize: 200, progress: 1}));
        expect(profileStore.rows.visibleRowCount).toBe(150);
    });

    test("asks for no more loaded rows than the table limit, and no fewer than its first chunk", () => {
        const profileStore = openFileCatalog(200);
        profileStore.setMaxRows(100);

        catalogStore.restoreCatalogFromWorkspace(1, {loadedRows: 180});
        // Read before the next restore: the profile sends the one request object it keeps.
        expect(sendCatalogFilter.mock.calls[0][0].subsetDataSize).toBe(100);

        catalogStore.restoreCatalogFromWorkspace(1, {loadedRows: 10});
        expect(sendCatalogFilter.mock.calls[1][0].subsetDataSize).toBe(50);
    });

    test("restores the table alone when no overlay was saved", () => {
        const profileStore = openFileCatalog(200);

        catalogStore.restoreCatalogFromWorkspace(1);

        expect(profileStore.rows.mode).toBe(CatalogUpdateMode.TableUpdate);
        expect(sendCatalogFilter.mock.calls[0][0].subsetStartIndex).toBe(0);
    });

    test("draws an online catalog without asking for its rows again", async () => {
        catalogStore.catalogProfileStores.set(1, new CatalogOnlineQueryProfileStore({dataSize: 2, directory: "", fileId: 1, fileInfo: new CARTA.CatalogFileInfo({name: "simbad"})}, catalogHeader, catalogData(), CatalogType.SIMBAD));

        await expect(catalogStore.restoreCatalogFromWorkspace(1, {overlay})).resolves.toEqual({success: true, didStart: true});

        expect(sendCatalogFilter).not.toHaveBeenCalled();
        expect(catalogStore.getCatalogDisplayStore(1)?.plottedImageOverlayXAxis).toBe("RA");
    });
});

describe("CatalogStore request lifecycle", () => {
    const catalogStore = CatalogStore.Instance;
    const catalogFileId = 30_001;
    const names = ["RA", "DEC", "FLUX"];
    const catalogHeader = names.map((name, index) => new CARTA.CatalogHeader({columnIndex: index, dataType: CARTA.ColumnType.Double, name, units: "deg"}));
    let sendFilter: MockInstance;

    function openCatalog(): CatalogProfileStore {
        const data = new Map<number, ProcessedColumnData>(names.map((name, index) => [index, {dataType: CARTA.ColumnType.Double, data: [index, index + 1]}]));
        const profileStore = new CatalogProfileStore({dataSize: 100, directory: "", fileId: catalogFileId, fileInfo: new CARTA.CatalogFileInfo({name: "sources.vot"})}, catalogHeader, data, CatalogType.FILE);
        catalogStore.catalogProfileStores.set(catalogFileId, profileStore);
        // Rows are only asked for a catalog on an image.
        catalogStore.catalogImageIds.set(catalogFileId, image.frameInfo.fileId);
        catalogStore.getOrCreateCatalogDisplayStore(catalogFileId);
        return profileStore;
    }

    const image = {frameInfo: {fileId: 10, fileInfo: {}}, restFreqStore: {customRestFreq: {}}, isValidWcs: false, wcsInfo: 0};

    beforeEach(() => {
        rs.restoreAllMocks();
        catalogStore.resetRequests("test setup");
        catalogStore.catalogProfileStores.clear();
        catalogStore.catalogImageIds.clear();
        catalogStore.catalogDisplayStores.forEach(displayStore => displayStore.dispose());
        catalogStore.catalogDisplayStores.clear();
        AppStore.Instance.setActiveImage({type: ImageType.FRAME, store: image} as any);
        rs.spyOn(AppStore.Instance, "getFrame").mockImplementation(fileId => (fileId === image.frameInfo.fileId ? image : undefined) as any);
        sendFilter = rs.spyOn(AppStore.Instance.backendService, "setCatalogFilterRequest").mockReturnValue(11);
    });

    afterEach(() => {
        AppStore.Instance.setActiveImage(null);
        catalogStore.catalogImageIds.clear();
        catalogStore.resetRequests("test cleanup");
    });

    test("stops loading a catalog whose rows were being scrolled in when the connection is lost", () => {
        const profileStore = openCatalog();
        runInAction(() => (profileStore.rows.loadedRowCount = 2));
        runInAction(() => (profileStore.rows.isLoading = false));
        catalogStore.requestMoreRows(catalogFileId);
        expect(profileStore.rows.isLoading).toBe(true);

        // Nothing waits for a scroll's rows, and the responses that would end it will never come.
        catalogStore.resetRequests("The server connection was lost");

        expect(profileStore.rows.isLoading).toBe(false);
        expect(catalogStore.streamingCatalogNames).toEqual([]);
    });

    test("asks again for the rows that a lost connection interrupted, for the same purpose and with the same query", () => {
        const profileStore = openCatalog();
        const {rows} = profileStore;
        const lose = () => catalogStore.resetRequests("The server connection was lost");
        const lastRequest = () => sendFilter.mock.lastCall?.[0] as CARTA.CatalogFilterRequest;

        // All rows are there: the backend needs no request.
        runInAction(() => Object.assign(rows, {loadedRowCount: 50, visibleRowCount: 50, isLoading: false}));
        lose();
        catalogStore.requestInterruptedRows(catalogFileId);
        expect(sendFilter).not.toHaveBeenCalled();

        // A sorted table loses its first rows on their way.
        catalogStore.requestSortedRows(catalogFileId, "FLUX", CARTA.SortingType.Descending);
        lose();
        catalogStore.requestInterruptedRows(catalogFileId);
        expect(sendFilter).toHaveBeenCalledTimes(2);
        expect(lastRequest()).toMatchObject({sortColumn: "FLUX", sortingType: CARTA.SortingType.Descending, subsetStartIndex: 0, subsetDataSize: 50});

        // Also when the connection is lost again before the catalog is open.
        lose();
        lose();
        catalogStore.requestInterruptedRows(catalogFileId);
        catalogStore.requestInterruptedRows(catalogFileId);
        expect(sendFilter).toHaveBeenCalledTimes(3);

        // A plot needs all rows.
        runInAction(() => Object.assign(rows, {isLoading: false}));
        catalogStore.requestPlotRows(catalogFileId);
        lose();
        catalogStore.requestInterruptedRows(catalogFileId);
        expect(sendFilter).toHaveBeenCalledTimes(5);
        expect(lastRequest().subsetDataSize).toBe(100);
    });

    test("asks for a catalog's rows while no image is in front, as a restore can", () => {
        const profileStore = openCatalog();
        runInAction(() => (profileStore.rows.loadedRowCount = 2));
        runInAction(() => (profileStore.rows.isLoading = false));
        AppStore.Instance.setActiveImage(null);

        catalogStore.requestMoreRows(catalogFileId);

        expect(sendFilter).toHaveBeenCalledTimes(1);
    });

    test("asks for no rows of a catalog whose image is gone", () => {
        const profileStore = openCatalog();
        runInAction(() => (profileStore.rows.loadedRowCount = 2));
        runInAction(() => (profileStore.rows.isLoading = false));
        catalogStore.catalogImageIds.delete(catalogFileId);

        catalogStore.requestMoreRows(catalogFileId);

        expect(sendFilter).not.toHaveBeenCalled();
        expect(profileStore.rows.isLoading).toBe(false);
    });

    test("filters with hidden overlay columns while clearing the old selection", () => {
        const profileStore = openCatalog();
        const displayStore = catalogStore.getCatalogDisplayStore(catalogFileId)!;
        profileStore.setDisplayedColumns(["FLUX"]);
        profileStore.ensureColumnsRequested(["RA", "DEC"]);
        profileStore.setColumnFilter("> 1", "FLUX");
        profileStore.setSelectedPointIndices([0], false);
        displayStore.setShowSelectedData(true);

        catalogStore.requestFilteredRows(catalogFileId);

        expect(sendFilter).toHaveBeenCalledTimes(1);
        expect(sendFilter.mock.calls[0][0].columnIndices).toEqual([0, 1, 2]);
        expect(sendFilter.mock.calls[0][0].filterConfigs).toHaveLength(1);
        expect(profileStore.selectedPointIndices).toEqual([]);
        expect(displayStore.isShowingSelectedData).toBe(false);
        // What a workspace saves is now the filter the rows were asked for with.
        expect(profileStore.toTableConfig().columnSettings?.FLUX?.filter).toBe("> 1");
    });

    test("preserves a drawn overlay during a column-only refresh", () => {
        const profileStore = openCatalog();
        const displayStore = catalogStore.getCatalogDisplayStore(catalogFileId)!;
        runInAction(() => (profileStore.rows.isFetchingColumns = true));
        displayStore.setPlottedImageOverlayState("RA", "DEC", CatalogSystemType.ICRS);
        const clearPositions = rs.spyOn(catalogStore, "clearImageCoordsData");

        catalogStore.requestFilteredRows(catalogFileId);

        expect(sendFilter).toHaveBeenCalledTimes(1);
        expect(clearPositions).not.toHaveBeenCalled();
        expect(displayStore.hasPlottedImageOverlay).toBe(true);
    });

    test("takes a drawn overlay off the image, and out of what a workspace saves, when a filter is applied", () => {
        const profileStore = openCatalog();
        const displayStore = catalogStore.getCatalogDisplayStore(catalogFileId)!;
        displayStore.setPlottedImageOverlayState("RA", "DEC", CatalogSystemType.ICRS);
        profileStore.setColumnFilter("> 1", "FLUX");
        const clearPositions = rs.spyOn(catalogStore, "clearImageCoordsData");

        catalogStore.requestFilteredRows(catalogFileId);

        // The filtered rows are asked for as a table update, which draws nothing.
        expect(sendFilter).toHaveBeenCalledTimes(1);
        expect(profileStore.rows.mode).toBe(CatalogUpdateMode.TableUpdate);
        expect(clearPositions).toHaveBeenCalledWith(catalogFileId);
        expect(displayStore.hasPlottedImageOverlay).toBe(false);
        expect(displayStore.toConfig().imageOverlay).toBeUndefined();
    });

    test("takes a drawn overlay off the image, and out of what a workspace saves, when the sort order changes", () => {
        openCatalog();
        const displayStore = catalogStore.getCatalogDisplayStore(catalogFileId)!;
        displayStore.setPlottedImageOverlayState("RA", "DEC", CatalogSystemType.ICRS);

        catalogStore.requestSortedRows(catalogFileId, "FLUX", CARTA.SortingType.Descending);

        expect(displayStore.hasPlottedImageOverlay).toBe(false);
        expect(displayStore.toConfig().imageOverlay).toBeUndefined();
    });

    test("clears positions when column controls name axes but no overlay is drawn", () => {
        const profileStore = openCatalog();
        const displayStore = catalogStore.getCatalogDisplayStore(catalogFileId)!;
        runInAction(() => (profileStore.rows.isFetchingColumns = true));
        displayStore.setxAxis("RA");
        displayStore.setyAxis("DEC");
        const clearPositions = rs.spyOn(catalogStore, "clearImageCoordsData");

        catalogStore.requestFilteredRows(catalogFileId);

        expect(clearPositions).toHaveBeenCalledWith(catalogFileId);
        expect(displayStore.hasPlottedImageOverlay).toBe(false);
    });

    test("asks again from the first row for a mapped column the rows held were read without", () => {
        const profileStore = openCatalog();
        const displayStore = catalogStore.getCatalogDisplayStore(catalogFileId)!;
        rs.spyOn(catalogStore, "convertToImageCoordinate").mockImplementation(rs.fn());
        /** Answer the request just sent with the rows and columns it asked for; each value says its row and column. */
        const respond = () => {
            const request = sendFilter.mock.calls[sendFilter.mock.calls.length - 1][0];
            const start = request.subsetStartIndex ?? 0;
            const count = Math.min(request.subsetDataSize, 100 - start);
            const columns: {[column: number]: CARTA.ColumnData.$Properties} = {};
            for (const column of request.columnIndices) {
                columns[column] = {dataType: CARTA.ColumnType.Double, binaryData: new Uint8Array(new Float64Array(Array.from({length: count}, (_, i) => (start + i) * 10 + column)).buffer)};
            }
            catalogStore.handleFilterStream({
                requestId: 11,
                message: new CARTA.CatalogFilterResponse({fileId: catalogFileId, filterDataSize: 100, requestEndIndex: start + count, subsetDataSize: count, subsetEndIndex: start + count, progress: 1, columns})
            });
        };
        // A filter drops the preview, and the rows asked for again carry only the columns shown.
        profileStore.setDisplayedColumns(["RA", "DEC"]);
        profileStore.setColumnFilter("> 0", "RA");
        catalogStore.requestFilteredRows(catalogFileId);
        respond();
        expect(profileStore.rows.data.has(2)).toBe(false);
        displayStore.setColorMapColumn("FLUX");
        displayStore.setxAxis("RA");
        displayStore.setyAxis("DEC");

        catalogStore.plotImageOverlay(catalogFileId);

        expect(sendFilter.mock.calls[1][0]).toMatchObject({subsetStartIndex: 0, subsetDataSize: 100, columnIndices: [0, 1, 2]});
        respond();
        expect(Array.from(profileStore.rows.data.get(2)?.data as ArrayLike<number>).slice(0, 3)).toEqual([2, 12, 22]);
        expect(Array.from(profileStore.rows.data.get(0)?.data as ArrayLike<number>).slice(0, 3)).toEqual([0, 10, 20]);
    });

    test("requests hidden mapped columns on scroll and clears loading if send fails", () => {
        const profileStore = openCatalog();
        profileStore.setDisplayedColumns(["FLUX"]);
        profileStore.ensureColumnsRequested(["RA", "DEC"]);
        runInAction(() => (profileStore.rows.loadedRowCount = 2));
        runInAction(() => (profileStore.rows.isLoading = false));
        sendFilter.mockReturnValue(false);

        catalogStore.requestMoreRows(catalogFileId);

        expect(sendFilter).toHaveBeenCalledTimes(1);
        expect(sendFilter.mock.calls[0][0].columnIndices).toEqual([0, 1, 2]);
        expect(sendFilter.mock.calls[0][0].subsetStartIndex).toBe(2);
        expect(profileStore.rows.isLoading).toBe(false);
    });

    test("does not ask for more rows while a restore's wait is still open, even when the catalog no longer reads as loading", () => {
        const profileStore = openCatalog();
        runInAction(() => (profileStore.rows.loadedRowCount = 2));
        // A restore marks the catalog as loading; this state is built by hand, since the guard is
        // there for a wait that outlives that flag rather than for one the flag already covers.
        runInAction(() => (profileStore.rows.isLoading = false));
        const completion = catalogStore.catalogRequests.start(catalogFileId);

        catalogStore.requestMoreRows(catalogFileId);

        expect(sendFilter).not.toHaveBeenCalled();
        expect(catalogStore.catalogRequests.isPending(catalogFileId)).toBe(true);
        catalogStore.catalogRequests.finish(catalogFileId, true);
        return completion;
    });

    test("keeps sort and plot update modes distinct", () => {
        const profileStore = openCatalog();
        sendFilter.mockReturnValueOnce(11).mockReturnValueOnce(12);

        catalogStore.requestSortedRows(catalogFileId, "FLUX", CARTA.SortingType.Descending);
        expect(sendFilter.mock.calls[0][0].sortColumn).toBe("FLUX");
        expect(sendFilter.mock.calls[0][0].sortingType).toBe(CARTA.SortingType.Descending);

        catalogStore.requestPlotRows(catalogFileId);
        expect(sendFilter).toHaveBeenCalledTimes(2);
        expect(profileStore.rows.mode).toBe(CatalogUpdateMode.PlotsUpdate);
    });

    test("clears loading for filter and plot requests rejected by the transport", () => {
        const profileStore = openCatalog();
        profileStore.setColumnFilter("> 1", "FLUX");
        sendFilter.mockReturnValue(false);

        catalogStore.requestFilteredRows(catalogFileId);
        expect(profileStore.rows.isLoading).toBe(false);

        catalogStore.requestPlotRows(catalogFileId);
        expect(profileStore.rows.isStreaming).toBe(false);
        expect(sendFilter).toHaveBeenCalledTimes(2);
    });

    test("clears loading when the transport throws before a request is sent", () => {
        const profileStore = openCatalog();
        sendFilter.mockImplementation(() => {
            throw new Error("transport unavailable");
        });

        expect(() => catalogStore.requestPlotRows(catalogFileId)).toThrow("transport unavailable");
        expect(profileStore.rows.isStreaming).toBe(false);
    });

    test("keeps online catalog filtering and sorting local", () => {
        const data = new Map<number, ProcessedColumnData>(names.map((name, index) => [index, {dataType: CARTA.ColumnType.Double, data: [index, index + 1]}]));
        const profileStore = new CatalogOnlineQueryProfileStore({dataSize: 2, directory: "", fileId: catalogFileId, fileInfo: new CARTA.CatalogFileInfo({name: "simbad"})}, catalogHeader, data, CatalogType.SIMBAD);
        catalogStore.catalogProfileStores.set(catalogFileId, profileStore);
        catalogStore.getOrCreateCatalogDisplayStore(catalogFileId);
        profileStore.setColumnFilter("> 1", "FLUX");

        catalogStore.requestFilteredRows(catalogFileId);
        catalogStore.requestSortedRows(catalogFileId, "FLUX", CARTA.SortingType.Descending);
        catalogStore.requestPlotRows(catalogFileId);

        expect(sendFilter).not.toHaveBeenCalled();
        expect(profileStore.rows.activeQuery).toMatchObject({sortColumn: "FLUX", sortingType: CARTA.SortingType.Descending});
    });

    test("filters an online catalog again when a filtered column is hidden, as the restore does", () => {
        const data = new Map<number, ProcessedColumnData>(names.map((name, index) => [index, {dataType: CARTA.ColumnType.Double, data: name === "FLUX" ? [0, 5] : [index, index + 1]}]));
        const profileStore = new CatalogOnlineQueryProfileStore({dataSize: 2, directory: "", fileId: catalogFileId, fileInfo: new CARTA.CatalogFileInfo({name: "simbad"})}, catalogHeader, data, CatalogType.SIMBAD);
        catalogStore.catalogProfileStores.set(catalogFileId, profileStore);
        catalogStore.getOrCreateCatalogDisplayStore(catalogFileId);
        profileStore.setHeaderDisplay(true, "FLUX");
        profileStore.setColumnFilter("> 1", "FLUX");
        // The table asks for the filtered rows when the user applies the filter.
        profileStore.updateTableStatus(true);
        catalogStore.requestFilteredRows(catalogFileId);
        expect(profileStore.rows.matchingRowCount).toBe(1);

        profileStore.setHeaderDisplay(false, "FLUX");
        catalogStore.requestColumns(catalogFileId);

        expect(profileStore.rows.activeQuery.filters.configs).toEqual(profileStore.getUserFilters());
        expect(profileStore.rows.matchingRowCount).toBe(2);
        expect(sendFilter).not.toHaveBeenCalled();
    });

    describe("an online catalog when the table shows or hides a column", () => {
        // Five rows. F1 >= 3 keeps rows 0, 2 and 4. F2 >= 3 keeps rows 1, 2 and 4.
        const columns = ["RA", "DEC", "F1", "F2"];
        const values: Record<string, number[]> = {RA: [0, 1, 2, 3, 4], DEC: [0, 1, 2, 3, 4], F1: [5, 1, 5, 1, 4], F2: [1, 5, 5, 1, 4]};

        function openOnlineCatalog() {
            const header = columns.map((name, index) => new CARTA.CatalogHeader({columnIndex: index, dataType: CARTA.ColumnType.Double, name}));
            const data = new Map<number, ProcessedColumnData>(columns.map((name, index) => [index, {dataType: CARTA.ColumnType.Double, data: values[name]}]));
            const profileStore = new CatalogOnlineQueryProfileStore({dataSize: 5, directory: "", fileId: catalogFileId, fileInfo: new CARTA.CatalogFileInfo({name: "simbad"})}, header, data, CatalogType.SIMBAD);
            catalogStore.catalogProfileStores.set(catalogFileId, profileStore);
            catalogStore.getOrCreateCatalogDisplayStore(catalogFileId);
            columns.forEach(name => profileStore.setHeaderDisplay(true, name));
            const removeOverlay = rs.spyOn(catalogStore, "removeImageOverlay");
            return {profileStore, removeOverlay};
        }

        function apply(profileStore: CatalogOnlineQueryProfileStore, filters: Record<string, string>) {
            Object.entries(filters).forEach(([name, filter]) => profileStore.setColumnFilter(filter, name));
            catalogStore.requestFilteredRows(catalogFileId);
        }

        function toggle(profileStore: CatalogOnlineQueryProfileStore, name: string, isShown: boolean) {
            profileStore.setHeaderDisplay(isShown, name);
            catalogStore.requestColumns(catalogFileId);
        }

        test("drops the applied filter of a hidden column, clears the selection and the overlay, and uses the filter again when the column is shown", () => {
            const {profileStore, removeOverlay} = openOnlineCatalog();
            apply(profileStore, {F1: ">= 3", F2: ">= 3"});
            expect(profileStore.rows.matchingRowCount).toBe(2);
            profileStore.setSelectedPointIndices([1], false);
            removeOverlay.mockClear();
            const shouldUpdateBefore = profileStore.shouldUpdateTableView;

            toggle(profileStore, "F1", false);

            expect(profileStore.rows.matchingRowCount).toBe(3);
            expect(profileStore.selectedPointIndices).toEqual([]);
            expect(removeOverlay).toHaveBeenCalledWith(catalogFileId);
            // Showing or hiding a column does not change whether Apply filter can be clicked.
            expect(profileStore.shouldUpdateTableView).toBe(shouldUpdateBefore);

            toggle(profileStore, "F1", true);

            expect(profileStore.rows.matchingRowCount).toBe(2);
            expect(profileStore.rows.activeQuery.filters.texts).toEqual(
                new Map([
                    ["F1", ">= 3"],
                    ["F2", ">= 3"]
                ])
            );
        });

        test("keeps the rows, the selection, the overlay and a filter being edited when a column is shown or hidden", () => {
            const {profileStore, removeOverlay} = openOnlineCatalog();
            apply(profileStore, {F2: ">= 3"});
            expect(profileStore.rows.matchingRowCount).toBe(3);
            profileStore.setSelectedPointIndices([1], false);
            removeOverlay.mockClear();
            // The user types a filter of F1, and does not apply it.
            profileStore.setColumnFilter(">= 3", "F1");

            toggle(profileStore, "DEC", false);
            toggle(profileStore, "DEC", true);

            expect(profileStore.rows.matchingRowCount).toBe(3);
            expect(profileStore.selectedPointIndices).toEqual([1]);
            expect(removeOverlay).not.toHaveBeenCalled();
            expect(profileStore.catalogControlHeader.get("F1")?.filter).toBe(">= 3");
            expect(profileStore.shouldUpdateTableView).toBe(true);
            expect(profileStore.rows.activeQuery.filters.texts).toEqual(new Map([["F2", ">= 3"]]));
        });

        test("keeps everything when a column without a filter is hidden", () => {
            const {profileStore, removeOverlay} = openOnlineCatalog();
            apply(profileStore, {F1: ">= 3", F2: ">= 3"});
            profileStore.setSelectedPointIndices([0], false);
            removeOverlay.mockClear();
            const shouldUpdateBefore = profileStore.shouldUpdateTableView;

            toggle(profileStore, "DEC", false);

            expect(profileStore.rows.matchingRowCount).toBe(2);
            expect(profileStore.selectedPointIndices).toEqual([0]);
            expect(removeOverlay).not.toHaveBeenCalled();
            expect(profileStore.shouldUpdateTableView).toBe(shouldUpdateBefore);
        });
    });

    test("ignores a superseded stream and accepts the latest response", () => {
        const profileStore = openCatalog();
        sendFilter.mockReturnValueOnce(11).mockReturnValueOnce(12);
        const updateData = rs.spyOn(profileStore.rows, "accept");
        catalogStore.requestSortedRows(catalogFileId, "RA", CARTA.SortingType.Ascending);
        catalogStore.requestSortedRows(catalogFileId, "FLUX", CARTA.SortingType.Descending);
        const response = new CARTA.CatalogFilterResponse({fileId: catalogFileId, progress: 1, subsetDataSize: 0, subsetEndIndex: 0});

        catalogStore.handleFilterStream({requestId: 11, message: response});
        expect(updateData).not.toHaveBeenCalled();

        catalogStore.handleFilterStream({requestId: 12, message: response});
        expect(updateData).toHaveBeenCalledTimes(1);
        expect(profileStore.rows.isLoading).toBe(false);
    });
});

describe("Catalog plot component selection", () => {
    const catalogStore = CatalogStore.Instance;
    const widgetsStore = WidgetsStore.Instance;
    const scatterProps = {xColumnName: "RA", yColumnName: "DEC", plotType: CatalogPlotType.D2Scatter};

    beforeEach(() => {
        rs.restoreAllMocks();
        catalogStore.widgetBindings.componentIds().forEach(id => catalogStore.widgetBindings.closeComponent(id));
        catalogStore.catalogProfileStores.clear();
        catalogStore.catalogImageIds.clear();
        widgetsStore.catalogPlotWidgets.clear();
        WorkspaceIdRegistry.Instance.clear(WorkspaceItemKind.Catalog);
    });

    test("shows the first catalog it was pointed at", () => {
        widgetsStore.addCatalogPlotWidget(scatterProps, "catalog-plot-0");
        catalogStore.widgetBindings.register("catalog-plot-component-0", 5, "catalog-plot-0");

        expect(catalogStore.widgetBindings.displayedForComponent("catalog-plot-component-0")?.catalogFileId).toBe(5);
        expect(catalogStore.widgetBindings.displayedForComponent("catalog-plot-component-0")?.widgetId).toBe("catalog-plot-0");
    });

    test("keeps showing the catalog it is on when another one is added", () => {
        widgetsStore.addCatalogPlotWidget(scatterProps, "catalog-plot-0");
        widgetsStore.addCatalogPlotWidget(scatterProps, "catalog-plot-1");
        catalogStore.widgetBindings.register("catalog-plot-component-0", 5, "catalog-plot-0");
        catalogStore.widgetBindings.register("catalog-plot-component-0", 6, "catalog-plot-1");

        expect(catalogStore.widgetBindings.displayedForComponent("catalog-plot-component-0")?.catalogFileId).toBe(5);
    });

    test("follows a plot moved onto the catalog a workspace saved it against", () => {
        widgetsStore.addCatalogPlotWidget(scatterProps, "catalog-plot-0");
        catalogStore.widgetBindings.register("catalog-plot-component-0", 5, "catalog-plot-0");

        restorePlotBinding("catalog-plot-0", 7, 6);

        // The component reads its selection from here, so a restore moves it without its help.
        expect(catalogStore.widgetBindings.displayedForComponent("catalog-plot-component-0")?.catalogFileId).toBe(6);
        expect(catalogStore.widgetBindings.displayedForComponent("catalog-plot-component-0")?.widgetId).toBe("catalog-plot-0");
    });

    test("shows no catalog when neither its image nor the active image has one left", () => {
        widgetsStore.addCatalogPlotWidget(scatterProps, "catalog-plot-0");
        widgetsStore.addCatalogPlotWidget(scatterProps, "catalog-plot-1");
        catalogStore.widgetBindings.register("catalog-plot-component-0", 5, "catalog-plot-0");
        catalogStore.widgetBindings.register("catalog-plot-component-0", 6, "catalog-plot-1");

        // Catalog 6 is on no image this plot could show, so it is not fallen back to.
        catalogStore.widgetBindings.catalogClosed(5);

        expect(catalogStore.widgetBindings.displayedForComponent("catalog-plot-component-0")?.catalogFileId).toBeUndefined();
    });

    test("moves onto another loaded catalog even when it does not have a plot store yet", () => {
        widgetsStore.addCatalogPlotWidget(scatterProps, "catalog-plot-0");
        catalogStore.widgetBindings.register("catalog-plot-component-0", 5, "catalog-plot-0");
        [5, 6].forEach(catalogFileId => catalogStore.catalogImageIds.set(catalogFileId, 7));
        catalogStore.catalogProfileStores.set(5, CreateEmptyProfileStore());
        catalogStore.catalogProfileStores.set(6, CreateEmptyProfileStore());

        catalogStore.widgetBindings.catalogClosed(5);

        expect(catalogStore.widgetBindings.displayedForComponent("catalog-plot-component-0")?.catalogFileId).toBe(6);
    });

    test("moves onto a catalog of the image now in front", () => {
        widgetsStore.addCatalogPlotWidget(scatterProps, "catalog-plot-0");
        catalogStore.widgetBindings.register("catalog-plot-component-0", 5, "catalog-plot-0");
        [8, 9].forEach(catalogFileId => catalogStore.catalogImageIds.set(catalogFileId, 7));

        catalogStore.resetActiveCatalogFile(7);

        expect(catalogStore.widgetBindings.displayedForComponent("catalog-plot-component-0")?.catalogFileId).toBe(8);
    });
});

describe("CatalogStore widget selection", () => {
    const catalogStore = CatalogStore.Instance;
    const widgetsStore = WidgetsStore.Instance;

    beforeEach(() => {
        widgetsStore.catalogWidgets.clear();
    });

    afterEach(() => {
        catalogStore.catalogImageIds.clear();
        widgetsStore.catalogWidgets.clear();
    });

    test("moves a widget left on a Restore fallback to the catalog a user selects a source in", () => {
        widgetsStore.getCatalogWidgetStore("catalog-widget-0", 7);

        expect(catalogStore.widgetBindings.showInTable(9)).toBe("catalog-widget-0");
        expect(catalogStore.widgetBindings.catalogOf("catalog-widget-0")).toBe(9);
    });

    test("resets an unavailable widget selection to the first active catalog", () => {
        [7, 8].forEach(catalogFileId => catalogStore.catalogImageIds.set(catalogFileId, 101));
        widgetsStore.getCatalogWidgetStore("catalog-widget-0", 99);

        catalogStore.resetActiveCatalogFile(101);

        expect(catalogStore.widgetBindings.catalogOf("catalog-widget-0")).toBe(7);
    });

    test("moves a widget onto a catalog the image still has when the one it showed is closed", () => {
        [7, 8].forEach(catalogFileId => catalogStore.catalogImageIds.set(catalogFileId, 103));
        rs.spyOn(AppStore.Instance, "getFrame").mockReturnValue({frameInfo: {fileId: 103}} as any);
        rs.spyOn(catalogStore, "imageIdOf").mockReturnValue(103);
        rs.spyOn(CatalogWebGLService.Instance, "clearTexture").mockImplementation(rs.fn());
        rs.spyOn(AppStore.Instance.backendService, "closeCatalogFile").mockReturnValue(true);
        catalogStore.catalogProfileStores.set(8, CreateEmptyProfileStore());
        widgetsStore.getCatalogWidgetStore("catalog-widget-0", 7);

        // Whether it is closed from this widget, another one, or by a Restore.
        catalogStore.close(7);

        expect(catalogStore.widgetBindings.catalogOf("catalog-widget-0")).toBe(8);
        catalogStore.catalogProfileStores.delete(8);
    });

    test("closes nothing when the backend cannot be told", () => {
        catalogStore.catalogImageIds.set(7, 103);
        catalogStore.catalogProfileStores.set(7, CreateEmptyProfileStore());
        rs.spyOn(AppStore.Instance.backendService, "closeCatalogFile").mockReturnValue(false);

        expect(catalogStore.close(7)).toBe(false);

        expect(catalogStore.catalogProfileStores.has(7)).toBe(true);
        expect(catalogStore.imageIdOf(7)).toBe(103);
        catalogStore.catalogProfileStores.delete(7);
    });

    test("forgets the catalogs of a closed image that the backend could not close", () => {
        [7, 8].forEach(catalogFileId => catalogStore.catalogImageIds.set(catalogFileId, 103));
        rs.spyOn(AppStore.Instance.backendService, "closeCatalogFile").mockReturnValue(false);

        catalogStore.closeCatalogsOn(103);

        // The next image given file ID 103 does not inherit them.
        expect(catalogStore.catalogsOn(103)).toEqual([]);
    });

    test("preserves each widget selection when it remains active", () => {
        [7, 8].forEach(catalogFileId => catalogStore.catalogImageIds.set(catalogFileId, 102));
        widgetsStore.getCatalogWidgetStore("catalog-widget-0", 7);
        widgetsStore.getCatalogWidgetStore("catalog-widget-1", 8);

        catalogStore.resetActiveCatalogFile(102);

        expect(catalogStore.widgetBindings.catalogOf("catalog-widget-0")).toBe(7);
        expect(catalogStore.widgetBindings.catalogOf("catalog-widget-1")).toBe(8);
    });
});
