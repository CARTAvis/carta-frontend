import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import type {Point2D} from "models";
import {runInAction} from "mobx";

import {RegionOpacity} from "enums";

rs.mock("stores", () => ({
    AppStore: {
        Instance: {
            imageRatio: 1,
            clearRegionStats: rs.fn(),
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

import {CompassAnnotationStore, RulerAnnotationStore} from "../AnnotationStore";

import {CURSOR_REGION_ID, RegionStore} from "./RegionStore";

const BACKEND_SERVICE = {
    setCursor: rs.fn(),
    setRegion: rs.fn((_fileId?: number, _regionId?: number, _region?: unknown) => Promise.resolve({regionId: 1})),
    removeRegion: rs.fn()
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
        expect(annulus.innerSize.y).toBe(14); // ratio 20/10 = 2, so 7 * 2 = 14

        // Test outer radius corner/side movement
        annulus.selectPoint(SIMPLE_SHAPE_TOP_LEFT_POINT_INDEX);
        annulus.moveSelectedPoint(-2, 2);
        expect(annulus.size.x).toBeGreaterThan(10);
        expect(annulus.innerSize.x).toBeGreaterThan(0);
    });

    test("annulus region setInnerSize aspect ratio enforcement for x and y edits", () => {
        const annulus = MakeRegion(CARTA.RegionType.ANNULUS, [
            {x: 0, y: 0},
            {x: 10, y: 20},
            {x: 5, y: 10}
        ]);

        // Edit inner size x from 5 to 6 (keeping y at 10) -> diffX = 1, diffY = 0
        annulus.setInnerSize({x: 6, y: 10});
        expect(annulus.innerSize.x).toBe(6);
        expect(annulus.innerSize.y).toBe(12); // aspect ratio 10/20 = 0.5, so 6 / 0.5 = 12

        // Edit inner size y from 12 to 16 (keeping x at 6) -> diffX = 0, diffY = 4
        annulus.setInnerSize({x: 6, y: 16});
        expect(annulus.innerSize.y).toBe(16);
        expect(annulus.innerSize.x).toBe(8); // aspect ratio 0.5, so 16 * 0.5 = 8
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

describe("frontend-managed annulus statistics regions", () => {
    const makeAnnulus = () =>
        new RegionStore(
            BACKEND_SERVICE as any,
            1,
            MakeFrame(),
            [
                {x: 3, y: 4},
                {x: 4, y: 3},
                {x: 2, y: 1.5}
            ],
            CARTA.RegionType.ANNULUS,
            5,
            37
        );
    beforeEach(() => {
        rs.clearAllMocks();
        let nextId = 100;
        BACKEND_SERVICE.setRegion.mockImplementation(() => Promise.resolve({regionId: nextId++}));
    });

    test("defaults statistics to the inner disk without background and updates settings", () => {
        const region = makeAnnulus();
        expect(region.statsArea).toBe("inner");
        expect(region.statsBackground).toBe("none");
        region.setStatsArea("annulus");
        region.setStatsBackground("inner");
        expect(region.statsArea).toBe("annulus");
        expect(region.statsBackground).toBe("inner");
    });

    test.each(["inner", "annulus"])("resets matching %s area and background to None from either control", area => {
        const region = makeAnnulus();
        region.setStatsArea(area);
        region.setStatsBackground(area);
        expect(region.statsBackground).toBe("none");
        region.setStatsArea(area === "inner" ? "annulus" : "inner");
        region.setStatsBackground(area);
        expect(region.statsBackground).toBe(area);
        region.setStatsArea(area);
        expect(region.statsBackground).toBe("none");
    });

    test("creates a shared annulus/ellipse pair with the existing region API", async () => {
        const region = makeAnnulus();
        const request = region.ensureAnnulusStatsRegions();
        expect(region.ensureAnnulusStatsRegions()).toBe(request);
        await request;
        expect(BACKEND_SERVICE.setRegion).toHaveBeenNthCalledWith(1, 1, -1, {
            regionType: CARTA.RegionType.ANNULUS,
            rotation: 37,
            controlPoints: [
                {x: 3, y: 4},
                {x: 4, y: 3},
                {x: 2, y: 1.5}
            ]
        });
        expect(BACKEND_SERVICE.setRegion).toHaveBeenNthCalledWith(2, 1, -1, {
            regionType: CARTA.RegionType.ELLIPSE,
            rotation: 37,
            controlPoints: [
                {x: 3, y: 4},
                {x: 2, y: 1.5}
            ]
        });
        expect(region.annulusStatsRegionIds).toMatchObject({annulus: 100, inner: 101});
        await region.ensureAnnulusStatsRegions();
        expect(BACKEND_SERVICE.setRegion).toHaveBeenCalledTimes(2);
    });

    test("uses new IDs after editing and releases the old pair after creating its replacement", async () => {
        const region = makeAnnulus();
        await region.ensureAnnulusStatsRegions();
        region.beginEditing();
        region.setControlPoints(
            [
                {x: 8, y: 9},
                {x: 6, y: 4},
                {x: 3, y: 2}
            ],
            true
        );
        expect(region.annulusStatsRegionIds).toBeNull();
        await region.ensureAnnulusStatsRegions();
        expect(BACKEND_SERVICE.setRegion).toHaveBeenCalledTimes(2);
        runInAction(() => {
            region.isEditing = false;
        });
        await region.ensureAnnulusStatsRegions();
        expect(region.annulusStatsRegionIds).toMatchObject({annulus: 102, inner: 103});
        expect(BACKEND_SERVICE.removeRegion).toHaveBeenCalledWith(100);
        expect(BACKEND_SERVICE.removeRegion).toHaveBeenCalledWith(101);
        expect(BACKEND_SERVICE.removeRegion.mock.invocationCallOrder[0]).toBeGreaterThan(BACKEND_SERVICE.setRegion.mock.invocationCallOrder[3]);
    });

    test("does not expose a geometry that changed while its regions were being created", async () => {
        let resolveAck!: (value: {regionId: number}) => void;
        let nextId = 101;
        BACKEND_SERVICE.setRegion.mockImplementation(() => Promise.resolve({regionId: nextId++}));
        BACKEND_SERVICE.setRegion.mockImplementationOnce(
            () =>
                new Promise(resolve => {
                    resolveAck = resolve;
                })
        );
        const region = makeAnnulus();
        const request = region.ensureAnnulusStatsRegions();
        await Promise.resolve();
        region.beginEditing();
        region.setControlPoints(
            [
                {x: 8, y: 9},
                {x: 6, y: 4},
                {x: 3, y: 2}
            ],
            true
        );
        runInAction(() => {
            region.isEditing = false;
        });
        resolveAck({regionId: 100});
        await request;
        expect(region.annulusStatsRegionIds).toBeNull();
        expect(BACKEND_SERVICE.setRegion).toHaveBeenNthCalledWith(2, 1, -1, {
            regionType: CARTA.RegionType.ELLIPSE,
            rotation: 37,
            controlPoints: [
                {x: 3, y: 4},
                {x: 2, y: 1.5}
            ]
        });
        await region.ensureAnnulusStatsRegions();
        expect(region.annulusStatsRegionIds).toMatchObject({annulus: 102, inner: 103});
        expect(region.hasAnnulusStatsRegion(100)).toBe(false);
    });

    test("cleans up an acknowledged region if deletion happened during creation", async () => {
        let resolveAck!: (value: {regionId: number}) => void;
        BACKEND_SERVICE.setRegion.mockImplementationOnce(
            () =>
                new Promise(resolve => {
                    resolveAck = resolve;
                })
        );
        const region = makeAnnulus();
        const request = region.ensureAnnulusStatsRegions();
        await Promise.resolve();
        region.clearAnnulusStatsRegions();
        resolveAck({regionId: 100});
        await request;
        expect(region.annulusStatsRegionIds).toBeNull();
        expect(BACKEND_SERVICE.setRegion).toHaveBeenCalledTimes(1);
        expect(BACKEND_SERVICE.removeRegion).toHaveBeenCalledWith(100);
    });

    test("removes a partial pair after failure and permits retry", async () => {
        BACKEND_SERVICE.setRegion.mockResolvedValueOnce({regionId: 90}).mockRejectedValueOnce(new Error("creation failed"));
        const region = makeAnnulus();
        await expect(region.ensureAnnulusStatsRegions()).rejects.toThrow("creation failed");
        expect(BACKEND_SERVICE.removeRegion).toHaveBeenCalledWith(90);
        expect(region.annulusStatsRegionIds).toBeNull();
        await region.ensureAnnulusStatsRegions();
        expect(region.annulusStatsRegionIds).toMatchObject({annulus: 100, inner: 101});
        region.clearAnnulusStatsRegions();
        expect(region.annulusStatsRegionIds).toBeNull();
        expect(BACKEND_SERVICE.removeRegion).toHaveBeenCalledWith(100);
        expect(BACKEND_SERVICE.removeRegion).toHaveBeenCalledWith(101);
    });

    test.each([false, true])("reconnects with an old creation request pending, previously canceled=%s", async isCanceled => {
        let resolveAck!: (value: {regionId: number}) => void;
        BACKEND_SERVICE.setRegion.mockImplementationOnce(
            () =>
                new Promise(resolve => {
                    resolveAck = resolve;
                })
        );
        const region = makeAnnulus();
        const oldRequest = region.ensureAnnulusStatsRegions();
        await Promise.resolve();
        if (isCanceled) {
            region.clearAnnulusStatsRegions();
        }
        region.clearAnnulusStatsRegions(false);
        await region.ensureAnnulusStatsRegions();
        expect(region.annulusStatsRegionIds).toMatchObject({annulus: 100, inner: 101});
        resolveAck({regionId: 100});
        await oldRequest;
        expect(BACKEND_SERVICE.removeRegion).not.toHaveBeenCalled();
        expect(region.annulusStatsRegionIds).toMatchObject({annulus: 100, inner: 101});
    });
});
