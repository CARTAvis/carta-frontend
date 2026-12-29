import {CARTA} from "carta-protobuf";
import {isEqual} from "lodash";
import {action, computed, makeObservable, observable, runInAction} from "mobx";
import {type Subscription} from "rxjs";
import tinycolor from "tinycolor2";

import {type AppStore} from "stores";
import {type FrameStore} from "stores/Frame";

import {openFrameOf} from "./AnalysisJobs";
import {watchJobImage} from "./JobWatch";
import {ScriptingError, ScriptingJob} from "./ScriptingJob";

/** The settings of a contour job. A setting that is left out keeps the value that the image has. */
export interface ContourJobSettings {
    /** The pixel values to draw contours at. */
    levels: number[];
    smoothingMode?: CARTA.SmoothingMode;
    /** The smoothing factor, in pixels. It must be a whole number from 1. */
    smoothingFactor?: number;
    /** A CSS color, such as "white" or "#ff0000". Giving a color turns the colormap of the contours off. */
    color?: string;
    /** The thickness of the lines, in pixels. */
    thickness?: number;
}

/** The settings that a contour job used, after the defaults are filled in. */
export interface ContourJobRequest {
    fileId: number;
    channel: number;
    levels: number[];
    smoothingMode: CARTA.SmoothingMode;
    smoothingFactor: number;
}

/** What a contour job drew. */
export interface ContourJobResult {
    fileId: number;
    channel: number;
    /** The number of vertices of each level, in the order of `settings.levels`. It is 0 for a level that no pixel reaches. */
    levels: {level: number; vertices: number}[];
}

/** Returns the settings of a contour job with the defaults filled in, or throws a `ScriptingError`. */
function contourRequestOf(frame: FrameStore, settings: ContourJobSettings): ContourJobRequest {
    const invalid = (message: string) => new ScriptingError("invalid_settings", message);
    if (!settings || typeof settings !== "object") {
        throw invalid("Give the contour settings as an object");
    }
    if (!Array.isArray(settings.levels) || !settings.levels.length || !settings.levels.every(level => Number.isFinite(level))) {
        throw invalid("Give the contour levels as a list of numbers");
    }
    const smoothingMode = settings.smoothingMode ?? frame.contourConfig.smoothingMode;
    if (CARTA.SmoothingMode[smoothingMode] === undefined) {
        throw invalid(`There is no smoothing mode ${smoothingMode}`);
    }
    const smoothingFactor = settings.smoothingFactor ?? frame.contourConfig.smoothingFactor;
    if (!Number.isInteger(smoothingFactor) || smoothingFactor < 1) {
        throw invalid("The smoothing factor must be a whole number from 1");
    }
    // The backend sends no answer when the smoothing leaves no pixel.
    const {width, height} = frame.frameInfo.fileInfoExtended;
    if (smoothingMode === CARTA.SmoothingMode.GaussianBlur && 2 * (smoothingFactor - 1) >= Math.min(width, height)) {
        throw invalid("The smoothing factor is too large for the image");
    }
    if (settings.color !== undefined && !tinycolor(settings.color).isValid()) {
        throw invalid(`"${settings.color}" is not a color`);
    }
    if (settings.thickness !== undefined && !(Number.isFinite(settings.thickness) && settings.thickness > 0)) {
        throw invalid("The thickness must be larger than 0");
    }
    return {fileId: frame.frameInfo.fileId, channel: frame.requiredChannel, levels: [...new Set(settings.levels)], smoothingMode, smoothingFactor};
}

/** A job that sets and draws the contours of an image. It ends when the contours of all levels have arrived. */
export class ContourJob extends ScriptingJob {
    /** The progress of each level, from 0 to 1. */
    @observable private readonly levelProgress = new Map<number, number>();
    @observable.ref private resultValue: ContourJobResult | null = null;
    /** The image of the job. It is dropped when the job ends, so that a job does not keep a closed image. */
    private frame: FrameStore | undefined;
    private subscription: Subscription | undefined;
    private disposeWatch: (() => void) | undefined;

    private constructor(
        id: number,
        frame: FrameStore,
        private readonly request: ContourJobRequest
    ) {
        super(id, "contours");
        this.frame = frame;
        makeObservable(this);
    }

    /**
     * Starts a contour job.
     *
     * @throws A `ScriptingError` when the image is not open, when an animation plays, or when the
     *         settings are not valid. Then the contours have not changed.
     */
    static start(id: number, appStore: AppStore, fileId: number, settings: ContourJobSettings): ContourJob {
        const frame = openFrameOf(appStore, fileId);
        if (appStore.animatorStore.isAnimationActive) {
            throw new ScriptingError("animation_running", "Stop the animation first");
        }
        const job = new ContourJob(id, frame, contourRequestOf(frame, settings));
        appStore.sendChannelOfHiddenImage(frame);
        job.apply(frame, settings);
        job.watch(appStore, frame);
        return job;
    }

    get fileId(): number {
        return this.request.fileId;
    }

    @action private apply(frame: FrameStore, settings: ContourJobSettings) {
        const {levels, smoothingMode, smoothingFactor} = this.request;
        const config = frame.contourConfig;
        config.setContourConfiguration([...levels], smoothingMode, smoothingFactor);
        config.setVisible(true);
        if (settings.color !== undefined) {
            config.setColor(settings.color);
            config.setColormapEnabled(false);
        }
        if (settings.thickness !== undefined) {
            config.setThickness(settings.thickness);
        }
        // The backend does not send contours again when it already has the same settings.
        frame.arrivedContourLevels.forEach(level => this.levelProgress.set(level, 1));
        frame.applyContours();
    }

    private watch(appStore: AppStore, frame: FrameStore) {
        const {channel, levels} = this.request;
        const stokes = frame.requiredStokes;
        this.disposeWatch = watchJobImage(this, appStore, frame, () => {
            if (frame.requiredChannel !== channel || frame.requiredStokes !== stokes) {
                return ["the channel or the Stokes parameter of the image changed", "channel_changed"];
            }
            const config = frame.contourConfig;
            const isUnchanged = config.isEnabled && isEqual(config.levels.slice(), levels) && config.smoothingMode === this.request.smoothingMode && config.smoothingFactor === this.request.smoothingFactor;
            return isUnchanged ? undefined : ["the contours of the image were changed or removed", "contours_changed"];
        });
        if (!this.isRunning) {
            // The job ended while the watch was made, so the clean-up did not see the watch.
            this.stop();
            return;
        }
        this.subscription = appStore.backendService.contourStream.subscribe(data => {
            // Contours of the channel that the image showed before can still arrive.
            if (data.fileId === this.request.fileId && data.channel === channel && data.stokes === stokes) {
                this.handleData(data);
            }
        });
        this.endWhenComplete();
    }

    private handleData(data: CARTA.ContourImageData) {
        runInAction(() => {
            for (const {level} of data.contourSets ?? []) {
                if (level !== undefined && level !== null && this.request.levels.includes(level)) {
                    this.levelProgress.set(level, data.progress);
                }
            }
        });
        this.endWhenComplete();
    }

    private endWhenComplete() {
        const {fileId, channel, levels} = this.request;
        const frame = this.frame;
        if (!this.isRunning || !frame || !levels.every(level => (this.levelProgress.get(level) ?? 0) >= 1)) {
            return;
        }
        runInAction(() => {
            this.resultValue = {fileId, channel, levels: levels.map(level => ({level, vertices: frame.contourStores.get(level)?.vertexCount ?? 0}))};
        });
        this.end("done");
    }

    @computed get progress(): number {
        if (this.status !== "running") {
            return this.status === "done" ? 1 : 0;
        }
        const {levels} = this.request;
        return levels.reduce((sum, level) => sum + (this.levelProgress.get(level) ?? 0), 0) / levels.length;
    }

    get result(): ContourJobResult | null {
        return this.resultValue;
    }

    get settings(): ContourJobRequest {
        return {...this.request, levels: [...this.request.levels]};
    }

    /** Stops the job and removes the contours of the image. */
    cancel() {
        const frame = this.frame;
        if (this.isRunning) {
            this.end("cancelled");
            frame?.clearContours();
        }
    }

    protected onEnd() {
        this.stop();
        this.frame = undefined;
    }

    private stop() {
        this.subscription?.unsubscribe();
        this.subscription = undefined;
        this.disposeWatch?.();
        this.disposeWatch = undefined;
    }
}
