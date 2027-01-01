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

interface PixelCommentOptions {
    /** Whether the lines name the image, because the file has several */
    isImageNamed?: boolean;
    /** The index of an axis whose place is not said, because the results are of several places on it */
    axisOfResults?: number;
}

/** Returns the lines of an exported file that say which pixels were used: the places on other axes and the masks. Most images have none. */
export function pixelCommentsOf({frame, masks, axisPositions}: Pixels, {isImageNamed, axisOfResults}: PixelCommentOptions = {}): string[] {
    const ofImage = isImageNamed ? ` of ${frame.filename}` : "";
    const places = Array.from(axisPositions).filter(([axis]) => axis !== axisOfResults);
    return [...places.map(([axis, index]) => `${frame.placeAxes.find(other => other.axis === axis)?.name ?? `axis ${axis + 1}`}${ofImage}: ${index}`), ...masks.map(mask => `masked pixels${ofImage}: ${describeMaskOf(frame, mask)}`)];
}

/**
 * Returns the lines of an exported file that say what its results were made from.
 *
 * @param results - the pixels of each result by its name. While new results come, they can differ. Then the lines say which result they are of.
 */
export function inputCommentsOf(frame: FrameStore, regionId: number, results: Record<string, Pixels | undefined>): string[] {
    const known = Object.entries(results).flatMap(([name, pixels]): [string, Pixels][] => (pixels ? [[name, pixels]] : []));
    const isSame = known.every(([, pixels]) => pixels === known[0][1]);
    const comments = isSame ? known.slice(0, 1).flatMap(([, pixels]) => pixelCommentsOf(pixels)) : known.flatMap(([name, pixels]) => describeDifferent(name, pixelCommentsOf(pixels)));
    return [...frame.getRegionProperties(regionId), ...comments];
}

function describeDifferent(name: string, comments: string[]): string[] {
    return comments.length ? comments.map(comment => `${name}: ${comment}`) : [`${name}: no masked pixels`];
}
