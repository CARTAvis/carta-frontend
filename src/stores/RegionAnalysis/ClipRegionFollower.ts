import {type CARTA} from "carta-protobuf";
import {reaction} from "mobx";
import type {HistogramWithQuartiles} from "utilities";

import {type AppStore} from "stores";
import type {FrameStore} from "stores/Frame";

import {histogramKey} from "./RegionAnalysisStore";

/** Whether a region has pixels with a value, and is not outside the image */
export function hasPixels({bins}: CARTA.Histogram.$Properties): boolean {
    return !!bins?.some(count => count > 0);
}

/** Returns the histogram of the clip region in the plane that the image shows. Undefined until it is there. It has no pixels if the region has none, or if it failed. */
export function clipRegionHistogramOf({regionHistograms}: AppStore, {frameInfo: {fileId}, renderConfig: {clipRegionId}, shown}: FrameStore): HistogramWithQuartiles | undefined {
    const ofRegion = clipRegionId !== null && shown ? regionHistograms.get(fileId)?.get(clipRegionId)?.get(histogramKey(shown.stokes)) : undefined;
    return ofRegion && ofRegion.channel === shown?.channel && ofRegion.pixelsKey === shown.pixelsKey ? ofRegion.histogram : undefined;
}

/** Gives the histogram of the clip region to each image that has one, also while the region is dragged. `RegionAnalysisStore` asks the backend for it. */
export class ClipRegionFollower {
    constructor(private readonly appStore: AppStore) {}

    /** @returns a function that stops it */
    follow(): () => void {
        return reaction(
            () => this.appStore.frames.map(frame => ({frame, isRegionGone: this.isRegionGone(frame), histogram: this.histogramOf(frame)})),
            images => {
                for (const {frame, isRegionGone, histogram} of images) {
                    if (isRegionGone) {
                        frame.renderConfig.endClipRegion();
                    } else if (histogram && histogram !== frame.renderConfig.clipRegionHistogram) {
                        frame.renderConfig.setClipRegionHistogram(histogram);
                    }
                }
            },
            {fireImmediately: true}
        );
    }

    private isRegionGone(frame: FrameStore): boolean {
        const {clipRegionId} = frame.renderConfig;
        return clipRegionId !== null && !frame.getRegion(clipRegionId)?.isClosedRegion;
    }

    /** Returns nothing while the range has to stay as it is. An animation would flicker with another range for each channel. */
    private histogramOf(frame: FrameStore): HistogramWithQuartiles | undefined {
        const histogram = this.appStore.animatorStore.isAnimationActive ? undefined : clipRegionHistogramOf(this.appStore, frame);
        return histogram && hasPixels(histogram) ? histogram : undefined;
    }
}
