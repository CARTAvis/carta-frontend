import {rs} from "@rstest/core";
import * as GSL from "gsl_wrapper";

import {SmoothingType} from "enums";

// The stores import each other. This order loads them all.
import "stores";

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
