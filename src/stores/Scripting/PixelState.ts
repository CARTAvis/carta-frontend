import {when} from "mobx";
import type {AppStore} from "stores";

/**
 * Runs the start of a calculation when none of the images gets other pixels. Until then, a known result is of the old pixels, and the image
 * already says the new place. It runs at once when nothing changes.
 *
 * @param fileIds - the images, or all of them when it is left out
 */
export function whenPixelsAreKnown<T>({frames}: AppStore, fileIds: number[] | undefined, start: () => Promise<T>): Promise<T> {
    const used = frames.filter(({frameInfo}) => !fileIds || fileIds.includes(frameInfo.fileId));
    // A closed image does not change any more. The start refuses it.
    const isAnyChanging = () => used.some(frame => frames.includes(frame) && frame.isChangingPixels);
    return isAnyChanging() ? when(() => !isAnyChanging()).then(start) : start();
}
