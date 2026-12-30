import {rs} from "@rstest/core";
import {action, autorun, observable, runInAction} from "mobx";
import type {AppStore} from "stores";

import type {FrameStore} from "stores/Frame";

import {PlaneRequests} from "./PlaneRequests";

const VIEW = {tiles: ["tile"], focusPoint: {x: 1, y: 1}, quality: 11};
const NO_TILES = {tiles: [], focusPoint: {x: 0, y: 0}, quality: 11};

/** Images at channel 0. Only the first `numVisible` are in view. */
function createSession(numImages: number, numVisible = numImages) {
    const frames = Array.from({length: numImages}, (_, fileId) => {
        const frame = observable(
            {
                frameInfo: {fileId},
                requested: {channel: 0, stokes: 0},
                request: action((plane: {channel: number; stokes: number}) => (frame.requested = plane)),
                requiredChannel: 0,
                requiredStokes: 0,
                spectralSiblings: [] as unknown[],
                requiredTiles: [VIEW.tiles, VIEW.focusPoint],
                get isPlaneDue() {
                    return frame.requiredChannel !== frame.requested.channel || frame.requiredStokes !== frame.requested.stokes;
                }
            },
            {},
            {deep: false}
        );
        return frame;
    });
    const calls: unknown[] = [];
    const missing = new Set<unknown>();
    const tileService = {
        hasPlane: rs.fn(() => true),
        isChannelMapShown: rs.fn(() => false),
        requestTiles: rs.fn(({frameInfo: {fileId}, requested: {channel, stokes}}: FrameStore) => calls.push([fileId, channel, stokes]))
    };
    const animatorStore = observable({isAnimationActive: false});
    const imageViewConfigStore = observable({visibleFrames: frames.slice(0, numVisible)}, {}, {deep: false});
    const channelMapStore = {isChannelMapEnabled: false, streamedFrames: [frames[0]], requestChannels: () => calls.push("map")};
    const appStore = {tileService, animatorStore, imageViewConfigStore, channelMapStore, preferenceStore: {imageCompressionQuality: 11}, isImageAvailable: (frame: unknown) => !missing.has(frame)};
    const requests = new PlaneRequests(appStore as unknown as AppStore);
    const choose = action((index: number, channel: number, stokes = 0) => Object.assign(frames[index], {requiredChannel: channel, requiredStokes: stokes}));
    /** Returns the calls since the last time. */
    const taken = () => calls.splice(0);
    const wait = (time: number) => {
        rs.advanceTimersByTime(time);
        return taken();
    };
    return {frames: frames as unknown as FrameStore[], images: frames, missing, tileService, animatorStore, imageViewConfigStore, channelMapStore, requests, choose, taken, wait};
}

describe("PlaneRequests", () => {
    beforeEach(() => {
        rs.useFakeTimers();
    });
    afterEach(() => {
        rs.useRealTimers();
    });

    describe("for the images in view", () => {
        test("asks at once for the first choice, and then for the last one at intervals", () => {
            const {requests, choose, taken, wait} = createSession(1);
            const stop = requests.follow();
            choose(0, 1);
            expect(taken()).toEqual([[0, 1, 0]]);
            choose(0, 2);
            choose(0, 3, 1);
            expect(wait(499)).toEqual([]);
            expect(wait(1)).toEqual([[0, 3, 1]]);
            stop();
            choose(0, 4);
            expect(wait(1000)).toEqual([]);
        });

        test("asks for nothing when the image is back at the plane that was asked for last", () => {
            const {requests, choose, taken, wait} = createSession(1);
            const stop = requests.follow();
            choose(0, 1);
            taken();
            choose(0, 2);
            wait(100);
            choose(0, 1);
            expect(wait(600)).toEqual([]);
            // The next choice does not wait either.
            choose(0, 2);
            expect(taken()).toEqual([[0, 2, 0]]);
            stop();
        });

        test("goes back to the plane on the screen when another one was asked for", () => {
            const {requests, choose, taken, wait} = createSession(1);
            const stop = requests.follow();
            choose(0, 1);
            taken();
            choose(0, 0);
            expect(wait(500)).toEqual([[0, 0, 0]]);
            stop();
        });

        test("also asks for matched images out of view, and does not ask twice for those in view", () => {
            const {images, requests, choose, taken} = createSession(3, 2);
            images[0].spectralSiblings = [images[1], images[2]];
            images[1].spectralSiblings = [images[0], images[2]];
            const stop = requests.follow();
            runInAction(() => [0, 1, 2].forEach(index => choose(index, 5)));
            expect(taken()).toEqual([
                [0, 5, 0],
                [1, 5, 0],
                [2, 5, 0]
            ]);
            stop();
        });

        test("leaves the images in view to an animation, but not a matched image out of view", () => {
            const {images, animatorStore, requests, choose, wait} = createSession(3, 2);
            images[0].spectralSiblings = [images[1], images[2]];
            const stop = requests.follow();
            runInAction(() => (animatorStore.isAnimationActive = true));
            runInAction(() => [0, 1, 2].forEach(index => choose(index, 5)));
            expect(wait(1000)).toEqual([[2, 5, 0]]);
            runInAction(() => (animatorStore.isAnimationActive = false));
            expect(wait(500)).toEqual([
                [0, 5, 0],
                [1, 5, 0]
            ]);
            stop();
        });

        test("drops the choice for an image that leaves the view", () => {
            const {images, imageViewConfigStore, requests, choose, taken, wait} = createSession(2, 1);
            const stop = requests.follow();
            choose(0, 1);
            taken();
            choose(0, 2);
            runInAction(() => (imageViewConfigStore.visibleFrames = [images[1]]));
            expect(wait(1000)).toEqual([]);
            stop();
        });
    });

    test("sendSoon asks for an image out of view and its matched ones, and the image view does not drop it", () => {
        const {frames, images, requests, choose, taken, wait} = createSession(3, 1);
        images[1].spectralSiblings = [images[2]];
        const stop = requests.follow();
        requests.sendSoon(frames[1]);
        expect(taken()).toEqual([]);
        choose(1, 4);
        choose(2, 4);
        requests.sendSoon(frames[1]);
        expect(taken()).toEqual([
            [1, 4, 0],
            [2, 4, 0]
        ]);
        choose(1, 6);
        requests.sendSoon(frames[1]);
        // The image in view goes to another channel and back.
        choose(0, 1);
        choose(0, 0);
        expect(wait(500)).toEqual([[1, 6, 0]]);
        stop();
    });

    test("sendNow asks again for the same plane, with tiles only for an image in view", () => {
        const {frames, tileService, requests} = createSession(2, 1);
        requests.sendNow(frames);
        expect(tileService.requestTiles.mock.calls).toEqual([
            [frames[0], VIEW, true],
            [frames[1], NO_TILES, true]
        ]);
    });

    test("remembers the plane of an image that the backend does not have, and asks for nothing", () => {
        const {frames, missing, requests, choose, taken} = createSession(1);
        missing.add(frames[0]);
        choose(0, 3);
        requests.sendNow(frames);
        expect([taken(), frames[0].isPlaneDue]).toEqual([[], false]);
    });

    test("a store that follows the requested planes, such as the channel map, comes after the requests", () => {
        const {frames, requests, choose, taken} = createSession(2);
        const seen: unknown[] = [];
        const stop = autorun(() => seen.push([frames.map(({requested}) => requested.channel), taken()]));
        runInAction(() => [0, 1].forEach(index => choose(index, 3, 1)));
        requests.sendNow(frames);
        stop();
        expect(seen.slice(1)).toEqual([
            [
                [3, 3],
                [
                    [0, 3, 1],
                    [1, 3, 1]
                ]
            ]
        ]);
    });

    test("tells the backend the channel map before the new channel, but after a new Stokes", () => {
        const {frames, tileService, channelMapStore, requests, choose, taken} = createSession(1);
        channelMapStore.isChannelMapEnabled = true;
        choose(0, 5);
        requests.sendNow(frames);
        expect(taken()).toEqual(["map", [0, 5, 0]]);
        // The backend would drop the tiles of another Stokes that it does not know yet.
        tileService.isChannelMapShown.mockReturnValue(true);
        choose(0, 5, 1);
        requests.sendNow(frames);
        expect(taken()).toEqual([[0, 5, 1]]);
        // The map of an image without a plane has asked for the plane itself.
        tileService.hasPlane.mockReturnValueOnce(false);
        choose(0, 6, 1);
        requests.sendNow(frames);
        expect(taken()).toEqual(["map"]);
    });
});
