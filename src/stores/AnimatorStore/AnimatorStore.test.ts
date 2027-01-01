import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";

import * as AnimationPlayback from "models/AnimationPlayback/AnimationPlayback" with {rstest: "importActual"};

const {MOCK_APP_STORE, MOCK_TIME_SERIES_STORE} = rs.hoisted(() => ({
    MOCK_APP_STORE: {
        activeFrame: null as Record<string, unknown> | null,
        frames: [] as unknown[],
        spectralMatchingType: "CHANNEL",
        goToAxisPosition: rs.fn(async () => true),
        activeImageIndex: 3,
        imageViewConfigStore: {imageNum: 5},
        isExportingImage: false,
        isImageAvailable: rs.fn((_image: unknown) => true),
        setActiveImageByIndex: rs.fn()
    },
    MOCK_TIME_SERIES_STORE: {
        elements: [] as unknown[],
        source: undefined as unknown,
        currentIndex: 0,
        isCurrentShown: true,
        setIndex: rs.fn()
    }
}));

rs.mock("stores", () => ({
    AppStore: {Instance: MOCK_APP_STORE},
    PreferenceStore: {Instance: {}},
    TimeSeriesStore: {Instance: MOCK_TIME_SERIES_STORE}
}));
rs.mock("models", () => AnimationPlayback);
rs.mock("utilities", () => ({
    clamp: (value: number, min: number, max: number) => Math.min(Math.max(value, min), max),
    GetRequiredTiles: rs.fn(),
    getTransformedChannels: rs.fn((_from: unknown, _to: unknown, _type: string, channels: number[]) => channels.map(channel => channel + 0.25)),
    mapToObject: (map: Map<number, unknown>) => Object.fromEntries(map)
}));

import {AnimationMode, NumericInputType, PlayMode} from "enums";
import {GetRequiredTiles} from "utilities";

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

describe("AnimatorStore animation mode", () => {
    let store: AnimatorStore;

    beforeEach(() => {
        store = new AnimatorStore();
        MOCK_APP_STORE.activeFrame = null;
        MOCK_APP_STORE.activeImageIndex = 3;
        MOCK_APP_STORE.imageViewConfigStore.imageNum = 5;
        MOCK_TIME_SERIES_STORE.elements = [];
    });

    test("does not select Time series mode when fewer than 2 time-series elements are available", () => {
        MOCK_TIME_SERIES_STORE.elements = [{}];

        store.setAnimationMode(AnimationMode.TIME_SERIES);

        expect(store.animationMode).toBe(AnimationMode.CHANNEL);
    });

    test("selects Time series mode when there are at least 2 times", () => {
        MOCK_TIME_SERIES_STORE.elements = [{}, {}];

        store.setAnimationMode(AnimationMode.TIME_SERIES);

        expect(store.animationMode).toBe(AnimationMode.TIME_SERIES);
    });

    test("does not change modes during playback", () => {
        MOCK_TIME_SERIES_STORE.elements = [{}, {}];
        store.isAnimationActive = true;

        store.setAnimationMode(AnimationMode.TIME_SERIES);

        expect(store.animationMode).toBe(AnimationMode.CHANNEL);
    });

    test("selects the first available mode when Time series becomes unavailable", () => {
        store.animationMode = AnimationMode.TIME_SERIES;

        expect(store.selectFirstAvailableAnimationMode()).toBe(true);
        expect(store.animationMode).toBe(AnimationMode.FRAME);
    });

    test("leaves the time mode with the slider, and comes back with it unless the user chose another mode", () => {
        const setSlider = (isShown: boolean) => {
            MOCK_TIME_SERIES_STORE.elements = isShown ? [{}, {}] : [];
            store.followSliders();
            return store.animationMode;
        };
        store.followSliders();
        expect(setSlider(true)).toBe(AnimationMode.CHANNEL);
        store.setAnimationMode(AnimationMode.TIME_SERIES);
        expect([setSlider(false), setSlider(true)]).toEqual([AnimationMode.FRAME, AnimationMode.TIME_SERIES]);
        setSlider(false);
        store.setAnimationMode(AnimationMode.FRAME);
        expect(setSlider(true)).toBe(AnimationMode.FRAME);
    });

    test("stops a playback of times when the slider has other ones, but no other playback", () => {
        MOCK_TIME_SERIES_STORE.elements = [{}, {}];
        store.setAnimationMode(AnimationMode.TIME_SERIES);
        MOCK_TIME_SERIES_STORE.source = "series";
        MOCK_APP_STORE.activeFrame = {spectralGroup: [], frameInfo: {fileInfoExtended: {depth: 1, stokes: 1}}};
        void store.startAnimation();
        // Another member of the series
        MOCK_APP_STORE.activeFrame = {spectralGroup: [], frameInfo: {fileInfoExtended: {depth: 1, stokes: 1}}};
        store.followSliders();
        expect(store.isAnimationActive).toBe(true);
        MOCK_TIME_SERIES_STORE.source = MOCK_APP_STORE.activeFrame;
        store.followSliders();
        expect([store.isAnimationActive, store.animationMode]).toEqual([false, AnimationMode.TIME_SERIES]);

        store.setAnimationMode(AnimationMode.FRAME);
        store.isAnimationActive = true;
        store.followSliders();
        expect(store.isAnimationActive).toBe(true);
    });

    test("plays the next time only when the last one is shown", () => {
        MOCK_TIME_SERIES_STORE.elements = [{}, {}, {}];
        store.setAnimationMode(AnimationMode.TIME_SERIES);
        store.isAnimationActive = true;
        MOCK_TIME_SERIES_STORE.isCurrentShown = false;
        store.animate();
        expect(MOCK_TIME_SERIES_STORE.setIndex).not.toHaveBeenCalled();
        MOCK_TIME_SERIES_STORE.isCurrentShown = true;
        store.animate();
        expect(MOCK_TIME_SERIES_STORE.setIndex).toHaveBeenCalledWith(1);
    });

    describe("of another axis", () => {
        const makeImage = (names: string[], energy = 0) => ({
            frameInfo: {fileInfoExtended: {depth: 1, stokes: 1}},
            sliderAxes: names.map((name, i) => ({axis: 4 + i, name, length: 5})),
            chosen: {channel: 0, stokes: 0, pixels: {axisPositions: new Map(names.map((_, i) => [4 + i, energy]))}},
            isChosenPlaneShown: true
        });

        beforeEach(() => {
            MOCK_APP_STORE.goToAxisPosition.mockClear();
        });

        test("goes on to the next place when the last one is shown, and stops with another image", () => {
            const image = makeImage(["ENERGY"], 4);
            MOCK_APP_STORE.activeFrame = image;
            store.setAnimationMode(AnimationMode.AXIS, "ENERGY");
            expect([store.animationMode, store.animatedAxis, store.isFrontendAnimationMode, store.shouldStartAnimationDisable]).toEqual([AnimationMode.AXIS, 4, true, false]);
            image.isChosenPlaneShown = false;
            void store.startAnimation();
            expect(MOCK_APP_STORE.goToAxisPosition).not.toHaveBeenCalled();
            image.isChosenPlaneShown = true;
            store.animate();
            expect(MOCK_APP_STORE.goToAxisPosition).toHaveBeenCalledWith(image, 4, 0);

            store.followSliders();
            expect(store.isAnimationActive).toBe(true);
            MOCK_APP_STORE.activeFrame = makeImage(["ENERGY"]);
            store.followSliders();
            expect([store.isAnimationActive, store.animationMode]).toEqual([false, AnimationMode.AXIS]);
        });

        test("belongs to an axis by its name, and comes back with it", () => {
            const [energy, both, none] = [makeImage(["ENERGY"]), makeImage(["PHASE", "ENERGY"]), makeImage([])];
            const show = (image: object) => {
                MOCK_APP_STORE.activeFrame = image as Record<string, unknown>;
                store.followSliders();
                return [store.animationMode, store.animatedAxis];
            };
            show(energy);
            store.setAnimationMode(AnimationMode.AXIS, "PHASE");
            expect(store.animationMode).toBe(AnimationMode.CHANNEL);
            store.setAnimationMode(AnimationMode.AXIS, "ENERGY");
            expect(show(both)).toEqual([AnimationMode.AXIS, 5]);
            expect(show(none)).toEqual([AnimationMode.FRAME, undefined]);
            expect(show(energy)).toEqual([AnimationMode.AXIS, 4]);
        });

        test("is chosen when the image has nothing else to play", () => {
            MOCK_APP_STORE.activeFrame = makeImage(["ENERGY"]);
            MOCK_APP_STORE.imageViewConfigStore.imageNum = 1;
            expect(store.selectFirstAvailableAnimationMode()).toBe(true);
            expect([store.animationMode, store.animatedAxisName]).toEqual([AnimationMode.AXIS, "ENERGY"]);
        });
    });

    test("clears the mode when no animation control is available", () => {
        store.animationMode = AnimationMode.TIME_SERIES;
        MOCK_APP_STORE.activeImageIndex = -1;
        MOCK_APP_STORE.imageViewConfigStore.imageNum = 1;

        expect(store.selectFirstAvailableAnimationMode()).toBe(false);
        expect(store.animationMode).toBe(AnimationMode.NONE);
    });
});

describe("AnimatorStore while the session is restored", () => {
    test("does not start an animation of an image that the backend does not have with its masks yet", () => {
        // Also if it is only one of the images that are matched to it
        const matched = {};
        MOCK_APP_STORE.activeFrame = {spectralGroup: [{}, matched], frameInfo: {fileInfoExtended: {depth: 10, stokes: 1}}};
        const store = new AnimatorStore();
        store.setAnimationMode(AnimationMode.CHANNEL);
        MOCK_APP_STORE.isImageAvailable.mockImplementation(image => image !== matched);
        try {
            expect(store.shouldStartAnimationDisable).toBe(true);
            store.startAnimation();
            expect(store.isAnimationActive).toBe(false);
        } finally {
            MOCK_APP_STORE.isImageAvailable.mockImplementation(() => true);
            MOCK_APP_STORE.activeFrame = null;
        }
    });
});

describe("AnimatorStore during an image export", () => {
    // An export waits for the canvas to be still, which it never is while an animation plays.
    test("does not start an animation while an image is exported", () => {
        MOCK_APP_STORE.activeFrame = {spectralGroup: [], frameInfo: {fileInfoExtended: {depth: 10, stokes: 1}}};
        const store = new AnimatorStore();
        store.setAnimationMode(AnimationMode.CHANNEL);
        expect(store.shouldStartAnimationDisable).toBe(false);

        MOCK_APP_STORE.isExportingImage = true;
        try {
            expect(store.shouldStartAnimationDisable).toBe(true);
            store.startAnimation();
            expect(store.isAnimationActive).toBe(false);
        } finally {
            MOCK_APP_STORE.isExportingImage = false;
            MOCK_APP_STORE.activeFrame = null;
        }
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
        store.setStep(3.2);
        expect([store.frameRate, store.step]).toEqual([3, 3]);
        store.setFrameRate(NaN);
        store.setStep(NaN);
        expect([store.frameRate, store.step]).toEqual([3, 3]);
    });
});

describe("AnimatorStore channel playback", () => {
    let store: AnimatorStore;
    let replies: {resolve: () => void; reject: (error: Error) => void}[];
    const startAnimation = rs.fn(() => new Promise<void>((resolve, reject) => replies.push({resolve, reject})));
    const sendNow = rs.fn();

    beforeEach(() => {
        replies = [];
        startAnimation.mockClear();
        sendNow.mockClear();
        store = new AnimatorStore();
        rs.spyOn(store as any, "genAnimationFrames").mockReturnValue({firstFrame: {}, lastFrame: {}});
        rs.spyOn(console, "error").mockImplementation(() => {});
        Object.assign(MOCK_APP_STORE, {
            backendService: {
                startAnimation,
                stopAnimation: rs.fn()
            },
            planeRequests: {sendNow}
        });
        MOCK_APP_STORE.activeFrame = {
            frameInfo: {fileId: 0, fileInfoExtended: {depth: 10, stokes: 1, width: 10, height: 10}},
            requiredFrameView: {},
            spectralSiblings: [],
            get spectralGroup() {
                return [this, ...this.spectralSiblings];
            },
            requested: {channel: 0, stokes: 0},
            polarizations: [],
            setChannels: rs.fn()
        } as any;
        rs.mocked(GetRequiredTiles).mockReturnValue([]);
    });

    afterEach(() => {
        store.stopAnimation();
        MOCK_APP_STORE.activeFrame = null;
        rs.restoreAllMocks();
    });

    test("tells the backend the tiles in view, so that it counts the confirmed frames", async () => {
        rs.mocked(GetRequiredTiles).mockReturnValue([{encode: () => 5}] as any);
        const start = store.startAnimation();
        replies[0].resolve();
        await start;
        expect(store.isAnimationActive).toBe(true);
        const [message] = startAnimation.mock.calls[0] as unknown as [CARTA.StartAnimation.$Properties];
        expect(message).toMatchObject({visibleTiles: [5], compression: {type: CARTA.CompressionType.ZFP}});
        expect(message).not.toHaveProperty("requiredTiles");
    });

    test("tells the backend the channel of a matched image for each channel", () => {
        const matched = {frameInfo: {fileId: 4}};
        (MOCK_APP_STORE.activeFrame as any).spectralSiblings = [matched];
        rs.spyOn(store as any, "genAnimationFrames").mockReturnValue({firstFrame: {channel: 2}, lastFrame: {channel: 4}});
        void store.startAnimation();
        expect((startAnimation.mock.calls as any)[0][0].matchedFrames).toEqual({4: {frameNumbers: [2.25, 3.25, 4.25]}});
    });

    test("asks for the planes of all images that it moved, also of one that is not matched any more", () => {
        const frame = MOCK_APP_STORE.activeFrame as any;
        const [matched, closed, later] = [4, 5, 6].map(fileId => ({frameInfo: {fileId}}));
        frame.spectralSiblings = [matched, closed];
        void store.startAnimation();
        frame.spectralSiblings = [later];
        MOCK_APP_STORE.frames = [frame, matched, later];
        store.stopAnimation();
        expect(sendNow.mock.calls).toEqual([[[frame, later, matched]]]);
    });

    test("ignores the answer of the backend after the user stops the animation", async () => {
        const start = store.startAnimation();
        store.stopAnimation();
        replies[0].resolve();
        await start;
        expect(store.isAnimationActive).toBe(false);
        // The images go back to their own planes.
        expect(sendNow.mock.calls).toEqual([[[MOCK_APP_STORE.activeFrame]]]);
    });

    test("ignores the answer to an animation that the user stopped after another one started", async () => {
        const first = store.startAnimation();
        store.stopAnimation();
        store.startAnimation();
        replies[0].reject(new Error("cancelled"));
        await first;
        expect(store.isAnimationActive).toBe(true);
    });

    test("stops when the backend cannot start the animation", async () => {
        const start = store.startAnimation();
        replies[0].reject(new Error("failed"));
        await start;
        expect(store.isAnimationActive).toBe(false);
        expect(store.startError).toMatchObject({message: "failed"});
        void store.startAnimation();
        expect(store.startError).toBeUndefined();
    });

    test.each(["reject", "resolve"] as const)("ignores a stale server animation %s after switching to frame playback", async outcome => {
        Object.assign(MOCK_APP_STORE, {
            activeImageIndex: 0,
            imageViewConfigStore: {imageNum: 2},
            setActiveImageByIndex: rs.fn()
        });
        const first = store.startAnimation();
        store.stopAnimation();
        store.setAnimationMode(AnimationMode.FRAME);
        await store.startAnimation();

        if (outcome === "reject") {
            replies[0].reject(new Error("cancelled"));
        } else {
            replies[0].resolve();
        }
        await first;

        expect(store.isAnimationActive).toBe(true);
    });
});
