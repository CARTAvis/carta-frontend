import type * as AST from "ast_wrapper";
import {CARTA} from "carta-protobuf";

import {PasteOffsetUnit, RegionId, RegionOpacity} from "enums";
import {type Point2D, Transform2D, type WCSPoint2D} from "models";
import {type RegionStore} from "stores/Frame";
import {formattedArcsec, getFormattedWCSPoint, isAstBadPoint, scale2D, toFixed, transformPoint} from "utilities";

import {
    add2D,
    doesLineSegmentIntersectRect,
    doRectsIntersect,
    getPathSegments,
    getRectCorners,
    getRotatedBoxPoints,
    isPointInPolygon,
    isPointInRect,
    length2D,
    type LineSegment2D,
    midpoint2D,
    minMax2D,
    multiply2D,
    type Rect2D,
    subtract2D
} from "../math2d/math2d";
import {RefusedArgumentError} from "../scripting/errors";

const CENTER_POINT_INDEX = 0;
const SIZE_POINT_INDEX = 1;

export function isAnnulusRegionType(regionType: CARTA.RegionType): boolean {
    return regionType === CARTA.RegionType.ANNULUS || regionType === CARTA.RegionType.ANNANNULUS;
}

export const ANNULUS_SHAPE_TOLERANCE = 1e-5;

/** Whether the size of a region is that of an ellipse, whose first value is the vertical semi-axis at a rotation of 0. */
export function isEllipseShapeType(regionType: CARTA.RegionType): boolean {
    return regionType === CARTA.RegionType.ELLIPSE || regionType === CARTA.RegionType.ANNELLIPSE || isAnnulusRegionType(regionType);
}

/** Checks that an annulus's inner and outer ellipses have matching axis ratios. */
export function hasValidAnnulusShape(outerSize: Point2D, innerSize: Point2D): boolean {
    if (outerSize.x <= 0 || outerSize.y <= 0 || innerSize.x <= 0 || innerSize.y <= 0) {
        return false;
    }
    const outerRatio = outerSize.x / outerSize.y;
    const innerRatio = innerSize.x / innerSize.y;
    return Math.abs(outerRatio - innerRatio) <= ANNULUS_SHAPE_TOLERANCE * Math.max(outerRatio, innerRatio);
}

/** Whether these are the points of an annulus: its center, its outer axes, and its inner axes, which are smaller and have the same ratio. */
export function isAnnulusShape(points: Point2D[]): boolean {
    const [, outerSize, innerSize] = points;
    return points.length === 3 && innerSize.x < outerSize.x && innerSize.y < outerSize.y && hasValidAnnulusShape(outerSize, innerSize);
}

/**
 * Refuses points that are not those of an annulus, and says why, so that a script learns why no region appeared.
 *
 * @param parameters - the arguments of the script that have the outer and the inner axes
 * @throws A `RefusedArgumentError` that names the argument.
 */
export function refuseAnnulusAxes(points: Point2D[], [outerParameter, innerParameter]: [string, string]) {
    const refuse = (message: string, parameter: string) => {
        throw new RefusedArgumentError("invalid_settings", message, parameter);
    };
    const [, outerSize, innerSize] = points;
    const isPositive = (size: Point2D | undefined) => [size?.x, size?.y].every(axis => typeof axis === "number" && isFinite(axis) && axis > 0);
    if (points.length !== 3) {
        refuse("An annulus needs a center, an outer size and an inner size", outerParameter);
    }
    if (!isPositive(outerSize) || !isPositive(innerSize)) {
        refuse("Annulus axes must be positive numbers", isPositive(outerSize) ? innerParameter : outerParameter);
    }
    if (innerSize.x >= outerSize.x || innerSize.y >= outerSize.y) {
        refuse("Annulus inner axes must be smaller than its outer axes", innerParameter);
    }
    if (!hasValidAnnulusShape(outerSize, innerSize)) {
        refuse("Annulus inner axes must have the same ratio as its outer axes", innerParameter);
    }
}

export function getAnnulusWcsAxisScale(pixelScale: Point2D | null, rotation: number): Point2D {
    if (!pixelScale) {
        return {x: NaN, y: NaN};
    }
    const angle = (rotation * Math.PI) / 180;
    const sine = Math.sin(angle);
    const cosine = Math.cos(angle);
    return {x: Math.hypot(pixelScale.x * sine, pixelScale.y * cosine), y: Math.hypot(pixelScale.x * cosine, pixelScale.y * sine)};
}

export const PASTE_OFFSET = 20;

/**
 * Returns the next opacity state in the region visibility cycle.
 *
 * @param current - Current region opacity state.
 * @returns The next opacity state: visible, semi-transparent, or invisible.
 */
export function getNextRegionOpacity(current: RegionOpacity): RegionOpacity {
    switch (current) {
        case RegionOpacity.Visible:
            return RegionOpacity.SemiTransparent;
        case RegionOpacity.SemiTransparent:
            return RegionOpacity.Invisible;
        default:
            return RegionOpacity.Visible;
    }
}

/** Properties needed to transform a region into a different coordinate frame. */
export interface RegionTransformSource {
    regionType: CARTA.RegionType;
    center: Point2D;
    size: Point2D;
    innerSize?: Point2D;
    controlPoints: Point2D[];
    rotation: number;
}

/** Transform both annulus axes so rotations, reflections, and unequal scales retain the ellipse geometry. */
export function getTransformedAnnulusProperties(region: RegionTransformSource, spatialTransformAST: AST.Mapping, isForward = false): {controlPoints: Point2D[]; rotation: number} | null {
    const innerSize = region.innerSize ?? region.controlPoints[2];
    const innerRatio = innerSize ? innerSize.x / region.size.x : NaN;
    if (!(region.size.x > 0 && region.size.y > 0) || !(innerRatio > 0 && innerRatio < 1)) {
        return null;
    }

    const angle = (region.rotation * Math.PI) / 180;
    const firstDirection = {x: -Math.sin(angle), y: Math.cos(angle)};
    const secondDirection = {x: Math.cos(angle), y: Math.sin(angle)};
    const center = transformPoint(spatialTransformAST, region.center, isForward);
    const firstEnd = transformPoint(spatialTransformAST, add2D(region.center, firstDirection), isForward);
    const secondEnd = transformPoint(spatialTransformAST, add2D(region.center, secondDirection), isForward);
    if ([center, firstEnd, secondEnd].some(isAstBadPoint)) {
        return null;
    }

    const firstAxis = scale2D(subtract2D(firstEnd, center), region.size.x);
    const secondAxis = scale2D(subtract2D(secondEnd, center), region.size.y);
    const xx = firstAxis.x ** 2 + secondAxis.x ** 2;
    const yy = firstAxis.y ** 2 + secondAxis.y ** 2;
    const xy = firstAxis.x * firstAxis.y + secondAxis.x * secondAxis.y;
    const difference = Math.hypot(xx - yy, 2 * xy);
    const major = Math.sqrt((xx + yy + difference) / 2);
    // The product of the principal radii is the absolute determinant of the transformed axes.
    // Computing the smaller radius from that product avoids subtracting nearly equal eigenvalue terms.
    const minor = Math.abs(firstAxis.x * secondAxis.y - firstAxis.y * secondAxis.x) / major;
    if (!(minor > 0) || !Number.isFinite(minor) || !Number.isFinite(major)) {
        return null;
    }
    const isFirstMajor = region.size.x > region.size.y;
    const size = isFirstMajor ? {x: major, y: minor} : {x: minor, y: major};
    let rotation = ((Math.atan2(2 * xy, xx - yy) * 90) / Math.PI - (isFirstMajor ? 90 : 0) + 360) % 360;
    // A circle, or a ring whose axes differ by about 0.1% or less, has no principal axis to speak of: the small
    // anisotropy between two matched images, or rounding, would choose it. Keep the direction of the mapped first axis.
    if (difference <= 1e-3 * (xx + yy)) {
        rotation = ((Math.atan2(-firstAxis.x, firstAxis.y) * 180) / Math.PI + 360) % 360;
    } else {
        // Principal axes have two equivalent directions; retain the transformed first axis's direction.
        const radians = (rotation * Math.PI) / 180;
        if (-Math.sin(radians) * firstAxis.x + Math.cos(radians) * firstAxis.y < 0) {
            rotation = (rotation + 180) % 360;
        }
    }
    return {controlPoints: [center, size, scale2D(size, innerRatio)], rotation};
}

/** Serialisable geometry and style data for one copied region. */
export interface RegionClipboardItem {
    regionType: CARTA.RegionType;
    controlPoints: Point2D[];
    rotation: number;
    name: string;
    color: string;
    lineWidth: number;
    dashLength: number;
    annotationStyles?: any;
}

/** Serialisable region data stored on the clipboard for copy-paste operations. */
export interface RegionClipboardData {
    sourceFileId: number;
    regions: RegionClipboardItem[];
    focusedRegionIndex: number;
}

/**
 * Returns a human-readable pixel-coordinate description of a region, formatted
 * for display in the region list or status bar.
 *
 * @param regionType - The type of the region.
 * @param controlPoints - Control points in image pixel coordinates.
 * @param rotation - Rotation angle in degrees.
 * @returns A formatted string describing the region in pixel coordinates.
 */
export function getRegionPixelProperties(regionType: CARTA.RegionType, controlPoints: Point2D[], rotation: number): string {
    const point = controlPoints[CENTER_POINT_INDEX];
    const center = !isAstBadPoint(point) ? `${toFixed(point.x, 6)}pix, ${toFixed(point.y, 6)}pix` : "Invalid";
    const rotationText = isFinite(rotation) ? `${toFixed(rotation, 6)}deg` : "Invalid";

    switch (regionType) {
        case CARTA.RegionType.POINT:
            return `Point (pixel) [${center}]`;
        case CARTA.RegionType.LINE:
            let lineProperties = "Line (pixel) [";
            controlPoints.forEach((point, index) => {
                lineProperties += getPointPixelString(point);
                lineProperties += index !== controlPoints.length - 1 ? ", " : "]";
            });
            return lineProperties;
        case CARTA.RegionType.RECTANGLE: {
            const size = getSizePixelString(controlPoints[SIZE_POINT_INDEX]);
            return `rotbox[[${center}], [${size}], ${rotationText}]`;
        }
        case CARTA.RegionType.ELLIPSE: {
            const size = getSizePixelString(controlPoints[SIZE_POINT_INDEX]);
            return `ellipse[[${center}], [${size}], ${rotationText}]`;
        }
        case CARTA.RegionType.ANNULUS:
        case CARTA.RegionType.ANNANNULUS: {
            const outerSize = getSizePixelString(controlPoints[SIZE_POINT_INDEX]);
            const innerSize = controlPoints.length >= 3 ? getSizePixelString(controlPoints[2]) : outerSize;
            return `annulus[[${center}], [${innerSize}], [${outerSize}], ${toFixed(rotation, 6)}deg]`;
        }
        case CARTA.RegionType.POLYGON:
            let polygonProperties = "poly[";
            controlPoints.forEach((point, index) => {
                polygonProperties += getPointPixelString(point);
                polygonProperties += index !== controlPoints.length - 1 ? ", " : "]";
            });
            return polygonProperties;
        case CARTA.RegionType.POLYLINE:
            let polylineProperties = "Polyline (pixel) [";
            controlPoints.forEach((point, index) => {
                polylineProperties += getPointPixelString(point);
                polylineProperties += index !== controlPoints.length - 1 ? ", " : "]";
            });
            return polylineProperties;
        default:
            return "Not Implemented";
    }
}

export interface RegionWcsContext {
    wcsInfo: AST.FrameSet | null;
    system: string;
    isDegreesX: boolean;
    isDegreesY: boolean;
    pixelUnitSizeArcsec: Point2D | null;
    precision: number;
    centerOverride?: Partial<WCSPoint2D>;
}

export function getRegionWcsProperties(regionType: CARTA.RegionType, controlPoints: Point2D[], rotation: number, context: RegionWcsContext): string | undefined {
    const centerPoint = controlPoints[CENTER_POINT_INDEX];
    if (isAstBadPoint(centerPoint)) {
        return undefined;
    }
    const wcsCenter = getFormattedWCSPoint(context.wcsInfo, centerPoint);
    if (!wcsCenter) {
        return undefined;
    }

    const withUnit = (value: string | undefined, isDegrees: boolean) => (value === undefined || value === "Invalid" || !isDegrees ? `${value}` : `${value}deg`);
    const formatPoint = (point: Partial<WCSPoint2D>) => `${withUnit(point.x, context.isDegreesX)}, ${withUnit(point.y, context.isDegreesY)}`;
    const formatControlPoint = (point: Point2D) => {
        const wcsPoint = !isAstBadPoint(point) ? getFormattedWCSPoint(context.wcsInfo, point) : null;
        return wcsPoint ? `[${formatPoint(wcsPoint)}]` : "[Invalid]";
    };
    const formatSize = (size: Point2D | undefined, scale = context.pixelUnitSizeArcsec) => {
        const arcsec = size && scale ? multiply2D(size, scale) : {x: NaN, y: NaN};
        return `${formattedArcsec(arcsec.x, context.precision) ?? ""}, ${formattedArcsec(arcsec.y, context.precision) ?? ""}`;
    };
    const center = formatPoint(context.centerOverride ?? wcsCenter);
    const system = context.system;

    switch (regionType) {
        case CARTA.RegionType.POINT:
            return `Point (wcs:${system}) [${center}]`;
        case CARTA.RegionType.LINE: {
            const start = getFormattedWCSPoint(context.wcsInfo, controlPoints[0]) ?? {x: "Invalid", y: "Invalid"};
            const end = getFormattedWCSPoint(context.wcsInfo, controlPoints[1]) ?? {x: "Invalid", y: "Invalid"};
            return `Line (wcs:${system}) [[${formatPoint(start)}], [${formatPoint(end)}]]`;
        }
        case CARTA.RegionType.RECTANGLE:
            return `rotbox(wcs:${system})[[${center}], [${formatSize(controlPoints[SIZE_POINT_INDEX])}], ${toFixed(rotation, 6)}deg]`;
        case CARTA.RegionType.ELLIPSE:
            return `ellipse(wcs:${system})[[${center}], [${formatSize(controlPoints[SIZE_POINT_INDEX], getAnnulusWcsAxisScale(context.pixelUnitSizeArcsec, rotation))}], ${toFixed(rotation, 6)}deg]`;
        case CARTA.RegionType.ANNULUS:
        case CARTA.RegionType.ANNANNULUS: {
            const axisScale = getAnnulusWcsAxisScale(context.pixelUnitSizeArcsec, rotation);
            return `annulus(wcs:${system})[[${center}], [${formatSize(controlPoints[2], axisScale)}], [${formatSize(controlPoints[SIZE_POINT_INDEX], axisScale)}], ${toFixed(rotation, 6)}deg]`;
        }
        case CARTA.RegionType.POLYGON:
            return `poly(wcs:${system})[${controlPoints.map(formatControlPoint).join(", ")}]`;
        case CARTA.RegionType.POLYLINE:
            return `Polyline (wcs:${system})[${controlPoints.map(formatControlPoint).join(", ")}]`;
        default:
            return "Not Implemented";
    }
}

/**
 * Transforms a region's control points and rotation from one coordinate frame to
 * another using the supplied AST spatial mapping.
 *
 * For box-like regions (rectangle, ellipse, compass, and their annotation
 * equivalents) the center is reprojected and the size is rescaled by the local
 * Jacobian; for all other region types every control point is reprojected
 * individually.
 *
 * @param region - Source region geometry expressed in the origin frame.
 * @param spatialTransformAST - AST mapping from the origin frame to the target frame.
 * @returns Transformed control points and rotation angle in the target frame.
 */
export function getTransformedRegionProperties(region: RegionTransformSource, spatialTransformAST: AST.Mapping): {controlPoints: Point2D[]; rotation: number} {
    switch (region.regionType) {
        case CARTA.RegionType.RECTANGLE:
        case CARTA.RegionType.ELLIPSE:
        case CARTA.RegionType.ANNRECTANGLE:
        case CARTA.RegionType.ANNELLIPSE:
        case CARTA.RegionType.ANNCOMPASS:
        case CARTA.RegionType.ANNTEXT: {
            const center = transformPoint(spatialTransformAST, region.center, false);
            if (isAstBadPoint(center)) {
                return {controlPoints: [center, region.size], rotation: region.rotation};
            }

            const transform = new Transform2D(spatialTransformAST, center);
            if (!transform.isValid) {
                return {controlPoints: [center, {x: NaN, y: NaN}], rotation: NaN};
            }
            return {
                controlPoints: [center, scale2D(region.size, 1.0 / transform.scale)],
                rotation: region.rotation - (transform.rotation * 180) / Math.PI
            };
        }
        case CARTA.RegionType.ANNULUS:
        case CARTA.RegionType.ANNANNULUS: {
            return getTransformedAnnulusProperties(region, spatialTransformAST) ?? {controlPoints: [{x: NaN, y: NaN}, region.size, region.innerSize || region.size], rotation: region.rotation};
        }
        default:
            return {
                controlPoints: region.controlPoints.map(point => transformPoint(spatialTransformAST, point, false)),
                rotation: region.rotation
            };
    }
}

function getPointPixelString(point: Point2D): string {
    return !isAstBadPoint(point) ? `[${toFixed(point.x, 6)}pix, ${toFixed(point.y, 6)}pix]` : "[Invalid]";
}

function getSizePixelString(point: Point2D): string {
    return !isAstBadPoint(point) ? `${toFixed(point.x, 6)}pix, ${toFixed(point.y, 6)}pix` : "Invalid";
}

/**
 * Computes the translation delta used to offset a pasted region away from its
 * source position.
 *
 * For line-like regions (LINE, ANNLINE, ANNVECTOR, ANNRULER) the shift is
 * perpendicular to the line direction: the direction vector is rotated 90
 * degrees clockwise and scaled so its dominant component equals `pasteOffset`.
 * For all other region types the shift is the fixed diagonal
 * `{x: pasteOffset, y: -pasteOffset}`.
 *
 * @param points - Control points of the region in image pixel coordinates.
 * @param regionType - The type of the region.
 * @param pasteOffset - Desired offset magnitude in image pixels. Defaults to {@link PASTE_OFFSET}.
 * @returns Translation delta `{x, y}` to apply to the region's control points.
 */
export function getPasteShiftDelta(points: Point2D[], regionType: CARTA.RegionType, pasteOffset: number = PASTE_OFFSET): Point2D {
    switch (regionType) {
        case CARTA.RegionType.LINE:
        case CARTA.RegionType.ANNLINE:
        case CARTA.RegionType.ANNVECTOR:
        case CARTA.RegionType.ANNRULER: {
            if (points.length < 2) {
                return {x: pasteOffset, y: -pasteOffset};
            }

            const delta = subtract2D(points[1], points[0]);
            const maxComponent = Math.max(Math.abs(delta.x), Math.abs(delta.y));
            if (maxComponent === 0) {
                return {x: pasteOffset, y: -pasteOffset};
            }

            const scale = pasteOffset / maxComponent;
            return {x: delta.y * scale, y: -delta.x * scale};
        }
        default:
            return {x: pasteOffset, y: -pasteOffset};
    }
}

/**
 * Converts the abstract {@link PASTE_OFFSET} constant into an image-pixel offset
 * appropriate for the current zoom level and user preference.
 *
 * - **ScreenPixel**: returns `PASTE_OFFSET / zoomLevel` so the on-screen distance
 *   is always the same regardless of zoom.
 * - **ImagePixel**: returns `PASTE_OFFSET` so the image-space offset stays fixed.
 * - **Auto** with `zoomLevel < 1`: same as ScreenPixel (zoomed out, keep visible gap).
 * - **Auto** with `zoomLevel >= 1`: divides by `ceil(zoomLevel / 5)` so the
 *   offset shrinks in steps as the user zooms in; minimum returned value is 1.
 *
 * @param pasteOffsetUnit - The unit mode chosen in user preferences.
 * @param zoomLevel - The current image zoom level.
 * @returns The paste offset in image pixels.
 */
export function getPasteRegionOffset(pasteOffsetUnit: PasteOffsetUnit, zoomLevel: number): number {
    if (pasteOffsetUnit === PasteOffsetUnit.ScreenPixel || (pasteOffsetUnit === PasteOffsetUnit.Auto && zoomLevel < 1)) {
        return PASTE_OFFSET / zoomLevel;
    }

    if (pasteOffsetUnit === PasteOffsetUnit.ImagePixel) {
        return PASTE_OFFSET;
    }

    return Math.max(PASTE_OFFSET / Math.ceil(zoomLevel / 5), 1);
}

/**
 * Shifts a region's control points until its center no longer overlaps any
 * existing region, using repeated applications of {@link getPasteShiftDelta}.
 *
 * An initial shift is applied when `shouldApplyInitialOffset` is `true`, i.e.
 * the region is being pasted onto the same file it was copied from. After that,
 * the loop continues shifting until the center is collision-free or the number
 * of attempts exceeds the count of existing regions.
 *
 * Collision is defined as a Chebyshev distance smaller than `pasteOffset / 2`
 * from any valid, non-cursor region center.
 *
 * @param points - Original control points of the region to be pasted.
 * @param regionType - The type of the region.
 * @param regions - All regions currently present on the target frame.
 * @param shouldApplyInitialOffset - Whether to apply one shift before collision checking.
 * @param pasteOffset - Collision radius and shift magnitude in image pixels. Defaults to {@link PASTE_OFFSET}.
 * @returns A new set of control points that does not collide with any existing region, or the best position found within the attempt limit.
 */
export function offsetPointsToAvoidCollision(points: Point2D[], regionType: CARTA.RegionType, regions: RegionStore[], shouldApplyInitialOffset: boolean, pasteOffset: number = PASTE_OFFSET): Point2D[] {
    let shiftedPoints = points.map(point => ({...point}));
    let attempts = 0;
    const shiftDelta = getPasteShiftDelta(points, regionType, pasteOffset);

    if (shouldApplyInitialOffset) {
        shiftedPoints = translateRegionPoints(shiftedPoints, regionType, shiftDelta);
    }

    while (attempts <= regions.length && hasRegionCenterCollision(getRegionCenterFromPoints(shiftedPoints, regionType), regions, pasteOffset)) {
        shiftedPoints = translateRegionPoints(shiftedPoints, regionType, shiftDelta);
        attempts++;
    }

    return shiftedPoints;
}

/**
 * Builds representative points used for region selection hit testing.
 *
 * Point regions contribute their center, line-like and polygonal regions
 * contribute their control points, and simple shapes contribute sampled points
 * around their rotated bounding box.
 *
 * @param region - Region to sample.
 * @returns Points in image pixel coordinates used by selection geometry tests.
 */
export function getRegionSelectionPoints(region: RegionStore): Point2D[] {
    if (region.regionType === CARTA.RegionType.POINT || region.regionType === CARTA.RegionType.ANNPOINT) {
        return [region.center];
    }

    if (region.isPolygonalRegion || region.isLineLikeRegion) {
        return region.controlPoints;
    }

    const rotation = (region.rotation * Math.PI) / 180.0;
    if (region.regionType === CARTA.RegionType.ELLIPSE || region.regionType === CARTA.RegionType.ANNELLIPSE || isAnnulusRegionType(region.regionType)) {
        // Ellipse size stores semi-major in y and semi-minor in x.
        return getRotatedBoxPoints(region.center, region.size.y, region.size.x, rotation);
    }

    const halfWidth = region.size.x / 2;
    const halfHeight = region.size.y / 2;
    return getRotatedBoxPoints(region.center, halfWidth, halfHeight, rotation);
}

/**
 * Builds a path from an origin to the first point reaching a target radial distance.
 *
 * The final point is interpolated between the previous path point and the first
 * point whose distance from the origin is at least `targetDistance`.
 *
 * @param origin - Starting point of the path.
 * @param points - Candidate path points in traversal order.
 * @param targetDistance - Distance from the origin at which to stop the path.
 * @returns Path points ending at the interpolated target distance when reached.
 */
export function getInterpolatedPathAtDistance(origin: Point2D, points: Point2D[], targetDistance: number): Point2D[] {
    const path = [origin];
    let previousPoint = origin;
    let previousDistance = 0;

    for (const point of points) {
        const distance = length2D(subtract2D(point, origin));

        if (distance >= targetDistance) {
            const segmentLength = distance - previousDistance;
            const ratio = segmentLength > 0 ? (targetDistance - previousDistance) / segmentLength : 0;
            path.push({
                x: previousPoint.x + (point.x - previousPoint.x) * ratio,
                y: previousPoint.y + (point.y - previousPoint.y) * ratio
            });
            return path;
        }

        path.push(point);
        previousPoint = point;
        previousDistance = distance;
    }

    return path;
}

/**
 * Converts region selection points into line segments for hit testing.
 *
 * Compass annotations expose two segments from the shared origin, closed
 * polygonal/simple-shape regions close their path, and open paths remain open.
 *
 * @param region - Region that owns the sampled points.
 * @param points - Selection points produced for the region.
 * @returns Line segments used to test intersection with a selection rectangle.
 */
export function getRegionSelectionSegments(region: RegionStore, points: Point2D[]): LineSegment2D[] {
    if (region.regionType === CARTA.RegionType.ANNCOMPASS && points.length >= 3) {
        return [
            [points[0], points[1]],
            [points[0], points[2]]
        ];
    }

    if (region.isLineLikeRegion) {
        return getPathSegments(points);
    }

    if (region.isPolygonalRegion) {
        const isClosed = region.regionType === CARTA.RegionType.POLYGON || region.regionType === CARTA.RegionType.ANNPOLYGON;
        return getPathSegments(points, isClosed);
    }

    if (region.isSimpleShapeRegion) {
        return getPathSegments(points, true);
    }

    return [];
}

/**
 * Tests whether a selection rectangle intersects sampled region geometry.
 *
 * The test checks contained points first, then segment intersections. When no
 * segments are supplied, it falls back to bounding-rectangle overlap.
 *
 * @param selectionRect - Axis-aligned selection rectangle.
 * @param points - Sampled region points.
 * @param segments - Region segments connecting sampled points.
 * @returns True when the selection rectangle intersects the sampled geometry.
 */
export function doSelectionRectAndRegionPointsIntersect(selectionRect: Rect2D, points: Point2D[], segments: LineSegment2D[]): boolean {
    if (points.some(point => isPointInRect(point, selectionRect))) {
        return true;
    }

    if (segments.length) {
        return segments.some(([start, end]) => doesLineSegmentIntersectRect(start, end, selectionRect));
    }

    return doRectsIntersect(selectionRect, getBoundingRect(points));
}

/**
 * Tests whether a selection rectangle intersects ruler annotation paths.
 *
 * Ruler paths are checked by point containment and segment intersection. When
 * the auxiliary line is visible, the implied triangle between ruler arms is also
 * considered selectable.
 *
 * @param selectionRect - Axis-aligned selection rectangle.
 * @param paths - Ruler paths represented as ordered point arrays.
 * @param isAuxiliaryLineVisible - Whether the auxiliary triangle should be tested.
 * @returns True when the selection rectangle intersects the ruler geometry.
 */
export function doSelectionRectAndRulerPathsIntersect(selectionRect: Rect2D, paths: Point2D[][], isAuxiliaryLineVisible: boolean): boolean {
    const segments = paths.flatMap(path => getPathSegments(path));
    if (paths.some(path => path.some(point => isPointInRect(point, selectionRect))) || segments.some(([start, end]) => doesLineSegmentIntersectRect(start, end, selectionRect))) {
        return true;
    }

    if (!isAuxiliaryLineVisible || paths.length < 3) {
        return false;
    }

    const triangle = [paths[1][0], paths[0][0], paths[2][0]].filter(Boolean);
    return triangle.length === 3 && getRectCorners(selectionRect).some(point => isPointInPolygon(point, triangle));
}

function getBoundingRect(points: Point2D[]): Rect2D {
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const point of points) {
        minX = Math.min(minX, point.x);
        maxX = Math.max(maxX, point.x);
        minY = Math.min(minY, point.y);
        maxY = Math.max(maxY, point.y);
    }
    return {x: minX, y: minY, width: maxX - minX, height: maxY - minY};
}

function hasRegionCenterCollision(center: Point2D, regions: RegionStore[], pasteOffset: number): boolean {
    return regions.some(region => {
        if (region.regionId === RegionId.CURSOR || !region.isValid) {
            return false;
        }

        return Math.max(Math.abs(region.center.x - center.x), Math.abs(region.center.y - center.y)) < pasteOffset / 2;
    });
}

/**
 * Returns translated control points for a region without mutating the input.
 *
 * Center-based regions move only their center control point and preserve size or
 * offset control points. Line-like and polygonal regions move every control
 * point by the supplied delta.
 *
 * @param points - Region control points in image pixel coordinates.
 * @param regionType - Type of the region represented by the control points.
 * @param delta - Image-pixel translation to apply.
 * @returns A new control point array translated according to the region type.
 */
export function translateRegionPoints(points: Point2D[], regionType: CARTA.RegionType, delta: Point2D): Point2D[] {
    switch (regionType) {
        case CARTA.RegionType.POINT:
        case CARTA.RegionType.ANNPOINT:
        case CARTA.RegionType.RECTANGLE:
        case CARTA.RegionType.ANNRECTANGLE:
        case CARTA.RegionType.ELLIPSE:
        case CARTA.RegionType.ANNELLIPSE:
        case CARTA.RegionType.ANNULUS:
        case CARTA.RegionType.ANNANNULUS:
        case CARTA.RegionType.ANNTEXT:
        case CARTA.RegionType.ANNCOMPASS:
            return points.map((point, index) => (index === CENTER_POINT_INDEX ? add2D(point, delta) : {...point}));
        default:
            return points.map(point => add2D(point, delta));
    }
}

/**
 * Returns the angle of a line from its start to its end, in degrees in [0, 360): 0 points to +y (mostly North), and the
 * angle increases counter-clockwise. A line whose ends are at one point, such as a ruler made by a click, has no
 * direction and gets 0.
 *
 * @param start - Start of the line, in image pixel coordinates.
 * @param end - End of the line, in image pixel coordinates.
 * @returns The angle of the line, in degrees.
 */
export function getLineAngle(start: Point2D, end: Point2D): number {
    if (start.x === end.x && start.y === end.y) {
        return 0;
    }
    let angle = (Math.atan((end.x - start.x) / (start.y - end.y)) * 180.0) / Math.PI;
    if (end.y > start.y) {
        angle += 180;
    }
    return (angle + 360) % 360;
}

/** The center, size, inner size and rotation of a region, as RegionStore reports them. */
export interface RegionGeometry {
    center: Point2D;
    size: Point2D;
    /** The inner axes of an annulus; zero for other region types, as in RegionStore. */
    innerSize: Point2D;
    rotation: number;
}

/**
 * Returns the center, size, inner size and rotation that RegionStore reports for a region with these control points.
 * The Region List uses it for the control points of a region converted to the pixels of a matched image.
 *
 * @param points - Region control points in image pixel coordinates.
 * @param regionType - Type of the region represented by the control points.
 * @param rotation - Rotation of the region in the same image, in degrees. Lines, vectors and rulers take their angle
 * from their end points instead.
 * @returns The center, the size (bounding box for polygons, absolute displacement for lines), the inner size (zero
 * except for an annulus) and the rotation, in image pixels and degrees.
 */
export function getRegionGeometryFromPoints(points: Point2D[], regionType: CARTA.RegionType, rotation: number = 0): RegionGeometry {
    const center = getRegionCenterFromPoints(points, regionType);
    const zero = {x: 0, y: 0};
    switch (regionType) {
        case CARTA.RegionType.RECTANGLE:
        case CARTA.RegionType.ANNRECTANGLE:
        case CARTA.RegionType.ELLIPSE:
        case CARTA.RegionType.ANNELLIPSE:
        case CARTA.RegionType.ANNTEXT:
        case CARTA.RegionType.ANNCOMPASS:
            return {center, size: points[1] ?? zero, innerSize: zero, rotation};
        case CARTA.RegionType.ANNULUS:
        case CARTA.RegionType.ANNANNULUS:
            return {center, size: points[1] ?? zero, innerSize: points[2] ?? zero, rotation};
        case CARTA.RegionType.POLYGON:
        case CARTA.RegionType.ANNPOLYGON:
        case CARTA.RegionType.POLYLINE:
        case CARTA.RegionType.ANNPOLYLINE: {
            if (!points.length) {
                return {center, size: zero, innerSize: zero, rotation};
            }
            const bounds = minMax2D(points);
            return {center, size: subtract2D(bounds.maxPoint, bounds.minPoint), innerSize: zero, rotation};
        }
        case CARTA.RegionType.LINE:
        case CARTA.RegionType.ANNLINE:
        case CARTA.RegionType.ANNVECTOR:
        case CARTA.RegionType.ANNRULER: {
            if (points.length < 2) {
                return {center, size: zero, innerSize: zero, rotation: 0};
            }
            const delta = subtract2D(points[0], points[1]);
            return {center, size: {x: Math.abs(delta.x), y: Math.abs(delta.y)}, innerSize: zero, rotation: getLineAngle(points[0], points[1])};
        }
        default:
            return {center, size: zero, innerSize: zero, rotation};
    }
}

/**
 * Computes a region center from raw control points.
 *
 * Line-like regions use the midpoint between their two endpoints. Polygonal
 * regions use the center of their control-point bounding box. Center-based
 * regions use their first control point. Invalid or incomplete inputs fall back
 * to the first control point when available, otherwise `{x: 0, y: 0}`.
 *
 * @param points - Region control points in image pixel coordinates.
 * @param regionType - Type of the region represented by the control points.
 * @returns The computed center point in image pixel coordinates.
 */
export function getRegionCenterFromPoints(points: Point2D[], regionType: CARTA.RegionType): Point2D {
    switch (regionType) {
        case CARTA.RegionType.LINE:
        case CARTA.RegionType.ANNLINE:
        case CARTA.RegionType.ANNVECTOR:
        case CARTA.RegionType.ANNRULER:
            return points.length >= 2 ? midpoint2D(points[CENTER_POINT_INDEX], points[1]) : (points[CENTER_POINT_INDEX] ?? {x: 0, y: 0});
        case CARTA.RegionType.POLYGON:
        case CARTA.RegionType.ANNPOLYGON:
        case CARTA.RegionType.POLYLINE:
        case CARTA.RegionType.ANNPOLYLINE:
            if (!points.length) {
                return {x: 0, y: 0};
            }
            const bounds = minMax2D(points);
            return midpoint2D(bounds.minPoint, bounds.maxPoint);
        default:
            return points[CENTER_POINT_INDEX] ?? {x: 0, y: 0};
    }
}
