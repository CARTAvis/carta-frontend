import {type CARTA} from "carta-protobuf";

import {type Point2D} from "models";

export function smoothStepOffset(val: number, edge0: number, edge1: number, level0: number, level1: number) {
    const stepVal = smoothStep(val, edge0, edge1);
    return level0 + (level1 - level0) * stepVal;
}

// Based on AMD OpenCL reference implementation
export function smoothStep(val: number, edge0: number, edge1: number) {
    // Scale, bias and saturate val to 0..1 range
    val = clamp((val - edge0) / (edge1 - edge0), 0.0, 1.0);
    // Evaluate polynomial
    return val * val * (3 - 2 * val);
}

export function clamp(val: number, minVal: number, maxVal: number) {
    return Math.min(maxVal, Math.max(minVal, val));
}

export function closeTo(a: number, b: number, limit: number = 1.0e-6) {
    return Math.abs(a - b) < limit;
}

/** Whether a finite point is away from another point along any of the axes. */
export function hasPointMoved(newPoint: Point2D, point: Point2D, limit: number = 1.0e-6): boolean {
    return isFinite(newPoint.x) && isFinite(newPoint.y) && !(closeTo(newPoint.x, point.x, limit) && closeTo(newPoint.y, point.y, limit));
}

export function equalIfBothFinite(a: number | undefined, b: number | undefined) {
    if (!Number.isFinite(a) || !Number.isFinite(b)) {
        return true;
    }

    return a === b;
}

// sqrt(q^2 + u^2)
export function polarizedIntensity(q: number, u: number) {
    return Math.sqrt(Math.pow(q, 2) + Math.pow(u, 2));
}

// 0.5 * Math.atan2(U, Q) * 180 / Math.pi
export function polarizationAngle(q: number, u: number) {
    return (0.5 * Math.atan2(u, q) * 180) / Math.PI;
}

// normalising a by b
export function normalising(a: number, b: number) {
    return (a / b) * 100;
}

export function getPercentiles(histogram: CARTA.Histogram.$Properties, ranks: number[]): number[] {
    if (!ranks || !ranks.length || !histogram || !histogram.bins?.length) {
        return [];
    }

    const minVal = (histogram.firstBinCenter ?? NaN) - (histogram.binWidth ?? NaN) / 2.0;
    const dx = histogram.binWidth ?? NaN;
    const vals = histogram.bins;
    const remainingRanks = ranks.slice();
    let cumulativeSum = 0;

    let totalSum = 0;
    for (let i = 0; i < vals.length; i++) {
        totalSum += vals[i];
    }

    if (totalSum === 0) {
        return [];
    }

    const calculatedPercentiles: number[] = [];

    for (let i = 0; i < vals.length && remainingRanks.length; i++) {
        const currentFraction = cumulativeSum / totalSum;
        const nextFraction = (cumulativeSum + vals[i]) / totalSum;
        let nextRank = remainingRanks[0] / 100.0;
        while (nextFraction >= nextRank && remainingRanks.length) {
            // Assumes a locally uniform distribution between bins
            const portion = (nextRank - currentFraction) / (nextFraction - currentFraction);
            calculatedPercentiles.push(minVal + dx * (i + portion));
            // Move to next rank
            remainingRanks.shift();
            nextRank = remainingRanks[0] / 100.0;
        }
        cumulativeSum += vals[i];
    }
    return calculatedPercentiles;
}

export function roundToPower(val: number, power: number) {
    return Math.pow(power, Math.round(Math.log(val) / Math.log(power)));
}

export function ceilToPower(val: number, power: number) {
    return Math.pow(power, Math.ceil(Math.log(val) / Math.log(power)));
}

export function floorToPower(val: number, power: number) {
    return Math.pow(power, Math.floor(Math.log(val) / Math.log(power)));
}

export function minMaxArray(data: ArrayLike<number>): {minVal: number; maxVal: number} {
    if (data && data.length) {
        let maxVal = -Number.MAX_VALUE;
        let minVal = Number.MAX_VALUE;

        for (let i = data.length - 1; i >= 0; i--) {
            const val = data[i];
            if (!Number.isFinite(val)) {
                continue;
            }
            if (val > maxVal) {
                maxVal = val;
            }
            if (val < minVal) {
                minVal = val;
            }
        }

        if (maxVal !== -Number.MAX_VALUE && minVal !== Number.MAX_VALUE) {
            return {maxVal, minVal};
        }
    }
    return {minVal: NaN, maxVal: NaN};
}

/**
 * Collects values for their mean and their RMS around the mean. The sums are taken from the distances to the first value. Otherwise the squares
 * of large values that differ little, such as dates, would leave no digits for the RMS.
 */
export class MeanRms {
    private count = 0;
    private offset = 0;
    private sum = 0;
    private squares = 0;

    add(value: number) {
        if (this.count === 0 && Number.isFinite(value)) {
            this.offset = value;
        }
        const distance = value - this.offset;
        this.count++;
        this.sum += distance;
        this.squares += distance * distance;
    }

    /** The mean and the RMS, or undefined without values */
    get result(): {mean: number; rms: number} | undefined {
        if (this.count === 0) {
            return undefined;
        }
        const distance = this.sum / this.count;
        return {mean: this.offset + distance, rms: Math.sqrt(Math.max(this.squares / this.count - distance * distance, 0))};
    }
}

export function gaussian(x: number, amp: number, center: number, fwhm: number) {
    const z = (x - center) / fwhm;
    return amp * Math.exp(-4 * Math.log(2) * z * z);
}

export function lorentzian(x: number, amp: number, center: number, fwhm: number) {
    return (amp * 0.25 * Math.pow(fwhm, 2)) / (Math.pow(x - center, 2) + 0.25 * Math.pow(fwhm, 2));
}
