import {rs} from "@rstest/core";
import Konva from "konva";

rs.mock("utilities", () => ({
    getInterpolatedPathAtDistance: rs.fn((start, points) => [start, ...points]),
    rotate2D: (point, angle) => ({x: point.x * Math.cos(angle) - point.y * Math.sin(angle), y: point.x * Math.sin(angle) + point.y * Math.cos(angle)}),
    scale2D: rs.fn(),
    isAstBadPoint: point => point.x === -Number.MAX_VALUE,
    transformPoint: (_transform, point) => (point.x > 60 ? {x: -Number.MAX_VALUE, y: -Number.MAX_VALUE} : {x: point.x + 1, y: point.y})
}));

import {getInterpolatedPathAtDistance} from "utilities";

import {
    adjustPosToMutatedStage,
    adjustPosToUnityStage,
    canvasToRegionImagePos,
    drawWithoutRegionHandles,
    getCanvasPathAtScreenDistance,
    getCompassLabelDefaultOffset,
    getDirectionalStageScale,
    getWheelDelta,
    getZoomAxisForWheel,
    getZoomInvariantCanvasOffset,
    getZoomInvariantCanvasTransform,
    getZoomInvariantTransform,
    REGION_HANDLE_NAME,
    regionImageToCanvasPos,
    transformedImageToCanvasPos
} from "./shared";

describe("region view stage coordinate helpers", () => {
    const stage = {
        getPosition: () => ({x: 10, y: 20}),
        scaleX: () => 2,
        scaleY: () => 4
    };

    test("uses independent stage scales for coordinate conversion", () => {
        const unityPos = adjustPosToUnityStage({x: 5, y: 6}, stage);

        expect(unityPos).toEqual({x: 20, y: 44});
        expect(adjustPosToMutatedStage(unityPos, stage)).toEqual({x: 5, y: 6});

        const frame = {
            spatialReference: undefined,
            spatialTransform: undefined,
            requiredFrameViewForRegionRender: {xMin: 0, xMax: 100, yMin: 0, yMax: 100}
        };
        expect(transformedImageToCanvasPos({x: 50, y: 25}, frame as any, 200, 100, stage)).toEqual({x: 45, y: 13.75});
    });

    test("gives no position for a point that a matched image or its reference cannot show", () => {
        const view = {xMin: 0, xMax: 100, yMin: 0, yMax: 100};
        const matched = {spatialReference: {requiredFrameView: view, requiredFrameViewForRegionRender: view}, spatialTransformAST: 1, requiredFrameView: view, requiredFrameViewForRegionRender: view} as any;

        expect(canvasToRegionImagePos(50, 0, matched, 100, 100)).toEqual({x: 51, y: 100});
        expect(canvasToRegionImagePos(70, 0, matched, 100, 100)).toBeNull();
        expect(regionImageToCanvasPos({x: 50, y: 25}, matched, 200, 100, stage)).toEqual({x: 46, y: 13.75});
        expect(regionImageToCanvasPos({x: 70, y: 25}, matched, 200, 100, stage)).toBeNull();
        // The points of an image that is not matched are used as they are
        const single = {...matched, spatialReference: null};
        expect(canvasToRegionImagePos(70, 0, single, 100, 100)).toEqual({x: 70, y: 100});
    });

    test("requires both stage scales to be one before using the unit frame view", () => {
        const nonUniformStage = {
            getPosition: () => ({x: 0, y: 0}),
            scaleX: () => 1,
            scaleY: () => 2
        };
        const frame = {
            spatialReference: undefined,
            spatialTransform: undefined,
            unitFrameView: {xMin: 0, xMax: 1, yMin: 0, yMax: 1},
            requiredFrameViewForRegionRender: {xMin: 0, xMax: 100, yMin: 0, yMax: 100}
        };

        expect(transformedImageToCanvasPos({x: 50, y: 25}, frame as any, 200, 100, nonUniformStage)).toEqual({x: 100, y: 37.5});
    });

    test("uses the selected axis or its opposite for Shift-wheel zoom", () => {
        const frame = {isAxisZoomable: true, zoomAxis: "x"} as any;

        expect(getZoomAxisForWheel(frame, false)).toBe("x");
        expect(getZoomAxisForWheel(frame, true)).toBe("y");

        frame.isAxisZoomable = true;
        frame.zoomAxis = "y";
        expect(getZoomAxisForWheel(frame, false)).toBe("y");
        expect(getZoomAxisForWheel(frame, true)).toBe("x");

        frame.isAxisZoomable = false;
        expect(getZoomAxisForWheel(frame, false)).toBeUndefined();
    });

    test("uses the horizontal delta for macOS shift-wheel input", () => {
        expect(getWheelDelta({shiftKey: true, deltaX: 2, deltaY: 0})).toBe(2);
        expect(getWheelDelta({shiftKey: true, deltaX: 0, deltaY: -2})).toBe(-2);
        expect(getWheelDelta({shiftKey: false, deltaX: 2, deltaY: -2})).toBe(-2);
        expect(getWheelDelta({shiftKey: false, deltaX: 2, deltaY: 0})).toBe(0);
    });

    test("compensates annotation transforms for independent stage scales", () => {
        const horizontal = getZoomInvariantTransform(stage);
        const vertical = getZoomInvariantTransform(stage, 90);

        expect(horizontal.scaleX).toBeCloseTo(0.5);
        expect(horizontal.scaleY).toBeCloseTo(0.25);
        expect(horizontal.skewX).toBeCloseTo(0);
        expect(horizontal.skewY).toBeCloseTo(0);
        expect(vertical.scaleX).toBeCloseTo(0.25);
        expect(vertical.scaleY).toBeCloseTo(0.5);
        expect(vertical.skewX).toBeCloseTo(0);
        expect(vertical.skewY).toBeCloseTo(0);
    });

    test("builds the canvas matrix for a rotated invariant shape", () => {
        const transform = getZoomInvariantCanvasTransform(stage, 45);

        expect(transform.scaleX).toBeCloseTo(0.375);
        expect(transform.scaleY).toBeCloseTo(0.375);
        expect(transform.skew).toBeCloseTo(-0.125);
    });

    test("maps a rotated invariant offset back through independent stage scales", () => {
        const offset = getZoomInvariantCanvasOffset({x: 10, y: 0}, stage, 45);

        expect(offset.x * stage.scaleX()).toBeCloseTo(Math.sqrt(50));
        expect(offset.y * stage.scaleY()).toBeCloseTo(Math.sqrt(50));
    });

    test("uses the final path segment for directional scaling", () => {
        expect(getDirectionalStageScale([0, 0, 10, 0, 10, 10], stage)).toEqual({along: 4, across: 2});
    });

    test("measures interpolated paths in screen space", () => {
        const path = getCanvasPathAtScreenDistance({x: 1, y: 2}, [{x: 3, y: 4}], 10, stage);

        expect(getInterpolatedPathAtDistance).toHaveBeenLastCalledWith({x: 2, y: 8}, [{x: 6, y: 16}], 10);
        expect(path).toEqual([
            {x: 1, y: 2},
            {x: 3, y: 4}
        ]);
    });
});

describe("getCompassLabelDefaultOffset", () => {
    const textSize = {width: 20, height: 10};

    test("moves the label up past the tip of an arrow that points up", () => {
        // The arrow goes from (0, 0) up to (0, -50) in canvas coordinates.
        const offset = getCompassLabelDefaultOffset(textSize, [0, 0, 0, -50]);
        expect(offset.x).toBeCloseTo(10);
        expect(offset.y).toBeCloseTo(15);
    });

    test("moves the label left past the tip of an arrow that points left", () => {
        const offset = getCompassLabelDefaultOffset(textSize, [0, 0, -50, 0]);
        expect(offset.x).toBeCloseTo(20);
        expect(offset.y).toBeCloseTo(5);
    });

    test("moves the label left when the arrow has no points", () => {
        expect(getCompassLabelDefaultOffset(textSize, [])).toEqual({x: 20, y: 5});
    });
});

describe("drawWithoutRegionHandles", () => {
    // jsdom has no canvas to draw on, so this stage only counts.
    const makeStage = (container: Element, visibilities: boolean[]) => {
        const handles = visibilities.map(isVisible => {
            const handle = {isVisible, visible: (shouldShow = handle.isVisible) => (handle.isVisible = shouldShow)};
            return handle;
        });
        const drawn: boolean[][] = [];
        const stage = {container: () => container, find: (selector: string) => (selector === `.${REGION_HANDLE_NAME}` ? handles : []), draw: () => drawn.push(handles.map(({isVisible}) => isVisible))};
        return {stage, handles, drawn};
    };

    test("draws the handles again after the export, and leaves hidden ones hidden", () => {
        const container = document.createElement("div");
        const canvas = container.appendChild(document.createElement("canvas"));
        const {stage, handles, drawn} = makeStage(container, [true, false]);
        const other = makeStage(document.createElement("div"), [true]);
        const previousStages = Konva.stages;
        Konva.stages = [other.stage, stage] as never;
        try {
            const draw = rs.fn(() => expect(handles.map(({isVisible}) => isVisible)).toEqual([false, false]));
            drawWithoutRegionHandles(container, draw);
            expect(draw).toHaveBeenCalledWith(canvas);
            expect(() =>
                drawWithoutRegionHandles(container, () => {
                    throw new Error("failed");
                })
            ).toThrow("failed");
        } finally {
            Konva.stages = previousStages;
        }
        expect(drawn).toEqual([
            [false, false],
            [true, false],
            [false, false],
            [true, false]
        ]);
        expect(other.drawn).toEqual([]);
    });
});
