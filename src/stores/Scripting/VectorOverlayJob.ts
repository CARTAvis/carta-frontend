import {CARTA} from "carta-protobuf";
import {isEqual} from "lodash";
import {action, makeObservable, observable, runInAction} from "mobx";
import {type Subscription} from "rxjs";
import tinycolor from "tinycolor2";

import {Polarizations, VectorOverlaySource} from "enums";
import {type AppStore} from "stores";
import {type FrameStore} from "stores/Frame";

import {openFrameOf} from "./AnalysisJobs";
import {watchJobImage} from "./JobWatch";
import {ScriptingError, ScriptingJob} from "./ScriptingJob";

const SOURCES = {computed: VectorOverlaySource.Computed, current: VectorOverlaySource.Current, none: VectorOverlaySource.None} as const;
const THRESHOLD_OPTIONS = {I: CARTA.PolarizationType.I, Plinear: CARTA.PolarizationType.Plinear} as const;

/** Where the angle or the intensity of the vectors comes from: computed from Stokes Q and U, the pixel values of the image, or nowhere. */
export type VectorOverlaySourceName = keyof typeof SOURCES;

/** The settings of a vector overlay job. A setting that is left out keeps the value that the image has. */
export interface VectorOverlayJobSettings {
    /** With "none", the overlay has blocks and not lines. */
    angle?: VectorOverlaySourceName;
    /** With "none", all lines have the same length. */
    intensity?: VectorOverlaySourceName;
    /** The width in pixels that one vector is averaged over. It must be a whole number from 1. */
    pixelAveraging?: number;
    /** Whether the computed intensity is a fraction of Stokes I. */
    fractional?: boolean;
    /** Leaves out the vectors where Stokes I or the linear polarization is below a value. Give null to turn it off. `of` has no effect when nothing is computed: then the value of the image counts. */
    threshold?: {value: number; of?: keyof typeof THRESHOLD_OPTIONS} | null;
    /** The errors of Stokes Q and U that the computed intensity is corrected with. Give null to turn it off. */
    debiasing?: {qError: number; uError: number} | null;
    /** A CSS color, such as "white" or "#ff0000". Giving a color turns the colormap of the overlay off. */
    color?: string;
    /** The thickness of the lines, in pixels. */
    thickness?: number;
    /** The length of the lines at the lowest and the highest intensity, in pixels. */
    length?: {min: number; max: number};
    /** An angle in degrees that is added to every vector. */
    rotationOffset?: number;
}

/** The settings that decide which vectors the backend makes, after the defaults are filled in. */
export interface VectorOverlayJobRequest {
    fileId: number;
    channel: number;
    angle: VectorOverlaySourceName;
    intensity: VectorOverlaySourceName;
    pixelAveraging: number;
    fractional: boolean;
    threshold: {value: number; of: keyof typeof THRESHOLD_OPTIONS} | null;
    debiasing: {qError: number; uError: number} | null;
}

/** What a vector overlay job drew. */
export interface VectorOverlayJobResult {
    fileId: number;
    channel: number;
    /** The number of vectors. It is 0 when the threshold leaves none. */
    vectors: number;
}

function nameOf<Name extends string>(options: Record<Name, number>, value: number): Name {
    return (Object.keys(options) as Name[]).find(name => options[name] === value) as Name;
}

/** Returns the settings of the image that decide which vectors the backend makes. */
function currentRequestOf(frame: FrameStore): VectorOverlayJobRequest {
    const config = frame.vectorOverlayConfig;
    return {
        fileId: frame.frameInfo.fileId,
        channel: frame.requiredChannel,
        angle: nameOf(SOURCES, config.angularSource),
        intensity: nameOf(SOURCES, config.intensitySource),
        pixelAveraging: config.pixelAveraging,
        fractional: config.isFractionalIntensity,
        threshold: config.isThresholdEnabled ? {value: config.threshold, of: nameOf(THRESHOLD_OPTIONS, config.thresholdOption)} : null,
        debiasing: config.isDebiasing ? {qError: config.qError, uError: config.uError} : null
    };
}

/** Returns the settings of a vector overlay job with the defaults filled in, or throws a `ScriptingError`. */
function requestOf(frame: FrameStore, settings: VectorOverlayJobSettings): VectorOverlayJobRequest {
    const invalid = (message: string) => new ScriptingError("invalid_settings", message);
    if (!settings || typeof settings !== "object") {
        throw invalid("Give the settings of the vector overlay as an object");
    }
    const current = currentRequestOf(frame);
    const {angle = current.angle, intensity = current.intensity, pixelAveraging = current.pixelAveraging, fractional: isFractional = current.fractional, debiasing = current.debiasing, color, thickness, length, rotationOffset} = settings;
    for (const source of [angle, intensity]) {
        if (!Object.keys(SOURCES).includes(source)) {
            throw invalid(`The angle and the intensity must be one of ${Object.keys(SOURCES).join(", ")}`);
        }
    }
    if (angle === "none" && intensity === "none") {
        throw invalid("The angle and the intensity cannot both be none");
    }
    // The backend sends no answer when the width is below 1.
    if (!Number.isInteger(pixelAveraging) || pixelAveraging < 1) {
        throw invalid("The averaging width must be a whole number from 1");
    }
    if (typeof isFractional !== "boolean") {
        throw invalid("Give fractional as true or false");
    }
    const threshold = settings.threshold === undefined ? current.threshold : settings.threshold && {value: settings.threshold.value, of: settings.threshold.of ?? nameOf(THRESHOLD_OPTIONS, frame.vectorOverlayConfig.thresholdOption)};
    if (threshold && (!Number.isFinite(threshold.value) || !Object.keys(THRESHOLD_OPTIONS).includes(threshold.of))) {
        throw invalid('The threshold must have a number as its value, and be of "I" or "Plinear"');
    }
    if (debiasing && ![debiasing.qError, debiasing.uError].every(error => Number.isFinite(error) && error >= 0)) {
        throw invalid("The errors for the debiasing must be numbers from 0");
    }
    if (color !== undefined && !tinycolor(color).isValid()) {
        throw invalid(`"${color}" is not a color`);
    }
    if (thickness !== undefined && !(Number.isFinite(thickness) && thickness > 0)) {
        throw invalid("The thickness must be larger than 0");
    }
    if (length !== undefined && !(Number.isFinite(length?.min) && Number.isFinite(length?.max) && length.min >= 0 && length.max >= length.min && length.max > 0)) {
        throw invalid("The length must have a min from 0 and a max that is not smaller");
    }
    if (rotationOffset !== undefined && !Number.isFinite(rotationOffset)) {
        throw invalid("The rotation offset must be a number");
    }
    if (angle === "computed" || intensity === "computed") {
        if (!frame.hasLinearStokes) {
            throw new ScriptingError("no_linear_stokes", "Vectors can only be computed for an image with Stokes Q and U");
        }
        const isStokesINeeded = (isFractional && intensity === "computed") || threshold?.of === "I";
        if (isStokesINeeded && !frame.polarizations.includes(Polarizations.I)) {
            throw invalid("The image has no Stokes I for the fractional intensity or the threshold");
        }
    }
    return {...current, angle, intensity, pixelAveraging, fractional: isFractional, threshold, debiasing: debiasing && {qError: debiasing.qError, uError: debiasing.uError}};
}

/** A job that sets and draws the vector overlay of an image. It ends when all vectors have arrived. */
export class VectorOverlayJob extends ScriptingJob {
    @observable private arrivedProgress = 0;
    @observable.ref private resultValue: VectorOverlayJobResult | null = null;
    /** The image of the job. It is dropped when the job ends, so that a job does not keep a closed image. */
    private frame: FrameStore | undefined;
    private readonly subscriptions: Subscription[] = [];
    private disposeWatch: (() => void) | undefined;

    private constructor(
        id: number,
        frame: FrameStore,
        private readonly request: VectorOverlayJobRequest
    ) {
        super(id, "vectorOverlay");
        this.frame = frame;
        makeObservable(this);
    }

    /**
     * Starts a vector overlay job.
     *
     * @throws A `ScriptingError` when the image is not open, when an animation plays, or when the
     *         settings cannot work. Then the overlay has not changed.
     */
    static start(id: number, appStore: AppStore, fileId: number, settings: VectorOverlayJobSettings): VectorOverlayJob {
        const frame = openFrameOf(appStore, fileId);
        if (appStore.animatorStore.isAnimationActive) {
            throw new ScriptingError("animation_running", "Stop the animation first");
        }
        const job = new VectorOverlayJob(id, frame, requestOf(frame, settings));
        appStore.sendChannelOfHiddenImage(frame);
        job.apply(frame, settings);
        job.watch(appStore, frame);
        return job;
    }

    @action private apply(frame: FrameStore, settings: VectorOverlayJobSettings) {
        const {angle, intensity, pixelAveraging, fractional: isFractional, threshold, debiasing} = this.request;
        const config = frame.vectorOverlayConfig;
        config.setVectorOverlayConfiguration(
            SOURCES[angle],
            SOURCES[intensity],
            pixelAveraging,
            isFractional,
            !!threshold,
            threshold?.value ?? config.threshold,
            !!debiasing,
            debiasing?.qError ?? config.qError,
            debiasing?.uError ?? config.uError,
            threshold ? THRESHOLD_OPTIONS[threshold.of] : config.thresholdOption
        );
        config.setVisible(true);
        if (settings.color !== undefined) {
            config.setColor(settings.color);
            config.setColormapEnabled(false);
        }
        if (settings.thickness !== undefined) {
            config.setThickness(settings.thickness);
        }
        if (settings.length !== undefined) {
            config.setLengthRange(settings.length.min, settings.length.max);
        }
        if (settings.rotationOffset !== undefined) {
            config.setRotationOffset(settings.rotationOffset);
        }
        frame.applyVectorOverlay();
        // The backend does not send the vectors again when it already has the same settings.
        this.arrivedProgress = frame.hasVectorOverlayArrived ? 1 : 0;
    }

    private watch(appStore: AppStore, frame: FrameStore) {
        const stokes = frame.requiredStokes;
        this.disposeWatch = watchJobImage(this, appStore, frame, () => {
            if (frame.requiredChannel !== this.request.channel || frame.requiredStokes !== stokes) {
                return ["the channel or the Stokes parameter of the image changed", "channel_changed"];
            }
            const isUnchanged = frame.vectorOverlayConfig.isEnabled && isEqual(currentRequestOf(frame), this.request);
            return isUnchanged ? undefined : ["the vector overlay of the image was changed or removed", "vectors_changed"];
        });
        if (!this.isRunning) {
            // The job ended while the watch was made, so the clean-up did not see the watch.
            this.stop();
            return;
        }
        const {backendService} = appStore;
        this.subscriptions.push(
            backendService.vectorTileStream.subscribe(data => {
                if (this.isAnswer(data)) {
                    runInAction(() => (this.arrivedProgress = data.progress));
                    this.endWhenComplete();
                }
            }),
            backendService.errorStream.subscribe(({tags, message}) => {
                if (tags?.includes("vector field")) {
                    this.end("failed", message || "the backend could not compute the vectors");
                }
            })
        );
        this.endWhenComplete();
    }

    /** Returns whether the data belongs to this job. Vectors of the settings or the channel before can still arrive. */
    private isAnswer({fileId, channel, stokesAngle, stokesIntensity, angleTiles, intensityTiles}: CARTA.VectorOverlayTileData): boolean {
        const {request} = this;
        return (
            fileId === request.fileId &&
            channel === request.channel &&
            stokesAngle === SOURCES[request.angle] &&
            stokesIntensity === SOURCES[request.intensity] &&
            // A tile without data has no width.
            [...(angleTiles ?? []), ...(intensityTiles ?? [])].every(({mip}) => !mip || mip === request.pixelAveraging)
        );
    }

    private endWhenComplete() {
        const {frame} = this;
        if (!this.isRunning || !frame || this.arrivedProgress < 1) {
            return;
        }
        const {fileId, channel} = this.request;
        const vectors = frame.vectorOverlayStore.tiles.reduce((sum, tile) => sum + tile.numVertices, 0);
        runInAction(() => (this.resultValue = {fileId, channel, vectors}));
        this.end("done");
    }

    get progress(): number {
        if (this.status !== "running") {
            return this.status === "done" ? 1 : 0;
        }
        return this.arrivedProgress;
    }

    get result(): VectorOverlayJobResult | null {
        return this.resultValue;
    }

    get settings(): VectorOverlayJobRequest {
        const {threshold, debiasing} = this.request;
        return {...this.request, threshold: threshold && {...threshold}, debiasing: debiasing && {...debiasing}};
    }

    /** Stops the job and removes the vector overlay of the image. */
    cancel() {
        const {frame} = this;
        if (this.isRunning) {
            this.end("cancelled");
            frame?.clearVectorOverlay();
        }
    }

    protected onEnd() {
        this.stop();
        this.frame = undefined;
    }

    private stop() {
        this.subscriptions.splice(0).forEach(subscription => subscription.unsubscribe());
        this.disposeWatch?.();
        this.disposeWatch = undefined;
    }
}
