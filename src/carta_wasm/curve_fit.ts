import {copyOf, withArrays} from "./module";

/** The places are the numbers of the models in the module. */
const MODELS = ["constant", "line", "polynomial", "gaussian", "exponential", "flare", "power-law", "broken-power-law", "bazin", "villar", "sine", "transit"] as const;

export type CurveModel = (typeof MODELS)[number];

/** The numbers of each time in `CurveFitRequest.measured` */
export const NUMBERS_PER_TIME = 5;

export interface CurveFitRequest {
    model: CurveModel;
    /** Of a polynomial, or the number of terms of a sine */
    degree: number;
    /**
     * For each time: the time in days, the value, its error or 0 for a method without errors, the error of the calibration as a part of the
     * value, and a number that is the same for values with the same error of the calibration
     */
    measured: Float64Array;
    /** When the time of a power law is 0, in days. Other models have none. */
    start?: number;
    /** The time that a line, a polynomial, an exponential or a sine counts from, and when a power law has its amplitude. Undefined for an automatic one */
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
    /** As in the request */
    start?: number;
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
    /** The highest value of a transient is outside of the data, or it only falls. */
    hasNoPeak: boolean;
    /** Few times are before the peak of a transient. */
    isRiseUncertain: boolean;
    isPlateauUncertain: boolean;
    /** Few times are on one side of the break of a power law. */
    isBreakUncertain: boolean;
    /** The data cover fewer than two cycles of a model that repeats. */
    hasFewCycles: boolean;
    /** More than 0.3 of the cycle of a sine has no times. */
    hasGapInPhase: boolean;
}

/** Why there is no fit */
export type CurveFitRefusal = {refusal: "few-times"; least: number} | {refusal: "degree" | "input"};

export type CurveFitAnswer = CurveFitResult | CurveFitRefusal;

/** The place of the first parameter in the result of the module */
const FIRST_PARAMETER = 11;

/** Fits a model to a light curve. It can take a second for many points, so the page calls it in a worker. */
export function fitCurve({model, degree, measured, start, reference, starts}: CurveFitRequest): CurveFitAnswer {
    const startNumbers = Float64Array.from(starts.flatMap(({value, isFixed}) => [value ?? NaN, isFixed ? 1 : 0]));
    const numbers = withArrays([measured, startNumbers], (wasm, ...addresses) =>
        copyOf(Float64Array, wasm.curve_fit(addresses[0], measured.length / NUMBERS_PER_TIME, MODELS.indexOf(model), degree, start ?? NaN, reference ?? NaN, addresses[1], starts.length))
    );
    if (numbers[0] === 1) {
        return {refusal: "few-times", least: numbers[1]};
    }
    if (numbers[0] !== 0) {
        return {refusal: numbers[0] === 2 ? "degree" : "input"};
    }
    const [, foundReference, chiSquared, count, freeCount, chance, errorScale, bic, hasConverged, notes, parameterCount] = numbers;
    const hasNote = (place: number) => !!((notes >> place) & 1);
    const fitted = Array.from({length: (numbers.length - FIRST_PARAMETER) / 3}, (_, i): FittedNumber => {
        const [value, error, state] = numbers.subarray(FIRST_PARAMETER + 3 * i);
        return {value, error: isNaN(error) ? undefined : error, state: state === 1 ? "fixed" : state === 2 ? "limit" : "free"};
    });
    return {
        parameters: fitted.slice(0, parameterCount),
        derived: fitted.slice(parameterCount),
        reference: foundReference,
        start,
        chiSquared,
        count,
        freeCount,
        chance: isNaN(chance) ? undefined : chance,
        errorScale,
        bic,
        hasConverged: !!hasConverged,
        isNarrow: hasNote(0),
        isNearlyStraight: hasNote(1),
        isRiseUnresolved: hasNote(2),
        hasNoPeak: hasNote(3),
        isRiseUncertain: hasNote(4),
        isPlateauUncertain: hasNote(5),
        isBreakUncertain: hasNote(6),
        hasFewCycles: hasNote(7),
        hasGapInPhase: hasNote(8)
    };
}

/** The values of a fitted model at some times */
export function curveValues(model: CurveModel, degree: number, {parameters, start, reference}: Pick<CurveFitResult, "parameters" | "start" | "reference">, times: Float64Array): Float64Array {
    return withArrays([times, Float64Array.from(parameters, ({value}) => value)], (wasm, ...addresses) =>
        copyOf(Float64Array, wasm.curve_values(addresses[0], times.length, MODELS.indexOf(model), degree, start ?? NaN, reference, addresses[1], parameters.length))
    );
}
