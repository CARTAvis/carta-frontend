import {reducePoints} from "./plotReduction";

describe("reducePoints", () => {
    /** A wave with one high peak and one deep dip, and an error of 0.1 */
    const wave = Array.from({length: 10_000}, (_, x) => {
        const y = x === 5003 ? 50 : x === 7001 ? -40 : Math.sin(x / 700);
        return {x, y, errorRange: [y - 0.1, y + 0.1] as [number, number]};
    });

    test("keeps few points as they are", () => {
        const points = wave.slice(0, 200);
        expect(reducePoints(points, 0, 199, 100)).toBe(points);
        expect(reducePoints(points, 0, 0, 10)).toBe(points);
    });

    test("has at most two points for each pixel, in the order of the axis, with every peak and dip and all errors", () => {
        const reduced = reducePoints(wave, 0, 9999, 100);
        expect(reduced.length).toBeLessThanOrEqual(200);
        expect(reduced.every(({x}, i) => !i || x > reduced[i - 1].x)).toBe(true);
        const values = reduced.map(({y}) => y);
        expect([Math.max(...values), Math.min(...values)]).toEqual([50, -40]);
        const bars = reduced.filter(({errorRange}) => errorRange);
        expect(bars).toHaveLength(100);
        expect(bars.some(({y, errorRange}) => y === 50 && errorRange![1] === 50.1 && errorRange![0] < 1)).toBe(true);
    });

    test("has all points of a small range, and the next ones on both sides", () => {
        const reduced = reducePoints(wave, 5000.5, 5100.5, 100);
        expect(reduced).toEqual(wave.slice(5000, 5102));
    });

    test("takes points in any order", () => {
        expect(reducePoints([...wave].reverse(), 0, 9999, 100).map(({x, y}) => [x, y])).toEqual(reducePoints(wave, 0, 9999, 100).map(({x, y}) => [x, y]));
    });
});
