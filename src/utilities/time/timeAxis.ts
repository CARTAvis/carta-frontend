import type {CARTA} from "carta-protobuf";

/** A time of a time axis */
export interface TimeOfAxis {
    /** The time in the unit of the axis, or undefined if the file does not have it */
    value?: number;
    /** The time as MJD in UTC, or undefined if the file does not say when its times begin */
    mjdUtc?: number;
}

/** The length of the time units in days, for which the backend sends the date of the zero time */
const DAYS: Readonly<Record<string, number>> = {
    s: 1 / 86400,
    min: 1 / 1440,
    h: 1 / 24,
    d: 1,
    a: 365.25,
    yr: 365.25,
    cy: 36525
};

/** Whether AST can show dates for an axis with this unit. It knows all the units above but the century. */
export function hasDateUnit(unit: string): boolean {
    return unit in DAYS && unit !== "cy";
}

/** Returns the time of each pixel of a time axis. */
export function timesOfAxis({length, values, referencePixel, referenceValue, increment, unit, zeroMjd}: CARTA.ImageAxis.$Properties): TimeOfAxis[] {
    const days = DAYS[unit ?? ""];
    const isEven = increment != null && referenceValue != null;
    return Array.from({length: length ?? 0}, (_, i) => {
        const value = values?.length ? values[i] : isEven ? referenceValue + (i - (referencePixel ?? 0)) * increment : undefined;
        const mjdUtc = value === undefined || zeroMjd == null || days === undefined ? undefined : zeroMjd + value * days;
        return {value, mjdUtc: mjdUtc !== undefined && isFinite(mjdUtc) ? mjdUtc : undefined};
    });
}
