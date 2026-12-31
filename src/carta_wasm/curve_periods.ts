import {NUMBERS_PER_TIME} from "./curve_fit";
import {copyOf, withArrays} from "./module";

export interface PeriodRequest {
    /** As in `CurveFitRequest` */
    measured: Float64Array;
    /** How many sines the model has: that of the period and its harmonics */
    terms: number;
    /** The range of the periods, in days. Undefined for automatic values */
    shortest?: number;
    longest?: number;
}

/** What a peak is, compared with the highest one. An alias comes from times that repeat after some days. */
export type PeakMeaning = {kind: "highest" | "unknown"} | {kind: "multiple"; factor: number; isNear: boolean} | {kind: "alias"; samplingDays: number};

export interface PeriodPeak {
    /** In days */
    period: number;
    /** How much of the scatter the sines explain, from 0 to 1 */
    power: number;
    meaning: PeakMeaning;
}

/** The frequencies of a search, in 1/d, at equal distances */
export interface FrequencyGrid {
    first: number;
    step: number;
    count: number;
    /** Whether the step is larger than usual, because there would be too many frequencies */
    isCoarse: boolean;
    /** The automatic range of the periods, in days */
    automatic: [shortest: number, longest: number];
}

export interface PeriodResult {
    grid: FrequencyGrid;
    /** For each frequency */
    power: Float64Array;
    /** The highest one first */
    peaks: PeriodPeak[];
    /** The probability that noise gives a peak as high as the highest one. It is an upper limit, and undefined for more than one term. */
    falseAlarm?: number;
    /** The powers that noise is above with a probability of 1% and of 0.1% */
    levels?: [number, number];
    isBetterAtTwice: boolean;
    /** The longest or the shortest period, if its power is above all peaks */
    higherEnd?: number;
}

export type PeriodAnswer = PeriodResult | {refusal: "few-times"; least: number} | {refusal: "range"};

/** A part of a search has about this many times multiplied by frequencies and terms, which takes some 10 ms. */
const PART_SIZE = 5e6;
const NUMBERS_PER_PEAK = 4;

/** Undefined for a bad range, or if all measurements are at one time */
export function frequencyGridOf(measured: Float64Array, shortest?: number, longest?: number): FrequencyGrid | undefined {
    const times = Float64Array.from({length: measured.length / NUMBERS_PER_TIME}, (_, i) => measured[NUMBERS_PER_TIME * i]);
    return withArrays([times], (wasm, address) => {
        const found = wasm.curve_frequencies(address, times.length, shortest ?? NaN, longest ?? NaN);
        if (!found) {
            return undefined;
        }
        const [first, step, count, isCoarse, automaticShortest, automaticLongest] = copyOf(Float64Array, found);
        return {first, step, count, isCoarse: !!isCoarse, automatic: [automaticShortest, automaticLongest]};
    });
}

function meaningOf(kind: number, value: number): PeakMeaning {
    switch (kind) {
        case 0:
            return {kind: "highest"};
        case 1:
        case 2:
            return {kind: "multiple", factor: value, isNear: kind === 2};
        case 3:
            return {kind: "alias", samplingDays: 1 / value};
        default:
            return {kind: "unknown"};
    }
}

/** Searches for periods with the Lomb-Scargle method. It can take a minute for many points, so the page calls it in a worker. */
export function findPeriods({measured, terms, shortest, longest}: PeriodRequest, onProgress?: (part: number) => void): PeriodAnswer {
    const count = measured.length / NUMBERS_PER_TIME;
    const least = 2 * terms + 3;
    if (count < least) {
        return {refusal: "few-times", least};
    }
    const grid = frequencyGridOf(measured, shortest, longest);
    if (!grid) {
        return {refusal: "range"};
    }
    const power = new Float64Array(grid.count);
    const partSize = Math.max(1, Math.floor(PART_SIZE / (count * terms)));
    for (let from = 0; from < grid.count; from += partSize) {
        const to = Math.min(grid.count, from + partSize);
        power.set(
            withArrays([measured], (wasm, address) => copyOf(Float64Array, wasm.curve_power(address, count, terms, grid.first, grid.step, from, to))),
            from
        );
        onProgress?.(to / grid.count);
    }
    const numbers = withArrays([measured, power], (wasm, ...addresses) => copyOf(Float64Array, wasm.curve_peaks(addresses[0], count, terms, grid.first, grid.step, addresses[1], grid.count)));
    const [falseAlarm, onePercent, tenthPercent, isBetterAtTwice, higherEnd] = numbers;
    const peakNumbers = numbers.subarray(5);
    return {
        grid,
        power,
        peaks: Array.from({length: peakNumbers.length / NUMBERS_PER_PEAK}, (_, i) => {
            const [frequency, height, kind, value] = peakNumbers.subarray(NUMBERS_PER_PEAK * i);
            return {period: 1 / frequency, power: height, meaning: meaningOf(kind, value)};
        }),
        falseAlarm: isNaN(falseAlarm) ? undefined : falseAlarm,
        levels: isNaN(onePercent) ? undefined : [onePercent, tenthPercent],
        isBetterAtTwice: !!isBetterAtTwice,
        higherEnd: isNaN(higherEnd) ? undefined : 1 / higherEnd
    };
}
