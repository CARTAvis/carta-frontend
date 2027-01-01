import type {WorkspaceRegionShape} from "models";

import type {FrameStore, PixelState, Plane, PlaneNumbers} from "stores/Frame";

/** The shape of a region, and the image whose pixels it is in */
export interface OwnedRegionShape {
    shape: WorkspaceRegionShape;
    owner: FrameStore;
}

/** The first and the last channel */
export interface ChannelRange {
    min: number;
    max: number;
}

/** Which pixels a calculation reads. It is written down when the request is sent, because the image can have others when the answer comes. */
export interface CalculationInput {
    /** A calculation over channels has the one that the image was set to. */
    readonly plane: Plane;
    /** Left out for the channel of `plane`, or for all channels if the calculation needs more than one */
    readonly channels?: ChannelRange;
    /** Left out for the whole image */
    readonly region?: OwnedRegionShape;
}

/** Returns a plane as a request that is sent now reads it. The default is the plane that the image is set to, with the masks and places that the backend has then. */
export function planeToSend(frame: FrameStore, {channel, stokes, masks, axisPositions}: Partial<PlaneNumbers & PixelState> = {}): Plane {
    const {chosen, requested, pixelChanges} = frame;
    const {pixels} = requested;
    const isOther = masks !== undefined || axisPositions !== undefined;
    return {
        channel: channel ?? chosen.channel,
        stokes: stokes ?? chosen.stokes,
        pixels: isOther ? pixelChanges.of({masks: masks ?? pixels.masks, axisPositions: axisPositions ?? pixels.axisPositions}) : pixels
    };
}
