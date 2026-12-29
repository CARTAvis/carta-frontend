import {OverlayCorner} from "enums";

import {getCornerPlacement, getCornerPosition, isPointInBox} from "./overlayPlacement";

const PANEL = {width: 400, height: 200};
const SIZE = {width: 50, height: 20};

describe("getCornerPosition", () => {
    test.each([
        [OverlayCorner.BottomLeft, {x: 15, y: 160}],
        [OverlayCorner.BottomRight, {x: 335, y: 160}],
        [OverlayCorner.TopLeft, {x: 15, y: 20}],
        [OverlayCorner.TopRight, {x: 335, y: 20}]
    ])("places a box at the %s corner with a padding of 10 and a shift of (5, 10)", (corner, expected) => {
        expect(getCornerPosition({corner, shiftX: 5, shiftY: 10}, SIZE, PANEL, 10)).toEqual(expected);
    });

    test("uses the bottom-left corner when no corner is given", () => {
        expect(getCornerPosition({}, SIZE, PANEL, 10)).toEqual({x: 10, y: 170});
    });

    test("keeps the box inside the panel", () => {
        expect(getCornerPosition({corner: OverlayCorner.BottomRight, shiftX: 1000, shiftY: 1000}, SIZE, PANEL, 10)).toEqual({x: 0, y: 0});
    });
});

describe("below the cursor information", () => {
    test("a box at a top corner moves only as far as it has to", () => {
        const topOf = (corner: OverlayCorner, shiftY: number) => getCornerPosition({corner, shiftX: 0, shiftY}, SIZE, PANEL, 10, 20).y;
        expect(topOf(OverlayCorner.TopLeft, 0)).toBe(30);
        expect(topOf(OverlayCorner.TopRight, 15)).toBe(30);
        expect(topOf(OverlayCorner.TopRight, 50)).toBe(60);
        expect(topOf(OverlayCorner.BottomLeft, 0)).toBe(getCornerPosition({corner: OverlayCorner.BottomLeft}, SIZE, PANEL, 10).y);
    });

    test("a box that is dragged along it stays at its corner, and one that is dragged away from it gets a shift", () => {
        const shiftOf = (top: number) => getCornerPlacement({left: 10, top, ...SIZE}, PANEL, 10, 20).shiftY;
        expect([12, 30, 31].map(shiftOf)).toEqual([0, 0, 21]);
    });
});

describe("getCornerPlacement", () => {
    test.each([OverlayCorner.BottomLeft, OverlayCorner.BottomRight, OverlayCorner.TopLeft, OverlayCorner.TopRight])("reverses getCornerPosition at the %s corner", corner => {
        const position = getCornerPosition({corner, shiftX: 30, shiftY: 15}, SIZE, PANEL, 10);
        expect(getCornerPlacement({left: position.x, top: position.y, ...SIZE}, PANEL, 10)).toEqual({corner, shiftX: 30, shiftY: 15});
    });

    test("picks the corner nearest to the center of the box", () => {
        // The center (230, 90) is right of the middle of the panel and above it
        expect(getCornerPlacement({left: 205, top: 80, ...SIZE}, PANEL, 10)).toEqual({corner: OverlayCorner.TopRight, shiftX: 135, shiftY: 70});
    });

    test("does not return a negative shift for a box inside the padding", () => {
        expect(getCornerPlacement({left: 2, top: 178, ...SIZE}, PANEL, 10)).toEqual({corner: OverlayCorner.BottomLeft, shiftX: 0, shiftY: 0});
    });
});

describe("isPointInBox", () => {
    test("checks a point against a box with a margin", () => {
        const box = {left: 10, top: 10, ...SIZE};
        expect(isPointInBox({x: 60, y: 30}, box)).toBe(true);
        expect(isPointInBox({x: 62, y: 30}, box)).toBe(false);
        expect(isPointInBox({x: 62, y: 30}, box, 3)).toBe(true);
    });
});
