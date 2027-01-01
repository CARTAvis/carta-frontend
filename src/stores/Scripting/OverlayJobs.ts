import {CARTA} from "carta-protobuf";
import {comparer, makeObservable, observable, reaction, runInAction} from "mobx";
import tinycolor from "tinycolor2";

import {ContourDashMode, VectorOverlaySource} from "enums";
import {type AppStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {COLOR_MAPS_ALL} from "utilities";
import {messageOf} from "utilities/scripting/errors";

import {openFrameOf} from "./AnalysisJobs";
import {watchImage} from "./JobWatch";
import {ScriptingError, ScriptingJob, type ScriptingJobKind} from "./ScriptingJob";

/** The look of the lines, which contours and vectors share. A setting that is left out keeps the value that the image has. */
interface LineStyleSettings {
    /** A CSS color, such as "white" or "#ff0000". Giving a color turns the colormap of the lines off. */
    color?: string;
    /** Giving a colormap turns it on, also beside a color. */
    colormap?: string;
    colormapBias?: number;
    colormapContrast?: number;
    /** The thickness of the lines, in pixels. */
    thickness?: number;
}

/** The settings of a contour job. A setting that is left out keeps the value that the image has. */
export interface ContourSettings extends LineStyleSettings {
    /** The pixel values to draw contours at. */
    levels?: number[];
    smoothingMode?: CARTA.SmoothingMode;
    /** The smoothing factor, in pixels. */
    smoothingFactor?: number;
    dashMode?: ContourDashMode;
}

/** What a contour job drew. */
export interface ContourResult {
    fileId: number;
    channel: number;
    /** Each level with the number of its vertices, which is 0 for a level that no pixel reaches, and why it could not be drawn. */
    levels: {level: number; vertices: number; error: string | null}[];
}

/** The settings of a vector overlay job. A setting that is left out keeps the value that the image has. */
export interface VectorOverlaySettings extends LineStyleSettings {
    angularSource?: VectorOverlaySource;
    intensitySource?: VectorOverlaySource;
    /** The width of the squares that the pixels are averaged over, in pixels. */
    pixelAveraging?: number;
    fractionalIntensity?: boolean;
    isThresholdEnabled?: boolean;
    /** Pixels below it have no vector, if the threshold is enabled. */
    threshold?: number;
    thresholdOption?: CARTA.PolarizationType.I | CARTA.PolarizationType.Plinear;
    isDebiasing?: boolean;
    /** The errors of Stokes Q and U, for debiasing. */
    qError?: number;
    uError?: number;
    /** The ends of the intensity range. Null calculates an end automatically. */
    intensityMin?: number | null;
    intensityMax?: number | null;
    /** The ends of the range of the lengths, in pixels. */
    lengthMin?: number;
    lengthMax?: number;
    /** In degrees. */
    rotationOffset?: number;
}

/** What a vector overlay job drew. */
export interface VectorOverlayResult {
    fileId: number;
    channel: number;
}

function invalid(message: string, parameter?: string) {
    return new ScriptingError("invalid_settings", message, parameter);
}

/** @throws A `ScriptingError` when one of the settings is given and is not a number. */
function checkNumbers<T extends object>(settings: T, names: (keyof T & string)[]) {
    names.forEach(name => {
        if (settings[name] !== undefined && !Number.isFinite(settings[name])) {
            throw invalid(`${name} must be a number`, `settings.${name}`);
        }
    });
}

/** @throws A `ScriptingError` when one of the settings is given and is not a boolean. */
function checkBooleans<T extends object>(settings: T, names: (keyof T & string)[]) {
    names.forEach(name => {
        if (settings[name] !== undefined && typeof settings[name] !== "boolean") {
            throw invalid(`${name} must be true or false`, `settings.${name}`);
        }
    });
}

/** @throws A `ScriptingError` when a style is not valid. */
function checkStyle(settings: LineStyleSettings) {
    const {color, colormap, thickness} = settings;
    if (color !== undefined && !tinycolor(color).isValid()) {
        throw invalid(`"${color}" is not a color`, "settings.color");
    }
    if (thickness !== undefined && !(Number.isFinite(thickness) && thickness > 0)) {
        throw invalid("The thickness must be larger than 0", "settings.thickness");
    }
    if (colormap !== undefined && !COLOR_MAPS_ALL.includes(colormap)) {
        throw invalid(`There is no colormap "${colormap}"`, "settings.colormap");
    }
    checkNumbers(settings, ["colormapBias", "colormapContrast"]);
}

function applyStyle(config: FrameStore["contourConfig"] | FrameStore["vectorOverlayConfig"], {color, colormap, colormapBias, colormapContrast, thickness}: LineStyleSettings) {
    if (color !== undefined) {
        config.setColor(color);
        config.setColormapEnabled(false);
    }
    if (colormap !== undefined) {
        config.setColormap(colormap);
        config.setColormapEnabled(true);
    }
    if (colormapBias !== undefined) {
        config.setColormapBias(colormapBias);
    }
    if (colormapContrast !== undefined) {
        config.setColormapContrast(colormapContrast);
    }
    if (thickness !== undefined) {
        config.setThickness(thickness);
    }
}

/** @throws A `ScriptingError` when a value is given that is not one of the enum. */
function checkChoice(name: string, parameter: string, value: unknown, choices: object) {
    if (value !== undefined && !(typeof value === "number" && Object.values(choices).includes(value))) {
        throw invalid(`There is no ${name} ${String(value)}`, `settings.${parameter}`);
    }
}

function isWholeNumberFromOne(value: unknown): boolean {
    return Number.isInteger(value) && (value as number) >= 1;
}

/**
 * A job that draws the contours or the vectors of an image. It ends when the backend has sent all of them for the channel that the image is
 * set to. The drawing then follows the channel, as one of the GUI does. Cancelling the job removes what it draws.
 */
export class OverlayJob<T> extends ScriptingJob {
    @observable.ref private resultValue: T | null = null;
    @observable private lastProgress = 0;
    private readonly disposers: (() => void)[] = [];

    /**
     * @param frame - the image, until the job ends.
     * @param settings - what the job uses, for the script.
     */
    private constructor(
        id: number,
        kind: ScriptingJobKind,
        private frame: FrameStore | undefined,
        readonly settings: object,
        private readonly remove: (frame: FrameStore) => void
    ) {
        super(id, kind);
        makeObservable(this);
    }

    /**
     * Follows the drawing after it was asked for.
     *
     * @param progressOf - the progress from 0 to 1.
     * @param requestOf - the settings that the image has. When they change, the drawing is not that of the job any more.
     * @param resultOf - makes the result. It throws when nothing could be drawn.
     */
    static follow<T>(
        id: number,
        kind: ScriptingJobKind,
        appStore: AppStore,
        frame: FrameStore,
        settings: object,
        {progressOf, requestOf, resultOf, remove}: {progressOf: () => number; requestOf: () => unknown; resultOf: (job: OverlayJob<T>) => T; remove: (frame: FrameStore) => void}
    ): OverlayJob<T> {
        const job = new OverlayJob<T>(id, kind, frame, settings, remove);
        job.disposers.push(
            watchImage(appStore, frame, (reason, message) => job.fail(reason, message)),
            reaction(
                () => [frame.requiredChannel, frame.requiredStokes],
                () => job.fail("channel_changed", "the image was set to another channel or polarization"),
                {equals: comparer.structural}
            ),
            reaction(requestOf, () => job.fail("overlay_changed", "the drawing was changed or removed"), {equals: comparer.structural}),
            reaction(progressOf, progress => job.update(progress, resultOf), {fireImmediately: true})
        );
        if (!job.isRunning) {
            // The job ended while the watches were made.
            job.onEnd();
        }
        return job;
    }

    private update(progress: number, resultOf: (job: OverlayJob<T>) => T) {
        if (!this.isRunning) {
            return;
        }
        runInAction(() => (this.lastProgress = progress));
        if (progress >= 1) {
            try {
                const result = resultOf(this);
                runInAction(() => (this.resultValue = result));
                this.end("done");
            } catch (err) {
                this.failRequest(err);
            }
        }
    }

    addNote(note: string) {
        this.notes.push(note);
    }

    get progress(): number {
        return this.status === "done" ? 1 : this.isRunning ? this.lastProgress : 0;
    }

    get result(): T | null {
        return this.resultValue;
    }

    cancel() {
        const {frame} = this;
        if (this.isRunning) {
            this.end("cancelled");
            if (frame) {
                this.remove(frame);
            }
        }
    }

    protected onEnd() {
        this.disposers.splice(0).forEach(dispose => dispose());
        this.frame = undefined;
    }
}

/**
 * Returns the image of a drawing, after its channel is known to the backend. An image that is not shown gets its new channel only here.
 *
 * @throws A `ScriptingError` when the image is not open, or when an animation plays.
 */
function overlayFrameOf(appStore: AppStore, fileId: number, settings: unknown): FrameStore {
    const frame = openFrameOf(appStore, fileId);
    if (!settings || typeof settings !== "object") {
        throw invalid("Give the settings as an object", "settings");
    }
    if (appStore.animatorStore.isAnimationActive) {
        throw new ScriptingError("animation_running", "Stop the animation first");
    }
    return frame;
}

function sendChannel(appStore: AppStore, frame: FrameStore) {
    if (frame.isPlaneDue) {
        appStore.planeRequests.sendNow([frame]);
    }
}

/** Why a drawing failed, as the error of a request. */
function errorOfFailure({message, code}: CARTA.Outcome.$Properties): Error {
    return Object.assign(new Error(message ?? ""), {code: code ?? CARTA.ErrorCode.ERROR_INTERNAL});
}

/**
 * Starts a job that sets and draws the contours of an image.
 *
 * @throws A `ScriptingError` when the image is not open, when an animation plays, or when the settings are not valid. Then the contours have
 *         not changed.
 */
export function startContours(id: number, appStore: AppStore, fileId: number, settings: ContourSettings = {}): OverlayJob<ContourResult> {
    const frame = overlayFrameOf(appStore, fileId, settings);
    const config = frame.contourConfig;
    const {smoothingMode = config.smoothingMode, smoothingFactor = config.smoothingFactor} = settings;
    const given = settings.levels ?? config.levels.slice();
    if (!Array.isArray(given) || !given.length || !given.every(level => Number.isFinite(level))) {
        throw invalid("Give the contour levels as a list of numbers", "settings.levels");
    }
    checkChoice("smoothing mode", "smoothingMode", smoothingMode, CARTA.SmoothingMode);
    if (!isWholeNumberFromOne(smoothingFactor)) {
        throw invalid("The smoothing factor must be a whole number from 1", "settings.smoothingFactor");
    }
    const {dashMode = config.dashMode} = settings;
    if (!Object.values(ContourDashMode).includes(dashMode)) {
        throw invalid(`There is no dash mode "${String(dashMode)}"`, "settings.dashMode");
    }
    checkStyle(settings);
    const levels = [...new Set(given)];
    const channel = frame.requiredChannel;
    runInAction(() => {
        sendChannel(appStore, frame);
        config.setContourConfiguration([...levels], smoothingMode, smoothingFactor);
        config.setDashMode(dashMode);
        applyStyle(config, settings);
        frame.applyContours();
    });
    return OverlayJob.follow<ContourResult>(
        id,
        "contours",
        appStore,
        frame,
        {fileId, channel, levels, smoothingMode, smoothingFactor},
        {
            progressOf: () => frame.contourLevelProgress.reduce((sum, progress) => sum + progress, 0) / levels.length,
            requestOf: () => [config.isEnabled, config.levels.slice(), config.smoothingMode, config.smoothingFactor],
            resultOf: job => {
                const results = levels.map(level => ({level, ...frame.contourResultOf(level)}));
                const [first] = results;
                if (first.failure && results.every(({failure}) => failure)) {
                    throw errorOfFailure(first.failure);
                }
                results.filter(({failure}) => failure).forEach(({level, failure}) => job.addNote(`Level ${level}: ${messageOf(failure?.message)}`));
                return {fileId, channel, levels: results.map(({level, vertices, failure}) => ({level, vertices, error: failure ? messageOf(failure.message) : null}))};
            },
            remove: image => image.clearContours()
        }
    );
}

/**
 * Starts a job that sets and draws the vector overlay of an image.
 *
 * @throws A `ScriptingError` when the image is not open, when an animation plays, or when the settings are not valid. Then the overlay has
 *         not changed.
 */
export function startVectorOverlay(id: number, appStore: AppStore, fileId: number, settings: VectorOverlaySettings = {}): OverlayJob<VectorOverlayResult> {
    const frame = overlayFrameOf(appStore, fileId, settings);
    const config = frame.vectorOverlayConfig;
    const {
        angularSource = config.angularSource,
        intensitySource = config.intensitySource,
        pixelAveraging = config.pixelAveraging,
        fractionalIntensity: isFractionalIntensity = config.isFractionalIntensity,
        isThresholdEnabled = config.isThresholdEnabled,
        threshold = config.threshold,
        thresholdOption = config.thresholdOption,
        isDebiasing = config.isDebiasing,
        qError = config.qError,
        uError = config.uError,
        intensityMin = config.intensityMin,
        intensityMax = config.intensityMax,
        lengthMin = config.lengthMin,
        lengthMax = config.lengthMax,
        rotationOffset = config.rotationOffset
    } = settings;
    checkChoice("vector source", "angularSource", angularSource, VectorOverlaySource);
    checkChoice("vector source", "intensitySource", intensitySource, VectorOverlaySource);
    if (angularSource === VectorOverlaySource.None && intensitySource === VectorOverlaySource.None) {
        throw invalid("The vectors need an angular source or an intensity source");
    }
    if ([angularSource, intensitySource].includes(VectorOverlaySource.Computed) && !frame.hasLinearStokes) {
        throw invalid("The computed polarization needs an image with Stokes Q and U", angularSource === VectorOverlaySource.Computed ? "settings.angularSource" : "settings.intensitySource");
    }
    if (!isWholeNumberFromOne(pixelAveraging)) {
        throw invalid("The pixel averaging must be a whole number from 1", "settings.pixelAveraging");
    }
    checkBooleans(settings, ["fractionalIntensity", "isThresholdEnabled", "isDebiasing"]);
    checkNumbers(settings, ["threshold", "qError", "uError", "lengthMin", "lengthMax", "rotationOffset"]);
    checkNumbers({intensityMin: intensityMin ?? undefined, intensityMax: intensityMax ?? undefined}, ["intensityMin", "intensityMax"]);
    if (lengthMin > lengthMax) {
        throw invalid("The smallest length is larger than the largest", "settings.lengthMin");
    }
    if (![CARTA.PolarizationType.I, CARTA.PolarizationType.Plinear].includes(thresholdOption)) {
        throw invalid("The threshold is for Stokes I or for the linear polarization", "settings.thresholdOption");
    }
    checkStyle(settings);
    const channel = frame.requiredChannel;
    runInAction(() => {
        sendChannel(appStore, frame);
        config.setVectorOverlayConfiguration(angularSource, intensitySource, pixelAveraging, isFractionalIntensity, isThresholdEnabled, threshold, isDebiasing, qError, uError, thresholdOption);
        config.setIntensityRange(intensityMin ?? undefined, intensityMax ?? undefined);
        config.setLengthRange(lengthMin, lengthMax);
        config.setRotationOffset(rotationOffset);
        applyStyle(config, settings);
        frame.applyVectorOverlay();
    });
    const requestOf = () => [
        config.isEnabled,
        config.angularSource,
        config.intensitySource,
        config.pixelAveraging,
        config.isFractionalIntensity,
        config.isThresholdEnabled && config.threshold,
        config.isThresholdEnabled && config.thresholdOption,
        config.isDebiasing && [config.qError, config.uError]
    ];
    const used = {
        fileId,
        channel,
        angularSource,
        intensitySource,
        pixelAveraging,
        fractionalIntensity: isFractionalIntensity,
        threshold: isThresholdEnabled ? threshold : null,
        thresholdOption,
        debiasing: isDebiasing ? {qError, uError} : null
    };
    return OverlayJob.follow<VectorOverlayResult>(id, "vectorOverlay", appStore, frame, used, {
        progressOf: () => frame.vectorOverlayProgress,
        requestOf,
        resultOf: () => {
            const failure = frame.vectorOverlayFailure;
            if (failure) {
                throw errorOfFailure(failure);
            }
            return {fileId, channel};
        },
        remove: image => image.clearVectorOverlay()
    });
}
