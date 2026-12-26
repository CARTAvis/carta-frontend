import {CARTA} from "carta-protobuf";

import {type Point2D} from "models";
import {AppStore} from "stores";
import {type CompassAnnotationStore, type FrameStore, type RegionStore, type RulerAnnotationStore} from "stores/Frame";
import {doSelectionRectAndRegionPointsIntersect, doSelectionRectAndRulerPathsIntersect, getRegionSelectionPoints, getRegionSelectionSegments, type Rect2D, transformPoint} from "utilities";

import {getCanvasPathAtScreenDistance, getZoomInvariantCanvasOffset, transformedImageToCanvasPos} from "./shared";

interface RegionSelectionGeometryContext {
    frame: FrameStore;
    layerWidth: number;
    layerHeight: number;
    stage: any;
}

function imagePointToSelectionCanvas(point: Point2D, context: RegionSelectionGeometryContext): Point2D {
    const {frame, layerWidth, layerHeight, stage} = context;
    const transformedPoint = frame.spatialReference && frame.spatialTransformAST ? transformPoint(frame.spatialTransformAST, point, false) : point;
    return transformedImageToCanvasPos(transformedPoint, frame, layerWidth, layerHeight, stage);
}

function getTextSelectionCanvasPoints(region: RegionStore, context: RegionSelectionGeometryContext): Point2D[] {
    const {frame, layerWidth, layerHeight, stage} = context;
    const halfWidth = ((region.size.x / devicePixelRatio) * frame.aspectRatio) / 2;
    const halfHeight = region.size.y / devicePixelRatio / 2;
    const rotation = frame.spatialReference && frame.spatialTransform ? (-frame.spatialTransform.rotation * 180) / Math.PI - region.rotation : -region.rotation;
    const center = frame.spatialReference && frame.spatialTransformAST ? transformPoint(frame.spatialTransformAST, region.center, false) : region.center;
    const centerCanvas = transformedImageToCanvasPos(center, frame, layerWidth, layerHeight, stage);
    return [
        {x: -halfWidth, y: -halfHeight},
        {x: halfWidth, y: -halfHeight},
        {x: halfWidth, y: halfHeight},
        {x: -halfWidth, y: halfHeight}
    ].map(offset => {
        const canvasOffset = getZoomInvariantCanvasOffset(offset, stage, rotation);
        return {x: centerCanvas.x + canvasOffset.x, y: centerCanvas.y + canvasOffset.y};
    });
}

function getCompassSelectionCanvasPoints(region: CompassAnnotationStore, context: RegionSelectionGeometryContext): Point2D[] {
    const {frame, layerWidth, layerHeight, stage} = context;
    const controlPoint = frame.spatialReference && frame.spatialTransformAST ? transformPoint(frame.spatialTransformAST, region.controlPoints[0], false) : region.controlPoints[0];
    const originPoint = transformedImageToCanvasPos(controlPoint, frame, layerWidth, layerHeight, stage);

    if (!frame.isValidWcs) {
        const northOffset = getZoomInvariantCanvasOffset({x: 0, y: -region.length}, stage);
        const eastOffset = getZoomInvariantCanvasOffset({x: -region.length, y: 0}, stage);
        return [originPoint, {x: originPoint.x + northOffset.x, y: originPoint.y + northOffset.y}, {x: originPoint.x + eastOffset.x, y: originPoint.y + eastOffset.y}];
    }

    const getCompassEndpoint = (approxPoints: number[]): Point2D => {
        const canvasPoints: Point2D[] = [];

        for (let i = 0; i < approxPoints.length; i += 2) {
            canvasPoints.push(transformedImageToCanvasPos({x: approxPoints[i], y: approxPoints[i + 1]}, frame, layerWidth, layerHeight, stage));
        }

        const path = getCanvasPathAtScreenDistance(originPoint, canvasPoints, region.length, stage);
        return path[path.length - 1];
    };

    const approxPoints = region.getCompassApproximation(frame.wcsInfoForTransformation, !!frame.spatialReference, frame.spatialTransformAST || undefined);
    // The arrows are not drawn when the origin is outside the sky. Each end is then the origin.
    return [originPoint, getCompassEndpoint(approxPoints.northApproximatePoints), getCompassEndpoint(approxPoints.eastApproximatePoints)];
}

function getRulerSelectionCanvasPaths(region: RulerAnnotationStore, context: RegionSelectionGeometryContext): Point2D[][] {
    const {frame, layerWidth, layerHeight, stage} = context;
    const wcsInfoSelected = frame.isOffsetCoord ? frame.wcsInfoOffset : frame.wcsInfoForTransformation;
    const wcsInfo = (frame.isValidWcs && AppStore.Instance.overlaySettings.isWcsCoordinates ? wcsInfoSelected : frame.wcsInfo) ?? frame.wcsInfo;
    const approxPoints = region.getCurveApproximation(wcsInfo, frame.spatialTransformAST || undefined);
    const toCanvasPath = (points: number[]): Point2D[] => {
        const canvasPoints: Point2D[] = [];
        for (let i = 0; i < points.length; i += 2) {
            canvasPoints.push(transformedImageToCanvasPos({x: points[i], y: points[i + 1]}, frame, layerWidth, layerHeight, stage));
        }
        return canvasPoints;
    };

    const paths = [toCanvasPath(approxPoints.hypotenuseApproximatePoints)];
    if (region.isAuxiliaryLineVisible) {
        paths.push(toCanvasPath(approxPoints.xApproximatePoints), toCanvasPath(approxPoints.yApproximatePoints));
    }
    return paths;
}

function getSelectionCanvasPoints(region: RegionStore, context: RegionSelectionGeometryContext): Point2D[] {
    if (region.regionType === CARTA.RegionType.ANNCOMPASS) {
        return getCompassSelectionCanvasPoints(region as CompassAnnotationStore, context);
    }

    if (region.regionType === CARTA.RegionType.ANNTEXT) {
        return getTextSelectionCanvasPoints(region, context);
    }

    return getRegionSelectionPoints(region).map(point => imagePointToSelectionCanvas(point, context));
}

export function isRegionInSelectionRect(region: RegionStore, selectionRect: Rect2D, context: RegionSelectionGeometryContext): boolean {
    if (region.regionType === CARTA.RegionType.ANNRULER) {
        const ruler = region as RulerAnnotationStore;
        const paths = getRulerSelectionCanvasPaths(ruler, context);
        return doSelectionRectAndRulerPathsIntersect(selectionRect, paths, ruler.isAuxiliaryLineVisible);
    }

    const points = getSelectionCanvasPoints(region, context);
    const segments = getRegionSelectionSegments(region, points);
    return doSelectionRectAndRegionPointsIntersect(selectionRect, points, segments);
}
