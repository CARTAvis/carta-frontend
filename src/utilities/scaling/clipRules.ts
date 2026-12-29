import {ClipRule, FrameScaling} from "enums";

/** What a rule needs to know of a plane. The backend calculates the median and the first quartile from all of its pixels. */
export interface PlaneValues {
    min: number;
    max: number;
    median: number;
    q1: number;
}

export interface RuleClip {
    scaling: FrameScaling;
    min: number;
    max: number;
    /** The alpha of the asinh scaling */
    alpha?: number;
}

/** How the buttons and the preferences name the rules */
export const CLIP_RULE_TEXTS = new Map<ClipRule, {name: string; description: string}>([
    [ClipRule.AUTO, {name: "Auto", description: "Choose the scaling and the clip range from the noise and the peak"}],
    [ClipRule.ZSCALE, {name: "ZScale", description: "Linear, around the median, similar to zscale of DS9"}]
]);

/** From the first quartile and the median to the standard deviation of normal noise */
const QUARTILE_TO_SIGMA = 1 / 0.6745;
/** A value as far as this from the median is emission, and too bright for a linear scaling that shows the noise */
const BRIGHT = 10;
/** The noise below the median that is shown */
const NOISE_DEPTH = 3;
/** The upper end of the zscale of an image with normal noise, with its default contrast of 0.25 */
const ZSCALE_HEIGHT = 6.8;
/** Up to this ratio, the lowest and the highest value are as far from the median, as in a velocity map or in Stokes Q */
const MAX_SIGNED_RATIO = 3;

export function isClipRule(value: unknown): value is ClipRule {
    return Object.values(ClipRule).includes(value as ClipRule);
}

/**
 * Chooses the scaling and the clip range of a plane.
 *
 * @returns undefined if the plane has no noise to measure, such as one with the same value in half of its pixels
 */
export function getClipByRule(rule: ClipRule, {min, max, median, q1}: PlaneValues): RuleClip | undefined {
    const sigma = (median - q1) * QUARTILE_TO_SIGMA;
    if (!(sigma > 0 && max > min && Number.isFinite(sigma) && Number.isFinite(max - min))) {
        return undefined;
    }
    const low = Math.max(min, median - NOISE_DEPTH * sigma);
    if (rule === ClipRule.ZSCALE) {
        return {scaling: FrameScaling.LINEAR, min: low, max: Math.min(max, median + ZSCALE_HEIGHT * sigma)};
    }
    const depth = median - min;
    const height = max - median;
    if (Math.min(depth, height) > BRIGHT * sigma && Math.max(depth, height) < MAX_SIGNED_RATIO * Math.min(depth, height)) {
        const half = Math.max(depth, height);
        return {scaling: FrameScaling.LINEAR, min: median - half, max: median + half};
    }
    if (height <= BRIGHT * sigma) {
        // Bright only below the median, such as absorption or Stokes Q of one source
        return {scaling: FrameScaling.LINEAR, min: depth > BRIGHT * sigma ? min : low, max};
    }
    // The scaling is linear up to about the value of alpha, as a part of the range. So the noise is.
    return {scaling: FrameScaling.ASINH, min: low, max, alpha: (NOISE_DEPTH * sigma) / (max - low)};
}
