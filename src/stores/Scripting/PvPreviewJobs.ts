import {CARTA} from "carta-protobuf";
import {makeObservable, observable, reaction, runInAction, when} from "mobx";

import {ConnectionStatus, ImageType, RegionId} from "enums";
import {type AppStore, PreferenceStore, PvGeneratorWidgetStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {PV_DEFAULT_WIDTH, pvMessageOf, pvProblemOf} from "stores/ImageGeneration/ImageGenerationRequests";

import {ImageGenerationJobs, type PvJobSettings} from "./ImageGenerationJobs";
import {ScriptingError, ScriptingJob} from "./ScriptingJob";

/** The widget type of the PV generator, whose store makes and shows a preview. */
const PV_GENERATOR_TYPE = "pv-generator";

/** The settings of a PV preview: the settings of a PV job, and how the preview reads the cube. */
export interface PvPreviewSettings extends Omit<PvJobSettings, "keep"> {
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
    /** Whether the preview is shown. It follows the line when the line moves. It stops when its viewer closes. */
    isRunning: boolean;
    /** Whether new data of the preview is on its way. */
    isUpdating: boolean;
    /** The size of the preview image in pixels, or null before it is shown. */
    width: number | null;
    height: number | null;
    settings: {width: number; channelRange: {min: number; max: number} | null; reverse: boolean; previewRegionId: number; xyRebin: number; zRebin: number};
}

/** A preview that a script started, and the PV generator store that shows it. */
interface ScriptedPreview {
    previewId: number;
    generatorId: string;
    generator: PvGeneratorWidgetStore;
    frame: FrameStore;
    regionId: number;
    settings: PvPreviewDescription["settings"];
}

/**
 * The PV previews that scripts start. Each preview has a PV generator store of its own, which is not
 * in the layout. It shows the preview in a PV Preview Viewer, so that a screenshot or an export can
 * draw it. The PV generator widget does not open.
 */
export class PvPreviews {
    private readonly previews = new Map<number, ScriptedPreview>();

    constructor(private readonly appStore: AppStore) {}

    /**
     * Checks the settings, and makes the store and the request of a new preview.
     *
     * @throws A `ScriptingError` when a workspace is loading, when the image is not open or makes a
     *         PV image, or when the settings are not valid.
     */
    create(fileId: number, settings: PvPreviewSettings): {preview: ScriptedPreview; message: CARTA.PvRequest.$Properties} {
        if (this.appStore.isLoadingWorkspace) {
            throw new ScriptingError("workspace_loading", "A workspace is loading");
        }
        const frame = this.appStore.frames.find(f => f.frameInfo.fileId === fileId);
        if (!frame) {
            throw new ScriptingError("image_not_open", `No image with the file ID ${fileId} is open`);
        }
        if (!settings || typeof settings !== "object") {
            throw new ScriptingError("invalid_settings", "Give the PV preview settings as an object");
        }
        if (frame.isRequestingPV) {
            throw new ScriptingError("image_busy", `Image ${fileId} is making a PV image or a PV preview`);
        }
        const regionType = frame.getRegion(settings.regionId)?.regionType;
        if (regionType !== CARTA.RegionType.LINE && regionType !== CARTA.RegionType.POLYLINE) {
            throw new ScriptingError("unsupported_region", `Image ${fileId} has no line or polyline region with the ID ${settings.regionId}`);
        }
        const imageProblem = pvProblemOf(frame, settings.regionId);
        if (imageProblem) {
            throw new ScriptingError("invalid_settings", imageProblem);
        }
        const channelRange = ImageGenerationJobs.channelRangeOf(frame, settings);
        const rangeProblem = channelRange && pvProblemOf(frame, settings.regionId, channelRange);
        if (rangeProblem) {
            throw new ScriptingError("invalid_settings", rangeProblem);
        }
        const previewRegionId = settings.previewRegionId ?? RegionId.IMAGE;
        if (previewRegionId !== RegionId.IMAGE && frame.getRegion(previewRegionId)?.regionType !== CARTA.RegionType.RECTANGLE) {
            throw new ScriptingError("unsupported_region", `Image ${fileId} has no rectangle region with the ID ${previewRegionId}`);
        }
        const xyRebin = settings.xyRebin ?? 1;
        const zRebin = settings.zRebin ?? 1;
        if (!Number.isInteger(xyRebin) || xyRebin < 1 || !Number.isInteger(zRebin) || zRebin < 1) {
            throw new ScriptingError("invalid_settings", "xyRebin and zRebin must be whole numbers of at least 1");
        }
        const depth = frame.frameInfo.fileInfoExtended?.depth ?? 1;
        const cubeSize = PvGeneratorWidgetStore.estimateCubeSize(frame, channelRange?.min ?? 0, channelRange?.max ?? depth - 1, previewRegionId, xyRebin, zRebin);
        const sizeLimit = PreferenceStore.Instance.pvPreviewCubeSizeLimit;
        if ((cubeSize ?? 0) > sizeLimit) {
            throw new ScriptingError("invalid_settings", `The preview would read ${cubeSize} GB, more than the limit of ${sizeLimit} GB in the preferences. Use a rectangle region, fewer channels or more rebinning`);
        }
        const width = settings.width ?? PV_DEFAULT_WIDTH;
        const isReverse = settings.reverse ?? PreferenceStore.Instance.isPVAxesOrderReverse;
        const message = pvMessageOf({width, channelRange, reverse: isReverse}, frame, settings.regionId, false);
        if (!message) {
            throw new ScriptingError("invalid_settings", "The PV settings are not valid");
        }

        const generatorId = this.appStore.widgetsStore.addWidget(PV_GENERATOR_TYPE);
        const generator = generatorId ? this.appStore.widgetsStore.pvGeneratorWidgets.get(generatorId) : undefined;
        if (!generatorId || !generator) {
            throw new ScriptingError("request_failed", "The PV generator for the preview could not be made");
        }
        const previewId = parseInt(generatorId.split("-")[2]);
        message.previewSettings = {
            previewId,
            regionId: previewRegionId,
            rebinXy: xyRebin,
            rebinZ: zRebin,
            imageCompressionQuality: PreferenceStore.Instance.imageCompressionQuality ?? 11,
            animationCompressionQuality: PreferenceStore.Instance.animationCompressionQuality ?? 9,
            compressionType: CARTA.CompressionType.ZFP
        };
        const preview: ScriptedPreview = {
            previewId,
            generatorId,
            generator,
            frame,
            regionId: settings.regionId,
            settings: {width, channelRange: channelRange ? {min: channelRange.min, max: channelRange.max} : null, reverse: isReverse === true, previewRegionId, xyRebin, zRebin}
        };
        this.previews.set(previewId, preview);
        return {preview, message};
    }

    /**
     * Returns what a script reads about a preview.
     *
     * @throws A `ScriptingError` when no preview that a script started has the ID `previewId`.
     */
    describe(previewId: number): PvPreviewDescription {
        const preview = this.previewOf(previewId);
        const previewFrame = preview.generator.previewFrame;
        const info = previewFrame?.frameInfo.fileInfoExtended;
        return {
            previewId,
            fileId: preview.frame.frameInfo.fileId,
            regionId: preview.regionId,
            isRunning: !!previewFrame && this.appStore.previewFrames.get(previewId) === previewFrame,
            isUpdating: !!previewFrame?.isUpdatingPreview || (!previewFrame && preview.frame.isRequestingPV),
            width: info?.width ?? null,
            height: info?.height ?? null,
            settings: {...preview.settings, channelRange: preview.settings.channelRange ? {...preview.settings.channelRange} : null}
        };
    }

    /** Returns whether the data of a preview is on its way. A preview that a script stopped is not. */
    isUpdating(previewId: number): boolean {
        return this.previews.has(previewId) && this.describe(previewId).isUpdating;
    }

    /** Returns the previews that scripts started and have not stopped. */
    list(): PvPreviewDescription[] {
        return Array.from(this.previews.keys())
            .sort((a, b) => a - b)
            .map(previewId => this.describe(previewId));
    }

    /**
     * Stops a preview on the backend, closes its viewer, and removes its PV generator store.
     *
     * @throws A `ScriptingError` when no preview that a script started has the ID `previewId`.
     */
    stop(previewId: number): void {
        const preview = this.previewOf(previewId);
        this.previews.delete(previewId);
        if (preview.frame.isRequestingPV && !preview.generator.previewFrame) {
            this.appStore.cancelRequestingPV(preview.frame.frameInfo.fileId, previewId);
        }
        if (preview.generator.previewFrame) {
            preview.generator.removePreviewFrame(previewId);
        }
        // Closes the viewer too.
        this.appStore.widgetsStore.removeWidget(preview.generatorId, PV_GENERATOR_TYPE);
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
        readonly previewId: number,
        private readonly requestSettings: PvPreviewDescription["settings"] & {fileId: number; regionId: number}
    ) {
        super(id, "pvPreview");
        makeObservable(this);
    }

    /**
     * Starts a preview.
     *
     * @throws A `ScriptingError` when the preview cannot start.
     */
    static start(id: number, appStore: AppStore, previews: PvPreviews, fileId: number, settings: PvPreviewSettings): PvPreviewJob {
        const {preview, message} = previews.create(fileId, settings);
        const job = new PvPreviewJob(id, previews, preview.previewId, {fileId, regionId: preview.regionId, ...preview.settings});
        void job.run(appStore, preview.frame, preview.generatorId, message);
        return job;
    }

    private async run(appStore: AppStore, frame: FrameStore, generatorId: string, message: CARTA.PvRequest.$Properties) {
        this.disposeWatch = reaction(
            () => appStore.backendService.connectionStatus === ConnectionStatus.ACTIVE,
            isConnected => {
                if (!isConnected) {
                    this.end("failed", "the connection to the backend was lost", "connection_lost");
                }
            },
            {fireImmediately: true}
        );
        if (!this.isRunning) {
            return;
        }
        // A new preview becomes the active image. Keep the image that was active, as other jobs do.
        const activeImage = appStore.activeImage;
        frame.resetPvRequestState();
        frame.setIsRequestingPV(true);
        // A flow is typed as the generator that it was written as, but it returns a promise.
        await (appStore.requestPreviewPV(message, frame, generatorId) as unknown as Promise<void>);
        if (!this.isRunning) {
            // The job was stopped before the backend answered. Its PV generator is gone, so nothing shows a
            // preview that the backend still made. Ask the backend to stop it.
            appStore.backendService.closePvPreview(this.previewId);
            return;
        }
        if (!appStore.getFrame(frame.frameInfo.fileId)) {
            this.end("failed", `image ${frame.frameInfo.fileId} was closed`, "image_closed");
            return;
        }
        if (!this.previews.describe(this.previewId).isRunning) {
            this.end("failed", "the backend made no preview", "request_failed");
            return;
        }
        // The data of the preview is decompressed in a worker before it is shown.
        await when(() => !this.isRunning || !this.previews.isUpdating(this.previewId));
        if (!this.isRunning) {
            return;
        }
        const description = this.previews.describe(this.previewId);
        if (activeImage && activeImage.type !== ImageType.PV_PREVIEW && appStore.activeImage?.type === ImageType.PV_PREVIEW) {
            appStore.setActiveImageById(activeImage.type, activeImage.store.id);
        }
        runInAction(() => {
            this.resultValue = description;
        });
        this.end("done");
    }

    protected onEnd() {
        this.disposeWatch?.();
        this.disposeWatch = undefined;
        if (this.status !== "done") {
            try {
                this.previews.stop(this.previewId);
            } catch {
                // A preview that a script stopped is gone already.
            }
        }
    }

    get progress(): number {
        return this.status === "done" ? 1 : 0;
    }

    get result(): PvPreviewDescription | null {
        return this.resultValue;
    }

    get settings() {
        return {...this.requestSettings, channelRange: this.requestSettings.channelRange ? {...this.requestSettings.channelRange} : null};
    }

    cancel() {
        this.end("cancelled");
    }
}
