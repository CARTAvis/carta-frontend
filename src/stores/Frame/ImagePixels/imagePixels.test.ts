import type {FrameStore} from "stores/Frame";

import {isSamePlane, PixelsOfImage} from "./imagePixels";

describe("the pixels of an image", () => {
    const mask = {stokes: 0, min: 1, isInsideHidden: false};
    const state = {masks: [mask], axisPositions: new Map([[3, 1]])};

    test("are the same object for the same content, and have a number of their own", () => {
        const frame = {} as FrameStore;
        const ofFile = new PixelsOfImage(frame);
        const pixels = ofFile.of(state);
        expect(pixels).toMatchObject(state);
        expect(ofFile.of({masks: [{...mask}], axisPositions: new Map([[3, 1]])})).toBe(pixels);
        const others = [
            {...state, masks: []},
            {...state, masks: [{...mask, isInsideHidden: true}]},
            {...state, masks: [{...mask, min: undefined, max: 1}]},
            // The backend refuses these. JSON would write all of them as null.
            {...state, masks: [{...mask, min: -Infinity, max: 1}]},
            {...state, masks: [{...mask, min: Infinity, max: 1}]},
            {...state, masks: [{...mask, min: NaN, max: 1}]},
            {...state, axisPositions: new Map([[3, 2]])}
        ].map(other => ofFile.of(other));
        // Another image, and another version of the file
        others.push(new PixelsOfImage({} as FrameStore).of(state), new PixelsOfImage(frame).of(state));
        expect(new Set([pixels, ...others].map(({tag}) => tag)).size).toBe(10);
        expect(isSamePlane({channel: 1, stokes: 0, pixels}, {channel: 1, stokes: 0, pixels})).toBe(true);
        expect(isSamePlane({channel: 1, stokes: 0, pixels}, {channel: 1, stokes: 0, pixels: others[0]})).toBe(false);
    });
});
