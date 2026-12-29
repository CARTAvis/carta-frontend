import {DistanceUnit, ScaleBarUnit} from "enums";

export const ANGULAR_SCALE_BAR_UNITS = [ScaleBarUnit.Milliarcsec, ScaleBarUnit.Arcsec, ScaleBarUnit.Arcmin, ScaleBarUnit.Degree];
export const PHYSICAL_SCALE_BAR_UNITS = [ScaleBarUnit.AU, ScaleBarUnit.Parsec, ScaleBarUnit.Kiloparsec];

const ARCSEC_PER_ANGULAR_UNIT = new Map<ScaleBarUnit, number>([
    [ScaleBarUnit.Milliarcsec, 1e-3],
    [ScaleBarUnit.Arcsec, 1],
    [ScaleBarUnit.Arcmin, 60],
    [ScaleBarUnit.Degree, 3600]
]);

// One parsec is the distance at which 1 au spans 1 arcsec, so 1 pc = 648000 / pi au.
const AU_PER_PARSEC = 648000 / Math.PI;
const AU_PER_PHYSICAL_UNIT = new Map<ScaleBarUnit, number>([
    [ScaleBarUnit.AU, 1],
    [ScaleBarUnit.Parsec, AU_PER_PARSEC],
    [ScaleBarUnit.Kiloparsec, AU_PER_PARSEC * 1e3]
]);

const PARSEC_PER_DISTANCE_UNIT = new Map<DistanceUnit, number>([
    [DistanceUnit.Parsec, 1],
    [DistanceUnit.Kiloparsec, 1e3],
    [DistanceUnit.Megaparsec, 1e6]
]);

const UNIT_SUFFIX = new Map<ScaleBarUnit, string>([
    [ScaleBarUnit.Milliarcsec, " mas"],
    [ScaleBarUnit.Arcsec, '"'],
    [ScaleBarUnit.Arcmin, "'"],
    [ScaleBarUnit.Degree, "°"],
    [ScaleBarUnit.AU, " au"],
    [ScaleBarUnit.Parsec, " pc"],
    [ScaleBarUnit.Kiloparsec, " kpc"]
]);

export function isAngularScaleBarUnit(unit: ScaleBarUnit): boolean {
    return ARCSEC_PER_ANGULAR_UNIT.has(unit);
}

/** Returns the distance in parsecs, or undefined if it is not a positive finite number. */
export function distanceToParsec(distance: number | undefined, unit: DistanceUnit): number | undefined {
    const factor = PARSEC_PER_DISTANCE_UNIT.get(unit);
    if (distance === undefined || !isFinite(distance) || distance <= 0 || factor === undefined) {
        return undefined;
    }
    return distance * factor;
}

/**
 * Returns the angle in arcsec that a scale bar of the given length spans.
 * A physical length needs the distance in parsecs: 1 au at 1 pc spans 1 arcsec.
 * Returns NaN if the length cannot be converted, for example a physical length without a distance.
 */
export function scaleBarLengthToArcsec(length: number, unit: ScaleBarUnit, distancePc?: number): number {
    if (!isFinite(length) || length <= 0) {
        return NaN;
    }
    const arcsecPerUnit = ARCSEC_PER_ANGULAR_UNIT.get(unit);
    if (arcsecPerUnit !== undefined) {
        return length * arcsecPerUnit;
    }
    const auPerUnit = AU_PER_PHYSICAL_UNIT.get(unit);
    if (auPerUnit === undefined || distancePc === undefined || !(distancePc > 0)) {
        return NaN;
    }
    return (length * auPerUnit) / distancePc;
}

/** Converts an angle in arcsec to a length in the given unit. The inverse of scaleBarLengthToArcsec. */
export function arcsecToScaleBarLength(arcsec: number, unit: ScaleBarUnit, distancePc?: number): number {
    const arcsecPerUnit = scaleBarLengthToArcsec(1, unit, distancePc);
    return arcsec / arcsecPerUnit;
}

/** Returns the largest value of the form 1, 2 or 5 times a power of ten that is not larger than the given value. */
export function roundScaleBarLength(value: number): number {
    if (!isFinite(value) || value <= 0) {
        return NaN;
    }
    const power = Math.pow(10, Math.floor(Math.log10(value)));
    const mantissa = value / power;
    // Guard against rounding errors, such as 0.3 / 0.1 = 2.9999999999999996
    const tolerance = 1e-9;
    const roundMantissa = mantissa >= 5 - tolerance ? 5 : mantissa >= 2 - tolerance ? 2 : 1;
    return parseFloat((roundMantissa * power).toPrecision(12));
}

/**
 * Picks a round length that spans at most the given angle.
 * The unit is the largest unit of the same kind (angular or physical) as `preferredUnit` in which the length is at least 1.
 * Returns undefined if no length fits, for example for a physical unit without a distance.
 */
export function getAutoScaleBarLength(maxArcsec: number, preferredUnit: ScaleBarUnit, distancePc?: number): {length: number; unit: ScaleBarUnit} | undefined {
    if (!isFinite(maxArcsec) || maxArcsec <= 0) {
        return undefined;
    }
    const units = isAngularScaleBarUnit(preferredUnit) ? ANGULAR_SCALE_BAR_UNITS : PHYSICAL_SCALE_BAR_UNITS;
    let chosen: {length: number; unit: ScaleBarUnit} | undefined;
    for (const unit of units) {
        const maxLength = arcsecToScaleBarLength(maxArcsec, unit, distancePc);
        if (!isFinite(maxLength)) {
            return undefined;
        }
        // The smallest unit is used even when the length is below 1 in it
        if (maxLength >= 1 || !chosen) {
            chosen = {length: roundScaleBarLength(maxLength), unit};
        }
    }
    return chosen;
}

/** Formats a length and unit as a label, for example 1" or 100 au. */
export function formatScaleBarLabel(length: number, unit: ScaleBarUnit): string {
    return `${parseFloat(length.toPrecision(6))}${UNIT_SUFFIX.get(unit) ?? ""}`;
}
