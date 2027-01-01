import {rs} from "@rstest/core";
import Ajv from "ajv";
import {CARTA} from "carta-protobuf";
import {observable, runInAction} from "mobx";

import {AppToaster} from "components/Shared";
import {WORKSPACE_VERSION} from "models/Workspace";
import {FloatingObjzIndexManager} from "models/zindex/zindex";
import {closedSchema} from "utilities/schema/closedSchema";

import {TelemetryService} from "../../../services";
import {AppStore, PreferenceStore, PV_DEFAULT_WIDTH} from "../..";
import {type ImageMask, type RegionStore} from "../../Frame";
import {withPlanes} from "../../Frame/ImagePixels/planes.fixture";
import {ACTIVE_FILE_ID} from "../RegionWidgetStore/RegionWidgetStore";

import {PvGeneratorWidgetStore} from "./PvGeneratorWidgetStore";

describe("PvGeneratorWidgetStore on a nonlinear spectral axis", () => {
    const createStore = (isSpectralAxisNonlinear: boolean) => {
        const region = {
            regionId: 1,
            regionType: CARTA.RegionType.LINE,
            size: {x: 3, y: 4},
            controlPoints: [
                {x: 1, y: 1},
                {x: 4, y: 5}
            ],
            isTemporary: false,
            nameString: "line"
        };
        const frame = withPlanes({
            isSpectralAxisNonlinear,
            numChannels: 11,
            channelValueBounds: {min: 0, max: 10},
            findChannelIndexByValue: rs.fn((value: number) => value),
            frameInfo: {fileId: 3, fileInfoExtended: {width: 10, height: 10}},
            getRegion: rs.fn(() => region),
            regionSet: {focusedRegion: undefined, regions: [region]},
            resetPvRequestState: rs.fn(),
            setIsRequestingPV: rs.fn()
        });
        const appStore = {activeFrame: frame, frames: [frame], getFrame: rs.fn(() => frame), focusedRegion: undefined, requestPV: rs.fn(), requestPreviewPV: rs.fn()};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue(appStore as unknown as AppStore);
        rs.spyOn(TelemetryService.Instance, "addTelemetryEntry").mockResolvedValue(undefined);
        const store = new PvGeneratorWidgetStore();
        store.setRegionId(ACTIVE_FILE_ID, region.regionId);
        return {store, appStore, frame};
    };

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("requests neither a PV image nor a preview", () => {
        const {store, appStore} = createStore(true);
        store.requestPV();
        store.requestPV(true, "pv-generator-0-1");
        expect(appStore.requestPV).not.toHaveBeenCalled();
        expect(appStore.requestPreviewPV).not.toHaveBeenCalled();
    });

    test("starts with the width that the scripting API also uses", () => {
        const {store} = createStore(false);
        expect(store.width).toBe(PV_DEFAULT_WIDTH);
    });

    test("still requests a PV image for a linear spectral axis", () => {
        const {store, appStore} = createStore(false);
        store.requestPV();
        expect(appStore.requestPV).toHaveBeenCalledTimes(1);
    });

    test("requests neither a PV image nor a preview of an image with one channel", () => {
        const {store, appStore, frame} = createStore(false);
        frame.numChannels = 1;
        store.requestPV();
        store.requestPV(true, "pv-generator-0");
        expect(appStore.requestPV).not.toHaveBeenCalled();
        expect(appStore.requestPreviewPV).not.toHaveBeenCalled();
        expect(frame.setIsRequestingPV).not.toHaveBeenCalled();
    });

    test("shows an error and no progress dialog for a line that does not cross the image", () => {
        const {store, appStore, frame} = createStore(false);
        const region = frame.getRegion();
        region.controlPoints = [
            {x: 12, y: 12},
            {x: 20, y: 20}
        ];
        const toast = rs.spyOn(AppToaster, "show").mockImplementation(() => Promise.resolve());

        store.requestPV();

        expect(appStore.requestPV).not.toHaveBeenCalled();
        expect(frame.setIsRequestingPV).not.toHaveBeenCalled();
        expect(toast).toHaveBeenCalledTimes(1);
    });
});

describe("PvGeneratorWidgetStore in a workspace", () => {
    const createStore = () => {
        const frame = {
            channelValueBounds: {min: 0, max: 10},
            spectralCoordinate: "Frequency (GHz)",
            spectralSystem: "LSRK",
            frameInfo: {fileId: 3},
            getRegion: rs.fn(),
            regionSet: {focusedRegion: undefined, regions: []}
        };
        const appStore = {activeFrame: frame, frames: [frame], getFrame: rs.fn(() => frame), focusedRegion: undefined};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue(appStore as unknown as AppStore);
        return {store: new PvGeneratorWidgetStore(), frame};
    };
    const ids = {imageIdOf: (fileId: number) => (fileId === 3 ? 1 : undefined)};
    // As in a restore, a fixed region ID such as none stays the same, and region 5 comes back as 105.
    const reader = {
        fileIdOf: (imageId: number) => (imageId === 1 ? 3 : undefined),
        regionIdOf: (_imageId: number | undefined, regionId: number) => (regionId <= 0 ? regionId : regionId === 5 ? 105 : undefined),
        wasActiveImageRestored: () => true
    };

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("saves the settings, the range in its spectral coordinate and the preview region, and applies them again", () => {
        const {store} = createStore();
        store.setWidth(5);
        store.setKeep(true);
        store.setXYRebin(2);
        store.setZRebin(3);
        store.setSpectralRange({min: 2, max: 8});
        store.setPreviewRegionId(5);

        const config = store.toWorkspaceConfig(ids);

        // The cut is saved with the image and region of the widget, as in the other widgets.
        expect(config).toMatchObject({width: 5, reverse: store.isReverse, keep: true, xyRebin: 2, zRebin: 3, channelRange: [2, 8], channelUnit: "Frequency (GHz), LSRK", previewRegionId: 5});

        const restored = createStore().store;
        expect(restored.applyWorkspaceBinding(config, reader)).toEqual([]);
        expect(restored.applyWorkspaceConfig(config, reader)).toEqual([]);
        restored.applyWorkspaceView(config);
        expect([restored.width, restored.shouldKeep, restored.xyRebin, restored.zRebin, restored.previewRegionId, restored.range]).toEqual([5, true, 2, 3, 105, {min: 2, max: 8}]);
    });

    test("leaves out a range of the whole spectral axis, and keeps the whole axis for a range in another spectral coordinate", () => {
        const {store} = createStore();
        expect(store.toWorkspaceConfig(ids)).not.toHaveProperty("channelRange");

        store.applyWorkspaceView({width: 3, reverse: false, keep: false, xyRebin: 1, zRebin: 1, previewRegionId: -1, channelRange: [2, 8], channelUnit: "Velocity (km/s), LSRK"});

        expect(store.range).toEqual({min: 0, max: 10});
    });

    test("keeps the range of the image of the cut while a PV image is active, and saves that image with the range", () => {
        const cube = {channelValueBounds: {min: 0, max: 10}, spectralCoordinate: "Frequency (GHz)", spectralSystem: "LSRK", frameInfo: {fileId: 3}, getRegion: rs.fn(), regionSet: {regions: []}};
        const pvImage = {channelValueBounds: null, spectralCoordinate: "", spectralSystem: "", frameInfo: {fileId: 4}, getRegion: rs.fn(), regionSet: {regions: []}};
        const state = observable({activeFrame: cube as object}, {activeFrame: observable.ref});
        const frames = [cube, pvImage];
        const appStore = {
            get activeFrame() {
                return state.activeFrame;
            },
            frames,
            getFrame: rs.fn((fileId: number) => frames.find(frame => frame.frameInfo.fileId === fileId)),
            focusedRegion: undefined
        };
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue(appStore as unknown as AppStore);
        const store = new PvGeneratorWidgetStore();
        store.setSpectralRange({min: 2, max: 8});
        runInAction(() => (state.activeFrame = pvImage));

        const config = store.toWorkspaceConfig({imageIdOf: (fileId: number) => (fileId === 3 ? 1 : fileId === 4 ? 2 : undefined)});

        expect(config).toMatchObject({channelRange: [2, 8], channelUnit: "Frequency (GHz), LSRK", channelRangeImageId: 1});

        // The restore makes the PV image active again, and applies the range on the image of the cut.
        const restored = new PvGeneratorWidgetStore();
        runInAction(() => (state.activeFrame = pvImage));
        expect(restored.applyWorkspaceConfig(config, {...reader, fileIdOf: (imageId: number) => (imageId === 1 ? 3 : undefined)})).toEqual([]);
        restored.applyWorkspaceView(config);
        expect(restored.range).toEqual({min: 2, max: 8});

        // The image of the cut was not restored, and another cube in the same spectral coordinate is active.
        const other = {...cube, channelValueBounds: {min: 0, max: 20}, frameInfo: {fileId: 5}};
        frames.push(other);
        runInAction(() => (state.activeFrame = other));
        const missing = new PvGeneratorWidgetStore();
        expect(missing.applyWorkspaceConfig(config, {...reader, fileIdOf: () => undefined})).toEqual(["the image that its spectral range was chosen on was not restored, so the range is the whole spectral axis"]);
        missing.applyWorkspaceView(config);
        expect(missing.range).toEqual({min: 0, max: 20});
    });

    test("says when the region of the preview was not restored", () => {
        const {store} = createStore();

        expect(store.applyWorkspaceConfig({width: 3, reverse: false, keep: false, xyRebin: 1, zRebin: 1, previewRegionId: 9}, reader)).toEqual(["the region that its preview showed was not restored, so the preview shows the whole image"]);
    });
});

describe("PvGeneratorWidgetStore with a PV preview in a workspace", () => {
    const createSession = (limit: number) => {
        const region = {
            regionId: 1,
            regionType: CARTA.RegionType.LINE,
            size: {x: 3, y: 4},
            controlPoints: [
                {x: 1, y: 1},
                {x: 4, y: 5}
            ],
            rotation: 0,
            isTemporary: false,
            nameString: "line"
        };
        const frame = withPlanes(
            {
                channelValueBounds: {min: 0, max: 9},
                spectralCoordinate: "Frequency (GHz)",
                spectralSystem: "LSRK",
                findChannelIndexByValue: rs.fn((value: number) => value),
                frameInfo: {fileId: 3, fileInfoExtended: {width: 1000, height: 1000, depth: 10, description: {bytesPerPixel: 4}}},
                getRegion: rs.fn((regionId: number) => (regionId === 1 ? region : undefined)),
                regionSet: {focusedRegion: undefined, regions: [region]},
                resetPvRequestState: rs.fn(),
                setIsRequestingPV: rs.fn(),
                stokesNumbers: [0],
                masks: [] as ImageMask[]
            },
            {description: {axes: [{length: 9}, {length: 9}, {length: 5}], selectedAxes: {x: 0, y: 1}}}
        );
        const panel = {type: "pv-preview", parentId: "pv-generator-0", defaultX: 10, defaultY: 20, defaultWidth: 300, defaultHeight: 200, setDefaultPosition: rs.fn(), setDefaultSize: rs.fn()};
        const previewFrame = {renderConfig: {toConfig: rs.fn(() => ({colorMap: "viridis"})), applyConfig: rs.fn()}};
        const widgetsStore = {pvGeneratorWidgets: new Map(), floatingWidgets: [panel], spectralProfilerList: [], closePvPreviewViewer: rs.fn()};
        const appStore = {
            activeFrame: frame,
            frames: [frame],
            getFrame: rs.fn(() => frame),
            widgetsStore,
            removePreviewFrame: rs.fn(),
            requestPreviewPV: rs.fn(async (_message: unknown, _frame: unknown, id: string) => {
                widgetsStore.pvGeneratorWidgets.get(id)?.setPreviewFrame(previewFrame as never);
                return true;
            }),
            updatePreviewPV: rs.fn((_message: CARTA.PvPreviewRequest.$Properties, _generator: unknown) => Promise.resolve())
        };
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue(appStore as unknown as AppStore);
        rs.spyOn(PreferenceStore, "Instance", "get").mockReturnValue({pvPreviewCubeSizeLimit: limit, isPVAxesOrderReverse: false} as unknown as PreferenceStore);
        const store = new PvGeneratorWidgetStore();
        store.setRegionId(ACTIVE_FILE_ID, region.regionId);
        widgetsStore.pvGeneratorWidgets.set("pv-generator-0", store);
        return {store, appStore, panel, previewFrame};
    };

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("saves whether the preview is the active image, and how many other floating widgets are below its viewer", () => {
        const {store, appStore, panel, previewFrame} = createSession(1);
        store.setPreviewFrame(previewFrame as never);
        const zIndexManager = new FloatingObjzIndexManager();
        // A settings panel is not counted. A catalog plot is stacked by its component ID.
        Object.assign(panel, {id: "viewer"});
        appStore.widgetsStore.floatingWidgets = [
            {id: "pv-generator-0"},
            {id: "settings", type: "floating-settings", parentId: "pv-generator-0", parentType: "pv-generator"},
            panel,
            {id: "catalog-plot-0", componentId: "catalog-plot-component-0"}
        ] as never;
        ["pv-generator-0", "settings", "viewer", "catalog-plot-component-0"].forEach(id => zIndexManager.assignIndex(id));
        // The store keeps the preview as an observable, so the active frame is the one that it keeps.
        Object.assign(appStore, {zIndexManager, activeFrame: store.previewFrame});

        expect(store.toWorkspaceConfig({imageIdOf: () => 1}).preview).toEqual({renderConfig: {colorMap: "viridis"}, cubeSize: 0.04, isActive: true, panel: {x: 10, y: 20, width: 300, height: 200, widgetsBelow: 1}});
    });

    test("saves the preview with how it is drawn and where its panel is, and makes it again on restore", async () => {
        const {store, appStore, panel, previewFrame} = createSession(1);
        store.setPreviewFrame(previewFrame as never);

        const config = store.toWorkspaceConfig({imageIdOf: () => 1});
        // The whole cube of 1000 by 1000 by 10 pixels of 4 bytes is 0.04 GB.
        expect(config.preview).toEqual({renderConfig: {colorMap: "viridis"}, cubeSize: 0.04, panel: {x: 10, y: 20, width: 300, height: 200}});

        store.setPreviewFrame(null);
        expect(await store.restoreWorkspaceResult(config)).toEqual([]);

        expect(appStore.requestPreviewPV).toHaveBeenCalledTimes(1);
        expect(previewFrame.renderConfig.applyConfig).toHaveBeenCalledWith({colorMap: "viridis"});
        expect(panel.setDefaultPosition).toHaveBeenCalledWith(10, 20);
        expect(panel.setDefaultSize).toHaveBeenCalledWith(300, 200);
    });

    test("saves the zoom and the center of a shown preview, and puts them back scaled by the size of its viewer", async () => {
        const {store, appStore} = createSession(1);
        Object.assign(appStore, {devicePixelRatio: 1});
        const previewFrame = {
            renderConfig: {toConfig: rs.fn(() => ({})), applyConfig: rs.fn()},
            frameInfo: {fileInfoExtended: {width: 50, height: 20}},
            center: {x: 40, y: 7},
            zoomLevel: 2,
            isAxisZoomable: true,
            isStretchedToView: true,
            effectiveZoomLevel: {x: 2, y: 3},
            zoomAxis: "y",
            renderWidth: 400,
            renderHeight: 200,
            // The store keeps the preview as an observable copy, so the zoom is set on the copy.
            setAxisZoom: rs.fn(function (this: {effectiveZoomLevel: {x: number; y: number}}, x: number, y: number) {
                this.effectiveZoomLevel = {x, y};
            }),
            setZoomAxis: rs.fn(),
            setCenter: rs.fn()
        };
        store.setPreviewFrame(previewFrame as never);

        const config = store.toWorkspaceConfig({imageIdOf: () => 1});
        expect(config.preview?.view).toEqual({center: {x: 40, y: 7}, zoomLevel: 2, axisZoomLevel: {x: 2, y: 3}, zoomAxis: "y", viewSize: {width: 400, height: 200, devicePixelRatio: 1}});

        // The viewer is twice as tall now. A preview is stretched to its viewer, so only the heights count.
        Object.assign(previewFrame, {renderWidth: 300, renderHeight: 400, effectiveZoomLevel: {x: 1, y: 1}});
        appStore.requestPreviewPV.mockImplementation(async (_message: unknown, _frame: unknown, id: string) => {
            appStore.widgetsStore.pvGeneratorWidgets.get(id)?.setPreviewFrame(previewFrame as never);
            return true;
        });
        store.setPreviewFrame(null);
        expect(await store.restoreWorkspaceResult(config)).toEqual([]);

        expect(previewFrame.setAxisZoom).toHaveBeenLastCalledWith(4, 6);
        expect(previewFrame.setZoomAxis).toHaveBeenCalledWith("y");
        expect(previewFrame.setCenter).toHaveBeenCalledWith(40, 7);
    });

    describe("the saved view of a restored preview", () => {
        // A preview of 50 by 20 pixels, shown in a viewer of 400 by 200 pixels at a zoom of 2 by 3.
        const restoreView = async (isDockedBehindTab = false) => {
            const session = createSession(1);
            Object.assign(session.appStore, {devicePixelRatio: 1});
            const previewFrame = {
                renderConfig: {toConfig: rs.fn(() => ({})), applyConfig: rs.fn()},
                frameInfo: {fileInfoExtended: {width: 50, height: 20}},
                center: {x: 40, y: 7},
                zoomLevel: 2,
                isAxisZoomable: true,
                isStretchedToView: true,
                effectiveZoomLevel: {x: 2, y: 3},
                zoomAxis: "y",
                renderWidth: 400,
                renderHeight: 200,
                setAxisZoom: rs.fn(function (this: {effectiveZoomLevel: {x: number; y: number}}, x: number, y: number) {
                    this.effectiveZoomLevel = {x, y};
                }),
                setZoomAxis: rs.fn(),
                setCenter: rs.fn(),
                fitZoom: rs.fn()
            };
            const {store, appStore} = session;
            store.setPreviewFrame(previewFrame as never);
            const config = store.toWorkspaceConfig({imageIdOf: () => 1});
            if (isDockedBehindTab) {
                Object.assign(previewFrame, {renderWidth: 1, renderHeight: 1});
            }
            appStore.requestPreviewPV.mockImplementation(async (_message: unknown, _frame: unknown, id: string) => {
                appStore.widgetsStore.pvGeneratorWidgets.get(id)?.setPreviewFrame(previewFrame as never);
                return true;
            });
            store.setPreviewFrame(null);
            expect(await store.restoreWorkspaceResult(config)).toEqual([]);
            // The store keeps the preview as an observable copy. A resize changes the copy.
            const shown = store.previewFrame as unknown as typeof previewFrame;
            const resize = (width: number, height: number) => {
                Object.assign(shown, {renderWidth: width, renderHeight: height});
                store.onResizePreviewWidget(width, height);
            };
            previewFrame.setAxisZoom.mockClear();
            return {store, shown, previewFrame, resize};
        };

        beforeEach(() => {
            rs.useFakeTimers();
        });

        afterEach(() => {
            rs.useRealTimers();
        });

        test("puts the saved view back on each resize, instead of the fitted zoom, until the viewer keeps one size", async () => {
            const {previewFrame, resize} = await restoreView();

            // The viewer is twice as tall. A preview is stretched to its viewer, so only the heights count.
            resize(300, 400);
            expect(previewFrame.setAxisZoom).toHaveBeenLastCalledWith(4, 6);
            expect(previewFrame.fitZoom).not.toHaveBeenCalled();

            rs.advanceTimersByTime(1000);
            resize(300, 300);
            expect(previewFrame.fitZoom).toHaveBeenCalledTimes(1);
        });

        test("drops the saved view when a preview of another size replaces it, such as one from a moved cut", async () => {
            const {shown, previewFrame, resize} = await restoreView();

            shown.frameInfo.fileInfoExtended.width = 60;
            resize(300, 400);

            expect(previewFrame.setAxisZoom).not.toHaveBeenCalled();
            expect(previewFrame.fitZoom).toHaveBeenCalledTimes(1);
        });

        test("saves a docked preview before its tab is shown and applies the view when it opens", async () => {
            const {store, previewFrame, resize} = await restoreView(true);
            rs.advanceTimersByTime(5000);

            expect(store.toWorkspaceConfig({imageIdOf: () => 1}).preview?.view).toEqual({
                center: {x: 40, y: 7},
                zoomLevel: 2,
                axisZoomLevel: {x: 2, y: 3},
                zoomAxis: "y",
                viewSize: {width: 400, height: 200, devicePixelRatio: 1}
            });
            resize(300, 400);
            expect(previewFrame.setAxisZoom).toHaveBeenLastCalledWith(4, 6);
        });

        test("releases the pending frame when a hidden preview is closed before its first resize", async () => {
            const {store} = await restoreView(true);
            rs.advanceTimersByTime(5000);
            store.removePreviewFrame(0);

            expect(store.previewFrame).toBeNull();
            expect(store["pendingPreviewView"]).toBeUndefined();
        });

        test("keeps the saved view waiting while the tab is in the background", async () => {
            const hidden = rs.spyOn(document, "hidden", "get").mockReturnValue(true);
            const {previewFrame, resize} = await restoreView();

            rs.advanceTimersByTime(5000);
            hidden.mockReturnValue(false);
            document.dispatchEvent(new Event("visibilitychange"));
            // The tab reports the size of the viewer once it is shown.
            resize(300, 400);
            expect(previewFrame.setAxisZoom).toHaveBeenLastCalledWith(4, 6);

            rs.advanceTimersByTime(1000);
            resize(300, 300);
            expect(previewFrame.fitZoom).toHaveBeenCalledTimes(1);
            hidden.mockRestore();
        });
    });

    test("does not save the zoom of a preview whose viewer is not shown", () => {
        const {store} = createSession(1);
        store.setPreviewFrame({renderConfig: {toConfig: rs.fn(() => ({}))}, renderWidth: 1, renderHeight: 1} as never);

        expect(store.toWorkspaceConfig({imageIdOf: () => 1}).preview?.view).toBeUndefined();
    });

    test("saves the request that made the preview, and makes the preview again with it, though the widget shows other settings", async () => {
        const {store, appStore} = createSession(1);
        await store.requestPV(true, "pv-generator-0");
        const made = (appStore.requestPreviewPV.mock.calls[0] as unknown[])[0];
        const sent = {
            cube: {fileId: 3, channels: {min: 0, max: 9}, stokes: {index: 0}},
            line: {
                regionType: CARTA.RegionType.LINE,
                controlPoints: [
                    {x: 1, y: 1},
                    {x: 4, y: 5}
                ],
                referenceFileId: 3
            },
            width: 3,
            rebinXy: 1,
            rebinZ: 1,
            isDraft: false
        };
        expect(made).toMatchObject(sent);
        // The user changes the settings without making the preview again.
        store.setWidth(5);
        store.setXYRebin(2);

        const config = JSON.parse(JSON.stringify(store.toWorkspaceConfig({imageIdOf: (fileId: number) => (fileId === 3 ? 1 : undefined)})));
        expect(config.preview.request).toEqual({imageId: 1, regionId: 1, width: 3, channels: [0, 9], reverse: false, previewRegionId: -1, xyRebin: 1, zRebin: 1, plane: {channel: 0, stokes: 0}});
        // The size of the shown preview, though the rebinning of the widget now reads less.
        expect([config.preview.cubeSize, store.estimatedCubeSize]).toEqual([0.04, 0.01]);

        appStore.requestPreviewPV.mockClear();
        const restored = new PvGeneratorWidgetStore();
        appStore.widgetsStore.pvGeneratorWidgets.set("pv-generator-0", restored);
        const reader = {fileIdOf: (imageId: number) => (imageId === 1 ? 3 : undefined), regionIdOf: (_imageId: number | undefined, regionId: number) => regionId, wasActiveImageRestored: () => true};
        restored.applyWorkspaceConfig(config, reader as never);
        expect(await restored.restoreWorkspaceResult(config)).toEqual([]);
        expect((appStore.requestPreviewPV.mock.calls[0] as unknown[])[0]).toMatchObject(sent);

        // The cube was not restored.
        appStore.requestPreviewPV.mockClear();
        restored.applyWorkspaceConfig(config, {...reader, fileIdOf: () => undefined} as never);
        expect(await restored.restoreWorkspaceResult(config)).toEqual(["the image or the line region that the PV preview was made from was not restored, so the preview was not made again"]);
        expect(appStore.requestPreviewPV).not.toHaveBeenCalled();
    });

    test("makes the preview again with the masks and the places on the slider axes that it was made with", async () => {
        const {store, appStore} = createSession(1);
        const frame = appStore.activeFrame;
        const ids = {imageIdOf: () => 1};
        const pixels = {masks: [{stokes: 0, min: 2, max: undefined, isInsideHidden: false}], axisPositions: new Map([[2, 3]])};
        frame.masks = pixels.masks;
        frame.pixelChanges.choose(pixels);
        frame.pixelChanges.confirm(pixels);
        await store.requestPV(true, "pv-generator-0");
        // The cube is saved with the same, so the request does not repeat them.
        expect(store.toWorkspaceConfig(ids).preview?.request).not.toHaveProperty("masks");

        frame.masks = [];
        const others = {masks: [], axisPositions: new Map([[2, 0]])};
        frame.pixelChanges.choose(others);
        frame.pixelChanges.confirm(others);
        const config = JSON.parse(JSON.stringify(store.toWorkspaceConfig(ids)));
        expect(config.preview.request).toMatchObject({masks: [{stokes: 0, min: 2, hides: "outside"}], axisPositions: [{axis: 2, index: 3}]});
        const validate = new Ajv({strictTypes: false}).compile({$ref: "#/definitions/plot-widget-config", definitions: closedSchema(require("carta-schemas/workspace_schema_100.json")).definitions});
        expect([validate({type: "pv-generator", ...config}), validate.errors]).toEqual([true, null]);

        appStore.requestPreviewPV.mockClear();
        store.applyWorkspaceConfig(config, {fileIdOf: () => 3, regionIdOf: (_: unknown, id: number) => id, wasActiveImageRestored: () => true} as never);
        expect(await store.restoreWorkspaceResult(config)).toEqual([]);
        expect((appStore.requestPreviewPV.mock.calls[0] as unknown[])[5]).toEqual(pixels);
        // The backend makes its small cube anew after a reconnect.
        await store.remakePreview();
        expect(appStore.updatePreviewPV.mock.lastCall?.slice(2)).toEqual([{frame, pixels: expect.objectContaining(pixels)}]);
    });

    test("makes a preview along a polyline again", async () => {
        const {store, appStore} = createSession(1);
        appStore.activeFrame.regionSet.regions[0].regionType = CARTA.RegionType.POLYLINE;
        await store.requestPV(true, "pv-generator-0");
        const config = JSON.parse(JSON.stringify(store.toWorkspaceConfig({imageIdOf: () => 1})));
        store.applyWorkspaceConfig(config, {fileIdOf: () => 3, regionIdOf: (_: unknown, id: number) => id, wasActiveImageRestored: () => true} as never);
        expect(await store.restoreWorkspaceResult(config)).toEqual([]);
        expect(appStore.requestPreviewPV).toHaveBeenCalledTimes(2);
    });

    test("saves the plane that the cube showed when the preview was asked for, and keeps the saved plane after a restore", async () => {
        const {store, appStore} = createSession(1);
        const cube = appStore.activeFrame as unknown as {chosen: {channel: number; stokes: number}};
        withPlanes(cube, {channel: 4, stokes: 1});
        await store.requestPV(true, "pv-generator-0");
        // The cube shows another plane by the time the workspace is saved.
        withPlanes(cube);
        const ids = {imageIdOf: (fileId: number) => (fileId === 3 ? 1 : undefined)};

        const config = JSON.parse(JSON.stringify(store.toWorkspaceConfig(ids)));
        expect(config.preview.request.plane).toEqual({channel: 4, stokes: 1});
        const validate = new Ajv({strictTypes: false}).compile({$ref: "#/definitions/plot-widget-config", definitions: closedSchema(require("carta-schemas/workspace_schema_100.json")).definitions});
        expect(validate({type: "pv-generator", ...config})).toBe(true);
        // The schema itself, as the frontend checks a workspace before it sends it, with no field
        // counted as pending. A schema that rejects the plane would make the whole save fail.
        const validateWorkspace = new Ajv({strictTypes: false, allErrors: true}).compile(require("carta-schemas/workspace_schema_100.json"));
        const workspace = {workspaceVersion: WORKSPACE_VERSION, frontendVersion: "6.1.0", files: [{id: 1, source: {type: "file", filename: "cube.fits"}}], plotWidgets: {"pv-generator-0": {type: "pv-generator", ...config}}};
        expect(validateWorkspace(workspace), JSON.stringify(validateWorkspace.errors)).toBe(true);

        const restored = new PvGeneratorWidgetStore();
        appStore.widgetsStore.pvGeneratorWidgets.set("pv-generator-0", restored);
        const reader = {fileIdOf: (imageId: number) => (imageId === 1 ? 3 : undefined), regionIdOf: (_imageId: number | undefined, regionId: number) => regionId, wasActiveImageRestored: () => true};
        restored.applyWorkspaceConfig(config, reader as never);
        await restored.restoreWorkspaceResult(config);
        restored.setPreviewFrame({renderConfig: {toConfig: rs.fn(() => ({}))}, renderWidth: 1, renderHeight: 1} as never);
        expect(JSON.parse(JSON.stringify(restored.toWorkspaceConfig(ids))).preview.request.plane).toEqual({channel: 4, stokes: 1});

        // A saved request without a plane, or with a plane that is not valid, is made again without one.
        for (const plane of [undefined, {channel: -1, stokes: 0}]) {
            const other = new PvGeneratorWidgetStore();
            appStore.widgetsStore.pvGeneratorWidgets.set("pv-generator-0", other);
            const saved = {...config, preview: {...config.preview, request: {...config.preview.request, plane}}};
            other.applyWorkspaceConfig(saved, reader as never);
            await other.restoreWorkspaceResult(saved);
            other.setPreviewFrame({renderConfig: {toConfig: rs.fn(() => ({}))}, renderWidth: 1, renderHeight: 1} as never);
            expect(JSON.parse(JSON.stringify(other.toWorkspaceConfig(ids))).preview.request).not.toHaveProperty("plane");
        }
    });

    describe("whose line moves", () => {
        const movedLine = {
            regionId: 1,
            regionType: CARTA.RegionType.LINE,
            rotation: 0,
            controlPoints: [
                {x: 2, y: 2},
                {x: 9, y: 9}
            ]
        } as unknown as RegionStore;

        test("is asked for again with the new line and the same cube, with less quality while the user moves it", async () => {
            const {store, appStore} = createSession(1);
            Object.assign(PreferenceStore.Instance, {imageCompressionQuality: 12, animationCompressionQuality: 8});
            appStore.widgetsStore.pvGeneratorWidgets.set("pv-generator-4", store);
            await store.requestPV(true, "pv-generator-4");
            store.setPvCutRegionId(1);
            const first = (appStore.requestPreviewPV.mock.calls[0] as unknown[])[0] as CARTA.PvPreviewRequest.$Properties;
            // The settings of the widget do not change the shown preview.
            store.setWidth(7);

            store.updatePreview(movedLine, true);
            store.updatePreview(movedLine, false);

            const line = {regionType: CARTA.RegionType.LINE, controlPoints: movedLine.controlPoints, rotationDegrees: 0, referenceFileId: 3};
            expect(first).toMatchObject({previewId: 4, compressionQuality: 12});
            expect(appStore.updatePreviewPV.mock.calls.map(([message]) => message)).toEqual([
                {...first, line, isDraft: true, compressionQuality: 8},
                {...first, line, isDraft: false, compressionQuality: 12}
            ]);
        });

        test("is made again after a reconnect along the line as it is now, and names the images that it needs", async () => {
            const {store, appStore} = createSession(1);
            await store.requestPV(true, "pv-generator-0");
            store.setPvCutRegionId(1);
            expect(store.previewFileIds).toEqual([3, 3]);

            rs.spyOn(appStore, "getFrame").mockReturnValue({getRegion: () => movedLine} as never);
            await store.remakePreview();
            expect(appStore.updatePreviewPV.mock.calls.map(([message]) => message.line?.controlPoints)).toEqual([movedLine.controlPoints]);

            // The line was deleted: the preview keeps the one that it was made with.
            rs.spyOn(appStore, "getFrame").mockReturnValue({getRegion: () => undefined} as never);
            await store.remakePreview();
            const first = (appStore.requestPreviewPV.mock.calls[0] as unknown[])[0];
            expect(appStore.updatePreviewPV.mock.lastCall?.[0]).toBe(first);
            store.removePreviewFrame(0);
            expect(store.previewFileIds).toEqual([]);
        });

        test("stays when another line moves, or when it is closed", async () => {
            const {store, appStore} = createSession(1);
            await store.requestPV(true, "pv-generator-0");
            store.setPvCutRegionId(2);
            store.updatePreview(movedLine, false);
            store.removePreviewFrame(0);
            store.setPvCutRegionId(1);
            store.updatePreview(movedLine, false);
            expect(appStore.updatePreviewPV).not.toHaveBeenCalled();
        });
    });

    test("keeps the request of the shown preview when another one fails", async () => {
        const {store, appStore} = createSession(1);
        await store.requestPV(true, "pv-generator-0");
        store.setWidth(7);
        appStore.requestPreviewPV.mockResolvedValue(false);
        await store.requestPV(true, "pv-generator-0");
        expect(store.toWorkspaceConfig({imageIdOf: () => 1}).preview?.request?.width).toBe(3);
    });

    test("does not make again a preview larger than the cube size limit of the preferences, says how to make it, and closes a docked viewer of the preview", async () => {
        // The whole cube of 1000 by 1000 by 10 pixels of 4 bytes is 0.04 GB.
        const {store, appStore} = createSession(0.01);

        const problems = await store.restoreWorkspaceResult({width: 3, reverse: false, keep: false, xyRebin: 1, zRebin: 1, previewRegionId: -1, preview: {}});

        expect(appStore.requestPreviewPV).not.toHaveBeenCalled();
        expect(problems).toEqual(["the PV preview needs about 0.04 GB, more than the PV preview cube size limit of 0.01 GB, so it was not made again. Raise the limit in Preferences > Performance to make it"]);
        expect(appStore.widgetsStore.closePvPreviewViewer).toHaveBeenCalledWith("pv-generator-0");
    });
});
