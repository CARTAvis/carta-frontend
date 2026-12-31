import {CARTA} from "carta-protobuf";

// Load the stores first, because of circular imports
import "stores";

import {readCards} from "../../../ast_wrapper/readCards.testUtils";
import {useRealAst} from "../../../ast_wrapper/realAst.testUtils";

import {ellipseOfBeam, outlinesOf} from "./MeasuredAreaComponent";

describe("ellipseOfBeam", () => {
    useRealAst();

    /** Pixel 110, 90 is at this declination. The pixels have 0.5 arcsec, and the east is to the left. */
    const coordinatesAt = (declination: number) =>
        readCards([
            "NAXIS   = 2",
            "NAXIS1  = 200",
            "NAXIS2  = 200",
            "CTYPE1  = 'RA---TAN'",
            "CTYPE2  = 'DEC--TAN'",
            "CRPIX1  = 110",
            "CRPIX2  = 90",
            "CRVAL1  = 50",
            `CRVAL2  = ${declination}`,
            `CDELT1  = ${-0.5 / 3600}`,
            `CDELT2  = ${0.5 / 3600}`
        ])!;
    const farthest = (points: {x: number; y: number}[]) => points.reduce((far, point) => (Math.hypot(point.x - 110, point.y - 90) > Math.hypot(far.x - 110, far.y - 90) + 1e-6 ? point : far));
    const directions = [
        ["north", 0, 110, 98],
        ["east, which is to the left", 90, 102, 90],
        ["northeast", 45, 110 - 8 / Math.SQRT2, 90 + 8 / Math.SQRT2]
    ] as const;

    // The pole is 2 pixels away from the last position.
    test.each([60, -60, 90 - 1 / 3600].flatMap(declination => directions.map(direction => [declination, ...direction] as const)))(
        "at a declination of %s degrees, a beam of 2 arcsec has its major axis toward %s, 8 pixels away at twice the FWHM",
        (declination, _name, pa, x, y) => {
            const points = ellipseOfBeam(coordinatesAt(declination), {x: 110, y: 90}, {majorAxis: 2, minorAxis: 1, pa}, 2);
            const far = farthest(points);
            // The other end of the axis is as far away.
            const isOtherEnd = Math.hypot(far.x - x, far.y - y) > 8;
            expect(isOtherEnd ? 220 - far.x : far.x).toBeCloseTo(x, 2);
            expect(isOtherEnd ? 180 - far.y : far.y).toBeCloseTo(y, 2);
            expect(Math.min(...points.map(point => Math.hypot(point.x - 110, point.y - 90)))).toBeCloseTo(4, 2);
        }
    );

    test("has no points at a pole itself, where there is no north", () => {
        expect(ellipseOfBeam(coordinatesAt(90), {x: 110, y: 90}, {majorAxis: 2, minorAxis: 1, pa: 0}, 2)).toEqual([]);
    });
});

describe("outlinesOf", () => {
    const types = CARTA.RegionType;
    const center = {x: 10, y: 20};
    const boxOf = (points: {x: number; y: number}[]) =>
        [Math.min(...points.map(({x}) => x)), Math.max(...points.map(({x}) => x)), Math.min(...points.map(({y}) => y)), Math.max(...points.map(({y}) => y))].map(value => Number(value.toFixed(6)));

    test.each([
        ["the first radius of an ellipse is the one along y", types.ELLIPSE, [center, {x: 4, y: 2}], 0, 1, [[8, 12, 16, 24]]],
        ["a turned ellipse", types.ELLIPSE, [center, {x: 4, y: 2}], 90, 2, [[2, 18, 16, 24]]],
        [
            "an annulus has its hole",
            types.ANNULUS,
            [center, {x: 4, y: 4}, {x: 2, y: 2}],
            0,
            1,
            [
                [6, 14, 16, 24],
                [8, 12, 18, 22]
            ]
        ],
        ["a ring around an annulus has no regard to the hole", types.ANNULUS, [center, {x: 4, y: 4}, {x: 2, y: 2}], 0, 2, [[2, 18, 12, 28]]],
        ["a rectangle has whole widths", types.RECTANGLE, [center, {x: 4, y: 2}], 0, 1.5, [[7, 13, 18.5, 21.5]]],
        [
            "a polygon",
            types.POLYGON,
            [
                {x: 0, y: 0},
                {x: 10, y: 0},
                {x: 5, y: 10}
            ],
            0,
            2,
            [[-5, 15, -5, 15]]
        ],
        ["a point has none", types.POINT, [center], 0, 1, []]
    ])("%s", (_name, regionType, controlPoints, rotation, factor, boxes) => {
        expect(outlinesOf({regionType, controlPoints, rotation}, factor).map(boxOf)).toEqual(boxes);
    });
});
