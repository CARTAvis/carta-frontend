import {ClipRule, FrameScaling} from "enums";

import {getClipByRule, isClipRule} from "./clipRules";

/** Noise with a standard deviation of 1 around 100 */
const NOISE = {median: 100, q1: 100 - 0.6745};

describe("getClipByRule", () => {
    test("shows bright sources and the noise with an asinh scaling", () => {
        const clip = getClipByRule(ClipRule.AUTO, {...NOISE, min: 95, max: 1097});
        expect(clip).toMatchObject({scaling: FrameScaling.ASINH, max: 1097});
        expect(clip?.min).toBeCloseTo(97);
        expect(clip?.alpha).toBeCloseTo(0.003);
    });

    test("is linear up to the highest value when nothing is bright", () => {
        const clip = getClipByRule(ClipRule.AUTO, {...NOISE, min: 99, max: 109});
        expect(clip).toEqual({scaling: FrameScaling.LINEAR, min: 99, max: 109});
    });

    test("is linear and symmetric when both signs are bright", () => {
        expect(getClipByRule(ClipRule.AUTO, {...NOISE, min: 0, max: 250})).toEqual({scaling: FrameScaling.LINEAR, min: -50, max: 250});
        expect(getClipByRule(ClipRule.AUTO, {...NOISE, min: 50, max: 1000})?.scaling).toBe(FrameScaling.ASINH);
    });

    test("is linear from the lowest value when only negative values are bright", () => {
        expect(getClipByRule(ClipRule.AUTO, {...NOISE, min: 0, max: 104})).toEqual({scaling: FrameScaling.LINEAR, min: 0, max: 104});
    });

    test("zscale is linear around the median, and stays in the range of the values", () => {
        const clip = getClipByRule(ClipRule.ZSCALE, {...NOISE, min: 0, max: 5000});
        expect(clip?.scaling).toBe(FrameScaling.LINEAR);
        expect(clip?.min).toBeCloseTo(97);
        expect(clip?.max).toBeCloseTo(106.8);
        expect(getClipByRule(ClipRule.ZSCALE, {...NOISE, min: 99, max: 101})).toEqual({scaling: FrameScaling.LINEAR, min: 99, max: 101});
    });

    test.each([
        ["half of the pixels have the same value", {min: 0, max: 5, median: 0, q1: 0}],
        ["all pixels have the same value", {min: 3, max: 3, median: 3, q1: 3}],
        ["there are no pixels", {min: NaN, max: NaN, median: NaN, q1: NaN}],
        ["a value is infinite", {min: 0, max: Infinity, median: 1, q1: 0}]
    ])("gives nothing when %s", (_, values) => {
        expect(getClipByRule(ClipRule.AUTO, values)).toBeUndefined();
        expect(getClipByRule(ClipRule.ZSCALE, values)).toBeUndefined();
    });

    test("knows its rules", () => {
        expect(["auto", "zscale", "percentile", null, 99.9].map(isClipRule)).toEqual([true, true, false, false, false]);
    });
});
