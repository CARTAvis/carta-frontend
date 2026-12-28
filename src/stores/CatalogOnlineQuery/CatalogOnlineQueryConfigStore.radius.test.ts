import {rs} from "@rstest/core";

import {CatalogOnlineQueryConfigStore} from "./CatalogOnlineQueryConfigStore";

/** The great-circle distance in arcsec between two points of a plate carree image in degrees, with RA growing to the left. */
function mockGeodesicDistance(raCenter: number, x1: number, y1: number, x2: number, y2: number): number {
    if (Math.abs(y1) > 90 || Math.abs(y2) > 90) {
        return NaN;
    }
    const rad = Math.PI / 180;
    // the RA of each point is wrapped to 0-360, as AST does
    const ra1 = (((raCenter - x1) % 360) + 360) % 360;
    const ra2 = (((raCenter - x2) % 360) + 360) % 360;
    const h = Math.sin(((y2 - y1) * rad) / 2) ** 2 + Math.cos(y1 * rad) * Math.cos(y2 * rad) * Math.sin(((ra2 - ra1) * rad) / 2) ** 2;
    return ((2 * Math.asin(Math.sqrt(h))) / rad) * 3600;
}

const MOCK_APP = rs.hoisted(() => ({
    activeFrame: null as object | null,
    isCursorFrozen: false,
    overlaySettings: {isWcsCoordinates: true, numbers: {hasCustomPrecision: false}, global: {}}
}));

rs.mock("ast_wrapper", () => ({
    geodesicDistance: mockGeodesicDistance,
    // for the coordinates of a single point
    copy: (raCenter: number) => raCenter,
    normalizeCoordinates: (_wcs: number, x: number, y: number) => ({x, y}),
    getFormattedCoordinates: (_wcs: number, x: number, y: number) => ({x: `${x}`, y: `${y}`}),
    deleteObject: () => {}
}));
rs.mock("stores", () => ({
    AppStore: {
        Instance: MOCK_APP
    },
    CatalogOnlineQueryStore: {}
}));
rs.mock("utilities", () => ({
    ...rs.requireActual<object>("utilities/catalog/radius"),
    ASTSettingsString: class {
        add() {}
    },
    clamp: (value: number, min: number, max: number) => Math.min(Math.max(value, min), max),
    getPixelValueFromWCS: rs.fn(),
    setAstSystem: rs.fn(),
    transformPoint: (raCenter: number, point: {x: number; y: number}) => ({x: (((raCenter - point.x) % 360) + 360) % 360, y: point.y})
}));

describe("CatalogOnlineQueryConfigStore default search radius", () => {
    const getRadius = (raCenter: number, view: {xMin: number; xMax: number; yMin: number; yMax: number}, isXY = true) => {
        MOCK_APP.activeFrame = {isValidWcs: true, isXY, isYX: false, wcsInfo: raCenter, requiredFrameView: view, center: {x: 0, y: 0}};
        return new CatalogOnlineQueryConfigStore().searchRadius;
    };

    test.each([0, 180])("covers a small view centered at RA %s", raCenter => {
        expect(getRadius(raCenter, {xMin: -0.03, xMax: 0.03, yMin: -0.04, yMax: 0.04})).toBeCloseTo(0.05, 6);
    });

    test("does not grow with the RA range near a pole", () => {
        const radius = getRadius(40, {xMin: -10, xMax: 10, yMin: 85, yMax: 87});
        expect(radius).toBeGreaterThan(1);
        expect(radius).toBeLessThan(1.5);
    });

    test("uses the largest radius for a view that reaches outside the sky or has no sky axes", () => {
        expect(getRadius(0, {xMin: -200, xMax: 200, yMin: -100, yMax: 100})).toBe(90);
        expect(getRadius(0, {xMin: -0.03, xMax: 0.03, yMin: -0.04, yMax: 0.04}, false)).toBe(90);
    });
});
