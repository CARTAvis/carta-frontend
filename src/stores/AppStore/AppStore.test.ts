import {rs} from "@rstest/core";
import type {CARTA} from "carta-protobuf";
import {observable, runInAction} from "mobx";

import {AnimationMode, CatalogOverlay, CatalogPlotType, CatalogSystemType, CatalogUpdateMode} from "enums";
import {AppStore, CatalogStore, scaleZoomForImageRatio} from "stores";
import {CatalogAxisEligibility, isScriptingMap, ProtobufProcessing, ScriptingMapKeyCollisionError} from "utilities";

test("saves the requested channel and Stokes while the previous plane is still displayed", async () => {
    const frame = {
        frameInfo: {fileId: 1, directory: "/data", fileInfo: {name: "cube.fits"}},
        channel: 0,
        stokes: 0,
        requiredChannel: 4,
        requiredStokes: 1,
        renderConfig: {toConfig: () => ({})},
        contourConfig: {toConfig: () => undefined},
        vectorOverlayConfig: {toConfig: () => undefined}
    };
    const setWorkspace = rs.fn();
    await AppStore.prototype.saveWorkspace.call(
        {
            frames: [frame],
            apiService: {setWorkspace},
            timeSeriesStore: {isMember: () => false},
            imageViewConfigStore: {colorBlendingImageMap: new Map()}
        },
        "pending-viewport"
    );
    expect(setWorkspace).toHaveBeenCalledWith("pending-viewport", expect.objectContaining({files: [expect.objectContaining({channel: 4, stokes: 1})]}));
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

describe("AppStore.updateHistogram", () => {
    const appStore = AppStore.Instance;
    const pendingChannelHistograms = (appStore as unknown as {pendingChannelHistograms: Map<string, CARTA.RegionHistogramData.$Properties>}).pendingChannelHistograms;

    afterEach(() => {
        rs.restoreAllMocks();
        pendingChannelHistograms.clear();
        appStore.channelMapStore.setChannelMapEnabled(false);
    });

    test("ignores non-active channel-map histograms", () => {
        const frame = {
            channel: 0,
            stokes: 0,
            polarizations: [],
            renderConfig: {
                setStokesIndex: rs.fn(),
                setHistChannel: rs.fn(),
                updateChannelHistogram: rs.fn()
            }
        };
        rs.spyOn(appStore, "getFrame").mockReturnValue(frame as any);
        appStore.channelMapStore.setChannelMapEnabled(true);
        pendingChannelHistograms.set("1_0_1", {fileId: 1, stokes: 0, channel: 1, histograms: {}});

        appStore.updateHistogram(1, 0, 1);

        expect(frame.channel).toBe(0);
        expect(frame.stokes).toBe(0);
        expect(frame.renderConfig.updateChannelHistogram).not.toHaveBeenCalled();
    });

    test("applies the active channel-map histogram", () => {
        const frame = {
            channel: 0,
            stokes: 0,
            polarizations: [],
            renderConfig: {
                setStokesIndex: rs.fn(),
                setHistChannel: rs.fn(),
                updateChannelHistogram: rs.fn()
            }
        };
        rs.spyOn(appStore, "getFrame").mockReturnValue(frame as any);
        appStore.channelMapStore.setChannelMapEnabled(true);
        pendingChannelHistograms.set("1_0_0", {fileId: 1, stokes: 0, channel: 0, histograms: {}});

        appStore.updateHistogram(1, 0, 0);

        expect(frame.renderConfig.setHistChannel).toHaveBeenCalledWith(0);
        expect(frame.renderConfig.updateChannelHistogram).toHaveBeenCalled();
    });

    test("applies the current normal-view histogram without waiting for new tiles", () => {
        const frame = {channel: 1, stokes: 0};
        rs.spyOn(appStore, "getFrame").mockReturnValue(frame as any);
        const updateHistogram = rs.spyOn(appStore, "updateHistogram").mockImplementation(() => undefined);

        appStore.handleRegionHistogramStream({fileId: 1, regionId: -1, channel: 1, stokes: 0, histograms: {}} as CARTA.RegionHistogramData);

        expect(updateHistogram).toHaveBeenCalledWith(1, 0, 1);
    });

    test("keeps the previous normal-view channel until the requested viewport is ready", () => {
        const frame = {
            channel: 0,
            stokes: 0,
            requiredChannel: 2,
            requiredStokes: 1,
            polarizations: [],
            renderConfig: {
                setStokesIndex: rs.fn(),
                setHistChannel: rs.fn(),
                updateChannelHistogram: rs.fn()
            }
        };
        rs.spyOn(appStore, "getFrame").mockReturnValue(frame as any);

        pendingChannelHistograms.set("1_0_1", {fileId: 1, regionId: -1, channel: 1, stokes: 0, histograms: {}});
        appStore.handleRegionHistogramStream({fileId: 1, regionId: -1, channel: 2, stokes: 1, histograms: {}} as CARTA.RegionHistogramData);
        expect(frame.channel).toBe(0);

        appStore.handleTileStream({tileCount: 1, fileId: 1, channel: 1, stokes: 0, animationId: 0});
        expect(frame.channel).toBe(0);
        expect(frame.stokes).toBe(0);
        expect(frame.renderConfig.updateChannelHistogram).not.toHaveBeenCalled();
        expect(pendingChannelHistograms.has("1_0_1")).toBe(false);

        const remainingTiles = rs.spyOn(appStore.tileService, "getNormalViewRemainingTiles").mockReturnValue(1);
        appStore.handleTileStream({tileCount: 1, fileId: 1, channel: 2, stokes: 1, animationId: 0});
        expect(frame.channel).toBe(0);
        expect(pendingChannelHistograms.has("1_1_2")).toBe(true);

        remainingTiles.mockReturnValue(0);
        appStore.handleTileStream({tileCount: 1, fileId: 1, channel: 2, stokes: 1, animationId: 0});

        expect(frame.channel).toBe(2);
        expect(frame.stokes).toBe(1);
        expect(frame.renderConfig.updateChannelHistogram).toHaveBeenCalled();
    });

    test("updates channel and stokes for animated sibling frames without sending flow control", () => {
        const frame = {
            channel: 0,
            stokes: 0,
            requiredChannel: 0,
            requiredStokes: 0,
            polarizations: [],
            setChannels: rs.fn((channel: number, stokes: number) => {
                frame.requiredChannel = channel;
                frame.requiredStokes = stokes;
            }),
            renderConfig: {
                setStokesIndex: rs.fn(),
                setHistChannel: rs.fn(),
                updateChannelHistogram: rs.fn()
            }
        };
        rs.spyOn(appStore, "getFrame").mockReturnValue(frame as any);
        const sendFlowControl = rs.spyOn(appStore.backendService, "sendAnimationFlowControl").mockImplementation(() => undefined);
        const previousAnimationId = appStore.backendService.animationId;
        const previousAnimationMode = appStore.animatorStore.animationMode;
        const isAnimationPreviouslyActive = appStore.animatorStore.isAnimationActive;
        runInAction(() => {
            appStore.animatorStore.animationMode = AnimationMode.CHANNEL;
            appStore.animatorStore.isAnimationActive = true;
        });

        try {
            appStore.handleTileStream({tileCount: 1, fileId: 2, channel: 5, stokes: 1, animationId: 0});
            expect(frame.setChannels).not.toHaveBeenCalled();
            expect(frame.channel).toBe(0);

            runInAction(() => (appStore.backendService.animationId = 5));
            appStore.handleTileStream({tileCount: 1, fileId: 2, channel: 5, stokes: 1, animationId: 4});
            expect(frame.setChannels).not.toHaveBeenCalled();

            appStore.handleTileStream({tileCount: 1, fileId: 2, channel: 5, stokes: 1, animationId: 5});

            expect(sendFlowControl).not.toHaveBeenCalled();
            expect(frame.setChannels).toHaveBeenCalledWith(5, 1, false);
            expect(frame.channel).toBe(5);
            expect(frame.stokes).toBe(1);
        } finally {
            runInAction(() => {
                appStore.backendService.animationId = previousAnimationId;
                appStore.animatorStore.animationMode = previousAnimationMode;
                appStore.animatorStore.isAnimationActive = isAnimationPreviouslyActive;
            });
        }
    });
});

describe("AppStore channel-map data streams", () => {
    const appStore = AppStore.Instance;
    const frame = {frameInfo: {fileId: 1}, channel: 0, stokes: 0, setCursorValue: rs.fn()};

    beforeEach(() => {
        rs.spyOn(appStore, "getFrame").mockReturnValue(frame as any);
        frame.setCursorValue.mockClear();
        appStore.channelMapStore.setChannelMapEnabled(true);
        appStore.spatialProfiles.clear();
        appStore.regionStats.clear();
    });

    afterEach(() => {
        rs.restoreAllMocks();
        appStore.channelMapStore.setChannelMapEnabled(false);
    });

    test("ignores spatial profiles from a non-active channel", () => {
        appStore.handleSpatialProfileStream({fileId: 1, regionId: 0, channel: 1, stokes: 0});

        expect(appStore.spatialProfiles.size).toBe(0);
        expect(frame.setCursorValue).not.toHaveBeenCalled();
    });

    test("ignores statistics from a non-active channel", () => {
        appStore.handleRegionStatsStream({fileId: 1, regionId: -1, channel: 1, stokes: 0, statistics: []} as CARTA.RegionStatsData);

        expect(appStore.regionStats.size).toBe(0);
    });

    test("ignores region histograms from a non-active channel", () => {
        appStore.regionHistograms.clear();

        appStore.handleRegionHistogramStream({fileId: 1, regionId: -1, channel: 1, stokes: 0, histograms: {}} as CARTA.RegionHistogramData);

        expect(appStore.regionHistograms.size).toBe(0);
    });

    test("accepts profiles, statistics and histograms for the active channel", () => {
        appStore.handleSpatialProfileStream({fileId: 1, regionId: 0, channel: 0, stokes: 0, profiles: []});
        appStore.handleRegionStatsStream({fileId: 1, regionId: -1, channel: 0, stokes: 0, statistics: []} as CARTA.RegionStatsData);
        appStore.handleRegionHistogramStream({fileId: 1, regionId: -1, channel: 0, stokes: 0} as CARTA.RegionHistogramData);

        expect(frame.setCursorValue).toHaveBeenCalled();
        expect(appStore.regionStats.get(1)?.get(-1)?.has(0)).toBe(true);
        expect(appStore.regionHistograms.get(1)?.get(-1)?.has(0)).toBe(true);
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
    const updateView = (fileId: number) => (appStore as any).updateView(tiles, {frameInfo: {fileId}, channel: 0, stokes: 0, headerUnit: ""}, 0, 0, {x: 0, y: 0});

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("requests the tiles of an open image", () => {
        rs.spyOn(appStore, "getFrame").mockReturnValue({} as any);
        const requestTiles = rs.spyOn(appStore.tileService, "requestTiles").mockImplementation(() => {});

        updateView(3);

        expect(requestTiles).toHaveBeenCalledWith(tiles, 3, 0, 0, {x: 0, y: 0}, expect.any(Number), false, false);
    });

    test("does not request tiles for an image that is closed", () => {
        rs.spyOn(appStore, "getFrame").mockReturnValue(undefined);
        const requestTiles = rs.spyOn(appStore.tileService, "requestTiles").mockImplementation(() => {});

        updateView(3);

        expect(requestTiles).not.toHaveBeenCalled();
    });
});
