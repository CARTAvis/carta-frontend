import {type CARTA} from "carta-protobuf";

import {type AppStore} from "stores";
import {type FrameStore} from "stores/Frame";

import {type AnalysisNeed, type AnalysisNeedHost, RegionStatisticsJob, type RegionStatisticsSettings, SpectralProfileJob, type SpectralProfileSettings} from "./AnalysisJobs";
import {type CatalogDescription, CatalogFilterJob, CatalogRowsJob, type CatalogRowsSettings, descriptionOf} from "./CatalogDataJobs";
import {CatalogOverlayJob, type CatalogOverlaySettings} from "./CatalogOverlayJob";
import {CodeJob} from "./CodeJob";
import {ContourJob, type ContourJobSettings} from "./ContourJob";
import {HipsImageJob, type HipsImageSettings} from "./HipsImageJob";
import {ImageGenerationJobs, type MomentJobSettings, type PvJobSettings} from "./ImageGenerationJobs";
import {type SimbadQuery, SimbadQueryJob, type VizierQuery, VizierQueryJob, type VizierSearch, VizierSearchJob} from "./OnlineCatalogJobs";
import {type AnimationSettings, type AnimationState, ScriptingAnimation} from "./ScriptingAnimation";
import {ScriptingError, type ScriptingJob, type ScriptingJobState, type ScriptingJobSummary} from "./ScriptingJob";
import {type RegionInfo, type RegionSettings, ScriptingRegions} from "./ScriptingRegions";
import {ScriptingSpectralLines, type SpectralLineSettings, type SpectralLinesOptions, type SpectralLinesResult} from "./ScriptingSpectralLines";
import {VectorOverlayJob, type VectorOverlayJobSettings} from "./VectorOverlayJob";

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
    private readonly needs = {stats: new Set<AnalysisNeed>(), spectral: new Set<AnalysisNeed>()};
    private readonly generation: ImageGenerationJobs;
    private readonly regions: ScriptingRegions;
    private readonly animation: ScriptingAnimation;
    private readonly spectralLines: ScriptingSpectralLines;

    constructor(private readonly appStore: AppStore) {
        this.regions = new ScriptingRegions(appStore);
        this.animation = new ScriptingAnimation(appStore);
        this.spectralLines = new ScriptingSpectralLines(appStore);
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
     * Creates a region and returns it when the backend has it, so that a job can use its ID at once.
     * A spatially matched image shares the regions of its spatial reference. The region then belongs
     * to the reference, and the positions are in the pixels of the reference, as in the region
     * dialog. The `fileId` of the returned region tells which image it is.
     *
     * @throws A `ScriptingError` when the image is not open, when the settings are not valid, when
     *         the backend refuses the region or the connection is lost, or when the image is closed
     *         or the region is deleted before the backend answers. Then there is no new region.
     */
    addRegion = (fileId: number, region: RegionSettings): Promise<RegionInfo> => {
        return this.regions.add(fileId, region);
    };

    /**
     * Returns the regions of an image, without annotations. A spatially matched image gives the
     * regions of its spatial reference, in the pixels of the reference.
     *
     * @throws A `ScriptingError` when the image is not open.
     */
    listRegions = (fileId: number): RegionInfo[] => {
        return this.regions.list(fileId);
    };

    /**
     * Removes a region. Like the user, a script cannot remove a locked region.
     *
     * @throws A `ScriptingError` when the image is not open, when `listRegions` does not list the
     *         region, or when the region or all regions of the image are locked.
     */
    removeRegion = (fileId: number, regionId: number): void => {
        this.regions.remove(fileId, regionId);
    };

    /**
     * Starts the animation, and returns its state when the backend has started it. It plays until it
     * is stopped, so it is not a job. Settings that are left out keep their value.
     *
     * @throws A `ScriptingError` when an animation already plays, when there is nothing to animate,
     *         when the settings are not valid, or when the backend refuses the animation or the
     *         connection is lost.
     */
    startAnimation = (settings?: AnimationSettings): Promise<AnimationState> => {
        return this.animation.start(settings);
    };

    /** Stops the animation. Does nothing when no animation plays. */
    stopAnimation = (): void => {
        this.animation.stop();
    };

    /** Returns whether the animation plays, and its settings. */
    getAnimationState = (): AnimationState => {
        return this.animation.state;
    };

    /**
     * Labels spectral lines in an open Spectral Profiler, in place of the lines that are there unless
     * `keep` is true. CARTA shifts the rest frequencies by the velocity or the redshift of the source,
     * as the Spectral Line Query widget does. The result counts the lines of this call that are in and
     * out of the range of the plot.
     *
     * @throws A `ScriptingError` when there is no such Spectral Profiler, when the settings are not
     *         valid, or when the plot cannot show the lines, such as when its axis shows channels.
     *         Then the lines have not changed.
     */
    showSpectralLines = (widgetId: string, lines: SpectralLineSettings[], options?: SpectralLinesOptions): SpectralLinesResult => {
        return this.spectralLines.show(widgetId, lines, options);
    };

    /**
     * Removes all spectral lines from a Spectral Profiler.
     *
     * @throws A `ScriptingError` when there is no such Spectral Profiler.
     */
    clearSpectralLines = (widgetId: string): void => {
        this.spectralLines.clear(widgetId);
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
     * Starts a job that sets and draws the contours of an image, in the channel that the image shows.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startContours = (fileId: number, settings: ContourJobSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        if (Array.from(this.jobs.values()).some(job => job instanceof ContourJob && job.isRunning && job.fileId === fileId)) {
            throw new ScriptingError("image_busy", `Image ${fileId} already makes contours`);
        }
        return this.waitFor(this.add(ContourJob.start(this.nextId++, this.appStore, fileId, settings)), options);
    };

    /**
     * Starts a job that draws an open catalog on its image. `appendCatalog` opens a catalog and gives
     * its ID.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startCatalogOverlay = (catalogId: number, settings?: CatalogOverlaySettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(CatalogOverlayJob.start(this.nextId++, this.appStore, catalogId, settings)), options);
    };

    /**
     * Returns the columns of an open catalog, how many rows it has, and its filters. It needs no
     * catalog widget.
     *
     * @throws A `ScriptingError` when the catalog is not open.
     */
    describeCatalog = (catalogId: number): CatalogDescription => {
        return descriptionOf(this.appStore, catalogId);
    };

    /**
     * Starts a job that filters an open catalog, as the filter row of the Catalog widget does. The
     * filters replace all earlier ones, so an empty object shows every row again. The table changes
     * for the user too: it shows the filtered columns, the selection is cleared, and the catalog is
     * taken off the image until it is drawn again, such as with `startCatalogOverlay`.
     *
     * @param filters - the filter text of each column, such as `{"FLUX": "> 0.5", "NAME": "NGC"}`.
     * @throws A `ScriptingError` when the job cannot start. Then the filters have not changed.
     */
    startCatalogFilter = (catalogId: number, filters: Record<string, string>, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(CatalogFilterJob.start(this.nextId++, this.appStore, catalogId, filters)), options);
    };

    /**
     * Starts a job that reads rows of an open catalog, with the filters and in the order of the
     * table. The table does not change.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startCatalogRows = (catalogId: number, settings: CatalogRowsSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(CatalogRowsJob.start(this.nextId++, this.appStore, catalogId, settings)), options);
    };

    /**
     * Starts a job that loads the objects of SIMBAD in a part of the sky as a catalog on an open
     * image. The result has the ID and the columns of the catalog, or no catalog when SIMBAD has no
     * object there. The Online Data Query dialog does not change.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startSimbadQuery = (fileId: number, query: SimbadQuery, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(SimbadQueryJob.start(this.nextId++, this.appStore, fileId, query)), options);
    };

    /**
     * Starts a job that lists the VizieR tables with sources in a part of the sky.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startVizierSearch = (query: VizierSearch, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(VizierSearchJob.start(this.nextId++, query)), options);
    };

    /**
     * Starts a job that loads the sources of VizieR tables in a part of the sky, as a catalog for
     * each table with sources there. The Online Data Query dialog does not change.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startVizierQuery = (fileId: number, query: VizierQuery, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(VizierQueryJob.start(this.nextId++, this.appStore, fileId, query)), options);
    };

    /**
     * Starts a job that loads an image of a HiPS survey and adds it to the open images. The result
     * has its file ID. The Online Data Query dialog does not change. The backend cannot stop the
     * request, so after a cancel the image is closed when it arrives.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startHipsImage = (settings: HipsImageSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(HipsImageJob.start(this.nextId++, this.appStore, settings)), options);
    };

    /**
     * Starts a job that sets the vector overlay of an open image and draws it. A setting that is left
     * out keeps the value that the image has. Cancelling the job removes the overlay.
     *
     * @throws A `ScriptingError` when the job cannot start. Then the overlay has not changed.
     */
    startVectorOverlay = (fileId: number, settings: VectorOverlayJobSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(VectorOverlayJob.start(this.nextId++, this.appStore, fileId, settings)), options);
    };

    /**
     * Starts a job that runs JavaScript in the page. The code is the body of an async function, as in
     * the snippet editor, and what it returns is the result of the job. The snippet editor does not
     * change. `cancelJob` drops the result, but it cannot stop the code.
     *
     * @throws A `ScriptingError` when the code has a syntax error.
     */
    startCode = (code: string, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(CodeJob.start(this.nextId++, code)), options);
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
     * makes for a moment or PV job are closed without being shown, and the contours of a contour job
     * are removed. The code of a code job cannot be stopped, so only its result is dropped. Does
     * nothing when the job has ended.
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
     * backend gets no new requirements. It answers the same statistics requirements again, so they
     * are sent again. It does not answer the same spectral requirements again, so the job must use
     * the profile that the backend sent before.
     */
    addNeed(kind: "stats" | "spectral", need: AnalysisNeed): boolean {
        const current = kind === "stats" ? this.appStore.statsRequirementsOf(need.fileId, need.regionId) : this.appStore.spectralRequirementsOf(need.fileId, need.regionId);
        const configs = (kind === "stats" ? (current as CARTA.SetStatsRequirements | undefined)?.statsConfigs : (current as CARTA.SetSpectralRequirements | undefined)?.spectralProfiles) ?? [];
        const isCovered = configs.some(config => config.coordinate === need.coordinate && need.statsTypes.every(type => config.statsTypes?.includes(type)));
        this.needs[kind].add(need);
        this.appStore.recalculateRequirements();
        if (isCovered && kind === "stats") {
            const requirements = this.appStore.statsRequirementsOf(need.fileId, need.regionId);
            if (requirements) {
                this.appStore.backendService.setStatsRequirements(requirements);
            }
        }
        return isCovered;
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
        addRegion: {params: ["fileId", "region"], job: false},
        listRegions: {params: ["fileId"], job: false},
        removeRegion: {params: ["fileId", "regionId"], job: false},
        startAnimation: {params: ["settings"], job: false},
        stopAnimation: {params: [], job: false},
        getAnimationState: {params: [], job: false},
        showSpectralLines: {params: ["widgetId", "lines", "options"], job: false},
        clearSpectralLines: {params: ["widgetId"], job: false},
        startMoments: {params: ["fileId", "settings", "options"], job: true},
        startPv: {params: ["fileId", "settings", "options"], job: true},
        startRegionStatistics: {params: ["fileId", "regionId", "settings", "options"], job: true},
        startSpectralProfile: {params: ["fileId", "regionId", "settings", "options"], job: true},
        startContours: {params: ["fileId", "settings", "options"], job: true},
        startVectorOverlay: {params: ["fileId", "settings", "options"], job: true},
        startCatalogOverlay: {params: ["catalogId", "settings", "options"], job: true},
        describeCatalog: {params: ["catalogId"], job: false},
        startCatalogFilter: {params: ["catalogId", "filters", "options"], job: true},
        startCatalogRows: {params: ["catalogId", "settings", "options"], job: true},
        startSimbadQuery: {params: ["fileId", "query", "options"], job: true},
        startVizierSearch: {params: ["query", "options"], job: true},
        startVizierQuery: {params: ["fileId", "query", "options"], job: true},
        startHipsImage: {params: ["settings", "options"], job: true},
        startCode: {params: ["code", "options"], job: true},
        getJob: {params: ["jobId"], job: false},
        listJobs: {params: [], job: false},
        cancelJob: {params: ["jobId"], job: false},
        deleteJob: {params: ["jobId"], job: false}
    };
}
