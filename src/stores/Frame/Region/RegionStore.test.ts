import {type Mock, rs} from "@rstest/core";
import * as AST from "ast_wrapper";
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
    HookStore: {
        Instance: {
            trigger: rs.fn()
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

import {HookStore} from "stores";
import {MIN_EDITED_REGION_DIMENSION, SIMPLE_SHAPE_RIGHT_POINT_INDEX, SIMPLE_SHAPE_ROTATION_POINT_INDEX, SIMPLE_SHAPE_TOP_LEFT_POINT_INDEX, SIMPLE_SHAPE_TOP_POINT_INDEX, SIMPLE_SHAPE_TOP_RIGHT_POINT_INDEX} from "utilities";

import {CompassAnnotationStore, PointAnnotationStore, RulerAnnotationStore, TextAnnotationStore} from "../AnnotationStore";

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

    test.each([
        [-50, 50],
        [0, MIN_EDITED_REGION_DIMENSION],
        [NaN, 10]
    ])("keeps the length and the control point of a compass equal and positive when it is set to %s", (length, expected) => {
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

        compass.setLength(length);

        expect(compass.length).toBe(expected);
        expect(compass.controlPoints[1]).toEqual({x: expected, y: expected});
    });
});

describe("RegionStore cursor region", () => {
    beforeEach(() => {
        BACKEND_SERVICE.setCursor.mockClear();
    });

    const makeCursorRegion = (frame: Partial<any>) => new RegionStore(BACKEND_SERVICE as any, frame.fileId ?? 0, MakeFrame(frame), [{x: 1, y: 1}], CARTA.RegionType.POINT, CURSOR_REGION_ID);

    test("sends the moved cursor of an image to the backend", () => {
        const cursor = makeCursorRegion({fileId: 0, isPreview: false});

        cursor.setCenter({x: 4, y: 5});

        expect(cursor.center).toEqual({x: 4, y: 5});
        expect(BACKEND_SERVICE.setCursor).toHaveBeenCalledWith(0, 4, 5);
    });

    test("moves the cursor of a PV preview without asking the backend, which has no image of that file id", () => {
        const cursor = makeCursorRegion({fileId: -2, isPreview: true});

        cursor.setCenter({x: 4, y: 5});

        expect(cursor.center).toEqual({x: 4, y: 5});
        expect(BACKEND_SERVICE.setCursor).not.toHaveBeenCalled();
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

describe("annotations outside the sky", () => {
    const bad = -Number.MAX_VALUE;
    const isOnSky = (x: number, y: number) => Math.hypot(x, y) < 10;
    const toSky = (_transform: unknown, x: number, y: number) => (isOnSky(x, y) ? {x, y} : {x: bad, y: bad});
    const wcsInfo = 1 as unknown as AST.FrameSet;
    const frame = MakeFrame({
        isValidWcs: true,
        dirX: 1,
        dirY: 2,
        requiredFrameViewForRegionRender: {xMin: -20, xMax: 20, yMin: -20, yMax: 20},
        frameInfo: {fileInfoExtended: {headerEntries: []}}
    });
    let restore: (() => void)[] = [];

    beforeEach(() => {
        const mock = (name: "transformPoint" | "transformPointArrays" | "getGeodesicPointArray" | "getAxisPointArray", implementation: (...args: any[]) => any) => {
            const original = (AST[name] as Mock).getMockImplementation();
            (AST[name] as Mock).mockImplementation(implementation);
            restore.push(() => (AST[name] as Mock).mockImplementation(original as any));
        };
        mock("transformPoint", toSky);
        mock("transformPointArrays", (transform, xs: Float64Array, ys: Float64Array) => {
            const points = Array.from(xs, (x, i) => toSky(transform, x, ys[i]));
            return {x: points.map(p => p.x), y: points.map(p => p.y)};
        });
        mock("getGeodesicPointArray", (_transform, _count, start: Point2D, finish: Point2D) => [start.x, start.y, finish.x, finish.y]);
        // The third point of an arrow is outside the sky
        mock("getAxisPointArray", (_transform, _count, _axis, x: number, y: number) => [x, y, x + 1, y, bad, bad, x + 2, y]);
    });

    afterEach(() => {
        restore.forEach(undo => undo());
        restore = [];
    });

    const makeRuler = (start: Point2D, finish: Point2D) => new RulerAnnotationStore(BACKEND_SERVICE as any, 1, frame, [start, finish], CARTA.RegionType.ANNRULER, 1);

    test("a ruler on the sky has its three lines", () => {
        const curve = makeRuler({x: 1, y: 2}, {x: 3, y: 4}).getCurveApproximation(wcsInfo);
        expect(curve).toEqual({xApproximatePoints: [3, 2, 1, 2], yApproximatePoints: [3, 4, 3, 2], hypotenuseApproximatePoints: [1, 2, 3, 4], corner: {x: 3, y: 2}});
    });

    test.each([
        ["start", {x: 11, y: 0}, {x: 3, y: 4}],
        ["end", {x: 1, y: 2}, {x: 0, y: 11}]
    ])("a ruler has no lines when its %s is outside the sky", (_end, start, finish) => {
        const curve = makeRuler(start, finish).getCurveApproximation(wcsInfo);
        expect(curve).toEqual({xApproximatePoints: [], yApproximatePoints: [], hypotenuseApproximatePoints: [], corner: {x: NaN, y: NaN}});
    });

    test("a ruler keeps only its main line when the corner is outside the sky", () => {
        const curve = makeRuler({x: 0, y: 9}, {x: 9, y: 0}).getCurveApproximation(wcsInfo);
        expect(curve).toEqual({xApproximatePoints: [], yApproximatePoints: [], hypotenuseApproximatePoints: [0, 9, 9, 0], corner: {x: NaN, y: NaN}});
    });

    const makeCompass = (origin: Point2D) => new CompassAnnotationStore(BACKEND_SERVICE as any, 1, frame, [origin, {x: 5, y: 5}], CARTA.RegionType.ANNCOMPASS, 1);

    test("a compass has no arrows when its origin is outside the sky", () => {
        expect(makeCompass({x: 11, y: 0}).getCompassApproximation(wcsInfo)).toEqual({northApproximatePoints: [], eastApproximatePoints: []});
    });

    test("an arrow of a compass ends where it leaves the sky", () => {
        expect(makeCompass({x: 1, y: 2}).getCompassApproximation(wcsInfo)).toEqual({northApproximatePoints: [1, 2, 2, 2], eastApproximatePoints: [1, 2, 2, 2]});
    });

    test.each([
        ["the image shows image coordinates", {shown: 2, sky: 1, drawn: 1}],
        // The pixels of the matched image are 10 times smaller. The view and CRPIX are those of the reference image.
        ["it is drawn on a matched image with smaller pixels", {shown: 1, sky: 1, drawn: 3}]
    ])("the arrows of a compass keep their length when %s", (_case, {shown, sky, drawn}) => {
        // Distance of 1 pixel in arcsec: on the sky, in image coordinates (where 1 pixel is 1 radian), and on the matched image
        const pixelSizes = {1: 1, 2: (180 / Math.PI) * 3600, 3: 0.1};
        const headerEntries = [
            {name: "CRPIX1", value: "1"},
            {name: "CRPIX2", value: "1"}
        ];
        const imageFrame = MakeFrame({...frame, dirXNumber: 1, dirYNumber: 2, wcsInfo: shown, wcsInfoForTransformation: sky, frameInfo: {fileInfoExtended: {headerEntries}}});
        const geodesicDistance = (AST.geodesicDistance as Mock).getMockImplementation();
        (AST.geodesicDistance as Mock).mockImplementation((transform: keyof typeof pixelSizes) => pixelSizes[transform]);
        (AST.getAxisPointArray as Mock).mockClear();
        try {
            new CompassAnnotationStore(
                BACKEND_SERVICE as any,
                1,
                imageFrame,
                [
                    {x: 1, y: 2},
                    {x: 5, y: 5}
                ],
                CARTA.RegionType.ANNCOMPASS,
                1
            ).getCompassApproximation(drawn as unknown as AST.FrameSet);

            // 40 pixels of 1 arcsec, in radians
            const calls = (AST.getAxisPointArray as Mock).mock.calls;
            expect(calls).toHaveLength(2);
            calls.forEach(call => {
                expect(call[0]).toBe(drawn);
                expect(call[5]).toBeCloseTo((40 / 3600) * (Math.PI / 180), 12);
            });
        } finally {
            (AST.geodesicDistance as Mock).mockImplementation(geodesicDistance as any);
        }
    });

    test("filters AST bad points out of getRegionApproximation", () => {
        mockTransformForApproximation();
        const ellipse = MakeRegion(CARTA.RegionType.ELLIPSE, [
            {x: 10, y: 10},
            {x: 4, y: 6}
        ]);
        const points = ellipse.getRegionApproximation(1 as unknown as AST.Mapping);
        expect(points.length).toBeGreaterThan(0);
        expect(points.every(point => point.x !== bad && point.y !== bad)).toBe(true);
    });

    function mockTransformForApproximation() {
        const original = (AST.transformPointArrays as Mock).getMockImplementation();
        (AST.transformPointArrays as Mock).mockImplementation((_transform, xs: Float64Array, ys: Float64Array) => ({
            x: Array.from(xs, (x, i) => (i % 2 === 0 ? bad : x)),
            y: Array.from(ys, (y, i) => (i % 2 === 0 ? bad : y))
        }));
        restore.push(() => (AST.transformPointArrays as Mock).mockImplementation(original as any));
    }
});

describe("RegionStore style hook", () => {
    const corners = [
        {x: 5, y: 5},
        {x: 2, y: 2}
    ];

    test.each([
        ["fires for a region", 1, 2],
        ["does not fire for a region that is still being drawn", -1, 0]
    ])("%s", (_name, regionId, count) => {
        const region = MakeRegion(CARTA.RegionType.RECTANGLE, corners, {regionId});
        const trigger = HookStore.Instance.trigger as Mock;
        trigger.mockClear();
        region.setName("source");
        region.setLocked(!region.isLocked);
        expect(trigger.mock.calls.filter(([event]) => event === "regionStyleChanged")).toHaveLength(count);
    });

    test("fires for the styles that only an annotation has, and not when a compass is resized", () => {
        const trigger = HookStore.Instance.trigger as Mock;
        const getCount = (change: () => void) => {
            trigger.mockClear();
            change();
            return trigger.mock.calls.filter(([event]) => event === "regionStyleChanged").length;
        };
        const text = new TextAnnotationStore(BACKEND_SERVICE as any, 1, MakeFrame(), corners, CARTA.RegionType.ANNTEXT, 1);
        const point = new PointAnnotationStore(BACKEND_SERVICE as any, 1, MakeFrame(), [corners[0]], CARTA.RegionType.ANNPOINT, 1);
        const compass = new CompassAnnotationStore(BACKEND_SERVICE as any, 1, MakeFrame(), corners, CARTA.RegionType.ANNCOMPASS, 1);
        expect(getCount(() => text.setText("source"))).toBe(1);
        expect(getCount(() => point.setPointShape(CARTA.PointAnnotationShape.CIRCLE))).toBe(1);
        expect(getCount(() => compass.setLabel("north", true))).toBe(1);
        expect(getCount(() => compass.setLength(50))).toBe(0);
    });
});
