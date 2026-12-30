import {type Mock, rs} from "@rstest/core";
import * as GSL from "gsl_wrapper";

import {SmoothingType} from "enums";

// The stores import each other. This order loads them all.
import "stores";

import {serveWasmFromDisk} from "../../carta_wasm/loadForTests.testUtils";

import {ProfileSmoothingStore} from "./ProfileSmoothingStore";

describe("ProfileSmoothingStore Gaussian smoothing", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    test.each([1, 1.5, 2, 3, 5, 10, 20])("smooths with a standard deviation of sigma for sigma %s", sigma => {
        const gaussianSmooth = rs.spyOn(GSL, "gaussianSmooth").mockImplementation((y: Float32Array | Float64Array) => new Float64Array(y.length));
        const store = new ProfileSmoothingStore();
        store.setType(SmoothingType.GAUSSIAN);
        store.setGaussianSigma(sigma);

        store.getSmoothingValues([0, 1, 2], new Float64Array(3));

        // GSL weights the samples of the window by exp(-(alpha * distance / half width)^2 / 2).
        const [, kernel, alpha] = gaussianSmooth.mock.calls[0];
        const halfWidth = (kernel - 1) / 2;
        let sum = 0;
        let variance = 0;
        for (let distance = -halfWidth; distance <= halfWidth; distance++) {
            const weight = Math.exp(-0.5 * ((alpha * distance) / halfWidth) ** 2);
            sum += weight;
            variance += weight * distance ** 2;
        }
        expect(kernel % 2).toBe(1);
        expect(Math.sqrt(variance / sum) / sigma).toBeCloseTo(1, 2);
    });
});

describe("ProfileSmoothingStore zoomed even-kernel smoothing", () => {
    let realGsl: typeof GSL;

    beforeAll(async () => {
        serveWasmFromDisk();
        // A path, because the name is a mock in tests
        realGsl = require("../../carta_wasm/gsl_wrapper");
        await require("../../carta_wasm/module").onReady;
    });

    beforeEach(() => {
        rs.spyOn(GSL, "hanningSmooth").mockImplementation((y, kernelSize) => realGsl.hanningSmooth(y, kernelSize));
        rs.spyOn(GSL, "boxcarSmooth").mockImplementation((y, kernelSize) => realGsl.boxcarSmooth(y, kernelSize));
        rs.spyOn(GSL, "savitzkyGolaySmooth").mockImplementation((x, y, kernelSize, order) => realGsl.savitzkyGolaySmooth(x, y, kernelSize, order));
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("matches full-profile Hanning smoothing for even kernel on interior and 1-channel zooms", () => {
        const x = Array.from({length: 100}, (_, i) => i);
        const y = Float64Array.from({length: 100}, (_, i) => i + 1);
        const store = new ProfileSmoothingStore();
        store.setType(SmoothingType.HANNING);
        store.setHanningSize(6);

        const full = store.getSmoothingValues(x, y).y!;
        const zoomed = store.getSmoothingValues(x, y, 20, 30).y!;
        expect(Array.from(zoomed)).toHaveLength(11);
        expect(zoomed.every(Number.isFinite)).toBe(true);
        for (let i = 0; i < zoomed.length; i++) {
            expect(zoomed[i]).toBeCloseTo(full[20 + i], 12);
        }

        const single = store.getSmoothingValues(x, y, 20, 20).y!;
        expect(Array.from(single)).toHaveLength(1);
        expect(Number.isFinite(single[0])).toBe(true);
        expect(single[0]).toBeCloseTo(full[20], 12);
    });

    test("preserves NaN edges on Hanning even-kernel zoom starting at channel 0", () => {
        const x = Array.from({length: 100}, (_, i) => i);
        const y = Float64Array.from({length: 100}, (_, i) => i + 1);
        const store = new ProfileSmoothingStore();
        store.setType(SmoothingType.HANNING);
        store.setHanningSize(6);

        const full = store.getSmoothingValues(x, y).y!;
        const edge = store.getSmoothingValues(x, y, 0, 10).y!;
        expect(Array.from(edge.slice(0, 3))).toEqual([NaN, NaN, NaN]);
        for (let i = 3; i < edge.length; i++) {
            expect(edge[i]).toBeCloseTo(full[i], 12);
        }
    });

    test("keeps Boxcar even-kernel asymmetric padding matching full profile", () => {
        const x = Array.from({length: 100}, (_, i) => i);
        const y = Float64Array.from({length: 100}, (_, i) => i + 1);
        const store = new ProfileSmoothingStore();
        store.setType(SmoothingType.BOXCAR);
        store.setBoxcarSize(4);

        const full = store.getSmoothingValues(x, y).y!;
        const zoomed = store.getSmoothingValues(x, y, 20, 30).y!;
        expect(zoomed.every(Number.isFinite)).toBe(true);
        for (let i = 0; i < zoomed.length; i++) {
            expect(zoomed[i]).toBeCloseTo(full[20 + i], 12);
        }

        const single = store.getSmoothingValues(x, y, 20, 20).y!;
        expect(Number.isFinite(single[0])).toBe(true);
        expect(single[0]).toBeCloseTo(full[20], 12);
    });

    test.each([5, 6])("matches full-profile Savitzky-Golay smoothing for kernel %s on interior, edge, and 1-channel zooms with non-uniform x", kernelSize => {
        const halfWidth = Math.floor(kernelSize / 2);
        const x = Array.from({length: 100}, (_, i) => i * 1.5 + 0.1 * (i % 3));
        const y = Float64Array.from({length: 100}, (_, i) => 0.01 * i * i + 0.5 * i + 1);
        const store = new ProfileSmoothingStore();
        store.setType(SmoothingType.SAVITZKY_GOLAY);
        store.setSavitzkyGolaySize(kernelSize);
        store.setSavitzkyGolayOrder(2);

        const full = store.getSmoothingValues(x, y).y!;
        const zoomed = store.getSmoothingValues(x, y, 20, 30).y!;
        expect(Array.from(zoomed)).toHaveLength(11);
        expect(zoomed.every(Number.isFinite)).toBe(true);
        for (let i = 0; i < zoomed.length; i++) {
            expect(zoomed[i]).toBeCloseTo(full[20 + i], 9);
        }

        const single = store.getSmoothingValues(x, y, 20, 20).y!;
        expect(Array.from(single)).toHaveLength(1);
        expect(Number.isFinite(single[0])).toBe(true);
        expect(single[0]).toBeCloseTo(full[20], 9);

        const leftEdge = store.getSmoothingValues(x, y, 0, 10).y!;
        expect(Array.from(leftEdge.slice(0, halfWidth))).toEqual(Array(halfWidth).fill(NaN));
        for (let i = halfWidth; i < leftEdge.length; i++) {
            expect(leftEdge[i]).toBeCloseTo(full[i], 9);
        }

        const rightEdgeStart = 100 - halfWidth;
        const rightEdge = store.getSmoothingValues(x, y, rightEdgeStart, 99).y!;
        expect(Array.from(rightEdge)).toEqual(Array(halfWidth).fill(NaN));

        const singleRightEdge = store.getSmoothingValues(x, y, 99, 99).y!;
        expect(Array.from(singleRightEdge)).toEqual([NaN]);
    });
});

describe("ProfileSmoothingStore", () => {
    test("smooths a zoomed range with the x and y values of the same samples", () => {
        const smooth = GSL.savitzkyGolaySmooth as Mock;
        smooth.mockClear();
        smooth.mockImplementationOnce((_x: number[], y: Float64Array) => y);
        const store = new ProfileSmoothingStore();
        store.setType(SmoothingType.SAVITZKY_GOLAY);
        store.setSavitzkyGolaySize(5);
        const x = Array.from({length: 20}, (_value, index) => 100 + index);
        const y = Float64Array.from(x, value => value * 10);

        const result = store.getSmoothingValues(x, y, 15, 19);

        const [xIn, yIn] = smooth.mock.calls[0];
        expect(xIn).toEqual([113, 114, 115, 116, 117, 118, 119]);
        expect(Array.from(yIn as Float64Array)).toEqual([1130, 1140, 1150, 1160, 1170, 1180, 1190]);
        expect(result.x).toEqual([115, 116, 117, 118, 119]);
        expect(Array.from(result.y ?? [])).toEqual([1150, 1160, 1170, 1180, 1190]);
    });
});
