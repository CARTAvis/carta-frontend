import {copyOf, withArrays} from "./module";

/** The places are the numbers of the models in the module. */
const MODELS = ["constant", "line", "polynomial", "gaussian", "exponential", "flare", "power-law", "broken-power-law", "bazin", "villar", "sine", "transit"] as const;

export type CurveModel = (typeof MODELS)[number];

/** The numbers of each time in `CurveFitRequest.measured` */
export const NUMBERS_PER_TIME = 5;

/** A fit of several bands together */
export interface TogetherRequest {
    /**
     * Whether the bands have the same shape, and linear parameters of their own, such as an amplitude, or all have the same power law, which is multiplied
     * by a power of the frequency
     */
    kind: "bands" | "spectrum";
    /** For each time the number of its band, from 0 without gaps, or its frequency divided by `REFERENCE_GHZ` */
    members: Float64Array;
}

/** A power law of all bands has its amplitude at this frequency. */
export const REFERENCE_GHZ = 100;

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
    /** Undefined for one band */
    together?: TogetherRequest;
    /**
     * One for each parameter. Without a value, the fit finds where to start. With several bands, the linear ones of each band are first, and then the shape. A
     * spectral index is the last one.
     */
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
    /** What follows from the parameters, one band after the other. A value can be NaN, such as the time of a maximum that is not there. */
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
    /** Whether other bands belong to the same fit. Then χ² and the numbers of points and parameters are those of all. */
    isTogether: boolean;
}

/** Why there is no fit */
export type CurveFitRefusal = {refusal: "few-times"; least: number} | {refusal: "degree" | "input"};

export type CurveFitAnswer = CurveFitResult | CurveFitRefusal;

/** The place of the first parameter in the result of the module */
const FIRST_PARAMETER = 11;

/** Fits a model to a light curve. It can take a second for many points, so the page calls it in a worker. */
export function fitCurve({model, degree, measured, start, reference, together, starts}: CurveFitRequest): CurveFitAnswer {
    const startNumbers = Float64Array.from(starts.flatMap(({value, isFixed}) => [value ?? NaN, isFixed ? 1 : 0]));
    const numbers = withArrays([measured, startNumbers, together?.members ?? new Float64Array(1)], (wasm, ...addresses) =>
        copyOf(
            Float64Array,
            wasm.curve_fit(addresses[0], measured.length / NUMBERS_PER_TIME, MODELS.indexOf(model), degree, start ?? NaN, reference ?? NaN, addresses[1], starts.length, together ? (together.kind === "bands" ? 1 : 2) : 0, addresses[2])
        )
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
        hasGapInPhase: hasNote(8),
        isTogether: !!together
    };
}

/** What a fit with bands of the same shape found for one of them. `ownCount` is how many parameters each band has of its own. */
export function resultOfBand(result: CurveFitResult, band: number, bandCount: number, ownCount: number): CurveFitResult {
    const {parameters, derived} = result;
    const derivedCount = derived.length / bandCount;
    return {
        ...result,
        parameters: [...parameters.slice(band * ownCount, (band + 1) * ownCount), ...parameters.slice(bandCount * ownCount)],
        derived: derived.slice(band * derivedCount, (band + 1) * derivedCount)
    };
}

/** The values of a fitted model at some times. With `frequencies`, divided by `REFERENCE_GHZ`, the last parameter is a spectral index. */
export function curveValues(model: CurveModel, degree: number, {parameters, start, reference}: Pick<CurveFitResult, "parameters" | "start" | "reference">, times: Float64Array, frequencies?: ArrayLike<number>): Float64Array {
    const numbers = Float64Array.from(frequencies ? parameters.slice(0, -1) : parameters, ({value}) => value);
    const values = withArrays([times, numbers], (wasm, ...addresses) => copyOf(Float64Array, wasm.curve_values(addresses[0], times.length, MODELS.indexOf(model), degree, start ?? NaN, reference, addresses[1], numbers.length)));
    if (!frequencies) {
        return values;
    }
    const [constant, index] = [numbers[0], parameters.at(-1)!.value];
    return values.map((value, i) => constant + (value - constant) * frequencies[i] ** index);
}
