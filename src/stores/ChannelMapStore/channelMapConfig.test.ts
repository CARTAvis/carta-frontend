import {rs} from "@rstest/core";
import {observable} from "mobx";

import {ImageType} from "enums";
import {type WorkspaceChannelMap} from "models";
import {AppStore} from "stores";

import {captureChannelMap, restoreChannelMap} from "./channelMapConfig";
import {ChannelMapStore} from "./ChannelMapStore";

const SAVED: WorkspaceChannelMap = {
    enabled: true,
    columns: 3,
    rows: 1,
    startChannel: 4,
    channelStep: 2,
    labels: {channel: true, frequency: true, velocity: false, frequencyUnit: false, velocityUnit: true, font: 2, fontSize: 20, customColor: true, color: "#ff0000"}
};

describe("the channel map of a workspace", () => {
    /** A map over an image with some channels, or without an image */
    function createMap(depth?: number): ChannelMapStore {
        const frame = {filename: "cube.fits", frameInfo: {fileInfoExtended: {depth}}, chosen: {channel: 4, stokes: 0}, setChannel: rs.fn(), mapLines: {clear: rs.fn()}};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            animatorStore: {stopAnimation: rs.fn()},
            frames: [],
            imageViewConfigStore: observable({visibleImages: depth ? [{type: ImageType.FRAME, store: frame}] : []}, {}, {deep: false})
        } as unknown as AppStore);
        const map = new ChannelMapStore();
        map.setChannelMapEnabled(false);
        return map;
    }

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("comes back as it was saved", () => {
        const map = createMap(12);
        expect(restoreChannelMap(map, SAVED)).toEqual([]);
        expect(map.channelArray).toEqual([4, 6, 8]);
        expect(captureChannelMap(map)).toEqual(SAVED);
    });

    test("is left out while it is off with its defaults, whatever its first channel is", () => {
        const map = createMap(12);
        map.setStartChannel(4);
        expect(captureChannelMap(map)).toBeUndefined();
        map.setNumRows(3);
        expect(captureChannelMap(map)).toMatchObject({enabled: false, rows: 3});
        expect(captureChannelMap(map)).not.toHaveProperty("startChannel");
    });

    test("is off and has its defaults when the workspace leaves it out", () => {
        const map = createMap(12);
        restoreChannelMap(map, SAVED);
        // The restore turns off the map before it opens the images.
        map.setChannelMapEnabled(false);
        expect(restoreChannelMap(map, undefined)).toEqual([]);
        expect(map.isChannelMapEnabled).toBe(false);
        expect(captureChannelMap(map)).toBeUndefined();
    });

    test("ignores values that no control would set", () => {
        const map = createMap(12);
        const invalid = {enabled: true, columns: 11, rows: 1.5, startChannel: -1, channelStep: 0, labels: {channel: "yes", font: 1000, fontSize: 0, color: ""}};
        expect(restoreChannelMap(map, invalid as never)).toEqual([]);
        expect([map.numColumns, map.numRows, map.channelStep, map.fontSize, map.font, map.shouldShowChannelString]).toEqual([2, 2, 1, 12, 0, false]);
        expect(map.isChannelMapEnabled).toBe(true);
        expect(restoreChannelMap(map, {labels: null} as never)).toEqual([]);
    });

    test("has the nearest channel and step of an image with fewer channels, and says so", () => {
        const map = createMap(3);
        expect(restoreChannelMap(map, {...SAVED, channelStep: 9})).toEqual(["The channel map of cube.fits cannot have a step of 9 channels, so it has a step of 2", "cube.fits has no channel 4, so the channel map starts at channel 2"]);
        expect(map.channelArray).toEqual([2]);
    });

    test("stays off without an image, and keeps its other settings", () => {
        const map = createMap();
        expect(restoreChannelMap(map, SAVED)).toEqual([]);
        expect([map.isChannelMapEnabled, map.numColumns]).toEqual([false, 3]);
    });
});
