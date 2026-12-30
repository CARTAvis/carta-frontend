import {histogramOf} from "./histogram";

test("the standard deviation of equal pixels is 0, whatever the rounding left", () => {
    expect(histogramOf({bins: [3], statistics: {validPixelCount: 3, sum: 0.3, squares: 1e-20, min: 0.1, max: 0.1}}).stdDev).toBe(0);
});

describe("histogramOf", () => {
    test("adds the mean and the standard deviation to the bins", () => {
        const bins = [3_000_000_000, 1];
        expect(histogramOf({bins, binWidth: 0.5, firstBinCenter: 1, statistics: {validPixelCount: 5, sum: 10, squares: 16}})).toEqual({numBins: 2, bins, binWidth: 0.5, firstBinCenter: 1, mean: 2, stdDev: 2});
    });

    test("has no standard deviation for one pixel, and nothing for none", () => {
        expect(histogramOf({bins: [1], statistics: {validPixelCount: 1, sum: 4, squares: 0}})).toMatchObject({mean: 4, stdDev: NaN});
        expect(histogramOf({bins: [], statistics: {}})).toMatchObject({mean: NaN, stdDev: NaN});
    });

    test("has the quartiles only if the backend sent both", () => {
        expect(histogramOf({bins: [1], median: 2, q1: 0}).quartiles).toEqual({median: 2, q1: 0});
        expect(histogramOf({bins: [1], median: 2})).not.toHaveProperty("quartiles");
    });
});
