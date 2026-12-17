import {rs} from "@rstest/core";
import {flowResult} from "mobx";

import * as AnimationPlayback from "models/AnimationPlayback/AnimationPlayback" with {rstest: "importActual"};

const {MOCK_APP_STORE, MOCK_TIME_SERIES_STORE} = rs.hoisted(() => ({
    MOCK_APP_STORE: {
        activeFrame: null as {frameInfo: {fileInfoExtended: {depth: number; stokes: number}}} | null,
        activeImageIndex: 3,
        imageViewConfigStore: {imageNum: 5},
        setActiveImageByIndex: rs.fn(),
        backendService: {animationId: -1, startAnimation: rs.fn(), stopAnimation: rs.fn()},
        tileService: {setAnimationEnabled: rs.fn(), clearGPUCache: rs.fn(), clearCompressedCache: rs.fn()},
        channelMapStore: {isChannelMapEnabled: false},
        updateChannels: rs.fn()
    },
    MOCK_TIME_SERIES_STORE: {
        elements: [] as unknown[],
        ensureActiveElement: rs.fn()
    }
}));

rs.mock("stores", () => ({
    AppStore: {Instance: MOCK_APP_STORE},
    PreferenceStore: {Instance: {stopAnimationPlaybackMinutes: 5}},
    TimeSeriesStore: {Instance: MOCK_TIME_SERIES_STORE}
}));
rs.mock("models", () => AnimationPlayback);
rs.mock("utilities", () => ({
    clamp: (value: number, min: number, max: number) => Math.min(Math.max(value, min), max),
    GetRequiredTiles: rs.fn(),
    getTransformedChannelList: rs.fn(),
    mapToObject: rs.fn()
}));

import {AnimationMode, NumericInputType, PlayMode} from "enums";

import {AnimatorStore} from "./AnimatorStore";

describe("AnimatorStore image playback", () => {
    test("advances images according to the selected playback mode and step", () => {
        const store = new AnimatorStore();
        store.animationMode = AnimationMode.FRAME;
        store.playMode = PlayMode.BACKWARD;
        store.step = 2;
        store.isAnimationActive = true;

        store.animate();

        expect(MOCK_APP_STORE.setActiveImageByIndex).toHaveBeenCalledWith(1);
    });
});

const MakeAnimationFrame = () => ({
    frameInfo: {fileId: 1, fileInfoExtended: {depth: 3, stokes: 1}},
    channel: 0,
    stokes: 0,
    requiredChannel: 0,
    requiredStokes: 0,
    requiredPolarizationIndex: 0,
    requiredTiles: [[]],
    animationChannelRange: [0, 2],
    polarizations: [1],
    spectralSiblings: [],
    setChannels: rs.fn()
});

test("does not restart tile animation when a stopped request is acknowledged", async () => {
    const store = new AnimatorStore();
    MOCK_APP_STORE.activeFrame = MakeAnimationFrame();
    let acknowledge: (ack: {animationId: number}) => void;
    MOCK_APP_STORE.backendService.startAnimation.mockReturnValueOnce(new Promise<{animationId: number}>(resolve => (acknowledge = resolve)));

    const starting = flowResult(store.startAnimation());
    store.stopAnimation();
    acknowledge!({animationId: 1});
    await starting;

    expect(store.isAnimationActive).toBe(false);
    expect(MOCK_APP_STORE.backendService.animationId).toBe(-1);
    expect(MOCK_APP_STORE.tileService.setAnimationEnabled.mock.calls).toEqual([[false]]);
    expect(MOCK_APP_STORE.backendService.stopAnimation).toHaveBeenCalledTimes(2);
});

test("stopping server playback clears animation-quality tiles before requesting the still view", () => {
    const store = new AnimatorStore();
    MOCK_APP_STORE.activeFrame = MakeAnimationFrame();
    MOCK_APP_STORE.tileService.clearGPUCache.mockClear();
    MOCK_APP_STORE.tileService.clearCompressedCache.mockClear();
    store.isAnimationActive = true;
    store.stopAnimation();
    expect(MOCK_APP_STORE.tileService.clearGPUCache).toHaveBeenCalledWith(1);
    expect(MOCK_APP_STORE.tileService.clearCompressedCache).toHaveBeenCalledWith(1);
});

test("starts channel and polarization playback from the pending channel", () => {
    const store = new AnimatorStore();
    const frame = {...MakeAnimationFrame(), channel: 0, requiredChannel: 2};
    store.animationMode = AnimationMode.CHANNEL;
    expect((store as any).genAnimationFrames(frame).startFrame.channel).toBe(2);
    store.animationMode = AnimationMode.STOKES;
    const frames = (store as any).genAnimationFrames(frame);
    expect([frames.startFrame.channel, frames.firstFrame.channel, frames.lastFrame.channel]).toEqual([2, 2, 2]);
});

test("keeps the acknowledged replacement animation when an older start resolves later", async () => {
    const store = new AnimatorStore();
    const {backendService, tileService} = MOCK_APP_STORE;
    MOCK_APP_STORE.activeFrame = MakeAnimationFrame();
    backendService.stopAnimation.mockClear();
    tileService.setAnimationEnabled.mockClear();
    let acknowledgeOld: (ack: {animationId: number}) => void;
    backendService.startAnimation.mockReturnValueOnce(new Promise<{animationId: number}>(resolve => (acknowledgeOld = resolve))).mockResolvedValueOnce({animationId: 2});

    try {
        const startingOld = flowResult(store.startAnimation());
        store.stopAnimation();
        await flowResult(store.startAnimation());
        acknowledgeOld!({animationId: 1});
        await startingOld;

        expect(backendService.animationId).toBe(2);
        expect(store.isServerAnimationStreaming).toBe(true);
        expect(backendService.stopAnimation).toHaveBeenCalledTimes(1);
        expect(tileService.setAnimationEnabled.mock.calls).toEqual([[false], [true]]);
    } finally {
        store.stopAnimation();
        backendService.animationId = -1;
    }
});

describe("AnimatorStore animation mode", () => {
    let store: AnimatorStore;

    beforeEach(() => {
        store = new AnimatorStore();
        MOCK_APP_STORE.activeFrame = null;
        MOCK_APP_STORE.activeImageIndex = 3;
        MOCK_APP_STORE.imageViewConfigStore.imageNum = 5;
        MOCK_TIME_SERIES_STORE.elements = [];
        MOCK_TIME_SERIES_STORE.ensureActiveElement.mockClear();
    });

    test("does not select Time series mode when fewer than 2 time-series elements are available", () => {
        MOCK_TIME_SERIES_STORE.elements = [{}];

        store.setAnimationMode(AnimationMode.TIME_SERIES);

        expect(store.animationMode).toBe(AnimationMode.CHANNEL);
        expect(MOCK_TIME_SERIES_STORE.ensureActiveElement).not.toHaveBeenCalled();
    });

    test("selects a valid time-series element before entering Time series mode", () => {
        MOCK_TIME_SERIES_STORE.elements = [{}, {}];

        store.setAnimationMode(AnimationMode.TIME_SERIES);

        expect(MOCK_TIME_SERIES_STORE.ensureActiveElement).toHaveBeenCalledTimes(1);
        expect(store.animationMode).toBe(AnimationMode.TIME_SERIES);
    });

    test("does not change modes during playback", () => {
        MOCK_TIME_SERIES_STORE.elements = [{}, {}];
        store.isAnimationActive = true;

        store.setAnimationMode(AnimationMode.TIME_SERIES);

        expect(store.animationMode).toBe(AnimationMode.CHANNEL);
        expect(MOCK_TIME_SERIES_STORE.ensureActiveElement).not.toHaveBeenCalled();
    });

    test("selects the first available mode when Time series becomes unavailable", () => {
        store.animationMode = AnimationMode.TIME_SERIES;

        expect(store.selectFirstAvailableAnimationMode()).toBe(true);
        expect(store.animationMode).toBe(AnimationMode.FRAME);
    });

    test("clears the mode when no animation control is available", () => {
        store.animationMode = AnimationMode.TIME_SERIES;
        MOCK_APP_STORE.activeImageIndex = -1;
        MOCK_APP_STORE.imageViewConfigStore.imageNum = 1;

        expect(store.selectFirstAvailableAnimationMode()).toBe(false);
        expect(store.animationMode).toBe(AnimationMode.NONE);
    });
});

describe("AnimatorStore stop", () => {
    test("clears the playing flag when there is no active image", () => {
        MOCK_APP_STORE.activeFrame = null;
        const store = new AnimatorStore();
        store.isAnimationActive = true;

        store.stopAnimation();

        expect(store.isAnimationActive).toBe(false);
    });
});

describe("AnimatorStore reset", () => {
    test("sets the frame rate, the step, the play mode and the setting beside the buttons back to the values of a new animator, and keeps the animation mode", () => {
        const store = new AnimatorStore();
        const fresh = new AnimatorStore();
        store.setFrameRate(9);
        store.setStep(4);
        store.setPlayMode(PlayMode.BOUNCING);
        store.setAnimationMode(AnimationMode.STOKES);
        store.setNumericInputType(NumericInputType.Step);

        store.resetSettings();

        expect([store.frameRate, store.step, store.playMode, store.numericInputType]).toEqual([fresh.frameRate, fresh.step, fresh.playMode, fresh.numericInputType]);
        expect(store.animationMode).toBe(AnimationMode.STOKES);
    });
});

describe("AnimatorStore frame rate and step", () => {
    test("keep whole numbers, so that a workspace can save them", () => {
        const store = new AnimatorStore();

        store.setFrameRate(2.5);
        store.setStep(3);
        store.setStep(3.2);
        expect([store.frameRate, store.step]).toEqual([3, 3]);
        store.setFrameRate(NaN);
        store.setStep(NaN);
        expect([store.frameRate, store.step]).toEqual([3, 3]);
    });
});

describe("AnimatorStore setStep", () => {
    test("accepts valid integer steps within bounds and rejects invalid values", () => {
        const store = new AnimatorStore();

        store.setStep(5);
        expect(store.step).toBe(5);

        store.setStep(0);
        expect(store.step).toBe(5);

        store.setStep(51);
        expect(store.step).toBe(5);

        store.setStep(2.5);
        expect(store.step).toBe(5);
    });
});
