import {action, reaction} from "mobx";
import type {HistogramWithQuartiles, QuantileValues} from "utilities";

import {type AppStore} from "stores";
import type {FrameStore} from "stores/Frame";
import {requestShapeOf} from "stores/ImageGeneration/ImageGenerationRequests";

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

/** Applies the clip rule of each image that has one, whenever the image shows another plane. The rules need quartiles. They come with the histogram, or the backend calculates them on request. */
export class ClipRuleApplier {
    private readonly planes = new WeakMap<FrameStore, Plane>();
    private readonly cancels = new Map<FrameStore, () => void>();
    /** The images that show another plane, and still have the histogram of the clip region in the one before */
    private readonly moving = new WeakSet<FrameStore>();

    constructor(private readonly appStore: AppStore) {}

    /** @returns a function that stops it */
    follow(): () => void {
        return reaction(
            () => this.appStore.frames.map(frame => ({frame, plane: this.planeOf(frame)})),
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
    private planeOf(frame: FrameStore): Plane | undefined {
        const {appStore} = this;
        const {clipRule: rule, isUsingCubeHistogram, cubeHistogram, cubeHistogramProgress, clipRegionId, clipRegionHistogram} = frame.renderConfig;
        const {shown} = frame;
        if (!rule || appStore.animatorStore.isAnimationActive || !appStore.isImageAvailable(frame)) {
            return undefined;
        }
        if (clipRegionId !== null) {
            // A region that moves gives another histogram.
            return clipRegionHistogram && shown && frame.getRegion(clipRegionId) ? {rule, channel: shown.channel, stokes: shown.stokes, regionId: clipRegionId, histogram: clipRegionHistogram, isOfHistogram: true} : undefined;
        }
        if (isUsingCubeHistogram) {
            // The range of a whole cube must not depend on the channel that is shown, so the noise is that of the middle channel.
            const channel = Math.floor((frame.frameInfo.fileInfoExtended.depth || 1) / 2);
            return cubeHistogram && cubeHistogramProgress >= 1 ? {rule, channel, stokes: frame.requiredStokes, regionId: null, histogram: cubeHistogram, isOfHistogram: false} : undefined;
        }
        return shown?.histogram && {rule, channel: shown.channel, stokes: shown.stokes, regionId: null, histogram: shown.histogram, isOfHistogram: true};
    }

    @action private update(frame: FrameStore, plane: Plane | undefined) {
        const previous = this.planes.get(frame);
        const isMoving = !!plane?.isOfHistogram && plane.histogram === previous?.histogram && (plane.channel !== previous.channel || plane.stokes !== previous.stokes);
        if (isMoving) {
            // The new histogram often brings the quartiles.
            this.moving.add(frame);
            this.cancels.get(frame)?.();
            this.cancels.delete(frame);
            frame.renderConfig.markClipRulePending();
            return;
        }
        const hasMoved = this.moving.delete(frame);
        if (!hasMoved && plane && previous && plane.rule === previous.rule && plane.channel === previous.channel && plane.stokes === previous.stokes && plane.histogram === previous.histogram) {
            return;
        }
        this.cancels.get(frame)?.();
        this.cancels.delete(frame);
        if (!plane) {
            this.planes.delete(frame);
            return;
        }
        this.planes.set(frame, plane);
        const {renderConfig} = frame;
        if (plane.isOfHistogram && plane.histogram.quartiles) {
            renderConfig.applyClipRule(plane.histogram.quartiles);
            return;
        }
        renderConfig.markClipRulePending();
        const {result, cancel} = this.appStore.regionAnalyses.calculate({kind: "quantiles", frame, channel: plane.channel, stokes: plane.stokes, region: plane.regionId === null ? undefined : requestShapeOf(frame, plane.regionId)});
        this.cancels.set(frame, cancel);
        const finish = (quantiles?: QuantileValues) => {
            // The image can show another plane by now, or the user has chosen another range.
            if (this.planes.get(frame) === plane && !this.moving.has(frame) && renderConfig.clipRule === plane.rule) {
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
