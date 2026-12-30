import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {observable, runInAction} from "mobx";
import {Subject} from "rxjs";

import {ConnectionStatus, Polarizations, VectorOverlaySource} from "enums";
import {type AppStore, PreferenceStore, ScriptingStore, type VectorOverlayJobSettings} from "stores";
import {type FrameStore, VectorOverlayConfigStore} from "stores/Frame";

function createSession({hasLinearStokes = true, polarizations = [Polarizations.I, Polarizations.Q, Polarizations.U]} = {}) {
    const vectorOverlayConfig = new VectorOverlayConfigStore(PreferenceStore.Instance, {hasLinearStokes} as FrameStore);
    vectorOverlayConfig.pixelAveraging = 4;
    const frame = observable(
        {
            frameInfo: {fileId: 1},
            requiredChannel: 2,
            requiredStokes: 0,
            hasLinearStokes,
            polarizations,
            hasVectorOverlayArrived: false,
            vectorOverlayConfig,
            vectorOverlayStore: {tiles: [{numVertices: 30}, {numVertices: 12}]},
            applyVectorOverlay: rs.fn(() => vectorOverlayConfig.setEnabled(true)),
            clearVectorOverlay: rs.fn(() => vectorOverlayConfig.setEnabled(false))
        },
        {vectorOverlayConfig: false, vectorOverlayStore: false, applyVectorOverlay: false, clearVectorOverlay: false}
    );
    const state = observable({frames: [frame] as unknown[], isLoadingWorkspace: false, connectionStatus: ConnectionStatus.ACTIVE}, {frames: observable.shallow});
    const vectorTileStream = new Subject<CARTA.VectorOverlayTileData>();
    const errorStream = new Subject<CARTA.ErrorData>();
    const animatorStore = {isAnimationActive: false};
    const appStore = {
        get frames() {
            return state.frames;
        },
        get isLoadingWorkspace() {
            return state.isLoadingWorkspace;
        },
        animatorStore,
        sendChannelOfHiddenImage: rs.fn(),
        backendService: {
            vectorTileStream,
            errorStream,
            get connectionStatus() {
                return state.connectionStatus;
            }
        }
    };
    const receive = (progress: number, overrides: CARTA.VectorOverlayTileData.$Properties = {}) =>
        vectorTileStream.next({fileId: 1, channel: 2, stokesAngle: 1, stokesIntensity: 1, angleTiles: [{mip: 4}], intensityTiles: [{mip: 4}], progress, ...overrides} as CARTA.VectorOverlayTileData);
    return {store: new ScriptingStore(appStore as unknown as AppStore), appStore, animatorStore, state, frame, config: vectorOverlayConfig, receive, errorStream};
}

describe("vector overlay jobs", () => {
    test("set the overlay, report the progress, and end when all vectors have arrived", async () => {
        const {store, appStore, frame, config, receive} = createSession();
        const {id, ...started} = await store.startVectorOverlay(1, {
            fractional: true,
            threshold: {value: 0.1, of: "I"},
            debiasing: {qError: 1, uError: 2},
            color: "red",
            thickness: 2,
            length: {min: 5, max: 10},
            rotationOffset: 90
        });
        expect(started).toMatchObject({
            kind: "vectorOverlay",
            status: "running",
            progress: 0,
            settings: {fileId: 1, channel: 2, angle: "computed", intensity: "computed", pixelAveraging: 4, fractional: true, threshold: {value: 0.1, of: "I"}, debiasing: {qError: 1, uError: 2}}
        });
        expect(config).toMatchObject({
            isFractionalIntensity: true,
            isThresholdEnabled: true,
            threshold: 0.1,
            thresholdOption: CARTA.PolarizationType.I,
            isDebiasing: true,
            qError: 1,
            uError: 2,
            color: {r: 255, g: 0, b: 0},
            isColormapEnabled: false,
            thickness: 2,
            lengthMin: 5,
            lengthMax: 10,
            rotationOffset: 90
        });
        expect(frame.applyVectorOverlay).toHaveBeenCalledTimes(1);
        expect(appStore.sendChannelOfHiddenImage).toHaveBeenCalledWith(frame);

        receive(0.5);
        expect(store.getJob(id)).toMatchObject({status: "running", progress: 0.5, result: null});
        receive(1);
        expect(store.getJob(id)).toMatchObject({status: "done", progress: 1, result: {fileId: 1, channel: 2, vectors: 42}});
    });

    test("keep the settings that are left out, and turn a threshold and the debiasing off with null", async () => {
        const {store, config} = createSession();
        config.setVectorOverlayConfiguration(VectorOverlaySource.Computed, VectorOverlaySource.None, 8, false, true, 3, true, 1, 2, CARTA.PolarizationType.Plinear);
        expect((await store.startVectorOverlay(1, {})).settings).toMatchObject({angle: "computed", intensity: "none", pixelAveraging: 8, threshold: {value: 3, of: "Plinear"}, debiasing: {qError: 1, uError: 2}});
        expect((await store.startVectorOverlay(1, {threshold: null, debiasing: null})).settings).toMatchObject({threshold: null, debiasing: null});
        expect(config).toMatchObject({isThresholdEnabled: false, isDebiasing: false});
    });

    test("end at once when the backend already has the same settings", async () => {
        const {store, frame} = createSession();
        runInAction(() => (frame.hasVectorOverlayArrived = true));
        expect(await store.startVectorOverlay(1, {})).toMatchObject({status: "done", result: {vectors: 42}});
    });

    test("ignore vectors of another image, channel, source or averaging width", async () => {
        const {store, receive} = createSession();
        const {id} = await store.startVectorOverlay(1, {});
        receive(1, {fileId: 2});
        receive(1, {channel: 1});
        receive(1, {stokesAngle: 0});
        receive(1, {stokesIntensity: -1});
        receive(1, {angleTiles: [{mip: 8}]});
        expect(store.getJob(id)).toMatchObject({status: "running", progress: 0});
        // The tile of a source that is not used has no width.
        receive(1, {intensityTiles: [{mip: 0}]});
        expect(store.getJob(id).status).toBe("done");
    });

    test("remove the overlay when the job is cancelled", async () => {
        const {store, frame, receive} = createSession();
        const {id} = await store.startVectorOverlay(1, {});
        store.cancelJob(id);
        expect(frame.clearVectorOverlay).toHaveBeenCalledTimes(1);
        receive(1);
        expect(store.getJob(id)).toMatchObject({status: "cancelled", result: null});
    });

    test("fail when the overlay, the channel, the image or the connection changes", async () => {
        const {store, state, frame, config} = createSession();
        const start = async () => (await store.startVectorOverlay(1, {})).id;
        const changed = await start();
        runInAction(() => (config.pixelAveraging = 9));
        expect(store.getJob(changed)).toMatchObject({status: "failed", code: "vectors_changed"});
        const removed = await start();
        config.setEnabled(false);
        expect(store.getJob(removed)).toMatchObject({status: "failed", code: "vectors_changed"});
        const moved = await start();
        runInAction(() => (frame.requiredChannel = 3));
        expect(store.getJob(moved)).toMatchObject({status: "failed", code: "channel_changed"});
        const lost = await start();
        runInAction(() => (state.connectionStatus = ConnectionStatus.CLOSED));
        expect(store.getJob(lost)).toMatchObject({status: "failed", code: "connection_lost"});
        runInAction(() => (state.connectionStatus = ConnectionStatus.ACTIVE));
        const closed = await start();
        runInAction(() => (state.frames = []));
        expect(store.getJob(closed)).toMatchObject({status: "failed", code: "image_closed"});
    });

    test("fail with the error of the backend, but not with an error about something else", async () => {
        const {store, errorStream} = createSession();
        const {id} = await store.startVectorOverlay(1, {});
        errorStream.next({tags: ["cursor"], message: "other"} as CARTA.ErrorData);
        expect(store.getJob(id).status).toBe("running");
        errorStream.next({tags: ["vector field"], message: "Error processing vector field image"} as CARTA.ErrorData);
        expect(store.getJob(id)).toMatchObject({status: "failed", code: "request_failed", error: "Error processing vector field image"});
    });

    test("refuse computed vectors without Stokes Q and U, and vectors that need a Stokes I that is not there", () => {
        const withoutQU = createSession({hasLinearStokes: false, polarizations: [Polarizations.I]});
        expect(() => withoutQU.store.startVectorOverlay(1, {angle: "computed"})).toThrow(expect.objectContaining({code: "no_linear_stokes"}));
        expect(withoutQU.frame.applyVectorOverlay).not.toHaveBeenCalled();
        const withoutI = createSession({polarizations: [Polarizations.Q, Polarizations.U]});
        expect(() => withoutI.store.startVectorOverlay(1, {fractional: true})).toThrow(expect.objectContaining({code: "invalid_settings"}));
        expect(() => withoutI.store.startVectorOverlay(1, {threshold: {value: 1, of: "I"}})).toThrow(expect.objectContaining({code: "invalid_settings"}));
    });

    test.each<[string, Record<string, unknown>]>([
        ["an unknown source", {angle: "Q"}],
        ["no source at all", {angle: "none", intensity: "none"}],
        ["an averaging width below 1", {pixelAveraging: 0}],
        ["an averaging width that is not whole", {pixelAveraging: 1.5}],
        ["a threshold without a value", {threshold: {of: "I"}}],
        ["a threshold of another Stokes parameter", {threshold: {value: 1, of: "V"}}],
        ["a negative error", {debiasing: {qError: -1, uError: 0}}],
        ["an unknown color", {color: "no color"}],
        ["a thickness of 0", {thickness: 0}],
        ["a length with the limits swapped", {length: {min: 5, max: 1}}],
        ["a rotation that is not a number", {rotationOffset: NaN}]
    ])("refuse %s, and change nothing", (_name, settings) => {
        const {store, frame, config} = createSession();
        const before = config.toUnappliedConfig();
        expect(() => store.startVectorOverlay(1, settings as VectorOverlayJobSettings)).toThrow(expect.objectContaining({code: "invalid_settings"}));
        expect(config.toUnappliedConfig()).toEqual(before);
        expect(frame.applyVectorOverlay).not.toHaveBeenCalled();
    });

    test("refuse an image that is not open and a running animation", () => {
        const {store, animatorStore} = createSession();
        expect(() => store.startVectorOverlay(9, {})).toThrow(expect.objectContaining({code: "image_not_open"}));
        animatorStore.isAnimationActive = true;
        expect(() => store.startVectorOverlay(1, {})).toThrow(expect.objectContaining({code: "animation_running"}));
    });
});
