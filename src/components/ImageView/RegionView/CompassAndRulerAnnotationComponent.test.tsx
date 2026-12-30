import type React from "react";
import {rs} from "@rstest/core";
import {render} from "@testing-library/react";

const RECORDED_LINE_POINTS: Array<Array<number | undefined>> = [];
const RECORDED_GROUP_LISTENING: Array<boolean | undefined> = [];
let anchorCount = 0;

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
    Text: () => null
}));

rs.mock("./InvariantShapes", () => ({
    Anchor: () => {
        anchorCount += 1;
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

rs.mock("./shared", () => ({
    adjustPosToUnityStage: (pos: {x: number; y: number}) => pos,
    canvasToTransformedImagePos: (x: number, y: number) => ({x, y}),
    getCanvasPathAtScreenDistance: () => [],
    getCompassLabelDefaultOffset: () => ({x: 0, y: 0}),
    getDirectionalStageScale: () => ({x: 1, y: 1}),
    getEffectiveZoomLevel: () => 1,
    getScreenDistance: () => 0,
    getZoomInvariantCanvasOffset: () => ({x: 0, y: 0}),
    getZoomInvariantTransform: () => ({}),
    transformedImageToCanvasPos: (pos: {x: number; y: number}) => pos
}));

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

    test.each([true, false])("RulerAnnotation respects listening=%s and hides anchors when not listening", isListening => {
        RECORDED_GROUP_LISTENING.length = 0;
        anchorCount = 0;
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
        expect(anchorCount > 0).toBe(isListening);
    });

    test.each([true, false])("CompassAnnotation respects listening=%s and hides anchors when not listening", isListening => {
        RECORDED_GROUP_LISTENING.length = 0;
        anchorCount = 0;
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
        expect(anchorCount > 0).toBe(isListening);
    });
});
