import {nearestPoint, plotRangeOf, withLimits} from "./plotRange";

describe("plotRangeOf", () => {
    test("fits the values and their errors, and does not add 0", () => {
        const range = plotRangeOf([
            {x: 0, y: 2, error: 1},
            {x: 10, y: 5, error: 1}
        ])!;
        expect(range.xMin).toBeCloseTo(-0.4);
        expect(range.xMax).toBeCloseTo(10.4);
        expect(range.yMin).toBeCloseTo(0.7);
        expect(range.yMax).toBeCloseTo(6.3);
    });

    test("fits a logarithmic axis without the values that it cannot show", () => {
        const range = plotRangeOf(
            [
                {x: 0, y: 0.01, error: 0.02},
                {x: 1, y: 100},
                {x: 2, y: 0},
                {x: 50, y: -3}
            ],
            true
        )!;
        // Four decades, with 6% of them on both sides
        expect(Math.log10(range.yMin)).toBeCloseTo(-2.24);
        expect(Math.log10(range.yMax)).toBeCloseTo(2.24);
        expect(range.xMax).toBeLessThan(2);
    });

    test("has space for the arrows of upper limits", () => {
        const points = [
            {x: 0, y: 0, error: 5},
            {x: 1, y: 10}
        ];
        const [limit, detected] = points;
        expect(plotRangeOf([{...limit, isUpperLimit: true}, detected])!.yMin).toBeCloseTo(-1.4);
        expect(plotRangeOf([limit, detected])!.yMin).toBeCloseTo(-5.9);
    });

    test("takes one value, equal values, and none", () => {
        for (const isLogY of [false, true]) {
            const {xMin, xMax, yMin, yMax} = plotRangeOf([{x: 3, y: 7}], isLogY)!;
            expect(xMin < 3 && xMax > 3 && yMin < 7 && yMax > 7).toBe(true);
        }
        const zero = plotRangeOf([{x: 3, y: 0}])!;
        expect(zero.yMin < 0 && zero.yMax > 0).toBe(true);
        expect(plotRangeOf([])).toBeUndefined();
        expect(plotRangeOf([{x: 3, y: -1}], true)).toBeUndefined();
    });
});

describe("withLimits", () => {
    const range = {xMin: 0, xMax: 1, yMin: 1, yMax: 100};

    test("has the typed ends, and those of the values for the others", () => {
        expect(withLimits(range, {})).toEqual(range);
        expect(withLimits(range, {min: 0})).toEqual({...range, yMin: 0});
        expect(withLimits(range, {min: 5, max: 6})).toEqual({...range, yMin: 5, yMax: 6});
    });

    test("keeps the length of the axis if all values are outside of a typed end", () => {
        expect(withLimits(range, {min: 200})).toEqual({...range, yMin: 200, yMax: 299});
        expect(withLimits(range, {max: -1})).toEqual({...range, yMin: -100, yMax: -1});
        expect(withLimits(range, {min: 200}, true)).toEqual({...range, yMin: 200, yMax: 20000});
        expect(withLimits(range, {max: 0.5}, true)).toEqual({...range, yMin: 0.005, yMax: 0.5});
    });
});

describe("nearestPoint", () => {
    const range = {xMin: 0, xMax: 100, yMin: 1, yMax: 1000};
    const points = [
        {x: 50, y: 10},
        {x: 50, y: 900},
        {x: 52, y: -5}
    ];

    test("uses the distance on the screen in both directions", () => {
        expect(nearestPoint(points, 51, 800, range, 100, 100)?.point).toBe(points[1]);
        expect(nearestPoint(points, 53, 0, range, 100, 100)?.point).toBe(points[2]);
        // In a high plot, the vertical distance counts more.
        const pair = [
            {x: 40, y: 500},
            {x: 50, y: 600}
        ];
        expect(nearestPoint(pair, 50, 500, range, 1000, 100)?.point).toBe(pair[1]);
        expect(nearestPoint(pair, 50, 500, range, 100, 1000)?.point).toBe(pair[0]);
    });

    test("uses the distance on a logarithmic axis, without the values that it does not show", () => {
        expect(nearestPoint(points, 50, 90, range, 100, 100, true)?.point).toBe(points[0]);
        expect(nearestPoint(points, 50, 100, range, 100, 100, true)?.point).toBe(points[1]);
        expect(nearestPoint(points, 52, 1, range, 100, 100, true)?.point).toBe(points[0]);
    });

    test("uses only the horizontal distance without y", () => {
        expect(nearestPoint(points, 53, undefined, range, 100, 100)).toEqual({point: points[2], distance: 1});
        expect(nearestPoint([], 53, undefined, range, 100, 100)).toBeUndefined();
    });
});
