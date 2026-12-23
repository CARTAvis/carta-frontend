import {type CARTA} from "carta-protobuf";

import {FrameScaling} from "enums";

import {clamp} from "../math/math";

import {scaleValue} from "./scaling";

export interface AutoScalingResult {
    readonly scaling: FrameScaling;
    readonly min: number;
    readonly max: number;
    /** The scaling parameter, for the scalings that take one. */
    readonly alpha?: number;
}

interface ScalingCandidate {
    readonly scaling: FrameScaling;
    /** Converts the searched shape parameter, which grows with the strength of the stretch, to alpha. */
    readonly toAlpha?: (shape: number) => number;
}

const CANDIDATES: readonly ScalingCandidate[] = [{scaling: FrameScaling.LINEAR}, {scaling: FrameScaling.SQRT}, {scaling: FrameScaling.ASINH, toAlpha: shape => 1 / shape}];

/** The largest fraction of the pixels that may be clipped at each end. */
const MAX_CLIP_FRACTION = 0.001;
/** The fraction of the unclipped pixels, from the faintest, whose contrast is maximized. */
const FAINT_FRACTION = 0.5;
/** The largest logarithm of the shape parameter. For asinh, it gives the smallest supported alpha. */
const MAX_LOG_SHAPE = 6;
const CLIP_GRID_SIZE = 8;
const SHAPE_GRID_SIZE = 18;
const FAINT_SAMPLE_SIZE = 256;
/** The step, relative to the grid spacing, at which the refinement stops. */
const MIN_REFINEMENT_STEP = 1e-3;

/**
 * Create the quantile function of a histogram. Values are assumed to be uniformly distributed
 * within a bin.
 */
function createQuantileFunction(histogram: CARTA.Histogram.$Properties | null | undefined): ((fraction: number) => number) | null {
    const {bins, binWidth, firstBinCenter} = histogram ?? {};
    if (!bins?.length || binWidth == null || firstBinCenter == null || !Number.isFinite(firstBinCenter) || !Number.isFinite(binWidth) || binWidth <= 0) {
        return null;
    }

    // Only the populated bins are kept, so that a quantile never falls in a gap
    const indices: number[] = [];
    const cumulativeCounts: number[] = [0];
    let total = 0;
    for (let i = 0; i < bins.length; i++) {
        if (bins[i] > 0) {
            total += bins[i];
            indices.push(i);
            cumulativeCounts.push(total);
        }
    }
    if (total === 0) {
        return null;
    }

    const minValue = firstBinCenter - binWidth / 2;
    return fraction => {
        const target = clamp(fraction, 0, 1) * total;
        let low = 0;
        let high = indices.length - 1;
        while (low < high) {
            const middle = (low + high) >> 1;
            if (cumulativeCounts[middle + 1] < target) {
                low = middle + 1;
            } else {
                high = middle;
            }
        }
        const portion = (target - cumulativeCounts[low]) / (cumulativeCounts[low + 1] - cumulativeCounts[low]);
        return minValue + binWidth * (indices[low] + portion);
    };
}

function getStandardDeviation(values: readonly number[], transform: (value: number) => number): number {
    let sum = 0;
    let squaredSum = 0;
    for (const value of values) {
        const transformed = transform(value);
        sum += transformed;
        squaredSum += transformed * transformed;
    }
    const mean = sum / values.length;
    return Math.sqrt(Math.max(squaredSum / values.length - mean * mean, 0));
}

/**
 * Find the scaling function, clip range and scaling parameter that show the faint structure of an
 * image best.
 *
 * For each of the linear, square root and asinh scalings, the clip range and the parameter are
 * chosen to maximize the standard deviation of the displayed values of the faint half of the pixels.
 * A coarse grid search is followed by a local refinement. At most 0.1% of the pixels are clipped at
 * each end. The scaling with the largest standard deviation is returned.
 *
 * @param histogram - The histogram of the image.
 * @returns The best scaling, or null if the histogram has no range of values to scale.
 */
export function findAutoScaling(histogram: CARTA.Histogram.$Properties | null | undefined): AutoScalingResult | null {
    const getQuantile = createQuantileFunction(histogram);
    if (!getQuantile) {
        return null;
    }

    // The search coordinates are in units of the grid spacing: clipped fractions at the low and high
    // ends, and the logarithm of the shape parameter
    const clipStep = MAX_CLIP_FRACTION / (CLIP_GRID_SIZE - 1);
    const shapeStep = MAX_LOG_SHAPE / (SHAPE_GRID_SIZE - 1);

    const faintSamples = new Map<number, number[]>();
    const getFaintSample = (lowClip: number): number[] => {
        let sample = faintSamples.get(lowClip);
        if (!sample) {
            const lowFraction = lowClip * clipStep;
            const faintRange = (1 - lowFraction) * FAINT_FRACTION;
            sample = Array.from({length: FAINT_SAMPLE_SIZE}, (_, i) => getQuantile(lowFraction + (faintRange * (i + 0.5)) / FAINT_SAMPLE_SIZE));
            faintSamples.set(lowClip, sample);
        }
        return sample;
    };

    const getResult = ({scaling, toAlpha}: ScalingCandidate, [lowClip, highClip, logShape]: readonly number[]): AutoScalingResult => ({
        scaling,
        min: getQuantile(lowClip * clipStep),
        max: getQuantile(1 - highClip * clipStep),
        alpha: toAlpha?.(Math.pow(10, logShape * shapeStep))
    });

    const getScore = (candidate: ScalingCandidate, position: readonly number[]): number => {
        const {scaling, min, max, alpha} = getResult(candidate, position);
        if (!(max > min)) {
            return -Infinity;
        }
        return getStandardDeviation(getFaintSample(position[0]), value => scaleValue(clamp((value - min) / (max - min), 0, 1), scaling, alpha));
    };

    let bestResult: AutoScalingResult | null = null;
    let bestResultScore = -Infinity;
    for (const candidate of CANDIDATES) {
        const limits = [CLIP_GRID_SIZE - 1, CLIP_GRID_SIZE - 1, candidate.toAlpha ? SHAPE_GRID_SIZE - 1 : 0];

        let best = [0, 0, 0];
        let bestScore = -Infinity;
        const tryPosition = (position: number[]): boolean => {
            const score = getScore(candidate, position);
            if (score > bestScore) {
                best = position;
                bestScore = score;
                return true;
            }
            return false;
        };

        for (let lowClip = 0; lowClip <= limits[0]; lowClip++) {
            for (let highClip = 0; highClip <= limits[1]; highClip++) {
                for (let logShape = 0; logShape <= limits[2]; logShape++) {
                    tryPosition([lowClip, highClip, logShape]);
                }
            }
        }

        // Step along each axis, and halve the step when no direction improves the score
        for (let step = 0.5; step >= MIN_REFINEMENT_STEP;) {
            let hasImproved = false;
            for (let axis = 0; axis < limits.length; axis++) {
                for (const direction of [-step, step]) {
                    const position = best.slice();
                    position[axis] = clamp(position[axis] + direction, 0, limits[axis]);
                    if (position[axis] !== best[axis] && tryPosition(position)) {
                        hasImproved = true;
                    }
                }
            }
            if (!hasImproved) {
                step /= 2;
            }
        }

        if (bestScore > bestResultScore) {
            bestResult = getResult(candidate, best);
            bestResultScore = bestScore;
        }
    }
    return bestResult;
}
