import type * as AST from "ast_wrapper";

import {type Point2D} from "models";
import {add2D, isAstBadPoint, length2D, scaleAndRotateAboutPoint2D, subtract2D, transformPoint} from "utilities";

/**
 * The transform from an image to its spatial reference near a point: a flip of X if the image is a mirror image of the
 * reference, then a rotation and a scale about the origin, then a shift.
 */
export class Transform2D {
    translation: Point2D;
    rotation: number;
    scale: number;
    /** Whether the image is a mirror image of the reference, such as with the east on the other side. */
    isFlipped: boolean;
    origin: Point2D;
    /** Whether AST could convert the reference pixel and the points around it. If not, the other values have no meaning. */
    isValid: boolean;

    constructor(astTransform: AST.Mapping, refPixel: Point2D) {
        const transformedRef = transformPoint(astTransform, refPixel, true);
        const delta = 1.0;
        const refTop = add2D(refPixel, {x: 0, y: delta / 2.0});
        const refBottom = add2D(refPixel, {x: 0, y: -delta / 2.0});
        const northVector = subtract2D(refTop, refBottom);
        const transformedRefTop = transformPoint(astTransform, refTop, true);
        const transformedRefBottom = transformPoint(astTransform, refBottom, true);
        const transformedNorthVector = subtract2D(transformedRefTop, transformedRefBottom);
        const transformedRefRight = transformPoint(astTransform, add2D(refPixel, {x: delta / 2.0, y: 0}), true);
        const transformedRefLeft = transformPoint(astTransform, add2D(refPixel, {x: -delta / 2.0, y: 0}), true);
        const transformedEastVector = subtract2D(transformedRefRight, transformedRefLeft);
        this.scale = length2D(transformedNorthVector) / length2D(northVector);
        this.rotation = Math.atan2(transformedNorthVector.y, transformedNorthVector.x) - Math.atan2(northVector.y, northVector.x);
        this.isFlipped = transformedEastVector.x * transformedNorthVector.y - transformedEastVector.y * transformedNorthVector.x < 0;
        this.translation = subtract2D(transformedRef, refPixel);
        this.origin = {x: refPixel.x, y: refPixel.y};
        this.isValid =
            ![refPixel, transformedRef, transformedRefTop, transformedRefBottom, transformedRefRight, transformedRefLeft].some(isAstBadPoint) &&
            isFinite(this.scale) &&
            this.scale > 0 &&
            isFinite(this.rotation) &&
            isFinite(this.translation.x) &&
            isFinite(this.translation.y);
    }

    transformCoordinate(point: Point2D, isForward: boolean = true) {
        if (isForward) {
            // Move point from the original frame to the reference frame, using the supplied transform
            const scaledPoint = scaleAndRotateAboutPoint2D(this.flip(point), this.origin, this.scale, this.rotation);
            return add2D(scaledPoint, this.translation);
        } else {
            // Move point from the reference frame to the original frame, using the supplied transform
            const shiftedPoint = subtract2D(point, this.translation);
            return this.flip(scaleAndRotateAboutPoint2D(shiftedPoint, this.origin, 1.0 / this.scale, -this.rotation));
        }
    }

    /**
     * Converts the rotation of a region, in degrees. A flip turns the region in the other direction. The region must look the
     * same when it is flipped about its own axes, as a rectangle and an ellipse do.
     */
    transformRotation(rotation: number, isForward: boolean = true) {
        const frameRotation = (this.rotation * 180) / Math.PI;
        if (this.isFlipped) {
            return frameRotation - rotation;
        }
        return isForward ? rotation + frameRotation : rotation - frameRotation;
    }

    private flip(point: Point2D): Point2D {
        return this.isFlipped ? {x: 2 * this.origin.x - point.x, y: point.y} : point;
    }
}
