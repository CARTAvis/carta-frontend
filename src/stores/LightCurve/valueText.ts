import {ToSuperscript} from "models/Spectral/SpectralDefinition";
import {clamp} from "utilities/math/math";

/** How the values are written, such as in mJy. A value times `factor` is in `unit`. */
export interface DisplayUnit {
    unit: string;
    factor: number;
}

/** Returns the unit in which some values in Jy are easy to read: mJy if all are below 1 Jy, and µJy if all are below 1 mJy. Other units stay as they are. */
export function displayUnitOf(unit: string, values: readonly number[]): DisplayUnit {
    const largest = values.reduce((max, value) => Math.max(max, Math.abs(value)), 0);
    if (!/^Jy(?![a-z])/.test(unit) || largest >= 1 || largest === 0) {
        return {unit, factor: 1};
    }
    return largest >= 1e-3 ? {unit: `m${unit}`, factor: 1e3} : {unit: `µ${unit}`, factor: 1e6};
}

/** Returns a value with its error. The error has two digits, and the value ends at the same place. */
export function formatMeasured(value: number, error: number | undefined): string {
    if (error === undefined || !(error > 0)) {
        return `${Number(value.toPrecision(4))}`;
    }
    const digits = clamp(1 - Math.floor(Math.log10(error)), 0, 12);
    return `${value.toFixed(digits)} ± ${error.toFixed(digits)}`;
}

/** Such as "0.842", "43.6" or "24707" */
export function formatMean(mean: number): string {
    return mean === 0 ? "0" : mean.toFixed(clamp(2 - Math.floor(Math.log10(Math.abs(mean))), 0, 12));
}

/** Such as "84%" */
export function formatScatter(scatter: number): string {
    const percent = 100 * scatter;
    return `${percent < 1 ? Number(percent.toPrecision(1)) : Math.round(percent)}%`;
}

/** Such as "4.6", "102" or "2.7 × 10⁵" */
export function formatEta(eta: number): string {
    if (eta < 1e4) {
        return eta < 9.95 ? eta.toFixed(1) : `${Math.round(eta)}`;
    }
    const [digits, power] = eta.toExponential(1).split("e+");
    return `${digits} × 10${ToSuperscript(power)}`;
}
