import {action, reaction} from "mobx";
import type {HistogramWithQuartiles, QuantileValues} from "utilities";

import {type AppStore} from "stores";
import type {FrameStore} from "stores/Frame";
import {planeToSend} from "stores/ImageGeneration/CalculationInput";
import {requestShapeOf} from "stores/ImageGeneration/ImageGenerationRequests";

import {clipRegionHistogramOf, hasPixels} from "./ClipRegionFollower";

/** What the clip range of an image is chosen from */
interface Plane {
    rule: string;
    channel: number;
    stokes: number;
    regionId: number | null;
    /** The lowest and the highest value come from it. A new one means that the pixels can be others. */
    histogram: HistogramWithQuartiles;
    /** Whether the quartiles of the histogram are those that the rule needs */
    isOfHistogram: boolean;
}

/** "waiting": what the range is chosen from is not here yet. "none": it is here, and has no pixels, so the range stays as it is. */
type PlaneState = Plane | "waiting" | "none";

/** Applies the clip rule of each image that has one, whenever the image shows another plane. The rules need quartiles. They come with the histogram, or the backend calculates them on request. */
export class ClipRuleApplier {
    private readonly planes = new WeakMap<FrameStore, Plane>();
    private readonly cancels = new Map<FrameStore, () => void>();

    constructor(private readonly appStore: AppStore) {}

    /** @returns a function that stops it */
    follow(): () => void {
        return reaction(
            () => this.appStore.frames.map(frame => ({frame, plane: this.planeOf(frame), isPending: frame.renderConfig.isClipRulePending})),
            images => {
                for (const {frame, plane} of images) {
                    this.update(frame, plane);
                }
                for (const [frame, cancel] of this.cancels) {
                    if (!images.some(image => image.frame === frame)) {
                        cancel();
                        this.cancels.delete(frame);
                    }
                }
            },
            {fireImmediately: true}
        );
    }

    /** Returns nothing while there is no rule, or while the range has to stay as it is. An animation would flicker with another range for each channel. */
    private planeOf(frame: FrameStore): PlaneState | undefined {
        const {appStore} = this;
        const {clipRule: rule, isUsingCubeHistogram, cubeHistogram, cubeHistogramProgress, clipRegionId, clipRegionHistogram} = frame.renderConfig;
        const {shown} = frame;
        if (!rule || appStore.animatorStore.isAnimationActive || !appStore.isImageAvailable(frame)) {
            return undefined;
        }
        if (clipRegionId !== null) {
            const histogram = clipRegionHistogramOf(appStore, frame);
            if (histogram && !hasPixels(histogram)) {
                return "none";
            }
            // `ClipRegionFollower` gives it to the image. A region that moves gives another histogram.
            return shown && histogram && histogram === clipRegionHistogram && frame.getRegion(clipRegionId) ? {rule, channel: shown.channel, stokes: shown.stokes, regionId: clipRegionId, histogram, isOfHistogram: true} : "waiting";
        }
        if (isUsingCubeHistogram) {
            // The range of a whole cube must not depend on the channel that is shown, so the noise is that of the middle channel.
            const channel = Math.floor((frame.frameInfo.fileInfoExtended.depth || 1) / 2);
            return cubeHistogram && cubeHistogramProgress >= 1 ? {rule, channel, stokes: frame.chosen.stokes, regionId: null, histogram: cubeHistogram, isOfHistogram: false} : "waiting";
        }
        if (!shown) {
            return "waiting";
        }
        return shown.histogram ? {rule, channel: shown.channel, stokes: shown.stokes, regionId: null, histogram: shown.histogram, isOfHistogram: true} : "none";
    }

    @action private update(frame: FrameStore, plane: PlaneState | undefined) {
        const {renderConfig} = frame;
        const previous = this.planes.get(frame);
        const isKnown = isPlane(plane) && previous && plane.rule === previous.rule && plane.channel === previous.channel && plane.stokes === previous.stokes && plane.histogram === previous.histogram;
        // The user can choose the same rule again, and then it has to be applied again.
        if (isKnown && (this.cancels.has(frame) || !renderConfig.isClipRulePending)) {
            return;
        }
        this.cancels.get(frame)?.();
        this.cancels.delete(frame);
        if (!isPlane(plane)) {
            this.planes.delete(frame);
            if (plane === "waiting") {
                renderConfig.markClipRulePending();
            } else if (plane === "none") {
                renderConfig.keepClipRange();
            }
            return;
        }
        this.planes.set(frame, plane);
        if (plane.isOfHistogram && plane.histogram.quartiles) {
            renderConfig.applyClipRule(plane.histogram.quartiles);
            return;
        }
        renderConfig.markClipRulePending();
        const {result, cancel} = this.appStore.regionAnalyses.calculate({
            kind: "quantiles",
            plane: planeToSend(frame, {channel: plane.channel, stokes: plane.stokes}),
            region: plane.regionId === null ? undefined : requestShapeOf(frame, plane.regionId)
        });
        this.cancels.set(frame, cancel);
        const finish = (quantiles?: QuantileValues) => {
            // The image can show another plane by now, or the user has chosen another range.
            if (this.planes.get(frame) === plane && renderConfig.clipRule === plane.rule) {
                this.cancels.delete(frame);
                renderConfig.applyClipRule(quantiles);
            }
        };
        result.then(
            value => finish(value.result as QuantileValues),
            err => {
                console.error(err);
                finish();
            }
        );
    }
}

function isPlane(state: PlaneState | undefined): state is Plane {
    return typeof state === "object";
}
