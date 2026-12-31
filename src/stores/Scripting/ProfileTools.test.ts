import {type rs} from "@rstest/core";
import * as GSL from "gsl_wrapper";

import {FittingContinuum, FittingFunction} from "enums";

// Load the stores, as the app does, before the scripting tools import single stores.
import "stores";

import {fitProfile, smoothProfile} from "./ProfileTools";

const MOCK_GSL = GSL as unknown as {fitting: ReturnType<typeof rs.fn>; hanningSmooth: ReturnType<typeof rs.fn>; binning: ReturnType<typeof rs.fn>};

/** A Gaussian line of amplitude 2 at x = 5 with a FWHM of 2, on a continuum of 1. */
function lineProfile() {
    const x = Array.from({length: 21}, (_, i) => i * 0.5);
    const y = x.map(xi => 1 + 2 * Math.exp((-4 * Math.LN2 * (xi - 5) ** 2) / 4));
    return {x, y};
}

describe("smoothProfile", () => {
    test("smooths with the parameters of the method, and returns plain numbers", () => {
        MOCK_GSL.hanningSmooth.mockReturnValueOnce(new Float64Array([1, NaN, 3]));

        const result = smoothProfile({x: [1, 2, 3], y: [1, null, 3]}, {method: "hanning", hanningSize: 5, boxcarSize: 9});

        const [y, size] = MOCK_GSL.hanningSmooth.mock.calls.at(-1);
        expect(Array.from(y)).toEqual([1, NaN, 3]);
        expect(size).toBe(5);
        expect(result).toEqual({x: [1, 2, 3], y: [1, null, 3], settings: {method: "hanning", hanningSize: 5}});
    });

    test("bins x and y", () => {
        MOCK_GSL.binning.mockReturnValueOnce(new Float64Array([1.5])).mockReturnValueOnce(new Float64Array([2.5]));

        expect(smoothProfile({x: [1, 2], y: [2, 3]}, {method: "binning"})).toEqual({x: [1.5], y: [2.5], settings: {method: "binning", binWidth: 2}});
    });

    test("refuses a method, parameters and profiles that are not valid", () => {
        const profile = {x: [1, 2, 3], y: [1, 2, 3]};
        expect(() => smoothProfile(profile, {method: "median"})).toThrow("[invalid_settings] The method must be");
        expect(() => smoothProfile(profile, {method: "hanning", hanningSize: 4})).toThrow("[invalid_settings] hanningSize must be an odd whole number of at least 3");
        expect(() => smoothProfile(profile, {method: "boxcar", boxcarSize: 1})).toThrow("[invalid_settings] boxcarSize");
        expect(() => smoothProfile(profile, {method: "gaussian", gaussianSigma: 0.5})).toThrow("[invalid_settings] gaussianSigma");
        expect(() => smoothProfile(profile, {method: "savitzkyGolay", savitzkyGolayOrder: 5})).toThrow("[invalid_settings] savitzkyGolayOrder must be from 0 to 4");
        expect(() => smoothProfile({x: [1, 2], y: [1]}, {method: "boxcar"})).toThrow("[invalid_settings] Give the profile as {x, y}");
        expect(() => smoothProfile({x: [1, NaN], y: [1, 2]}, {method: "boxcar"})).toThrow("[invalid_settings] Every x value");
    });
});

describe("fitProfile", () => {
    beforeEach(() => {
        MOCK_GSL.fitting.mockClear();
    });

    test("passes the components and the continuum to the fit as the Spectral Profiler does, and returns the values with errors and units", () => {
        MOCK_GSL.fitting.mockReturnValueOnce({
            yIntercept: 1,
            yInterceptError: 0.1,
            slope: 0,
            slopeError: NaN,
            center: new Float64Array([5, 0.01]),
            amp: new Float64Array([2, 0.02]),
            fwhm: new Float64Array([2, 0.03]),
            integral: new Float64Array([4.26, 0.04]),
            residual: new Float64Array([0, 0, 0]),
            log: "Center @xUnit, Amplitude @yUnit, Integral @integralUnit"
        });

        const result = fitProfile({x: [4, 5, 6], y: [2, 3, 2]}, {function: "gaussian", components: [{center: 5, amplitude: 1.5, fwhm: 1, fixedFwhm: true}], continuum: {order: "constant", yIntercept: 1}, xUnit: "km/s", yUnit: "Jy/beam"});

        const [functionType, x, y, inputs, locked, orderInputs, lockedOrders] = MOCK_GSL.fitting.mock.calls[0];
        expect(functionType).toBe(FittingFunction.GAUSSIAN);
        expect(x).toEqual([4, 5, 6]);
        expect(Array.from(y)).toEqual([2, 3, 2]);
        expect(inputs).toEqual([1.5, 5, 1]);
        expect(locked).toEqual([0, 0, 1]);
        expect(orderInputs).toEqual([1, 0]);
        expect(lockedOrders).toEqual([0, 1]);
        expect(result).toMatchObject({
            function: "gaussian",
            components: [{center: 5, centerError: 0.01, amplitude: 2, amplitudeError: 0.02, fwhm: 2, fwhmError: 0.03, integral: 4.26, integralError: 0.04}],
            continuum: {order: "constant", yIntercept: 1, yInterceptError: 0.1, slope: 0, slopeError: null},
            units: {center: "km/s", amplitude: "Jy/beam", fwhm: "km/s", integral: "Jy/beam * km/s", yIntercept: "Jy/beam", slope: "Jy/beam / km/s"},
            detectedComponents: null,
            x: [4, 5, 6],
            residual: [0, 0, 0],
            log: "Center (km/s), Amplitude (Jy/beam), Integral (Jy/beam * km/s)"
        });
        expect(result.model[1]).toBeCloseTo(3);
        expect(result.model[0]).toBeCloseTo(2);
        expect(JSON.parse(JSON.stringify(result))).toEqual(result);
    });

    test("fits only the range, and guesses the components with auto detection", () => {
        const profile = lineProfile();

        const result = fitProfile(profile, {autoDetect: {withContinuum: true}, function: "lorentzian", range: [2, 8]});

        const [functionType, x, , inputs, , orderInputs] = MOCK_GSL.fitting.mock.calls[0];
        expect(functionType).toBe(FittingFunction.LORENTZIAN);
        expect(x[0]).toBe(2);
        expect(x.at(-1)).toBe(8);
        expect(result.detectedComponents).toBe(1);
        expect(inputs).toHaveLength(3);
        expect(inputs[1]).toBeCloseTo(5, 0);
        expect(result.continuum.order).not.toBe("none");
        expect(orderInputs[0]).toBeGreaterThan(0.5);
        expect(result.initialComponents).toHaveLength(1);
    });

    test("keeps the given continuum when auto detection does not guess it", () => {
        fitProfile(lineProfile(), {autoDetect: true, continuum: {order: "linear", yIntercept: 1, slope: 0, fixedSlope: true}});

        const [, , , , , orderInputs, lockedOrders] = MOCK_GSL.fitting.mock.calls[0];
        expect(orderInputs).toEqual([1, 0]);
        expect(lockedOrders).toEqual([0, 1]);
        expect(FittingContinuum.FIRST_ORDER).toBe(1);
    });

    test("refuses settings that are not valid, and reports when auto detection finds nothing", () => {
        const profile = {x: [1, 2, 3], y: [1, 2, 3]};
        const component = {center: 2, amplitude: 1, fwhm: 1};
        expect(() => fitProfile(profile, {})).toThrow("[invalid_settings] Give either the components or autoDetect");
        expect(() => fitProfile(profile, {components: [component], autoDetect: true})).toThrow("[invalid_settings] Give either the components or autoDetect");
        expect(() => fitProfile(profile, {components: [component], function: "voigt"})).toThrow("[invalid_settings] The function must be gaussian or lorentzian");
        expect(() => fitProfile(profile, {components: [component], continuum: {order: "quadratic"}})).toThrow("[invalid_settings] The continuum order");
        expect(() => fitProfile(profile, {components: [{...component, amplitude: 0}]})).toThrow("[invalid_settings] Each component needs");
        expect(() => fitProfile(profile, {components: [{...component, fixedCenter: true, fixedAmplitude: true, fixedFwhm: true}]})).toThrow("[invalid_settings] Each component needs");
        expect(() => fitProfile(profile, {components: [component], range: [5, 9]})).toThrow("[invalid_settings] The range has fewer than 3 values");
        expect(() => fitProfile({x: [1, 2, 3, 4, 5, 6], y: [1, 1, 1, 1, 1, 1]}, {autoDetect: {withContinuum: true}})).toThrow("[fit_failed] Auto detection found no component");
        expect(MOCK_GSL.fitting).not.toHaveBeenCalled();
    });

    test("leaves out the samples without a value, and refuses fewer samples than free parameters", () => {
        const component = {center: 2, amplitude: 1, fwhm: 1};
        fitProfile({x: [1, 2, 3, 4], y: [1, null, 3, 4]}, {components: [component]});
        const [, x, y] = MOCK_GSL.fitting.mock.calls[0];
        expect(x).toEqual([1, 3, 4]);
        expect(Array.from(y)).toEqual([1, 3, 4]);

        MOCK_GSL.fitting.mockClear();
        expect(() => fitProfile({x: [1, 2, 3, 4], y: [1, null, 3, 4]}, {components: [component], continuum: {order: "constant"}})).toThrow("[invalid_settings] The fit has 4 free parameters, but the profile has only 3 values to fit");
        expect(MOCK_GSL.fitting).not.toHaveBeenCalled();
    });

    test("reports a fit that fails", () => {
        MOCK_GSL.fitting.mockImplementationOnce(() => {
            throw new Error("singular matrix");
        });
        expect(() => fitProfile({x: [1, 2, 3], y: [1, 2, 1]}, {components: [{center: 2, amplitude: 1, fwhm: 1}]})).toThrow("[fit_failed] The fit failed: singular matrix");
    });
});
