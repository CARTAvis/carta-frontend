import {formatNumber, withUnit} from "utilities/units/numberFormat";

/** Hides pixels of one Stokes of an image by their value, in the unit of the image. A hidden pixel is NaN in all calculations. */
export interface ImageMask {
    /** The index in the file, or the type of a computed polarization */
    stokes: number;
    /** Both limits belong to the range. Undefined for no limit */
    min?: number;
    max?: number;
    /** Whether the pixels in the range are hidden, and not those outside */
    isInsideHidden: boolean;
}

/** Returns why a range cannot be used, or undefined if it can. */
export function maskProblemOf({min, max}: Pick<ImageMask, "min" | "max">): string | undefined {
    if (min === undefined && max === undefined) {
        return "Enter at least one limit";
    }
    if ([min, max].some(limit => limit !== undefined && !Number.isFinite(limit))) {
        return "A limit must be a number";
    }
    return min !== undefined && max !== undefined && min > max ? "The first limit must not be larger than the second" : undefined;
}

/** Says which pixels a mask hides, such as "below 0.1 Jy/beam". */
export function describeMask({min, max, isInsideHidden}: ImageMask, unit?: string): string {
    const text = (value: number) => withUnit(formatNumber(value, 10), unit);
    if (min !== undefined && max !== undefined) {
        return `${isInsideHidden ? "from" : "outside"} ${formatNumber(min, 10)} ${isInsideHidden ? "to" : "–"} ${text(max)}`;
    }
    const limit = text((min ?? max) as number);
    if (min !== undefined) {
        return isInsideHidden ? `${limit} and above` : `below ${limit}`;
    }
    return isInsideHidden ? `${limit} and below` : `above ${limit}`;
}
