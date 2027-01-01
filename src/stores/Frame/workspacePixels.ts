import {isEqual} from "lodash";
import type {WorkspaceAxisPosition, WorkspaceMask} from "models";

import type {AxisPositions} from "./AxisPlaces/AxisPlaces";
import {type ImageMask, maskProblemOf} from "./ImageMask/imageMask";
import type {FrameStore} from "./FrameStore";

/** What the pixels of an image depend on, besides its channel and polarization */
export interface PixelState {
    masks: readonly ImageMask[];
    axisPositions: AxisPositions;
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
export function savedPixelsOf({masks, axisPositions}: Partial<PixelState>, restored: Partial<PixelState>): {masks?: WorkspaceMask[]; axisPositions?: WorkspaceAxisPosition[]} {
    return {
        ...(!masks || isEqual(masks, restored.masks) ? {} : {masks: savedMasksOf(masks)}),
        ...(!axisPositions || isEqual(axisPositions, restored.axisPositions) ? {} : {axisPositions: savedPositionsOf(axisPositions)})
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
    const valid = saved.filter(position => Number.isInteger(position?.axis) && Number.isInteger(position.index) && position.index >= 0 && frame.axisPlaces.axes.has(position.axis));
    return new Map(valid.map(({axis, index}) => [axis, Math.min(index, (frame.axisPlaces.axes.get(axis)?.length ?? 1) - 1)]));
}

/** Returns the saved masks and places of a request, as far as it has them. */
export function pixelsOf({masks, axisPositions}: {masks?: unknown; axisPositions?: unknown}, frame: FrameStore): Partial<PixelState> {
    return {
        ...(Array.isArray(masks) ? {masks: masksOf(masks, frame)} : {}),
        ...(Array.isArray(axisPositions) ? {axisPositions: axisPositionsOf(axisPositions, frame)} : {})
    };
}
