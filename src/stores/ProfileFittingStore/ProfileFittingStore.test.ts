import {rs} from "@rstest/core";
import * as GSL from "gsl_wrapper";

import {AppToaster} from "components/Shared";
import type {SpectralProfileWidgetStore} from "stores/Widgets";

import "stores";

import {FittingContinuum} from "../../enums";

import {ProfileFittingStore} from "./ProfileFittingStore";

describe("ProfileFittingStore samples", () => {
    const createStore = (y: number[]) => {
        const fittingData = {x: y.map((_value, index) => 10 + index), y: Float64Array.from(y)};
        return new ProfileFittingStore({plotData: {fittingData}} as unknown as SpectralProfileWidgetStore);
    };
    const samples = (store: ProfileFittingStore) => [store.fittingData?.x, Array.from(store.fittingData?.y ?? [])];

    test("keeps every sample that has a value", () => {
        expect(samples(createStore([1, 2, 3]))).toEqual([
            [10, 11, 12],
            [1, 2, 3]
        ]);
        // blank channels at the start only, inside the profile, and at both ends as smoothing leaves them
        expect(samples(createStore([NaN, NaN, 3, 4, 5]))).toEqual([
            [12, 13, 14],
            [3, 4, 5]
        ]);
        expect(samples(createStore([1, NaN, 3, Infinity, 5]))).toEqual([
            [10, 12, 14],
            [1, 3, 5]
        ]);
        expect(samples(createStore([NaN, 2, 3, NaN]))).toEqual([
            [11, 12],
            [2, 3]
        ]);
    });

    test("is not ready to fit with fewer samples than free parameters", () => {
        const store = createStore([1, NaN, 3, 4]);
        store.components[0].setAmp(1);
        store.components[0].setCenter(11);
        store.components[0].setFwhm(1);
        expect(store.isReadyToFit).toBe(true);

        store.setContinuum(FittingContinuum.ZEROTH_ORDER);
        expect(store.isReadyToFit).toBe(false);

        store.setLockedYIntercept(true);
        expect(store.isReadyToFit).toBe(true);
    });

    test("says that a fit failed, and keeps no result", () => {
        const fittingData = {x: [10, 11, 12, 13], y: Float64Array.of(1, 2, 3, 4)};
        const store = new ProfileFittingStore({plotData: {fittingData}, effectiveFrame: {}} as unknown as SpectralProfileWidgetStore);
        store.setHasResult(true);
        const show = rs.spyOn(AppToaster, "show").mockReturnValue("");
        rs.spyOn(GSL, "fitting").mockImplementation(() => {
            throw new Error("The data allow no fit");
        });
        store.fitData();
        expect(store.hasResult).toBe(false);
        expect(show).toHaveBeenCalledWith(expect.objectContaining({message: "The fit failed: The data allow no fit."}));
        rs.restoreAllMocks();
    });
});
