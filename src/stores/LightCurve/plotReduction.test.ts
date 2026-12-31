import {reducePoints} from "./plotReduction";

describe("reducePoints", () => {
    /** A wave with one high peak and one deep dip, and an error of 0.1 */
    const wave = Array.from({length: 10_000}, (_, x) => {
        const y = x === 5003 ? 50 : x === 7001 ? -40 : Math.sin(x / 700);
        return {x, y, errorRange: [y - 0.1, y + 0.1] as [number, number]};
    });

    test("keeps few points as they are", () => {
        const points = wave.slice(0, 200);
        expect(reducePoints(points, 0, 199, 100)).toEqual({points, errors: []});
        expect(reducePoints(points, 0, 0, 10).points).toBe(points);
    });

    test("has at most two points for each pixel, in the order of the axis, with every peak and dip", () => {
        const {points} = reducePoints(wave, 0, 9999, 100);
        expect(points.length).toBeLessThanOrEqual(200);
        expect(points.every(({x}, i) => !i || x > points[i - 1].x)).toBe(true);
        const values = points.map(({y}) => y);
        expect([Math.max(...values), Math.min(...values)]).toEqual([50, -40]);
    });

    test("has the errors of each column apart from its points", () => {
        const {points, errors} = reducePoints(wave, 0, 9999, 100);
        expect(points.every(({errorRange}) => errorRange === undefined)).toBe(true);
        expect(errors).toHaveLength(100);
        expect(errors[0].x[0]).toBe(0);
        expect(errors[99].x[1]).toBeCloseTo(9999);
        const peak = errors.find(({x: [left, right]}) => left <= 5003 && 5003 < right)!;
        expect(peak.y[1]).toBe(50.1);
        expect(peak.y[0]).toBeLessThan(1);
    });

    test("reduces the points above and below the noise apart", () => {
        const points = wave.map(point => ({...point, isDetected: point.x % 2 === 0}));
        const {points: reduced, errors} = reducePoints(points, 0, 9999, 100);
        for (const isDetected of [true, false]) {
            const kind = points.filter(point => point.isDetected === isDetected);
            const highest = Math.max(...kind.map(({y}) => y));
            expect(Math.max(...reduced.filter(point => point.isDetected === isDetected).map(({y}) => y))).toBe(highest);
            expect(errors.filter(column => column.isDetected === isDetected)).toHaveLength(100);
        }
        // The peak at 5003 is below the noise here, so the errors of the others do not reach it.
        expect(Math.max(...errors.filter(({isDetected}) => isDetected).map(({y}) => y[1]))).toBeLessThan(2);
    });

    test("keeps the error bar of a point that is alone in its column", () => {
        const dense = wave.slice(0, 1000);
        const alone = {x: 5000, y: 3, errorRange: [2, 4] as [number, number]};
        const {points, errors} = reducePoints([...dense, alone], 0, 9999, 100);
        expect(points.at(-1)).toBe(alone);
        expect(errors.every(({x}) => x[1] < 1100)).toBe(true);
    });

    test("has all points of a small range, and the next ones on both sides", () => {
        expect(reducePoints(wave, 5000.5, 5100.5, 100)).toEqual({points: wave.slice(5000, 5102), errors: []});
    });

    test("takes points in any order", () => {
        expect(reducePoints([...wave].reverse(), 0, 9999, 100).points).toEqual(reducePoints(wave, 0, 9999, 100).points);
    });
});
