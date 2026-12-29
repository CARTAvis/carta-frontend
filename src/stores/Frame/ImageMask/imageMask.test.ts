import type {FrameStore} from "stores/Frame";
import {maskRangeMessageOf} from "stores/ImageGeneration/ImageSelections";

import "stores";

import {describeMask, maskProblemOf} from "./imageMask";

const FRAME = {frameInfo: {fileInfoExtended: {stokes: 4}}} as FrameStore;

describe("a mask by value", () => {
    test.each([
        [{}, "at least one"],
        [{min: NaN}, "must be a number"],
        [{min: 2, max: 1}, "must not be larger"],
        [{min: 1, max: 1}, undefined],
        [{max: 0}, undefined]
    ])("%j has the problem: %s", (range, problem) => {
        if (problem) {
            expect(maskProblemOf(range)).toContain(problem);
        } else {
            expect(maskProblemOf(range)).toBeUndefined();
        }
    });

    test.each([
        [{min: 0.1}, "below 0.1 Jy", "0.1 Jy and above"],
        [{max: 3}, "above 3 Jy", "3 Jy and below"],
        [{min: 0.1, max: 3}, "outside 0.1 – 3 Jy", "from 0.1 to 3 Jy"]
    ])("%j says what it hides", (range, outside, inside) => {
        expect(describeMask({stokes: 0, isInsideHidden: false, ...range}, "Jy")).toBe(outside);
        expect(describeMask({stokes: 0, isInsideHidden: true, ...range}, "Jy")).toBe(inside);
    });

    test("names a stored and a computed Stokes for the backend, and leaves out a missing limit", () => {
        expect(maskRangeMessageOf(FRAME, {stokes: 2, min: 0, isInsideHidden: false})).toEqual({stokes: {index: 2}, min: 0, isInsideHidden: false});
        expect(maskRangeMessageOf(FRAME, {stokes: 14, max: 1, isInsideHidden: true})).toEqual({stokes: {computed: 14}, max: 1, isInsideHidden: true});
    });
});
