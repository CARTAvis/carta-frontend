import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {action, observable, runInAction} from "mobx";

import {AnimationMode, ConnectionStatus, PlayMode, Polarizations} from "enums";
import {type AnimationSettings, type AppStore, ScriptingStore} from "stores";

function errorOf(call: () => unknown): unknown {
    try {
        call();
    } catch (err) {
        return err;
    }
    return undefined;
}

describe("animation jobs", () => {
    function createSession({stokes = 1, imageNum = 1} = {}) {
        const frame = observable(
            {
                frameInfo: {fileId: 3, fileInfoExtended: {stokes}},
                numChannels: 10,
                polarizations: [Polarizations.I, Polarizations.Q].slice(0, stokes),
                requested: {channel: 5, stokes: 0},
                shownChannel: 5,
                shownStokes: 0,
                requiredChannel: 5,
                requiredStokes: 0,
                get spectralGroup(): unknown[] {
                    return [frame];
                },
                animationChannelRange: [0, 9],
                setAnimationRange: action((range: number[]) => (frame.animationChannelRange = range)),
                setChannels: action((channel: number, polarization: number) => Object.assign(frame, {requiredChannel: channel, requiredStokes: polarization}))
            },
            {},
            {deep: false}
        );
        const animator = observable(
            {
                isAnimationActive: false,
                startError: undefined as unknown,
                isFrontendAnimationMode: false,
                animationMode: AnimationMode.CHANNEL,
                playMode: PlayMode.FORWARD,
                step: 1,
                frameRate: 5,
                minStep: 1,
                maxStep: 50,
                minFrameRate: 1,
                maxFrameRate: 15,
                frameInterval: 1,
                setAnimationMode: action((mode: AnimationMode) => (animator.animationMode = mode)),
                setPlayMode: action((mode: PlayMode) => (animator.playMode = mode)),
                setStep: action((step: number) => (animator.step = step)),
                setFrameRate: action((rate: number) => (animator.frameRate = rate)),
                startAnimation: rs.fn(action(async () => void (animator.isAnimationActive = true))),
                stopAnimation: rs.fn(action(() => void (animator.isAnimationActive = false)))
            },
            {},
            {deep: false}
        );
        const appStore = observable(
            {
                frames: [frame],
                activeFrame: frame as unknown,
                activeImageIndex: 0,
                animatorStore: animator,
                channelMapStore: {isChannelMapEnabled: false},
                imageViewConfigStore: {imageNum},
                timeSeriesStore: {elements: [], seriesElements: [], source: undefined, currentIndex: -1},
                isLoadingWorkspace: false,
                isImageAvailable: () => true,
                backendService: observable({connectionStatus: ConnectionStatus.ACTIVE}),
                setActiveImageByIndex: action((index: number) => (appStore.activeImageIndex = index)),
                planeRequests: {sendNow: action((frames: (typeof frame)[]) => frames.forEach(image => Object.assign(image, {requested: {channel: image.requiredChannel, stokes: image.requiredStokes}})))}
            },
            {},
            {deep: false}
        );
        const show = (...channels: number[]) => channels.forEach(channel => runInAction(() => Object.assign(frame, {requested: {channel, stokes: 0}, shownChannel: channel})));
        return {store: new ScriptingStore(appStore as unknown as AppStore), appStore, animator, frame, show};
    }

    test("play a range once from its start, and stop at its last step", async () => {
        const {store, animator, frame, show} = createSession();
        const {id, settings} = await store.startAnimation({channels: [2, 8], step: 4, frameRate: 10});
        expect(settings).toEqual({mode: "channel", axis: null, playMode: "forward", channels: [2, 8], step: 4, frameRate: 10, loop: false});
        expect([frame.requested.channel, frame.animationChannelRange, animator.isAnimationActive]).toEqual([2, [2, 8], true]);
        // The backend has not sent the first channel yet.
        expect(store.getAnimation()).toMatchObject({isPlaying: true, channel: 5});
        show(2);
        expect(store.getAnimation()).toMatchObject({isPlaying: true, channel: 2});
        show(6);
        expect(animator.isAnimationActive).toBe(false);
        expect(store.getJob(id)).toMatchObject({status: "done", progress: 1, result: {isPlaying: false, mode: "channel", channels: [2, 8]}});
    });

    test("a range whose end is still on the screen from before is played", async () => {
        const {store, show} = createSession();
        const {id} = await store.startAnimation({channels: [2, 5], step: 3});
        expect(store.getJob(id).status).toBe("running");
        show(2);
        expect(store.getJob(id).status).toBe("running");
        show(5);
        expect(store.getJob(id).status).toBe("done");
    });

    test.each<[AnimationSettings["playMode"], number, number[], number]>([
        ["backward", 8, [6, 4], 2],
        ["bouncing", 2, [4, 6, 8, 6, 4], 2],
        ["blink", 2, [], 8]
    ])("play mode %s starts at %i, passes %j and ends at %i", async (playMode, start, between, end) => {
        const {store, frame, show} = createSession();
        const {id} = await store.startAnimation({channels: [2, 8], step: 2, playMode});
        expect(frame.requested.channel).toBe(start);
        show(...between);
        expect(store.getJob(id).status).toBe("running");
        show(end);
        expect(store.getJob(id).status).toBe("done");
    });

    test("a loop starts at the channel that the image is set to, or at the start of its range", async () => {
        const {store, frame} = createSession();
        frame.setChannels(7, 0);
        await store.startAnimation({loop: true, channels: [2, 8]});
        expect(frame.requested.channel).toBe(7);
        store.stopAnimation();
        await store.startAnimation({loop: true, channels: [0, 3], playMode: "backward"});
        expect(frame.requested.channel).toBe(3);
    });

    test("a loop goes on until something stops it", async () => {
        const {store, animator, show} = createSession();
        const {id} = await store.startAnimation({loop: true});
        show(9, 0, 9, 0);
        expect(store.getJob(id).status).toBe("running");
        expect(store.stopAnimation()).toMatchObject({isPlaying: false});
        expect(store.getJob(id).status).toBe("done");

        const next = await store.startAnimation({loop: true});
        store.cancelJob(next.id);
        expect([store.getJob(next.id).status, animator.isAnimationActive]).toEqual(["cancelled", false]);
    });

    test("an animation that is stopped before its end is cancelled, and a lost connection fails it", async () => {
        const {store, appStore, animator} = createSession();
        const stopped = await store.startAnimation({});
        animator.stopAnimation();
        expect(store.getJob(stopped.id).status).toBe("cancelled");
        const lost = await store.startAnimation({});
        runInAction(() => (appStore.backendService.connectionStatus = ConnectionStatus.CLOSED));
        expect(store.getJob(lost.id)).toMatchObject({status: "failed", reason: "connection_lost"});
    });

    test.each([false, true])("fail when the backend refuses the animation, or when none starts, with loop %s", async shouldLoop => {
        const {store, animator} = createSession();
        const refused = await store.startAnimation({loop: shouldLoop});
        runInAction(() => Object.assign(animator, {startError: new Error("No such channel"), isAnimationActive: false}));
        expect(store.getJob(refused.id)).toMatchObject({status: "failed", reason: "request_failed", error: expect.stringContaining("No such channel")});

        animator.startAnimation.mockImplementation(async () => {});
        Object.assign(animator, {startError: undefined});
        const {id} = await store.startAnimation({loop: shouldLoop});
        expect(store.getJob(id)).toMatchObject({status: "failed", reason: "request_failed", error: expect.stringContaining("did not start")});
    });

    test("show the first image for the time of a frame, and end at the last one", async () => {
        const {store, appStore, animator} = createSession({imageNum: 3});
        animator.isFrontendAnimationMode = true;
        appStore.setActiveImageByIndex(2);
        const {id} = await store.startAnimation({mode: "image"});
        expect([appStore.activeImageIndex, animator.startAnimation.mock.calls.length]).toEqual([0, 0]);
        await new Promise(resolve => setTimeout(resolve, 20));
        expect(animator.startAnimation).toHaveBeenCalledTimes(1);
        appStore.setActiveImageByIndex(1);
        appStore.setActiveImageByIndex(2);
        expect(store.getJob(id)).toMatchObject({status: "done", result: {imageIndex: 2}});
    });

    describe("of an axis with a slider", () => {
        function createCube({isInSeries = false} = {}) {
            const session = createSession();
            const {frame, appStore, animator} = session as any;
            const axes = [
                {kind: CARTA.AxisKind.AXIS_LONGITUDE, type: "RA---SIN", length: 9},
                {kind: CARTA.AxisKind.AXIS_LATITUDE, type: "DEC--SIN", length: 9},
                {kind: CARTA.AxisKind.AXIS_SPECTRAL, type: "FREQ", length: 10},
                {kind: CARTA.AxisKind.AXIS_LINEAR, type: "ENERGY", length: 4},
                {kind: CARTA.AxisKind.AXIS_TIME, type: "TIME", length: 3}
            ];
            frame.frameInfo.fileInfoExtended.description = {axes, selectedAxes: {x: 0, y: 1, channel: 2}};
            const shown = observable.box(
                new Map([
                    [3, 3],
                    [4, 0]
                ]),
                {deep: false}
            );
            Object.assign(frame, {sliderAxes: [{axis: 3, name: "ENERGY", length: 4}], timeAxis: {axis: 4}});
            Object.defineProperty(frame, "axisPlaces", {
                value: {
                    get shown() {
                        return shown.get();
                    }
                }
            });
            const goTo = (index: number, axis = 3) => runInAction(() => shown.set(new Map([...shown.get(), [axis, index]])));
            appStore.setAxisPositions = rs.fn(async (_frame: unknown, places: Map<number, number>) => goTo(places.get(3) ?? -1));
            animator.setAnimationMode = action((mode: AnimationMode, name?: string) => Object.assign(animator, {animationMode: mode, animatedAxis: name === "ENERGY" ? 3 : undefined}));
            const elements = [0, 1, 2].map(timeIndex => ({frame, timeIndex}));
            appStore.timeSeriesStore = observable({elements, seriesElements: elements, source: isInSeries ? "series" : frame, currentIndex: 0, setIndex: rs.fn()}, {}, {deep: false});
            return {...session, animator, appStore, goTo};
        }

        test("starts at its first place, also from the last one, and ends at the last one", async () => {
            const {store, animator, appStore, goTo} = createCube();
            const job = await store.startAnimation({mode: "axis", axis: "energy"});
            expect(job.settings).toMatchObject({mode: "axis", axis: "energy", channels: null});
            await rs.waitFor(() => expect(animator.isAnimationActive).toBe(true));
            expect(appStore.setAxisPositions.mock.calls[0][1]).toEqual(new Map([[3, 0]]));
            expect(store.getAnimation()).toMatchObject({mode: "axis", axis: "energy", axisIndices: {energy: 0, time: 0}});
            [1, 2].forEach(index => goTo(index));
            expect(store.getJob(job.id).status).toBe("running");
            goTo(3);
            expect(store.getJob(job.id)).toMatchObject({status: "done", result: {isPlaying: false, axisIndices: {energy: 3}}});
        });

        test("fails with the error of the backend", async () => {
            const {store, appStore, animator} = createCube();
            appStore.setAxisPositions = rs.fn(async () => Promise.reject(new Error("no")));
            const job = await store.startAnimation({mode: "axis", axis: "ENERGY"});
            await rs.waitFor(() => expect(store.getJob(job.id).status).toBe("failed"));
            expect(animator.startAnimation).not.toHaveBeenCalled();
        });

        test("ends at the last time when the image has it", async () => {
            const {store, animator, appStore, frame, goTo} = createCube();
            const job = await store.startAnimation({mode: "axis", axis: "time"});
            await rs.waitFor(() => expect(animator.isAnimationActive).toBe(true));
            const series = appStore.timeSeriesStore;
            runInAction(() => (series.currentIndex = 2));
            expect(store.getJob(job.id).status).toBe("running");
            // Another image can be active until the time is there.
            runInAction(() => (appStore.activeFrame = {frameInfo: frame.frameInfo}));
            goTo(2, 4);
            expect(store.getJob(job.id).status).toBe("running");
            runInAction(() => (appStore.activeFrame = frame));
            expect(store.getJob(job.id).status).toBe("done");
        });

        test("is the time of the image, unless a time series has it", async () => {
            const {store, animator} = createCube();
            expect((await store.startAnimation({mode: "axis", axis: "time", loop: true})).settings).toMatchObject({mode: "timeSeries", axis: null});
            expect(animator.animationMode).toBe(AnimationMode.TIME_SERIES);
            const other = createCube({isInSeries: true});
            expect(errorOf(() => other.store.startAnimation({mode: "axis", axis: "time"}))).toMatchObject({parameter: "settings.axis", message: expect.stringContaining("time series")});
        });

        test.each([
            [{mode: "axis"}, "There is no axis"],
            [{mode: "axis", axis: "stokes"}, "The axes are: ra, dec, frequency, energy, time"],
            [{mode: "axis", axis: "frequency"}, "Use the mode of the channels"],
            [{mode: "axis", axis: "ra"}, "it is shown"],
            [{mode: "channel", axis: "energy"}, "for the mode axis only"]
        ])("refuses %j", (settings, message) => {
            const {store, animator} = createCube();
            expect(errorOf(() => store.startAnimation(settings as AnimationSettings))).toMatchObject({reason: "invalid_settings", parameter: "settings.axis", message: expect.stringContaining(message)});
            expect(animator.animationMode).toBe(AnimationMode.CHANNEL);
        });

        test("goes on with the axis that the animator has", async () => {
            const {store, animator} = createCube();
            animator.setAnimationMode(AnimationMode.AXIS, "ENERGY");
            expect((await store.startAnimation({loop: true})).settings).toMatchObject({mode: "axis", axis: "energy"});
        });
    });

    test("refuse what cannot play, and leave the animator as it was", () => {
        const {store, appStore, animator} = createSession();
        const check = (settings: object, expected: object) => expect(errorOf(() => store.startAnimation(settings as AnimationSettings))).toMatchObject(expected);
        check({frameRate: 16, step: 2}, {parameter: "settings.frameRate", message: "The frameRate must be a whole number from 1 to 15"});
        check({step: 0}, {parameter: "settings.step"});
        check({channels: [3, 5], step: 3}, {parameter: "settings.step", message: "The step must be at most 2, the length of the range"});
        check({channels: [8, 2]}, {parameter: "settings.channels"});
        check({channels: [0, 10]}, {parameter: "settings.channels"});
        check({mode: "movie"}, {parameter: "settings.mode"});
        check({playMode: 1}, {parameter: "settings.playMode"});
        check({loop: "yes"}, {parameter: "settings.loop"});
        check({mode: "stokes"}, {reason: "nothing_to_animate", parameter: "settings.mode"});
        expect([animator.step, animator.frameRate, animator.animationMode]).toEqual([1, 5, AnimationMode.CHANNEL]);

        appStore.channelMapStore.isChannelMapEnabled = true;
        check({}, {reason: "channel_map_shown", parameter: undefined});
        appStore.channelMapStore.isChannelMapEnabled = false;
        animator.isAnimationActive = true;
        check({}, {reason: "animation_running"});
        const {store: other} = createSession({stokes: 2, imageNum: 2});
        expect(errorOf(() => other.startAnimation({mode: "stokes", channels: [0, 3]}))).toMatchObject({parameter: "settings.channels", message: expect.stringContaining("mode channel only")});
    });
});
