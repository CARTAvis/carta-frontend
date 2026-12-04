import {type Point2D} from "models";

import {binarySearchByX, computeHistogramBins, countRowRanges, fromRowRanges, toRowRanges} from "./array";

test("handles empty and all-invalid histogram input", () => {
    expect(computeHistogramBins([], 10)).toEqual({bins: [], binSize: 0, start: 0, binIndices: []});
    expect(computeHistogramBins([NaN, NaN], 10)).toEqual({bins: [], binSize: 0, start: 0, binIndices: []});
});

test("keeps identical histogram values in one bin", () => {
    expect(computeHistogramBins([4, 4, NaN], 10)).toEqual({bins: [{x: 4, y: 2}], binSize: 0, start: 4, binIndices: [[0, 1]]});
});

test("ignores non-finite histogram values", () => {
    expect(computeHistogramBins([1, Infinity, 3, -Infinity, NaN], 2)).toEqual({
        bins: [
            {x: 1.5005, y: 1},
            {x: 2.5015, y: 1}
        ],
        binSize: 1.001,
        start: 1,
        binIndices: [[0], [2]]
    });
});

test("test binarySearchByX with sorted array in incremental/decremental order", () => {
    const incremental: Point2D[] = [
        {x: -1, y: 0},
        {x: 134, y: 0},
        {x: 232, y: 0},
        {x: 234, y: 0},
        {x: 587, y: 0},
        {x: 623, y: 0},
        {x: 793, y: 0},
        {x: 882, y: 0},
        {x: 963, y: 0},
        {x: 1074, y: 0}
    ];
    const decremental: Point2D[] = [
        {x: 20, y: 0},
        {x: 17, y: 0},
        {x: 9, y: 0},
        {x: 7, y: 0},
        {x: 6.5, y: 0},
        {x: 4, y: 0},
        {x: 3, y: 0},
        {x: 2, y: 0},
        {x: 1, y: 0},
        {x: -15, y: 0}
    ];

    const empty: Point2D[] = [
        {x: NaN, y: NaN},
        {x: NaN, y: NaN},
        {x: NaN, y: NaN},
        {x: NaN, y: NaN}
    ];

    expect(binarySearchByX([], 10)).toEqual(null);
    expect(binarySearchByX(incremental, NaN)).toEqual(null);

    expect(binarySearchByX(incremental, -99)).toEqual({point: {x: -1, y: 0}, index: 0});
    expect(binarySearchByX(incremental, 0)).toEqual({point: {x: -1, y: 0}, index: 0});
    expect(binarySearchByX(incremental, 453)).toEqual({point: {x: 587, y: 0}, index: 4});
    expect(binarySearchByX(incremental, 2048)).toEqual({point: {x: 1074, y: 0}, index: 9});

    expect(binarySearchByX(decremental, 999)).toEqual({point: {x: 20, y: 0}, index: 0});
    expect(binarySearchByX(decremental, 5)).toEqual({point: {x: 4, y: 0}, index: 5});
    expect(binarySearchByX(decremental, 0)).toEqual({point: {x: 1, y: 0}, index: 8});
    expect(binarySearchByX(decremental, -33)).toEqual({point: {x: -15, y: 0}, index: 9});

    expect(binarySearchByX(empty, 999)).toEqual(null);
    expect(binarySearchByX(empty, -33)).toEqual(null);
    expect(binarySearchByX(empty, 5)).toEqual(null);
    expect(binarySearchByX(empty, 0)).toEqual(null);
});

test("test binarySearchByX with sparse spatial profile arrays", () => {
    const sparseSpatialProfile = new Array<Point2D | undefined>(4);
    sparseSpatialProfile[2] = {x: 2, y: 1};

    expect(binarySearchByX(sparseSpatialProfile as Point2D[], 2)).toEqual(null);
    expect(binarySearchByX(sparseSpatialProfile as Point2D[], 10)).toEqual(null);
});

describe("row ranges", () => {
    test("joins consecutive rows into runs and keeps each row once", () => {
        expect(toRowRanges([5, 0, 2, 1, 2, 7])).toEqual([
            [0, 2],
            [5, 5],
            [7, 7]
        ]);
        expect(toRowRanges([])).toEqual([]);
        expect(toRowRanges([-1, 1.5, NaN, 3])).toEqual([[3, 3]]);
    });

    test("gives back the rows of the runs, below the row count", () => {
        expect(fromRowRanges(toRowRanges([5, 0, 2, 1]), 10)).toEqual([0, 1, 2, 5]);
        expect(fromRowRanges([[3, 6]], 5)).toEqual([3, 4]);
        expect(countRowRanges([[3, 6]])).toBe(4);
    });

    test("counts a row in two runs once", () => {
        const ranges = [
            [4, 8],
            [0, 5],
            [9, 9]
        ];
        expect(fromRowRanges(ranges, 20)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
        expect(countRowRanges(ranges)).toBe(10);
    });

    test("leaves out runs that are not valid", () => {
        const ranges = [[2, 1], [1], [-1, 0], [0.5, 2], "0", [4, 4]];
        expect(fromRowRanges(ranges, 10)).toEqual([4]);
        expect(countRowRanges(ranges)).toBe(1);
        expect(fromRowRanges(undefined, 10)).toEqual([]);
        expect(countRowRanges(undefined)).toBe(0);
    });
});
