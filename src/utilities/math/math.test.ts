import {MeanRms, minMaxArray} from "./math";

describe("minMaxArray", () => {
    test("ignores NaN and infinities while retaining finite values", () => {
        expect(minMaxArray([NaN, Infinity, -Infinity, 4, -2])).toEqual({minVal: -2, maxVal: 4});
    });

    test("returns NaN bounds when every value is non-finite", () => {
        expect(minMaxArray([NaN, Infinity, -Infinity])).toEqual({minVal: NaN, maxVal: NaN});
    });

    test("returns NaN bounds for empty input", () => {
        expect(minMaxArray([])).toEqual({minVal: NaN, maxVal: NaN});
    });

    test("handles a single finite value among invalid values", () => {
        expect(minMaxArray([Infinity, 7, NaN])).toEqual({minVal: 7, maxVal: 7});
    });
});

describe("MeanRms", () => {
    const resultOf = (values: number[]) => {
        const meanRms = new MeanRms();
        values.forEach(value => meanRms.add(value));
        return meanRms.result;
    };

    test("gives the mean and the RMS around it", () => {
        expect(resultOf([1, 2, 3, 4])).toEqual({mean: 2.5, rms: Math.sqrt(1.25)});
        expect(resultOf([])).toBeUndefined();
    });

    test("keeps the RMS of large values that differ little", () => {
        const values = Array.from({length: 1000}, (_, i) => 59000.5 + (i % 2 ? 0.001 : -0.001));
        const result = resultOf(values);
        expect(result?.mean).toBeCloseTo(59000.5, 9);
        expect(result?.rms).toBeCloseTo(0.001, 9);
    });
});
