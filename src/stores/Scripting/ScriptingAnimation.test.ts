import {rs} from "@rstest/core";
import {observable, runInAction} from "mobx";

import {AnimationMode, ConnectionStatus, PlayMode} from "enums";
import {type AnimationSettings, AnimatorStore, AppStore, ScriptingStore} from "stores";

function createSession({depth = 10, stokes = 1, imageNum = 1} = {}) {
    const state = observable({isLoadingWorkspace: false, connectionStatus: ConnectionStatus.ACTIVE});
    const animatorStore = new AnimatorStore();
    const frame = {
        frameInfo: {fileId: 1, fileInfoExtended: {width: 100, height: 100, depth, stokes}},
        requiredFrameView: {xMin: 0, xMax: 100, yMin: 0, yMax: 100, mip: 1},
        channel: 0,
        stokes: 0,
        requiredChannel: 0,
        requiredStokes: 0,
        requiredPolarizationIndex: 0,
        polarizations: Array.from({length: stokes}, (_, i) => i + 1),
        spectralSiblings: [],
        animationChannelRange: [0, depth - 1],
        setAnimationRange: (range: [number, number]) => (frame.animationChannelRange = range),
        setChannels: rs.fn()
    };
    const backendService = {
        get connectionStatus() {
            return state.connectionStatus;
        },
        startAnimation: rs.fn(async (_message: unknown): Promise<unknown> => ({})),
        stopAnimation: rs.fn()
    };
    const appStore = {
        animatorStore,
        activeFrame: frame as typeof frame | undefined,
        activeImageIndex: 0,
        imageViewConfigStore: {imageNum},
        setActiveImageByIndex: rs.fn(),
        channelMapStore: {isChannelMapEnabled: false},
        tileService: {setAnimationEnabled: rs.fn()},
        updateChannels: rs.fn(),
        backendService,
        get isLoadingWorkspace() {
            return state.isLoadingWorkspace;
        }
    };
    rs.spyOn(AppStore, "Instance", "get").mockReturnValue(appStore as unknown as AppStore);
    return {store: new ScriptingStore(appStore as unknown as AppStore), appStore, animatorStore, backendService, state, frame};
}

describe("scripting animation", () => {
    let session: ReturnType<typeof createSession>;

    beforeEach(() => {
        rs.spyOn(console, "error").mockImplementation(() => {});
        rs.spyOn(console, "log").mockImplementation(() => {});
        session = createSession();
    });

    afterEach(() => {
        session.animatorStore.stopAnimation();
        rs.restoreAllMocks();
    });

    test("start with settings, read the state, and stop", async () => {
        const {store, backendService} = session;
        const settings: AnimationSettings = {mode: "channel", range: {min: 2, max: 6}, frameRate: 8, step: 2, playMode: "backward"};
        expect(await store.startAnimation(settings)).toEqual({isPlaying: true, ...settings});
        expect(backendService.startAnimation).toHaveBeenCalledWith(
            expect.objectContaining({frameRate: 8, firstFrame: {channel: 2, stokes: 0}, lastFrame: {channel: 6, stokes: 0}, startFrame: {channel: 6, stokes: 0}, deltaFrame: {channel: -2, stokes: 0}})
        );
        store.stopAnimation();
        expect(store.getAnimationState()).toEqual({isPlaying: false, ...settings});
        expect(backendService.stopAnimation).toHaveBeenCalledTimes(1);
        store.stopAnimation();
        expect(backendService.stopAnimation).toHaveBeenCalledTimes(1);
    });

    test("keep the settings that are left out", async () => {
        const {store, animatorStore, frame} = session;
        animatorStore.setFrameRate(3);
        animatorStore.setPlayMode(PlayMode.BOUNCING);
        frame.setAnimationRange([1, 4]);
        expect(await store.startAnimation()).toEqual({isPlaying: true, mode: "channel", range: {min: 1, max: 4}, frameRate: 3, step: 1, playMode: "bouncing"});
    });

    test("play the open images without the backend", async () => {
        session = createSession({depth: 1, imageNum: 3});
        const {store, appStore, backendService} = session;
        expect(await store.startAnimation({mode: "image"})).toEqual(expect.objectContaining({isPlaying: true, mode: "image", range: null}));
        expect(appStore.setActiveImageByIndex).toHaveBeenCalledWith(1);
        expect(backendService.startAnimation).not.toHaveBeenCalled();
    });

    test("refuse settings that are not valid, and change nothing", async () => {
        const {store, backendService} = session;
        const before = store.getAnimationState();
        const refused: [unknown, string][] = [
            [{mode: "toString"}, "mode as one of: channel, stokes, image, timeSeries"],
            [{playMode: 1}, "play mode as one of: forward, backward, bouncing, blink"],
            [{frameRate: 16}, "frame rate must be a whole number from 1 to 15"],
            [{step: 0.5}, "step must be a whole number from 1 to 50"],
            [{frameRate: 7, range: {min: 0, max: 10}}, "max of the range must be a whole number from 0 to 9"],
            [{frameRate: 7, range: {max: 5}}, "min of the range"],
            [{frameRate: 7, range: {min: 5, max: 5}}, "min of the range must be below its max"]
        ];
        for (const [settings, message] of refused) {
            await expect(store.startAnimation(settings as AnimationSettings)).rejects.toThrow(message);
        }
        expect(store.getAnimationState()).toEqual(before);
        expect(backendService.startAnimation).not.toHaveBeenCalled();
    });

    test("say when there is nothing to animate", async () => {
        const {store, animatorStore, appStore} = session;
        await expect(store.startAnimation({mode: "stokes"})).rejects.toThrow("[nothing_to_animate]");
        await expect(store.startAnimation({mode: "image"})).rejects.toThrow("[nothing_to_animate]");
        expect(animatorStore.animationMode).toBe(AnimationMode.CHANNEL);
        appStore.channelMapStore.isChannelMapEnabled = true;
        await expect(store.startAnimation()).rejects.toThrow("[nothing_to_animate]");
        appStore.channelMapStore.isChannelMapEnabled = false;
        appStore.activeFrame = undefined;
        await expect(store.startAnimation()).rejects.toThrow("No image is open");
        expect(store.getAnimationState()).toEqual(expect.objectContaining({isPlaying: false, range: null}));
    });

    test("refuse a range for a mode without channels", async () => {
        session = createSession({stokes: 4});
        await expect(session.store.startAnimation({mode: "stokes", range: {min: 0, max: 2}})).rejects.toThrow("Only the channel mode has a range");
    });

    test("refuse to start while an animation plays, a workspace loads, or without a connection", async () => {
        const {store, state} = session;
        await store.startAnimation();
        await expect(store.startAnimation({frameRate: 2})).rejects.toThrow("[animation_running]");
        expect(store.getAnimationState().frameRate).toBe(5);
        store.stopAnimation();
        runInAction(() => (state.isLoadingWorkspace = true));
        await expect(store.startAnimation()).rejects.toThrow("[workspace_loading]");
        runInAction(() => {
            state.isLoadingWorkspace = false;
            state.connectionStatus = ConnectionStatus.CLOSED;
        });
        await expect(store.startAnimation()).rejects.toThrow("[connection_lost]");
    });

    test("give an error when the backend refuses the animation", async () => {
        const {store, backendService} = session;
        backendService.startAnimation.mockRejectedValueOnce(new Error("refused"));
        await expect(store.startAnimation()).rejects.toThrow("[request_failed]");
        expect(store.getAnimationState().isPlaying).toBe(false);
    });

    test("give an error when the connection is lost before the backend answers", async () => {
        const {store, backendService, state} = session;
        backendService.startAnimation.mockReturnValueOnce(new Promise(() => {}));
        const started = store.startAnimation();
        runInAction(() => (state.connectionStatus = ConnectionStatus.CLOSED));
        await expect(started).rejects.toThrow("[connection_lost]");
        expect(store.getAnimationState().isPlaying).toBe(false);
    });

    test("return the state when the animation is stopped before the backend answers", async () => {
        const {store} = session;
        const started = store.startAnimation();
        store.stopAnimation();
        expect((await started).isPlaying).toBe(false);
    });
});
