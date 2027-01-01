import {CARTA} from "carta-protobuf";
import {action, computed, makeObservable, observable} from "mobx";

import {RegionId} from "enums";
import {MOMENT_TEXT} from "models";
import {type AppStore, PreferenceStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {planeToSend} from "stores/ImageGeneration/CalculationInput";
import {calculationInputOf, ImageRequestCancelledError, momentMessageOf, momentProblemOf, PV_DEFAULT_WIDTH, pvMessageOf, pvProblemOf} from "stores/ImageGeneration/ImageGenerationRequests";

import {finiteOrNull, isAnalysisRegion, openFrameOf, type ScriptingShape, scriptingShapeOf, stokesChoiceOf} from "./AnalysisJobs";
import {channelParameterOf, channelRangeOf, type ChannelSettings} from "./ChannelRange";
import {axisIndicesOf} from "./ImageAxes";
import {watchImage} from "./JobWatch";
import {ScriptingError, type ScriptingErrorReason, ScriptingJob} from "./ScriptingJob";

/** The kind of images that a job makes. */
export type ImageGenerationJobKind = "moment" | "pv";

/** The settings of a job that makes moment images. */
export interface MomentJobSettings extends ChannelSettings {
    moments: CARTA.Moment[];
    /** The closed region that the moments are made over. The default is the whole image. */
    regionId?: number;
    /** How the pixel range masks the cube. The default is no mask. */
    mask?: CARTA.MomentMask;
    /** The pixel range of the mask. It is needed when `mask` is not `None`. */
    pixelRange?: {min: number; max: number};
    /** The Stokes parameter, such as "I" or "Ptotal". The default is the one that the image shows. */
    stokes?: string;
    /** Whether to keep the moment images made before. The default is false, as in the GUI. */
    keep?: boolean;
}

/** The settings of a job that makes a PV image. */
export interface PvJobSettings extends ChannelSettings {
    /** The line or polyline region that the cut follows. */
    regionId: number;
    /** How many pixels wide the cut is averaged over. The default is 3, as in the GUI. */
    width?: number;
    /**
     * Whether the position axis is drawn vertically. The default follows the user preference that
     * the PV generator of the GUI also starts with.
     */
    reverse?: boolean;
    /** The Stokes parameter, such as "I" or "Ptotal". The default is the one that the image shows. */
    stokes?: string;
    /** Whether to keep the PV images made before. The default is false, as in the GUI. */
    keep?: boolean;
}

/** A channel range as channel indices, with the smaller index first. */
interface ChannelRange {
    min: number;
    max: number;
}

/** The settings that a moment job used, after the defaults are filled in. */
export interface MomentJobRequest {
    /** The file ID of the image that the moments are made of. */
    fileId: number;
    /** The region that the moments are made over. It is -1 for the whole image. */
    regionId: number;
    /** The moments that the job makes. */
    moments: CARTA.Moment[];
    /** The first and last channel that the job uses. */
    channelRange: ChannelRange;
    /** How the pixel range masks the cube. */
    mask: CARTA.MomentMask;
    /** The pixel range of the mask. */
    pixelRange: {min: number; max: number};
    /** The Stokes parameter, or null when the image does not name it. */
    stokes: string | null;
    /** The place on each axis that the image did not use, by the name of the axis. */
    axisIndices: Record<string, number>;
    /** The shape of the region when the job started. It is null for the whole image. */
    shape: Required<ScriptingShape> | null;
    /** The rest frequency in Hz. It is null when the job left it to the image. */
    restFreq: number | null;
    /** Whether the job keeps the moment images made before. */
    keep: boolean;
}

/** The settings that a PV job used, after the defaults are filled in. */
export interface PvJobRequest {
    /** The file ID of the image that the PV image is made of. */
    fileId: number;
    /** The line or polyline region that the cut follows. */
    regionId: number;
    /** How many pixels wide the cut is averaged over. */
    width: number;
    /** The first and last channel that the job uses. It is null when the job uses all channels. */
    channelRange: ChannelRange | null;
    /** Whether the position axis is drawn vertically. */
    reverse: boolean;
    /** The Stokes parameter, or null when the image does not name it. */
    stokes: string | null;
    /** The place on each axis that the image did not use, by the name of the axis. */
    axisIndices: Record<string, number>;
    /** The shape of the region when the job started. It is null for the whole image. */
    shape: Required<ScriptingShape> | null;
    /** Whether the job keeps the PV images made before. */
    keep: boolean;
}

/** What a moment or PV job made. */
export interface ImageGenerationResult {
    /** The images that the job made. For a moment image, `moment` is the moment that it shows. */
    images: {fileId: number; moment?: CARTA.Moment}[];
    /** The moments that have no image, although others have one. Only for moment jobs. */
    failedMoments?: {moment: CARTA.Moment; error: string; code: string}[];
    /**
     * Whether the image is still busy with the job. After a cancel it stays true until the backend
     * has stopped. Another job of the same kind can start on the image only when it is false.
     */
    isImageBusy: boolean;
}

/** Returns a copy, so that a script cannot change the settings that the job keeps. */
function copyOf<T extends MomentJobRequest | PvJobRequest>(request: T): T {
    return JSON.parse(JSON.stringify(request));
}

export class ImageGenerationJob extends ScriptingJob {
    /** The file IDs of the images that the job made, and their moments. */
    @observable.ref images: ImageGenerationResult["images"] = [];
    private failedMoments: NonNullable<ImageGenerationResult["failedMoments"]> = [];
    /**
     * Whether the request that makes the images has been sent and has not ended yet. While it is
     * true, cancelling the job also cancels the backend request.
     */
    isRequesting = false;
    /** Whether the image is still busy with the job. It becomes false when the request state is cleared. */
    private isBusy = true;
    /** The file ID of the image that the job makes images of. */
    readonly fileId: number;
    /**
     * The image that the job makes images of. It is dropped when the job has ended and the image is
     * no longer busy with it, so that a job does not keep a closed image.
     */
    private source: FrameStore | undefined;

    constructor(
        id: number,
        readonly kind: ImageGenerationJobKind,
        frame: FrameStore,
        readonly request: MomentJobRequest | PvJobRequest,
        private readonly cancelRequest: (job: ImageGenerationJob) => void
    ) {
        super(id, kind);
        this.fileId = frame.frameInfo.fileId;
        this.source = frame;
        makeObservable(this);
    }

    /** The image of the job, until the job has ended and the image is no longer busy with it. */
    get frame(): FrameStore | undefined {
        return this.source;
    }

    get isImageBusy(): boolean {
        return this.isBusy;
    }

    /** Marks the image as no longer busy with the job. Clear the request state of the image first. */
    setImageIdle() {
        this.isBusy = false;
        this.dropSourceWhenDone();
    }

    private dropSourceWhenDone() {
        if (!this.isRunning && !this.isBusy) {
            this.source = undefined;
        }
    }

    protected onEnd() {
        if (this.isRequesting && this.status !== "done") {
            this.cancelRequest(this);
        }
        this.dropSourceWhenDone();
    }

    @computed get progress(): number {
        if (this.status === "done") {
            return 1;
        }
        if (this.status !== "running" || !this.isRequesting) {
            return 0;
        }
        return (this.kind === "moment" ? this.source?.requestingMomentsProgress : this.source?.requestingPVProgress) ?? 0;
    }

    get result(): ImageGenerationResult {
        return {
            images: this.images.map(image => ({...image})),
            ...(this.kind === "moment" ? {failedMoments: this.failedMoments.map(failed => ({...failed}))} : {}),
            isImageBusy: this.isImageBusy
        };
    }

    get settings(): MomentJobRequest | PvJobRequest {
        return copyOf(this.request);
    }

    cancel() {
        this.end("cancelled");
    }

    /** Keeps what the answer of the backend says about the images. */
    noteAnswer(answer: CARTA.MomentCalculationAck.$Properties | CARTA.PvCalculationAck.$Properties) {
        this.notes.push(...(answer.outcome?.notes ?? []));
        for (const {output, outcome} of "images" in answer ? (answer.images ?? []) : []) {
            const moment = output?.moment as CARTA.Moment;
            const name = MOMENT_TEXT.get(moment)?.text ?? "Moment";
            if (outcome?.code) {
                this.failedMoments.push({moment, error: outcome.message ?? "", code: CARTA.ErrorCode[outcome.code]});
                this.notes.push(`${name}: ${outcome.message}`);
            }
            this.notes.push(...(outcome?.notes ?? []).map(note => `${name}: ${note}`));
        }
    }

    /** Ends a running job with the images that it made. */
    @action finish(images: FrameStore[]) {
        if (this.isRunning) {
            this.images = images.map(image => (this.kind === "moment" ? {fileId: image.frameInfo.fileId, moment: image.generation?.moment} : {fileId: image.frameInfo.fileId}));
            this.end("done");
        }
    }

    /** Clears the request state of the image, so that the progress dialog of the GUI closes. */
    resetFrameRequestState() {
        if (this.kind === "moment") {
            this.source?.resetMomentRequestState();
        } else {
            this.source?.resetPvRequestState();
            this.source?.setIsRequestPVCancelling(false);
        }
    }
}

/**
 * Starts and runs the jobs that make moment images and PV images for scripts. `ScriptingStore`
 * keeps the jobs, together with the other kinds of jobs. An ended job keeps only the file IDs of its images.
 */
export class ImageGenerationJobs {
    /**
     * @param newId - gives the ID of a new job.
     * @param add - adds a new job to the jobs of the scripts.
     * @param jobs - returns the jobs of the scripts.
     */
    constructor(
        private readonly appStore: AppStore,
        private readonly newId: () => number,
        private readonly add: (job: ImageGenerationJob) => void,
        private readonly jobs: () => Iterable<ScriptingJob>
    ) {}

    /** @throws A `ScriptingError` when the settings are not an object. */
    private static checkSettingsGiven(settings: unknown, kind: string) {
        if (!settings || typeof settings !== "object") {
            throw new ScriptingError("invalid_settings", `Give the ${kind} settings as an object`, "settings");
        }
    }

    /**
     * @param parameter - the argument that has the problem, when it is not the image.
     * @throws A `ScriptingError` for a problem of the image or the settings.
     */
    private static refuse(frame: FrameStore, problem: string | undefined, parameter: string) {
        if (problem) {
            throw frame.isSpectralAxisNonlinear || frame.numChannels <= 1 ? new ScriptingError("not_a_cube", problem) : new ScriptingError("invalid_settings", problem, parameter);
        }
    }

    /**
     * Starts a job that makes moment images of the image with the file ID `fileId`.
     *
     * @throws A `ScriptingError` when a workspace is loading, when the image is not open, when an
     *         animation plays, when the image already makes moment images, when `momentProblemOf`
     *         finds a problem, or when the settings are not valid.
     */
    startMoments = (fileId: number, settings: MomentJobSettings): ImageGenerationJob => {
        const frame = this.idleFrame(fileId, "moment");
        ImageGenerationJobs.checkSettingsGiven(settings, "moment");
        const regionId = settings.regionId ?? RegionId.IMAGE;
        if (regionId !== RegionId.IMAGE && !isAnalysisRegion(frame.getRegion(regionId))) {
            throw new ScriptingError("unsupported_region", `Image ${fileId} has no closed region with the ID ${regionId}`, frame.getRegion(regionId) ? "settings.regionId" : undefined);
        }
        const moments = settings.moments;
        ImageGenerationJobs.refuse(frame, momentProblemOf(frame, Array.isArray(moments) ? moments : undefined), "settings.moments");
        const channelRange = channelRangeOf(frame, settings) ?? {min: 0, max: Math.max(frame.numChannels - 1, 0)};
        const mask = settings.mask ?? CARTA.MomentMask.None;
        if (mask !== CARTA.MomentMask.None && !settings.pixelRange) {
            throw new ScriptingError("invalid_settings", "Give the pixel range of the mask", "settings.pixelRange");
        }
        const givenPixelRange = settings.pixelRange ?? {min: 0, max: 0};
        const pixelRange = {min: Math.min(givenPixelRange.min, givenPixelRange.max), max: Math.max(givenPixelRange.min, givenPixelRange.max)};
        const shouldKeep = settings.keep ?? false;
        const {name, stokes} = stokesChoiceOf(frame, settings.stokes);
        const message = momentMessageOf({moments, channelRange, mask, pixelRange}, frame, regionId, shouldKeep);
        if (!message) {
            throw new ScriptingError("invalid_settings", "The moment settings are not valid");
        }
        const input = calculationInputOf(frame, regionId, {plane: planeToSend(frame, {stokes})});
        const job = this.addJob("moment", frame, {
            fileId,
            regionId,
            moments: [...moments],
            channelRange,
            mask,
            pixelRange,
            stokes: name,
            axisIndices: axisIndicesOf(frame),
            shape: scriptingShapeOf(input.region),
            restFreq: finiteOrNull(message.restFreq),
            keep: shouldKeep
        });
        frame.resetMomentRequestState();
        frame.setIsRequestingMoments(true);
        const options = {isStillWanted: () => job.isRunning, shouldThrow: true, input, onAnswer: job.noteAnswer.bind(job)};
        void this.run(job, async () => {
            const made = this.appStore.requestMoment(message, frame, options) as unknown as Promise<FrameStore[] | undefined>;
            return (await made) ?? [];
        });
        return job;
    };

    /**
     * Starts a job that makes a PV image of the image with the file ID `fileId`.
     *
     * @throws A `ScriptingError` when a workspace is loading, when the image is not open, when an
     *         animation plays, when the image already makes a PV image, when `pvProblemOf` finds a
     *         problem, or when the settings are not valid.
     */
    startPv = (fileId: number, settings: PvJobSettings): ImageGenerationJob => {
        const frame = this.idleFrame(fileId, "pv");
        ImageGenerationJobs.checkSettingsGiven(settings, "PV");
        const {regionId} = settings;
        const regionType = frame.getRegion(regionId)?.regionType;
        if (regionType !== CARTA.RegionType.LINE && regionType !== CARTA.RegionType.POLYLINE) {
            throw new ScriptingError("unsupported_region", `Image ${fileId} has no line or polyline region with the ID ${regionId}`, regionType === undefined ? undefined : "settings.regionId");
        }
        // Check the image and the line first. A nonlinear spectral axis then gives its own message,
        // and not an error about the channels.
        ImageGenerationJobs.refuse(frame, pvProblemOf(frame, regionId), "settings.regionId");
        const shouldKeep = settings.keep ?? false;
        const channelRange = channelRangeOf(frame, settings);
        ImageGenerationJobs.refuse(frame, channelRange && pvProblemOf(frame, regionId, channelRange), channelParameterOf(settings));
        const width = settings.width ?? PV_DEFAULT_WIDTH;
        const isReverse = settings.reverse ?? PreferenceStore.Instance.isPVAxesOrderReverse;
        const {name, stokes} = stokesChoiceOf(frame, settings.stokes);
        const message = pvMessageOf({width, channelRange, reverse: isReverse}, frame, regionId, shouldKeep);
        if (!message) {
            throw new ScriptingError("invalid_settings", "The PV settings are not valid");
        }
        const input = calculationInputOf(frame, regionId, {plane: planeToSend(frame, {stokes})});
        const job = this.addJob("pv", frame, {
            fileId,
            regionId,
            width,
            channelRange: channelRange ?? null,
            reverse: isReverse === true,
            stokes: name,
            axisIndices: axisIndicesOf(frame),
            shape: scriptingShapeOf(input.region),
            keep: shouldKeep
        });
        frame.resetPvRequestState();
        frame.setIsRequestingPV(true);
        const options = {isStillWanted: () => job.isRunning, shouldThrow: true, input, onAnswer: job.noteAnswer.bind(job)};
        void this.run(job, async () => {
            const made = this.appStore.requestPV(message, frame, shouldKeep, options) as unknown as Promise<FrameStore | undefined>;
            const image = await made;
            return image ? [image] : [];
        });
        return job;
    };

    /**
     * Returns the open image with the file ID `fileId`.
     *
     * @throws A `ScriptingError` when a workspace is loading, when the image is not open, when an
     *         animation plays, or when the image already makes images of the kind `kind`.
     */
    private idleFrame(fileId: number, kind: ImageGenerationJobKind): FrameStore {
        const frame = openFrameOf(this.appStore, fileId);
        if (this.appStore.animatorStore.isAnimationActive) {
            throw new ScriptingError("animation_running", "Stop the animation first");
        }
        const isBusy = Array.from(this.jobs()).some(job => job instanceof ImageGenerationJob && job.isRunning && job.kind === kind && job.frame === frame);
        if (isBusy || (kind === "moment" ? frame.isRequestingMoments : frame.isRequestingPV)) {
            throw new ScriptingError("image_busy", `Image ${fileId} already makes ${kind === "moment" ? "moment images" : "a PV image"}`);
        }
        return frame;
    }

    private addJob(kind: ImageGenerationJobKind, frame: FrameStore, request: MomentJobRequest | PvJobRequest): ImageGenerationJob {
        const job = new ImageGenerationJob(this.newId(), kind, frame, copyOf(request), ({fileId}) => {
            if (kind === "moment") {
                this.appStore.cancelRequestingMoment(fileId);
            } else {
                this.appStore.cancelRequestingPV(fileId);
            }
        });
        this.add(job);
        return job;
    }

    /**
     * Runs a job. The request has the shape of the region, so the user can change or delete the region
     * while the job runs.
     * The job fails when its image is closed, when a workspace starts to load, or when the connection
     * to the backend is lost. The job ends at once when it is stopped, also when the backend never
     * answers its request.
     * The connection is watched until the request ends, also after the job ends. No answer comes
     * when the connection is lost, or when the image closes before the backend starts the request.
     * Then this function clears the request state of the image and ends the file loading of the
     * session.
     */
    private async run(job: ImageGenerationJob, request: () => Promise<FrameStore[]>) {
        // Keep the image while the job runs. The job drops it when it ends.
        const frame = job.frame!;
        const abandonRequest = (reason: ScriptingErrorReason, message: string) => {
            const isRequestPending = job.isRequesting;
            job.fail(reason, message);
            // The backend still answers the cancel of a request when a workspace loads.
            if (isRequestPending && reason !== "workspace_loaded") {
                job.isRequesting = false;
                job.resetFrameRequestState();
                job.setImageIdle();
                this.appStore.endFileLoading();
                disposeWatch();
            }
        };
        const disposeWatch = watchImage(this.appStore, frame, abandonRequest);
        try {
            job.isRequesting = true;
            const requested = request();
            // Stop watching the connection when the request ends. The handlers also catch the error
            // of a request that ends after the job is stopped. Such a request has nothing to report.
            const onRequestEnd = () => {
                job.isRequesting = false;
                job.setImageIdle();
                disposeWatch();
            };
            requested.then(onRequestEnd, onRequestEnd);
            const images = await Promise.race([requested, job.ended.then(() => [])]);
            job.finish(images);
        } catch (err) {
            if (err instanceof ImageRequestCancelledError) {
                job.end("cancelled");
            } else {
                job.failRequest(err);
            }
        }
    }
}
