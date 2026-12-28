import {type AppStore} from "stores";

import {type HistogramSettings, type RegionStatisticsSettings, type SpatialProfileSettings, type SpectralProfileSettings, startHistogram, startRegionStatistics, startSpatialProfile, startSpectralProfile} from "./AnalysisJobs";
import {ImageFittingJob, type ImageFittingSettings} from "./ImageFittingJob";
import {ImageGenerationJobs, type MomentJobSettings, type PvJobSettings} from "./ImageGenerationJobs";
import {ScriptingError, type ScriptingJob, type ScriptingJobKind, type ScriptingJobState, type ScriptingJobSummary} from "./ScriptingJob";

/** The options of every `start...` method. */
export interface JobStartOptions {
    /**
     * How long to wait for the job, in milliseconds, before returning. A job that ends within this time
     * returns its result at once. The default is 0, and the most is 10 seconds.
     */
    waitMs?: number;
}

/** What `describe` says about one method. */
interface MethodDescription {
    params: string[];
    /** Whether the method starts a job. */
    job: boolean;
}

/** The longest that a `start...` method waits for its job. */
const MAX_WAIT_MS = 10000;

/** How many ended jobs are kept before the oldest are removed. */
const MAX_ENDED_JOBS = 100;

/** The jobs that add images to the session. */
const IMAGE_JOB_KINDS: ScriptingJobKind[] = ["moment", "pv", "imageFitting"];

/**
 * The interface that scripts use, such as carta-python. It is reached as `AppStore.scripting`.
 *
 * Every method takes and returns plain JSON. Errors are thrown as `ScriptingError`. The response of the
 * request has the `ErrorCode` in its outcome, and the message is only text. Work that can take long runs
 * as a job: a `start...` method returns the job, and `getJob` tells its status, progress and result.
 *
 * Analysis jobs have their own requests, with the channel, the Stokes parameter and the shape. They need no
 * widget and do not change the widgets or the channel of the image.
 */
export class ScriptingStore {
    /**
     * The version of this interface. Adding a method does not change it. Changing or removing a method
     * does. Version 2 is the interface for carta-python 2.0 with the Rust backend. Version 1 is for the
     * C++ backend.
     */
    readonly apiVersion = 2;

    private nextId = 1;
    private readonly jobs = new Map<number, ScriptingJob>();
    private readonly generation: ImageGenerationJobs;

    constructor(private readonly appStore: AppStore) {
        this.generation = new ImageGenerationJobs(
            appStore,
            () => this.nextId++,
            job => this.add(job),
            () => this.jobs.values()
        );
    }

    /** Returns the version of this interface and its methods. */
    describe = (): {apiVersion: number; methods: Record<string, MethodDescription>} => {
        return {apiVersion: this.apiVersion, methods: ScriptingStore.Methods};
    };

    /**
     * Starts a job that makes moment images of the image with the file ID `fileId`.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startMoments = (fileId: number, settings: MomentJobSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.generation.startMoments(fileId, settings), options);
    };

    /**
     * Starts a job that makes a PV image of the image with the file ID `fileId`.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startPv = (fileId: number, settings: PvJobSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.generation.startPv(fileId, settings), options);
    };

    /**
     * Starts a job that fits 2D Gaussians to a closed region of an image. Region -1 is the whole image.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startImageFitting = (fileId: number, regionId: number, settings: ImageFittingSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        const isFitting = Array.from(this.jobs.values()).some(job => job instanceof ImageFittingJob && job.isRunning && job.fileId === fileId);
        return this.waitFor(this.add(ImageFittingJob.start(this.nextId++, this.appStore, fileId, regionId, settings, isFitting)), options);
    };

    /**
     * Starts a job that gets the statistics of a point or a closed region in one channel. Region -1 is the
     * whole image. The region is null when the settings have a shape.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startRegionStatistics = (fileId: number, regionId: number | null, settings?: RegionStatisticsSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(startRegionStatistics(this.nextId++, this.appStore, fileId, regionId, settings)), options);
    };

    /**
     * Starts a job that gets the spectral profile of a point or a closed region. Region -1 is the whole
     * image. The region is null when the settings have a shape.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startSpectralProfile = (fileId: number, regionId: number | null, settings?: SpectralProfileSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(startSpectralProfile(this.nextId++, this.appStore, fileId, regionId, settings)), options);
    };

    /**
     * Starts a job that gets the values along a line or a polyline in one channel. The region is null when
     * the settings have a shape.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startSpatialProfile = (fileId: number, regionId: number | null, settings?: SpatialProfileSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(startSpatialProfile(this.nextId++, this.appStore, fileId, regionId, settings)), options);
    };

    /**
     * Starts a job that gets the histogram of a closed region in one channel. Region -1 is the whole image.
     * The region is null when the settings have a shape.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startHistogram = (fileId: number, regionId: number | null, settings?: HistogramSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(startHistogram(this.nextId++, this.appStore, fileId, regionId, settings)), options);
    };

    /**
     * Returns the status, progress and result of a job.
     *
     * @throws A `ScriptingError` when there is no job with the ID `jobId`.
     */
    getJob = (jobId: number): ScriptingJobState => {
        return this.jobOf(jobId).state;
    };

    /**
     * Returns a summary of every job that the store keeps, running or ended, in the order of their
     * IDs. A script can find a job with it that an earlier script started. `getJob` gives the result.
     */
    listJobs = (): ScriptingJobSummary[] => {
        return Array.from(this.jobs.values(), job => job.summary).sort((a, b) => a.id - b.id);
    };

    /**
     * Cancels a running job and its requests. Images that the backend still makes for it are closed
     * without being shown. Does nothing when the job has ended.
     *
     * @throws A `ScriptingError` when there is no job with the ID `jobId`.
     */
    cancelJob = (jobId: number): void => {
        this.jobOf(jobId).cancel();
    };

    /**
     * Removes an ended job and its result.
     *
     * @throws A `ScriptingError` when there is no job with the ID `jobId`, or when the job is running.
     */
    deleteJob = (jobId: number): void => {
        const job = this.jobOf(jobId);
        if (job.isRunning) {
            throw new ScriptingError("job_running", `Job ${jobId} is running. Cancel it first`);
        }
        this.jobs.delete(jobId);
    };

    /** Returns whether a job that adds images to the session is running. */
    hasRunningImageJobs(): boolean {
        return Array.from(this.jobs.values()).some(job => job.isRunning && IMAGE_JOB_KINDS.includes(job.kind));
    }

    private add<T extends ScriptingJob>(job: T): T {
        this.jobs.set(job.id, job);
        this.removeOldJobs();
        return job;
    }

    /** Removes the oldest ended jobs when more than `MAX_ENDED_JOBS` have ended. */
    private removeOldJobs() {
        const ended = Array.from(this.jobs.values()).filter(job => !job.isRunning);
        for (const job of ended.slice(0, Math.max(ended.length - MAX_ENDED_JOBS, 0))) {
            this.jobs.delete(job.id);
        }
    }

    private jobOf(jobId: number): ScriptingJob {
        const job = this.jobs.get(jobId);
        if (!job) {
            throw new ScriptingError("unknown_job", `There is no job with the ID ${jobId}`);
        }
        return job;
    }

    /** Waits for a job for at most `options.waitMs`, and returns what a script reads about it. */
    private async waitFor(job: ScriptingJob, options?: JobStartOptions): Promise<ScriptingJobState> {
        const waitMs = Math.min(Math.max(Number(options?.waitMs) || 0, 0), MAX_WAIT_MS);
        if (waitMs > 0 && job.isRunning) {
            let timer: ReturnType<typeof setTimeout> | undefined;
            await Promise.race([job.ended, new Promise<void>(resolve => (timer = setTimeout(resolve, waitMs)))]);
            clearTimeout(timer);
        }
        return job.state;
    }

    /** The methods that `describe` lists. */
    private static readonly Methods: Record<string, MethodDescription> = {
        describe: {params: [], job: false},
        startMoments: {params: ["fileId", "settings", "options"], job: true},
        startPv: {params: ["fileId", "settings", "options"], job: true},
        startImageFitting: {params: ["fileId", "regionId", "settings", "options"], job: true},
        startRegionStatistics: {params: ["fileId", "regionId", "settings", "options"], job: true},
        startSpectralProfile: {params: ["fileId", "regionId", "settings", "options"], job: true},
        startSpatialProfile: {params: ["fileId", "regionId", "settings", "options"], job: true},
        startHistogram: {params: ["fileId", "regionId", "settings", "options"], job: true},
        getJob: {params: ["jobId"], job: false},
        listJobs: {params: [], job: false},
        cancelJob: {params: ["jobId"], job: false},
        deleteJob: {params: ["jobId"], job: false}
    };
}
