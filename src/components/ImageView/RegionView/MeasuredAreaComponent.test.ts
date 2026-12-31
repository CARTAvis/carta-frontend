import {rs} from "@rstest/core";

// An image at a declination of 60 degrees with pixels of 0.5 arcsec. East is to the left, and pixel 100, 100 is at a right ascension of 1.
rs.mock("utilities", () => ({
    ...rs.requireActual("utilities/math2d/math2d"),
    getRegionCenterFromPoints: () => ({x: 5, y: 5}),
    getColorForTheme: (color: string) => color,
    transformPoint: (_wcs: unknown, {x, y}: {x: number; y: number}, isForward = true) => {
        const pixel = (0.5 * Math.PI) / 648000;
        const declination = Math.PI / 3;
        return isForward ? {x: 1 - ((x - 100) * pixel) / Math.cos(declination), y: declination + (y - 100) * pixel} : {x: 100 - ((x - 1) * Math.cos(declination)) / pixel, y: 100 + (y - declination) / pixel};
    }
}));
rs.mock("stores", () => ({AppStore: {Instance: {}}}));
rs.mock("stores/Photometry/measurement", () => ({PhotometryMethod: {PointSource: "point-source"}, POINT_APERTURE_RADIUS: 1.5}));
rs.mock("stores/ImageGeneration/ImageGenerationRequests", () => ({}));
rs.mock("./shared", () => ({}));

import {CARTA} from "carta-protobuf";

import {ellipseOfBeam, outlinesOf} from "./MeasuredAreaComponent";

describe("ellipseOfBeam", () => {
    const farthest = (points: {x: number; y: number}[]) => points.reduce((far, point) => (Math.hypot(point.x - 110, point.y - 90) > Math.hypot(far.x - 110, far.y - 90) + 1e-6 ? point : far));

    test.each([
        ["north", 0, 110, 98],
        ["east, which is to the left", 90, 102, 90],
        ["northeast", 45, 110 - 8 / Math.SQRT2, 90 + 8 / Math.SQRT2]
    ])("a beam of 2 arcsec has its major axis toward %s, 8 pixels away at twice the FWHM", (_name, pa, x, y) => {
        const points = ellipseOfBeam({} as any, {x: 110, y: 90}, {majorAxis: 2, minorAxis: 1, pa}, 2);
        const far = farthest(points);
        // The other end of the axis is as far away.
        const isOtherEnd = Math.hypot(far.x - x, far.y - y) > 8;
        expect(isOtherEnd ? 220 - far.x : far.x).toBeCloseTo(x, 3);
        expect(isOtherEnd ? 180 - far.y : far.y).toBeCloseTo(y, 3);
        expect(Math.min(...points.map(point => Math.hypot(point.x - 110, point.y - 90)))).toBeCloseTo(4, 3);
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
