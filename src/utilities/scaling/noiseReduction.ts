import {clamp} from "../math/math";

/** The strength of the noise reduction, in units of the noise. Zero is off. */
export const MAX_NOISE_REDUCTION = 5;

/** Where the contrast of the noise is reduced, in the units of the values it is used with. */
export interface NoiseCurve {
    /** The background, which keeps its value. */
    center: number;
    /** Half of the contrast is left at this distance from the background. */
    width: number;
}

export function sanitizeNoiseReduction(value: unknown): number {
    return typeof value === "number" && Number.isFinite(value) ? clamp(value, 0, MAX_NOISE_REDUCTION) : 0;
}

/**
 * Moves a value towards the background: values within the noise strongly, and bright values hardly.
 * The order of the values stays the same. The raster shader has the same function.
 */
export function reduceNoise(x: number, curve: NoiseCurve | null): number {
    if (!curve) {
        return x;
    }
    const distance = x - curve.center;
    const ratio = distance / curve.width;
    return curve.center + (distance * ratio * ratio) / (ratio * ratio + 1);
}

/** Returns the value that `reduceNoise` changes to the given one. */
export function reduceNoiseInverse(y: number, curve: NoiseCurve | null): number {
    if (!curve || y === curve.center) {
        return y;
    }
    // In units of the width, the inverse is the real root of r^3 - t r^2 - t = 0. It is above t by at most 1/2 near the noise, and by less than cbrt(t) below it.
    const target = Math.abs(y - curve.center) / curve.width;
    let low = target;
    let high = target + Math.cbrt(target);
    for (let i = 0; i < 60; i++) {
        const middle = (low + high) / 2;
        if ((middle * middle * middle) / (middle * middle + 1) < target) {
            low = middle;
        } else {
            high = middle;
        }
    }
    return curve.center + Math.sign(y - curve.center) * curve.width * ((low + high) / 2);
}
