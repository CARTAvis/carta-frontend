import {type CARTA} from "carta-protobuf";
import {when} from "mobx";

import {type Workspace, type WorkspacePlotWidgetConfig, WorkspaceWriteError} from "models";
import {type AppStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {exportScreenshot} from "utilities";

import {
    type AnalysisNeed,
    type AnalysisNeedHost,
    type AnalysisNeedKind,
    histogramConfigOf,
    HistogramJob,
    type HistogramSettings,
    isSameHistogram,
    RegionStatisticsJob,
    type RegionStatisticsSettings,
    SpatialProfileJob,
    type SpatialProfileSettings,
    SpectralProfileJob,
    type SpectralProfileSettings
} from "./AnalysisJobs";
import {CatalogFilterJob, CatalogRowsJob, type CatalogRowsSettings} from "./CatalogDataJobs";
import {
    catalogDescriptionOf,
    CatalogLoadJob,
    type CatalogLoadSettings,
    CatalogPlotJob,
    type CatalogPlotSettings,
    CatalogQueryJob,
    type CatalogQuerySettings,
    removeCatalog,
    setCatalogStyle,
    VizierTableSearchJob,
    type VizierTableSearchSettings
} from "./CatalogJobs";
import {SaveFileJob, type SaveFileSettings} from "./FileJobs";
import {ImageFittingJob, type ImageFittingSettings} from "./FittingJobs";
import {ImageGenerationJobs, type MomentJobSettings, type PvJobSettings} from "./ImageGenerationJobs";
import {LineSearchJob, type LineSearchSettings} from "./LineJobs";
import {type Notice, NoticeLog} from "./NoticeLog";
import {getPixelValue, type PixelValueResult, type PixelValueSettings} from "./PixelValue";
import {PlotImages, type ScriptingPlot, type ScriptingPlotImage} from "./PlotImages";
import {fitProfile, type ProfileFitSettings, type ProfileSmoothingSettings, type ScriptingProfile, smoothProfile} from "./ProfileTools";
import {PvPreviewJob, PvPreviews, type PvPreviewSettings} from "./PvPreviewJobs";
import {ScriptingError, type ScriptingJob, type ScriptingJobState, type ScriptingJobSummary} from "./ScriptingJob";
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
    private readonly jobs = new Map<number, ScriptingJob>();
    private readonly needs: Record<AnalysisNeedKind, Set<AnalysisNeed>> = {stats: new Set(), spectral: new Set(), spatial: new Set(), histogram: new Set()};
    private readonly generation: ImageGenerationJobs;

    /** The ID of the latest notice that `alerts` returned. */
    private lastNoticeId = 0;
    /** The PV previews that scripts start. */
    private readonly pvPreviews: PvPreviews;

    constructor(private readonly appStore: AppStore) {
        this.pvPreviews = new PvPreviews(appStore);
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
     * Starts a job that gets the spatial profile along a line or a polyline region, in the channel
     * that the image shows.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startSpatialProfile = (fileId: number, regionId: number, settings?: SpatialProfileSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(SpatialProfileJob.start(this.nextId++, this.appStore, this, fileId, regionId, settings)), options);
    };

    /**
     * Starts a job that gets the histogram of a closed region, or of the whole image (region -1), in
     * the channel that the image shows.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startHistogram = (fileId: number, regionId: number, settings?: HistogramSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(HistogramJob.start(this.nextId++, this.appStore, this, fileId, regionId, settings)), options);
    };

    /**
     * Returns the value of the pixel (`x`, `y`), counted from 0, in the channel that the image shows.
     * It does not move the cursor.
     *
     * @throws A `ScriptingError` when the pixel is outside the image, or when the value cannot be read.
     */
    getPixelValue = (fileId: number, x: number, y: number, settings?: PixelValueSettings): Promise<PixelValueResult> => {
        return getPixelValue(this.appStore, fileId, x, y, settings);
    };

    /** Returns the number of screen pixels for each CSS pixel, which sets the size of an exported image. */
    devicePixelRatio = (): number => {
        return this.appStore.devicePixelRatio;
    };

    /**
     * Starts a job that fits 2D Gaussians to the image with the file ID `fileId`, in the channel that
     * it shows. `regionId` is -1 for the whole image, or a closed region. It does not use or change
     * the Image Fitting dialog.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startImageFitting = (fileId: number, regionId: number, settings: ImageFittingSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(ImageFittingJob.start(this.nextId++, this.appStore, fileId, regionId, settings, id => this.isFittingFromScript(id))), options);
    };

    /** Returns whether a script fits the image with the file ID `fileId`. The Image Fitting dialog then leaves the progress of the fit alone. */
    isFittingFromScript(fileId: number): boolean {
        return Array.from(this.jobs.values()).some(job => job instanceof ImageFittingJob && job.isRunning && job.fileId === fileId);
    }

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
     * Starts a job that searches Splatalogue for the spectral lines in a range of rest frequencies,
     * in MHz. It does not open or change the Spectral Line Query widget. Cancelling the job aborts the
     * request.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startLineSearch = (settings: LineSearchSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(LineSearchJob.start(this.nextId++, settings)), options);
    };

    /**
     * Smooths a profile, such as the result of a spectral profile job, as the Spectral Profiler does.
     * It returns the smoothed x and y, and the settings that it used. It does not change any widget.
     *
     * @throws A `ScriptingError` when the profile or the settings are not valid.
     */
    smoothProfile = (profile: ScriptingProfile, settings: ProfileSmoothingSettings) => {
        return smoothProfile(profile, settings);
    };

    /**
     * Fits Gaussian or Lorentzian components, and a continuum, to a profile with the code of the
     * Spectral Profiler. It returns the fitted values with their errors, the model, the residual and
     * the log. It does not change any widget.
     *
     * @throws A `ScriptingError` when the profile or the settings are not valid, or when auto detection
     *         finds no component.
     */
    fitProfile = (profile: ScriptingProfile, settings?: ProfileFitSettings) => {
        return fitProfile(profile, settings);
    };

    /**
     * Starts a job that shows a PV preview of a line or polyline region, without the PV generator
     * widget. The preview shows in a PV Preview Viewer, and follows the line when the line moves. The
     * job ends when the preview is first shown. Its result gives the preview ID.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startPvPreview = (fileId: number, settings: PvPreviewSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(PvPreviewJob.start(this.nextId++, this.appStore, this.pvPreviews, fileId, settings)), options);
    };

    /**
     * Returns whether a PV preview that a script started is shown, its size and its settings.
     *
     * @throws A `ScriptingError` when no preview that a script started has the ID `previewId`.
     */
    getPvPreview = (previewId: number) => {
        return this.pvPreviews.describe(previewId);
    };

    /** Returns the PV previews that scripts started and have not stopped. */
    listPvPreviews = () => {
        return this.pvPreviews.list();
    };

    /**
     * Stops a PV preview that a script started, and closes its viewer.
     *
     * @throws A `ScriptingError` when no preview that a script started has the ID `previewId`.
     */
    stopPvPreview = (previewId: number): void => {
        this.pvPreviews.stop(previewId);
    };

    /**
     * Prepares the PV previews that scripts started for the restore of a workspace. The restore calls
     * it, not a script. See {@link PvPreviews.restoreGenerators}.
     */
    restorePvPreviewGenerators(plotWidgets: Record<string, WorkspacePlotWidgetConfig> | undefined): () => void {
        return this.pvPreviews.restoreGenerators(plotWidgets);
    }

    /**
     * Starts a job that opens a catalog file on the image with the file ID `fileId`. It does not open
     * a catalog widget. The result describes the catalog, as `getCatalog` does.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startLoadCatalog = (fileId: number, settings: CatalogLoadSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(CatalogLoadJob.start(this.nextId++, this.appStore, fileId, settings)), options);
    };

    /**
     * Starts a job that draws a catalog on its image, as the Plot button of the catalog widget does,
     * after it applies the filters and the row limit. The job ends when every row is drawn.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startPlotCatalog = (catalogFileId: number, settings: CatalogPlotSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(CatalogPlotJob.start(this.nextId++, catalogFileId, settings)), options);
    };

    /**
     * Starts a job that queries SIMBAD or VizieR for the objects in a circle, and opens each result as
     * a catalog on the image with the file ID `fileId`. It does not use the online query dialog or a
     * catalog widget. Draw a catalog with `startPlotCatalog`.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startQueryCatalog = (fileId: number, settings: CatalogQuerySettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(CatalogQueryJob.start(this.nextId++, this.appStore, fileId, settings)), options);
    };

    /**
     * Starts a job that lists the VizieR tables with sources in a circle, and that match keywords.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startSearchVizierTables = (settings: VizierTableSearchSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(VizierTableSearchJob.start(this.nextId++, settings)), options);
    };

    /**
     * Starts a job that filters a catalog, as the filter row of the catalog widget does. The filters
     * replace all earlier ones, so an empty object shows every row again. The table changes for the
     * user too: it shows the filtered columns, the selection is cleared, and the catalog is taken off
     * the image until it is drawn again with `startPlotCatalog`. The result describes the catalog, as
     * `getCatalog` does.
     *
     * @param filters - the filter text of each column, such as `{"FLUX": "> 0.5", "NAME": "NGC"}`.
     * @throws A `ScriptingError` when the job cannot start. Then the filters have not changed.
     */
    startCatalogFilter = (catalogFileId: number, filters: Record<string, string>, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(CatalogFilterJob.start(this.nextId++, this.appStore, catalogFileId, filters)), options);
    };

    /**
     * Starts a job that reads rows of a catalog, with the filters and in the order of the table. The
     * table does not change.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startCatalogRows = (catalogFileId: number, settings: CatalogRowsSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(CatalogRowsJob.start(this.nextId++, this.appStore, catalogFileId, settings)), options);
    };

    /**
     * Returns the columns, filters, overlay and style of a catalog.
     *
     * @throws A `ScriptingError` when there is no catalog with the file ID `catalogFileId`.
     */
    getCatalog = (catalogFileId: number) => {
        return catalogDescriptionOf(catalogFileId);
    };

    /** Returns every open catalog, or the catalogs of the image with the file ID `fileId`, as `getCatalog` describes them. */
    listCatalogs = (fileId?: number | null) => {
        const catalogStore = this.appStore.catalogStore;
        const ids = fileId === undefined || fileId === null ? Array.from(catalogStore.catalogProfileStores.keys()) : catalogStore.catalogsOn(fileId);
        return ids.sort((a, b) => a - b).map(catalogFileId => catalogDescriptionOf(catalogFileId));
    };

    /**
     * Changes the style of a catalog. It takes the keys of `getCatalog().style`, in the format that a
     * workspace saves. A key that is not given keeps its value.
     *
     * @throws A `ScriptingError` when there is no such catalog, when it reads rows, or when a column is not valid.
     */
    setCatalogStyle = (catalogFileId: number, style: Parameters<typeof setCatalogStyle>[1]) => {
        return setCatalogStyle(catalogFileId, style);
    };

    /**
     * Closes a catalog and removes its overlay.
     *
     * @throws A `ScriptingError` when there is no such catalog, or when the backend does not close it.
     */
    removeCatalog = (catalogFileId: number): void => {
        removeCatalog(catalogFileId);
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
     * overlays, catalogs and PV previews. Call it before an export.
     *
     * @param options - `timeoutMs` is the longest wait, in milliseconds. The default is 60 seconds.
     * @returns whether everything was drawn, and what the view still waited for when the time ran
     *          out: "pvPreview", "tiles", "channel", "contours", "vectorOverlay" or "catalogs".
     */
    waitForDrawn = async (options?: {timeoutMs?: number}): Promise<{isComplete: boolean; pending: string[]}> => {
        const timeoutMs = Number(options?.timeoutMs) > 0 ? Number(options?.timeoutMs) : 60000;
        // A PV preview viewer draws its new data after the worker decompresses it. A preview that a
        // script started also waits for the data of a move of its line.
        const isPreviewUpdating = () => Array.from(this.appStore.previewFrames.values()).some(previewFrame => previewFrame.isUpdatingPreview) || this.pvPreviews.isAnyUpdating();
        let remainingMs = timeoutMs;
        let isPreviewPending = false;
        if (isPreviewUpdating()) {
            const start = performance.now();
            try {
                await when(() => !isPreviewUpdating(), {timeout: timeoutMs});
            } catch {
                isPreviewPending = true;
            }
            remainingMs = Math.max(timeoutMs - (performance.now() - start), 0);
        }
        const pending = await this.appStore.waitForImageData(remainingMs);
        if (isPreviewPending) {
            pending.unshift("pvPreview");
        }
        return {isComplete: pending.length === 0, pending};
    };

    /**
     * Returns the alerts and toasts shown since the last call, the oldest first. The session keeps
     * the latest 200. All scripts of the session share the place of the last call.
     *
     * @param options - `afterId` returns the notices after this ID instead. `peek` leaves the place
     *        of the last call as it is, so that the next call returns the same notices again.
     */
    alerts = (options?: {afterId?: number; peek?: boolean}): {lastId: number; notices: Notice[]} => {
        const log = NoticeLog.Instance;
        const notices = log.since(options?.afterId ?? this.lastNoticeId);
        if (!options?.peek) {
            this.lastNoticeId = log.lastId;
        }
        return {lastId: log.lastId, notices};
    };

    /** Returns whether alerts open as dialogs. A script reads it before `setAlertsShown`, to put it back later. */
    getAlertsShown = (): boolean => {
        return NoticeLog.Instance.areAlertsShown;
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

    /** Returns the profile and histogram plots of the open widgets. */
    listPlots = (): ScriptingPlot[] => {
        return PlotImages.Instance.list();
    };

    /**
     * Returns the image of a profile or histogram plot of an open widget, as the export button of the
     * plot saves it. It is what the plot shows now, so change the region or the channel of the widget
     * and wait for its data first.
     *
     * @param plotId - the `plotId` of `listPlots`. It is the ID of the widget when the widget has one plot.
     * @throws A `ScriptingError` when there is no such plot, or when it is hidden or has no data.
     */
    getPlotImage = (plotId: string): ScriptingPlotImage => {
        return PlotImages.Instance.imageOf(plotId);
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

    /**
     * Adds a need to the requirements. Returns whether the requirements already covered it. Then the
     * backend gets no new requirements, so they are sent again, for the job to get the data that the
     * backend has now. The backend does not answer the same spectral requirements again, so a spectral
     * job must use the profile that the backend sent before.
     */
    addNeed(kind: AnalysisNeedKind, need: AnalysisNeed): boolean {
        const isCovered = this.isCovered(kind, need);
        this.needs[kind].add(need);
        this.appStore.recalculateRequirements();
        if (isCovered) {
            this.sendAgain(kind, need);
        }
        return isCovered;
    }

    private sendAgain(kind: AnalysisNeedKind, {fileId, regionId}: AnalysisNeed) {
        const {appStore} = this;
        if (kind === "stats") {
            const requirements = appStore.statsRequirementsOf(fileId, regionId);
            if (requirements) {
                appStore.backendService.setStatsRequirements(requirements);
            }
        } else if (kind === "spatial") {
            const requirements = appStore.spatialRequirementsOf(fileId, regionId);
            if (requirements) {
                appStore.backendService.setSpatialRequirements(requirements);
            }
        } else if (kind === "histogram") {
            const requirements = appStore.histogramRequirementsOf(fileId, regionId);
            if (requirements) {
                appStore.backendService.setHistogramRequirements(requirements);
            }
        }
    }

    /** Returns whether the requirements that the backend has already ask for what `need` asks for. */
    private isCovered(kind: AnalysisNeedKind, need: AnalysisNeed): boolean {
        const {fileId, regionId} = need;
        switch (kind) {
            case "stats":
            case "spectral": {
                const configs = (kind === "stats" ? this.appStore.statsRequirementsOf(fileId, regionId)?.statsConfigs : this.appStore.spectralRequirementsOf(fileId, regionId)?.spectralProfiles) ?? [];
                return configs.some(config => config.coordinate === need.coordinate && need.statsTypes.every(type => config.statsTypes?.includes(type)));
            }
            case "spatial":
                return (this.appStore.spatialRequirementsOf(fileId, regionId)?.spatialProfiles ?? []).some(config => config.coordinate === need.coordinate);
            case "histogram":
                return (this.appStore.histogramRequirementsOf(fileId, regionId)?.histograms ?? []).some(config => isSameHistogram(config, need));
        }
    }

    removeNeed(kind: AnalysisNeedKind, need: AnalysisNeed) {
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

    /**
     * Adds the needs of the running spatial profile jobs to the requirements of the widgets. A
     * widget that already asks for the profile keeps its line width.
     */
    addSpatialNeedsTo(requirements: Map<number, Map<number, CARTA.SetSpatialRequirements>>) {
        for (const need of this.needs.spatial) {
            const regionRequirements = ScriptingStore.regionRequirementsOf(requirements, need, () => ({fileId: need.fileId, regionId: need.regionId, spatialProfiles: []}) as unknown as CARTA.SetSpatialRequirements);
            const profiles = [...(regionRequirements.spatialProfiles ?? [])];
            if (!profiles.some(config => config.coordinate === need.coordinate)) {
                profiles.push({coordinate: need.coordinate, mip: 1, width: need.width});
            }
            regionRequirements.spatialProfiles = profiles;
        }
    }

    /** Adds the needs of the running histogram jobs to the requirements of the widgets. */
    addHistogramNeedsTo(requirements: Map<number, Map<number, CARTA.SetHistogramRequirements>>) {
        for (const need of this.needs.histogram) {
            const regionRequirements = ScriptingStore.regionRequirementsOf(requirements, need, () => ({fileId: need.fileId, regionId: need.regionId, histograms: []}) as unknown as CARTA.SetHistogramRequirements);
            const histograms = [...(regionRequirements.histograms ?? [])];
            if (!histograms.some(config => isSameHistogram(config, need))) {
                histograms.push(histogramConfigOf(need));
            }
            regionRequirements.histograms = histograms;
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
     * can share their arrays.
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
        startSpatialProfile: {params: ["fileId", "regionId", "settings", "options"], job: true},
        startHistogram: {params: ["fileId", "regionId", "settings", "options"], job: true},
        getPixelValue: {params: ["fileId", "x", "y", "settings"], job: false},
        devicePixelRatio: {params: [], job: false},
        startImageFitting: {params: ["fileId", "regionId", "settings", "options"], job: true},
        startSaveFile: {params: ["fileId", "settings", "options"], job: true, cancellable: false},
        startLineSearch: {params: ["settings", "options"], job: true},
        startPvPreview: {params: ["fileId", "settings", "options"], job: true},
        getPvPreview: {params: ["previewId"], job: false},
        listPvPreviews: {params: [], job: false},
        stopPvPreview: {params: ["previewId"], job: false},
        startLoadCatalog: {params: ["fileId", "settings", "options"], job: true},
        startPlotCatalog: {params: ["catalogFileId", "settings", "options"], job: true, cancellable: false},
        startQueryCatalog: {params: ["fileId", "settings", "options"], job: true},
        startSearchVizierTables: {params: ["settings", "options"], job: true},
        startCatalogFilter: {params: ["catalogFileId", "filters", "options"], job: true},
        startCatalogRows: {params: ["catalogFileId", "settings", "options"], job: true},
        getCatalog: {params: ["catalogFileId"], job: false},
        listCatalogs: {params: ["fileId"], job: false},
        setCatalogStyle: {params: ["catalogFileId", "style"], job: false},
        removeCatalog: {params: ["catalogFileId"], job: false},
        smoothProfile: {params: ["profile", "settings"], job: false},
        fitProfile: {params: ["profile", "settings"], job: false},
        getJob: {params: ["jobId"], job: false},
        listJobs: {params: [], job: false},
        cancelJob: {params: ["jobId"], job: false},
        deleteJob: {params: ["jobId"], job: false},
        waitForDrawn: {params: ["options"], job: false},
        alerts: {params: ["options"], job: false},
        getAlertsShown: {params: [], job: false},
        setAlertsShown: {params: ["isShown"], job: false},
        listWorkspaces: {params: [], job: false},
        saveWorkspace: {params: ["name"], job: false},
        exportWorkspace: {params: ["options"], job: false},
        deleteWorkspace: {params: ["name"], job: false},
        startLoadWorkspace: {params: ["name", "settings", "options"], job: true},
        startImportWorkspace: {params: ["workspace", "settings", "options"], job: true},
        screenshot: {params: ["options"], job: false},
        listPlots: {params: [], job: false},
        getPlotImage: {params: ["plotId"], job: false}
    };
}
