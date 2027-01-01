import type React from "react";
import {type Mock, rs} from "@rstest/core";
import {render} from "@testing-library/react";
import * as AST from "ast_wrapper";

const RECORDED_LINE_POINTS: Array<Array<number | undefined>> = [];
const RECORDED_TEXTS: Array<string | undefined> = [];
const RECORDED_GROUP_LISTENING: Array<boolean | undefined> = [];
const RECORDED_ANCHORS: Array<{anchor: string; x: number; y: number; onDragMove?: any}> = [];

rs.mock("react-konva", () => ({
    Arrow: () => null,
    Group: ({children, listening: isListening}: {children?: React.ReactNode; listening?: boolean}) => {
        RECORDED_GROUP_LISTENING.push(isListening);
        return <>{children}</>;
    },
    Line: ({points}: {points?: Array<number | undefined>}) => {
        RECORDED_LINE_POINTS.push(points ?? []);
        return null;
    },
    Text: ({text}: {text?: string}) => {
        RECORDED_TEXTS.push(text);
        return null;
    }
}));

rs.mock("./InvariantShapes", () => ({
    Anchor: (props: any) => {
        RECORDED_ANCHORS.push(props);
        return null;
    }
}));

rs.mock("konva", () => ({
    default: {
        Text: class {
            textWidth = 10;
            textHeight = 10;
            destroy() {}
        }
    }
}));

const MOCK_SHARED = rs.hoisted(() => ({
    adjustPosToUnityStage: rs.fn((pos: {x: number; y: number}) => pos),
    canvasToRegionImagePos: rs.fn((x: number, y: number) => ({x, y})),
    canvasToTransformedImagePos: rs.fn((x: number, y: number) => ({x, y})),
    getCanvasPathAtScreenDistance: rs.fn(() => []),
    getCompassLabelDefaultOffset: rs.fn(() => ({x: 0, y: 0})),
    getDirectionalStageScale: rs.fn(() => ({x: 1, y: 1})),
    getEffectiveZoomLevel: rs.fn(() => ({x: 1, y: 1})),
    getScreenDistance: rs.fn(() => 0),
    getZoomInvariantCanvasOffset: rs.fn(() => ({x: 0, y: 0})),
    getZoomInvariantTransform: rs.fn(() => ({})),
    regionImageToCanvasPos: rs.fn((pos: {x: number; y: number}) => pos),
    transformedImageToCanvasPos: rs.fn((pos: {x: number; y: number}) => pos)
}));

rs.mock("./shared", () => MOCK_SHARED);

import {AppStore} from "stores";

import {CompassAnnotation, RulerAnnotation} from "./CompassAndRulerAnnotationComponent";

describe("RulerAnnotation outside-sky line points", () => {
    beforeEach(() => {
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            overlaySettings: {
                isWcsCoordinates: true,
                global: {explicitSystem: "ICRS"}
            },
            isDarkTheme: false,
            pixelRatio: 1,
            activeFrame: {regionSet: {isLocked: false}}
        } as unknown as AppStore);
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    const renderRuler = (approxPoints: {xApproximatePoints: number[]; yApproximatePoints: number[]; hypotenuseApproximatePoints: number[]; corner: {x: number; y: number}}) => {
        RECORDED_LINE_POINTS.length = 0;
        const frame = {
            spatialReference: null,
            spatialTransformAST: null,
            isOffsetCoord: false,
            isValidWcs: true,
            wcsInfo: 1,
            wcsInfoOffset: 1,
            wcsInfoForTransformation: 1,
            titleCustomText: ""
        };
        const region = {
            isLocked: false,
            color: "#ffffff",
            lineWidth: 1,
            visualOpacity: 1,
            dashLength: 0,
            isAuxiliaryLineVisible: true,
            isAuxiliaryTextVisible: true,
            auxiliaryLineDashLength: 0,
            fontSize: 12,
            font: "sans-serif",
            fontStyle: "normal",
            decimals: 2,
            textOffset: {x: 0, y: 0},
            xTextOffset: {x: 0, y: 0},
            yTextOffset: {x: 0, y: 0},
            selectedPointIndex: -1,
            controlPoints: [
                {x: 10, y: 20},
                {x: 30, y: 40}
            ],
            getCurveApproximation: () => approxPoints
        };
        render(<RulerAnnotation key={1} frame={frame as any} region={region as any} layerWidth={800} layerHeight={600} selected={false} isFocused={false} listening={true} stageRef={{current: null}} />);
        return [...RECORDED_LINE_POINTS];
    };

    test("omits auxiliary endpoint when corner is outside the sky", () => {
        const linePoints = renderRuler({
            hypotenuseApproximatePoints: [10, 20, 30, 40],
            xApproximatePoints: [],
            yApproximatePoints: [],
            corner: {x: NaN, y: NaN}
        });

        expect(linePoints[0]).toEqual([10, 20, 30, 40]);
        expect(linePoints[0].every(Number.isFinite)).toBe(true);
        expect(linePoints[1]).toEqual([]);
        expect(linePoints[2]).toEqual([]);
    });

    test("passes empty arrays when an endpoint is outside the sky", () => {
        const linePoints = renderRuler({
            hypotenuseApproximatePoints: [],
            xApproximatePoints: [],
            yApproximatePoints: [],
            corner: {x: NaN, y: NaN}
        });

        expect(linePoints[0]).toEqual([]);
        expect(linePoints[1]).toEqual([]);
        expect(linePoints[2]).toEqual([]);
    });

    test("connects hypotenuse to auxiliary line start when all points are on-sky", () => {
        const linePoints = renderRuler({
            hypotenuseApproximatePoints: [10, 20, 30, 40],
            xApproximatePoints: [10, 20, 10, 40],
            yApproximatePoints: [30, 40, 10, 40],
            corner: {x: 10, y: 40}
        });

        expect(linePoints[0]).toEqual([10, 20, 30, 40, 30, 40]);
        expect(linePoints[0].every(Number.isFinite)).toBe(true);
    });

    test.each([
        ["degrees", "2.32'"],
        ["hh:mm:ss.s", "2.32'"],
        ["ddd:mm:ss.s", "2.32'"],
        ["ddd:mm:ss", "2.32'"],
        ["", "0.00pix"]
    ])("writes the distance with a unit when the unit of the first axis is '%s'", (unit, expected) => {
        rs.spyOn(AST, "getString").mockReturnValue(unit);
        rs.spyOn(AST, "geodesicDistance").mockReturnValue(139.37);
        RECORDED_TEXTS.length = 0;

        renderRuler({
            hypotenuseApproximatePoints: [10, 20, 30, 40],
            xApproximatePoints: [10, 20, 10, 40],
            yApproximatePoints: [30, 40, 10, 40],
            corner: {x: 10, y: 40}
        });

        expect(RECORDED_TEXTS.length).toBeGreaterThanOrEqual(3);
        expect(new Set(RECORDED_TEXTS)).toEqual(new Set([expected]));
    });

    test.each([true, false])("RulerAnnotation respects listening=%s and hides anchors when not listening", isListening => {
        RECORDED_GROUP_LISTENING.length = 0;
        RECORDED_ANCHORS.length = 0;
        const frame = {
            spatialReference: null,
            spatialTransformAST: null,
            isOffsetCoord: false,
            isValidWcs: true,
            wcsInfo: 1,
            wcsInfoOffset: 1,
            wcsInfoForTransformation: 1,
            titleCustomText: ""
        };
        const region = {
            isLocked: false,
            color: "#ffffff",
            lineWidth: 1,
            visualOpacity: 1,
            dashLength: 0,
            isAuxiliaryLineVisible: false,
            isAuxiliaryTextVisible: false,
            auxiliaryLineDashLength: 0,
            fontSize: 12,
            font: "sans-serif",
            fontStyle: "normal",
            decimals: 2,
            textOffset: {x: 0, y: 0},
            xTextOffset: {x: 0, y: 0},
            yTextOffset: {x: 0, y: 0},
            selectedPointIndex: -1,
            controlPoints: [
                {x: 10, y: 20},
                {x: 30, y: 40}
            ],
            getCurveApproximation: () => ({
                hypotenuseApproximatePoints: [10, 20, 30, 40],
                xApproximatePoints: [],
                yApproximatePoints: [],
                corner: {x: 10, y: 40}
            })
        };
        render(<RulerAnnotation key={1} frame={frame as any} region={region as any} layerWidth={800} layerHeight={600} selected={true} isFocused={true} listening={isListening} stageRef={{current: null}} />);
        expect(RECORDED_GROUP_LISTENING[0]).toBe(isListening);
        expect(RECORDED_ANCHORS.length > 0).toBe(isListening);
    });

    test.each([true, false])("CompassAnnotation respects listening=%s and hides anchors when not listening", isListening => {
        RECORDED_GROUP_LISTENING.length = 0;
        RECORDED_ANCHORS.length = 0;
        const frame = {
            spatialReference: null,
            spatialTransformAST: null,
            isOffsetCoord: false,
            isValidWcs: true,
            wcsInfo: 1,
            wcsInfoOffset: 1,
            wcsInfoForTransformation: 1,
            titleCustomText: ""
        };
        const region = {
            isLocked: false,
            color: "#ffffff",
            lineWidth: 1,
            visualOpacity: 1,
            hasEastArrowhead: true,
            hasNorthArrowhead: true,
            eastLabel: "E",
            northLabel: "N",
            eastTextOffset: {x: 0, y: 0},
            northTextOffset: {x: 0, y: 0},
            fontSize: 12,
            font: "sans-serif",
            fontStyle: "normal",
            selectedPointIndex: -1,
            length: 20,
            controlPoints: [
                {x: 10, y: 20},
                {x: 30, y: 20}
            ],
            getCompassApproximation: () => ({
                northApproximatePoints: [10, 20, 10, 40],
                eastApproximatePoints: [10, 20, 30, 20]
            })
        };
        render(<CompassAnnotation key={1} frame={frame as any} region={region as any} layerWidth={800} layerHeight={600} selected={true} isFocused={true} listening={isListening} stageRef={{current: null}} />);
        expect(RECORDED_GROUP_LISTENING[0]).toBe(isListening);
        expect(RECORDED_ANCHORS.length > 0).toBe(isListening);
    });

    test("hides off-sky anchors on a matched image and snaps dragged anchor back when target is outside the reference sky", () => {
        const bad = -Number.MAX_VALUE;
        RECORDED_ANCHORS.length = 0;
        MOCK_SHARED.canvasToRegionImagePos.mockReturnValue(null);
        MOCK_SHARED.regionImageToCanvasPos.mockImplementation((pos: {x: number; y: number}) => (pos.x === 10 ? {x: 10, y: 20} : null));
        rs.spyOn(AST, "transformPoint").mockImplementation((_transform, x: number, y: number) => (x === 10 ? {x, y} : {x: bad, y: bad}));
        const frame = {
            spatialReference: {},
            spatialTransformAST: 1,
            isOffsetCoord: false,
            isValidWcs: true,
            wcsInfo: 1,
            wcsInfoOffset: 1,
            wcsInfoForTransformation: 1,
            titleCustomText: ""
        };
        const region = {
            isLocked: false,
            color: "#ffffff",
            lineWidth: 1,
            visualOpacity: 1,
            dashLength: 0,
            isAuxiliaryLineVisible: true,
            isAuxiliaryTextVisible: false,
            auxiliaryLineDashLength: 0,
            fontSize: 12,
            font: "sans-serif",
            fontStyle: "normal",
            decimals: 2,
            textOffset: {x: 0, y: 0},
            xTextOffset: {x: 0, y: 0},
            yTextOffset: {x: 0, y: 0},
            selectedPointIndex: -1,
            controlPoints: [
                {x: 10, y: 20},
                {x: 30, y: 40}
            ],
            setControlPoint: rs.fn(),
            getCurveApproximation: () => ({
                hypotenuseApproximatePoints: [],
                xApproximatePoints: [],
                yApproximatePoints: [],
                corner: {x: NaN, y: NaN}
            })
        };

        render(<RulerAnnotation key={1} frame={frame as any} region={region as any} layerWidth={800} layerHeight={600} selected={true} isFocused={true} listening={true} stageRef={{current: null}} />);

        expect(RECORDED_ANCHORS.map(a => a.anchor)).toEqual(["start"]);
        const positionFn = rs.fn((pos?: {x: number; y: number}) => pos ?? {x: 500, y: 500});
        RECORDED_ANCHORS[0].onDragMove({target: {id: () => "start", position: positionFn}});
        expect(region.setControlPoint).not.toHaveBeenCalled();
        expect(positionFn).toHaveBeenCalledWith({x: 10, y: 20});
    });
});

describe("CompassAnnotation outside the sky on a matched image", () => {
    beforeEach(() => {
        RECORDED_ANCHORS.length = 0;
        MOCK_SHARED.regionImageToCanvasPos.mockReset();
        MOCK_SHARED.canvasToRegionImagePos.mockReset();
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            overlaySettings: {
                isWcsCoordinates: true,
                global: {explicitSystem: "ICRS"}
            },
            isDarkTheme: false,
            pixelRatio: 1,
            activeFrame: {regionSet: {isLocked: false}}
        } as unknown as AppStore);
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("hides the origin anchor when the origin cannot be shown on the matched image", () => {
        MOCK_SHARED.regionImageToCanvasPos.mockReturnValue(null);
        (AST.transformPoint as Mock).mockReturnValue({x: -Number.MAX_VALUE, y: -Number.MAX_VALUE});
        const frame = {
            spatialReference: {},
            spatialTransformAST: 1,
            isValidWcs: true,
            wcsInfoForTransformation: 1,
            titleCustomText: ""
        };
        const region = {
            isLocked: false,
            color: "#ffffff",
            lineWidth: 1,
            visualOpacity: 1,
            dashLength: 0,
            length: 50,
            pointerWidth: 10,
            pointerLength: 10,
            hasNorthArrowhead: true,
            hasEastArrowhead: true,
            northLabel: "N",
            eastLabel: "E",
            northTextOffset: {x: 0, y: 0},
            eastTextOffset: {x: 0, y: 0},
            fontSize: 12,
            font: "sans-serif",
            fontStyle: "normal",
            hasSelectedPoint: false,
            controlPoints: [
                {x: 10, y: 20},
                {x: 50, y: 50}
            ],
            setLength: rs.fn(),
            getCompassApproximation: () => ({northApproximatePoints: [], eastApproximatePoints: []})
        };

        render(<CompassAnnotation key={1} frame={frame as any} region={region as any} layerWidth={800} layerHeight={600} selected={true} isFocused={true} listening={true} stageRef={{current: null}} />);

        expect(RECORDED_ANCHORS).toHaveLength(0);
    });
});
