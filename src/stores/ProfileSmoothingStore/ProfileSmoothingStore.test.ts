import {type Mock} from "@rstest/core";
import * as GSL from "gsl_wrapper";

import "stores";

import {SmoothingType} from "../../enums";

import {ProfileSmoothingStore} from "./ProfileSmoothingStore";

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
