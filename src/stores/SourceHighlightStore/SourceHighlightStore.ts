import * as _ from "lodash";
import {action, autorun, computed, type IReactionDisposer, makeObservable, observable, runInAction} from "mobx";
import type {Subscription} from "rxjs";

import {type FrameView} from "models";
import {SourceDetectionService, TileService} from "services";
import {AppStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {clamp} from "utilities";

import {FrameSourceHighlight} from "./FrameSourceHighlight";

/** The time without a change of the view or of the tiles before a search starts, in milliseconds. */
const DETECTION_DELAY = 300;

/** Finds compact sources in the images that are in view, and highlights the ones that are hard to see with the current render settings. */
export class SourceHighlightStore {
    private static staticInstance: SourceHighlightStore;

    public static get Instance() {
        if (!SourceHighlightStore.staticInstance) {
            SourceHighlightStore.staticInstance = new SourceHighlightStore();
        }
        return SourceHighlightStore.staticInstance;
    }

    static readonly MIN_ZOOM_RANGE = {min: 0.0625, max: 8};
    static readonly THRESHOLD_RANGE = {min: 3, max: 100};
    static readonly MAX_CONTRAST_RANGE = {min: 0.01, max: 1};
    static readonly BOXES_PER_AREA_RANGE = {min: 1, max: 100};

    @observable isEnabled: boolean = false;
    /** The zoom level from which sources are highlighted, in screen pixels per image pixel. */
    @observable minZoom: number = 0.25;
    /** The lowest signal-to-noise ratio of a source. */
    @observable threshold: number = 5;
    /** A source is hard to see if its color differs from the color around it by less than this fraction of the colormap. With 1, all sources are highlighted. */
    @observable maxContrast: number = 0.05;
    /** Whether only the strongest sources of a crowded area get a box. */
    @observable isBoxLimitEnabled: boolean = true;
    /** The highest number of boxes in an area of the screen, if the limit is enabled. */
    @observable maxBoxesPerArea: number = 3;
    /** The color of the boxes. The default is bright, since most images are dark around faint sources. */
    @observable color: string = "#00E676";

    private readonly highlights = observable.map<FrameStore, FrameSourceHighlight>({}, {deep: false});
    private viewDisposer: IReactionDisposer | undefined;
    private tileSubscription: Subscription | undefined;
    private isDetecting = false;
    private isUpdateNeeded = false;

    constructor() {
        makeObservable(this);
    }

    @action setEnabled = (isEnabled: boolean) => {
        if (isEnabled === this.isEnabled) {
            return;
        }
        this.isEnabled = isEnabled;
        if (isEnabled) {
            this.viewDisposer = autorun(this.followImages);
            this.tileSubscription = TileService.Instance.tileStream.subscribe(() => this.scheduleUpdate());
        } else {
            this.viewDisposer?.();
            this.tileSubscription?.unsubscribe();
            this.scheduleUpdate.cancel();
            this.highlights.clear();
        }
    };

    @action setMinZoom = (minZoom: number) => {
        if (isFinite(minZoom)) {
            this.minZoom = clamp(minZoom, SourceHighlightStore.MIN_ZOOM_RANGE.min, SourceHighlightStore.MIN_ZOOM_RANGE.max);
        }
    };

    @action setThreshold = (threshold: number) => {
        if (isFinite(threshold)) {
            this.threshold = clamp(threshold, SourceHighlightStore.THRESHOLD_RANGE.min, SourceHighlightStore.THRESHOLD_RANGE.max);
        }
    };

    @action setMaxContrast = (maxContrast: number) => {
        if (isFinite(maxContrast)) {
            this.maxContrast = clamp(maxContrast, SourceHighlightStore.MAX_CONTRAST_RANGE.min, SourceHighlightStore.MAX_CONTRAST_RANGE.max);
        }
    };

    @action setBoxLimitEnabled = (isEnabled: boolean) => {
        this.isBoxLimitEnabled = isEnabled;
    };

    @action setMaxBoxesPerArea = (maxBoxes: number) => {
        if (isFinite(maxBoxes)) {
            this.maxBoxesPerArea = clamp(Math.round(maxBoxes), SourceHighlightStore.BOXES_PER_AREA_RANGE.min, SourceHighlightStore.BOXES_PER_AREA_RANGE.max);
        }
    };

    /** Whether all detected sources are highlighted, and not only the ones that are hard to see. */
    @computed get isShowingAllSources(): boolean {
        return this.maxContrast >= SourceHighlightStore.MAX_CONTRAST_RANGE.max;
    }

    @action setColor = (color: string) => {
        this.color = color;
    };

    /** The highlighted sources of an image. Undefined if the highlighting is off or does not support the image. */
    getHighlight = (frame: FrameStore): FrameSourceHighlight | undefined => this.highlights.get(frame);

    /** Highlighting pauses while the images change all the time, and in the channel map. */
    get isPaused(): boolean {
        const {animatorStore, channelMapStore} = AppStore.Instance;
        return animatorStore.isAnimationActive || channelMapStore.isChannelMapEnabled;
    }

    private get supportedFrames(): FrameStore[] {
        return AppStore.Instance.imageViewConfigStore.visibleFrames.filter(frame => frame.isNormalImage && !frame.isPreview);
    }

    /** Runs again when a value that a search depends on has changed. */
    private followImages = () => {
        const frames = this.supportedFrames;
        runInAction(() => {
            for (const frame of [...this.highlights.keys()]) {
                if (!frames.includes(frame)) {
                    this.highlights.delete(frame);
                }
            }
            for (const frame of frames) {
                if (!this.highlights.has(frame)) {
                    this.highlights.set(frame, new FrameSourceHighlight(frame, this));
                }
            }
        });
        if (!this.isPaused) {
            frames.forEach(frame => this.getRequestKey(frame));
            this.scheduleUpdate();
        }
    };

    private getRequestKey(frame: FrameStore): string {
        const {xMin, xMax, yMin, yMax, mip} = frame.requiredFrameView;
        return [frame.channel, frame.stokes, this.threshold, this.minZoom, xMin, xMax, yMin, yMax, mip].join("_");
    }

    private scheduleUpdate = _.debounce(() => this.update(), DETECTION_DELAY);

    /** Searches the images in view for which the last result is out of date, one after the other. */
    private update = async () => {
        if (this.isDetecting) {
            this.isUpdateNeeded = true;
            return;
        }
        this.isDetecting = true;
        for (const highlight of [...this.highlights.values()]) {
            // The settings and the images can change during each search
            if (this.isEnabled && !this.isPaused && !AppStore.Instance.isExportingImage && this.highlights.get(highlight.frame) === highlight) {
                await this.detect(highlight);
            }
        }
        this.isDetecting = false;
        if (this.isUpdateNeeded) {
            this.isUpdateNeeded = false;
            this.scheduleUpdate();
        }
    };

    private detect = async (highlight: FrameSourceHighlight) => {
        const {frame} = highlight;
        const {channel, stokes} = frame;
        const key = this.getRequestKey(frame);
        if (!highlight.isZoomSufficient || highlight.result?.key === key) {
            return;
        }
        const {width, height} = frame.frameInfo.fileInfoExtended;
        const {xMin, xMax, yMin, yMax, mip} = frame.requiredFrameView;
        const view: FrameView = {xMin: Math.max(-0.5, xMin), xMax: Math.min(width - 0.5, xMax), yMin: Math.max(-0.5, yMin), yMax: Math.min(height - 0.5, yMax), mip};
        try {
            const sources = await SourceDetectionService.Instance.detect({fileId: frame.frameInfo.fileId, channel, stokes, view, imageSize: {x: width, y: height}, threshold: this.threshold});
            // If some of the tiles are missing, their arrival starts the next search
            if (sources) {
                runInAction(() => {
                    highlight.result = {channel, stokes, key, sources};
                    highlight.hasFailed = false;
                });
            }
        } catch (err) {
            console.error(err);
            runInAction(() => {
                highlight.hasFailed = true;
            });
        }
    };
}
