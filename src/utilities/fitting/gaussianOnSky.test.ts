import {type Mock} from "@rstest/core";
import * as AST from "ast_wrapper";

import "stores";

import {ellipseWithoutRotation, gaussianOnSky} from "./gaussianOnSky";

const ARCSEC = Math.PI / (180 * 3600);
const NO_ERRORS = {fwhm: {x: 0, y: 0}, angle: 0};
const CENTER = {x: 10, y: 20};

/** An image around a point on the sky. `toSky` gives how far a pixel is to the east and to the north, in arcsec. */
function mockSky(toSky: (x: number, y: number) => [number, number], {declination = 0, isLatitudeFirst = false} = {}) {
    (AST.transformPoint as Mock).mockImplementation((_wcs: unknown, x: number, y: number) => {
        const [east, north] = toSky(x - CENTER.x, y - CENTER.y).map(value => value * ARCSEC);
        // The point in 3D, on the plane that touches the sky at the center
        const [sin, cos] = [Math.sin(declination), Math.cos(declination)];
        const [px, py, pz] = [cos - north * sin, east, sin + north * cos];
        const [longitude, latitude] = [(Math.atan2(py, px) + 2 * Math.PI) % (2 * Math.PI), Math.atan2(pz, Math.hypot(px, py))];
        return isLatitudeFirst ? {x: latitude, y: longitude} : {x: longitude, y: latitude};
    });
}

function convert(shape: {fwhm: {x: number; y: number}; angle: number}, errors = NO_ERRORS, isLatitudeFirst = false) {
    return gaussianOnSky(shape, errors, 1 as never, CENTER, isLatitudeFirst);
}

describe("gaussianOnSky", () => {
    afterEach(() => {
        (AST.transformPoint as Mock).mockImplementation(() => ({x: 0, y: 0}));
    });

    test("keeps the angle of a usual image, where east is on the left", () => {
        mockSky((x, y) => [-0.5 * x, 0.5 * y]);
        const result = convert({fwhm: {x: 10, y: 4}, angle: 126.9}, {fwhm: {x: 0.2, y: 0.4}, angle: 3});
        expect(result?.values).toEqual({fwhm: {x: expect.closeTo(5), y: expect.closeTo(2)}, pa: expect.closeTo(126.9)});
        expect(result?.errors).toEqual({fwhm: {x: expect.closeTo(0.1), y: expect.closeTo(0.2)}, pa: expect.closeTo(3)});
    });

    test("counts to the east also where east is on the right", () => {
        mockSky((x, y) => [x, y]);
        expect(convert({fwhm: {x: 10, y: 4}, angle: 30})?.values.pa).toBeCloseTo(150);
    });

    test("adds the rotation of the image", () => {
        const [sin, cos] = [Math.sin(Math.PI / 6), Math.cos(Math.PI / 6)];
        // The north is at 30 degrees, counterclockwise from the y axis.
        mockSky((x, y) => [-x * cos - y * sin, -x * sin + y * cos]);
        expect(convert({fwhm: {x: 10, y: 4}, angle: 50})?.values.pa).toBeCloseTo(20);
        expect(convert({fwhm: {x: 10, y: 4}, angle: 10})?.values.pa).toBeCloseTo(160);
    });

    // From the eigenvalues of the covariance matrix, with numpy
    test("gives the shape of a tilted Gaussian of pixels that are not square", () => {
        mockSky((x, y) => [-0.36 * x, 0.72 * y]);
        const {values} = convert({fwhm: {x: 13.725, y: 6.826}, angle: 126.87})!;
        expect(values).toEqual({fwhm: {x: expect.closeTo(7.635, 3), y: expect.closeTo(3.18, 3)}, pa: expect.closeTo(156.464, 2)});
    });

    test.each([0, 45, 90, 126.9, 180, -30, 359])("gives the major axis first at the angle %s, whatever the order in the pixels", angle => {
        mockSky((x, y) => [-x, 3 * y]);
        const values = convert({fwhm: {x: 9, y: 4}, angle})!.values;
        expect(values.fwhm.x).toBeGreaterThan(values.fwhm.y);
        expect(values.fwhm.x * values.fwhm.y).toBeCloseTo(9 * 4 * 3);
        expect(values.pa).toBeGreaterThanOrEqual(0);
        expect(values.pa).toBeLessThan(180);
        const swapped = convert({fwhm: {x: 4, y: 9}, angle: angle + 90})!.values;
        expect(swapped.fwhm.x).toBeCloseTo(values.fwhm.x);
        expect(Math.abs(Math.sin(((swapped.pa - values.pa) * Math.PI) / 180))).toBeCloseTo(0);
    });

    test("is right near a pole and where the right ascension is 0", () => {
        mockSky((x, y) => [-x, y], {declination: ((90 - 1 / 3600) * Math.PI) / 180});
        expect(convert({fwhm: {x: 10, y: 4}, angle: 30})?.values).toEqual({fwhm: {x: expect.closeTo(10), y: expect.closeTo(4)}, pa: expect.closeTo(30)});
    });

    test("knows an image with the latitude first", () => {
        mockSky((x, y) => [-x, y], {declination: 1, isLatitudeFirst: true});
        expect(convert({fwhm: {x: 10, y: 4}, angle: 30}, NO_ERRORS, true)?.values.pa).toBeCloseTo(30);
    });

    test("has no angle to speak of for a circle, and nothing outside of the sky", () => {
        mockSky((x, y) => [-x, y]);
        expect(convert({fwhm: {x: 5, y: 5}, angle: 30}, {fwhm: {x: 1, y: 1}, angle: 1})?.errors.pa).toBe(90);
        (AST.transformPoint as Mock).mockImplementation(() => ({x: -Number.MAX_VALUE, y: -Number.MAX_VALUE}));
        expect(convert({fwhm: {x: 5, y: 4}, angle: 30})).toBeNull();
    });
});

describe("ellipseWithoutRotation", () => {
    test("is a polygon on the ellipse if it is tilted", () => {
        const {isPolygon, points} = ellipseWithoutRotation(CENTER, {x: 6, y: 2}, 30);
        expect(isPolygon).toBe(true);
        points.forEach(({x, y}) => {
            const [dx, dy] = [x - CENTER.x, y - CENTER.y];
            const [sin, cos] = [0.5, Math.sqrt(3) / 2];
            expect(((-dx * sin + dy * cos) / 6) ** 2 + ((dx * cos + dy * sin) / 2) ** 2).toBeCloseTo(1);
        });
    });
});
