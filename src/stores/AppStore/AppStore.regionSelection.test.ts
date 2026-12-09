import {rs} from "@rstest/core";

rs.mock("axios", () => ({
    get: rs.fn(() => Promise.resolve({data: []})),
    post: rs.fn(() => Promise.resolve({data: {}}))
}));

rs.mock("mobx", () => {
    const actual = rs.requireActual("mobx");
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
    TimeSeriesStore: {Instance: MockMakeStore({isMember: rs.fn(() => false)})},
    WidgetsStore: {Instance: MockMakeStore({removeRegionFromRegionWidgets: rs.fn(), updateRenderConfigSettingsVisibility: rs.fn()})}
}));

import {CARTA} from "carta-protobuf";

import {AppToaster, SuccessToast, WarningToast} from "components/Shared";
import {ImageType} from "enums";
import {BackendService} from "services";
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

    test("copies an annulus with its inner axes and pastes it with only the center moved", () => {
        const controlPoints = [
            {x: 10, y: 10},
            {x: 3, y: 6},
            {x: 1.5, y: 3}
        ];
        const annulus = MakeRegion(4, false, {center: {x: 10, y: 10}, controlPoints, regionType: CARTA.RegionType.ANNULUS, rotation: 35});
        const pasted: any[] = [];
        const regionSet = {
            addExistingRegion: rs.fn((points, rotation, regionType, regionId) => {
                const region = MakeRegion(regionId, false, {controlPoints: points, regionType, rotation, setLocked: rs.fn()});
                pasted.push(region);
                return region;
            }),
            focusedRegion: annulus,
            getTempRegionId: rs.fn(() => -1),
            regions: [annulus],
            selectedRegionIds: new Set([annulus.regionId]),
            selectedRegionsList: [annulus],
            setSelectionByIds: rs.fn()
        };
        setActiveFrame(regionSet);

        expect(appStore.copySelectedRegion()).toBe(true);
        expect(appStore.regionClipboard?.regions[0].controlPoints).toEqual(controlPoints);
        expect(appStore.regionClipboard?.regions[0].controlPoints).not.toBe(controlPoints);

        expect(appStore.pasteRegion()).toBe(true);
        expect(pasted).toHaveLength(1);
        expect(pasted[0].regionType).toBe(CARTA.RegionType.ANNULUS);
        expect(pasted[0].rotation).toBe(35);
        expect(pasted[0].controlPoints).toEqual([{x: 30, y: -10}, controlPoints[1], controlPoints[2]]);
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

describe("AppStore.importRegion", () => {
    const appStore = AppStore.Instance;

    test("shows a warning toast when import succeeds with ack.message", async () => {
        const regionSet = {addExistingRegion: rs.fn()};
        const frame = {
            frameInfo: {fileId: 1},
            regionSet,
            secondarySpatialImages: []
        };
        Object.defineProperty(appStore, "imageViewConfigStore", {
            configurable: true,
            value: {frames: [frame], visibleFrames: []}
        });
        Object.defineProperty(appStore, "widgetsStore", {
            configurable: true,
            value: {updateRenderConfigSettingsVisibility: rs.fn()}
        });
        Object.defineProperty(appStore, "fileBrowserStore", {
            configurable: true,
            value: {
                setHasReceivedImportRegionAck: rs.fn(),
                setImportingRegions: rs.fn(),
                resetLoadingStates: rs.fn(),
                hideFileBrowser: rs.fn(),
                updateLoadingState: rs.fn()
            }
        });
        (BackendService.Instance as any).importRegion = rs.fn().mockResolvedValue({
            success: true,
            message: "Skipped unsupported region.",
            regions: {
                "1": {
                    controlPoints: [
                        {x: 5, y: 5},
                        {x: 3, y: 3},
                        {x: 1, y: 1}
                    ],
                    regionType: CARTA.RegionType.ANNULUS,
                    rotation: 0
                }
            },
            regionStyles: {}
        });
        rs.mocked(AppToaster.show).mockClear();
        rs.mocked(WarningToast).mockClear();

        await appStore.importRegion("", "test.reg", CARTA.FileType.DS9_REG, frame as any);

        expect(regionSet.addExistingRegion).toHaveBeenCalledTimes(1);
        expect(WarningToast).toHaveBeenCalledWith("Skipped unsupported region.");
        expect(AppToaster.show).toHaveBeenCalledTimes(1);
    });
});

describe("AppStore.exportRegions", () => {
    const appStore = AppStore.Instance;

    const setupExportMocks = (exportResponse: any) => {
        const frame = {
            filename: "test.fits",
            frameInfo: {fileId: 1},
            regionSet: {
                regions: [
                    {regionId: 0},
                    {
                        regionId: 1,
                        regionType: CARTA.RegionType.ANNULUS,
                        name: "annulus-1",
                        color: "#fff",
                        lineWidth: 1,
                        dashLength: 0
                    }
                ]
            }
        };
        Object.defineProperty(appStore, "fileBrowserStore", {
            configurable: true,
            value: {hideFileBrowser: rs.fn()}
        });
        (BackendService.Instance as any).exportRegion = rs.fn().mockResolvedValue(exportResponse);
        rs.mocked(AppToaster.show).mockClear();
        rs.mocked(SuccessToast).mockClear();
        rs.mocked(WarningToast).mockClear();
        return frame;
    };

    test("shows success and warning toasts when export succeeds with ack.message", async () => {
        const frame = setupExportMocks({success: true, message: "CRTF only supports circular annuli."});

        await (appStore.exportRegions("", "test.crtf", CARTA.CoordinateType.WORLD, CARTA.FileType.CRTF, [1], false, frame as any) as any);

        expect(SuccessToast).toHaveBeenCalledTimes(1);
        expect(WarningToast).toHaveBeenCalledWith("CRTF only supports circular annuli.");
        expect(AppToaster.show).toHaveBeenCalledTimes(2);
    });

    test("completes without warning when export resolves with undefined", async () => {
        const frame = setupExportMocks(undefined);

        await (appStore.exportRegions("", "test.crtf", CARTA.CoordinateType.WORLD, CARTA.FileType.CRTF, [1], false, frame as any) as any);

        expect(SuccessToast).toHaveBeenCalledTimes(1);
        expect(WarningToast).not.toHaveBeenCalled();
        expect(AppToaster.show).toHaveBeenCalledTimes(1);
    });
});
