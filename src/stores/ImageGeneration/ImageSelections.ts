import type {CARTA} from "carta-protobuf";

import {COMPUTED_POLARIZATIONS, type Point2D} from "models";
import {type FrameStore, type ImageMask} from "stores/Frame";

/** The shape of a region in pixels, with the rotation in degrees. A region of the session has these fields too. */
export interface ShapeInPixels {
    regionType: CARTA.RegionType;
    controlPoints: Point2D[];
    rotation: number;
}

/**
 * Returns the shape of a region as a request sends it.
 *
 * @param owner - the image whose pixels the shape is in. Leave it out for the image of the request.
 */
export function regionShapeMessageOf(shape: ShapeInPixels, owner?: FrameStore): CARTA.RegionShape.$Properties {
    return {
        regionType: shape.regionType,
        controlPoints: shape.controlPoints.map(({x, y}) => ({x, y})),
        rotationDegrees: shape.rotation,
        ...(owner ? {referenceFileId: owner.frameInfo.fileId} : {})
    };
}

/**
 * Returns the shape of a region that `frame` shows, or nothing for an ID that is not a region of its own, such as
 * the whole image. The regions of a matched image are in the pixels of its spatial reference.
 */
export function shownRegionShapeMessageOf(frame: FrameStore, regionId: number): CARTA.RegionShape.$Properties | undefined {
    const region = regionId > 0 ? frame.getRegion(regionId) : undefined;
    return region && regionShapeMessageOf(region, frame.spatialReference ?? frame);
}

/**
 * Returns a Stokes of an image as a request sends it.
 *
 * @param stokes - the number that the frontend uses: the index in the file, or the type of a computed polarization.
 */
export function stokesSelectionOf(frame: FrameStore, stokes: number = frame.requiredStokes): CARTA.StokesSelection.$Properties {
    const isStored = stokes < (frame.frameInfo?.fileInfoExtended?.stokes ?? 0);
    return !isStored && COMPUTED_POLARIZATIONS.has(stokes) ? {computed: stokes as CARTA.PolarizationType} : {index: stokes};
}

/** Returns a mask as `SetImageMask` sends it. */
export function maskRangeMessageOf(frame: FrameStore, {stokes, min, max, isInsideHidden}: ImageMask): CARTA.MaskRange.$Properties {
    return {stokes: stokesSelectionOf(frame, stokes), ...(min === undefined ? {} : {min}), ...(max === undefined ? {} : {max}), isInsideHidden};
}

/** Returns the number that the frontend uses for a Stokes: the index in the file, or the type of a computed polarization. */
export function stokesNumberOf(selection: CARTA.StokesSelection.$Properties | null | undefined): number {
    return selection?.computed || selection?.index || 0;
}
