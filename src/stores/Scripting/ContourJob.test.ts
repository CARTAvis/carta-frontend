import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {observable, runInAction} from "mobx";
import {Subject} from "rxjs";

import {ConnectionStatus} from "enums";
import {type AppStore, PreferenceStore, ScriptingStore} from "stores";
import {ContourConfigStore} from "stores/Frame";

function createSession() {
    const contourConfig = new ContourConfigStore(PreferenceStore.Instance);
    const contourStores = new Map<number, {vertexCount: number}>();
    const arrivedContourLevels: number[] = [];
    const clearContours = rs.fn(() => contourConfig.setEnabled(false));
    const applyContours = rs.fn(() => contourConfig.setEnabled(true));
    const frame = observable(
        {frameInfo: {fileId: 1, fileInfoExtended: {width: 100, height: 50}}, requiredChannel: 2, requiredStokes: 0, contourConfig, contourStores, arrivedContourLevels, applyContours, clearContours},
        {contourConfig: false, contourStores: false, arrivedContourLevels: false, applyContours: false, clearContours: false}
    );
    const state = observable({frames: [frame] as unknown[], isLoadingWorkspace: false, connectionStatus: ConnectionStatus.ACTIVE}, {frames: observable.shallow});
    const contourStream = new Subject<CARTA.ContourImageData>();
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
            contourStream,
            get connectionStatus() {
                return state.connectionStatus;
            }
        }
    };
    const store = new ScriptingStore(appStore as unknown as AppStore);
    const receive = (level: number, progress: number, vertices = 10, overrides: Partial<CARTA.ContourImageData.$Properties> = {}) => {
        contourStores.set(level, {vertexCount: vertices});
        contourStream.next({fileId: 1, channel: 2, stokes: 0, progress, contourSets: [{level}], ...overrides} as CARTA.ContourImageData);
    };
    return {store, appStore, animatorStore, state, frame, contourConfig, contourStream, receive};
}

describe("contour jobs", () => {
    test("set the contours, report the progress, and end when all levels have arrived", async () => {
        const {store, appStore, frame, contourConfig, receive} = createSession();
        const settings = {levels: [1, 2], smoothingMode: CARTA.SmoothingMode.BlockAverage, smoothingFactor: 3, color: "red", thickness: 2};
        const {id, ...started} = await store.startContours(1, settings);
        expect(started).toEqual(expect.objectContaining({kind: "contours", status: "running", progress: 0, settings: {fileId: 1, channel: 2, levels: [1, 2], smoothingMode: CARTA.SmoothingMode.BlockAverage, smoothingFactor: 3}}));
        expect(contourConfig.levels.slice()).toEqual([1, 2]);
        expect(contourConfig.color).toEqual(expect.objectContaining({r: 255, g: 0, b: 0}));
        expect(contourConfig.isColormapEnabled).toBe(false);
        expect(contourConfig.thickness).toBe(2);
        expect(frame.applyContours).toHaveBeenCalledTimes(1);
        expect(appStore.sendChannelOfHiddenImage).toHaveBeenCalledWith(frame);

        receive(1, 0.5);
        expect(store.getJob(id).progress).toBe(0.25);
        receive(1, 1, 30);
        expect(store.getJob(id)).toEqual(expect.objectContaining({status: "running", progress: 0.5, result: null}));
        receive(2, 1, 0);
        expect(store.getJob(id)).toEqual(
            expect.objectContaining({
                status: "done",
                progress: 1,
                result: {
                    fileId: 1,
                    channel: 2,
                    levels: [
                        {level: 1, vertices: 30},
                        {level: 2, vertices: 0}
                    ]
                }
            })
        );
    });

    test("end at once when the backend has already sent the same contours", async () => {
        const {store, frame} = createSession();
        frame.arrivedContourLevels.push(1);
        frame.contourStores.set(1, {vertexCount: 12});
        const state = await store.startContours(1, {levels: [1]});
        expect(state).toEqual(expect.objectContaining({status: "done", result: {fileId: 1, channel: 2, levels: [{level: 1, vertices: 12}]}}));
    });

    test("ignore contours of another image, channel or level", async () => {
        const {store, receive} = createSession();
        const {id} = await store.startContours(1, {levels: [1]});
        receive(1, 1, 10, {fileId: 2});
        receive(1, 1, 10, {channel: 1});
        receive(1, 1, 10, {stokes: 1});
        receive(5, 1);
        expect(store.getJob(id)).toEqual(expect.objectContaining({status: "running", progress: 0}));
    });

    test("refuse settings that are not valid, and change nothing", () => {
        const {store, frame, contourConfig, animatorStore} = createSession();
        const levels = contourConfig.levels.slice();
        const refused: [Record<string, unknown>, string][] = [
            [{}, "levels"],
            [{levels: []}, "levels"],
            [{levels: [1, NaN]}, "levels"],
            [{levels: [1], smoothingFactor: 1.5}, "smoothing factor"],
            [{levels: [1], smoothingMode: 9}, "smoothing mode"],
            [{levels: [1], smoothingMode: CARTA.SmoothingMode.GaussianBlur, smoothingFactor: 26}, "too large"],
            [{levels: [1], color: "no color"}, "not a color"],
            [{levels: [1], thickness: 0}, "thickness"]
        ];
        for (const [settings, message] of refused) {
            expect(() => store.startContours(1, settings as never)).toThrow(message);
        }
        expect(() => store.startContours(9, {levels: [1]})).toThrow("[image_not_open]");
        animatorStore.isAnimationActive = true;
        expect(() => store.startContours(1, {levels: [1]})).toThrow("[animation_running]");
        expect(frame.applyContours).not.toHaveBeenCalled();
        expect(contourConfig.levels.slice()).toEqual(levels);
        expect(store.listJobs()).toEqual([]);
    });

    test("run one at a time for an image", async () => {
        const {store, receive} = createSession();
        await store.startContours(1, {levels: [1]});
        expect(() => store.startContours(1, {levels: [2]})).toThrow("[image_busy]");
        receive(1, 1);
        expect((await store.startContours(1, {levels: [2]})).status).toBe("running");
    });

    test("remove the contours when they are cancelled", async () => {
        const {store, frame, contourStream} = createSession();
        const {id} = await store.startContours(1, {levels: [1]});
        store.cancelJob(id);
        expect(store.getJob(id).status).toBe("cancelled");
        expect(frame.clearContours).toHaveBeenCalledTimes(1);
        expect(contourStream.observed).toBe(false);
    });

    test.each<[string, (session: ReturnType<typeof createSession>) => void]>([
        ["image_closed", ({state}) => state.frames.pop()],
        ["workspace_loaded", ({state}) => (state.isLoadingWorkspace = true)],
        ["connection_lost", ({state}) => (state.connectionStatus = ConnectionStatus.CLOSED)],
        ["channel_changed", ({frame}) => (frame.requiredChannel = 3)],
        ["contours_changed", ({contourConfig}) => contourConfig.setContourConfiguration([7], CARTA.SmoothingMode.NoSmoothing, 1)],
        ["contours_changed", ({contourConfig}) => contourConfig.setEnabled(false)]
    ])("fail with %s", async (code, change) => {
        const session = createSession();
        const {id} = await session.store.startContours(1, {levels: [1]});
        runInAction(() => change(session));
        expect(session.store.getJob(id)).toEqual(expect.objectContaining({status: "failed", code}));
        expect(session.contourStream.observed).toBe(false);
    });
});
