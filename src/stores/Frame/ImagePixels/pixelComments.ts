import {FormatIntensityUnit} from "models";

import type {FrameStore} from "../FrameStore";
import {describeMask, type ImageMask} from "../ImageMask/imageMask";

import type {Pixels} from "./imagePixels";

/** Says which pixels of an image a mask hides, with the polarization if the image has several. */
export function describeMaskOf(frame: FrameStore, mask: ImageMask): string {
    const unit = frame.unitOf(mask);
    const text = describeMask(mask, unit && FormatIntensityUnit(unit));
    return frame.stokesNumbers.length > 1 ? `${text} (${frame.polarizationInfo[frame.stokesNumbers.indexOf(mask.stokes)]})` : text;
}

/** Returns the lines of an exported file that say which pixels were used: the places on other axes and the masks. Most images have none. */
export function pixelCommentsOf({frame, masks, axisPositions}: Pixels): string[] {
    const places = Array.from(axisPositions, ([axis, index]) => `${frame.placeAxes.find(other => other.axis === axis)?.name ?? `axis ${axis + 1}`}: ${index}`);
    return [...places, ...masks.map(mask => `masked pixels: ${describeMaskOf(frame, mask)}`)];
}

/** Returns the lines of an exported file that say what the results of a region were made from. */
export function inputCommentsOf(frame: FrameStore, regionId: number): string[] {
    return [...frame.getRegionProperties(regionId), ...pixelCommentsOf(frame.requested.pixels)];
}
