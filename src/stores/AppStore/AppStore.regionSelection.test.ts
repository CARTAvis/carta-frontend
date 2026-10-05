import {rs} from "@rstest/core";

rs.mock("axios", () => ({
    get: rs.fn(() => Promise.resolve({data: []})),
    post: rs.fn(() => Promise.resolve({data: {}}))
}));

rs.mock("mobx", () => {
    const actual = rs.requireActual("mobx");
    actual.configure({safeDescriptors: false});
    return {
        ...actual,
        autorun: rs.fn(() => rs.fn()),
        reaction: rs.fn(() => rs.fn())
    };
});

rs.mock("stores/Frame", () => ({
    CURSOR_REGION_ID: 0,
    FrameStore: rs.fn()
}));

rs.mock("components", () => ({
    PvGeneratorComponent: rs.fn(),
    getImageViewCanvas: rs.fn()
}));

rs.mock("components/Shared", () => ({
    AppToaster: {show: rs.fn()},
    ErrorToast: rs.fn(),
    SuccessToast: rs.fn(),
    WarningToast: rs.fn()
}));

rs.mock("models", () => ({
    CARTA_INFO: {},
    WorkspaceConfig: rs.requireActual("models/Workspace").WorkspaceConfig,
    COMPUTED_POLARIZATIONS: [],
    FloatingObjzIndexManager: rs.fn().mockImplementation(() => ({})),
    PresetLayout: {},
    Theme: {DARK: "dark", LIGHT: "light"},
    ToFileListFilterMode: rs.fn(),
    distinct: rs.fn((values: unknown[]) => Array.from(new Set(values))),
    getColorForTheme: rs.fn(() => "#000"),
    getTimestamp: rs.fn(() => "")
}));

rs.mock("services", () => ({
    ApiService: {
        Instance: {
            authenticated: false,
            setToken: rs.fn()
        }
    },
    BackendService: {
        Instance: {
            catalogStream: {subscribe: rs.fn()},
            connectionStatus: 0,
            contourStream: {subscribe: rs.fn()},
            errorStream: {subscribe: rs.fn()},
            fittingProgressStream: {subscribe: rs.fn()},
            histogramStream: {subscribe: rs.fn()},
            listProgressStream: {subscribe: rs.fn()},
            momentProgressStream: {subscribe: rs.fn()},
            pvPreviewStream: {subscribe: rs.fn()},
            pvProgressStream: {subscribe: rs.fn()},
            scriptingStream: {subscribe: rs.fn()},
            spatialProfileStream: {subscribe: rs.fn()},
            spectralProfileStream: {subscribe: rs.fn()},
            statsStream: {subscribe: rs.fn()},
            vectorTileStream: {subscribe: rs.fn()}
        }
    },
    ScriptingService: {
        Instance: {}
    },
    TelemetryService: {
        Instance: {}
    },
    TileService: {
        Instance: {
            tileStream: {subscribe: rs.fn()},
            zfpReady: false
        }
    }
}));

rs.mock("utilities", () => ({
    ...rs.requireActual("utilities"),
    exportScreenshot: rs.fn(() => Promise.resolve(undefined))
}));

const MockMakeStore = rs.hoisted(() => (overrides = {}) => ({...overrides}));

rs.mock("stores", () => ({
    AlertStore: {Instance: MockMakeStore()},
    AnimatorStore: {Instance: MockMakeStore()},
    CatalogStore: {Instance: MockMakeStore()},
    ChannelMapStore: {Instance: MockMakeStore()},
    DialogStore: {Instance: MockMakeStore()},
    DynamicLayoutStore: {Instance: MockMakeStore()},
    FileBrowserStore: {Instance: MockMakeStore()},
    HelpStore: {Instance: MockMakeStore()},
    HipsQueryStore: {Instance: MockMakeStore()},
    ImageFittingStore: {Instance: MockMakeStore()},
    ImageViewConfigStore: {Instance: MockMakeStore({frames: [], visibleFrames: []})},
    LayoutStore: {Instance: MockMakeStore()},
    LogStore: {Instance: MockMakeStore({addDebug: rs.fn(), addInfo: rs.fn()})},
    OverlaySettings: {Instance: MockMakeStore()},
    PreferenceStore: {Instance: MockMakeStore({autoLaunch: false})},
    SnippetStore: {Instance: MockMakeStore()},
    SpatialProfileStore: rs.fn(),
    SpectralProfileStore: rs.fn(),
    TimeSeriesStore: {Instance: MockMakeStore()},
    WidgetsStore: {Instance: MockMakeStore({removeRegionFromRegionWidgets: rs.fn(), updateRenderConfigSettingsVisibility: rs.fn()})}
}));

import {CARTA} from "carta-protobuf";

import {ImageType} from "enums";
import {CURSOR_REGION_ID} from "stores/Frame";

import {AppStore} from "./AppStore";

const MakeRegion = (regionId: number, isLocked = false, overrides: Partial<any> = {}) =>
    ({
        color: "#f00",
        controlPoints: [{x: regionId * 10, y: regionId * 10}],
        dashLength: 0,
        fileId: 1,
        isLocked,
        lineWidth: 1,
        name: `region-${regionId}`,
        regionId,
        regionType: CARTA.RegionType.POINT,
        rotation: 0,
        ...overrides
    }) as any;

describe("AppStore.deleteSelectedRegions", () => {
    const appStore = AppStore.Instance;

    beforeEach(() => {
        appStore.setActiveImage(null);
    });

    const callDeleteSelectedRegions = (regionSet: any) => {
        const frame = {
            frameInfo: {fileId: 1},
            regionSet,
            secondarySpatialImages: []
        };
        Object.defineProperty(appStore, "imageViewConfigStore", {
            configurable: true,
            value: {
                frames: [frame],
                visibleFrames: []
            }
        });
        Object.defineProperty(appStore, "widgetsStore", {
            configurable: true,
            value: {
                removeRegionFromRegionWidgets: rs.fn(),
                updateRenderConfigSettingsVisibility: rs.fn()
            }
        });
        appStore.setActiveImage({type: ImageType.FRAME, store: frame} as any);

        return {frame, result: appStore.deleteSelectedRegions()};
    };

    test("deletes selected unlocked regions", () => {
        const cursor = MakeRegion(CURSOR_REGION_ID);
        const first = MakeRegion(1);
        const locked = MakeRegion(2, true);
        const second = MakeRegion(3);

        const regionSet = {
            focusedRegion: first,
            isLocked: false,
            deleteRegion: rs.fn(),
            regions: [cursor, first, locked, second],
            selectedRegionIds: new Set([first.regionId, locked.regionId, second.regionId])
        };
        const {result: isResult} = callDeleteSelectedRegions(regionSet);

        expect(isResult).toBe(true);
        expect(regionSet.deleteRegion).toHaveBeenCalledTimes(2);
        expect(regionSet.deleteRegion).toHaveBeenCalledWith(first);
        expect(regionSet.deleteRegion).toHaveBeenCalledWith(second);
    });

    test("does not delete when the region set is locked", () => {
        const regionSet = {
            deleteRegion: rs.fn(),
            focusedRegion: MakeRegion(1),
            isLocked: true,
            regions: [MakeRegion(1)],
            selectedRegionIds: new Set([1])
        };
        const {result: isResult} = callDeleteSelectedRegions(regionSet);

        expect(isResult).toBe(false);
        expect(regionSet.deleteRegion).not.toHaveBeenCalled();
    });

    test("deletes focused region when there is no explicit selection", () => {
        const focusedRegion = MakeRegion(7);
        const regionSet = {
            deleteRegion: rs.fn(),
            focusedRegion,
            isLocked: false,
            regions: [focusedRegion],
            selectedRegionIds: new Set()
        };
        const {result: isResult} = callDeleteSelectedRegions(regionSet);

        expect(isResult).toBe(true);
        expect(regionSet.deleteRegion).toHaveBeenCalledWith(focusedRegion);
    });

    test("does not delete locked focused region", () => {
        const focusedRegion = MakeRegion(7, true);
        const regionSet = {
            deleteRegion: rs.fn(),
            focusedRegion,
            isLocked: false,
            regions: [focusedRegion],
            selectedRegionIds: new Set()
        };
        const {result: isResult} = callDeleteSelectedRegions(regionSet);

        expect(isResult).toBe(false);
        expect(regionSet.deleteRegion).not.toHaveBeenCalled();
    });
});

describe("AppStore region copy-paste", () => {
    const appStore = AppStore.Instance;

    beforeEach(() => {
        appStore.setActiveImage(null);
        appStore.regionClipboard = null;
    });

    const setActiveFrame = (regionSet: any, frameOverrides: Partial<any> = {}) => {
        const frame = {
            frameInfo: {fileId: 1},
            regionSet,
            secondarySpatialImages: [],
            spatialReference: null,
            zoomLevel: 1,
            ...frameOverrides
        };
        Object.defineProperty(appStore, "imageViewConfigStore", {
            configurable: true,
            value: {
                frames: [frame],
                visibleFrames: []
            }
        });
        appStore.setActiveImage({type: ImageType.FRAME, store: frame} as any);
        return frame;
    };

    test("copies all selected regions in selection order", () => {
        const cursor = MakeRegion(CURSOR_REGION_ID);
        const first = MakeRegion(1, false, {name: "first"});
        const second = MakeRegion(2, false, {name: "second"});
        const regionSet = {
            focusedRegion: second,
            regions: [cursor, first, second],
            selectedRegionIds: new Set([second.regionId, first.regionId]),
            selectedRegionsList: [second, first]
        };
        setActiveFrame(regionSet);

        expect(appStore.copySelectedRegion()).toBe(true);

        expect(appStore.regionClipboard?.sourceFileId).toBe(1);
        expect(appStore.regionClipboard?.focusedRegionIndex).toBe(0);
        expect(appStore.regionClipboard?.regions.map(region => region.name)).toEqual(["second", "first"]);
    });

    test("copies single selected region", () => {
        const focusedRegion = MakeRegion(7);
        const regionSet = {
            focusedRegion,
            regions: [focusedRegion],
            selectedRegionIds: new Set([focusedRegion.regionId]),
            selectedRegionsList: [focusedRegion]
        };
        setActiveFrame(regionSet);

        expect(appStore.copySelectedRegion()).toBe(true);

        expect(appStore.regionClipboard?.focusedRegionIndex).toBe(0);
        expect(appStore.regionClipboard?.regions).toHaveLength(1);
        expect(appStore.regionClipboard?.regions[0].name).toBe("region-7");
    });

    test("pastes copied regions with each region's own offset and selects the pasted group", () => {
        const existingRegion = MakeRegion(1, false, {center: {x: 10, y: 10}});
        const pastedRegions: any[] = [];
        let nextRegionId = -1;
        const regionSet = {
            addExistingRegion: rs.fn((points, rotation, regionType, regionId, name, color, lineWidth, dashes, isTemporary, annotationStyles) => {
                const region = MakeRegion(regionId, false, {
                    annotationStyles,
                    color,
                    controlPoints: points,
                    dashLength: dashes[0] ?? 0,
                    lineWidth,
                    name,
                    regionType,
                    rotation,
                    setLocked: rs.fn()
                });
                pastedRegions.push(region);
                return region;
            }),
            getTempRegionId: rs.fn(() => nextRegionId--),
            regions: [existingRegion],
            selectedRegionIds: new Set(),
            setSelectionByIds: rs.fn()
        };
        setActiveFrame(regionSet);
        appStore.regionClipboard = {
            focusedRegionIndex: 0,
            sourceFileId: 1,
            regions: [
                {
                    annotationStyles: undefined,
                    color: "#f00",
                    controlPoints: [{x: 10, y: 10}],
                    dashLength: 0,
                    lineWidth: 1,
                    name: "anchor",
                    regionType: CARTA.RegionType.POINT,
                    rotation: 0
                },
                {
                    annotationStyles: undefined,
                    color: "#0f0",
                    controlPoints: [{x: 30, y: 10}],
                    dashLength: 0,
                    lineWidth: 2,
                    name: "offset",
                    regionType: CARTA.RegionType.POINT,
                    rotation: 0
                }
            ]
        };

        expect(appStore.pasteRegion()).toBe(true);

        expect(regionSet.addExistingRegion).toHaveBeenCalledTimes(2);
        expect(pastedRegions[0].controlPoints).toEqual([{x: 30, y: -10}]);
        expect(pastedRegions[1].controlPoints).toEqual([{x: 50, y: -10}]);
        expect(regionSet.setSelectionByIds).toHaveBeenCalledWith([-1, -2], -1);
        expect(pastedRegions[0].setLocked).toHaveBeenCalledWith(false);
        expect(pastedRegions[1].setLocked).toHaveBeenCalledWith(false);
    });

    test("pastes mixed line and point regions using their single-region paste directions", () => {
        const pastedRegions: any[] = [];
        let nextRegionId = -1;
        const regionSet = {
            addExistingRegion: rs.fn((points, rotation, regionType, regionId, name, color, lineWidth, dashes, isTemporary, annotationStyles) => {
                const region = MakeRegion(regionId, false, {
                    annotationStyles,
                    color,
                    controlPoints: points,
                    dashLength: dashes[0] ?? 0,
                    lineWidth,
                    name,
                    regionType,
                    rotation,
                    setLocked: rs.fn()
                });
                pastedRegions.push(region);
                return region;
            }),
            getTempRegionId: rs.fn(() => nextRegionId--),
            regions: [],
            selectedRegionIds: new Set(),
            setSelectionByIds: rs.fn()
        };
        setActiveFrame(regionSet);
        appStore.regionClipboard = {
            focusedRegionIndex: 0,
            sourceFileId: 1,
            regions: [
                {
                    annotationStyles: undefined,
                    color: "#f00",
                    controlPoints: [
                        {x: 0, y: 0},
                        {x: 20, y: 0}
                    ],
                    dashLength: 0,
                    lineWidth: 1,
                    name: "line",
                    regionType: CARTA.RegionType.LINE,
                    rotation: 0
                },
                {
                    annotationStyles: undefined,
                    color: "#0f0",
                    controlPoints: [{x: 50, y: 50}],
                    dashLength: 0,
                    lineWidth: 2,
                    name: "point",
                    regionType: CARTA.RegionType.POINT,
                    rotation: 0
                }
            ]
        };

        expect(appStore.pasteRegion()).toBe(true);

        expect(pastedRegions[0].controlPoints).toEqual([
            {x: 0, y: -20},
            {x: 20, y: -20}
        ]);
        expect(pastedRegions[1].controlPoints).toEqual([{x: 70, y: 30}]);
        expect(regionSet.setSelectionByIds).toHaveBeenCalledWith([-1, -2], -1);
    });
});

describe("AppStore frontend-managed annulus statistics", () => {
    const appStore = AppStore.Instance;
    let region: {regionId: number; hasAnnulusStatsRegion: rs.Mock};
    beforeEach(() => {
        region = {regionId: 1, hasAnnulusStatsRegion: rs.fn((id: number) => id === 51 || id === 52)};
        const frame = {frameInfo: {fileId: 4}, regionSet: {regions: [region]}};
        Object.defineProperty(appStore, "imageViewConfigStore", {configurable: true, value: {frames: [frame], visibleFrames: []}});
        appStore.regionStats = new Map();
    });

    test("routes ordinary and hidden-region statistics for a matched image", () => {
        for (const regionId of [1, 51, 52]) {
            const message = new CARTA.RegionStatsData({fileId: 4, regionId, stokes: 0, channel: 0});
            appStore.handleRegionStatsStream(message);
            expect(appStore.regionStats.get(4)?.get(regionId)?.get(0)).toEqual(message);
        }
    });

    test("drops late statistics for a removed geometry and clears its cached results", () => {
        const message = new CARTA.RegionStatsData({fileId: 4, regionId: 51, stokes: 0, channel: 0});
        appStore.handleRegionStatsStream(message);
        expect(appStore.regionStats.get(4)?.has(51)).toBe(true);
        region.hasAnnulusStatsRegion.mockReturnValue(false);
        appStore.clearRegionStats([51, 52]);
        appStore.handleRegionStatsStream(message);
        expect(appStore.regionStats.get(4)?.has(51)).toBe(false);
    });
});

describe("annulus statistics settings in workspaces", () => {
    test.each([true, false])("restores statistics settings, legacy workspace=%s", async isLegacy => {
        const appStore = AppStore.Instance;
        appStore.setActiveImage(null);
        const region = MakeRegion(1, false, {
            regionType: CARTA.RegionType.ANNULUS,
            statsArea: "annulus",
            statsBackground: "inner"
        });
        const restoredRegions: any[] = [];
        const frame = {
            frameInfo: {fileId: 1},
            filename: "image.fits",
            renderConfig: {updateFromWorkspace: rs.fn()},
            contourConfig: {},
            vectorOverlayConfig: {},
            setChannels: rs.fn(),
            regionSet: {
                regions: [region],
                addExistingRegion: rs.fn(() => {
                    const restored = MakeRegion(2, false, {
                        statsArea: "inner",
                        statsBackground: "none",
                        setLocked: rs.fn(),
                        setStatsArea: rs.fn(function (area) {
                            this.statsArea = area;
                        }),
                        setStatsBackground: rs.fn(function (background) {
                            this.statsBackground = background;
                        })
                    });
                    restoredRegions.push(restored);
                    return restored;
                })
            }
        };
        appStore.spatialReference = null;
        appStore.spectralReference = null;
        appStore.rasterScalingReference = null;
        Object.defineProperty(appStore, "imageViewConfigStore", {configurable: true, value: {frames: [frame], visibleFrames: [], colorBlendingImageMap: new Map()}});
        Object.defineProperty(appStore, "animatorStore", {configurable: true, value: {stopAnimation: rs.fn()}});
        Object.defineProperty(appStore, "tileService", {configurable: true, value: {clearRequestQueue: rs.fn()}});
        Object.defineProperty(appStore, "removeAllFrames", {configurable: true, value: rs.fn()});
        Object.defineProperty(appStore, "appendFile", {configurable: true, value: rs.fn(() => Promise.resolve(frame))});
        const apiService = {
            setWorkspace: rs.fn((_, workspace) => Promise.resolve(JSON.parse(JSON.stringify(workspace)))),
            getWorkspace: rs.fn()
        };
        Object.defineProperty(appStore, "apiService", {configurable: true, value: apiService});

        expect(await appStore.saveWorkspace("annulus")).toBe(true);
        const savedWorkspace = await apiService.setWorkspace.mock.results[0].value;
        const savedRegion = savedWorkspace.files[0].regionsSet.regions[0];
        expect(savedRegion).toMatchObject({statsArea: "annulus", statsBackground: "inner"});
        if (isLegacy) {
            delete savedRegion.statsArea;
            delete savedRegion.statsBackground;
        }
        apiService.getWorkspace.mockResolvedValue(savedWorkspace);

        expect(await appStore.loadWorkspace("annulus")).toBe(true);
        expect(restoredRegions[0].statsArea).toBe(isLegacy ? "inner" : "annulus");
        expect(restoredRegions[0].statsBackground).toBe(isLegacy ? "none" : "inner");
    });
});
