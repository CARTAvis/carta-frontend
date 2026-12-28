import {type CARTA} from "carta-protobuf";

import {FrameScaling} from "enums";

/** The noise must cover this many bins, or its width is not known well enough. */
const MIN_BINS_PER_SIGMA = 4;
/** How many bins to keep on each side of the median in a finer histogram. */
const ZOOM_HALF_BINS = 8;
const MAX_ZOOMS = 4;
/** The fraction of a normal distribution that is below the median minus one sigma. */
const ONE_SIGMA_FRACTION = 0.158655;
/** A value that this fraction of the pixels share, and no other value comes near, fills blank pixels. */
const MIN_BLANK_FRACTION = 0.02;
const BLANK_PEAK_RATIO = 5;
/** Pixels are 32-bit floats, so a finer range than this fraction of the value has nothing to resolve. */
const MIN_RELATIVE_RANGE = 1e-6;

const LOW_FRACTION = 0.001;
const HIGH_FRACTION = 0.999;
/** The peak is the value that about this many pixels exceed, so that a source of a few pixels counts and a bad pixel does not. */
const PEAK_PIXELS = 10;
const MAX_PEAK_SIGMA = 30;
const LOW_CLIP_SIGMA = 3;
/** Sources above this many sigma are bright: a linear scaling would hide the noise and the faint emission. */
const BRIGHT_SIGMA = 10;
const MAX_SIGNED_ASYMMETRY = 3;
/** Asinh is linear up to about this many sigma. */
const LINEAR_SIGMA = 3;

type Histogram = CARTA.Histogram.$Properties;

export interface HistogramRange {
    min: number;
    max: number;
    numBins: number;
}

export interface NoiseEstimate {
    median: number;
    sigma: number;
    /** Whether many pixels share one fill value, such as zeros around a mosaic. */
    hasBlankPixels: boolean;
}

/** How the values lie around the median: noise or faint sources, bright sources, or bright values of both signs. */
export type AutoScalingKind = "faint" | "bright" | "signed";

export interface AutoScaling {
    kind: AutoScalingKind;
    scaling: FrameScaling;
    min: number;
    max: number;
    /** The alpha of the asinh scaling. */
    alpha?: number;
}

interface Bins {
    start: number;
    width: number;
    counts: number[];
}

function toBins(histogram: Histogram): Bins | null {
    const {bins, binWidth, firstBinCenter} = histogram;
    if (!bins?.length || !binWidth || !(binWidth > 0) || !Number.isFinite(binWidth) || !Number.isFinite(firstBinCenter)) {
        return null;
    }
    return {start: firstBinCenter! - binWidth / 2, width: binWidth, counts: Array.from(bins)};
}

function sum(counts: number[]): number {
    return counts.reduce((total, count) => total + count, 0);
}

/** Returns the value that the given number of pixels are below. It assumes that the values are uniform inside a bin. */
function valueAtCount({start, width, counts}: Bins, target: number): number {
    let cumulative = 0;
    for (let i = 0; i < counts.length; i++) {
        if (counts[i] > 0 && cumulative + counts[i] >= target) {
            return start + width * (i + Math.max(0, target - cumulative) / counts[i]);
        }
        cumulative += counts[i];
    }
    return start + width * counts.length;
}

/**
 * Measures the median and the noise of an image from its histogram.
 *
 * The noise is the distance from the median down to the 16th percentile, because sources add mostly
 * values above the median. A bright source stretches the bins of an image until all the noise is in
 * one bin. Then `nextRange` is the range of a finer histogram: pass that histogram to `addHistogram`,
 * until `nextRange` is null.
 */
export class NoiseEstimator {
    nextRange: HistogramRange | null = null;
    /** The result, or null when the noise cannot be measured, such as in an image of small counts. */
    estimate: NoiseEstimate | null = null;

    private readonly full: Bins | null;
    private blank: {value: number; count: number} | null = null;
    /** The finer histograms so far. A second start can need one again, and the same request is not sent twice. */
    private readonly received: {range: HistogramRange; bins: Bins}[] = [];
    private numZooms = 0;
    private countBelow = 0;

    constructor(histogram: Histogram) {
        this.full = toBins(histogram);
        if (this.full) {
            this.process(this.full);
        }
    }

    /** Takes the histogram of `nextRange`. */
    addHistogram(histogram: Histogram) {
        const range = this.nextRange;
        this.nextRange = null;
        const bins = toBins(histogram);
        if (range && bins) {
            this.received.push({range, bins});
            this.process(bins);
        }
    }

    private process(input: Bins) {
        const bins = this.withoutBlankPixels(input);
        const total = sum(this.full!.counts) - (this.blank?.count ?? 0);
        if (!(total > 0)) {
            return;
        }

        const median = valueAtCount(bins, total * 0.5 - this.countBelow);
        const sigma = median - valueAtCount(bins, total * ONE_SIGMA_FRACTION - this.countBelow);
        const isResolved = sigma > MIN_BINS_PER_SIGMA * bins.width;

        if (!isResolved && this.numZooms < MAX_ZOOMS) {
            const medianBin = Math.floor((median - bins.start) / bins.width);
            const from = Math.max(0, medianBin - ZOOM_HALF_BINS);
            const to = Math.min(bins.counts.length, medianBin + ZOOM_HALF_BINS + 1);
            const min = bins.start + from * bins.width;
            const max = bins.start + to * bins.width;
            if (max - min > MIN_RELATIVE_RANGE * Math.max(Math.abs(min), Math.abs(max))) {
                this.numZooms++;
                this.countBelow += sum(bins.counts.slice(0, from));
                const known = this.received.find(({range}) => range.min === min && range.max === max);
                if (known) {
                    this.process(known.bins);
                } else {
                    this.nextRange = {min, max, numBins: this.full!.counts.length};
                }
                return;
            }
        }

        if (!this.blank) {
            this.blank = this.findBlankPixels(bins, total);
            if (this.blank) {
                // Start again without these pixels.
                this.numZooms = 0;
                this.countBelow = 0;
                this.process(this.full!);
                return;
            }
        }

        if (isResolved) {
            this.estimate = {median, sigma, hasBlankPixels: this.blank !== null};
        }
    }

    private findBlankPixels({start, width, counts}: Bins, total: number) {
        const zeroBin = Math.floor(-start / width);
        const zeroCount = counts[zeroBin] ?? 0;
        // Zeros are the usual fill value. Compare them only with the bins beside them, because the noise can be in a few bins too.
        if (zeroCount > MIN_BLANK_FRACTION * total && zeroCount > BLANK_PEAK_RATIO * Math.max(counts[zeroBin - 1] ?? 0, counts[zeroBin + 1] ?? 0)) {
            return {value: 0, count: zeroCount};
        }

        const highest = counts.reduce((a, b) => Math.max(a, b), 0);
        const index = counts.indexOf(highest);
        const second = counts.reduce((a, b, i) => (i === index ? a : Math.max(a, b)), 0);
        const isBlank = highest > MIN_BLANK_FRACTION * total && highest > BLANK_PEAK_RATIO * second;
        return isBlank ? {value: start + (index + 0.5) * width, count: highest} : null;
    }

    private withoutBlankPixels(bins: Bins): Bins {
        if (!this.blank) {
            return bins;
        }
        // The value can be on the edge of a bin, so the pixels can be in the bin next to it.
        const center = Math.floor((this.blank.value - bins.start) / bins.width);
        let index = -1;
        for (let i = Math.max(0, center - 1); i <= Math.min(bins.counts.length - 1, center + 1); i++) {
            if (index < 0 || bins.counts[i] > bins.counts[index]) {
                index = i;
            }
        }
        // A finer bin can hold a few pixels less than the bin that the count is from.
        if (index < 0 || bins.counts[index] < this.blank.count / 2) {
            return bins;
        }
        const counts = bins.counts.slice();
        counts[index] = Math.max(0, counts[index] - this.blank.count);
        return {...bins, counts};
    }
}

/**
 * Returns the background of a channel. Another channel than the one that the noise is from can have
 * another background. It is taken from the histogram when the bins are fine enough.
 */
export function getBackground(histogram: Histogram, noise: NoiseEstimate): number {
    const bins = toBins(histogram);
    const total = bins ? sum(bins.counts) : 0;
    return bins && total > 0 && !noise.hasBlankPixels && noise.sigma > MIN_BINS_PER_SIGMA * bins.width ? valueAtCount(bins, total * 0.5) : noise.median;
}

/**
 * Chooses the scaling and the clip range that show the noise, the faint emission and the bright
 * sources of an image together.
 *
 * @param histogram - The histogram to take the range from.
 * @param noise - The noise of the image.
 * @param kind - Keeps this kind instead of choosing it, such as for another channel of the same image.
 */
export function getAutoScaling(histogram: Histogram, noise: NoiseEstimate, kind?: AutoScalingKind): AutoScaling | null {
    const bins = toBins(histogram);
    const total = bins ? sum(bins.counts) : 0;
    if (!bins || !(total > 0)) {
        return null;
    }

    const {sigma} = noise;
    const median = getBackground(histogram, noise);
    const lowest = valueAtCount(bins, total * LOW_FRACTION);
    const peak = valueAtCount(bins, total - Math.min(PEAK_PIXELS, total * (1 - HIGH_FRACTION)));
    const high = Math.max(valueAtCount(bins, total * HIGH_FRACTION), Math.min(peak, median + MAX_PEAK_SIGMA * sigma));
    const positive = (high - median) / sigma;
    const negative = (median - lowest) / sigma;

    if (!kind) {
        const isSigned = positive > BRIGHT_SIGMA && negative > BRIGHT_SIGMA && Math.max(positive, negative) < MAX_SIGNED_ASYMMETRY * Math.min(positive, negative);
        kind = isSigned ? "signed" : positive > BRIGHT_SIGMA ? "bright" : "faint";
    }

    if (kind === "signed") {
        const halfRange = Math.max(high - median, median - lowest);
        return halfRange > 0 ? {kind, scaling: FrameScaling.LINEAR, min: median - halfRange, max: median + halfRange} : null;
    }

    // Keep deep absorption in a faint image. Otherwise the lowest values are only noise.
    const min = kind === "faint" && negative > BRIGHT_SIGMA ? lowest : Math.max(lowest, median - LOW_CLIP_SIGMA * sigma);
    if (!(high > min)) {
        return null;
    }
    return kind === "bright" ? {kind, scaling: FrameScaling.ASINH, min, max: high, alpha: (LINEAR_SIGMA * sigma) / (high - min)} : {kind, scaling: FrameScaling.LINEAR, min, max: high};
}
