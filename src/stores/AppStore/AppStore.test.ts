import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {observable, runInAction} from "mobx";

import {CatalogOverlay, CatalogPlotType, CatalogSystemType, CatalogUpdateMode} from "enums";
import {AppStore, CatalogStore, scaleZoomForImageRatio} from "stores";
import {CatalogAxisEligibility, isScriptingMap, ProtobufProcessing, ScriptingMapKeyCollisionError} from "utilities";

test("resuming a session cancels channel-map tile requests before requesting them again", async () => {
    const app = AppStore.Instance as any;
    const calls: string[] = [];
    const spies = [
        rs.spyOn(app.tileService, "cancelChannelMapRequests").mockImplementation(() => calls.push("cancel")),
        rs.spyOn(app.backendService, "resumeSession").mockImplementation(() => {
            calls.push("resume");
            return Promise.resolve();
        }),
        rs.spyOn(app.channelMapStore, "requestTilesAfterSessionResume").mockImplementation(() => calls.push("request"))
    ];
    try {
        await app["resumeSession"]();
        expect(calls).toEqual(["cancel", "resume", "request"]);
    } finally {
        spies.forEach(spy => spy.mockRestore());
    }
});

test("channel-map histograms follow the secondary layer's requested selection", () => {
    const app = AppStore.Instance;
    const frame = {
        channel: 7,
        stokes: 1,
        requiredChannel: 7,
        requiredStokes: 1,
        renderConfig: {setStokesIndex: rs.fn(), setHistChannel: rs.fn(), updateChannelHistogram: rs.fn()}
    };
    const getFrame = rs.spyOn(app, "getFrame").mockReturnValue(frame as any);
    const isPreviouslyEnabled = app.channelMapStore.isChannelMapEnabled;
    runInAction(() => (app.channelMapStore.isChannelMapEnabled = true));
    try {
        const message = {fileId: 9244, regionId: -1, channel: 7, histograms: {}};
        app.handleRegionHistogramStream(CARTA.RegionHistogramData.create({...message, stokes: 0}));
        app.handleRegionHistogramStream(CARTA.RegionHistogramData.create({...message, stokes: 1, channel: 6}));
        expect(frame.renderConfig.setStokesIndex).not.toHaveBeenCalled();
        expect([frame.channel, frame.stokes]).toEqual([7, 1]);

        app.handleRegionHistogramStream(CARTA.RegionHistogramData.create({...message, stokes: 1}));
        expect(frame.renderConfig.setStokesIndex).toHaveBeenCalledWith(1);
    } finally {
        runInAction(() => (app.channelMapStore.isChannelMapEnabled = isPreviouslyEnabled));
        runInAction(() => app.regionHistograms.delete(9244));
        getFrame.mockRestore();
    }
});

describe("AppStore.handleCatalogFilterStream", () => {
    const appStore = AppStore.Instance;
    const catalogStore = appStore.catalogStore;
    const widgetsStore = appStore.widgetsStore;

    beforeEach(() => {
        rs.restoreAllMocks();
        catalogStore.catalogProfileStores.clear();
        catalogStore.catalogDisplayStores.clear();
        catalogStore.catalogPlots.clear();
        catalogStore.imageAssociatedCatalogId.clear();
        widgetsStore.catalogWidgets.clear();
        widgetsStore.catalogPlotWidgets.clear();
    });

    test("updates an existing widget when loading a catalog after the widget store exists", () => {
        const widget = widgetsStore.getCatalogWidgetStore("catalog-overlay-component-0", 1);
        catalogStore.imageAssociatedCatalogId.set(100, [1]);

        rs.spyOn(widgetsStore, "createFloatingCatalogWidget");

        const componentId = appStore.updateCatalogProfile(2, {frameInfo: {fileId: 100}} as any);

        expect(componentId).toBe("catalog-overlay-component-0");
        expect(widgetsStore.createFloatingCatalogWidget).not.toHaveBeenCalled();
        expect(widget.selectedCatalogId).toBe(2);
    });

    test("creates a widget store for the first loaded catalog", () => {
        const componentId = appStore.updateCatalogProfile(2, {frameInfo: {fileId: 100}} as any);

        expect(componentId).toBeDefined();
        expect(widgetsStore.catalogWidgets.get(componentId!)?.selectedCatalogId).toBe(2);
    });

    test("gives a catalog its own widget when every widget waits for a different one", () => {
        const pendingWidget = widgetsStore.getCatalogWidgetStore("catalog-overlay-component-0", CatalogStore.PENDING_CATALOG_FILE_ID);
        pendingWidget.setCatalogAssociation({catalogDirectory: "/data", catalogFilename: "a.xml"});
        catalogStore.imageAssociatedCatalogId.set(103, []);

        const componentId = appStore.updateCatalogProfile(11, {frameInfo: {fileId: 103}} as any, {directory: "/data", fileInfo: {name: "b.xml"}} as any);

        expect(componentId).toBeDefined();
        expect(componentId).not.toBe("catalog-overlay-component-0");
        expect(widgetsStore.catalogWidgets.get(componentId!)?.selectedCatalogId).toBe(11);
        expect(pendingWidget.selectedCatalogId).toBe(CatalogStore.PENDING_CATALOG_FILE_ID);
    });

    test("updates every widget when the first catalog is loaded for a new image", () => {
        const firstWidget = widgetsStore.getCatalogWidgetStore("catalog-overlay-component-0", 1);
        const secondWidget = widgetsStore.getCatalogWidgetStore("catalog-overlay-component-1", 1);
        catalogStore.imageAssociatedCatalogId.set(101, []);

        const componentId = appStore.updateCatalogProfile(3, {frameInfo: {fileId: 101}} as any);

        expect(componentId).toBe("catalog-overlay-component-0");
        expect(firstWidget.selectedCatalogId).toBe(3);
        expect(secondWidget.selectedCatalogId).toBe(3);
    });

    test("binds restored catalog plots when this session loads its first catalog", () => {
        const widgetStoreId = widgetsStore.addCatalogPlotWidget({plotType: CatalogPlotType.D2Scatter, xColumnName: "Fmag", yColumnName: "Bmag"});
        catalogStore.setCatalogPlots("catalog-plot-component-0", CatalogStore.PENDING_CATALOG_FILE_ID, widgetStoreId!);
        catalogStore.imageAssociatedCatalogId.set(102, []);

        appStore.updateCatalogProfile(4, {frameInfo: {fileId: 102}} as any);

        expect(catalogStore.getAssociatedIdByWidgetId(widgetStoreId!).catalogFileId).toBe(4);
    });

    test("skips coordinate conversion when the selected x axis is CatalogOverlay.NONE", () => {
        const processedData = new Map<number, unknown>();
        const profileStore = {
            catalogCoordinateSystem: {system: CatalogSystemType.ICRS},
            get2DCoordinateData: rs.fn(),
            setLoadingDataStatus: rs.fn(),
            setProgress: rs.fn(),
            setUpdatingDataStream: rs.fn(),
            updateCatalogData: rs.fn(),
            updateMode: CatalogUpdateMode.ViewUpdate
        };
        const widgetStore = {
            setPlottedImageOverlayState: rs.fn(),
            xAxis: CatalogOverlay.NONE,
            yAxis: "dec"
        };

        catalogStore.catalogProfileStores.set(1, profileStore as any);
        catalogStore.catalogDisplayStores.set(1, widgetStore as any);

        rs.spyOn(ProtobufProcessing, "processCatalogData").mockReturnValue(processedData as any);
        rs.spyOn(appStore, "getFrame").mockReturnValue({isValidWcs: true, wcsInfo: "wcs"} as any);
        rs.spyOn(catalogStore, "getFrameIdByCatalogId").mockReturnValue(10);
        const convertSpy = rs.spyOn(catalogStore, "convertToImageCoordinate").mockImplementation(rs.fn());

        appStore.handleCatalogFilterStream({
            columns: [],
            fileId: 1,
            progress: 1,
            subsetDataSize: 0,
            subsetEndIndex: 0
        } as unknown as CARTA.CatalogFilterResponse);

        expect(profileStore.updateCatalogData).toHaveBeenCalledWith(expect.objectContaining({fileId: 1}), processedData);
        expect(profileStore.get2DCoordinateData).not.toHaveBeenCalled();
        expect(convertSpy).not.toHaveBeenCalled();
        expect(widgetStore.setPlottedImageOverlayState).not.toHaveBeenCalled();
    });

    test("updates the plotted overlay state after converting view-update coordinates", () => {
        const processedData = new Map<number, unknown>();
        const profileStore = {
            catalogCoordinateSystem: {system: CatalogSystemType.FK5},
            get2DCoordinateData: rs.fn(() => ({
                wcsX: [1.1],
                wcsY: [2.2],
                xHeaderInfo: {units: "deg"},
                yHeaderInfo: {units: "deg"}
            })),
            getCoordinateEligibility: rs.fn(() => ({status: CatalogAxisEligibility.Eligible})),
            setLoadingDataStatus: rs.fn(),
            setProgress: rs.fn(),
            setUpdatingDataStream: rs.fn(),
            updateCatalogData: rs.fn(),
            updateMode: CatalogUpdateMode.ViewUpdate
        };
        const widgetStore = {
            setPlottedImageOverlayState: rs.fn(),
            xAxis: "_RAJ2000",
            yAxis: "_DEJ2000"
        };
        const frame = {isValidWcs: true, wcsInfo: "wcs"} as any;

        catalogStore.catalogProfileStores.set(1, profileStore as any);
        catalogStore.catalogDisplayStores.set(1, widgetStore as any);

        rs.spyOn(ProtobufProcessing, "processCatalogData").mockReturnValue(processedData as any);
        rs.spyOn(appStore, "getFrame").mockReturnValue(frame);
        rs.spyOn(catalogStore, "getFrameIdByCatalogId").mockReturnValue(10);
        const convertSpy = rs.spyOn(catalogStore, "convertToImageCoordinate").mockImplementation(rs.fn());

        appStore.handleCatalogFilterStream({
            columns: [],
            fileId: 1,
            progress: 1,
            subsetDataSize: 1,
            subsetEndIndex: 1
        } as unknown as CARTA.CatalogFilterResponse);

        expect(profileStore.get2DCoordinateData).toHaveBeenCalledWith("_RAJ2000", "_DEJ2000", processedData);
        expect(convertSpy).toHaveBeenCalledWith(1, [1.1], [2.2], "wcs", "deg", "deg", expect.objectContaining({system: CatalogSystemType.FK5}), 1, 1);
        expect(widgetStore.setPlottedImageOverlayState).toHaveBeenCalledWith("_RAJ2000", "_DEJ2000", CatalogSystemType.FK5);
        expect(profileStore.setLoadingDataStatus).toHaveBeenCalledWith(false);
        expect(profileStore.setUpdatingDataStream).toHaveBeenCalledWith(false);
    });

    test("updates Galactic overlays when coordinate columns have no units", () => {
        const processedData = new Map<number, unknown>();
        const profileStore = {
            catalogCoordinateSystem: {system: CatalogSystemType.Galactic},
            get2DCoordinateData: rs.fn(() => ({
                wcsX: [150],
                wcsY: [2.476567],
                xHeaderInfo: {units: ""},
                yHeaderInfo: {units: ""}
            })),
            getCoordinateEligibility: rs.fn(() => ({status: CatalogAxisEligibility.Eligible})),
            setLoadingDataStatus: rs.fn(),
            setProgress: rs.fn(),
            setUpdatingDataStream: rs.fn(),
            updateCatalogData: rs.fn(),
            updateMode: CatalogUpdateMode.ViewUpdate
        };
        const widgetStore = {
            setPlottedImageOverlayState: rs.fn(),
            xAxis: "GLON1",
            yAxis: "GLAT1"
        };

        catalogStore.catalogProfileStores.set(1, profileStore as any);
        catalogStore.catalogDisplayStores.set(1, widgetStore as any);

        rs.spyOn(ProtobufProcessing, "processCatalogData").mockReturnValue(processedData as any);
        rs.spyOn(appStore, "getFrame").mockReturnValue({isValidWcs: true, wcsInfo: "wcs"} as any);
        rs.spyOn(catalogStore, "getFrameIdByCatalogId").mockReturnValue(10);
        const convertSpy = rs.spyOn(catalogStore, "convertToImageCoordinate").mockImplementation(rs.fn());

        appStore.handleCatalogFilterStream({
            columns: [],
            fileId: 1,
            progress: 1,
            subsetDataSize: 1,
            subsetEndIndex: 1
        } as unknown as CARTA.CatalogFilterResponse);

        expect(convertSpy).toHaveBeenCalledWith(1, [150], [2.476567], "wcs", "", "", expect.objectContaining({system: CatalogSystemType.Galactic}), 1, 1);
        expect(widgetStore.setPlottedImageOverlayState).toHaveBeenCalledWith("GLON1", "GLAT1", CatalogSystemType.Galactic);
    });

    test("does not replot for column-update responses", () => {
        const processedData = new Map<number, unknown>();
        const profileStore = {
            catalogCoordinateSystem: {system: CatalogSystemType.FK5},
            get2DCoordinateData: rs.fn(() => ({
                wcsX: [1.1],
                wcsY: [2.2],
                xHeaderInfo: {units: "deg"},
                yHeaderInfo: {units: "deg"}
            })),
            isUpdateColumnMode: true,
            setLoadingDataStatus: rs.fn(),
            setProgress: rs.fn(),
            setUpdatingDataStream: rs.fn(),
            updateCatalogData: rs.fn(() => {
                profileStore.isUpdateColumnMode = false;
            }),
            updateMode: CatalogUpdateMode.ViewUpdate
        };
        const widgetStore = {
            setPlottedImageOverlayState: rs.fn(),
            xAxis: "RAJ2000",
            yAxis: "_DEJ2000"
        };

        catalogStore.catalogProfileStores.set(1, profileStore as any);
        catalogStore.catalogDisplayStores.set(1, widgetStore as any);

        rs.spyOn(ProtobufProcessing, "processCatalogData").mockReturnValue(processedData as any);
        rs.spyOn(appStore, "getFrame").mockReturnValue({isValidWcs: true, wcsInfo: "wcs"} as any);
        rs.spyOn(catalogStore, "getFrameIdByCatalogId").mockReturnValue(10);
        const convertSpy = rs.spyOn(catalogStore, "convertToImageCoordinate").mockImplementation(rs.fn());

        appStore.handleCatalogFilterStream({
            columns: [],
            fileId: 1,
            progress: 1,
            subsetDataSize: 1,
            subsetEndIndex: 1
        } as unknown as CARTA.CatalogFilterResponse);

        expect(profileStore.updateCatalogData).toHaveBeenCalledWith(expect.objectContaining({fileId: 1}), processedData);
        expect(profileStore.get2DCoordinateData).not.toHaveBeenCalled();
        expect(convertSpy).not.toHaveBeenCalled();
        expect(widgetStore.setPlottedImageOverlayState).not.toHaveBeenCalled();
    });

    test("backfills the accumulated prefix when a streamed coordinate format becomes known", () => {
        const processedData = new Map<number, unknown>();
        let isFormatKnown = false;
        const accumulatedData = {prefix: "all rows"};
        const profileStore = {
            catalogCoordinateSystem: {system: CatalogSystemType.Ecliptic, equinox: "B1950.0", epoch: "B1950.0"},
            catalogData: accumulatedData,
            get2DCoordinateData: rs
                .fn()
                .mockReturnValueOnce({wcsX: [3], wcsY: [4], xHeaderInfo: {units: "deg"}, yHeaderInfo: {units: "deg"}})
                .mockReturnValueOnce({wcsX: [1, 2, 3], wcsY: [4, 5, 6], xHeaderInfo: {units: "deg"}, yHeaderInfo: {units: "deg"}}),
            getCoordinateEligibility: rs.fn(() => ({status: isFormatKnown ? CatalogAxisEligibility.Eligible : CatalogAxisEligibility.Unknown})),
            setLoadingDataStatus: rs.fn(),
            setProgress: rs.fn(),
            setUpdatingDataStream: rs.fn(),
            updateCatalogData: rs.fn(() => {
                isFormatKnown = true;
            }),
            updateMode: CatalogUpdateMode.ViewUpdate
        };
        const widgetStore = {
            setPlottedImageOverlayState: rs.fn(),
            xAxis: "elon",
            yAxis: "elat"
        };

        catalogStore.catalogProfileStores.set(1, profileStore as any);
        catalogStore.catalogDisplayStores.set(1, widgetStore as any);

        rs.spyOn(ProtobufProcessing, "processCatalogData").mockReturnValue(processedData as any);
        rs.spyOn(appStore, "getFrame").mockReturnValue({isValidWcs: true, wcsInfo: "wcs"} as any);
        rs.spyOn(catalogStore, "getFrameIdByCatalogId").mockReturnValue(10);
        const clearSpy = rs.spyOn(catalogStore, "clearImageCoordsData").mockImplementation(rs.fn());
        const convertSpy = rs.spyOn(catalogStore, "convertToImageCoordinate").mockImplementation(rs.fn());

        appStore.handleCatalogFilterStream({
            columns: [],
            fileId: 1,
            progress: 1,
            subsetDataSize: 1,
            subsetEndIndex: 3
        } as unknown as CARTA.CatalogFilterResponse);

        expect(clearSpy).toHaveBeenCalledWith(1);
        expect(profileStore.get2DCoordinateData).toHaveBeenNthCalledWith(2, "elon", "elat", accumulatedData, 3);
        expect(convertSpy).toHaveBeenCalledWith(1, [1, 2, 3], [4, 5, 6], "wcs", "deg", "deg", expect.objectContaining({system: CatalogSystemType.Ecliptic, equinox: "B1950.0", epoch: "B1950.0"}), 0, 0);
    });

    test("completes a request when its profile store was removed before the final response", () => {
        catalogStore.registerCatalogRequest(7, 42);

        appStore.handleCatalogFilterStream({
            columns: [],
            eventId: 42,
            fileId: 7,
            progress: 1,
            subsetDataSize: 0,
            subsetEndIndex: 0
        } as unknown as CARTA.CatalogFilterResponse);

        expect(catalogStore.acceptsCatalogResponse(7, 42)).toBe(false);
    });
});

describe("scaleZoomForImageRatio", () => {
    test("preserves independent axis zoom while scaling for image export", () => {
        expect(scaleZoomForImageRatio({effectiveZoomLevel: {x: 2, y: 4}, isAxisZoomable: true, zoomLevel: 4} as any, 2)).toEqual({x: 4, y: 8});
    });
});

describe("AppStore.fetchParameter", () => {
    test("converts a native Map into a marked scripting map object", () => {
        const result = AppStore.Instance.fetchParameter(
            new Map<number, {id: number}>([
                [1, {id: 1}],
                [2, {id: 2}]
            ])
        );

        expect(result).toEqual({"1": {id: 1}, "2": {id: 2}});
        expect(isScriptingMap(result)).toBe(true);
    });

    test("reports duplicate JSON keys when converting a native Map", () => {
        const collidingMap = new Map<number | string, string>([
            [1, "number"],
            ["1", "string"]
        ]);

        expect(() => AppStore.Instance.fetchParameter(collidingMap)).toThrow(ScriptingMapKeyCollisionError);
        expect(() => AppStore.Instance.fetchParameter(collidingMap)).toThrow('Scripting response map contains duplicate JSON key "1"');
    });

    test("returns ObservableMap and non-Map values unchanged", () => {
        const observableMap = observable.map([[1, "a"]]);
        const plainObject = {a: 1};

        expect(AppStore.Instance.fetchParameter(observableMap)).toBe(observableMap);
        expect(AppStore.Instance.fetchParameter(plainObject)).toBe(plainObject);
    });
});

describe("AppStore.updateView", () => {
    const appStore = AppStore.Instance;
    const tiles = [{x: 0, y: 0, layer: 0}] as any[];
    const updateView = (fileId: number) => (appStore as any).updateView(tiles, fileId, 0, 0, {x: 0, y: 0}, "");

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("requests the tiles of an open image", () => {
        rs.spyOn(appStore, "getFrame").mockReturnValue({} as any);
        const requestTiles = rs.spyOn(appStore.tileService, "requestTiles").mockImplementation(() => {});

        updateView(3);

        expect(requestTiles).toHaveBeenCalledWith(tiles, 3, 0, 0, {x: 0, y: 0}, expect.any(Number));
    });

    test("does not request tiles for an image that is closed", () => {
        rs.spyOn(appStore, "getFrame").mockReturnValue(undefined);
        const requestTiles = rs.spyOn(appStore.tileService, "requestTiles").mockImplementation(() => {});

        updateView(3);

        expect(requestTiles).not.toHaveBeenCalled();
    });
});
