import Konva from "konva";

import {type FrameView, type Point2D, type Transform2D} from "models";
import {type FrameStore, type ZoomAxis} from "stores/Frame";
import {getInterpolatedPathAtDistance, isAstBadPoint, rotate2D, scale2D, transformPoint} from "utilities";
import {imageToCanvasPos} from "utilities/region/geometry";

export {imageToCanvasPos} from "utilities/region/geometry";

export function getEffectiveZoomLevel(frame: FrameStore): Point2D {
    return (frame.spatialReference ?? frame).effectiveZoomLevel;
}

function getStageScale(stage: any): Point2D {
    return {x: stage?.scaleX() ?? 1, y: stage?.scaleY() ?? 1};
}

export function getZoomInvariantCanvasTransform(stage: any, rotation: number = 0) {
    const stageScale = getStageScale(stage);
    const inverseScaleX = 1 / stageScale.x;
    const inverseScaleY = 1 / stageScale.y;
    const angle = (rotation * Math.PI) / 180.0;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const scaleX = inverseScaleX * cos * cos + inverseScaleY * sin * sin;
    const scaleY = inverseScaleX * sin * sin + inverseScaleY * cos * cos;
    const skew = (inverseScaleY - inverseScaleX) * sin * cos;

    return {scaleX, scaleY, skew};
}

export function getZoomInvariantTransform(stage: any, rotation: number = 0) {
    const {scaleX, scaleY, skew} = getZoomInvariantCanvasTransform(stage, rotation);

    return {scaleX, scaleY, skewX: skew / scaleY || 0, skewY: skew / scaleX || 0};
}

export function getZoomInvariantCanvasOffset(offset: Point2D, stage: any, rotation: number = 0): Point2D {
    const stageScale = getStageScale(stage);
    const rotatedOffset = rotate2D(offset, (rotation * Math.PI) / 180.0);
    return {x: rotatedOffset.x / stageScale.x, y: rotatedOffset.y / stageScale.y};
}

export function getDirectionalStageScale(points: number[], stage: any): {along: number; across: number} {
    const stageScale = getStageScale(stage);
    if (points.length < 4) {
        return {along: Math.abs(stageScale.x), across: Math.abs(stageScale.y)};
    }

    const delta = {x: points[points.length - 2] - points[points.length - 4], y: points[points.length - 1] - points[points.length - 3]};
    const length = Math.hypot(delta.x, delta.y);
    if (!length) {
        return {along: Math.abs(stageScale.x), across: Math.abs(stageScale.y)};
    }

    const direction = {x: delta.x / length, y: delta.y / length};
    return {
        along: Math.hypot(stageScale.x * direction.x, stageScale.y * direction.y),
        across: Math.hypot(stageScale.x * direction.y, stageScale.y * direction.x)
    };
}

/**
 * Returns the default offset of a compass label, as a Konva text offset. A positive x moves the label left, and a positive y moves it up.
 * The label is centered on the tip of its arrow, and then moved outward along the arrow by the smaller of its width and height.
 * @param textSize - The width and height of the label text.
 * @param arrowPoints - The canvas points of the arrow, as x and y pairs. The last two points give the direction at the tip.
 */
export function getCompassLabelDefaultOffset(textSize: {width: number; height: number}, arrowPoints: number[]): Point2D {
    const n = arrowPoints.length;
    const angle = n >= 4 ? Math.atan2(arrowPoints[n - 3] - arrowPoints[n - 1], arrowPoints[n - 4] - arrowPoints[n - 2]) : 0;
    const translation = Math.min(textSize.width, textSize.height);
    return {x: textSize.width / 2 + Math.cos(angle) * translation, y: textSize.height / 2 + Math.sin(angle) * translation};
}

export function getScreenDistance(start: Point2D, end: Point2D, stage: any): number {
    const stageScale = getStageScale(stage);
    return Math.hypot((end.x - start.x) * stageScale.x, (end.y - start.y) * stageScale.y);
}

export function getCanvasPathAtScreenDistance(start: Point2D, points: Point2D[], distance: number, stage: any): Point2D[] {
    const stageScale = getStageScale(stage);
    const toScreen = (point: Point2D): Point2D => ({x: point.x * stageScale.x, y: point.y * stageScale.y});
    return getInterpolatedPathAtDistance(toScreen(start), points.map(toScreen), distance).map(point => ({x: point.x / stageScale.x, y: point.y / stageScale.y}));
}

export function getZoomAxisForWheel(frame: FrameStore, isShiftKeyPressed: boolean): ZoomAxis | undefined {
    if (!frame.isAxisZoomable) {
        return undefined;
    }
    return isShiftKeyPressed ? (frame.zoomAxis === "x" ? "y" : "x") : frame.zoomAxis;
}

export function getWheelDelta(event: Pick<WheelEvent, "deltaX" | "deltaY" | "shiftKey">): number {
    return event.shiftKey && event.deltaY === 0 ? event.deltaX : event.deltaY;
}

export function canvasToImagePos(canvasX: number, canvasY: number, frameView: FrameView, layerWidth: number, layerHeight: number, spatialTransform: Transform2D | undefined = undefined): Point2D {
    let offset = {x: 0.0, y: 0.0};
    if (spatialTransform) {
        offset = scale2D(rotate2D(offset, spatialTransform.rotation), spatialTransform.scale);
    }
    return {
        x: (canvasX / layerWidth) * (frameView.xMax - frameView.xMin) + frameView.xMin - offset.x,
        // y coordinate is flipped in image space
        y: (canvasY / layerHeight) * (frameView.yMin - frameView.yMax) + frameView.yMax - offset.y
    };
}

export function canvasToTransformedImagePos(canvasX: number, canvasY: number, frame: FrameStore, layerWidth: number, layerHeight: number) {
    const frameView = frame.spatialReference ? frame.spatialReference.requiredFrameView : frame.requiredFrameView;
    let imagePos = canvasToImagePos(canvasX, canvasY, frameView, layerWidth, layerHeight, frame.spatialTransform ?? undefined);

    if (frame.spatialReference && frame.spatialTransform) {
        imagePos = frame.spatialTransform.transformCoordinate(imagePos, false);
    }
    return imagePos;
}

/**
 * Converts a canvas position to the pixels of the image that holds the regions, which is the spatial reference of a matched
 * image. Returns null for a position that the reference cannot show, such as one on the far side of the sky.
 */
export function canvasToRegionImagePos(canvasX: number, canvasY: number, frame: FrameStore, layerWidth: number, layerHeight: number): Point2D | null {
    const imagePos = canvasToTransformedImagePos(canvasX, canvasY, frame, layerWidth, layerHeight);
    if (!frame.spatialReference || !frame.spatialTransformAST) {
        return imagePos;
    }
    const regionImagePos = transformPoint(frame.spatialTransformAST, imagePos, true);
    return isAstBadPoint(regionImagePos) ? null : regionImagePos;
}

/** Converts a pixel of the image that holds the regions to a canvas position. Returns null for a pixel that a matched image cannot show. */
export function regionImageToCanvasPos(regionImagePos: Point2D, frame: FrameStore, layerWidth: number, layerHeight: number, stage: any): Point2D | null {
    const imagePos = frame.spatialReference && frame.spatialTransformAST ? transformPoint(frame.spatialTransformAST, regionImagePos, false) : regionImagePos;
    return isAstBadPoint(imagePos) ? null : transformedImageToCanvasPos(imagePos, frame, layerWidth, layerHeight, stage);
}

export function transformedImageToCanvasPos(imagePos: Point2D, frame: FrameStore, layerWidth: number, layerHeight: number, stage: any): Point2D {
    const origin = stage?.getPosition();
    const zoom = {x: stage?.scaleX(), y: stage?.scaleY()};
    if (origin && isFinite(zoom.x) && isFinite(zoom.y)) {
        let canvasPos;
        if (frame.spatialReference && frame.spatialTransform) {
            const transformtedImagePos = frame.spatialTransform.transformCoordinate(imagePos, true);
            const frameView = origin.x === 0 && origin.y === 0 && zoom.x === 1 && zoom.y === 1 ? frame.spatialReference.unitFrameView : frame.spatialReference.requiredFrameViewForRegionRender;
            canvasPos = imageToCanvasPos(transformtedImagePos.x, transformtedImagePos.y, frameView, layerWidth, layerHeight);
        } else {
            const frameView = origin.x === 0 && origin.y === 0 && zoom.x === 1 && zoom.y === 1 ? frame.unitFrameView : frame.requiredFrameViewForRegionRender;
            canvasPos = imageToCanvasPos(imagePos.x, imagePos.y, frameView, layerWidth, layerHeight);
        }
        if (canvasPos) {
            return {x: (canvasPos.x - origin.x) / zoom.x, y: (canvasPos.y - origin.y) / zoom.y};
        }
    }
    return {x: 0, y: 0};
}

export function projectedRegionPointsToCanvasOffsets(points: Point2D[], center: Point2D, frame: FrameStore, layerWidth: number, layerHeight: number, stage: any): number[] {
    const offsets = new Array<number>(points.length * 2);
    for (let i = 0; i < points.length; i++) {
        const canvasPoint = transformedImageToCanvasPos(points[i], frame, layerWidth, layerHeight, stage);
        offsets[i * 2] = canvasPoint.x - center.x;
        offsets[i * 2 + 1] = canvasPoint.y - center.y;
    }
    return offsets;
}

// Adjust the position in the stage of {origin: o', scale: z'} to the stage of {origin: (0, 0), scale: 1}.
// If (x, y) in stage {origin: (0, 0), scale: 1} and (x', y') in stage {origin: o', scale: z'} are the same point,
// the coordinate transformation between (x, y) and (x', y') would be x * 1 + 0 = x' * z' + o'
export function adjustPosToUnityStage(pos: Point2D, stage: any): Point2D {
    const origin = stage?.getPosition();
    const zoom = {x: stage?.scaleX(), y: stage?.scaleY()};
    if (pos && origin && isFinite(zoom.x) && isFinite(zoom.y)) {
        return {x: pos.x * zoom.x + origin.x, y: pos.y * zoom.y + origin.y};
    }
    return {x: 0, y: 0};
}

export function adjustPosToMutatedStage(pos: Point2D, stage: any): Point2D {
    const origin = stage?.getPosition();
    const zoom = {x: stage?.scaleX(), y: stage?.scaleY()};
    if (pos && origin && isFinite(zoom.x) && isFinite(zoom.y)) {
        return {x: (pos.x - origin.x) / zoom.x, y: (pos.y - origin.y) / zoom.y};
    }
    return {x: 0, y: 0};
}

/** The name of the shapes that only edit a region: its control points, and the frame of a selected point */
export const REGION_HANDLE_NAME = "region-handle";

/**
 * Draws the regions of an image without their handles, calls `draw` with the canvas, and draws the handles again. All of it is done before the
 * browser shows the canvas, so the user sees no change.
 *
 * @param container - the element of the Konva stage
 */
export function drawWithoutRegionHandles(container: Element, draw: (canvas: HTMLCanvasElement) => void) {
    const stage = Konva.stages.find(candidate => candidate.container() === container);
    const handles = stage?.find(`.${REGION_HANDLE_NAME}`).filter(handle => handle.visible()) ?? [];
    const redraw = () => handles.length && stage?.draw();
    handles.forEach(handle => handle.visible(false));
    redraw();
    try {
        const canvas = container.querySelector("canvas");
        if (canvas) {
            draw(canvas);
        }
    } finally {
        handles.forEach(handle => handle.visible(true));
        redraw();
    }
}
