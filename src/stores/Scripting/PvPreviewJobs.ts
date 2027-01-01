import {CARTA} from "carta-protobuf";
import {makeObservable, observable, reaction, runInAction} from "mobx";

import {ImageType, RegionId} from "enums";
import {type AppStore, PreferenceStore, PvGeneratorWidgetStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {planeToSend} from "stores/ImageGeneration/CalculationInput";
import {PV_DEFAULT_WIDTH, pvMessageOf, pvProblemOf} from "stores/ImageGeneration/ImageGenerationRequests";

import {openFrameOf, stokesChoiceOf} from "./AnalysisJobs";
import {channelParameterOf, channelRangeOf} from "./ChannelRange";
import {type PvJobSettings} from "./ImageGenerationJobs";
import {watchImage} from "./JobWatch";
import {ScriptingError, ScriptingJob} from "./ScriptingJob";

/** The widget type of the PV generator, whose store makes and shows a preview. */
const PV_GENERATOR_TYPE = "pv-generator";

/**
 * The first preview ID that a script uses. A PV generator of the GUI takes the lowest free ID, so the
 * IDs of scripts start above the IDs that the GUI uses.
 */
const FIRST_SCRIPT_PREVIEW_ID = 1000;
/** How many previews that the user closed a script can still read */
const MAX_ENDED_PREVIEWS = 100;

/** The settings of a PV preview: the settings of a PV job, and how the preview reads the cube. */
export interface PvPreviewJobSettings extends Omit<PvJobSettings, "keep"> {
    /** A rectangle region that limits the cube that the preview reads. The default, -1, is the whole image. */
    previewRegionId?: number;
    /** How many pixels the preview bins in x and y. The default is 1. */
    xyRebin?: number;
    /** How many channels the preview bins. The default is 1. */
    zRebin?: number;
}

/** What a script reads about a PV preview. */
export interface PvPreviewDescription {
    previewId: number;
    /** The file ID of the image that the preview cuts. */
    fileId: number;
    regionId: number;
    /** Whether the preview is shown. It follows its line when the line moves, and stops when its viewer closes. */
    isRunning: boolean;
    /** Whether a new image of the preview is on its way: from the start, or from a move of the line, until the image is shown. */
    isUpdating: boolean;
    /** How many preview images were shown, the first image included. */
    updateCount: number;
    /** The size of the preview image in pixels, or null before it is shown. */
    width: number | null;
    height: number | null;
    settings: {width: number; channelRange: {min: number; max: number} | null; reverse: boolean; stokes: string | null; previewRegionId: number; xyRebin: number; zRebin: number};
}

/** A preview that a script started, and the PV generator store that shows it. */
interface ScriptedPreview {
    previewId: number;
    generatorId: string;
    generator: PvGeneratorWidgetStore;
    frame: FrameStore;
    regionId: number;
    /** The number of the Stokes parameter that the frontend uses */
    stokes: number;
    settings: PvPreviewDescription["settings"];
    /** Whether the preview ended, and its PV generator store is removed. */
    hasEnded: boolean;
    /** Cancels the job that starts the preview, while it runs. */
    cancelJob?: () => void;
    disposeWatch?: () => void;
}

/**
 * The PV previews that scripts start. Each preview has a PV generator store of its own, which is not
 * in the layout. It shows the preview in a PV Preview Viewer, so that a screenshot or an export can
 * draw it. The PV generator widget does not open.
 */
export class PvPreviews {
    private readonly previews = new Map<number, ScriptedPreview>();
    /** What a script still reads about the previews that the user closed. Their images and stores are not kept. */
    private readonly endedPreviews = new Map<number, PvPreviewDescription>();
    /** The next preview ID. An ID is never used twice, so that a late answer cannot reach a newer preview. */
    private nextPreviewId = FIRST_SCRIPT_PREVIEW_ID;

    constructor(private readonly appStore: AppStore) {}

    /**
     * Checks the settings, and makes the store of a new preview.
     *
     * @throws A `ScriptingError` when the image is not open or makes a PV image, or when the settings are not valid.
     */
    create(fileId: number, settings: PvPreviewJobSettings): ScriptedPreview {
        const frame = openFrameOf(this.appStore, fileId);
        if (!settings || typeof settings !== "object") {
            throw new ScriptingError("invalid_settings", "Give the PV preview settings as an object", "settings");
        }
        if (frame.isRequestingPV) {
            throw new ScriptingError("image_busy", `Image ${fileId} is making a PV image or a PV preview`);
        }
        const {regionId} = settings;
        const regionType = frame.getRegion(regionId)?.regionType;
        if (regionType !== CARTA.RegionType.LINE && regionType !== CARTA.RegionType.POLYLINE) {
            throw new ScriptingError("unsupported_region", `Image ${fileId} has no line or polyline region with the ID ${regionId}`, regionType === undefined ? undefined : "settings.regionId");
        }
        const imageProblem = pvProblemOf(frame, regionId);
        if (imageProblem) {
            throw frame.isSpectralAxisNonlinear || frame.numChannels <= 1 ? new ScriptingError("not_a_cube", imageProblem) : new ScriptingError("invalid_settings", imageProblem, "settings.regionId");
        }
        const channelRange = channelRangeOf(frame, settings);
        const rangeProblem = channelRange && pvProblemOf(frame, regionId, channelRange);
        if (rangeProblem) {
            throw new ScriptingError("invalid_settings", rangeProblem, channelParameterOf(settings));
        }
        const previewRegionId = settings.previewRegionId ?? RegionId.IMAGE;
        if (previewRegionId !== RegionId.IMAGE && frame.getRegion(previewRegionId)?.regionType !== CARTA.RegionType.RECTANGLE) {
            throw new ScriptingError("unsupported_region", `Image ${fileId} has no rectangle region with the ID ${previewRegionId}`, frame.getRegion(previewRegionId) ? "settings.previewRegionId" : undefined);
        }
        const xyRebin = settings.xyRebin ?? 1;
        const zRebin = settings.zRebin ?? 1;
        if (!Number.isInteger(xyRebin) || xyRebin < 1 || !Number.isInteger(zRebin) || zRebin < 1) {
            throw new ScriptingError("invalid_settings", "xyRebin and zRebin must be whole numbers of at least 1", Number.isInteger(xyRebin) && xyRebin >= 1 ? "settings.zRebin" : "settings.xyRebin");
        }
        const cubeSize = PvGeneratorWidgetStore.estimateCubeSize(frame, channelRange?.min ?? 0, channelRange?.max ?? frame.numChannels - 1, previewRegionId, xyRebin, zRebin);
        const sizeLimit = PreferenceStore.Instance.pvPreviewCubeSizeLimit;
        if ((cubeSize ?? 0) > sizeLimit) {
            throw new ScriptingError("invalid_settings", `The preview would read ${cubeSize} GB, more than the limit of ${sizeLimit} GB in the preferences. Use a rectangle region, fewer channels or more rebinning`);
        }
        const width = settings.width ?? PV_DEFAULT_WIDTH;
        const isReverse = settings.reverse ?? PreferenceStore.Instance.isPVAxesOrderReverse;
        if (!pvMessageOf({width, channelRange, reverse: isReverse}, frame, regionId, false)) {
            throw new ScriptingError("invalid_settings", "The PV settings are not valid");
        }
        const {name, stokes} = stokesChoiceOf(frame, settings.stokes);

        const {widgetsStore} = this.appStore;
        while (widgetsStore.pvGeneratorWidgets.has(`${PV_GENERATOR_TYPE}-${this.nextPreviewId}`)) {
            this.nextPreviewId++;
        }
        const previewId = this.nextPreviewId++;
        const generatorId = widgetsStore.addWidget(PV_GENERATOR_TYPE, `${PV_GENERATOR_TYPE}-${previewId}`);
        const generator = generatorId ? widgetsStore.pvGeneratorWidgets.get(generatorId) : undefined;
        if (!generatorId || !generator) {
            throw new ScriptingError("request_failed", "The PV generator for the preview could not be made");
        }
        const preview: ScriptedPreview = {
            previewId,
            generatorId,
            generator,
            frame,
            regionId,
            stokes,
            settings: {width, channelRange: channelRange ? {...channelRange} : null, reverse: isReverse === true, stokes: name, previewRegionId, xyRebin, zRebin},
            hasEnded: false
        };
        this.previews.set(previewId, preview);
        return preview;
    }

    /**
     * Makes the first image of a preview, and shows it.
     *
     * @param cancelJob - cancels the job that starts the preview. It is called when the preview stops before that.
     * @throws The error of the request.
     */
    async show(preview: ScriptedPreview, cancelJob: () => void): Promise<void> {
        const {previewId, generatorId, generator, frame, regionId, stokes, settings} = preview;
        const {fileId} = frame.frameInfo;
        preview.cancelJob = cancelJob;
        let failure: unknown = new Error("the backend made no preview");
        const request = {
            fileId,
            regionId,
            width: settings.width,
            spectralRange: settings.channelRange,
            reverse: settings.reverse,
            previewRegionId: settings.previewRegionId,
            xyRebin: settings.xyRebin,
            zRebin: settings.zRebin,
            plane: planeToSend(frame, {stokes})
        };
        const isShown = await generator.startPreview(request, generatorId, err => (failure = err));
        if (!isShown) {
            throw failure;
        }
        preview.cancelJob = undefined;
        // End the preview when its image or its viewer closes.
        preview.disposeWatch = reaction(
            () => this.appStore.getFrame(fileId) !== frame || !this.appStore.previewFrames.has(previewId),
            hasGone => hasGone && this.endByUser(preview),
            {fireImmediately: true}
        );
    }

    /**
     * Returns what a script reads about a preview.
     *
     * @throws A `ScriptingError` when no preview that a script started has the ID `previewId`.
     */
    describe(previewId: number): PvPreviewDescription {
        const ended = this.endedPreviews.get(previewId);
        if (ended) {
            return ended;
        }
        const {generator, frame, regionId, settings, hasEnded} = this.previewOf(previewId);
        const {previewFrame} = generator;
        const info = previewFrame?.frameInfo.fileInfoExtended;
        return {
            previewId,
            fileId: frame.frameInfo.fileId,
            regionId,
            isRunning: !hasEnded && !!previewFrame,
            isUpdating: !hasEnded && generator.isPreviewUpdating,
            updateCount: generator.previewUpdateCount,
            width: info?.width ?? null,
            height: info?.height ?? null,
            settings: {...settings, channelRange: settings.channelRange && {...settings.channelRange}}
        };
    }

    /** Returns the previews that scripts started and have not stopped. */
    list(): PvPreviewDescription[] {
        return [...this.endedPreviews.keys(), ...this.previews.keys()].sort((a, b) => a - b).map(previewId => this.describe(previewId));
    }

    /**
     * Stops a preview, closes its viewer, removes its PV generator store, and cancels the job that starts it while the job runs.
     *
     * @throws A `ScriptingError` when no preview that a script started has the ID `previewId`.
     */
    stop(previewId: number): void {
        if (this.endedPreviews.delete(previewId)) {
            return;
        }
        const preview = this.previewOf(previewId);
        this.previews.delete(previewId);
        preview.cancelJob?.();
        this.end(preview);
    }

    /** Stops a preview whose job did not show it, and forgets it. */
    forget(preview: ScriptedPreview): void {
        this.previews.delete(preview.previewId);
        this.end(preview);
    }

    /** Ends a preview whose image or viewer is closed. A script still reads it, with `isRunning` false, until it stops it. */
    private endByUser(preview: ScriptedPreview): void {
        const {previewId} = preview;
        const description = this.describe(previewId);
        this.end(preview);
        this.previews.delete(previewId);
        this.endedPreviews.set(previewId, {...description, isRunning: false, isUpdating: false});
        if (this.endedPreviews.size > MAX_ENDED_PREVIEWS) {
            this.endedPreviews.delete(this.endedPreviews.keys().next().value as number);
        }
    }

    /** Stops a preview on the backend, closes its viewer and removes its PV generator store. */
    private end(preview: ScriptedPreview): void {
        if (preview.hasEnded) {
            return;
        }
        preview.hasEnded = true;
        preview.disposeWatch?.();
        preview.disposeWatch = undefined;
        const {previewId, generatorId, generator, frame} = preview;
        try {
            if (generator.previewFrame) {
                generator.removePreviewFrame(previewId);
            } else {
                // A preview that the backend still makes is closed by its request, because its PV generator is gone.
                this.appStore.cancelRequestingPV(frame.frameInfo.fileId, previewId);
            }
        } finally {
            // Closes the viewer too.
            this.appStore.widgetsStore.removeWidget(generatorId, PV_GENERATOR_TYPE);
        }
    }

    private previewOf(previewId: number): ScriptedPreview {
        const preview = this.previews.get(previewId);
        if (!preview) {
            throw new ScriptingError("unknown_preview", `There is no PV preview with the ID ${previewId} that a script started`);
        }
        return preview;
    }
}

/**
 * A job that starts a PV preview of a line or polyline region, without the PV generator widget. It
 * ends when the preview is first shown. The preview then follows the line until `stopPvPreview`
 * stops it. Cancelling the job stops the preview.
 */
export class PvPreviewJob extends ScriptingJob {
    @observable private resultValue: PvPreviewDescription | null = null;
    private disposeWatch: (() => void) | undefined;

    private constructor(
        id: number,
        private readonly previews: PvPreviews,
        private readonly preview: ScriptedPreview
    ) {
        super(id, "pvPreview");
        makeObservable(this);
    }

    /**
     * Starts a preview.
     *
     * @throws A `ScriptingError` when the preview cannot start.
     */
    static start(id: number, appStore: AppStore, previews: PvPreviews, fileId: number, settings: PvPreviewJobSettings): PvPreviewJob {
        const job = new PvPreviewJob(id, previews, previews.create(fileId, settings));
        void job.run(appStore);
        return job;
    }

    private async run(appStore: AppStore) {
        const {previews, preview} = this;
        this.disposeWatch = watchImage(appStore, preview.frame, (reason, message) => this.fail(reason, message));
        // A new preview becomes the active image. Keep the image that was active, as other jobs do.
        const activeImage = appStore.activeImage;
        try {
            await previews.show(preview, () => this.cancel());
        } catch (err) {
            this.failRequest(err);
            return;
        }
        if (!this.isRunning) {
            return;
        }
        if (activeImage && activeImage.type !== ImageType.PV_PREVIEW && appStore.activeImage?.type === ImageType.PV_PREVIEW) {
            appStore.setActiveImageById(activeImage.type, activeImage.store.id);
        }
        runInAction(() => (this.resultValue = previews.describe(preview.previewId)));
        this.end("done");
    }

    protected onEnd() {
        this.disposeWatch?.();
        this.disposeWatch = undefined;
        if (this.status !== "done") {
            this.previews.forget(this.preview);
        }
    }

    get progress(): number {
        return this.status === "done" ? 1 : 0;
    }

    get result(): PvPreviewDescription | null {
        return this.resultValue;
    }

    get settings() {
        const {frame, regionId, settings} = this.preview;
        return {fileId: frame.frameInfo.fileId, regionId, ...settings, channelRange: settings.channelRange && {...settings.channelRange}};
    }

    cancel() {
        this.end("cancelled");
    }
}
