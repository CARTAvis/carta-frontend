import {type Mock, rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";

import {PasteOffsetUnit, RegionOpacity} from "enums";

const MOCK_UTILITIES = rs.hoisted(() => ({
    isAstBadPoint: rs.fn(),
    scale2D: rs.fn(),
    toFixed: rs.fn(),
    transformPoint: rs.fn()
}));

const MOCK_TRANSFORM_STATE = rs.hoisted(() => ({
    isValid: true,
    scale: 2,
    rotation: 0
}));

// Mock heavy barrels to avoid the production circular import chain
// (models -> services/stores/components -> back to models) that breaks
// module evaluation under Jest.
rs.mock("models", () => ({
    Transform2D: class {
        scale = MOCK_TRANSFORM_STATE.scale;
        rotation = MOCK_TRANSFORM_STATE.rotation;
        isValid = MOCK_TRANSFORM_STATE.isValid;
    }
}));
rs.mock("services", () => ({}));
rs.mock("stores", () => ({}));
rs.mock("stores/Frame", () => ({}));
rs.mock("utilities", () => MOCK_UTILITIES);

import {
    doSelectionRectAndRegionPointsIntersect,
    doSelectionRectAndRulerPathsIntersect,
    getInterpolatedPathAtDistance,
    getNextRegionOpacity,
    getPasteRegionOffset,
    getPasteShiftDelta,
    getRegionGeometryFromPoints,
    getRegionPixelProperties,
    getRegionSelectionPoints,
    getRegionSelectionSegments,
    getTransformedAnnulusProperties,
    getTransformedRegionProperties,
    offsetPointsToAvoidCollision,
    PASTE_OFFSET
} from "./region";

const MakeRegion = (overrides: Partial<any>) =>
    ({
        center: {x: 0, y: 0},
        controlPoints: [],
        isLineLikeRegion: false,
        isPolygonalRegion: false,
        isSimpleShapeRegion: false,
        isValid: true,
        regionId: 1,
        regionType: CARTA.RegionType.RECTANGLE,
        rotation: 0,
        size: {x: 2, y: 4},
        ...overrides
    }) as any;

const MockedIsAstBadPoint = MOCK_UTILITIES.isAstBadPoint as Mock;
const MockedScale2D = MOCK_UTILITIES.scale2D as Mock;
const MockedTransformPoint = MOCK_UTILITIES.transformPoint as Mock;

beforeEach(() => {
    MOCK_TRANSFORM_STATE.isValid = true;
    MOCK_TRANSFORM_STATE.scale = 2;
    MOCK_TRANSFORM_STATE.rotation = 0;
    MockedIsAstBadPoint.mockReset();
    MockedScale2D.mockReset();
    MockedTransformPoint.mockReset();
    MockedIsAstBadPoint.mockImplementation(point => !point || !Number.isFinite(point.x) || !Number.isFinite(point.y) || point.x === -Number.MAX_VALUE || point.y === -Number.MAX_VALUE);
    MockedScale2D.mockImplementation((point, factor) => ({x: point.x * factor, y: point.y * factor}));
    MockedTransformPoint.mockImplementation((_mapping, point) => ({x: point.x + 100, y: point.y + 100}));
});

describe("region transform utilities", () => {
    test.each([
        {x: 3, y: 7},
        {x: 7, y: 3},
        {x: 5, y: 5}
    ])("annulus mappings preserve directed PA for axes %j", size => {
        for (const regionType of [CARTA.RegionType.ANNULUS, CARTA.RegionType.ANNANNULUS]) {
            for (const rotation of [0, 30, 90, 120, 210, 270, 300]) {
                const region = MakeRegion({regionType, center: {x: 20, y: 20}, size, innerSize: {x: size.x / 2, y: size.y / 2}, rotation});
                MockedTransformPoint.mockImplementation((_mapping, point) => ({...point}));
                expect(getTransformedRegionProperties(region, {} as any).rotation).toBeCloseTo(rotation);
                MockedTransformPoint.mockImplementation((_mapping, point) => ({x: 40 - point.x, y: point.y}));
                const reflected = getTransformedRegionProperties(region, {} as any);
                expect(reflected.rotation).toBeCloseTo((360 - rotation) % 360);
            }
        }
    });

    test("annulus properties preserve reflected axes and their shared inner ratio", () => {
        MockedTransformPoint.mockImplementation((_mapping, point) => ({x: 40 - point.x, y: point.y}));
        const result = getTransformedRegionProperties(MakeRegion({regionType: CARTA.RegionType.ANNULUS, center: {x: 20, y: 20}, size: {x: 3, y: 7}, innerSize: {x: 1.5, y: 3.5}, rotation: 30}), {} as any);
        expect(result.controlPoints[0]).toEqual({x: 20, y: 20});
        expect(result.controlPoints[1].x).toBeCloseTo(3);
        expect(result.controlPoints[1].y).toBeCloseTo(7);
        expect(result.controlPoints[2].x).toBeCloseTo(1.5);
        expect(result.controlPoints[2].y).toBeCloseTo(3.5);
        expect(result.rotation % 180).toBeCloseTo(150);
    });

    test("annulus mappings retain a very thin ellipse and reject a collapsed mapping", () => {
        const region = MakeRegion({regionType: CARTA.RegionType.ANNULUS, size: {x: 1e-9, y: 7}, innerSize: {x: 5e-10, y: 3.5}});
        const mapping = {} as any;
        MockedTransformPoint.mockImplementation((_mapping, point) => ({...point}));
        const result = getTransformedAnnulusProperties(region, mapping);
        expect(result.controlPoints[1]).toEqual(region.size);
        expect(result.controlPoints[2]).toEqual(region.innerSize);

        MockedTransformPoint.mockImplementation((_mapping, point) => ({x: point.x, y: 0}));
        expect(getTransformedAnnulusProperties(region, mapping)).toBeNull();
    });

    // Two images with slightly different pointings map pixels almost by a rotation. A circle has no principal axis,
    // so the tiny shear that is left must not choose its P.A.: the circle keeps the direction of its mapped first axis.
    test("a circular annulus keeps its P.A. under a nearly isotropic mapping", () => {
        const turn = 2e-5;
        const shear = 3e-9;
        const map = (point: {x: number; y: number}) => {
            const rotated = {x: Math.cos(turn) * point.x - Math.sin(turn) * point.y, y: Math.sin(turn) * point.x + Math.cos(turn) * point.y};
            return {x: 7 + rotated.x + shear * rotated.y, y: -4 + shear * rotated.x + rotated.y};
        };
        MockedTransformPoint.mockImplementation((_mapping, point) => map(point));

        for (const regionType of [CARTA.RegionType.ANNULUS, CARTA.RegionType.ANNANNULUS]) {
            for (const rotation of [0, 40, 300]) {
                const region = MakeRegion({regionType, center: {x: 1000, y: 1000}, size: {x: 20, y: 20}, innerSize: {x: 10, y: 10}, rotation});
                const result = getTransformedAnnulusProperties(region, {} as any);
                const expected = rotation + (turn * 180) / Math.PI;
                const angleError = Math.abs(((((result.rotation - expected) % 360) + 540) % 360) - 180);
                expect(angleError).toBeLessThan(1e-3);
                expect(result.controlPoints[1].x).toBeCloseTo(20, 6);
                expect(result.controlPoints[1].y).toBeCloseTo(20, 6);
                expect(result.controlPoints[2].x).toBeCloseTo(10, 6);
            }
        }
    });

    test("annulus mappings reject negative outer and inner sizes", () => {
        const region = MakeRegion({regionType: CARTA.RegionType.ANNULUS, center: {x: 20, y: 20}, size: {x: -6, y: -4}, innerSize: {x: -3, y: -2}});
        MockedTransformPoint.mockImplementation((_mapping, point) => ({...point}));
        expect(getTransformedAnnulusProperties(region, {} as any)).toBeNull();
    });

    // Sheared and reflected linear maps: the mapped outer and inner ellipses must pass through the mapped edge points.
    test.each([
        ["shear with unequal scales", [2, 0.6, -0.3, 0.5]],
        ["reflection with unequal scales", [-1.5, 0.4, 0.2, 0.8]]
    ])("annulus mappings keep every mapped edge point on the result for a %s", (_name, [a, b, c, d]) => {
        const map = (point: {x: number; y: number}) => ({x: 5 + a * point.x + b * point.y, y: -3 + c * point.x + d * point.y});
        const pointOnEllipse = (center, size, rotation: number, t: number) => {
            const radians = (rotation * Math.PI) / 180;
            const first = {x: -Math.sin(radians), y: Math.cos(radians)};
            const second = {x: Math.cos(radians), y: Math.sin(radians)};
            return {
                x: center.x + size.x * Math.cos(t) * first.x + size.y * Math.sin(t) * second.x,
                y: center.y + size.x * Math.cos(t) * first.y + size.y * Math.sin(t) * second.y
            };
        };
        const ellipseLevel = (point, center, size, rotation: number) => {
            const radians = (rotation * Math.PI) / 180;
            const delta = {x: point.x - center.x, y: point.y - center.y};
            const alongFirst = -Math.sin(radians) * delta.x + Math.cos(radians) * delta.y;
            const alongSecond = Math.cos(radians) * delta.x + Math.sin(radians) * delta.y;
            return (alongFirst / size.x) ** 2 + (alongSecond / size.y) ** 2;
        };
        MockedTransformPoint.mockImplementation((_mapping, point) => map(point));

        for (const regionType of [CARTA.RegionType.ANNULUS, CARTA.RegionType.ANNANNULUS]) {
            for (const rotation of [0, 35, 120, 250]) {
                const region = MakeRegion({regionType, center: {x: 20, y: 30}, size: {x: 3, y: 7}, innerSize: {x: 1.2, y: 2.8}, rotation});
                const result = getTransformedAnnulusProperties(region, {} as any);
                const [center, outer, inner] = result.controlPoints;
                expect(center).toEqual(map(region.center));
                expect(inner.x / outer.x).toBeCloseTo(0.4, 10);
                expect(inner.y / outer.y).toBeCloseTo(0.4, 10);
                for (let step = 0; step < 12; step++) {
                    const t = (step * Math.PI) / 6;
                    expect(ellipseLevel(map(pointOnEllipse(region.center, region.size, rotation, t)), center, outer, result.rotation)).toBeCloseTo(1, 8);
                    expect(ellipseLevel(map(pointOnEllipse(region.center, region.innerSize, rotation, t)), center, inner, result.rotation)).toBeCloseTo(1, 8);
                }
            }
        }
    });

    test("treats ANNCOMPASS as a center-plus-size region when transforming", () => {
        const result = getTransformedRegionProperties(
            {
                regionType: CARTA.RegionType.ANNCOMPASS,
                center: {x: 1, y: 2},
                size: {x: 4, y: 6},
                controlPoints: [
                    {x: 1, y: 2},
                    {x: 4, y: 6}
                ],
                rotation: 15
            },
            {} as any
        );

        expect(result).toEqual({
            controlPoints: [
                {x: 101, y: 102},
                {x: 2, y: 3}
            ],
            rotation: 15
        });
        expect(MockedTransformPoint).toHaveBeenCalledTimes(1);
        expect(MockedScale2D).toHaveBeenCalledWith({x: 4, y: 6}, 0.5);
    });

    test("returns invalid size and rotation when Transform2D is invalid", () => {
        MOCK_TRANSFORM_STATE.isValid = false;
        MOCK_TRANSFORM_STATE.scale = 0;

        const result = getTransformedRegionProperties(
            {
                regionType: CARTA.RegionType.RECTANGLE,
                center: {x: 1, y: 2},
                size: {x: 4, y: 6},
                controlPoints: [
                    {x: 1, y: 2},
                    {x: 4, y: 6}
                ],
                rotation: 15
            },
            {} as any
        );

        expect(result.controlPoints[0]).toEqual({x: 101, y: 102});
        expect(result.controlPoints[1].x).toBeNaN();
        expect(result.controlPoints[1].y).toBeNaN();
        expect(result.rotation).toBeNaN();
    });

    test("formats AST bad points and non-finite size or rotation as Invalid in pixel properties", () => {
        const bad = -Number.MAX_VALUE;
        (MOCK_UTILITIES.toFixed as Mock).mockImplementation((value: number) => String(value));

        expect(getRegionPixelProperties(CARTA.RegionType.POINT, [{x: bad, y: bad}], 0)).toBe("Point (pixel) [Invalid]");
        expect(
            getRegionPixelProperties(
                CARTA.RegionType.LINE,
                [
                    {x: 1, y: 2},
                    {x: bad, y: 4}
                ],
                0
            )
        ).toBe("Line (pixel) [[1pix, 2pix], [Invalid]]");
        expect(
            getRegionPixelProperties(
                CARTA.RegionType.RECTANGLE,
                [
                    {x: 1, y: 2},
                    {x: NaN, y: NaN}
                ],
                NaN
            )
        ).toBe("rotbox[[1pix, 2pix], [Invalid], Invalid]");
    });
});

describe("getRegionGeometryFromPoints", () => {
    // The same center, size, inner size and rotation that RegionStore reports, from control points in any image's pixels
    test.each([
        [
            CARTA.RegionType.ELLIPSE,
            [
                {x: 10, y: 20},
                {x: 4, y: 2}
            ],
            {center: {x: 10, y: 20}, size: {x: 4, y: 2}, innerSize: {x: 0, y: 0}, rotation: 30}
        ],
        [
            CARTA.RegionType.ANNULUS,
            [
                {x: 10, y: 20},
                {x: 4, y: 2},
                {x: 2, y: 1}
            ],
            {center: {x: 10, y: 20}, size: {x: 4, y: 2}, innerSize: {x: 2, y: 1}, rotation: 30}
        ],
        [
            CARTA.RegionType.ANNANNULUS,
            [
                {x: 10, y: 20},
                {x: 4, y: 2},
                {x: 2, y: 1}
            ],
            {center: {x: 10, y: 20}, size: {x: 4, y: 2}, innerSize: {x: 2, y: 1}, rotation: 30}
        ],
        [
            CARTA.RegionType.POLYGON,
            [
                {x: 0, y: 0},
                {x: 6, y: 1},
                {x: 2, y: 8}
            ],
            {center: {x: 3, y: 4}, size: {x: 6, y: 8}, innerSize: {x: 0, y: 0}, rotation: 30}
        ],
        // A line takes its angle from its end points, not from the rotation given
        [
            CARTA.RegionType.LINE,
            [
                {x: 1, y: 9},
                {x: 5, y: 9}
            ],
            {center: {x: 3, y: 9}, size: {x: 4, y: 0}, innerSize: {x: 0, y: 0}, rotation: 90}
        ],
        [
            CARTA.RegionType.ANNVECTOR,
            [
                {x: 5, y: 5},
                {x: 5, y: 9}
            ],
            {center: {x: 5, y: 7}, size: {x: 0, y: 4}, innerSize: {x: 0, y: 0}, rotation: 180}
        ],
        [CARTA.RegionType.POINT, [{x: 7, y: 8}], {center: {x: 7, y: 8}, size: {x: 0, y: 0}, innerSize: {x: 0, y: 0}, rotation: 30}]
    ])("gives the geometry of region type %d", (regionType, points, expected) => {
        expect(getRegionGeometryFromPoints(points, regionType, 30)).toEqual(expected);
    });

    test("gives an inner size of zero to every region type but an annulus, as RegionStore does", () => {
        expect(getRegionGeometryFromPoints([{x: 1, y: 2}], CARTA.RegionType.POINT).innerSize).toEqual({x: 0, y: 0});
    });
});

describe("region selection utilities", () => {
    test("cycles region opacity states", () => {
        expect(getNextRegionOpacity(RegionOpacity.Visible)).toBe(RegionOpacity.SemiTransparent);
        expect(getNextRegionOpacity(RegionOpacity.SemiTransparent)).toBe(RegionOpacity.Invisible);
        expect(getNextRegionOpacity(RegionOpacity.Invisible)).toBe(RegionOpacity.Visible);
    });

    test("returns selection points for simple, polygonal, and line-like regions", () => {
        const rectangle = MakeRegion({center: {x: 5, y: 5}, size: {x: 4, y: 2}, isSimpleShapeRegion: true});
        expect(getRegionSelectionPoints(rectangle)).toEqual([
            {x: 3, y: 4},
            {x: 5, y: 4},
            {x: 7, y: 4},
            {x: 7, y: 5},
            {x: 7, y: 6},
            {x: 5, y: 6},
            {x: 3, y: 6},
            {x: 3, y: 5}
        ]);

        const points = [
            {x: 0, y: 0},
            {x: 1, y: 0},
            {x: 1, y: 1}
        ];
        expect(getRegionSelectionPoints(MakeRegion({controlPoints: points, isPolygonalRegion: true, regionType: CARTA.RegionType.POLYGON}))).toBe(points);
        expect(getRegionSelectionPoints(MakeRegion({controlPoints: points.slice(0, 2), isLineLikeRegion: true, regionType: CARTA.RegionType.LINE}))).toEqual(points.slice(0, 2));
    });

    test("returns expected region selection segments by region type", () => {
        const points = [
            {x: 0, y: 0},
            {x: 1, y: 0},
            {x: 1, y: 1}
        ];

        expect(getRegionSelectionSegments(MakeRegion({isLineLikeRegion: true, regionType: CARTA.RegionType.LINE}), points)).toHaveLength(2);
        expect(getRegionSelectionSegments(MakeRegion({isPolygonalRegion: true, regionType: CARTA.RegionType.POLYGON}), points)).toHaveLength(3);
        expect(getRegionSelectionSegments(MakeRegion({isPolygonalRegion: true, regionType: CARTA.RegionType.POLYLINE}), points)).toHaveLength(2);
        expect(getRegionSelectionSegments(MakeRegion({isSimpleShapeRegion: true}), points)).toHaveLength(3);
    });

    test("selects regions when the selection rect intersects points, segments, or bounding boxes", () => {
        const rect = {x: 4, y: 4, width: 2, height: 2};

        expect(doSelectionRectAndRegionPointsIntersect(rect, [{x: 5, y: 5}], [])).toBe(true);
        expect(
            doSelectionRectAndRegionPointsIntersect(
                rect,
                [
                    {x: 0, y: 5},
                    {x: 10, y: 5}
                ],
                [
                    [
                        {x: 0, y: 5},
                        {x: 10, y: 5}
                    ]
                ]
            )
        ).toBe(true);
        expect(
            doSelectionRectAndRegionPointsIntersect(
                rect,
                [
                    {x: 0, y: 0},
                    {x: 1, y: 1}
                ],
                []
            )
        ).toBe(false);
    });

    test("selects ruler auxiliary triangle only when auxiliary lines are visible", () => {
        const rect = {x: 2, y: 2, width: 1, height: 1};
        const paths = [[{x: 0, y: 0}], [{x: 0, y: 10}], [{x: 10, y: 0}]];

        expect(doSelectionRectAndRulerPathsIntersect(rect, paths, false)).toBe(false);
        expect(doSelectionRectAndRulerPathsIntersect(rect, paths, true)).toBe(true);
    });

    test("interpolates paths at the requested distance", () => {
        const path = getInterpolatedPathAtDistance({x: 0, y: 0}, [{x: 10, y: 0}], 4);
        expect(path).toEqual([
            {x: 0, y: 0},
            {x: 4, y: 0}
        ]);
    });
});

describe("region paste utilities", () => {
    test("converts paste offset preference to image pixels", () => {
        expect(getPasteRegionOffset(PasteOffsetUnit.ScreenPixel, 2)).toBe(PASTE_OFFSET / 2);
        expect(getPasteRegionOffset(PasteOffsetUnit.ImagePixel, 10)).toBe(PASTE_OFFSET);
        expect(getPasteRegionOffset(PasteOffsetUnit.Auto, 0.5)).toBe(PASTE_OFFSET / 0.5);
        expect(getPasteRegionOffset(PasteOffsetUnit.Auto, 10)).toBe(PASTE_OFFSET / 2);
        expect(getPasteRegionOffset(PasteOffsetUnit.Auto, 1000)).toBe(1);
    });

    test("uses perpendicular paste shift for line-like regions", () => {
        expect(
            getPasteShiftDelta(
                [
                    {x: 0, y: 0},
                    {x: 10, y: 0}
                ],
                CARTA.RegionType.LINE,
                5
            )
        ).toEqual({x: 0, y: -5});

        const verticalDelta = getPasteShiftDelta(
            [
                {x: 0, y: 0},
                {x: 0, y: 10}
            ],
            CARTA.RegionType.ANNVECTOR,
            5
        );
        expect(verticalDelta.x).toBe(5);
        expect(Math.abs(verticalDelta.y)).toBe(0);
    });

    test("offsets pasted center regions without changing size points", () => {
        const result = offsetPointsToAvoidCollision(
            [
                {x: 1, y: 1},
                {x: 3, y: 4}
            ],
            CARTA.RegionType.RECTANGLE,
            [],
            true,
            5
        );

        expect(result).toEqual([
            {x: 6, y: -4},
            {x: 3, y: 4}
        ]);
    });

    test("shifts until pasted region center avoids existing valid non-cursor regions", () => {
        const regions = [
            MakeRegion({regionId: 0, center: {x: 0, y: 0}}),
            MakeRegion({regionId: 1, center: {x: 0, y: 0}}),
            MakeRegion({regionId: 2, center: {x: 10, y: -10}}),
            MakeRegion({regionId: 3, center: {x: 20, y: -20}, isValid: false})
        ];

        const result = offsetPointsToAvoidCollision([{x: 0, y: 0}], CARTA.RegionType.POINT, regions, false, 10);

        expect(result).toEqual([{x: 20, y: -20}]);
    });
});
