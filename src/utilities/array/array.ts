import {type Point2D} from "models";

import {minMaxArray} from "../math/math";
import {type TypedArray} from "../Processed/Processed";

export function computeHistogramBins(data: ArrayLike<number> | TypedArray, numBins: number): {bins: Point2D[]; binSize: number; start: number; binIndices: number[][]} {
    if (!data?.length || numBins <= 0) {
        return {bins: [], binSize: 0, start: 0, binIndices: []};
    }

    const {minVal, maxVal} = minMaxArray(data);

    if (!isFinite(minVal) || !isFinite(maxVal)) {
        return {bins: [], binSize: 0, start: 0, binIndices: []};
    }

    const fraction = 1.001;
    const start = minVal;
    const end = start + (maxVal - minVal) * fraction;
    const binSize = (end - start) / numBins;

    if (binSize <= 0) {
        const validIndices: number[] = [];
        for (let i = 0; i < data.length; i++) {
            if (Number.isFinite(data[i])) {
                validIndices.push(i);
            }
        }
        return {bins: [{x: minVal, y: validIndices.length}], binSize: 0, start: minVal, binIndices: [validIndices]};
    }

    const counts = new Array<number>(numBins).fill(0);
    const binIndices: number[][] = Array.from({length: numBins}, () => []);
    for (let i = 0; i < data.length; i++) {
        const val = data[i];
        if (!Number.isFinite(val)) {
            continue;
        }
        let binIndex = Math.floor((val - start) / binSize);
        if (binIndex < 0) {
            continue;
        }
        if (binIndex >= numBins) {
            binIndex = numBins - 1;
        }
        counts[binIndex]++;
        binIndices[binIndex].push(i);
    }

    const bins: Point2D[] = new Array(numBins);
    for (let i = 0; i < numBins; i++) {
        bins[i] = {x: start + (i + 0.5) * binSize, y: counts[i]};
    }
    return {bins, binSize, start, binIndices};
}

// Supports sorted array in incremental or decremental order
export function binarySearchByX(sortedArray: readonly Point2D[], x: number): {point: Point2D; index: number} | null {
    if (!sortedArray || sortedArray.length === 0 || x === null || x === undefined || !isFinite(x)) {
        return null;
    }

    const length = sortedArray.length;
    const first = sortedArray[0];
    const last = sortedArray[length - 1];
    if (!first || !last) {
        return null;
    }
    const isIncremental = first.x <= last.x;
    if (isIncremental) {
        if (x <= first.x) {
            return {point: first, index: 0};
        } else if (x >= last.x) {
            return {point: last, index: length - 1};
        }
    } else {
        if (x >= first.x) {
            return {point: first, index: 0};
        } else if (x <= last.x) {
            return {point: last, index: length - 1};
        }
    }

    // binary search for the nearest point by x
    let start = 0;
    let end = length - 1;
    while (start <= end) {
        const middle = Math.floor((start + end) / 2);
        const midPoint = sortedArray[middle];
        if (!midPoint) {
            return null;
        }
        if (x === midPoint.x) {
            return {point: midPoint, index: middle};
        }
        if (isIncremental) {
            if (x < midPoint.x) {
                end = middle - 1;
            } else {
                start = middle + 1;
            }
        } else {
            if (x > midPoint.x) {
                end = middle - 1;
            } else {
                start = middle + 1;
            }
        }
    }
    if (start >= sortedArray.length || start < 0 || end >= sortedArray.length || end < 0) {
        return null;
    }
    const startPoint = sortedArray[start];
    const endPoint = sortedArray[end];
    if (!startPoint || !endPoint) {
        return null;
    }
    const closer = Math.abs(startPoint.x - x) < Math.abs(x - endPoint.x) ? start : end;
    return {point: sortedArray[closer]!, index: closer};
}

export const Distinct = (value: any, index: number, self: Array<any>) => {
    return self.indexOf(value) === index;
};

/**
 * Returns the rows as runs of consecutive rows, in increasing order. Each run is the first and the
 * last row, both included. For example, [5, 0, 2, 1] becomes [[0, 2], [5, 5]]. Rows that are not
 * integers of 0 or more are left out, and a row given twice is kept once.
 */
export function toRowRanges(rows: readonly number[]): [number, number][] {
    const sorted = [...new Set(rows.filter(row => Number.isInteger(row) && row >= 0))].sort((a, b) => a - b);
    const ranges: [number, number][] = [];
    for (const row of sorted) {
        const last = ranges[ranges.length - 1];
        if (last && row === last[1] + 1) {
            last[1] = row;
        } else {
            ranges.push([row, row]);
        }
    }
    return ranges;
}

/**
 * Returns the valid runs in increasing order, with runs that overlap or touch joined into one. A
 * valid run is two integers of 0 or more, with the first not after the last.
 */
function mergeRowRanges(ranges: unknown): [number, number][] {
    if (!Array.isArray(ranges)) {
        return [];
    }
    const valid = ranges.filter((range): range is [number, number] => Array.isArray(range) && range.length === 2 && range.every(row => Number.isInteger(row) && row >= 0) && range[0] <= range[1]);
    const merged: [number, number][] = [];
    for (const [first, last] of [...valid].sort((a, b) => a[0] - b[0])) {
        const previous = merged[merged.length - 1];
        if (previous && first <= previous[1] + 1) {
            previous[1] = Math.max(previous[1], last);
        } else {
            merged.push([first, last]);
        }
    }
    return merged;
}

/**
 * Returns the rows of runs that `toRowRanges` made, in increasing order. Rows from `rowCount` on are
 * left out, and so is a run that is not valid.
 */
export function fromRowRanges(ranges: unknown, rowCount: number): number[] {
    const rows: number[] = [];
    for (const [first, last] of mergeRowRanges(ranges)) {
        for (let row = first; row <= Math.min(last, rowCount - 1); row++) {
            rows.push(row);
        }
    }
    return rows;
}

/** Returns the number of rows in runs that `toRowRanges` made. A row in two runs is counted once, and a run that is not valid is not counted. */
export function countRowRanges(ranges: unknown): number {
    return mergeRowRanges(ranges).reduce((count, [first, last]) => count + last - first + 1, 0);
}
