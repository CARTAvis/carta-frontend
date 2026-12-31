import {copyOf, withArrays} from "./module";

/** The places are the numbers of the models in the module. */
const MODELS = ["constant", "line", "polynomial", "gaussian", "exponential", "flare"] as const;

export type CurveModel = (typeof MODELS)[number];

/** The numbers of each time in `CurveFitRequest.measured` */
export const NUMBERS_PER_TIME = 5;

export interface CurveFitRequest {
    model: CurveModel;
    /** Of a polynomial */
    degree: number;
    /**
     * For each time: the time in days, the value, its error or 0 for a method without errors, the error of the calibration as a part of the
     * value, and a number that is the same for values with the same error of the calibration
     */
    measured: Float64Array;
    /** The time that a line, a polynomial or an exponential counts from. Undefined for an automatic one */
    reference?: number;
    /** One for each parameter. Without a value, the fit finds where to start. */
    starts: readonly {value?: number; isFixed: boolean}[];
}

export interface FittedNumber {
    value: number;
    /** One standard deviation. Undefined for a parameter that is fixed or at a limit, and if the points do not tell it */
    error?: number;
    state: "free" | "fixed" | "limit";
}

export interface CurveFitResult {
    parameters: FittedNumber[];
    /** What follows from the parameters. A value can be NaN, such as the time of a maximum that is not there. */
    derived: FittedNumber[];
    reference: number;
    chiSquared: number;
    count: number;
    freeCount: number;
    /** The probability that noise gives at least this χ². Undefined without errors */
    chance?: number;
    /** What the errors of the parameters are multiplied by already */
    errorScale: number;
    bic: number;
    hasConverged: boolean;
    isNarrow: boolean;
    isNearlyStraight: boolean;
    isRiseUnresolved: boolean;
}

/** Why there is no fit */
export type CurveFitRefusal = {refusal: "few-times"; least: number} | {refusal: "degree" | "input"};

export type CurveFitAnswer = CurveFitResult | CurveFitRefusal;

/** Fits a model to a light curve. It can take a second for many points, so the page calls it in a worker. */
export function fitCurve({model, degree, measured, reference, starts}: CurveFitRequest): CurveFitAnswer {
    const startNumbers = Float64Array.from(starts.flatMap(({value, isFixed}) => [value ?? NaN, isFixed ? 1 : 0]));
    const numbers = withArrays([measured, startNumbers], (wasm, ...addresses) =>
        copyOf(Float64Array, wasm.curve_fit(addresses[0], measured.length / NUMBERS_PER_TIME, MODELS.indexOf(model), degree, reference ?? NaN, addresses[1], starts.length))
    );
    if (numbers[0] === 1) {
        return {refusal: "few-times", least: numbers[1]};
    }
    if (numbers[0] !== 0) {
        return {refusal: numbers[0] === 2 ? "degree" : "input"};
    }
    const [, foundReference, chiSquared, count, freeCount, chance, errorScale, bic, hasConverged, isNarrow, isNearlyStraight, isRiseUnresolved, parameterCount] = numbers;
    const fitted = Array.from({length: (numbers.length - 13) / 3}, (_, i): FittedNumber => {
        const [value, error, state] = numbers.subarray(13 + 3 * i);
        return {value, error: isNaN(error) ? undefined : error, state: state === 1 ? "fixed" : state === 2 ? "limit" : "free"};
    });
    return {
        parameters: fitted.slice(0, parameterCount),
        derived: fitted.slice(parameterCount),
        reference: foundReference,
        chiSquared,
        count,
        freeCount,
        chance: isNaN(chance) ? undefined : chance,
        errorScale,
        bic,
        hasConverged: !!hasConverged,
        isNarrow: !!isNarrow,
        isNearlyStraight: !!isNearlyStraight,
        isRiseUnresolved: !!isRiseUnresolved
    };
}

/** The values of a fitted model at some times */
export function curveValues(model: CurveModel, degree: number, {parameters, reference}: Pick<CurveFitResult, "parameters" | "reference">, times: Float64Array): Float64Array {
    return withArrays([times, Float64Array.from(parameters, ({value}) => value)], (wasm, ...addresses) =>
        copyOf(Float64Array, wasm.curve_values(addresses[0], times.length, MODELS.indexOf(model), degree, reference, addresses[1], parameters.length))
    );
}
