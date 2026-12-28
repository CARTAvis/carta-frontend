import {CARTA} from "carta-protobuf";
import {action, comparer, computed, makeObservable, observable, reaction} from "mobx";

import {ConnectionStatus, RegionId, type SpectralSystem, SpectralType, type SpectralUnit} from "enums";
import {type AppStore, PreferenceStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {ImageRequestCancelledError, momentMessageOf, momentProblemOf, PV_DEFAULT_WIDTH, pvMessageOf, pvProblemOf, requestPlaneOf, waitForRegionData} from "stores/ImageGeneration/ImageGenerationRequests";

/** The kind of images that a job makes. */
export type ImageGenerationJobKind = "moment" | "pv";

/** The status of a job. Only a running job changes its status. */
export type ImageGenerationJobStatus = "running" | "done" | "failed" | "cancelled";

/** A channel range, given as spectral values. */
export interface SpectralRangeSettings {
    min: number;
    max: number;
    /** The spectral type of the values. The default is the type that the image shows. */
    type?: SpectralType;
    /**
     * The unit of the values. The default is the unit that the image shows, when `type` is the type
     * that the image shows. Otherwise the default is the first unit that the image supports for
     * `type`.
     */
    unit?: SpectralUnit;
    /** The spectral system of the values. The default is the system that the image shows. */
    system?: SpectralSystem;
}

/**
 * The channels that a job uses. Give `channels` or `spectralRange`, not both. Give neither to use
 * all channels.
 */
interface ChannelSettings {
    /** The first and last channel, as channel indices. */
    channels?: {min: number; max: number};
    spectralRange?: SpectralRangeSettings;
}

/** The settings of a job that makes moment images. */
export interface MomentJobSettings extends ChannelSettings {
    moments: CARTA.Moment[];
    /** The closed region that the moments are made over. The default is the whole image. */
    regionId?: number;
    /** How the pixel range masks the cube. The default is no mask. */
    mask?: CARTA.MomentMask;
    /** The pixel range of the mask. It is needed when `mask` is not `None`. */
    pixelRange?: {min: number; max: number};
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
    /** Whether the job keeps the moment images made before. */
    keep: boolean;
}

/** The settings that a PV job used, after the defaults are filled in. */
export interface PvJobRequest {
    /** The line or polyline region that the cut follows. */
    regionId: number;
    /** How many pixels wide the cut is averaged over. */
    width: number;
    /** The first and last channel that the job uses. It is null when the job uses all channels. */
    channelRange: ChannelRange | null;
    /** Whether the position axis is drawn vertically. */
    reverse: boolean;
    /** Whether the job keeps the PV images made before. */
    keep: boolean;
}

/** What a script reads about a job. */
export interface ImageGenerationJobState {
    id: number;
    kind: ImageGenerationJobKind;
    /** The file ID of the image that the images are made from. */
    fileId: number;
    status: ImageGenerationJobStatus;
    /**
     * The progress of the job, from 0 to 1. It is 0 while the job waits for the region data, and
     * after the job fails or is cancelled.
     */
    progress: number;
    /** The images that the job made. For a moment image, `moment` is the moment that it shows. */
    images: {fileId: number; moment?: CARTA.Moment}[];
    /** Why the job failed. */
    error?: string;
    /**
     * Whether the image is still busy with the job. After a cancel it stays true until the backend
     * has stopped. Another job of the same kind can start on the image only when it is false.
     */
    isImageBusy: boolean;
    /**
     * The settings that the job used, after the defaults are filled in. They are the same while
     * the job runs and after it ends.
     */
    request: MomentJobRequest | PvJobRequest;
}

/** Returns a copy of the settings of a job, so that a script cannot change the settings that the job keeps. */
function copyOf(request: MomentJobRequest | PvJobRequest): MomentJobRequest | PvJobRequest {
    if ("moments" in request) {
        return {...request, moments: [...request.moments], channelRange: {...request.channelRange}, pixelRange: {...request.pixelRange}};
    }
    return {...request, channelRange: request.channelRange ? {...request.channelRange} : null};
}

/**
 * Returns the message of an error, without the final period. Returns "the request failed" when the
 * error has no message.
 */
function reasonOf(err: unknown): string {
    const text = (err instanceof Error ? err.message : String(err ?? "")).trim().replace(/\.$/, "");
    return text || "the request failed";
}

class ImageGenerationJob {
    @observable status: ImageGenerationJobStatus = "running";
    /** The file IDs of the images that the job made, and their moments. */
    @observable.ref images: ImageGenerationJobState["images"] = [];
    @observable error: string | undefined = undefined;
    /** Ends the wait for the region data. It is set only while the job waits for the data. */
    stopWaiting: (() => void) | undefined = undefined;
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
    /** Resolves when the job ends. */
    readonly ended: Promise<void>;
    private resolveEnded: () => void = () => {};

    constructor(
        readonly id: number,
        readonly kind: ImageGenerationJobKind,
        frame: FrameStore,
        readonly request: MomentJobRequest | PvJobRequest
    ) {
        this.fileId = frame.frameInfo.fileId;
        this.source = frame;
        makeObservable(this);
        this.ended = new Promise(resolve => (this.resolveEnded = resolve));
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
        if (this.status !== "running" && !this.isBusy) {
            this.source = undefined;
        }
    }

    @computed get isRunning(): boolean {
        return this.status === "running";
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

    /** Ends a running job. Does nothing when the job has already ended. */
    @action end(status: Exclude<ImageGenerationJobStatus, "running">, images: FrameStore[] = [], error?: string) {
        if (this.status !== "running") {
            return;
        }
        this.status = status;
        this.images = images.map(image => (this.kind === "moment" ? {fileId: image.frameInfo.fileId, moment: image.generation?.moment} : {fileId: image.frameInfo.fileId}));
        this.error = error;
        this.resolveEnded();
        this.dropSourceWhenDone();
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

    get state(): ImageGenerationJobState {
        return {
            id: this.id,
            kind: this.kind,
            fileId: this.fileId,
            status: this.status,
            progress: this.progress,
            images: this.images.map(image => ({...image})),
            error: this.error,
            isImageBusy: this.isImageBusy,
            request: copyOf(this.request)
        };
    }
}

/**
 * The jobs that make moment images and PV images for scripts.
 *
 * A job starts at once and runs in the background. A script then reads its status and progress,
 * waits for it, or cancels it. This way a script does not need to guess how long a large cube
 * takes. The jobs are kept until the session ends. An ended job keeps only the file IDs of its images.
 */
export class ImageGenerationJobStore {
    private nextId = 1;
    private readonly jobs = new Map<number, ImageGenerationJob>();

    constructor(private readonly appStore: AppStore) {}

    /**
     * Starts a job that makes moment images of the image with the file ID `fileId`.
     *
     * @returns the ID of the job.
     * @throws When a workspace is loading, when the image is not open, when an animation plays,
     *         when the image already makes moment images, when `momentProblemOf` finds a problem,
     *         or when the settings are not valid.
     */
    startMoments = (fileId: number, settings: MomentJobSettings): number => {
        const frame = this.idleFrame(fileId, "moment");
        const regionId = settings.regionId ?? RegionId.IMAGE;
        if (regionId !== RegionId.IMAGE && !frame.getRegion(regionId)?.isClosedRegion) {
            throw new Error(`Image ${fileId} has no closed region with the ID ${regionId}`);
        }
        const moments = settings.moments;
        const problem = momentProblemOf(frame, moments);
        if (problem) {
            throw new Error(problem);
        }
        const channelRange = ImageGenerationJobStore.channelRangeOf(frame, settings) ?? {min: 0, max: Math.max(frame.numChannels - 1, 0)};
        const mask = settings.mask ?? CARTA.MomentMask.None;
        if (mask !== CARTA.MomentMask.None && !settings.pixelRange) {
            throw new Error("Give the pixel range of the mask");
        }
        const givenPixelRange = settings.pixelRange ?? {min: 0, max: 0};
        const pixelRange = {min: Math.min(givenPixelRange.min, givenPixelRange.max), max: Math.max(givenPixelRange.min, givenPixelRange.max)};
        const shouldKeep = settings.keep ?? false;
        const message = momentMessageOf({moments, channelRange, mask, pixelRange}, frame, regionId, shouldKeep);
        if (!message) {
            throw new Error("The moment settings are not valid");
        }
        // Take the plane now. The user can change it while the job waits for the region data.
        const plane = requestPlaneOf(frame);
        const job = this.addJob("moment", frame, {
            regionId,
            moments: [...moments],
            channelRange: {min: channelRange.min, max: channelRange.max},
            mask,
            pixelRange: {min: pixelRange.min, max: pixelRange.max},
            keep: shouldKeep
        });
        // Mark the image as busy at once. Then the GUI cannot start another request while the job
        // waits for the region data.
        frame.resetMomentRequestState();
        frame.setIsRequestingMoments(true);
        void this.run(job, regionId, regionId > RegionId.CURSOR, async () => {
            const made = this.appStore.requestMoment(message, frame, {isStillWanted: () => job.isRunning, shouldThrow: true, plane}) as unknown as Promise<FrameStore[] | undefined>;
            return (await made) ?? [];
        });
        return job.id;
    };

    /**
     * Starts a job that makes a PV image of the image with the file ID `fileId`.
     *
     * @returns the ID of the job.
     * @throws When a workspace is loading, when the image is not open, when an animation plays,
     *         when the image already makes a PV image, when `pvProblemOf` finds a problem, or when
     *         the settings are not valid.
     */
    startPv = (fileId: number, settings: PvJobSettings): number => {
        const frame = this.idleFrame(fileId, "pv");
        const regionType = frame.getRegion(settings?.regionId)?.regionType;
        if (regionType !== CARTA.RegionType.LINE && regionType !== CARTA.RegionType.POLYLINE) {
            throw new Error(`Image ${fileId} has no line or polyline region with the ID ${settings?.regionId}`);
        }
        // Check the image and the line first. A nonlinear spectral axis then gives its own message,
        // and not an error about the channels.
        const imageProblem = pvProblemOf(frame, settings.regionId);
        if (imageProblem) {
            throw new Error(imageProblem);
        }
        const shouldKeep = settings.keep ?? false;
        const channelRange = ImageGenerationJobStore.channelRangeOf(frame, settings);
        const rangeProblem = channelRange && pvProblemOf(frame, settings.regionId, channelRange);
        if (rangeProblem) {
            throw new Error(rangeProblem);
        }
        const width = settings.width ?? PV_DEFAULT_WIDTH;
        const isReverse = settings.reverse ?? PreferenceStore.Instance.isPVAxesOrderReverse;
        const message = pvMessageOf({width, channelRange, reverse: isReverse}, frame, settings.regionId, shouldKeep);
        if (!message) {
            throw new Error("The PV settings are not valid");
        }
        const job = this.addJob("pv", frame, {
            regionId: settings.regionId,
            width,
            channelRange: channelRange ? {min: channelRange.min, max: channelRange.max} : null,
            reverse: isReverse === true,
            keep: shouldKeep
        });
        frame.resetPvRequestState();
        frame.setIsRequestingPV(true);
        void this.run(job, settings.regionId, false, async () => {
            const made = this.appStore.requestPV(message, frame, shouldKeep, {isStillWanted: () => job.isRunning, shouldThrow: true}) as unknown as Promise<FrameStore | undefined>;
            const image = await made;
            return image ? [image] : [];
        });
        return job.id;
    };

    /**
     * Returns what a script reads about a job.
     *
     * @throws When there is no job with the ID `jobId`.
     */
    getJob = (jobId: number): ImageGenerationJobState => {
        return this.jobOf(jobId).state;
    };

    /**
     * Cancels a running job. Images that the backend still makes for it are closed without being
     * shown. Does nothing when the job has already ended.
     *
     * @throws When there is no job with the ID `jobId`.
     */
    cancelJob = (jobId: number): void => {
        this.stop(this.jobOf(jobId), "cancelled");
    };

    /**
     * Cancels the moment job of the image `frame` when the job still waits for the region data. The
     * GUI calls it when the user cancels in the progress dialog. A job that has sent its request
     * ends with the answer of the backend to the cancel.
     */
    cancelWaitingMomentJob = (frame: FrameStore): void => {
        for (const job of this.jobs.values()) {
            if (job.isRunning && job.kind === "moment" && job.frame === frame && !job.isRequesting) {
                this.stop(job, "cancelled");
            }
        }
    };

    /**
     * Returns whether a job is running. A running job adds its images to the session later, also
     * while it waits for the region data.
     */
    hasRunningJobs(): boolean {
        return Array.from(this.jobs.values()).some(job => job.isRunning);
    }

    private jobOf(jobId: number): ImageGenerationJob {
        const job = this.jobs.get(jobId);
        if (!job) {
            throw new Error(`There is no image generation job with the ID ${jobId}`);
        }
        return job;
    }

    /**
     * Returns the open image with the file ID `fileId`.
     *
     * @throws When a workspace is loading, when the image is not open, when an animation plays, or
     *         when the image already makes images of the kind `kind`.
     */
    private idleFrame(fileId: number, kind: ImageGenerationJobKind): FrameStore {
        if (this.appStore.isLoadingWorkspace) {
            throw new Error("A workspace is loading");
        }
        const frame = this.appStore.frames.find(f => f.frameInfo.fileId === fileId);
        if (!frame) {
            throw new Error(`No image with the file ID ${fileId} is open`);
        }
        if (this.appStore.animatorStore.isAnimationActive) {
            throw new Error("Stop the animation first");
        }
        const isBusy = Array.from(this.jobs.values()).some(job => job.isRunning && job.kind === kind && job.frame === frame);
        if (isBusy || (kind === "moment" ? frame.isRequestingMoments : frame.isRequestingPV)) {
            throw new Error(`Image ${fileId} already makes ${kind === "moment" ? "moment images" : "a PV image"}`);
        }
        return frame;
    }

    private addJob(kind: ImageGenerationJobKind, frame: FrameStore, request: MomentJobRequest | PvJobRequest): ImageGenerationJob {
        const job = new ImageGenerationJob(this.nextId++, kind, frame, request);
        this.jobs.set(job.id, job);
        return job;
    }

    /** Ends a running job. Stops the wait for the region data, or cancels the backend request. */
    private stop(job: ImageGenerationJob, status: "failed" | "cancelled", error?: string) {
        if (!job.isRunning) {
            return;
        }
        job.end(status, [], error);
        job.stopWaiting?.();
        if (job.isRequesting) {
            const fileId = job.fileId;
            if (job.kind === "moment") {
                this.appStore.cancelRequestingMoment(fileId);
            } else {
                this.appStore.cancelRequestingPV(fileId);
            }
        }
    }

    /**
     * Runs a job. When the job needs the region data, waits for the data first. Then makes the
     * images.
     * The job fails when its image is closed, when its region is deleted, when a workspace starts to
     * load, or when the connection to the backend is lost. The job ends at once when it is stopped,
     * also when the backend never answers its request.
     * The connection is watched until the request ends, also after the job ends. No answer comes
     * when the connection is lost, or when the image closes before the backend starts the request.
     * Then this function clears the request state of the image and ends the file loading of the
     * session.
     *
     * @param regionId - the region of the job, or a negative ID when the job uses the whole image.
     * @param shouldWaitForRegionData - whether the backend must keep the data of the region first.
     */
    private async run(job: ImageGenerationJob, regionId: number, shouldWaitForRegionData: boolean, request: () => Promise<FrameStore[]>) {
        // Keep the image while the job runs. The job drops it when it ends.
        const frame = job.frame!;
        const disposeWatch = reaction(
            () => ({
                isOpen: this.appStore.frames.includes(frame),
                hasRegion: regionId <= RegionId.CURSOR || !!frame.getRegion(regionId),
                isLoadingWorkspace: this.appStore.isLoadingWorkspace,
                isConnected: this.appStore.backendService.connectionStatus === ConnectionStatus.ACTIVE
            }),
            ({isOpen, hasRegion, isLoadingWorkspace, isConnected}) => {
                const abandonRequest = (reason: string) => {
                    const isRequestPending = job.isRequesting;
                    this.stop(job, "failed", reason);
                    if (isRequestPending) {
                        job.isRequesting = false;
                        job.resetFrameRequestState();
                        job.setImageIdle();
                        this.appStore.endFileLoading();
                        disposeWatch();
                    }
                };
                if (!isConnected) {
                    abandonRequest("the connection to the backend was lost");
                } else if (isLoadingWorkspace) {
                    this.stop(job, "failed", "a workspace was loaded");
                } else if (!isOpen) {
                    abandonRequest("the image was closed");
                } else if (!hasRegion) {
                    this.stop(job, "failed", "the region was deleted");
                }
            },
            {equals: comparer.structural}
        );
        let hasSentRequest = false;
        try {
            if (shouldWaitForRegionData) {
                const wait = waitForRegionData<"stopped">(
                    frame,
                    regionId,
                    () => this.appStore.frames.includes(frame),
                    () => this.appStore.statsRequirementsOf(frame.frameInfo.fileId, regionId)
                );
                job.stopWaiting = () => wait.stop("stopped");
                const outcome = await wait.ready;
                job.stopWaiting = undefined;
                if (outcome === "closed") {
                    this.stop(job, "failed", "the image was closed");
                }
                if (!job.isRunning) {
                    return;
                }
            }
            job.isRequesting = true;
            hasSentRequest = true;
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
            job.end("done", images);
        } catch (err) {
            if (err instanceof ImageRequestCancelledError) {
                job.end("cancelled");
            } else {
                job.end("failed", [], reasonOf(err));
            }
        } finally {
            if (!hasSentRequest) {
                job.resetFrameRequestState();
                job.setImageIdle();
                disposeWatch();
            }
        }
    }

    /**
     * Returns the channel range of a job as channel indices, with the smaller index first. Returns
     * nothing when the settings give no range.
     *
     * @throws When the settings give both channels and spectral values, or a range that the image
     *         cannot use.
     */
    static channelRangeOf(frame: FrameStore, settings: ChannelSettings): {min: number; max: number} | undefined {
        const {channels, spectralRange} = settings;
        if (channels && spectralRange) {
            throw new Error("Give either channels or a spectral range, not both");
        }
        if (channels) {
            const isChannel = (value: unknown) => Number.isInteger(value) && (value as number) >= 0 && (value as number) < frame.numChannels;
            if (!isChannel(channels.min) || !isChannel(channels.max)) {
                throw new Error(`The channels must be from 0 to ${frame.numChannels - 1}`);
            }
            return {min: Math.min(channels.min, channels.max), max: Math.max(channels.min, channels.max)};
        }
        if (!spectralRange) {
            return undefined;
        }
        const type = spectralRange.type ?? frame.spectralType;
        const supported = Array.from(frame.spectralCoordsSupported?.values() ?? []);
        let unit = spectralRange.unit ?? (type === frame.spectralType ? frame.spectralUnit : supported.find(coord => coord.type === type)?.unit) ?? null;
        if (type === SpectralType.CHANNEL) {
            unit = null;
        }
        if (type !== SpectralType.CHANNEL && !supported.some(coord => coord.type === type && coord.unit === unit)) {
            throw new Error(`The image does not support the spectral type ${type} with the unit ${unit}`);
        }
        const system = spectralRange.system ?? frame.spectralSystem;
        const systems = frame.spectralSystemsSupported ?? [];
        if (spectralRange.system && !systems.includes(spectralRange.system)) {
            throw new Error(`The image does not support the spectral system ${spectralRange.system}`);
        }
        const start = frame.findChannelPositionInCoordinate(spectralRange.min, type, unit, system);
        const end = frame.findChannelPositionInCoordinate(spectralRange.max, type, unit, system);
        if (start === undefined || end === undefined) {
            throw new Error("The spectral range cannot be converted to channels");
        }
        // A range that only partly covers the channels uses the channels it covers.
        const last = frame.numChannels - 1;
        const [low, high] = [Math.min(start, end), Math.max(start, end)];
        if (high < -0.5 || low > last + 0.5) {
            throw new Error(`The spectral range is outside the channels of the image, which are from 0 to ${last}`);
        }
        const channelOf = (position: number) => Math.min(Math.max(Math.round(position), 0), last);
        return {min: channelOf(low), max: channelOf(high)};
    }
}
