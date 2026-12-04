import {type CARTA} from "carta-protobuf";

import {type Workspace, WorkspaceWriteError} from "models";
import {type AppStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {exportScreenshot} from "utilities";

import {type AnalysisNeed, type AnalysisNeedHost, RegionStatisticsJob, type RegionStatisticsSettings, SpectralProfileJob, type SpectralProfileSettings} from "./AnalysisJobs";
import {SaveFileJob, type SaveFileSettings} from "./FileJobs";
import {ImageGenerationJobs, type MomentJobSettings, type PvJobSettings} from "./ImageGenerationJobs";
import {type Notice, NoticeLog} from "./NoticeLog";
import {ScriptingError, type ScriptingJob, type ScriptingJobState} from "./ScriptingJob";
import {issuesOf, type ScriptingWorkspaceIssue, WorkspaceLoadJob, type WorkspaceLoadOptions, workspaceNameOf} from "./WorkspaceJobs";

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
    /**
     * False when cancelling the job only stops waiting for it, because the backend cannot stop the
     * work. Left out for the other jobs, which stop when they are cancelled.
     */
    cancellable?: false;
}

/** The longest that a `start...` method waits for its job. */
const MAX_WAIT_MS = 10000;

/** How many ended jobs are kept before the oldest are removed. */
const MAX_ENDED_JOBS = 100;

/**
 * The interface that scripts use, such as carta-python. It is reached as `AppStore.scripting`.
 *
 * Every method takes and returns plain JSON. Errors are thrown as `ScriptingError`, whose message
 * starts with a code in brackets. Work that can take long runs as a job: a `start...` method returns
 * the job, and `getJob` tells its status, progress and result.
 *
 * Analysis jobs add what they need to the backend requirements of the widgets, and remove it when
 * they end. They do not need an open widget, and they do not change the widgets.
 */
export class ScriptingStore implements AnalysisNeedHost {
    /**
     * The version of this interface. Adding a method does not change it. Changing or removing a method
     * does.
     */
    readonly apiVersion = 1;

    private nextId = 1;
    /** The ID of the last notice that `alerts` returned. */
    private lastNoticeId = 0;
    private readonly jobs = new Map<number, ScriptingJob>();
    private readonly needs = {stats: new Set<AnalysisNeed>(), spectral: new Set<AnalysisNeed>()};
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
     * Starts a job that gets the statistics of a region in the channel that the image shows. Region
     * -1 is the whole image.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startRegionStatistics = (fileId: number, regionId: number, settings?: RegionStatisticsSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(RegionStatisticsJob.start(this.nextId++, this.appStore, this, fileId, regionId, settings)), options);
    };

    /**
     * Starts a job that gets the spectral profile of a point or a closed region.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startSpectralProfile = (fileId: number, regionId: number, settings?: SpectralProfileSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(SpectralProfileJob.start(this.nextId++, this.appStore, this, fileId, regionId, settings)), options);
    };

    /**
     * Starts a job that saves the image with the file ID `fileId`, or a part of it, as a new file on
     * the backend. It does not change the active image. The backend cannot stop a save: cancelling
     * the job only stops waiting for it.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startSaveFile = (fileId: number, settings: SaveFileSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(SaveFileJob.start(this.nextId++, this.appStore, fileId, settings)), options);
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
     * Cancels a running job and undoes what it asked the backend for. Images that the backend still
     * makes for a moment or PV job are closed without being shown. Does nothing when the job has
     * ended.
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

    /**
     * Waits until the image view has drawn everything: tiles, the shown channel, contours, vector
     * overlays and catalogs. Call it before an export.
     *
     * @param options - `timeoutMs` is the longest wait, in milliseconds. The default is 60 seconds.
     * @returns whether everything was drawn, and what the view still waited for when the time ran
     *          out: "tiles", "channel", "contours", "vectorOverlay" or "catalogs".
     */
    waitForDrawn = async (options?: {timeoutMs?: number}): Promise<{isComplete: boolean; pending: string[]}> => {
        const timeoutMs = Number(options?.timeoutMs) > 0 ? Number(options?.timeoutMs) : 60000;
        const pending = await this.appStore.waitForImageData(timeoutMs);
        return {isComplete: pending.length === 0, pending};
    };

    /**
     * Returns the alerts and toasts shown since the last call, the oldest first. The session keeps
     * the latest 200.
     *
     * @param options - `afterId` returns the notices after this ID instead.
     */
    alerts = (options?: {afterId?: number}): {lastId: number; notices: Notice[]} => {
        const log = NoticeLog.Instance;
        const notices = log.since(options?.afterId ?? this.lastNoticeId);
        this.lastNoticeId = log.lastId;
        return {lastId: log.lastId, notices};
    };

    /**
     * Sets whether alerts open as dialogs. A script that drives a headless browser turns them off.
     * Then nobody needs to close them: an alert is only kept for `alerts`, and an alert that asks a
     * question is answered with No.
     */
    setAlertsShown = (isShown: boolean): void => {
        NoticeLog.Instance.areAlertsShown = isShown !== false;
    };

    /** Returns the stored workspaces, by name, with the time they were saved in seconds since 1970. */
    listWorkspaces = async (): Promise<{name: string; date: number}[]> => {
        const list = await this.appStore.apiService.getWorkspaceList();
        if (!list) {
            throw new ScriptingError("storage_failed", "The list of workspaces could not be read");
        }
        return list.map(item => ({name: item.name, date: item.date}));
    };

    /**
     * Saves the session as a workspace with the name `name`, with a thumbnail of the whole app.
     *
     * @returns the stored name, and the items that the workspace leaves out.
     * @throws A `ScriptingError` when the name is not valid, when the storage is read-only, when the
     *         GUI would not save now (`save_blocked`, with the reason of the GUI), or when the
     *         storage refuses the workspace.
     */
    saveWorkspace = async (name: string): Promise<{name: string; issues: ScriptingWorkspaceIssue[]}> => {
        const workspaceName = workspaceNameOf(name);
        if (this.appStore.isWorkspaceStorageReadOnly) {
            throw new ScriptingError("read_only", "Workspaces cannot be saved in read-only mode");
        }
        this.throwIfCaptureBlocked();
        const {workspace, issues} = await this.appStore.captureWorkspace(workspaceName);
        let saved: Workspace | undefined;
        try {
            saved = await this.appStore.apiService.setWorkspace(workspaceName, workspace);
        } catch (err) {
            throw new ScriptingError("storage_failed", err instanceof WorkspaceWriteError ? err.message : "The workspace could not be stored");
        }
        if (!saved) {
            throw new ScriptingError("invalid_workspace", "The workspace does not pass the schema check");
        }
        this.appStore.setActiveWorkspace(saved);
        return {name: workspaceName, issues: issuesOf(issues)};
    };

    /**
     * Returns the session as a workspace, without storing it. It works in read-only mode too.
     *
     * @param options - `thumbnail` adds a thumbnail of the whole app. The default is false, because
     *        the thumbnail makes the workspace much larger.
     * @throws A `ScriptingError` when the GUI would not save now (`save_blocked`).
     */
    exportWorkspace = async (options?: {thumbnail?: boolean}): Promise<{workspace: Workspace; issues: ScriptingWorkspaceIssue[]}> => {
        this.throwIfCaptureBlocked();
        const {workspace, issues} = await this.appStore.captureWorkspace("exported workspace", options?.thumbnail === true);
        return {workspace, issues: issuesOf(issues)};
    };

    /**
     * Deletes a stored workspace.
     *
     * @throws A `ScriptingError` when the name is not valid, when the storage is read-only, when
     *         there is no workspace with the name, or when the storage refuses the delete.
     */
    deleteWorkspace = async (name: string): Promise<void> => {
        const workspaceName = workspaceNameOf(name);
        if (this.appStore.isWorkspaceStorageReadOnly) {
            throw new ScriptingError("read_only", "Workspaces cannot be deleted in read-only mode");
        }
        // The backend refuses a missing name with the same empty answer as other failures, and the
        // browser storage does not refuse it. So check the list first.
        const list = await this.listWorkspaces();
        if (!list.some(item => item.name === workspaceName)) {
            throw new ScriptingError("workspace_not_found", `There is no workspace with the name "${workspaceName}"`);
        }
        let isDeleted = false;
        try {
            isDeleted = !!(await this.appStore.apiService.clearWorkspace(workspaceName));
        } catch (err) {
            throw new ScriptingError("storage_failed", err instanceof WorkspaceWriteError ? err.message : `Workspace "${workspaceName}" could not be deleted`);
        }
        if (!isDeleted) {
            throw new ScriptingError("storage_failed", `Workspace "${workspaceName}" could not be deleted`);
        }
    };

    /**
     * Starts a job that opens a stored workspace. The items that cannot be opened are skipped
     * without asking, and the result lists them.
     *
     * @throws A `ScriptingError` when a workspace is loading, or when the workspace cannot be read.
     */
    startLoadWorkspace = async (name: string, settings?: WorkspaceLoadOptions, options?: JobStartOptions): Promise<ScriptingJobState> => {
        const job = await WorkspaceLoadJob.start(this.nextId++, this.appStore, {name}, settings);
        return this.waitFor(this.add(job), options);
    };

    /**
     * Starts a job that opens the workspace `workspace`, such as one that `exportWorkspace` returned
     * or one read from a file. It runs the same checks as opening a stored workspace.
     *
     * @throws A `ScriptingError` when a workspace is loading, or when the workspace is not valid.
     */
    startImportWorkspace = async (workspace: unknown, settings?: WorkspaceLoadOptions, options?: JobStartOptions): Promise<ScriptingJobState> => {
        const job = await WorkspaceLoadJob.start(this.nextId++, this.appStore, {workspace}, settings);
        return this.waitFor(this.add(job), options);
    };

    /**
     * Takes a screenshot of the image viewer, or of the whole app. It waits for the view to finish
     * drawing first.
     *
     * @param options - `wholeApp` takes the whole app instead of the image viewer. `maxWidth` is the
     *        width in pixels (default 1024; 0 keeps the size on the screen). `format` is "png" or
     *        "jpeg". `quality` is the JPEG quality from 0 to 1. `keepOverlays` keeps all dialogs,
     *        alerts, popovers and toasts of the whole app. `timeoutMs` is the longest wait for the
     *        drawing.
     * @returns the image as a data URL, and what the view still waited for when the wait timed out.
     * @throws A `ScriptingError` when the screenshot fails.
     */
    screenshot = async (options?: {wholeApp?: boolean; maxWidth?: number; format?: "png" | "jpeg"; quality?: number; keepOverlays?: boolean; timeoutMs?: number}): Promise<{dataUrl: string; pending: string[]}> => {
        const {pending} = await this.waitForDrawn({timeoutMs: options?.timeoutMs});
        const maxWidth = Number.isFinite(options?.maxWidth) ? Math.max(Number(options?.maxWidth), 0) : 1024;
        const format = options?.format === "jpeg" ? "image/jpeg" : "image/png";
        const quality = Number.isFinite(options?.quality) ? Number(options?.quality) : 0.92;
        const dataUrl = await exportScreenshot(!options?.wholeApp, maxWidth, format, quality, options?.keepOverlays === true);
        if (!dataUrl) {
            throw new ScriptingError("request_failed", "The screenshot could not be taken");
        }
        return {dataUrl, pending};
    };

    private throwIfCaptureBlocked() {
        const blocker = this.appStore.workspaceCaptureBlocker;
        if (blocker) {
            throw new ScriptingError("save_blocked", blocker);
        }
    }

    /** Cancels the moment job of the image `frame` when the job still waits for the region data. */
    cancelWaitingMomentJob = (frame: FrameStore): void => {
        this.generation.cancelWaitingMomentJob(frame);
    };

    /** Returns whether a moment or PV job is running. Such a job adds images to the session later. */
    hasRunningImageJobs(): boolean {
        return this.generation.hasRunningJobs();
    }

    addNeed(kind: "stats" | "spectral", need: AnalysisNeed) {
        const current = kind === "stats" ? this.appStore.statsRequirementsOf(need.fileId, need.regionId) : this.appStore.spectralRequirementsOf(need.fileId, need.regionId);
        const configs = (kind === "stats" ? (current as CARTA.SetStatsRequirements | undefined)?.statsConfigs : (current as CARTA.SetSpectralRequirements | undefined)?.spectralProfiles) ?? [];
        const isCovered = configs.some(config => config.coordinate === need.coordinate && need.statsTypes.every(type => config.statsTypes?.includes(type)));
        this.needs[kind].add(need);
        this.appStore.recalculateRequirements();
        // The requirements did not change, so the backend sends nothing new. Send them again, so that
        // the job gets the data that the backend has now.
        if (isCovered) {
            if (kind === "stats") {
                const requirements = this.appStore.statsRequirementsOf(need.fileId, need.regionId);
                if (requirements) {
                    this.appStore.backendService.setStatsRequirements(requirements);
                }
            } else {
                const requirements = this.appStore.spectralRequirementsOf(need.fileId, need.regionId);
                if (requirements) {
                    this.appStore.backendService.setSpectralRequirements(requirements);
                }
            }
        }
    }

    removeNeed(kind: "stats" | "spectral", need: AnalysisNeed) {
        if (this.needs[kind].delete(need)) {
            this.appStore.recalculateRequirements();
        }
    }

    /** Adds the needs of the running statistics jobs to the requirements of the widgets. */
    addStatsNeedsTo(requirements: Map<number, Map<number, CARTA.SetStatsRequirements>>) {
        for (const need of this.needs.stats) {
            const regionRequirements = ScriptingStore.regionRequirementsOf(requirements, need, () => ({fileId: need.fileId, regionId: need.regionId, statsConfigs: []}) as unknown as CARTA.SetStatsRequirements);
            regionRequirements.statsConfigs = ScriptingStore.mergedConfigs(regionRequirements.statsConfigs ?? [], need);
        }
    }

    /** Adds the needs of the running spectral profile jobs to the requirements of the widgets. */
    addSpectralNeedsTo(requirements: Map<number, Map<number, CARTA.SetSpectralRequirements>>) {
        for (const need of this.needs.spectral) {
            const regionRequirements = ScriptingStore.regionRequirementsOf(requirements, need, () => ({fileId: need.fileId, regionId: need.regionId, spectralProfiles: []}) as unknown as CARTA.SetSpectralRequirements);
            regionRequirements.spectralProfiles = ScriptingStore.mergedConfigs(regionRequirements.spectralProfiles ?? [], need);
        }
    }

    private static regionRequirementsOf<T>(requirements: Map<number, Map<number, T>>, need: AnalysisNeed, create: () => T): T {
        let frameRequirements = requirements.get(need.fileId);
        if (!frameRequirements) {
            frameRequirements = new Map<number, T>();
            requirements.set(need.fileId, frameRequirements);
        }
        let regionRequirements = frameRequirements.get(need.regionId);
        if (!regionRequirements) {
            regionRequirements = create();
            frameRequirements.set(need.regionId, regionRequirements);
        }
        return regionRequirements;
    }

    /**
     * Returns the configs with the statistics of `need` added. Makes new arrays, because the widgets
     * can share their arrays, such as `AppStore.DEFAULT_STATS_TYPES`.
     */
    private static mergedConfigs<T extends {coordinate?: string | null; statsTypes?: CARTA.StatsType[] | null}>(configs: T[], need: AnalysisNeed): T[] {
        const merged = configs.map(config => ({...config}));
        const config = merged.find(item => item.coordinate === need.coordinate);
        if (config) {
            const types = [...(config.statsTypes ?? [])];
            need.statsTypes.forEach(type => {
                if (!types.includes(type)) {
                    types.push(type);
                }
            });
            config.statsTypes = types;
        } else {
            merged.push({coordinate: need.coordinate, statsTypes: [...need.statsTypes]} as T);
        }
        return merged;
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
        startRegionStatistics: {params: ["fileId", "regionId", "settings", "options"], job: true},
        startSpectralProfile: {params: ["fileId", "regionId", "settings", "options"], job: true},
        startSaveFile: {params: ["fileId", "settings", "options"], job: true, cancellable: false},
        getJob: {params: ["jobId"], job: false},
        cancelJob: {params: ["jobId"], job: false},
        deleteJob: {params: ["jobId"], job: false},
        waitForDrawn: {params: ["options"], job: false},
        alerts: {params: ["options"], job: false},
        setAlertsShown: {params: ["isShown"], job: false},
        listWorkspaces: {params: [], job: false},
        saveWorkspace: {params: ["name"], job: false},
        exportWorkspace: {params: ["options"], job: false},
        deleteWorkspace: {params: ["name"], job: false},
        startLoadWorkspace: {params: ["name", "settings", "options"], job: true},
        startImportWorkspace: {params: ["workspace", "settings", "options"], job: true},
        screenshot: {params: ["options"], job: false}
    };
}
