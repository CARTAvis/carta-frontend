import {CARTA} from "carta-protobuf";
import {makeObservable, observable, reaction, runInAction, when} from "mobx";

import {ConnectionStatus, ImageType, RegionId} from "enums";
import {type WorkspacePlotWidgetConfig} from "models/Workspace";
import {type AppStore, PreferenceStore, PvGeneratorWidgetStore} from "stores";
import {type FrameStore, type RegionStore} from "stores/Frame";
import {PV_DEFAULT_WIDTH, pvMessageOf, pvProblemOf, requestPlaneOf} from "stores/ImageGeneration/ImageGenerationRequests";

import {ImageGenerationJobs, type PvJobSettings} from "./ImageGenerationJobs";
import {reasonOf, ScriptingError, ScriptingJob} from "./ScriptingJob";

/** How long a preview job waits for the first data of the preview to be shown, in milliseconds. */
const PREVIEW_DECODE_TIMEOUT_MS = 30000;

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
    /**
     * Whether the preview is shown. A preview of a line follows the line when the line moves. The
     * backend does not update the preview of a polyline. The preview stops when its viewer closes.
     */
    isRunning: boolean;
    /** Whether new data of the preview is on its way: from the start, or from a move of the line, until the data is shown. */
    isUpdating: boolean;
    /** How many preview images were shown, the first image included. */
    updateCount: number;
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
    /** Whether the preview was shown. Then it ends when its viewer closes. */
    wasShown: boolean;
    /** Whether the preview ended, and its PV generator store is removed. */
    hasEnded: boolean;
    /** Cancels the job that starts the preview, while it runs. */
    cancelJob?: () => void;
    disposeWatch?: () => void;
    /** The moves of the line that the preview follows. */
    updates: {
        /** Whether the preview counts the moves. It counts them after it is shown, until it ends. */
        isFollowing: boolean;
        /** How many SetRegion messages of the line were sent. The backend answers each with new data of the preview. */
        sent: number;
        /** How many of those answers came. */
        received: number;
        /** The line as the last SetRegion message sent it. A move that the region store has not sent yet differs from it. */
        sentState: string;
        /** The number of shown images when the preview ended. */
        finalUpdateCount: number;
    };
    disposeStreams?: () => void;
}

/** Returns the line as a SetRegion message sends it. */
function regionStateOf(region: RegionStore): string {
    return JSON.stringify({points: region.controlPoints.map(point => [point.x, point.y]), rotation: region.rotation});
}

/**
 * The first preview ID that a script uses. A PV generator of the GUI takes the lowest free ID, so the
 * IDs of scripts start above the IDs that the GUI uses.
 */
const FIRST_SCRIPT_PREVIEW_ID = 1000;

/**
 * The PV previews that scripts start. Each preview has a PV generator store of its own, which is not
 * in the layout. It shows the preview in a PV Preview Viewer, so that a screenshot or an export can
 * draw it. The PV generator widget does not open.
 */
export class PvPreviews {
    private readonly previews = new Map<number, ScriptedPreview>();
    /**
     * The next preview ID. An ID is never used twice, so that an answer that comes after its preview
     * ended cannot reach a newer preview.
     */
    private nextPreviewId = FIRST_SCRIPT_PREVIEW_ID;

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

        const added = this.addGenerator();
        if (!added) {
            throw new ScriptingError("request_failed", "The PV generator for the preview could not be made");
        }
        const {previewId, generatorId, generator} = added;
        // A workspace saves the preview with this request, and a restore makes the preview again with it.
        generator.setPreviewRequest({
            fileId,
            regionId: settings.regionId,
            width,
            spectralRange: channelRange ? {min: channelRange.min, max: channelRange.max} : null,
            reverse: isReverse === true,
            previewRegionId,
            xyRebin,
            zRebin,
            plane: requestPlaneOf(frame)
        });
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
            settings: {width, channelRange: channelRange ? {min: channelRange.min, max: channelRange.max} : null, reverse: isReverse === true, previewRegionId, xyRebin, zRebin},
            wasShown: false,
            hasEnded: false,
            updates: observable({isFollowing: false, sent: 0, received: 0, sentState: "", finalUpdateCount: 0})
        };
        this.keep(preview);
        return {preview, message};
    }

    /**
     * Makes the PV generator stores of the previews that scripts started before the workspace was
     * saved. The saved layout does not have them. The restore then makes the previews again as it
     * does for a PV generator widget. A preview that is made again gets a new ID, and scripts can
     * list and stop it.
     *
     * @returns a function to call after the restore asked for the previews. It removes the stores of
     *          the previews that were not made again.
     */
    restoreGenerators(plotWidgets: Record<string, WorkspacePlotWidgetConfig> | undefined): () => void {
        const openIds = new Set(Array.from(this.appStore.widgetsStore.pvGeneratorWidgets.values()).map(generator => generator.widgetId));
        const pending: {generatorId: string; generator: PvGeneratorWidgetStore; stopWaiting: () => void}[] = [];
        Object.entries(plotWidgets ?? {}).forEach(([widgetId, config]) => {
            const isOfScript = Number(new RegExp(`^${PV_GENERATOR_TYPE}-(\\d+)`).exec(widgetId)?.[1]) >= FIRST_SCRIPT_PREVIEW_ID;
            if (!isOfScript || openIds.has(widgetId) || config?.type !== PV_GENERATOR_TYPE || !config.preview?.request) {
                return;
            }
            const added = this.addGenerator(widgetId);
            if (added) {
                // The preview can also come after the restore stopped waiting for it.
                const stopWaiting = when(
                    () => !!added.generator.previewFrame,
                    () => this.adopt(added)
                );
                pending.push({...added, stopWaiting});
            }
        });
        return () =>
            pending
                .filter(({generatorId, generator}) => !generator.previewFrame && this.appStore.widgetsStore.pvGeneratorWidgets.get(generatorId) === generator)
                .forEach(({generatorId, stopWaiting}) => {
                    stopWaiting();
                    this.appStore.widgetsStore.removeWidget(generatorId, PV_GENERATOR_TYPE);
                });
    }

    /**
     * Adds a PV generator store that is not in the layout, with a preview ID that was never used.
     *
     * @param widgetId - the own ID of the widget in the workspace that is restored.
     */
    private addGenerator(widgetId?: string): {previewId: number; generatorId: string; generator: PvGeneratorWidgetStore} | undefined {
        const {widgetsStore} = this.appStore;
        while (widgetsStore.pvGeneratorWidgets.has(`${PV_GENERATOR_TYPE}-${this.nextPreviewId}`)) {
            this.nextPreviewId++;
        }
        const previewId = this.nextPreviewId++;
        const newId = `${PV_GENERATOR_TYPE}-${previewId}`;
        const generatorId = widgetId === undefined ? widgetsStore.addWidget(PV_GENERATOR_TYPE, newId) : widgetsStore.addWidget(PV_GENERATOR_TYPE, newId, {widgetId}, "workspace");
        const generator = generatorId ? widgetsStore.pvGeneratorWidgets.get(generatorId) : undefined;
        return generatorId && generator ? {previewId, generatorId, generator} : undefined;
    }

    /** Lets scripts read and stop a preview that a restored workspace made again. */
    private adopt({previewId, generatorId, generator}: {previewId: number; generatorId: string; generator: PvGeneratorWidgetStore}): void {
        const request = generator.sentPreviewRequest;
        const frame = request && this.appStore.getFrame(request.fileId);
        if (!request || !frame) {
            return;
        }
        const {regionId, width, spectralRange, reverse: isReverse, previewRegionId, xyRebin, zRebin} = request;
        this.keep({
            previewId,
            generatorId,
            generator,
            frame,
            regionId,
            settings: {width, channelRange: spectralRange ? {...spectralRange} : null, reverse: isReverse, previewRegionId, xyRebin, zRebin},
            wasShown: false,
            hasEnded: false,
            updates: observable({isFollowing: false, sent: 0, received: 0, sentState: "", finalUpdateCount: 0})
        });
        this.shown(previewId);
    }

    /** Keeps a preview for scripts, and ends it when its image or its viewer closes. */
    private keep(preview: ScriptedPreview): void {
        const {previewId, frame} = preview;
        const fileId = frame.frameInfo.fileId;
        this.previews.set(previewId, preview);
        // End the preview when its image closes, or when its viewer closes after it was shown. Read the
        // preview frames first. `wasShown` is not observable, so the watch must track the map already.
        preview.disposeWatch = reaction(
            () => this.appStore.getFrame(fileId) !== frame || (!this.appStore.previewFrames.has(previewId) && preview.wasShown),
            hasGone => {
                if (hasGone) {
                    this.end(preview);
                }
            }
        );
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
            isRunning: !preview.hasEnded && !!previewFrame && this.appStore.previewFrames.get(previewId) === previewFrame,
            isUpdating: this.isPreviewUpdating(preview),
            updateCount: previewFrame?.previewUpdateCount ?? preview.updates.finalUpdateCount,
            width: info?.width ?? null,
            height: info?.height ?? null,
            settings: {...preview.settings, channelRange: preview.settings.channelRange ? {...preview.settings.channelRange} : null}
        };
    }

    /** Returns whether the data of a preview is on its way. A preview that a script stopped is not. */
    isUpdating(previewId: number): boolean {
        return this.previews.has(previewId) && this.describe(previewId).isUpdating;
    }

    /** Returns whether the data of any preview that a script started is on its way. */
    isAnyUpdating(): boolean {
        return Array.from(this.previews.values()).some(preview => this.isPreviewUpdating(preview));
    }

    /** Returns the previews that scripts started and have not stopped. */
    list(): PvPreviewDescription[] {
        return Array.from(this.previews.keys())
            .sort((a, b) => a - b)
            .map(previewId => this.describe(previewId));
    }

    /**
     * Stops a preview on the backend, closes its viewer, removes its PV generator store, and cancels
     * the job that starts it while the job runs.
     *
     * @throws A `ScriptingError` when no preview that a script started has the ID `previewId`.
     */
    stop(previewId: number): void {
        const preview = this.previewOf(previewId);
        this.previews.delete(previewId);
        preview.cancelJob?.();
        this.end(preview);
    }

    /** Forgets a preview whose job did not show it, after it ends. */
    forget(previewId: number): void {
        const preview = this.previews.get(previewId);
        if (preview) {
            this.previews.delete(previewId);
            this.end(preview);
        }
    }

    /** Marks that a preview is shown. */
    shown(previewId: number): void {
        const preview = this.previews.get(previewId);
        if (preview) {
            preview.wasShown = true;
            preview.cancelJob = undefined;
            this.followLine(preview);
        }
    }

    /** Lets the job that starts a preview be cancelled when the preview stops. */
    setJobCanceller(previewId: number, cancelJob: () => void): void {
        const preview = this.previews.get(previewId);
        if (preview) {
            preview.cancelJob = cancelJob;
        }
    }

    /** Returns whether a preview ended, or was never started by a script. */
    hasEnded(previewId: number): boolean {
        return this.previews.get(previewId)?.hasEnded ?? true;
    }

    /**
     * Stops a preview on the backend, closes its viewer and removes its PV generator store. A script
     * still reads a preview that ended by itself, with `isRunning` false, until it stops it.
     */
    private end(preview: ScriptedPreview): void {
        if (preview.hasEnded) {
            return;
        }
        preview.hasEnded = true;
        preview.disposeWatch?.();
        preview.disposeWatch = undefined;
        preview.disposeStreams?.();
        preview.disposeStreams = undefined;
        const {previewId, generator, frame, updates} = preview;
        // Nothing waits for data of a preview that ended.
        runInAction(() => {
            updates.isFollowing = false;
            updates.received = updates.sent;
            updates.finalUpdateCount = generator.previewFrame?.previewUpdateCount ?? updates.finalUpdateCount;
        });
        if (generator.previewFrame) {
            generator.removePreviewFrame(previewId);
        } else if (frame.isRequestingPV && this.appStore.getFrame(frame.frameInfo.fileId) === frame) {
            this.appStore.cancelRequestingPV(frame.frameInfo.fileId, previewId);
        }
        // Closes the viewer too.
        this.appStore.widgetsStore.removeWidget(preview.generatorId, PV_GENERATOR_TYPE);
    }

    /**
     * Counts the moves of the line of a shown preview, and the data that the backend sends for them.
     * Moves before the preview is shown are not counted. The backend may answer them before or after.
     */
    private followLine(preview: ScriptedPreview): void {
        const region = preview.frame.getRegion(preview.regionId);
        if (preview.hasEnded || region?.regionType !== CARTA.RegionType.LINE) {
            return;
        }
        const {backendService} = this.appStore;
        const fileId = preview.frame.frameInfo.fileId;
        const {updates} = preview;
        // A request that the backend refuses gets no data.
        const drop = () => runInAction(() => updates.sent > updates.received && updates.sent--);
        runInAction(() => {
            updates.isFollowing = true;
            updates.sentState = regionStateOf(region);
        });
        const sent = backendService.setRegionStream.subscribe(message => {
            if (message.fileId !== fileId || message.regionId !== preview.regionId) {
                return;
            }
            runInAction(() => {
                updates.sent++;
                updates.sentState = regionStateOf(region);
            });
            message.response.then(ack => !ack.success && drop(), drop);
        });
        const received = backendService.pvPreviewStream.subscribe(data => {
            // Data for a move before the preview was shown is not counted.
            if (data.previewId === preview.previewId && updates.received < updates.sent) {
                runInAction(() => updates.received++);
            }
        });
        preview.disposeStreams = () => {
            sent.unsubscribe();
            received.unsubscribe();
        };
    }

    /**
     * Returns whether data of a preview is on its way. Before the preview is shown, that is the first
     * data. After that, it is the data for a move of the line, from the move until the data is shown.
     */
    private isPreviewUpdating(preview: ScriptedPreview): boolean {
        const {updates} = preview;
        const previewFrame = preview.generator.previewFrame;
        if (preview.hasEnded || !updates.isFollowing) {
            return !preview.hasEnded && (!!previewFrame?.isUpdatingPreview || (!previewFrame && preview.frame.isRequestingPV));
        }
        if (previewFrame?.isUpdatingPreview) {
            return true;
        }
        // A move that cannot be sent gets no data: the line was deleted or is not valid, or the connection is lost.
        const region = preview.frame.getRegion(preview.regionId);
        if (!region || !region.isValid || this.appStore.backendService.connectionStatus !== ConnectionStatus.ACTIVE) {
            return false;
        }
        return updates.received < updates.sent || regionStateOf(region) !== updates.sentState;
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
    @observable.ref private resultValue: PvPreviewDescription | null = null;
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
        this.previews.setJobCanceller(this.previewId, () => this.cancel());
        const fileId = frame.frameInfo.fileId;
        const disposers = [
            reaction(
                () => appStore.backendService.connectionStatus === ConnectionStatus.ACTIVE,
                isConnected => !isConnected && this.end("failed", "the connection to the backend was lost", "connection_lost"),
                {fireImmediately: true}
            ),
            reaction(
                () => appStore.getFrame(fileId) === frame,
                isOpen => !isOpen && this.end("failed", `image ${fileId} was closed`, "image_closed"),
                {fireImmediately: true}
            )
        ];
        this.disposeWatch = () => disposers.forEach(dispose => dispose());
        if (!this.isRunning) {
            // A watch ended the job at once, before the watch could be kept.
            this.disposeWatch();
            return;
        }
        try {
            // A new preview becomes the active image. Keep the image that was active, as other jobs do.
            const activeImage = appStore.activeImage;
            frame.resetPvRequestState();
            frame.setIsRequestingPV(true);
            // A flow is typed as the generator that it was written as, but it returns a promise.
            await (appStore.requestPreviewPV(message, frame, generatorId) as unknown as Promise<void>);
            if (!this.isRunning) {
                // The job ended before the backend answered. Its PV generator is gone, so nothing shows a
                // preview that the backend still made. Ask the backend to stop it. A preview ID is never
                // used twice, so this cannot stop another preview.
                appStore.backendService.closePvPreview(this.previewId);
                return;
            }
            if (!this.previews.describe(this.previewId).isRunning) {
                this.end("failed", "the backend made no preview", "request_failed");
                return;
            }
            // The data of the preview is decompressed in a worker before it is shown.
            try {
                await when(() => !this.isRunning || !this.previews.describe(this.previewId).isUpdating, {timeout: PREVIEW_DECODE_TIMEOUT_MS});
            } catch {
                // The preview is shown, even if its first data took too long.
            }
            if (!this.isRunning) {
                return;
            }
            if (activeImage && activeImage.type !== ImageType.PV_PREVIEW && appStore.activeImage?.type === ImageType.PV_PREVIEW) {
                appStore.setActiveImageById(activeImage.type, activeImage.store.id);
            }
            this.previews.shown(this.previewId);
            const description = this.previews.describe(this.previewId);
            runInAction(() => {
                this.resultValue = description;
            });
            this.end("done");
        } catch (err) {
            this.end("failed", reasonOf(err), "request_failed");
        }
    }

    protected onEnd() {
        this.disposeWatch?.();
        this.disposeWatch = undefined;
        if (this.status !== "done") {
            this.previews.forget(this.previewId);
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
