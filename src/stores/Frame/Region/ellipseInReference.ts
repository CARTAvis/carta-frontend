import {type Point2D, Transform2D} from "models";
import {type FrameStore} from "stores/Frame";
import {isAstBadPoint, scale2D, transformPoint} from "utilities";
import {ellipseWithoutRotation} from "utilities/fitting/gaussianOnSky";

/** An ellipse in the pixels of one image */
export interface ImageEllipse {
    center: Point2D;
    /** The semi-axes: the one along the angle, and the one across it */
    radii: Point2D;
    /** In degrees, from the y axis to the left */
    rotation: number;
}

/** What is drawn for an ellipse, in the pixels of the image that has the regions. It is a polygon where CARTA cannot rotate an ellipse. */
export interface DrawnEllipse {
    isPolygon: boolean;
    points: Point2D[];
    rotation: number;
}

/** Converts an ellipse of an image to its spatial reference, which has the regions of both. It is null where the reference has no such place. */
export function ellipseInReference(frame: FrameStore, {center, radii, rotation}: ImageEllipse): DrawnEllipse | null {
    const draw = (ellipse: ImageEllipse): DrawnEllipse =>
        (frame.spatialReference ?? frame).hasSquarePixels ? {isPolygon: false, points: [ellipse.center, ellipse.radii], rotation: ellipse.rotation} : {...ellipseWithoutRotation(ellipse.center, ellipse.radii, ellipse.rotation), rotation: 0};
    if (!frame.spatialReference || !frame.spatialTransformAST) {
        return draw({center, radii, rotation});
    }
    const centerInReference = transformPoint(frame.spatialTransformAST, center, true);
    const transform = isAstBadPoint(centerInReference) ? null : new Transform2D(frame.spatialTransformAST, center);
    return transform?.isValid ? draw({center: centerInReference, radii: scale2D(radii, transform.scale), rotation: rotation + (transform.rotation * 180) / Math.PI}) : null;
}
