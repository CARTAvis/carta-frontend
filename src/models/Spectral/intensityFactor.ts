import {IntensityUnitType} from "enums";

import {FindIntensityUnitType, GetIntensityConversion, type IntensityConfig} from "./SpectralDefinition";

/** The values of an image, as the conversion between units needs them */
export interface PlaneIntensity {
    /** The unit of the image, its beams, its pixel size and its frequencies */
    config: IntensityConfig;
    channel: number;
}

/** The units that others are converted through when both depend on the beam or on the pixel of their own image */
const COMMON_UNITS = ["Jy/arcsec^2", "Jy"];

function normalize(unit: string | undefined): string {
    const text = (unit ?? "").replace(/\s/g, "");
    // The case of the first letter makes the difference between mJy and MJy.
    return text.slice(0, 1) + text.slice(1).toLowerCase();
}

/** Returns the factor from the unit of a plane to another one, or undefined if the unit cannot be converted. */
function factorTo({config, channel}: PlaneIntensity, unit: string): number | undefined {
    if (normalize(config.nativeIntensityUnit) === normalize(unit)) {
        return 1;
    }
    // The factor can differ for each channel, so the conversion takes a value of each.
    const factor = GetIntensityConversion(config, unit)?.(new Float64Array(channel + 1).fill(1))[channel];
    return factor && Number.isFinite(factor) ? factor : undefined;
}

/** Whether a value in the unit means something only with the beam or the pixel of its own image, or cannot be the target of a conversion */
function isOfOwnImage(unit: string): boolean {
    return [IntensityUnitType.JyBeam, IntensityUnitType.JyPixel, IntensityUnitType.Unsupported].includes(FindIntensityUnitType(unit));
}

/**
 * Returns the factor from values of one plane to the values of another one that have the same color.
 *
 * @returns 1 if the units are the same, or if one image has no unit. Undefined if there is no conversion.
 */
export function getIntensityFactor(from: PlaneIntensity, to: PlaneIntensity): number | undefined {
    const [fromUnit, toUnit] = [from.config.nativeIntensityUnit, to.config.nativeIntensityUnit];
    if (!fromUnit?.trim() || !toUnit?.trim() || normalize(fromUnit) === normalize(toUnit)) {
        return 1;
    }
    const inverse = (factor: number | undefined) => factor && 1 / factor;
    const [fromType, toType] = [FindIntensityUnitType(fromUnit), FindIntensityUnitType(toUnit)];
    if (fromType === toType && fromType !== IntensityUnitType.Unsupported) {
        return factorTo(from, toUnit);
    }
    // Jy/beam must be converted with the beam of its own image, and not with that of the other one.
    if (!isOfOwnImage(fromUnit)) {
        const factor = inverse(factorTo(to, fromUnit));
        if (factor) {
            return factor;
        }
    }
    if (!isOfOwnImage(toUnit)) {
        return factorTo(from, toUnit);
    }
    for (const unit of COMMON_UNITS) {
        const [first, second] = [factorTo(from, unit), inverse(factorTo(to, unit))];
        if (first && second) {
            return first * second;
        }
    }
    return undefined;
}
