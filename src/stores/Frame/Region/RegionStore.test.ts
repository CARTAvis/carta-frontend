import {rs} from "@rstest/core";
import Ajv from "ajv";
import {CARTA} from "carta-protobuf";
import type {Point2D} from "models";

import {RegionOpacity} from "enums";

rs.mock("stores", () => ({
    AppStore: {
        Instance: {
            imageRatio: 1,
            resetCursorRegionSpectralProfileProgress: rs.fn(),
            resetRegionSpectralProfileProgress: rs.fn()
        }
    },
    PreferenceStore: {
        Instance: {
            lowBandwidthMode: false
        }
    },
    WidgetsStore: {
        Instance: {
            pvGeneratorWidgets: new Map()
        }
    }
}));

rs.mock("models", () => ({
    isValidWcsPoint: rs.fn(() => true)
}));

import {
    MIN_EDITED_REGION_DIMENSION,
    SIMPLE_SHAPE_INNER_RADIUS_POINT_INDEX,
    SIMPLE_SHAPE_RIGHT_POINT_INDEX,
    SIMPLE_SHAPE_ROTATION_POINT_INDEX,
    SIMPLE_SHAPE_TOP_LEFT_POINT_INDEX,
    SIMPLE_SHAPE_TOP_POINT_INDEX,
    SIMPLE_SHAPE_TOP_RIGHT_POINT_INDEX
} from "utilities";

import {CompassAnnotationStore, RulerAnnotationStore} from "../AnnotationStore";

import {CURSOR_REGION_ID, isWorkspaceRegion, RegionStore} from "./RegionStore";

test("all default region options can be persisted by the preference schema", () => {
    const validate = new Ajv({strictTypes: false}).compile(require("carta-schemas/preferences_schema_2.json"));
    for (const regionType of RegionStore.AVAILABLE_REGION_TYPES.keys()) {
        expect(validate({version: 2, regionType})).toBe(true);
    }
    expect(RegionStore.AVAILABLE_REGION_TYPES.has(CARTA.RegionType.ANNULUS)).toBe(true);
    expect(validate({version: 2, regionType: CARTA.RegionType.ANNANNULUS})).toBe(false);
});

const BACKEND_SERVICE = {
    setCursor: rs.fn(),
    setRegion: rs.fn(() => Promise.resolve({regionId: 1}))
};

const MakeFrame = (overrides: Partial<any> = {}) =>
    ({
        hasSquarePixels: true,
        renderHeight: 100,
        renderWidth: 100,
        setCenter: rs.fn(),
        setZoom: rs.fn(),
        validWcs: false,
        zoomLevel: 1,
        ...overrides
    }) as any;

const MakeRegion = (regionType: CARTA.RegionType, controlPoints: Array<{x: number; y: number}>, overrides: Partial<any> = {}) => {
    const region = new RegionStore(BACKEND_SERVICE as any, 1, MakeFrame(overrides.frame), controlPoints, regionType, overrides.regionId ?? 1, overrides.rotation ?? 0);
    region.beginEditing();
    return region;
};

describe("RegionStore rotation of a line-like region", () => {
    test("is 0 for a ruler whose ends are at one point, as after a click", () => {
        const ruler = MakeRegion(CARTA.RegionType.ANNRULER, [
            {x: 5, y: 5},
            {x: 5, y: 5}
        ]);
        expect(ruler.rotation).toBe(0);
        ruler.setControlPoints([
            {x: 5, y: 5},
            {x: 5, y: 9}
        ]);
        expect(ruler.rotation).toBe(180);
    });
});

test.each([
    {x: 5, y: 10},
    {x: 10, y: 5}
])("annulus rotation handle supports either major axis: %j", size => {
    const annulus = MakeRegion(CARTA.RegionType.ANNULUS, [{x: 10, y: 10}, size, {x: size.x / 2, y: size.y / 2}]);
    annulus.selectPoint(SIMPLE_SHAPE_ROTATION_POINT_INDEX);
    expect(annulus.hasSelectedRotationPoint).toBe(true);
    annulus.setRotation(210);
    expect(annulus.rotation).toBe(210);
    expect(annulus.size).toEqual(size);
    annulus.setSize({x: size.y, y: size.x});
    expect(annulus.rotation).toBe(210);
    expect(annulus.hasSelectedRotationPoint).toBe(true);
});

test("annulus annotation uses annulus editing and remains an annotation", () => {
    const center = {x: 42, y: 73};
    const annulus = MakeRegion(CARTA.RegionType.ANNANNULUS, [center, {x: 0, y: 0}, {x: 0, y: 0}]);
    expect(RegionStore.AVAILABLE_ANNOTATION_TYPES.get(CARTA.RegionType.ANNANNULUS)).toBe("Annulus");
    expect(RegionStore.AVAILABLE_REGION_TYPES.has(CARTA.RegionType.ANNANNULUS)).toBe(false);
    expect(annulus.isAnnotation).toBe(true);
    expect(annulus.isClosedRegion).toBe(false);
    annulus.setSize({x: 10, y: 20});
    annulus.setInnerSize({x: 5, y: 10});
    expect(annulus.isValid).toBe(true);
    expect(annulus.center).toEqual(center);
    expect(annulus.innerSize).toEqual({x: 5, y: 10});
    annulus.selectPoint(SIMPLE_SHAPE_ROTATION_POINT_INDEX);
    expect(annulus.hasSelectedRotationPoint).toBe(true);
    annulus.setRotation(210);
    expect(annulus.rotation).toBe(210);
    expect(RegionStore.regionIconString(annulus.regionType)).toBe("annulus");
    expect(RegionStore.regionTypeString(annulus.regionType)).toBe("Annulus - Ann");
});

test("sizing a click-created annulus preserves its initial center", () => {
    const center = {x: 42, y: 73};
    const annulus = MakeRegion(CARTA.RegionType.ANNULUS, [center, {x: 0, y: 0}, {x: 0, y: 0}]);
    expect(annulus.isValid).toBe(false);
    annulus.setSize({x: 10, y: 20});
    expect(annulus.innerSize).toEqual({x: 5, y: 10});
    expect(annulus.isValid).toBe(true);
    expect(annulus.center).toEqual(center);
    expect(annulus.controlPoints[0]).toEqual(center);
});

test("imported annulus retains its orientation on rectangular pixels", () => {
    const axes = [
        {x: 10, y: 10},
        {x: 3, y: 6},
        {x: 1, y: 2}
    ];
    expect(MakeRegion(CARTA.RegionType.ANNULUS, axes, {frame: {hasSquarePixels: false}, rotation: 270}).rotation).toBe(270);
    expect(MakeRegion(CARTA.RegionType.ELLIPSE, axes.slice(0, 2), {frame: {hasSquarePixels: false}, rotation: 270}).rotation).toBe(0);
});

describe("RegionStore selection and keyboard-edit helpers", () => {
    beforeEach(() => {
        rs.clearAllMocks();
    });

    test("rejects unsupported and out-of-range point selections", () => {
        const point = MakeRegion(CARTA.RegionType.POINT, [{x: 1, y: 1}]);
        point.selectPoint(0);
        expect(point.selectedPointIndex).toBe(-1);

        const polygon = MakeRegion(CARTA.RegionType.POLYGON, [
            {x: 0, y: 0},
            {x: 10, y: 0},
            {x: 0, y: 10}
        ]);
        polygon.selectPoint(3);
        expect(polygon.selectedPointIndex).toBe(-1);
        polygon.selectPoint(2);
        expect(polygon.selectedPointIndex).toBe(2);
    });

    test("keeps a line in place when its center is set to a null point, as a script sends for a point that could not be converted", () => {
        const line = MakeRegion(CARTA.RegionType.LINE, [
            {x: 0, y: 0},
            {x: 10, y: 0}
        ]);

        line.setCenter({x: null, y: null} as unknown as Point2D);

        expect(line.controlPoints).toEqual([
            {x: 0, y: 0},
            {x: 10, y: 0}
        ]);
    });

    test.each([
        ["a null point", {x: null, y: null}],
        ["the bad value of AST", {x: -Number.MAX_VALUE, y: -Number.MAX_VALUE}]
    ])("keeps a line in place when its size is set to %s", (_description, size) => {
        const line = MakeRegion(CARTA.RegionType.LINE, [
            {x: 0, y: 0},
            {x: 10, y: 0}
        ]);

        line.setSize(size as unknown as Point2D);

        expect(line.controlPoints).toEqual([
            {x: 0, y: 0},
            {x: 10, y: 0}
        ]);
    });

    test("cycles point selection with wrapping", () => {
        const line = MakeRegion(CARTA.RegionType.LINE, [
            {x: 0, y: 0},
            {x: 10, y: 0}
        ]);

        line.selectNextPoint();
        expect(line.selectedPointIndex).toBe(0);
        line.selectPreviousPoint();
        expect(line.selectedPointIndex).toBe(2);
        line.selectNextPoint();
        expect(line.selectedPointIndex).toBe(0);
    });

    test("cycles simple shape point selection around the bounding box", () => {
        const rectangle = MakeRegion(CARTA.RegionType.RECTANGLE, [
            {x: 0, y: 0},
            {x: 10, y: 10}
        ]);

        rectangle.selectNextPoint();
        expect(rectangle.selectedPointIndex).toBe(SIMPLE_SHAPE_TOP_LEFT_POINT_INDEX);
        rectangle.selectNextPoint();
        expect(rectangle.selectedPointIndex).toBe(SIMPLE_SHAPE_TOP_POINT_INDEX);
        rectangle.selectPreviousPoint();
        expect(rectangle.selectedPointIndex).toBe(SIMPLE_SHAPE_TOP_LEFT_POINT_INDEX);
        rectangle.selectPreviousPoint();
        expect(rectangle.selectedPointIndex).toBe(SIMPLE_SHAPE_ROTATION_POINT_INDEX);
        rectangle.selectNextPoint();
        expect(rectangle.selectedPointIndex).toBe(SIMPLE_SHAPE_TOP_LEFT_POINT_INDEX);
        rectangle.selectPoint(SIMPLE_SHAPE_TOP_RIGHT_POINT_INDEX);
        rectangle.selectNextPoint();
        expect(rectangle.selectedPointIndex).toBe(SIMPLE_SHAPE_RIGHT_POINT_INDEX);
    });

    test("visibility changes do not mutate explicit lock state", () => {
        const region = MakeRegion(CARTA.RegionType.RECTANGLE, [
            {x: 0, y: 0},
            {x: 10, y: 10}
        ]);

        region.setOpacity(RegionOpacity.Invisible);
        expect(region.isLocked).toBe(false);

        region.setOpacity(RegionOpacity.Visible);
        expect(region.isLocked).toBe(false);

        region.setLocked(true);
        region.setOpacity(RegionOpacity.Invisible);
        region.setOpacity(RegionOpacity.Visible);
        expect(region.isLocked).toBe(true);
    });

    test("does not apply visibility or lock changes to cursor region", () => {
        const cursor = MakeRegion(CARTA.RegionType.POINT, [{x: 1, y: 1}], {regionId: CURSOR_REGION_ID});

        cursor.setLocked(true);
        cursor.setOpacity(RegionOpacity.Invisible);

        expect(cursor.isLocked).toBe(false);
        expect(cursor.opacity).toBe(RegionOpacity.Visible);
    });

    test("moves selected polygon point only", () => {
        const polygon = MakeRegion(CARTA.RegionType.POLYGON, [
            {x: 0, y: 0},
            {x: 10, y: 0},
            {x: 0, y: 10}
        ]);

        polygon.selectPoint(1);
        polygon.moveSelectedPoint(2, 3);

        expect(polygon.controlPoints).toEqual([
            {x: 0, y: 0},
            {x: 12, y: 3},
            {x: 0, y: 10}
        ]);
    });

    test("deselects point after removing a polygon control point", () => {
        const polygon = MakeRegion(CARTA.RegionType.POLYGON, [
            {x: 0, y: 0},
            {x: 10, y: 0},
            {x: 10, y: 10},
            {x: 0, y: 10}
        ]);

        polygon.selectPoint(1);
        polygon.removeControlPoint(1);

        expect(polygon.controlPoints).toEqual([
            {x: 0, y: 0},
            {x: 10, y: 10},
            {x: 0, y: 10}
        ]);
        expect(polygon.selectedPointIndex).toBe(-1);
    });

    test("removes selected polygonal point when enough control points remain", () => {
        const polyline = MakeRegion(CARTA.RegionType.POLYLINE, [
            {x: 0, y: 0},
            {x: 10, y: 0},
            {x: 10, y: 10},
            {x: 0, y: 10}
        ]);

        polyline.selectPoint(2);

        expect(polyline.removeSelectedPoint()).toBe(true);
        expect(polyline.controlPoints).toEqual([
            {x: 0, y: 0},
            {x: 10, y: 0},
            {x: 0, y: 10}
        ]);
        expect(polyline.selectedPointIndex).toBe(-1);
    });

    test("does not remove selected polygonal point at minimum editable point count", () => {
        const polygon = MakeRegion(CARTA.RegionType.POLYGON, [
            {x: 0, y: 0},
            {x: 10, y: 0},
            {x: 0, y: 10}
        ]);

        polygon.selectPoint(1);

        expect(polygon.removeSelectedPoint()).toBe(false);
        expect(polygon.controlPoints).toEqual([
            {x: 0, y: 0},
            {x: 10, y: 0},
            {x: 0, y: 10}
        ]);
        expect(polygon.selectedPointIndex).toBe(1);
    });

    test("simple shape side movement keeps dimensions positive", () => {
        const rectangle = MakeRegion(CARTA.RegionType.RECTANGLE, [
            {x: 0, y: 0},
            {x: 10, y: 10}
        ]);

        rectangle.selectPoint(SIMPLE_SHAPE_RIGHT_POINT_INDEX);
        rectangle.moveSelectedPoint(-100, 0);

        expect(rectangle.size.x).toBeGreaterThan(0);
        expect(rectangle.size.y).toBe(10);
    });

    test("simple shape corner movement resizes rectangle with keyboard control", () => {
        const rectangle = MakeRegion(CARTA.RegionType.RECTANGLE, [
            {x: 0, y: 0},
            {x: 10, y: 10}
        ]);

        rectangle.selectPoint(SIMPLE_SHAPE_TOP_RIGHT_POINT_INDEX);
        rectangle.moveSelectedPoint(2, 3);

        expect(rectangle.center).toEqual({x: 1, y: 1.5});
        expect(rectangle.size).toEqual({x: 12, y: 13});
    });

    test("simple shape corner movement resizes ellipse with keyboard control", () => {
        const ellipse = MakeRegion(CARTA.RegionType.ELLIPSE, [
            {x: 0, y: 0},
            {x: 5, y: 10}
        ]);

        ellipse.selectPoint(SIMPLE_SHAPE_TOP_LEFT_POINT_INDEX);
        ellipse.moveSelectedPoint(-4, 2);

        expect(ellipse.center).toEqual({x: -2, y: 1});
        expect(ellipse.size).toEqual({x: 6, y: 12});
    });

    test("focus preserves independent axis zoom ratio", () => {
        const setAxisZoom = rs.fn();
        const rectangle = MakeRegion(
            CARTA.RegionType.RECTANGLE,
            [
                {x: 0, y: 0},
                {x: 100, y: 50}
            ],
            {frame: {effectiveZoomLevel: {x: 2, y: 4}, isAxisZoomable: true, setAxisZoom}}
        );

        rectangle.focusCenter();

        expect(setAxisZoom).toHaveBeenCalled();
        const [zoomX, zoomY] = setAxisZoom.mock.calls[0];
        expect(zoomX / zoomY).toBeCloseTo(0.5);
    });

    test("moves selected compass point by updating compass length", () => {
        const compass = new CompassAnnotationStore(
            BACKEND_SERVICE as any,
            1,
            MakeFrame(),
            [
                {x: 0, y: 0},
                {x: 10, y: 10}
            ],
            CARTA.RegionType.ANNCOMPASS,
            1
        );

        compass.selectPoint(0);
        compass.moveSelectedPoint(5, 0);

        expect(compass.length).toBe(15);
        expect(compass.controlPoints[1]).toEqual({x: 15, y: 15});

        compass.moveSelectedPoint(-100, 0);
        expect(compass.length).toBe(MIN_EDITED_REGION_DIMENSION);
    });

    test("rectangular-pixel annuli reject the hidden rotator and retain the inner handle", () => {
        const annulus = MakeRegion(
            CARTA.RegionType.ANNULUS,
            [
                {x: 0, y: 0},
                {x: 10, y: 20},
                {x: 5, y: 10}
            ],
            {frame: {hasSquarePixels: false}}
        );
        annulus.selectPoint(8);
        expect(annulus.selectedPointIndex).toBe(-1);
        annulus.selectPoint(9);
        expect(annulus.hasSelectedPoint).toBe(true);
        expect(annulus.selectablePointCount).toBe(9);
        expect(annulus.selectablePointIndices).toHaveLength(9);
        expect(annulus.selectablePointIndices).not.toContain(8);
        for (let i = 0; i < 10; i++) {
            annulus.selectNextPoint();
            expect(annulus.hasSelectedPoint).toBe(true);
            expect(annulus.selectedPointIndex).not.toBe(8);
        }
    });

    test("annulus region inner radius and outer radius keyboard movement", () => {
        const annulus = MakeRegion(CARTA.RegionType.ANNULUS, [
            {x: 0, y: 0},
            {x: 10, y: 20},
            {x: 5, y: 10}
        ]);

        expect(annulus.size).toEqual({x: 10, y: 20});
        expect(annulus.innerSize).toEqual({x: 5, y: 10});

        // Test inner radius handle (index 9) movement
        annulus.selectPoint(9);
        annulus.moveSelectedPoint(0, 2); // localDelta.y = 2
        expect(annulus.innerSize.x).toBe(7);
        expect(annulus.innerSize.y).toBe(14);

        // Test outer radius corner/side movement
        annulus.selectPoint(SIMPLE_SHAPE_TOP_LEFT_POINT_INDEX);
        annulus.moveSelectedPoint(-2, 2);
        expect(annulus.size.x).toBeGreaterThan(10);
        expect(annulus.innerSize.x).toBeGreaterThan(0);
    });

    test("annulus inner axes preserve the outer ellipse shape", () => {
        const annulus = MakeRegion(CARTA.RegionType.ANNULUS, [
            {x: 0, y: 0},
            {x: 10, y: 20},
            {x: 5, y: 10}
        ]);

        // Changing the inner x axis keeps the outer ellipse's aspect ratio.
        annulus.setInnerSize({x: 6, y: 10});
        expect(annulus.innerSize.x).toBe(6);
        expect(annulus.innerSize.y).toBe(12);

        // Changing the inner y axis also preserves the shape ratio.
        annulus.setInnerSize({x: 6, y: 16});
        expect(annulus.innerSize.y).toBe(16);
        expect(annulus.innerSize.x).toBe(8);
    });

    test("annulus geometry uses one inner scale and clamps an explicitly edited axis", () => {
        const annulus = MakeRegion(CARTA.RegionType.ANNULUS, [
            {x: 0, y: 0},
            {x: 10, y: 20},
            {x: 5, y: 10}
        ]);
        annulus.setAnnulusGeometry({x: 2, y: 3}, {x: 20, y: 40}, 0.25);
        expect(annulus.center).toEqual({x: 2, y: 3});
        expect(annulus.innerSize).toEqual({x: 5, y: 10});
        annulus.setInnerSize({x: 100, y: 10}, false, "x");
        expect(annulus.innerSize.x).toBeCloseTo(19.98);
        expect(annulus.innerSize.y).toBeCloseTo(39.96);
        annulus.setInnerSize({x: -100, y: 10}, false, "x");
        expect(annulus.innerSize.x).toBe(MIN_EDITED_REGION_DIMENSION);
        expect(annulus.innerSize.y).toBe(MIN_EDITED_REGION_DIMENSION * 2);
    });

    test("annulus region is invalid when inner axes are not contained by outer axes", () => {
        const validAnnulus = MakeRegion(CARTA.RegionType.ANNULUS, [
            {x: 0, y: 0},
            {x: 10, y: 20},
            {x: 5, y: 10}
        ]);
        expect(validAnnulus.isValid).toBe(true);

        const invalidMajorAxis = MakeRegion(CARTA.RegionType.ANNULUS, [
            {x: 0, y: 0},
            {x: 10, y: 20},
            {x: 10, y: 10}
        ]);
        expect(invalidMajorAxis.isValid).toBe(false);

        const invalidMinorAxis = MakeRegion(CARTA.RegionType.ANNULUS, [
            {x: 0, y: 0},
            {x: 10, y: 20},
            {x: 5, y: 20}
        ]);
        expect(invalidMinorAxis.isValid).toBe(false);
    });

    test("annulus region is invalid when inner and outer ellipses have different shapes", () => {
        const mismatchedAnnulus = MakeRegion(CARTA.RegionType.ANNULUS, [
            {x: 0, y: 0},
            {x: 10, y: 20},
            {x: 5, y: 5}
        ]);
        expect(mismatchedAnnulus.isValid).toBe(false);
    });

    test("ignores perpendicular keyboard movement on the annulus inner-radius handle without updating backend", () => {
        const annulus = new RegionStore(
            BACKEND_SERVICE as any,
            1,
            MakeFrame(),
            [
                {x: 0, y: 0},
                {x: 10, y: 20},
                {x: 5, y: 10}
            ],
            CARTA.RegionType.ANNULUS,
            1,
            0
        );
        annulus.selectPoint(SIMPLE_SHAPE_INNER_RADIUS_POINT_INDEX);
        annulus.moveSelectedPoint(2, 0);

        expect(annulus.innerSize).toEqual({x: 5, y: 10});
        expect(BACKEND_SERVICE.setRegion).not.toHaveBeenCalled();
    });

    test("falls back to half-size inner ratio when existing inner size is zero", () => {
        const annulus = MakeRegion(CARTA.RegionType.ANNULUS, [
            {x: 0, y: 0},
            {x: 0, y: 10},
            {x: 0, y: 0}
        ]);
        annulus.setSize({x: 10, y: 20});

        expect(annulus.innerSize).toEqual({x: 5, y: 10});
    });

    test("setControlPoints keeps a scripted annulus valid by fitting its inner axes to the outer ellipse", () => {
        const annulus = MakeRegion(CARTA.RegionType.ANNULUS, [
            {x: 0, y: 0},
            {x: 10, y: 20},
            {x: 5, y: 10}
        ]);

        // A different shape keeps the inner semi-major axis and takes the outer shape
        annulus.setControlPoints([
            {x: 1, y: 2},
            {x: 10, y: 20},
            {x: 5, y: 5}
        ]);
        expect(annulus.center).toEqual({x: 1, y: 2});
        expect(annulus.innerSize).toEqual({x: 2.5, y: 5});
        expect(annulus.isValid).toBe(true);

        // Inner axes as large as the outer axes are clamped inside them
        annulus.setControlPoints([
            {x: 1, y: 2},
            {x: 10, y: 20},
            {x: 10, y: 20}
        ]);
        expect(annulus.innerSize.x).toBeCloseTo(9.99);
        expect(annulus.innerSize.y).toBeCloseTo(19.98);
        expect(annulus.isValid).toBe(true);
    });

    test("setControlPoints leaves a valid or zero-size annulus as given", () => {
        const annulus = MakeRegion(CARTA.RegionType.ANNULUS, [
            {x: 0, y: 0},
            {x: 10, y: 20},
            {x: 5, y: 10}
        ]);
        annulus.setControlPoints([
            {x: 0, y: 0},
            {x: 10, y: 20},
            {x: 3, y: 6}
        ]);
        expect(annulus.innerSize).toEqual({x: 3, y: 6});

        // A region being drawn starts with zero axes
        annulus.setControlPoints([
            {x: 0, y: 0},
            {x: 0, y: 0},
            {x: 0, y: 0}
        ]);
        expect(annulus.size).toEqual({x: 0, y: 0});
        expect(annulus.innerSize).toEqual({x: 0, y: 0});
    });

    test("setControlPoint keeps the annulus inner ratio when the outer size changes, and fits a new inner size", () => {
        const annulus = MakeRegion(CARTA.RegionType.ANNULUS, [
            {x: 0, y: 0},
            {x: 10, y: 20},
            {x: 5, y: 10}
        ]);

        annulus.setControlPoint(1, {x: 20, y: 30});
        expect(annulus.size).toEqual({x: 20, y: 30});
        expect(annulus.innerSize).toEqual({x: 10, y: 15});
        expect(annulus.isValid).toBe(true);

        annulus.setControlPoint(2, {x: 10, y: 5});
        expect(annulus.innerSize.x).toBeCloseTo(20 / 6);
        expect(annulus.innerSize.y).toBe(5);
        expect(annulus.isValid).toBe(true);

        annulus.setControlPoint(0, {x: 3, y: 4});
        expect(annulus.center).toEqual({x: 3, y: 4});
        expect(annulus.innerSize.x).toBeCloseTo(20 / 6);
        expect(annulus.innerSize.y).toBe(5);
    });

    test.each([90, 180, 270])("ignores the rounding residue of a perpendicular key on the annulus inner-radius handle at P.A. %i", rotation => {
        const annulus = new RegionStore(
            BACKEND_SERVICE as any,
            1,
            MakeFrame(),
            [
                {x: 0, y: 0},
                {x: 0.4, y: 0.8},
                {x: 0.2, y: 0.4}
            ],
            CARTA.RegionType.ANNULUS,
            1,
            rotation
        );
        annulus.selectPoint(SIMPLE_SHAPE_INNER_RADIUS_POINT_INDEX);
        // The key that runs along the inner axis at this angle rotates to a residue of about 1e-16, not to 0
        const perpendicularKey = rotation === 180 ? {x: 1, y: 0} : {x: 0, y: 1};
        annulus.moveSelectedPoint(perpendicularKey.x, perpendicularKey.y);

        expect(annulus.innerSize).toEqual({x: 0.2, y: 0.4});
        expect(BACKEND_SERVICE.setRegion).not.toHaveBeenCalled();
    });
});

describe("isWorkspaceRegion", () => {
    test("saves only regions with a backend ID, leaving out the cursor and refused regions", () => {
        expect(isWorkspaceRegion({regionId: 3})).toBe(true);
        expect(isWorkspaceRegion({regionId: CURSOR_REGION_ID})).toBe(false);
        expect(isWorkspaceRegion({regionId: -1})).toBe(false);
    });
});

describe("RulerAnnotationStore styles", () => {
    const makeRuler = () =>
        new RulerAnnotationStore(
            BACKEND_SERVICE as any,
            1,
            MakeFrame(),
            [
                {x: 0, y: 0},
                {x: 10, y: 10}
            ],
            CARTA.RegionType.ANNRULER,
            1
        );

    test("saves the number of decimal places and puts it back", () => {
        const ruler = makeRuler();
        ruler.setDecimals(2);
        const styles = ruler.getAnnotationStyles();
        expect(styles.decimals).toBe(2);

        const restored = makeRuler();
        restored.initializeStyles(styles);
        expect(restored.decimals).toBe(2);
    });

    test("keeps the default number of decimal places for a value that the appearance form does not allow", () => {
        const ruler = makeRuler();
        [7, -1, 1.5, undefined].forEach(decimals => ruler.initializeStyles({...ruler.getAnnotationStyles(), decimals}));

        expect(ruler.decimals).toBe(6);
    });

    test("puts back the smallest and the largest number of decimal places that the appearance form allows", () => {
        const ruler = makeRuler();
        ruler.initializeStyles({...ruler.getAnnotationStyles(), decimals: 0});
        expect(ruler.decimals).toBe(0);
        ruler.initializeStyles({...ruler.getAnnotationStyles(), decimals: 6});
        expect(ruler.decimals).toBe(6);
    });
});
