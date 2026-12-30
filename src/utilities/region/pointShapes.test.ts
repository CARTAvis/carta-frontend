import {CARTA} from "carta-protobuf";

import {CROSSHAIR_CORNERS, crosshairLines, hasCrosshairCorner, isCrosshair, pointWidthFor} from "./pointShapes";

import Shape = CARTA.PointAnnotationShape;

describe("the crosshairs", () => {
    test("have four lines that stay out of the middle", () => {
        const lines = crosshairLines(Shape.CROSSHAIR, 80, 25);
        expect(lines).toHaveLength(4);
        for (const {start, end} of lines) {
            expect(Math.hypot(start.x, start.y)).toBe(10);
            expect(Math.hypot(end.x, end.y)).toBe(40);
        }
    });

    test.each([
        [Shape.CROSSHAIR_UPPER_RIGHT, 40, -40],
        [Shape.CROSSHAIR_UPPER_LEFT, -40, -40],
        [Shape.CROSSHAIR_LOWER_LEFT, -40, 40],
        [Shape.CROSSHAIR_LOWER_RIGHT, 40, 40]
    ])("shape %d has the two lines beside its corner", (shape, x, y) => {
        const ends = crosshairLines(shape, 80, 33).map(({end}) => end);
        expect(ends).toHaveLength(2);
        expect(ends.reduce((sum, end) => sum + end.x, 0)).toBe(x);
        expect(ends.reduce((sum, end) => sum + end.y, 0)).toBe(y);
    });

    test("are the shapes from 8 on, and each has lines", () => {
        const shapes = Object.values(Shape).filter((shape): shape is Shape => typeof shape === "number");
        expect(shapes.filter(isCrosshair)).toEqual([8, 9, 10, 11, 12]);
        expect(shapes.filter(shape => crosshairLines(shape, 10, 33).length > 0)).toEqual([8, 9, 10, 11, 12]);
        expect(shapes.filter(hasCrosshairCorner).sort()).toEqual(CROSSHAIR_CORNERS.map(({value}) => value).sort());
    });

    test("have a size of their own, unless the user prefers one for them", () => {
        expect(pointWidthFor(Shape.CROSSHAIR, {shape: Shape.SQUARE, width: 9})).toBe(80);
        expect(pointWidthFor(Shape.CROSSHAIR_LOWER_LEFT, {shape: Shape.CROSSHAIR, width: 120})).toBe(120);
        expect(pointWidthFor(Shape.BOX, {shape: Shape.CROSSHAIR, width: 120})).toBe(6);
        expect(pointWidthFor(Shape.BOX, {shape: Shape.SQUARE, width: 9})).toBe(9);
    });
});
