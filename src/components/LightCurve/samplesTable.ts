import type {TimeScale} from "enums";

import type {LightCurveSample} from "stores/LightCurve/measurement";
import {convertMjdToUtc, JD_MJD_OFFSET, parseIsoInScaleToMjdUtc} from "utilities/time/time";

export function signalOf({value, error}: LightCurveSample): number | undefined {
    return value !== undefined && error ? value / error : undefined;
}

/** Returns the samples in the order of a value of theirs. Those without it are always the last. Without `valueIn`, they are in the order of time. */
export function sortSamples(samples: readonly LightCurveSample[], valueIn: ((sample: LightCurveSample) => number | undefined) | undefined, isDescending: boolean): LightCurveSample[] {
    if (!valueIn) {
        return isDescending ? samples.toReversed() : samples.slice();
    }
    const sign = isDescending ? -1 : 1;
    return samples.toSorted((a, b) => {
        const [first, second] = [valueIn(a), valueIn(b)];
        return first === undefined || second === undefined ? Number(first === undefined) - Number(second === undefined) : sign * (first - second);
    });
}

/** Reads a percentage from 0 to 100. Empty text means no value. Returns undefined for other text. */
export function parsePercent(text: string): {value: number | undefined} | undefined {
    const plain = text.trim().replace(/\s*%$/, "");
    if (!plain) {
        return {value: undefined};
    }
    const value = /^(\d+\.?\d*|\.\d+)$/.test(plain) ? Number(plain) : NaN;
    return value >= 0 && value <= 100 ? {value} : undefined;
}

/** Reads a number. Empty text means no value. Returns undefined for other text. */
export function parseOptionalNumber(text: string): {value: number | undefined} | undefined {
    const plain = text.trim();
    const value = plain ? Number(plain) : undefined;
    return value === undefined || isFinite(value) ? {value} : undefined;
}

/** Reads a number above 0. Empty text means no value. Returns undefined for other text. */
export function parsePeriod(text: string): {value: number | undefined} | undefined {
    const typed = parseOptionalNumber(text);
    return typed?.value !== undefined && typed.value <= 0 ? undefined : typed;
}

/** An earlier modified Julian date is more likely a year or a mistake. */
const LEAST_MJD = 10_000;

/** Reads a date, with or without a time, a modified Julian date or a Julian date, and returns an MJD in UTC. Empty text means no time. Returns undefined for other text. */
export function parseTime(text: string, scale: TimeScale): {value: number | undefined} | undefined {
    const plain = text.trim();
    if (!plain) {
        return {value: undefined};
    }
    const number = Number(plain);
    const iso = /^\d{4}-\d{2}-\d{2}$/.test(plain) ? `${plain}T00:00:00` : plain.replace(" ", "T").replace(/^([^:]*:[^:]*)$/, "$1:00");
    const value = isNaN(number) ? parseIsoInScaleToMjdUtc(iso, scale) : convertMjdToUtc(number > JD_MJD_OFFSET ? number - JD_MJD_OFFSET : number, scale);
    return value >= LEAST_MJD ? {value} : undefined;
}
