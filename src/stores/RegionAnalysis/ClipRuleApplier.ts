import {type CARTA} from "carta-protobuf";
import {action, reaction} from "mobx";
import type {QuantileValues} from "utilities";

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
    histogram: CARTA.Histogram.$Properties;
}

/** Applies the clip rule of each image that has one, whenever the image shows another plane. The rules need quantiles, which only the backend can calculate. */
export class ClipRuleApplier {
    private readonly planes = new WeakMap<FrameStore, Plane>();
    private readonly cancels = new Map<FrameStore, () => void>();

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
        const {clipRule: rule, isUsingCubeHistogram, cubeHistogram, cubeHistogramProgress, channelHistogram, clipRegionId, clipRegionHistogram} = frame.renderConfig;
        if (!rule || appStore.animatorStore.isAnimationActive || !appStore.isImageAvailable(frame)) {
            return undefined;
        }
        if (clipRegionId !== null) {
            // A region that moves gives another histogram.
            return clipRegionHistogram && frame.getRegion(clipRegionId) ? {rule, channel: frame.channel, stokes: frame.stokes, regionId: clipRegionId, histogram: clipRegionHistogram} : undefined;
        }
        if (isUsingCubeHistogram) {
            // The range of a whole cube must not depend on the channel that is shown, so the noise is that of the middle channel.
            const channel = Math.floor((frame.frameInfo.fileInfoExtended.depth || 1) / 2);
            return cubeHistogram && cubeHistogramProgress >= 1 ? {rule, channel, stokes: frame.stokes, regionId: null, histogram: cubeHistogram} : undefined;
        }
        return channelHistogram && {rule, channel: frame.channel, stokes: frame.stokes, regionId: null, histogram: channelHistogram};
    }

    @action private update(frame: FrameStore, plane: Plane | undefined) {
        const previous = this.planes.get(frame);
        if (plane && previous && plane.rule === previous.rule && plane.channel === previous.channel && plane.stokes === previous.stokes && plane.histogram === previous.histogram) {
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
        renderConfig.markClipRulePending();
        const {result, cancel} = this.appStore.regionAnalyses.calculate({kind: "quantiles", frame, channel: plane.channel, stokes: plane.stokes, region: plane.regionId === null ? undefined : requestShapeOf(frame, plane.regionId)});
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
