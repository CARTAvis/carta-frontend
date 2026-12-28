import {MAX_NOISE_REDUCTION, reduceNoise, reduceNoiseInverse, sanitizeNoiseReduction} from "./noiseReduction";

const CURVE = {center: 0.2, width: 0.05};
const VALUES = Array.from({length: 401}, (_, i) => -1 + i / 100);

describe("noise reduction", () => {
    test("reduces values near the background, and hardly changes bright values", () => {
        expect(reduceNoise(0.2, CURVE)).toBe(0.2);
        expect(reduceNoise(0.25, CURVE)).toBeCloseTo(0.225, 10);
        expect(reduceNoise(0.15, CURVE)).toBeCloseTo(0.175, 10);
        expect(reduceNoise(1, CURVE)).toBeGreaterThan(0.99);
    });

    test("keeps the order of the values", () => {
        const reduced = VALUES.map(x => reduceNoise(x, CURVE));
        expect(reduced.every((y, i) => i === 0 || y > reduced[i - 1])).toBe(true);
    });

    test.each([CURVE, {center: 0.001, width: 1e-6}, {center: -3, width: 2}, {center: 0.5, width: 10}])("has an inverse for %o", curve => {
        for (const x of VALUES) {
            expect(reduceNoiseInverse(reduceNoise(x, curve), curve)).toBeCloseTo(x, 7);
        }
    });

    test("does nothing without a curve", () => {
        expect(reduceNoise(0.3, null)).toBe(0.3);
        expect(reduceNoiseInverse(0.3, null)).toBe(0.3);
    });

    test("limits the strength", () => {
        expect([-1, 0, 2.5, 99, Number.NaN, "2", undefined].map(sanitizeNoiseReduction)).toEqual([0, 0, 2.5, MAX_NOISE_REDUCTION, 0, 0, 0]);
    });
});
