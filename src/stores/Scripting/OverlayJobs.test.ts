import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {observable, runInAction} from "mobx";

import {ConnectionStatus, ContourDashMode, VectorOverlaySource} from "enums";
import {AppStore, type ContourSettings, type FrameInfo, FrameStore, ScriptingStore, type VectorOverlaySettings} from "stores";

import ErrorCode = CARTA.ErrorCode;

const FRAME_INFO: FrameInfo = {
    fileId: 7,
    directory: "",
    hdu: "",
    fileInfo: {name: "cube.fits"},
    fileInfoExtended: {dimensions: 3, width: 10, height: 10, depth: 3, stokes: 1, description: {axes: []}} as any,
    fileFeatureFlags: 0,
    renderMode: 0,
    beamTable: [],
    lelExpr: false,
    generated: false,
    preview: false
};

/** Returns the error that a call throws. */
function errorOf(call: () => unknown): unknown {
    try {
        call();
    } catch (err) {
        return err;
    }
    return undefined;
}

describe("overlay jobs", () => {
    const {backendService} = AppStore.Instance;

    beforeEach(() => {
        rs.spyOn(console, "log").mockImplementation(() => {});
        rs.spyOn(backendService, "setContourParameters").mockReturnValue(true);
        rs.spyOn(backendService, "setVectorOverlayParameters").mockReturnValue(true);
    });

    afterEach(() => rs.restoreAllMocks());

    function createSession() {
        const frame = new FrameStore(FRAME_INFO);
        runInAction(() => {
            frame.requested = {channel: 0, stokes: 0};
        });
        const state = observable({isOpen: true, isAnimationActive: false});
        const appStore = {
            get frames() {
                return state.isOpen ? [frame] : [];
            },
            isLoadingWorkspace: false,
            isImageAvailable: () => true,
            backendService: {connectionStatus: ConnectionStatus.ACTIVE},
            animatorStore: state,
            planeRequests: {sendNow: rs.fn((frames: FrameStore[]) => runInAction(() => frames.forEach(image => image.request({channel: image.chosen.channel, stokes: 0}))))}
        };
        const partOf = (more: CARTA.PartOfResult.$Properties = {}): CARTA.PartOfResult.$Properties => ({plane: {fileId: 7, channel: frame.requested.channel, stokes: {index: 0}}, part: 0, isLast: true, outcome: {}, ...more});
        return {
            store: new ScriptingStore(appStore as unknown as AppStore),
            appStore,
            frame,
            state,
            sendContours: (level: number, more?: CARTA.PartOfResult.$Properties, progress = 1) => frame.updateFromContourData({fileId: 7, contourSets: [{level, part: partOf(more)}], progress}),
            sendVectors: (more?: CARTA.PartOfResult.$Properties, progress = 1) => frame.updateFromVectorOverlayData({fileId: 7, part: partOf(more), progress})
        };
    }

    test("contours end when all levels are there, with the progress and the vertices", async () => {
        const {store, frame, sendContours} = createSession();
        const job = await store.startContours(7, {levels: [1, 2, 1], smoothingMode: CARTA.SmoothingMode.NoSmoothing, smoothingFactor: 1, color: "#ff0000", thickness: 2});
        expect(job).toMatchObject({kind: "contours", status: "running", progress: 0, settings: {fileId: 7, channel: 0, levels: [1, 2], smoothingFactor: 1}});
        expect(backendService.setContourParameters).toHaveBeenCalledWith(expect.objectContaining({fileId: 7, levels: [1, 2]}));
        expect([frame.contourConfig.color, frame.contourConfig.isColormapEnabled, frame.contourConfig.thickness]).toEqual([{r: 255, g: 0, b: 0, a: 1}, false, 2]);

        sendContours(1);
        sendContours(2, {isLast: false}, 0.5);
        expect(store.getJob(job.id).progress).toBeCloseTo(0.75);
        sendContours(2, {part: 1});
        const result = store.getJob(job.id);
        expect(result).toMatchObject({status: "done", progress: 1, result: {fileId: 7, channel: 0}});
        expect((result.result as {levels: unknown}).levels).toEqual([
            {level: 1, vertices: 0, error: null},
            {level: 2, vertices: 0, error: null}
        ]);

        // The backend answers the same settings again.
        const again = await store.startContours(7);
        expect(again.status).toBe("running");
        sendContours(1);
        sendContours(2);
        expect(store.getJob(again.id).status).toBe("done");
        expect(await store.startContours(7, {smoothingFactor: 3, smoothingMode: CARTA.SmoothingMode.BlockAverage})).toMatchObject({status: "running", progress: 0});
    });

    test("contours name a level that failed, and fail when every level does", async () => {
        const {store, sendContours} = createSession();
        const failure = {outcome: {code: ErrorCode.ERROR_UNSUPPORTED, message: "Too many points."}};
        const {id} = await store.startContours(7, {levels: [1, 2]});
        sendContours(1, failure);
        sendContours(2);
        expect(store.getJob(id)).toMatchObject({status: "done", notes: ["Level 1: Too many points"], result: {levels: [{error: "Too many points"}, {error: null}]}});

        const failed = await store.startContours(7, {levels: [5]});
        sendContours(5, failure);
        expect(store.getJob(failed.id)).toMatchObject({status: "failed", error: "Too many points", code: "ERROR_UNSUPPORTED"});
    });

    test("vectors end when all parts are there, or fail with the message of the backend", async () => {
        const {store, frame, sendVectors} = createSession();
        const {id, settings} = await store.startVectorOverlay(7, {angularSource: VectorOverlaySource.None, pixelAveraging: 2, isThresholdEnabled: true, threshold: 0.5, isDebiasing: true, qError: 1, uError: 2});
        expect(settings).toMatchObject({angularSource: VectorOverlaySource.None, pixelAveraging: 2, threshold: 0.5, debiasing: {qError: 1, uError: 2}});
        sendVectors({isLast: false}, 0.3);
        expect(store.getJob(id)).toMatchObject({status: "running", progress: 0.3});
        sendVectors({part: 1});
        expect(store.getJob(id)).toMatchObject({status: "done", result: {fileId: 7, channel: 0}});

        const failed = await store.startVectorOverlay(7, {isThresholdEnabled: false});
        expect(frame.vectorOverlayConfig.isThresholdEnabled).toBe(false);
        sendVectors({outcome: {code: ErrorCode.ERROR_OUT_OF_MEMORY, message: "No memory"}});
        expect(store.getJob(failed.id)).toMatchObject({status: "failed", code: "ERROR_OUT_OF_MEMORY"});
    });

    test("take the whole look of the lines with the other settings", async () => {
        const {store, frame} = createSession();
        await store.startContours(7, {levels: [1], color: "blue", colormap: "magma", colormapBias: 0.5, colormapContrast: 1.5, dashMode: ContourDashMode.Dashed});
        expect(frame.contourConfig).toMatchObject({isColormapEnabled: true, colormap: "magma", colormapBias: 0.5, colormapContrast: 1.5, dashMode: ContourDashMode.Dashed});
        await store.startVectorOverlay(7, {angularSource: VectorOverlaySource.None, intensityMin: 1, intensityMax: 3, lengthMax: 9, rotationOffset: 45, colormap: "magma"});
        const {vectorOverlayConfig} = frame;
        expect(vectorOverlayConfig).toMatchObject({intensityMin: 1, intensityMax: 3, lengthMin: 0, lengthMax: 9, rotationOffset: 45, colormap: "magma", isColormapEnabled: true});
        await store.startVectorOverlay(7, {intensityMin: null});
        expect([vectorOverlayConfig.intensityMin, vectorOverlayConfig.intensityMax]).toEqual([undefined, 3]);
    });

    test("fail when the image closes, or when another channel or other settings replace the drawing", async () => {
        const {store, frame, state} = createSession();
        const codeAfter = async (change: () => void, smoothingFactor: number) => {
            const {id} = await store.startContours(7, {levels: [1], smoothingFactor});
            runInAction(change);
            return store.getJob(id).reason;
        };
        expect(await codeAfter(() => (frame.chosen = {...frame.chosen, channel: 1}), 2)).toBe("channel_changed");
        expect(await codeAfter(() => frame.contourConfig.setContourConfiguration([4], CARTA.SmoothingMode.NoSmoothing, 1), 3)).toBe("overlay_changed");
        expect(await codeAfter(() => frame.clearContours(), 4)).toBe("overlay_changed");
        expect(await codeAfter(() => (state.isOpen = false), 5)).toBe("image_closed");
    });

    test("a cancel removes the drawing, and an image that is not shown gets its channel first", async () => {
        const {store, appStore, frame} = createSession();
        runInAction(() => (frame.chosen = {...frame.chosen, channel: 2}));
        const {id} = await store.startContours(7, {levels: [1]});
        expect(appStore.planeRequests.sendNow).toHaveBeenCalledWith([frame]);
        store.cancelJob(id);
        expect(store.getJob(id).status).toBe("cancelled");
        expect(frame.contourConfig.isEnabled).toBe(false);
        // An ended job removes nothing.
        const next = await store.startContours(7, {levels: [2]});
        store.cancelJob(id);
        expect(store.getJob(next.id).status).toBe("running");
    });

    test("refuse settings that are not valid, and change nothing then", () => {
        const {store, frame, state} = createSession();
        const reasons = (
            [{levels: []}, {levels: [NaN]}, {levels: [1], smoothingFactor: 0}, {levels: [1], smoothingMode: 9}, {levels: [1], color: "no color"}, {levels: [1], thickness: 0}, {levels: [1], dashMode: "no mode"}] as ContourSettings[]
        ).map(settings => errorOf(() => store.startContours(7, settings)));
        const vectorReasons = (
            [
                {pixelAveraging: 0},
                {angularSource: VectorOverlaySource.Computed},
                {angularSource: VectorOverlaySource.None, intensitySource: VectorOverlaySource.None},
                {threshold: NaN},
                {fractionalIntensity: 1},
                {qError: NaN},
                {isDebiasing: 1},
                {lengthMin: 30},
                {intensityMin: "a"},
                {colormap: "no colormap"},
                {thresholdOption: CARTA.PolarizationType.Q}
            ] as unknown as VectorOverlaySettings[]
        ).map(settings => errorOf(() => store.startVectorOverlay(7, settings)));
        [...reasons, ...vectorReasons].forEach(error => expect(error).toMatchObject({reason: "invalid_settings"}));
        expect([frame.contourConfig.isEnabled, frame.vectorOverlayConfig.isEnabled]).toEqual([false, false]);
        runInAction(() => (state.isAnimationActive = true));
        expect(errorOf(() => store.startContours(7, {levels: [1]}))).toMatchObject({reason: "animation_running"});
    });
});
