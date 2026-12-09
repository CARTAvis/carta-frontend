import {rs} from "@rstest/core";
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

import {MIN_EDITED_REGION_DIMENSION, SIMPLE_SHAPE_RIGHT_POINT_INDEX, SIMPLE_SHAPE_ROTATION_POINT_INDEX, SIMPLE_SHAPE_TOP_LEFT_POINT_INDEX, SIMPLE_SHAPE_TOP_POINT_INDEX, SIMPLE_SHAPE_TOP_RIGHT_POINT_INDEX} from "utilities";

import {CompassAnnotationStore, getWorkspaceAnnotationStyles} from "../AnnotationStore";

import {CURSOR_REGION_ID, RegionStore} from "./RegionStore";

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

    test("validates and keyboard-edits ANNCROSS outer radius, inner gap, and rotation", () => {
        const cross = MakeRegion(CARTA.RegionType.ANNCROSS, [
            {x: 50, y: 60},
            {x: 20, y: 6}
        ]);

        expect(cross.isValid).toBe(true);
        expect(cross.isAnnotation).toBe(true);
        expect(cross.isCrossRegion).toBe(true);
        expect(cross.boundingBox).toEqual({x: 40, y: 40});
        expect(cross.selectablePointCount).toBe(3);
        expect(cross.rotationPointIndex).toBe(2);

        // Zero inner gap is valid; gap >= outer or outer <= 0 is invalid
        const zeroGapCross = MakeRegion(CARTA.RegionType.ANNCROSS, [
            {x: 50, y: 60},
            {x: 20, y: 0}
        ]);
        expect(zeroGapCross.isValid).toBe(true);

        const invalidGapCross = MakeRegion(CARTA.RegionType.ANNCROSS, [
            {x: 50, y: 60},
            {x: 10, y: 10}
        ]);
        expect(invalidGapCross.isValid).toBe(false);

        // Keyboard point selection and movement: 0 = outer radius, 1 = inner gap, 2 = rotation
        cross.selectNextPoint();
        expect(cross.selectedPointIndex).toBe(0);
        cross.moveSelectedPoint(5, 0);
        expect(cross.size).toEqual({x: 25, y: 6});

        cross.moveSelectedPoint(-100, 0);
        expect(cross.size.x).toBeCloseTo(6 + MIN_EDITED_REGION_DIMENSION);

        cross.setSize({x: 25, y: 6});
        cross.selectNextPoint();
        expect(cross.selectedPointIndex).toBe(1);
        cross.moveSelectedPoint(4, 0);
        expect(cross.size).toEqual({x: 25, y: 10});

        cross.moveSelectedPoint(-100, 0);
        expect(cross.size).toEqual({x: 25, y: 0});

        cross.selectNextPoint();
        expect(cross.hasSelectedRotationPoint).toBe(true);
        cross.rotateSelectedPoint(15);
        expect(cross.rotation).toBe(15);
    });
});

describe("getWorkspaceAnnotationStyles", () => {
    test("leaves out the label offsets of a compass and keeps its other styles", () => {
        const styles = {textLabel0: "N", fontSize: 30, northTextOffset: {x: 7, y: 24}, eastTextOffset: {x: 20, y: 10}};

        expect(getWorkspaceAnnotationStyles(CARTA.RegionType.ANNCOMPASS, styles)).toEqual({textLabel0: "N", fontSize: 30});
    });

    test("keeps the styles of other regions, and a compass without styles", () => {
        const styles = {textOffset: {x: 1, y: 2}};

        expect(getWorkspaceAnnotationStyles(CARTA.RegionType.ANNRULER, styles)).toBe(styles);
        expect(getWorkspaceAnnotationStyles(CARTA.RegionType.ANNCOMPASS, undefined)).toBeUndefined();
    });
});
