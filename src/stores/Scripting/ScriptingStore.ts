import type {CARTA} from "carta-protobuf";
import {observable} from "mobx";

import {ImageType, type SpectralSystem, type SpectralType, type SpectralUnit} from "enums";
import {InvalidWorkspaceError, type Point2D, type Workspace, WorkspaceExistsError, WorkspaceWriteError} from "models";
import {ApiService} from "services";
import {type AppStore} from "stores";
import {type ImageEllipse} from "stores/Frame/Region/ellipseInReference";
import {exportScreenshot} from "utilities";

import {type AddedKind, type AddedObject, listAdded, removeAdded} from "./AddedObjects";
import {type HistogramSettings, type RegionStatisticsSettings, type SpatialProfileSettings, type SpectralProfileSettings, startHistogram, startRegionStatistics, startSpatialProfile, startSpectralProfile} from "./AnalysisJobs";
import {AnimationJob, type AnimationSettings, type AnimationState, animationStateOf} from "./AnimationJob";
import {
    catalogDescriptionOf,
    CatalogLoadJob,
    type CatalogLoadSettings,
    CatalogOverlayJob,
    type CatalogOverlaySettings,
    CatalogQueryJob,
    type CatalogQuerySettings,
    removeCatalog,
    setCatalogStyle,
    VizierTableSearchJob,
    type VizierTableSearchSettings
} from "./CatalogJobs";
import {
    addCatalogTable,
    type CatalogPlotSettings,
    type CatalogRowsOptions,
    type CatalogTableSettings,
    type CatalogWidgetOptions,
    getCatalogRows,
    saveCatalog,
    type SaveCatalogSettings,
    type ScriptingCatalogRows,
    selectCatalogRows,
    type SelectCatalogRowsOptions,
    showCatalogPlot,
    showCatalogTable
} from "./CatalogTables";
import {CodeJob} from "./CodeJob";
import {SaveFileJob, type SaveFileSettings} from "./FileJobs";
import {type HipsImageSettings, HipsJob} from "./HipsJob";
import {type AxisValues, getAxisValues, getFileAxes, getImageAxes, type ImageAxisState, setAxisIndex} from "./ImageAxes";
import {ImageFittingJob, type ImageFittingSettings} from "./ImageFittingJob";
import {ImageGenerationJob, ImageGenerationJobs, type MomentJobSettings, type PvJobSettings} from "./ImageGenerationJobs";
import {getMasks, type MaskSettings, type MaskState, setMask} from "./ImageMasks";
import {type BeamSettings, getScaleBar, type ScaleBarSettings, type ScaleBarState, setBeam, setScaleBar} from "./ImageOverlays";
import {
    type ChannelMapSettings,
    type ClipSettings,
    imageOf,
    type OffsetCoordinateSettings,
    type RasterScalingSettings,
    setChannelMap,
    setClip,
    setOffsetCoordinates,
    setRasterScaling,
    setSpectralCoordinate,
    setSpectralSystem
} from "./ImageSettings";
import {applyLayout, deleteLayout, listLayouts, saveLayout, type SaveLayoutOptions, type ScriptingLayouts} from "./LayoutTools";
import {LineSearchJob, type LineSearchSettings} from "./LineJobs";
import {type Notice, NoticeLog} from "./NoticeLog";
import {OpenImageJob, type OpenImageSettings} from "./OpenImageJob";
import {type ContourSettings, startContours, startVectorOverlay, type VectorOverlaySettings} from "./OverlayJobs";
import {PhotometryJob, type PhotometryJobSettings, showLightCurve, showPhotometry, type ShowPhotometrySettings} from "./PhotometryTools";
import {whenPixelsAreKnown} from "./PixelState";
import {getPreferences, resetPreferences, type ScriptingPreference, setPreference, type SetPreferenceOptions} from "./PreferenceTools";
import {fitProfile, type ProfileFitSettings, type ProfileSmoothingSettings, type ScriptingProfile, smoothProfile} from "./ProfileTools";
import {showSpectralProfile, type ShowSpectralProfileSettings} from "./ProfileWidget";
import {PvPreviewJob, type PvPreviewJobSettings, PvPreviews} from "./PvPreviewJobs";
import {
    addEllipses,
    addRegion,
    changeRegion,
    clearRegions,
    type ClearRegionsOptions,
    exportRegions,
    type ExportRegionsSettings,
    measureText,
    type ScriptingState,
    selectRegions,
    setAnnulusAxes,
    stateOf,
    type TextBoxOptions
} from "./RegionTools";
import {type ChangesOptions, isReadingAction, ScriptActivity, type SessionChanges} from "./ScriptActivity";
import {ScriptConnection} from "./ScriptConnection";
import {ScriptingError, type ScriptingJob, type ScriptingJobKind, type ScriptingJobState, type ScriptingJobSummary} from "./ScriptingJob";
import {setRegionRotation, setRegionStyle, setWcsOverlay, type WcsOverlaySettings} from "./StyleSettings";
import {type TextBox} from "./TextBox";
import {getTimeSeries, setTimeSeries, type TimeSeriesState} from "./TimeSeriesTools";
import {type ExportedView, ViewExports, type ViewExportSettings} from "./ViewExports";
import {closeWidget, dockWidget, listWidgets, moveWidget, type ScriptingWidget, showWidget, type ShowWidgetOptions, type WidgetBounds} from "./WidgetTools";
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
}

/** The longest that a `start...` method waits for its job. */
/** The time for the answer to leave before the window closes */
const CLOSE_DELAY_MS = 200;
const MAX_WAIT_MS = 10000;

/** How many ended jobs are kept that a script has read, before the oldest are removed. */
const MAX_ENDED_JOBS = 100;
/** The same for the jobs whose end no script has read. A script that is gone never reads them. */
const MAX_UNREAD_JOBS = 1000;

/** How long `waitForDrawn` waits when the script does not say */
const DEFAULT_DRAWING_WAIT_MS = 60000;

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
    /** The ID of the latest notice that `alerts` returned */
    private lastNoticeId = 0;
    private readonly jobs = observable.map<number, ScriptingJob>({}, {deep: false});
    private readonly readJobs = new WeakSet<ScriptingJob>();
    private readonly expiredJobs = new Set<number>();
    private readonly generation: ImageGenerationJobs;
    private readonly pvPreviews: PvPreviews;
    private readonly viewExports: ViewExports;
    /** What changes in the session, and what scripts have added to it. */
    readonly activity: ScriptActivity;
    /** What the user sees of the scripts, and the stop. */
    readonly connection: ScriptConnection;

    constructor(private readonly appStore: AppStore) {
        this.activity = new ScriptActivity(appStore);
        this.connection = new ScriptConnection(appStore, () => Array.from(this.jobs.values()));
        this.pvPreviews = new PvPreviews(appStore);
        this.viewExports = new ViewExports(appStore, execute => this.activity.runCall(execute));
        this.generation = new ImageGenerationJobs(
            appStore,
            () => this.nextId++,
            job => this.add(job),
            () => this.jobs.values()
        );
    }

    /**
     * Notes a request before it runs, for the sign and the log.
     *
     * @throws A `ScriptingError` when the user has stopped the scripts.
     */
    receive({action, target, parameters}: CARTA.ScriptingRequest.$Properties) {
        if (this.connection.isStopped) {
            this.connection.noteRefusal();
            throw new ScriptingError("stopped_by_user", "The user stopped scripts in CARTA");
        }
        // A script asks all windows this to find the one it wants. The others are not in use then. The other one is sent by a timer.
        if (target === "scripting" && (action === "getWindowSummary" || action === "keepAlertsHidden")) {
            return;
        }
        this.connection.noteRequest(action ?? "", target ?? "", parameters ?? "", isReadingAction(action ?? ""));
    }

    /**
     * Tells the user the name of the script, such as that of an agent. The sign for scripts shows it.
     *
     * @throws A `ScriptingError` when the name is not text.
     */
    introduce = (name: string): void => {
        if (typeof name !== "string") {
            throw new ScriptingError("invalid_settings", "Give the name as text", "name");
        }
        this.connection.introduce(name);
    };

    /** Returns what a script needs to tell the windows apart: the file names of the images, in the order of the image list. */
    getWindowSummary = (): {images: string[]} => {
        return {images: this.appStore.frames.map(({filename}) => filename)};
    };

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
        return this.calculate([fileId], () => this.waitFor(this.generation.startMoments(fileId, settings), options));
    };

    /**
     * Starts a job that makes a PV image of the image with the file ID `fileId`.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startPv = (fileId: number, settings: PvJobSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.calculate([fileId], () => this.waitFor(this.generation.startPv(fileId, settings), options));
    };

    /**
     * Starts a job that fits 2D Gaussians to a closed region of an image. Region -1 is the whole image.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startImageFitting = (fileId: number, regionId: number, settings: ImageFittingSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.calculate([fileId], () => {
            const isFitting = Array.from(this.jobs.values()).some(job => job instanceof ImageFittingJob && job.isRunning && job.fileId === fileId);
            return this.waitFor(this.add(ImageFittingJob.start(this.nextId++, this.appStore, fileId, regionId, settings, isFitting)), options);
        });
    };

    /**
     * Starts a job that gets the statistics of a point or a closed region in one channel. Region -1 is the
     * whole image. The region is null when the settings have a shape.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startRegionStatistics = (fileId: number, regionId: number | null, settings?: RegionStatisticsSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.calculate([fileId], () => this.waitFor(this.add(startRegionStatistics(this.nextId++, this.appStore, fileId, regionId, settings)), options));
    };

    /**
     * Starts a job that gets the spectral profile of a point or a closed region. Region -1 is the whole
     * image. The region is null when the settings have a shape.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startSpectralProfile = (fileId: number, regionId: number | null, settings?: SpectralProfileSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.calculate([fileId], () => this.waitFor(this.add(startSpectralProfile(this.nextId++, this.appStore, fileId, regionId, settings)), options));
    };

    /**
     * Starts a job that gets the values along a line or a polyline in one channel. The region is null when
     * the settings have a shape.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startSpatialProfile = (fileId: number, regionId: number | null, settings?: SpatialProfileSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.calculate([fileId], () => this.waitFor(this.add(startSpatialProfile(this.nextId++, this.appStore, fileId, regionId, settings)), options));
    };

    /**
     * Starts a job that gets the histogram of a closed region in one channel. Region -1 is the whole image.
     * The region is null when the settings have a shape.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startHistogram = (fileId: number, regionId: number | null, settings?: HistogramSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.calculate([fileId], () => this.waitFor(this.add(startHistogram(this.nextId++, this.appStore, fileId, regionId, settings)), options));
    };

    /**
     * Starts a job that measures the brightness of a point source or of the pixels in a region: in one image, in the images of
     * the time series, in given images, or at the times of a cube.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startPhotometry = (fileId: number, regionId: number, settings: PhotometryJobSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.calculate(undefined, () => this.waitFor(this.add(PhotometryJob.start(this.nextId++, this.appStore, fileId, regionId, settings)), options));
    };

    /**
     * Starts a job that saves an image, or a part of it, as a new file on the backend.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startSaveFile = (fileId: number, settings: SaveFileSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.calculate([fileId], () => this.waitFor(this.add(SaveFileJob.start(this.nextId++, this.appStore, fileId, settings)), options));
    };

    /**
     * Starts a job that opens an image of a sky survey (HiPS), and adds it to the open images.
     *
     * @throws A `ScriptingError` when a workspace is loading, or when the settings are not valid.
     */
    startHipsImage = (settings: HipsImageSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(HipsJob.start(this.nextId++, this.appStore, settings)), options);
    };

    /**
     * Starts a job that searches Splatalogue for the spectral lines in a range of rest frequencies. The browser sends the query.
     *
     * @throws A `ScriptingError` when the settings are not valid, or when the browser is offline.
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
    startPvPreview = (fileId: number, settings: PvPreviewJobSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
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
     * after it applies the filters and the row limit. The job ends when every row is drawn. Its result has the
     * columns that were used and the number of sources.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startCatalogOverlay = (catalogId: number, settings?: CatalogOverlaySettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(CatalogOverlayJob.start(this.nextId++, this.appStore, catalogId, settings)), options);
    };

    /**
     * Starts a job that queries SIMBAD or VizieR for the objects in a circle, and opens each result as
     * a catalog on the image with the file ID `fileId`. It does not use the online query dialog or a
     * catalog widget. Draw a catalog with `startCatalogOverlay`.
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
     * Returns the columns, filters, overlay and style of a catalog.
     *
     * @throws A `ScriptingError` when there is no catalog with the file ID `catalogId`.
     */
    getCatalog = (catalogId: number) => {
        return catalogDescriptionOf(catalogId);
    };

    /** Returns every open catalog, or the catalogs of the image with the file ID `fileId`, as `getCatalog` describes them. */
    listCatalogs = (fileId?: number | null) => {
        const catalogStore = this.appStore.catalogStore;
        const ids = fileId === undefined || fileId === null ? Array.from(catalogStore.catalogProfileStores.keys()) : catalogStore.catalogsOn(fileId);
        return ids.sort((a, b) => a - b).map(catalogId => catalogDescriptionOf(catalogId));
    };

    /**
     * Changes the style of a catalog. It takes the keys of `getCatalog().style`, in the format that a
     * workspace saves. A key that is not given keeps its value.
     *
     * @throws A `ScriptingError` when there is no such catalog, when it reads rows, or when a column is not valid.
     */
    setCatalogStyle = (catalogId: number, style: Parameters<typeof setCatalogStyle>[1]) => {
        return setCatalogStyle(catalogId, style);
    };

    /**
     * Adds a table of a script to the image with the file ID `fileId`, as a catalog. No file is needed, and a workspace saves the rows. It
     * does not open a widget. It returns the catalog, as `getCatalog` does.
     *
     * @throws A `ScriptingError` when the image is not open, or when the table is not valid.
     */
    addCatalogTable = async (fileId: number, settings: CatalogTableSettings) => {
        const catalog = await addCatalogTable(this.appStore, fileId, settings);
        this.activity.addCatalog(catalog.catalogId);
        return catalog;
    };

    /**
     * Returns the rows that the table of a catalog holds, in its order, or only the selected ones. Selected rows that the table has not read are read first.
     *
     * @throws A `ScriptingError` when there is no such catalog, when it reads rows, when a column is not there or not read, or when the rows cannot be read.
     */
    getCatalogRows = (catalogId: number, options?: CatalogRowsOptions): Promise<ScriptingCatalogRows> => {
        return getCatalogRows(catalogId, options);
    };

    /**
     * Selects rows of a catalog by their numbers. An empty list clears the selection.
     *
     * @throws A `ScriptingError` when there is no such catalog, when it reads rows, or when the table does not show a row.
     */
    selectCatalogRows = (catalogId: number, rows: number[], options?: SelectCatalogRowsOptions): void => {
        selectCatalogRows(catalogId, rows, options);
    };

    /**
     * Shows a catalog in a table widget, and opens one when there is none. The image of the catalog becomes the active one.
     *
     * @throws A `ScriptingError` when there is no such catalog.
     */
    showCatalogTable = (catalogId: number, options?: CatalogWidgetOptions): ScriptingWidget => {
        return this.noteWidget(() => showCatalogTable(this.appStore, catalogId, options));
    };

    /**
     * Opens a scatter plot or a histogram of the columns of a catalog in a new widget. The image of the catalog becomes the active one.
     *
     * @throws A `ScriptingError` when there is no such catalog, when it reads rows, or when a setting is not valid.
     */
    showCatalogPlot = (catalogId: number, settings: CatalogPlotSettings): ScriptingWidget => {
        return this.noteWidget(() => showCatalogPlot(this.appStore, catalogId, settings));
    };

    /**
     * Saves a catalog from a query or a script to a VOTable on the backend, with all of its columns. It returns the number of rows.
     *
     * @throws A `ScriptingError` when the catalog is from a file, when the settings are not valid, or when the file exists and
     *         `canOverwrite` is not set.
     */
    saveCatalog = (catalogId: number, settings: SaveCatalogSettings): Promise<{numRows: number}> => {
        return saveCatalog(this.appStore, catalogId, settings);
    };

    /**
     * Closes a catalog and removes its overlay.
     *
     * @throws A `ScriptingError` when there is no such catalog, or when the backend does not close it.
     */
    removeCatalog = (catalogId: number): void => {
        removeCatalog(catalogId);
    };

    /**
     * Starts a job that sets and draws the contours of an image. It ends when all levels are there. Its result has the number of
     * vertices of each level. Cancelling it removes the contours.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startContours = (fileId: number, settings?: ContourSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        const isNew = !imageOf(this.appStore, fileId).contourConfig.isEnabled;
        const job = this.add(startContours(this.nextId++, this.appStore, fileId, settings));
        if (isNew) {
            this.activity.addedContours.add(imageOf(this.appStore, fileId));
        }
        return this.waitFor(job, options);
    };

    /**
     * Starts a job that sets and draws the vector overlay of an image. It ends when all vectors are there. Cancelling it removes them.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startVectorOverlay = (fileId: number, settings?: VectorOverlaySettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        const isNew = !imageOf(this.appStore, fileId).vectorOverlayConfig.isEnabled;
        const job = this.add(startVectorOverlay(this.nextId++, this.appStore, fileId, settings));
        if (isNew) {
            this.activity.addedVectorOverlays.add(imageOf(this.appStore, fileId));
        }
        return this.waitFor(job, options);
    };

    /**
     * Starts a job that runs JavaScript, as the code snippet dialog does. What the code returns becomes the result, as plain JSON. It works
     * only when the user has turned the code snippets on. Cancelling the job drops the result, but does not stop the code.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startCode = (code: string, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(CodeJob.start(this.nextId++, this.appStore, code)), options);
    };

    /**
     * Sets the channels and the grid of the channel map, also while the map is not shown.
     *
     * @throws A `ScriptingError` when a setting is not valid for the displayed image. Then nothing has changed.
     */
    setChannelMap = (settings: ChannelMapSettings): void => {
        setChannelMap(this.appStore, settings);
    };

    /**
     * Sets the scaling of the raster image, with its alpha or gamma.
     *
     * @throws A `ScriptingError` when the image is not open, or when a setting is not valid. Then nothing has changed.
     */
    setRasterScaling = (fileId: number, settings: RasterScalingSettings): void => {
        setRasterScaling(this.appStore, fileId, settings);
    };

    /**
     * Chooses the clip range of the raster image by a rule or a percentile, such as `{percentile: 99.9, regionId: 1}`, also for the planes that
     * it shows later.
     *
     * @returns after the range is applied. An image that is not shown yet, or that is in an animation, gets its range later.
     * @throws A `ScriptingError` when the image is not open, or when a setting is not valid. Then nothing has changed.
     */
    setClip = (fileId: number, settings: ClipSettings): Promise<void> => setClip(this.appStore, fileId, settings);

    /**
     * Sets the spectral system of an image, and of the images that are spectrally matched to it.
     *
     * @throws A `ScriptingError` when the image is not open, or when it cannot be shown in the system.
     */
    setSpectralSystem = (fileId: number, system: SpectralSystem): void => {
        setSpectralSystem(this.appStore, fileId, system);
    };

    /**
     * Sets the type and the unit of the spectral coordinate of an image, and of the images that are spectrally matched to it.
     *
     * @param unit - The default is the default unit of the type.
     * @throws A `ScriptingError` when the image is not open, or when it cannot be shown in the coordinate.
     */
    setSpectralCoordinate = (fileId: number, type: SpectralType, unit?: SpectralUnit | null): void => {
        setSpectralCoordinate(this.appStore, fileId, type, unit);
    };

    /**
     * Shows offset coordinates on an image and on the images that are spatially matched to it, or world coordinates again.
     *
     * @throws A `ScriptingError` when the image is not open, when it cannot have offset coordinates, or when the center is not on the sky.
     */
    setOffsetCoordinates = (fileId: number, settings: OffsetCoordinateSettings): void => {
        setOffsetCoordinates(this.appStore, fileId, settings);
    };

    /**
     * Changes settings of the WCS overlay, by section, such as `{title: {fontSize: 20}, grid: {isVisible: true}}`. They have the limits of
     * the settings panel.
     *
     * @throws A `ScriptingError` for a setting that does not exist, or that cannot have its value. Then nothing has changed.
     */
    setWcsOverlay = (settings: WcsOverlaySettings): void => {
        setWcsOverlay(this.appStore, settings);
    };

    /** Returns the settings of the scale bar of an image, and what is drawn now, or why nothing is drawn. */
    getScaleBar = (fileId: number): ScaleBarState => {
        return getScaleBar(this.appStore, fileId);
    };

    /**
     * Changes settings of the scale bar of an image, such as `{isVisible: true, lengthMode: "fixed", length: 100, unit: "au", distance: 140}`.
     * They have the limits of the settings panel.
     *
     * @returns The same as {@link getScaleBar}.
     * @throws A `ScriptingError` for a setting that cannot have its value, or for a scale bar that cannot be drawn. Then nothing has changed.
     */
    setScaleBar = (fileId: number, settings: ScaleBarSettings): ScaleBarState => {
        return setScaleBar(this.appStore, fileId, settings);
    };

    /**
     * Returns the axes of an image, in the order of the file: their names, such as "time", what the image uses them for, and the places that
     * it shows on the others.
     *
     * @throws A `ScriptingError` when the image is not open.
     */
    getImageAxes = (fileId: number): ImageAxisState[] => {
        return getImageAxes(this.appStore, fileId);
    };

    /** Returns the same as {@link getImageAxes} for a file that does not have to be open. */
    getFileAxes = (directory: string, file: string, hdu: string = ""): Promise<ImageAxisState[]> => {
        return getFileAxes(this.appStore, directory, file, hdu);
    };

    /**
     * Starts a job that opens an image, such as `{directory: "data", file: "a.fits", append: true}`, also with other uses of its axes than
     * usual, such as `{axes: {x: "frequency", y: "time"}, axisIndices: {ra: 10, dec: 12}}`.
     *
     * @throws A `ScriptingError` when a workspace is loading, or when images are open and `append` is not given.
     */
    startOpenImage = (settings: OpenImageSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(OpenImageJob.start(this.nextId++, this.appStore, settings, execute => this.activity.runCall(execute))), options);
    };

    /**
     * Shows another place on an axis that the image does not use, such as another time. The answer comes when the image has the place.
     *
     * @returns the index that the image has now.
     * @throws A `ScriptingError` for a place that cannot be chosen. Then nothing has changed.
     */
    setAxisIndex = (fileId: number, axis: string, index: number): Promise<number> => {
        return setAxisIndex(this.appStore, fileId, axis, index);
    };

    /** Returns the value of each pixel of an axis, as the file has them. The axes of the sky and of the polarizations have none. */
    getAxisValues = (fileId: number, axis: string): AxisValues => {
        return getAxisValues(this.appStore, fileId, axis);
    };

    /** Returns the images of the time series, and all of their times in the order in which they are played. */
    getTimeSeries = (): TimeSeriesState => {
        return getTimeSeries(this.appStore);
    };

    /**
     * Makes images the time series, in place of the present one. An empty list ends it.
     *
     * @returns The same as {@link getTimeSeries}.
     * @throws A `ScriptingError` for an image without a time. Then nothing has changed.
     */
    setTimeSeries = (fileIds: number[]): TimeSeriesState => {
        return setTimeSeries(this.appStore, fileIds);
    };

    /** Returns the masks by value of an image, at most one for each polarization. */
    getMasks = (fileId: number): MaskState[] => {
        return getMasks(this.appStore, fileId);
    };

    /**
     * Hides the pixels of an image outside or inside a range of values, such as `{min: 0.01}`. A hidden pixel is NaN in the image and in
     * all calculations, such as statistics, spectra and moments. The answer comes when the backend uses the mask.
     *
     * @param polarization - the polarization to mask, or null for the one that the image shows.
     * @param settings - the range, or null to remove the mask.
     * @returns The same as {@link getMasks}.
     * @throws A `ScriptingError` for a range that cannot be used. Then nothing has changed.
     */
    setMask = (fileId: number, polarization: number | null, settings: MaskSettings | null): Promise<MaskState[]> => {
        return setMask(this.appStore, fileId, polarization, settings);
    };

    /**
     * Changes settings of the beam of an image, such as `{corner: "top-left", shiftX: 20}`. They have the limits of the settings panel.
     *
     * @throws A `ScriptingError` for a setting that does not exist, or that cannot have its value. Then nothing has changed.
     */
    setBeam = (fileId: number, settings: BeamSettings): void => {
        setBeam(this.appStore, fileId, settings);
    };

    /**
     * Rotates a region to `rotation`, in degrees counter-clockwise.
     *
     * @throws A `ScriptingError` when the image has no such region, or when CARTA cannot rotate it, because the pixels are not square.
     */
    setRegionRotation = (fileId: number, regionId: number, rotation: number): void => {
        setRegionRotation(this.appStore, fileId, regionId, rotation);
    };

    /**
     * Changes styles of a region or an annotation, such as `{lineWidth: 2, fontSize: 20}`. They have the limits of the Region dialog.
     *
     * @throws A `ScriptingError` when the image has no such region, for a style that this kind of region does not have, or for one that
     *         cannot have its value. Then nothing has changed.
     */
    setRegionStyle = (fileId: number, regionId: number, settings: Record<string, unknown>): void => {
        setRegionStyle(this.appStore, fileId, regionId, settings);
    };

    /**
     * Returns the regions and the selection of each image, the widgets and the animator.
     *
     * @param isDetailed - lists each region. Otherwise only their number and the selection.
     */
    getState = (isDetailed?: boolean): ScriptingState => {
        return stateOf(this.appStore, isDetailed === true);
    };

    /**
     * Returns what changed in the session after the change number `since`, with the source of each change. Only the last change of each kind
     * is kept, such as the last place of a region.
     *
     * @throws A `ScriptingError` when an option is not valid.
     */
    getChanges = async (since: number = 0, options?: ChangesOptions): Promise<SessionChanges> => {
        if (!Number.isInteger(since) || since < 0) {
            throw new ScriptingError("invalid_settings", "Give the number of the last change that you know", "since");
        }
        if (options?.source !== undefined && !["user", "script", "unknown"].includes(options.source)) {
            throw new ScriptingError("invalid_settings", "The source must be one of: user, script, unknown", "options.source");
        }
        return this.activity.changesSince(since, options);
    };

    /** Lists what scripts have added to the session and is still there. */
    listAdded = (): AddedObject[] => {
        return listAdded(this.appStore, this.activity);
    };

    /**
     * Removes what scripts have added: regions, contours, vector overlays, catalogs, images, color blendings and widgets. It leaves what
     * the user has changed since, and images that something of the user needs.
     *
     * @param kinds - removes only these kinds. The default is all.
     * @throws A `ScriptingError` for a kind that does not exist.
     */
    removeAdded = (kinds?: AddedKind[] | null): {removed: AddedObject[]; kept: AddedObject[]} => {
        return removeAdded(this.appStore, this.activity, kinds);
    };

    /**
     * Selects regions of an image. An empty list selects none.
     *
     * @throws A `ScriptingError` when the image is not open, or has no such region.
     */
    selectRegions = (fileId: number, regionIds: number[]): void => {
        selectRegions(this.appStore, fileId, regionIds);
    };

    /**
     * Changes the outer and the inner semi-axes of an annulus, in the order of an ellipse. The center and the rotation stay.
     *
     * @throws A `ScriptingError` when the image has no such annulus, or when the axes cannot form one.
     */
    setAnnulusAxes = (fileId: number, regionId: number, outerSize: Point2D, innerSize: Point2D, ownerId?: number): void => {
        setAnnulusAxes(this.appStore, fileId, regionId, outerSize, innerSize, ownerId);
    };

    /**
     * Adds a region whose numbers are in the pixels of the image `ownerId`, and returns its ID.
     *
     * @throws A `ScriptingError` when the image is not open, or when its regions belong to another image now.
     */
    addRegion = async (fileId: number, ownerId: number, type: CARTA.RegionType, points: Point2D[], rotation: number = 0, name: string = ""): Promise<number> => {
        const region = await addRegion(this.appStore, fileId, ownerId, type, points, rotation, name);
        this.activity.add(region);
        return region.regionId;
    };

    /**
     * Calls a method of a region that changes its place or size, with numbers in the pixels of the image `ownerId`.
     *
     * @throws A `ScriptingError` when there is no such region or method, or when the regions belong to another image now.
     */
    changeRegion = (fileId: number, ownerId: number, regionId: number, method: string, args: unknown[]): void => {
        changeRegion(this.appStore, fileId, ownerId, regionId, method, args);
    };

    /**
     * Draws ellipses of an image as annotations. Their numbers are in the pixels of this image, also if another image has its regions.
     *
     * @throws A `ScriptingError` when the image is not open, or when the image that has the regions has no place for one of them.
     */
    addEllipses = async (fileId: number, ellipses: (ImageEllipse & {name?: string})[]): Promise<{regionId: number; regionType: CARTA.RegionType}[]> => {
        const regions = await addEllipses(this.appStore, fileId, ellipses);
        return regions.map(region => {
            this.activity.add(region);
            return {regionId: region.regionId, regionType: region.regionType};
        });
    };

    /**
     * Deletes all regions and annotations of an image, and returns their number.
     *
     * @throws A `ScriptingError` when the image is not open, or when other images have the same regions and `canDeleteShared` is not set.
     */
    clearRegions = (fileId: number, options?: ClearRegionsOptions): number => {
        return clearRegions(this.appStore, fileId, options);
    };

    /**
     * Writes regions of an image to a file on the backend.
     *
     * @throws A `ScriptingError` when the settings are not valid, or when the file exists and `canOverwrite` is not set.
     */
    exportRegions = (fileId: number, settings: ExportRegionsSettings): Promise<void> => {
        return exportRegions(this.appStore, fileId, settings);
    };

    /**
     * Returns the box of a text annotation, and whether it cuts off a part of the text. With `shouldFit`, it makes the box as large as the
     * text first.
     *
     * @throws A `ScriptingError` when the image has no text annotation with the ID.
     */
    measureText = (fileId: number, regionId: number, options?: TextBoxOptions): Promise<TextBox> => {
        return measureText(this.appStore, fileId, regionId, options, this.activity.runCall.bind(this.activity));
    };

    /**
     * Opens a new spectral profiler that shows the profile of a region, and with `settings.fit` also a fit, as `fitProfile` returns it.
     *
     * @throws A `ScriptingError` when the widget cannot show the profile, such as in other units than those of the fit.
     */
    showSpectralProfile = (fileId: number, regionId: number, settings?: ShowSpectralProfileSettings): ScriptingWidget => {
        return this.noteWidget(() => showSpectralProfile(this.appStore, fileId, regionId, settings));
    };

    /**
     * Shows a source in the photometry widget, which opens if it is not open. It can make one of the measured images active, because the widget follows the active image.
     *
     * @throws A `ScriptingError` when the widget cannot show these images, such as some that are not the time series.
     */
    showPhotometry = (fileId: number, regionId: number, settings: ShowPhotometrySettings): ScriptingWidget => {
        return this.noteWidget(() => showPhotometry(this.appStore, fileId, regionId, settings));
    };

    /**
     * Opens a new light curve widget with one curve. It can make one of the measured images active, because the widget follows the active image.
     *
     * @throws A `ScriptingError` when the widget cannot show these images, such as some that are not the time series.
     */
    showLightCurve = (fileId: number, regionId: number, settings: ShowPhotometrySettings): ScriptingWidget => {
        return this.noteWidget(() => showLightCurve(this.appStore, fileId, regionId, settings));
    };

    /** Lists the open widgets, docked and floating. */
    listWidgets = (): ScriptingWidget[] => {
        return listWidgets(this.appStore);
    };

    /**
     * Shows a widget of a type, such as "spatial-profiler", and returns it. It opens a floating one when none is open, or with `isNew`.
     *
     * @throws A `ScriptingError` when CARTA cannot open a widget of this type.
     */
    showWidget = (type: string, options?: ShowWidgetOptions): ScriptingWidget => {
        return this.noteWidget(() => showWidget(this.appStore, type, options));
    };

    /** Notes the widget that a script opens. */
    private noteWidget(show: () => ScriptingWidget): ScriptingWidget {
        const openIds = listWidgets(this.appStore).map(({id}) => id);
        const widget = show();
        if (!openIds.includes(widget.id)) {
            this.activity.addedWidgets.add(widget.id);
        }
        return widget;
    }

    /** Moves a widget to another place. Its ID can change, and it stays a widget of the user or of the script. */
    private replaceWidget(widgetId: string, move: () => ScriptingWidget): ScriptingWidget {
        const {addedWidgets} = this.activity;
        const widget = move();
        if (widget.id !== widgetId && addedWidgets.delete(widgetId)) {
            addedWidgets.add(widget.id);
        }
        return widget;
    }

    /**
     * Makes a floating widget a tab beside the image. It returns the widget, whose ID can have changed.
     *
     * @throws A `ScriptingError` when no such widget is open, or when it is in a browser window of its own.
     */
    dockWidget = (widgetId: string): ScriptingWidget => {
        return this.replaceWidget(widgetId, () => dockWidget(this.appStore, widgetId));
    };

    /**
     * Moves or resizes a widget above the layout. A docked widget floats first. It returns the widget, whose ID can have changed.
     *
     * @throws A `ScriptingError` when no such widget is open, when it cannot float, or when a value is not valid.
     */
    moveWidget = (widgetId: string, bounds: WidgetBounds): ScriptingWidget => {
        return this.replaceWidget(widgetId, () => moveWidget(this.appStore, widgetId, bounds));
    };

    /**
     * Closes a widget, as its close button does.
     *
     * @throws A `ScriptingError` when no such widget is open, or when it cannot be closed.
     */
    closeWidget = (widgetId: string): void => {
        closeWidget(this.appStore, widgetId);
    };

    /** Lists the layouts: those of CARTA, and those that the user has saved. */
    listLayouts = (): ScriptingLayouts => {
        return listLayouts(this.appStore);
    };

    /**
     * Applies a layout. It replaces every widget.
     *
     * @throws A `ScriptingError` when there is no such layout, or when it cannot be applied.
     */
    applyLayout = (name: string): void => {
        applyLayout(this.appStore, name);
    };

    /**
     * Saves the present layout for the user, who keeps it after the session.
     *
     * @throws A `ScriptingError` when the name cannot be used or is taken, or when the layout cannot be saved.
     */
    saveLayout = (name: string, options?: SaveLayoutOptions): Promise<void> => {
        return saveLayout(this.appStore, name, options);
    };

    /**
     * Deletes a layout that the user has saved.
     *
     * @throws A `ScriptingError` when there is no such layout, or when it cannot be deleted.
     */
    deleteLayout = (name: string): Promise<void> => {
        return deleteLayout(this.appStore, name);
    };

    /**
     * Returns the preferences that a script can read, by name.
     *
     * @throws A `ScriptingError` when one of the names does not exist.
     */
    getPreferences = (names?: string[]): Record<string, ScriptingPreference> => {
        return getPreferences(this.appStore, names);
    };

    /**
     * Closes the window of the desktop app, as the user does with its close button. The app keeps the session for the user, and ends the
     * server of the window. The answer comes before the window closes.
     *
     * @throws A `ScriptingError` in a browser, which does not let a page close its tab.
     */
    closeWindow = (): void => {
        if (!window.location.protocol.startsWith("file")) {
            throw new ScriptingError("invalid_settings", "Only a window of the desktop app can be closed. The user has to close a tab of a browser");
        }
        setTimeout(() => window.close(), CLOSE_DELAY_MS);
    };

    /**
     * Sets a preference: for the user, who keeps it after the session, or for this session only.
     *
     * @throws A `ScriptingError` when the preference does not exist, when only the user can change it, or when it cannot have the value.
     */
    setPreference = (name: string, value: unknown, options?: SetPreferenceOptions): Promise<void> => {
        return setPreference(this.appStore, name, value, options);
    };

    /**
     * Sets preferences back to their defaults, or, for this session only, to the values that the user has stored.
     *
     * @throws A `ScriptingError` for a preference that does not exist, or that only the user can change.
     */
    resetPreferences = (names: string[], options?: SetPreferenceOptions): Promise<void> => {
        return resetPreferences(this.appStore, names, options);
    };

    /**
     * Starts a job that plays an animation with the animator. It is done when the range was played once, or, with `loop`, when the user or a
     * script stops the animation. Cancelling it stops the animation.
     *
     * @throws A `ScriptingError` when the job cannot start.
     */
    startAnimation = (settings?: AnimationSettings, options?: JobStartOptions): Promise<ScriptingJobState> => {
        return this.waitFor(this.add(AnimationJob.start(this.nextId++, this.appStore, settings)), options);
    };

    /** Stops the animation, also one that the user started. Does nothing when none plays. Returns the animator as it is then. */
    stopAnimation = (): AnimationState => {
        this.appStore.animatorStore.stopAnimation();
        return animationStateOf(this.appStore);
    };

    /** Returns whether an animation plays, with the settings of the animator and what is shown now. */
    getAnimation = (): AnimationState => {
        return animationStateOf(this.appStore);
    };

    /**
     * Returns the status, progress and result of a job.
     *
     * @throws A `ScriptingError` when there is no job with the ID `jobId`.
     */
    getJob = (jobId: number): ScriptingJobState => {
        return this.read(this.jobOf(jobId));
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

    /**
     * Waits until the image view has drawn everything: tiles, the shown channel, contours, vector overlays, catalogs and PV
     * previews. Call it before an export.
     *
     * @param options - `timeoutMs` is the longest wait, in milliseconds. The default is 60 seconds.
     * @returns whether everything was drawn, and what the view still waited for when the time ran out: "tiles", "channel", "axisPositions",
     *          "contours", "vectorOverlay", "catalogs", "pvPreview" or "canvas".
     */
    waitForDrawn = async (options?: {timeoutMs?: number}): Promise<{isComplete: boolean; pending: string[]}> => {
        const timeoutMs = Number(options?.timeoutMs) > 0 ? Number(options?.timeoutMs) : DEFAULT_DRAWING_WAIT_MS;
        const {stopSignal} = this.connection;
        const pending = await this.appStore.waitForImageData(timeoutMs, stopSignal);
        stopSignal.throwIfAborted();
        return {isComplete: pending.length === 0, pending};
    };

    /**
     * Exports the image view as a PNG, an SVG or a PDF, also at another size or resolution or of another image or channel. The view is as
     * before afterwards, also after an error or a stop.
     *
     * @throws A `ScriptingError` when a setting is not valid, when the view shows no active image, when what it shows is changed
     * meanwhile (`view_changed`), when an image of the view is closed, or when the connection is lost.
     */
    exportView = (settings: ViewExportSettings = {}): Promise<ExportedView> => {
        return this.viewExports.add(settings, this.connection.stopSignal);
    };

    /**
     * Returns the alerts and toasts shown since the last call, the oldest first. The session keeps the latest 200.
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
     * Makes an image or a color blending the active one.
     *
     * @throws A `ScriptingError` when it is not open any more.
     */
    makeActive = (type: ImageType.FRAME | ImageType.COLOR_BLENDING, id: number): void => {
        const {imageViewConfigStore} = this.appStore;
        if (!imageViewConfigStore.getImage(imageViewConfigStore.getImageListIndex(type, id))) {
            throw new ScriptingError("image_not_open", `No ${type === ImageType.COLOR_BLENDING ? "color blending" : "image"} with the ID ${id} is open`);
        }
        this.appStore.setActiveImageById(type, id);
    };

    /**
     * Sets whether alerts open as dialogs. A script that drives a headless browser turns them off. Then nobody needs to close them:
     * an alert is only kept for `alerts`, and an alert that asks a question is answered with No.
     *
     * @param script - a name for the script. Its alerts are then hidden only for a minute, unless it calls `keepAlertsHidden`, so that
     *     they come back when the script is gone. A stop also brings them back.
     */
    setAlertsShown = (isShown: boolean, script?: string): void => {
        const log = NoticeLog.Instance;
        if (script === undefined) {
            log.areAlertsShown = isShown !== false;
        } else if (isShown === false) {
            log.hideAlertsFor(script);
        } else {
            log.endHidingFor(script);
        }
    };

    /** Hides the alerts for another minute for a script that has hidden them with `setAlertsShown`. */
    keepAlertsHidden = (script: string): void => {
        NoticeLog.Instance.hideAlertsFor(script);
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
     * @param options - `canOverwrite` replaces a stored workspace of the same name. The default is false.
     * @returns the stored name, and the items that the workspace leaves out.
     * @throws A `ScriptingError` when the name is not valid or is taken, when the storage is read-only, when the
     *         GUI would not save now (`save_blocked`, with the reason of the GUI), or when the
     *         storage refuses the workspace.
     */
    saveWorkspace = async (name: string, options?: {canOverwrite?: boolean}): Promise<{name: string; issues: ScriptingWorkspaceIssue[]}> => {
        const workspaceName = workspaceNameOf(name);
        if (this.appStore.isWorkspaceStorageReadOnly) {
            throw new ScriptingError("read_only", "Workspaces cannot be saved in read-only mode");
        }
        const canOverwrite = options?.canOverwrite === true;
        if (!canOverwrite && (await this.listWorkspaces()).some(item => item.name === workspaceName)) {
            throw new ScriptingError("workspace_exists", `There is already a workspace "${workspaceName}"`, "name");
        }
        this.throwIfCaptureBlocked();
        const {workspace, issues} = await this.captureWorkspace(workspaceName, true);
        let saved: Workspace | undefined;
        try {
            saved = await this.appStore.apiService.setWorkspace(workspaceName, workspace, canOverwrite);
        } catch (err) {
            // Another window or session can have saved the name since the list was read.
            if (err instanceof WorkspaceExistsError) {
                throw new ScriptingError("workspace_exists", `There is already a workspace "${workspaceName}"`, "name");
            }
            throw new ScriptingError(err instanceof InvalidWorkspaceError ? "invalid_workspace" : "storage_failed", err instanceof WorkspaceWriteError ? err.message : "The workspace could not be stored");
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
        const {workspace, issues} = await this.captureWorkspace("exported workspace", options?.thumbnail === true);
        return {workspace, issues: issuesOf(issues)};
    };

    /**
     * Shares a stored workspace, as the Share Workspace dialog does. Whoever is signed in to the same server can open it with the link. CARTA
     * cannot take this back, except by deleting the workspace. It does not give access to the files of the images.
     *
     * @returns the link.
     * @throws A `ScriptingError` when no server keeps the workspaces, when there is no workspace with the name, or when the server does not
     *         share it.
     */
    shareWorkspace = async (name: string): Promise<{name: string; url: string}> => {
        const workspaceName = workspaceNameOf(name);
        if (!ApiService.isUserDataOnServer) {
            throw new ScriptingError("sharing_unavailable", "Workspaces can be shared only when a server keeps them, such as with the CARTA controller");
        }
        const list = await this.appStore.apiService.getWorkspaceList();
        const item = list?.find(other => other.name === workspaceName);
        if (!item) {
            throw new ScriptingError("workspace_not_found", `There is no workspace "${workspaceName}"`, "name");
        }
        const key = item.id && (await this.appStore.apiService.getSharedWorkspaceKey(item.id));
        if (!key) {
            throw new ScriptingError("sharing_unavailable", `The server did not share the workspace "${workspaceName}"`);
        }
        return {name: workspaceName, url: `${window.location.href.split("?")[0]}?key=${key}`};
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

    /** Captures the session as a workspace. A setting with a value that a workspace cannot have is refused, so that the script can change it. */
    private async captureWorkspace(name: string, shouldTakeThumbnail: boolean) {
        try {
            return await this.appStore.captureWorkspace(name, shouldTakeThumbnail);
        } catch (err) {
            throw err instanceof InvalidWorkspaceError ? new ScriptingError("invalid_workspace", err.message) : err;
        }
    }

    private throwIfCaptureBlocked() {
        const blocker = this.appStore.workspaceCaptureBlocker;
        if (blocker) {
            throw new ScriptingError("save_blocked", blocker);
        }
    }

    /** Returns whether a job that adds images to the session is running. */
    hasRunningImageJobs(): boolean {
        return Array.from(this.jobs.values()).some(job => job.isRunning && IMAGE_JOB_KINDS.includes(job.kind));
    }

    private add<T extends ScriptingJob>(job: T): T {
        this.jobs.set(job.id, job);
        this.activity.followJob(job, () => this.noteAdded(job));
        void job.ended.then(() => this.removeOldJobs());
        return job;
    }

    /** Starts a calculation when it is known which pixels the images have. */
    private calculate<T>(fileIds: number[] | undefined, start: () => Promise<T>): Promise<T> {
        return whenPixelsAreKnown(this.appStore, fileIds, start);
    }

    /** Notes the images and the catalogs that a job has added. */
    private noteAdded(job: ScriptingJob) {
        if (job instanceof ImageGenerationJob) {
            this.activity.addImages(job.images.map(image => image.fileId));
        } else if (job instanceof HipsJob || job instanceof OpenImageJob) {
            this.activity.addImages([job.result?.fileId]);
        } else if (job instanceof ImageFittingJob) {
            this.activity.addImages([job.result?.modelImage, job.result?.residualImage]);
        } else if (job instanceof CatalogLoadJob && job.result) {
            this.activity.addCatalog(job.result.catalogId);
        } else if (job instanceof CatalogQueryJob) {
            job.result?.catalogs.forEach(catalog => this.activity.addCatalog(catalog.catalogId));
        }
    }

    /** Returns what a script reads about a job, and remembers that it knows the end. */
    private read(job: ScriptingJob): ScriptingJobState {
        if (!job.isRunning) {
            this.readJobs.add(job);
            this.removeOldJobs();
        }
        return job.state;
    }

    /** Removes the oldest ended jobs when there are too many. Those that a script has read go first. */
    private removeOldJobs() {
        const ended = Array.from(this.jobs.values()).filter(job => !job.isRunning);
        const [read, unread] = [ended.filter(job => this.readJobs.has(job)), ended.filter(job => !this.readJobs.has(job))];
        for (const job of [...read.slice(0, Math.max(read.length - MAX_ENDED_JOBS, 0)), ...unread.slice(0, Math.max(unread.length - MAX_UNREAD_JOBS, 0))]) {
            this.jobs.delete(job.id);
            this.expiredJobs.add(job.id);
        }
    }

    private jobOf(jobId: number): ScriptingJob {
        const job = this.jobs.get(jobId);
        if (!job && this.expiredJobs.has(jobId)) {
            throw new ScriptingError("job_expired", `The result of job ${jobId} is not kept any more, because too many jobs ended after it. Read each result before starting many more jobs`);
        }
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
        return this.read(job);
    }

    /** The methods that `describe` lists. */
    private static readonly Methods: Record<string, MethodDescription> = {
        describe: {params: [], job: false},
        getWindowSummary: {params: [], job: false},
        startMoments: {params: ["fileId", "settings", "options"], job: true},
        startPv: {params: ["fileId", "settings", "options"], job: true},
        startImageFitting: {params: ["fileId", "regionId", "settings", "options"], job: true},
        startRegionStatistics: {params: ["fileId", "regionId", "settings", "options"], job: true},
        startSpectralProfile: {params: ["fileId", "regionId", "settings", "options"], job: true},
        startSpatialProfile: {params: ["fileId", "regionId", "settings", "options"], job: true},
        startHistogram: {params: ["fileId", "regionId", "settings", "options"], job: true},
        startPhotometry: {params: ["fileId", "regionId", "settings", "options"], job: true},
        getJob: {params: ["jobId"], job: false},
        listJobs: {params: [], job: false},
        cancelJob: {params: ["jobId"], job: false},
        deleteJob: {params: ["jobId"], job: false},
        waitForDrawn: {params: ["options"], job: false},
        exportView: {params: ["settings"], job: false},
        makeActive: {params: ["type", "id"], job: false},
        alerts: {params: ["options"], job: false},
        setAlertsShown: {params: ["isShown", "script"], job: false},
        keepAlertsHidden: {params: ["script"], job: false},
        listWorkspaces: {params: [], job: false},
        saveWorkspace: {params: ["name", "options"], job: false},
        exportWorkspace: {params: ["options"], job: false},
        deleteWorkspace: {params: ["name"], job: false},
        startLoadWorkspace: {params: ["name", "settings", "options"], job: true},
        startImportWorkspace: {params: ["workspace", "settings", "options"], job: true},
        startSaveFile: {params: ["fileId", "settings", "options"], job: true},
        startLineSearch: {params: ["settings", "options"], job: true},
        smoothProfile: {params: ["profile", "settings"], job: false},
        fitProfile: {params: ["profile", "settings"], job: false},
        startPvPreview: {params: ["fileId", "settings", "options"], job: true},
        getPvPreview: {params: ["previewId"], job: false},
        listPvPreviews: {params: [], job: false},
        stopPvPreview: {params: ["previewId"], job: false},
        startLoadCatalog: {params: ["fileId", "settings", "options"], job: true},
        startCatalogOverlay: {params: ["catalogId", "settings", "options"], job: true},
        startQueryCatalog: {params: ["fileId", "settings", "options"], job: true},
        startSearchVizierTables: {params: ["settings", "options"], job: true},
        getCatalog: {params: ["catalogId"], job: false},
        listCatalogs: {params: ["fileId"], job: false},
        setCatalogStyle: {params: ["catalogId", "style"], job: false},
        removeCatalog: {params: ["catalogId"], job: false},
        startContours: {params: ["fileId", "settings", "options"], job: true},
        startVectorOverlay: {params: ["fileId", "settings", "options"], job: true},
        startCode: {params: ["code", "options"], job: true},
        listWidgets: {params: [], job: false},
        showWidget: {params: ["type", "options"], job: false},
        closeWidget: {params: ["widgetId"], job: false},
        listLayouts: {params: [], job: false},
        applyLayout: {params: ["name"], job: false},
        saveLayout: {params: ["name", "options"], job: false},
        deleteLayout: {params: ["name"], job: false},
        closeWindow: {params: [], job: false},
        getPreferences: {params: ["names"], job: false},
        setPreference: {params: ["name", "value", "options"], job: false},
        resetPreferences: {params: ["names", "options"], job: false},
        setChannelMap: {params: ["settings"], job: false},
        setRasterScaling: {params: ["fileId", "settings"], job: false},
        setClip: {params: ["fileId", "settings"], job: false},
        setSpectralSystem: {params: ["fileId", "system"], job: false},
        setSpectralCoordinate: {params: ["fileId", "type", "unit"], job: false},
        setOffsetCoordinates: {params: ["fileId", "settings"], job: false},
        setWcsOverlay: {params: ["settings"], job: false},
        getScaleBar: {params: ["fileId"], job: false},
        setScaleBar: {params: ["fileId", "settings"], job: false},
        setBeam: {params: ["fileId", "settings"], job: false},
        getImageAxes: {params: ["fileId"], job: false},
        getFileAxes: {params: ["directory", "file", "hdu"], job: false},
        startOpenImage: {params: ["settings", "options"], job: true},
        setAxisIndex: {params: ["fileId", "axis", "index"], job: false},
        getAxisValues: {params: ["fileId", "axis"], job: false},
        getTimeSeries: {params: [], job: false},
        setTimeSeries: {params: ["fileIds"], job: false},
        getMasks: {params: ["fileId"], job: false},
        setMask: {params: ["fileId", "polarization", "settings"], job: false},
        setRegionStyle: {params: ["fileId", "regionId", "settings"], job: false},
        startAnimation: {params: ["settings", "options"], job: true},
        stopAnimation: {params: [], job: false},
        getAnimation: {params: [], job: false},
        startHipsImage: {params: ["settings", "options"], job: true},
        getState: {params: ["isDetailed"], job: false},
        selectRegions: {params: ["fileId", "regionIds"], job: false},
        setAnnulusAxes: {params: ["fileId", "regionId", "outerSize", "innerSize", "ownerId"], job: false},
        addRegion: {params: ["fileId", "ownerId", "type", "points", "rotation", "name"], job: false},
        changeRegion: {params: ["fileId", "ownerId", "regionId", "method", "args"], job: false},
        addEllipses: {params: ["fileId", "ellipses"], job: false},
        clearRegions: {params: ["fileId", "options"], job: false},
        exportRegions: {params: ["fileId", "settings"], job: false},
        measureText: {params: ["fileId", "regionId", "options"], job: false},
        getChanges: {params: ["since", "options"], job: false},
        listAdded: {params: [], job: false},
        removeAdded: {params: ["kinds"], job: false},
        introduce: {params: ["name"], job: false},
        addCatalogTable: {params: ["fileId", "settings"], job: false},
        getCatalogRows: {params: ["catalogId", "options"], job: false},
        selectCatalogRows: {params: ["catalogId", "rows", "options"], job: false},
        showCatalogTable: {params: ["catalogId", "options"], job: false},
        showCatalogPlot: {params: ["catalogId", "settings"], job: false},
        showSpectralProfile: {params: ["fileId", "regionId", "settings"], job: false},
        showPhotometry: {params: ["fileId", "regionId", "settings"], job: false},
        showLightCurve: {params: ["fileId", "regionId", "settings"], job: false},
        dockWidget: {params: ["widgetId"], job: false},
        moveWidget: {params: ["widgetId", "bounds"], job: false},
        shareWorkspace: {params: ["name"], job: false},
        setRegionRotation: {params: ["fileId", "regionId", "rotation"], job: false},
        saveCatalog: {params: ["catalogId", "settings"], job: false},
        screenshot: {params: ["options"], job: false}
    };
}
