import {isEqual} from "lodash";
import type {WorkspaceAxisPosition, WorkspaceImagePlane, WorkspaceMask} from "models";

import type {AxisPositions} from "./AxisPlaces/axisPositions";
import {type ImageMask, maskProblemOf} from "./ImageMask/imageMask";
import type {PixelState, PlaneNumbers} from "./ImagePixels/imagePixels";
import type {FrameStore} from "./FrameStore";

/** Returns the channel and the Stokes of a plane as a workspace saves them. */
export function savedPlaneOf({channel, stokes}: PlaneNumbers): WorkspaceImagePlane {
    return {channel, stokes};
}

/** Returns a saved plane, or nothing if it is not valid. */
export function planeNumbersOf(saved: unknown): PlaneNumbers | undefined {
    const {channel, stokes} = (saved ?? {}) as Partial<WorkspaceImagePlane>;
    // The Stokes of a computed polarization is not one of the Stokes of the image, so any integer is kept.
    return Number.isInteger(channel) && channel! >= 0 && Number.isInteger(stokes) ? {channel: channel!, stokes: stokes!} : undefined;
}

export function savedPositionsOf(positions: AxisPositions): WorkspaceAxisPosition[] {
    return Array.from(positions, ([axis, index]) => ({axis, index}));
}

export function savedMasksOf(masks: readonly ImageMask[]): WorkspaceMask[] {
    return masks.map(({stokes, min, max, isInsideHidden}) => ({stokes, ...(min === undefined ? {} : {min}), ...(max === undefined ? {} : {max}), hides: isInsideHidden ? "inside" : "outside"}));
}

/**
 * Returns the masks and the places on the slider axes that an image had when a request was made from it, as a workspace saves them.
 * Leaves out those that the image has again after a restore.
 */
export function savedPixelsOf({masks, axisPositions}: PixelState, restored: Partial<PixelState>): {masks?: WorkspaceMask[]; axisPositions?: WorkspaceAxisPosition[]} {
    return {
        ...(isEqual(masks, restored.masks) ? {} : {masks: savedMasksOf(masks)}),
        ...(isEqual(axisPositions, restored.axisPositions) ? {} : {axisPositions: savedPositionsOf(axisPositions)})
    };
}

/** Returns the saved masks that an image can have. */
export function masksOf(saved: WorkspaceMask[], frame: FrameStore): ImageMask[] {
    const limit = (value: unknown) => (typeof value === "number" ? value : undefined);
    const masks = saved.map(({stokes, min, max, hides}) => ({stokes, min: limit(min), max: limit(max), isInsideHidden: hides === "inside"}));
    return masks.filter((mask, index) => frame.stokesNumbers.includes(mask.stokes) && !maskProblemOf(mask) && masks.findIndex(({stokes}) => stokes === mask.stokes) === index);
}

/** Returns saved places as an image can have them. */
export function axisPositionsOf(saved: WorkspaceAxisPosition[], frame: FrameStore): AxisPositions {
    const valid = saved.filter(position => Number.isInteger(position?.axis) && Number.isInteger(position.index) && position.index >= 0 && frame.axesWithPlaces.has(position.axis));
    return new Map(valid.map(({axis, index}) => [axis, Math.min(index, (frame.axesWithPlaces.get(axis)?.length ?? 1) - 1)]));
}

/** Returns the saved masks and places of a request, as far as it has them. */
export function pixelsOf({masks, axisPositions}: {masks?: unknown; axisPositions?: unknown}, frame: FrameStore): Partial<PixelState> {
    return {
        ...(Array.isArray(masks) ? {masks: masksOf(masks, frame)} : {}),
        ...(Array.isArray(axisPositions) ? {axisPositions: axisPositionsOf(axisPositions, frame)} : {})
    };
}
