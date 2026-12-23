import {FrameScaling} from "enums";

import {findAutoScaling} from "./autoScaling";
import {getScalingParameterConfig} from "./scaling";

function createHistogram(bins: number[], binWidth: number = 0.1, firstBinCenter: number = 0.05) {
    return {bins, binWidth, firstBinCenter};
}

/** The fraction of the pixels below a value that lies on a bin edge or inside a bin. */
function getFractionBelow({bins, binWidth, firstBinCenter}: ReturnType<typeof createHistogram>, value: number): number {
    const position = (value - firstBinCenter) / binWidth + 0.5;
    const total = bins.reduce((sum, count) => sum + count, 0);
    return bins.reduce((sum, count, i) => sum + count * Math.min(Math.max(position - i, 0), 1), 0) / total;
}

describe("findAutoScaling", () => {
    // A faint background with a long bright tail
    const highDynamicRange = createHistogram(Array.from({length: 1000}, (_, i) => Math.round(1e6 * Math.exp(-(((i - 20) / 8) ** 2)) + 1e5 / (i + 1))));

    test("picks a strong stretch for a faint background with a bright tail", () => {
        const result = findAutoScaling(highDynamicRange)!;
        expect(result.scaling).toBe(FrameScaling.ASINH);
        expect(result.alpha).toBeLessThan(0.1);
    });

    test("does not stretch faint values when most pixels are bright", () => {
        // The faint half lies in the upper part of the range, which a concave stretch compresses
        const bins = Array.from({length: 1000}, (_, i) => (i < 500 ? 0 : 4));
        bins[0] = 3;
        const result = findAutoScaling(createHistogram(bins))!;
        expect(result.scaling).toBe(FrameScaling.LINEAR);
        expect(result.alpha).toBeUndefined();
    });

    test("reaches a very small alpha for a very high dynamic range", () => {
        // Almost all pixels are in the first of many bins, and enough are bright to keep the maximum high
        const bins = new Array<number>(10000).fill(0);
        bins[0] = 1e8;
        bins[9999] = 1e6;
        const {scaling, alpha} = findAutoScaling(createHistogram(bins))!;
        expect(scaling).toBe(FrameScaling.ASINH);
        expect(alpha).toBeLessThan(1e-4);
        expect(alpha).toBeGreaterThanOrEqual(getScalingParameterConfig(scaling)!.min);
    });

    test("clips at most 0.1% of the pixels at each end", () => {
        const {min, max} = findAutoScaling(highDynamicRange)!;
        expect(getFractionBelow(highDynamicRange, min)).toBeLessThanOrEqual(0.001 + 1e-9);
        expect(getFractionBelow(highDynamicRange, max)).toBeGreaterThanOrEqual(0.999 - 1e-9);
        expect(max).toBeGreaterThan(min);
    });

    test("keeps the parameter within the supported bounds", () => {
        const {scaling, alpha} = findAutoScaling(highDynamicRange)!;
        const config = getScalingParameterConfig(scaling)!;
        expect(alpha).toBeGreaterThanOrEqual(config.min);
        expect(alpha).toBeLessThanOrEqual(config.max);
    });

    test("scales the range with the data and keeps the same stretch", () => {
        const result = findAutoScaling(highDynamicRange)!;
        const scaled = findAutoScaling(createHistogram(highDynamicRange.bins, 1e-7, 0.5e-7))!;
        expect(scaled.scaling).toBe(result.scaling);
        expect(scaled.alpha! / result.alpha!).toBeCloseTo(1, 1);
        expect(scaled.max / result.max).toBeCloseTo(1e-6, 8);
    });

    test("handles a histogram with a single populated bin", () => {
        const result = findAutoScaling(createHistogram([0, 0, 10, 0]))!;
        expect(result.min).toBeGreaterThanOrEqual(0.2);
        expect(result.max).toBeLessThanOrEqual(0.3 + 1e-12);
        expect(result.max).toBeGreaterThan(result.min);
    });

    test.each([
        ["no histogram", undefined],
        ["no bins", createHistogram([])],
        ["empty bins", createHistogram([0, 0, 0])],
        ["a zero bin width", createHistogram([1, 2, 3], 0)],
        ["a non-finite bin center", createHistogram([1, 2, 3], 0.1, NaN)]
    ])("returns null for %s", (_, histogram) => {
        expect(findAutoScaling(histogram)).toBeNull();
    });
});
