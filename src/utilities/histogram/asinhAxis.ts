import {formatNumber} from "../units/numberFormat";

/** An axis that is not linear in the unit of the values. All functions of a plot take and give values, and only the drawing uses the positions. */
export interface NonlinearAxis {
    toPosition: (value: number) => number;
    toValue: (position: number) => number;
    /** Returns ticks at round values between two positions. */
    getTicks: (min: number, max: number) => {value: number; label: string}[];
}

/** The settings of `AsinhBins` of the backend, in the unit of the image */
export interface AsinhSettings {
    center: number;
    width: number;
}

/** The first quartile of normal noise is so many standard deviations below the median. */
const QUARTILE = 0.6745;
/** Without noise to measure, the axis has about four decades on its longer side. */
const WIDTH_WITHOUT_NOISE = 1e-4;
const NUM_TICKS = 6;
/** How much of the distance between two ticks a tick can move to a round value */
const TICK_FREEDOM = 0.4;

/**
 * Returns the settings of a logarithmic axis that also shows negative values. It is linear within the noise around the median, and
 * logarithmic outside.
 *
 * @returns undefined if there is no range, such as for an image with one value
 */
export function getAsinhSettings({median, q1}: {median: number; q1: number}, {min, max}: {min: number; max: number}): AsinhSettings | undefined {
    const sigma = (median - q1) / QUARTILE;
    const width = sigma > 0 ? sigma : WIDTH_WITHOUT_NOISE * Math.max(max - median, median - min);
    return Number.isFinite(median) && Number.isFinite(width) && width > 0 && max > min ? {center: median, width} : undefined;
}

/** Returns the value between two others that has the fewest digits. */
export function getRoundValue(min: number, max: number): number {
    if (min <= 0 && max >= 0) {
        return 0;
    }
    if (max < 0) {
        return -getRoundValue(-max, -min);
    }
    const middle = (min + max) / 2;
    const rankOf = (count: number) => (count % 10 === 0 || count === 1 ? 0 : count % 5 === 0 ? 1 : count % 2 === 0 ? 2 : 3);
    for (let power = Math.floor(Math.log10(max)); power > Math.log10(max) - 15; power--) {
        // Dividing by a power of ten is more exact than multiplying by its inverse.
        const toCount = (value: number) => (power < 0 ? value * Math.pow(10, -power) : value / Math.pow(10, power));
        const toNumber = (count: number) => (power < 0 ? count / Math.pow(10, -power) : count * Math.pow(10, power));
        const first = Math.ceil(toCount(min));
        const last = Math.floor(toCount(max));
        if (first <= last) {
            const counts = Array.from({length: last - first + 1}, (_, i) => first + i);
            counts.sort((a, b) => rankOf(a) - rankOf(b) || Math.abs(toNumber(a) - middle) - Math.abs(toNumber(b) - middle));
            return toNumber(counts[0]);
        }
    }
    return middle;
}

function labelOf(value: number): string {
    const rounded = Number(value.toPrecision(10));
    const numDigits = rounded.toExponential().split("e")[0].replace(/\D/g, "").length;
    return formatNumber(rounded, numDigits, numDigits);
}

export function createAsinhAxis({center, width}: AsinhSettings): NonlinearAxis {
    const toPosition = (value: number) => Math.asinh((value - center) / width);
    const toValue = (position: number) => center + width * Math.sinh(position);
    const getTicks = (min: number, max: number) => {
        const step = (max - min) / NUM_TICKS;
        if (!(step > 0) || !Number.isFinite(step)) {
            return [];
        }
        return Array.from({length: NUM_TICKS}, (_, i) => {
            const middle = min + (i + 0.5) * step;
            const value = getRoundValue(toValue(middle - TICK_FREEDOM * step), toValue(middle + TICK_FREEDOM * step));
            return {value: toPosition(value), label: labelOf(value)};
        });
    };
    return {toPosition, toValue, getTicks};
}
