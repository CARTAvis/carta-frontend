import {type Point2D} from "models";

import {simplifyPolygon, traceContours} from "./contour";

const GetArea = (points: Point2D[]) => Math.abs(points.reduce((sum, a, i) => sum + a.x * points[(i + 1) % points.length].y - a.y * points[(i + 1) % points.length].x, 0)) / 2;

describe("traceContours", () => {
    const size = 41;
    const createImage = (getValue: (x: number, y: number) => number) => Float32Array.from({length: size * size}, (_, i) => getValue(i % size, Math.floor(i / size)));

    test("follows the level of a source between the pixels", () => {
        const [contour, ...others] = traceContours(
            createImage((x, y) => 10 - Math.hypot(x - 20.3, y - 18.6)),
            size,
            size,
            2
        );
        expect(others).toEqual([]);
        contour.forEach(({x, y}) => expect(Math.abs(Math.hypot(x - 20.3, y - 18.6) - 8)).toBeLessThan(0.05));
    });

    test("closes the contour of a source at the edge of the image, and around blank pixels", () => {
        const contours = traceContours(
            createImage((x, y) => (x === 20 && y === 20 ? NaN : 1)),
            size,
            size,
            0.5
        );
        expect(contours.map(GetArea).sort((a, b) => b - a)).toEqual([size * size - 0.5, 0.5]);
    });

    test("keeps sources apart that only touch at a corner", () => {
        const contours = traceContours([1, 0, 0, 1], 2, 2, 0.5);
        expect(contours.map(GetArea)).toEqual([0.5, 0.5]);
    });
});

describe("simplifyPolygon", () => {
    test("stays within the tolerance with far fewer points", () => {
        const circle = Array.from({length: 400}, (_, i) => ({x: 50 * Math.cos((i * Math.PI) / 200), y: 50 * Math.sin((i * Math.PI) / 200)}));
        const simplified = simplifyPolygon(circle, 0.5);
        expect(simplified.length).toBeLessThan(40);
        simplified.forEach((a, i) => {
            const b = simplified[(i + 1) % simplified.length];
            expect(Math.hypot((a.x + b.x) / 2, (a.y + b.y) / 2)).toBeGreaterThan(49.49);
        });
    });

    test("keeps the corners of a rectangle only", () => {
        const [rectangle] = traceContours(new Float32Array(12).fill(1), 4, 3, 0.5);
        expect(simplifyPolygon(rectangle, 0.5).length).toBeLessThanOrEqual(5);
        expect(simplifyPolygon([], 1)).toEqual([]);
    });
});
