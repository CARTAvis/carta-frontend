import {Colors, type OptionProps} from "@blueprintjs/core";
import * as AST from "ast_wrapper";
import axios from "axios";
import * as CARTACompute from "carta_computation";
import {CARTA} from "carta-protobuf";
import {type ChartConfiguration} from "chart.js";
import * as GSL from "gsl_wrapper";
import * as _ from "lodash";
import Long from "long";
import {action, autorun, comparer, computed, flow, flowResult, makeObservable, observable, ObservableMap, reaction, runInAction, untracked, when} from "mobx";
import * as Path from "path-browserify";
import * as Semver from "semver";

import {CustomWidgetComponent, getImageViewCanvas, PvGeneratorComponent} from "components";
import {AppToaster, ErrorToast, SuccessToast, WarningToast} from "components/Shared";
import {
    AnimationMode,
    BrowserMode,
    CatalogSystemType,
    CatalogType,
    ConnectionStatus,
    DialogId,
    ImageType,
    ImageViewLayer,
    PreferenceKeys,
    RegionId as RegionIdType,
    SpectralType,
    SystemType,
    TelemetryAction,
    VectorOverlaySource,
    WCSMatchingType,
    WorkspaceItemKind
} from "enums";
import * as Enums from "enums";
import {
    CARTA_INFO,
    type CatalogInfo,
    COMPUTED_POLARIZATIONS,
    describeNewerWorkspace,
    type FileId,
    FloatingObjzIndexManager,
    type FrameView,
    type ImageItem,
    type ImageViewItem,
    momentsMade,
    NewerWorkspaceError,
    newerWorkspaceVersion,
    NONLINEAR_SPECTRAL_AXIS_MESSAGE,
    type Point2D,
    PresetLayout,
    type RegionId,
    Theme,
    type TileCoordinate,
    ToFileListFilterMode,
    type Workspace,
    WorkspaceConfig,
    type WorkspaceFile,
    type WorkspaceImagePlane,
    type WorkspaceIssue,
    WorkspaceWriteError
} from "models";
import {ApiService, BackendService, ScriptingService, type StreamedMessage, TelemetryService, TileService, type TileStreamDetails} from "services";
import {
    AlertStore,
    AnimatorStore,
    CatalogOnlineQueryProfileStore,
    CatalogOnlineQueryStore,
    CatalogProfileStore,
    CatalogStore,
    ChannelMapStore,
    DialogStore,
    DynamicLayoutStore,
    FileBrowserStore,
    HelpStore,
    HipsQueryStore,
    ImageFittingStore,
    ImageViewConfigStore,
    LayoutStore,
    type LogEntry,
    LogStore,
    OverlaySettings,
    PreferenceStore,
    type RegionFileType,
    SnippetStore,
    SpatialProfileStore,
    SpectralProfileStore,
    TimeSeriesStore,
    WidgetConfig,
    WidgetsStore
} from "stores";
import {CustomUIStore, toCustomUIHostId} from "stores/CustomUI/CustomUIStore";
import {type CompassAnnotationStore, CURSOR_REGION_ID, type FrameInfo, FrameStore, type ImageGenerationRequest, type PointAnnotationStore, type RegionStore, type RulerAnnotationStore, type TextAnnotationStore} from "stores/Frame";
import {type HookEvent, HookStore} from "stores/Hook/HookStore";
import {ImageGenerationJobStore} from "stores/ImageGeneration/ImageGenerationJobStore";
import {ImageRequestCancelledError, type ImageRequestOptions, momentProblemOf, pvProblemOf, regionShapeOf, requestPlaneOf} from "stores/ImageGeneration/ImageGenerationRequests";
import {RegionDataRequests} from "stores/RegionData/RegionDataRequests";
import {AUTO_HISTOGRAM_CONFIG_KEY, getHistogramConfigKey, HistogramWidgetStore, type PvGeneratorWidgetStore, SpatialProfileWidgetStore, SpectralProfileWidgetStore, StatsWidgetStore, StokesAnalysisWidgetStore} from "stores/Widgets";
import {CHECK_WINDOW_SIZE_PARAM} from "stores/Workspace/WorkspaceFieldOfView";
import {WorkspaceIdRegistry} from "stores/Workspace/WorkspaceIdRegistry";
import {type WorkspaceRecoveryStore} from "stores/Workspace/WorkspaceRecoveryStore";
import {type WorkspaceLeftOutItems, type WorkspaceRepointedSources, WorkspaceRestorer, type WorkspaceSourceChanges} from "stores/Workspace/WorkspaceRestorer";
import {WorkspaceSnapshotter} from "stores/Workspace/WorkspaceSnapshotter";
import {
    type CatalogTableColumn,
    Distinct,
    downloadBlob,
    exportScreenshot,
    getColorForTheme,
    getExportFileName,
    getPasteRegionOffset,
    GetRequiredTiles,
    GetTileCompressionQuality,
    mapToObject,
    markAsScriptingMap,
    offsetPointsToAvoidCollision,
    parseSnippetParameters,
    processCatalogTable,
    ProtobufProcessing,
    type RegionClipboardData,
    type RegionClipboardItem,
    scriptingMapToObject,
    stripSnippetParameters
} from "utilities";
import * as Utils from "utilities";

import GitCommit from "../../static/gitInfo";

interface FrameOption extends OptionProps {
    hasZAxis: boolean;
}

interface ViewUpdate {
    tiles: TileCoordinate[];
    fileId: number;
    channel: number;
    stokes: number;
    focusPoint: Point2D;
    headerUnit: string;
}

interface ChannelUpdate {
    frame: FrameStore;
    channel: number;
    stokes: number;
}

const IMPORT_REGION_BATCH_SIZE = 1000;
const EXPORT_IMAGE_DELAY = 500;
// The longest wait for vector overlays in an image export, in ms. The backend sends no data when it cannot compute an overlay.
const VECTOR_OVERLAY_TIMEOUT = 60000;
export const PREVIEW_PV_FILEID = -2;

export function scaleZoomForImageRatio(frame: Pick<FrameStore, "effectiveZoomLevel" | "isAxisZoomable" | "zoomLevel">, imageRatioScale: number): Point2D {
    const zoom = frame.isAxisZoomable ? frame.effectiveZoomLevel : {x: frame.zoomLevel, y: frame.zoomLevel};
    return {x: zoom.x * imageRatioScale, y: zoom.y * imageRatioScale};
}

export function restoreWorkspaceZoom(frame: FrameStore, workspaceZoom: Pick<WorkspaceFile, "axisZoomLevel" | "zoomAxis" | "zoomLevel">) {
    const zoomFrame = frame.spatialReference ?? frame;
    const axisZoom = workspaceZoom.axisZoomLevel;
    if (zoomFrame.isAxisZoomable && axisZoom && typeof axisZoom.x === "number" && typeof axisZoom.y === "number" && axisZoom.x > 0 && axisZoom.y > 0 && isFinite(axisZoom.x) && isFinite(axisZoom.y)) {
        zoomFrame.setAxisZoom(axisZoom.x, axisZoom.y);
    } else if (workspaceZoom.zoomLevel && workspaceZoom.zoomLevel > 0) {
        if (zoomFrame.isAxisZoomable) {
            zoomFrame.setAxisZoom(workspaceZoom.zoomLevel, workspaceZoom.zoomLevel);
        } else {
            // Set the zoom of each axis too. Matching copies it to an image that stops matching.
            frame.zoomLevel = workspaceZoom.zoomLevel;
            frame.axisZoomLevel = {x: workspaceZoom.zoomLevel, y: workspaceZoom.zoomLevel};
        }
    }
    if (zoomFrame.isAxisZoomable && (workspaceZoom.zoomAxis === "x" || workspaceZoom.zoomAxis === "y")) {
        zoomFrame.setZoomAxis(workspaceZoom.zoomAxis);
    }
}

export function scaleFrameZoom(frame: FrameStore, imageRatioScale: number) {
    const zoom = scaleZoomForImageRatio(frame, imageRatioScale);
    if (frame.isAxisZoomable) {
        frame.setAxisZoom(zoom.x, zoom.y);
    } else {
        frame.setZoom(zoom.x, true);
    }
}

/**
 * The stage that a workspace restore is in, and the item of the stage that it is working on. For
 * example, "Opening catalogs", item 2 of 5, "from the VizieR query for I/239/hip_main".
 */
export interface WorkspaceRestoreProgress {
    stage: string;
    /** The position of the item in this round of the stage, counted from 1. A retry starts a new round. */
    index?: number;
    /** The number of items in this round of the stage. */
    count?: number;
    /** The name of the item, as the user knows it. */
    item?: string;
}

/** What the last workspace restore could not bring back as saved. */
export interface WorkspaceRestoreReport {
    /** The name of the workspace, as the user knows it. */
    name: string;
    issues: WorkspaceIssue[];
    /** The files that the user chose during the restore, for the images and catalogs that opened from them. */
    repointed?: WorkspaceRepointedSources;
    /**
     * The name that the workspace is stored under, when the new locations can be written to it. It
     * is set when the user opened the workspace by this name and may change it. It is not set for a
     * workspace opened through a shared link.
     */
    storedName?: string;
    /** The version of the workspace, when a newer version of CARTA saved it. */
    newerVersion?: number;
}

/** What a workspace load is waiting for. */
export interface WorkspaceLoadingStep {
    description: string;
    progress: number;
    /** Skips this step and continues with the rest of the load, when that is possible. */
    onSkip?: () => void;
    /** When the step stops waiting, in milliseconds since 1970, as `Date.now()` gives. The dialog counts down to it. */
    deadline?: number;
}

/** The result of writing new locations and mirrors to a stored workspace. */
export type WorkspaceSourceWriteResult =
    /**
     * The workspace is written. `workspace` is the stored workspace after the write. `skipped` holds
     * the changes that were not written, because the stored workspace no longer has the values that
     * they start from. It is undefined when every change was written.
     */
    | {state: "written"; workspace: Workspace; skipped?: WorkspaceSourceChanges}
    /** The workspace was saved by an earlier version, and is not changed. */
    | {state: "earlier-version"}
    /** The stored workspace no longer has the sources that the changes start from. */
    | {state: "outdated"}
    /** The workspace could not be read or written. `reason` says why the storage refused the write, when it did. */
    | {state: "failed"; reason?: string};

/** Returns the number of sources and mirrors that the changes hold. */
/**
 * How the write of the new locations of a restore report stands. "partial" means that the write
 * skipped some of them, because the stored workspace changed after the restore read it.
 */
export type WorkspaceWriteBackState = "none" | "writing" | "written" | "partial" | "outdated";

export function countSourceChanges(changes: WorkspaceSourceChanges): number {
    return changes.images.size + changes.catalogs.size + (changes.mirrors?.size ?? 0);
}

/**
 * Tells the user how writing new locations to a workspace ended.
 *
 * @param since - what happened to the workspace before the write, as in "saved again after it was opened".
 */
export function showSourceWriteToast(result: WorkspaceSourceWriteResult, name: string, since: "opened" | "read"): void {
    switch (result.state) {
        case "written": {
            const skipped = result.skipped ? countSourceChanges(result.skipped) : 0;
            if (skipped) {
                const message = `Workspace "${name}" was saved again after it was ${since}, so ${skipped} of the new locations ${skipped === 1 ? "was" : "were"} not saved in it. The others were saved`;
                AppToaster.show({icon: "warning-sign", message, intent: "warning", timeout: 6000});
            } else {
                AppToaster.show({icon: "saved", message: `Saved the new locations in workspace "${name}"`, intent: "success", timeout: 3000});
            }
            break;
        }
        case "earlier-version":
            AppToaster.show({icon: "warning-sign", message: `Workspace "${name}" was saved by an earlier version. Save the workspace to keep the new locations in it`, intent: "warning", timeout: 5000});
            break;
        case "outdated":
            AppToaster.show({icon: "warning-sign", message: `Workspace "${name}" was saved again after it was ${since}, so the new locations were not saved in it`, intent: "warning", timeout: 5000});
            break;
        default:
            AppToaster.show({icon: "warning-sign", message: `Could not save the new locations in workspace "${name}"${result.reason ? `. ${result.reason}` : ""}`, intent: "danger", timeout: result.reason ? 6000 : 3000});
    }
}

export class AppStore {
    private static staticInstance: AppStore;

    public static get Instance() {
        return AppStore.staticInstance || new AppStore();
    }

    // Backend services
    readonly backendService: BackendService;
    readonly tileService: TileService;
    readonly scriptingService: ScriptingService;
    readonly apiService: ApiService;
    readonly telemetryService: TelemetryService;

    // Other stores
    readonly alertStore: AlertStore;
    readonly animatorStore: AnimatorStore;
    readonly catalogStore: CatalogStore;
    readonly dialogStore: DialogStore;
    readonly fileBrowserStore: FileBrowserStore;
    readonly helpStore: HelpStore;
    readonly layoutStore: LayoutStore;
    readonly dynamicLayoutStore: DynamicLayoutStore;
    readonly snippetStore: SnippetStore;
    readonly logStore: LogStore;
    readonly overlaySettings: OverlaySettings;
    readonly preferenceStore: PreferenceStore;
    readonly widgetsStore: WidgetsStore;
    readonly imageFittingStore: ImageFittingStore;
    readonly channelMapStore: ChannelMapStore;
    readonly customUIStore: CustomUIStore;
    readonly hooks: HookStore;
    /** Management of the virtual time-series axis. */
    readonly timeSeriesStore: TimeSeriesStore;
    /** Management of HiPS data queries. */
    readonly hipsQueryStore = HipsQueryStore.Instance;
    /** Configuration of the images in the image view widget. */
    readonly imageViewConfigStore = ImageViewConfigStore.Instance;
    /** The jobs that make moment images and PV images for scripts. */
    readonly imageGenerationJobs: ImageGenerationJobStore = new ImageGenerationJobStore(this);

    // WebAssembly Module status
    @observable isAstReady: boolean = false;
    @observable isCartaComputeReady: boolean = false;
    // Frames
    @observable previewFrames: ObservableMap<number, FrameStore> = new ObservableMap<number, FrameStore>();
    /** The active image, which can be a loaded image, a color blended image, or a PV preivew. */
    @observable activeImage: ImageItem | null = null;
    @observable hoveredFrame: FrameStore | null = null;
    @observable contourDataSource: FrameStore | null = null;
    @observable shouldSyncContourToFrame: boolean = true;
    @observable shouldSyncFrameToContour: boolean = true;
    @observable activeWorkspace: Workspace | undefined = undefined;

    // Profiles and region data
    @observable spatialProfiles: Map<string, SpatialProfileStore> = new Map();
    @observable spectralProfiles: Map<FileId, ObservableMap<RegionId, SpectralProfileStore>> = new Map();
    @observable regionStats: Map<number, ObservableMap<number, ObservableMap<number, CARTA.RegionStatsData>>> = new Map();
    /** The histograms by file ID, region ID, Stokes and the key of their configuration. Widgets can ask for several configurations of one region. */
    @observable regionHistograms: Map<number, ObservableMap<number, ObservableMap<number, ObservableMap<string, CARTA.RegionHistogramData.$Properties>>>> = new Map();
    @observable regionClipboard: RegionClipboardData | null = null;

    // Reference images
    @observable spatialReference: FrameStore | null = null;
    @observable spectralReference: FrameStore | null = null;
    @observable rasterScalingReference: FrameStore | null = null;

    // ImageViewer
    @observable activeLayer: ImageViewLayer = ImageViewLayer.RegionMoving;
    @observable isCursorFrozen: boolean = false;
    @observable isCursorMirrored: boolean = false;
    @observable isToolbarExpanded: boolean = true;
    @observable imageRatio: number = 1;
    @observable isExportingImage: boolean = false;
    @observable private isCanvasUpdated: boolean = false;
    private renderedPlanes: string = "";
    /** The device pixel ratio of the screen. Unlike `pixelRatio`, it does not include the `imageRatio` of an image export. */
    @observable devicePixelRatio: number = devicePixelRatio;

    // dynamic zIndex
    public zIndexManager = new FloatingObjzIndexManager();

    private appContainer: HTMLElement | null = null;
    private fileCounter = 0;
    private previousConnectionStatus: ConnectionStatus;
    private canvasUpdatedTimer: ReturnType<typeof setTimeout> | undefined;

    public getAppContainer = (): HTMLElement | null => {
        return this.appContainer;
    };

    public setAppContainer = (container: HTMLElement | null) => {
        this.appContainer = container;
    };

    // Splash screen
    @observable isSplashScreenVisible: boolean = true;
    @action showSplashScreen = () => {
        this.isSplashScreenVisible = true;
    };
    @action hideSplashScreen = () => {
        this.isSplashScreenVisible = false;
    };

    // Image view
    @observable fullViewWidth: number = 1;
    @observable fullViewHeight: number = 1;

    @action setImageViewDimensions = (w: number, h: number) => {
        const isFirstSize = this.fullViewWidth <= 1 && this.fullViewHeight <= 1;
        this.fullViewWidth = w;
        this.fullViewHeight = h;
        // In a background tab, images can load before the browser reports the size of the view. Fit them again when the
        // size arrives, but keep a zoom that a workspace or a script has set.
        if (isFirstSize) {
            this.frames.forEach(frame => frame.refitZoom());
        }
    };

    // Auth
    @observable username: string = "";
    @action setUsername = (username: string) => {
        this.username = username;
    };

    // Batch opening files
    @observable isLoadingMultipleFiles: boolean = false;
    @action setLoadingMultipleFiles = (isLoadingMultipleFiles: boolean) => {
        this.isLoadingMultipleFiles = isLoadingMultipleFiles;
    };

    // New release notification
    @observable shouldShowNewRelease: boolean = false;
    @observable newRelease: string = "";
    @action setShowNewRelease = (shouldShow: boolean) => {
        this.shouldShowNewRelease = shouldShow;
    };
    @action private updateNewRelease = (release: string) => {
        this.newRelease = release;
        this.shouldShowNewRelease = true;
    };

    private connectToServer = async () => {
        // Remove query parameters and replace protocol
        let wsURL = window.location.href.replace(window.location.search, "").replace(/^http/, "ws");
        if (process.env.NODE_ENV === "development") {
            wsURL = process.env.PUBLIC_REACT_APP_DEFAULT_ADDRESS ? process.env.PUBLIC_REACT_APP_DEFAULT_ADDRESS : wsURL;
        } else {
            wsURL = process.env.PUBLIC_REACT_APP_DEFAULT_ADDRESS_PROD ? process.env.PUBLIC_REACT_APP_DEFAULT_ADDRESS_PROD : wsURL;
        }

        // Check for URL query parameters as a final override
        const url = new URL(window.location.href);
        const socketUrl = url.searchParams.get("socketUrl");

        if (socketUrl) {
            wsURL = socketUrl;
            console.log(`Connecting to override URL: ${wsURL}`);
        } else {
            console.log(`Connecting to default URL: ${wsURL}`);
        }

        try {
            await AST.onReady;
            this.setAstReady(true);
            const ack = await this.backendService.connect(wsURL);
            console.log(`Connected with session ID ${ack.sessionId}`);
            this.logStore.addInfo(`Connected to server ${wsURL} with session ID ${ack.sessionId}`, ["network"]);
        } catch (err) {
            console.error(err);
        }
    };

    /**
     * The workspace this session was opened with, if any. `checkWindowSize` is true when the address
     * asks the restore to check the size of the browser window.
     */
    public static startingWorkspace(): {name: string; isKey: boolean; checkWindowSize?: boolean} | undefined {
        const url = new URL(window.location.href);
        const shouldCheckWindowSize = url.searchParams.get(CHECK_WINDOW_SIZE_PARAM) === "true";
        const key = url.searchParams.get("key");
        if (key) {
            return {name: key, isKey: true, checkWindowSize: shouldCheckWindowSize};
        }
        const name = url.searchParams.get("workspace");
        return name ? {name, isKey: false, checkWindowSize: shouldCheckWindowSize} : undefined;
    }

    @flow.bound
    *loadDefaultFiles() {
        const url = new URL(window.location.href);
        const folderSearchParam = url.searchParams.get("folder");
        const startingWorkspace = AppStore.startingWorkspace();
        const hasWorkspaceParam = !!startingWorkspace;

        // Load workspace first if it exists
        if (startingWorkspace) {
            try {
                yield this.loadWorkspace(startingWorkspace.name, startingWorkspace.isKey, undefined, {checkWindowSize: startingWorkspace.checkWindowSize});
            } catch (err) {
                console.error(err);
            }
        }
        let fileList: string[] = [];
        if (url.searchParams.has("files")) {
            let filesString = url.searchParams.get("files") ?? "";
            // Strip the padding [] if it exists
            if (filesString.startsWith("[") && filesString.endsWith("]")) {
                filesString = filesString.slice(1, -1);
            }
            fileList = filesString.split(",")?.map(file => file.trim());
        } else if (url.searchParams.has("file")) {
            fileList = [url.searchParams.get("file") ?? ""];
        }

        try {
            if (fileList?.length) {
                this.setLoadingMultipleFiles(true);
                try {
                    for (const file of fileList) {
                        // `loadFile` alerts the user. A file that cannot be opened keeps none of the others from opening.
                        try {
                            yield this.loadFile(folderSearchParam ?? "", file, "", false);
                        } catch (err) {
                            console.error(err);
                        }
                    }
                } finally {
                    this.setLoadingMultipleFiles(false);
                }
            } else if (this.preferenceStore.shouldAutoLaunch && !hasWorkspaceParam) {
                if (folderSearchParam) {
                    this.fileBrowserStore.setStartingDirectory(folderSearchParam);
                }
                this.fileBrowserStore.showFileBrowser(BrowserMode.File);
            }
        } catch (err) {
            console.error(err);
        }
        // Apply the preferences after the files open, so that freezing the cursor gives the online
        // query its position. A workspace that was restored, or that is being restored, sets its own
        // values. So skip them then. A workspace in the URL that failed or was cancelled takes them.
        if (!this.activeWorkspace && !this.isLoadingWorkspace) {
            this.setCursorFrozen(this.preferenceStore.isCursorFrozen);
            this.setSpectralMatchingType(this.preferenceStore.spectralMatchingType);
        }
    }

    // Auto-run the snippet named by the "snippet" URL param (with "snippetArgs"/"snippet_<name>" args), after files load
    private runSnippetFromUrl = async () => {
        const url = new URL(window.location.href);
        const snippetToRun = parseSnippetParameters(url.searchParams);
        if (!snippetToRun) {
            return;
        }

        // Strip the params so a reload or shared link doesn't silently re-run the snippet
        this.clearSnippetUrlParameters(url);

        if (!this.preferenceStore.areCodeSnippetsShown) {
            await when(() => !this.alertStore.isAlertVisible);
            this.alertStore.showAlert(`The page URL is requesting to run the code snippet "${snippetToRun.name}", but code snippets are turned off. To run it, turn on code snippets in the preferences and open the link again.`);
            return;
        }

        // Always confirm: anyone can make a link that runs one of the user's snippets with parameters of their choice
        const hasParameters = Object.keys(snippetToRun.parameters).length > 0;
        const confirmationMessage = `The page URL is requesting to run the code snippet "${snippetToRun.name}"${hasParameters ? ` with parameters ${JSON.stringify(snippetToRun.parameters)}` : ""}. Do you want to run it?`;
        // Leave an alert about a file that failed to open on screen until the user closes it
        await when(() => !this.alertStore.isAlertVisible);
        const isConfirmed = await this.alertStore.showInteractiveAlert(confirmationMessage);
        if (!isConfirmed) {
            return;
        }

        try {
            await flowResult(this.snippetStore.executeSnippetByName(snippetToRun.name, snippetToRun.parameters));
        } catch (err) {
            console.error(err);
        }
    };

    // Remove the consumed snippet params from the URL without reloading
    private clearSnippetUrlParameters = (url: URL) => {
        try {
            if (stripSnippetParameters(url.searchParams)) {
                window.history.replaceState(window.history.state, "", url.toString());
            }
        } catch (err) {
            console.error(err);
        }
    };

    @action handleThemeChange = (isDarkMode: boolean) => {
        this.systemTheme = isDarkMode ? "dark" : "light";
    };

    // Tasks
    @observable taskProgress: number = 0;
    @observable taskStartTime: number = 0;
    @observable taskCurrentTime: number = 0;
    @observable isFileLoading: boolean = false;
    /**
     * Images asked for that are not frames yet. Counted apart from isFileLoading, which every load
     * and generator shares and the first of them to finish clears for all.
     */
    @observable private openingImageCount = 0;
    @observable isFileSaving: boolean = false;
    @observable isResumingSession: boolean = false;
    @observable isLoadingWorkspace: boolean = false;
    /** The step that a workspace load is waiting for, with its progress and its Skip. It is undefined when the load waits for nothing. */
    @observable.ref workspaceLoadingStep: WorkspaceLoadingStep | undefined = undefined;
    /** The name of the workspace that is loading, as the user knows it. */
    @observable loadingWorkspaceName: string = "";
    @observable.ref workspaceRestoreProgress: WorkspaceRestoreProgress | undefined = undefined;
    /** The report of the last restore, while the report dialog is open. */
    @observable.ref workspaceRestoreReport: WorkspaceRestoreReport | undefined = undefined;
    /** The items of a restore stage that failed, while the restore waits for the user to choose what to do with them. */
    @observable.ref workspaceRecovery: WorkspaceRecoveryStore | undefined = undefined;
    /** The state of writing the new locations of the last report to the stored workspace. */
    @observable workspaceWriteBack: WorkspaceWriteBackState = "none";
    /** The new locations that the last write-back of the report skipped. Set when `workspaceWriteBack` is "partial". */
    @observable.ref workspaceWriteBackSkipped: WorkspaceSourceChanges | undefined = undefined;

    @action restartTaskProgress = () => {
        this.taskProgress = 0;
        this.taskStartTime = performance.now();
    };

    @action updateTaskProgress = (progress: number) => {
        this.taskProgress = progress;
        this.taskCurrentTime = performance.now();
    };

    @computed get estimatedTaskRemainingTime(): number | undefined {
        if (this.taskProgress <= 0 || this.taskProgress >= 1) {
            return undefined;
        }
        const dt = this.taskCurrentTime - this.taskStartTime;
        const estimatedFinishTime = dt / this.taskProgress;
        return estimatedFinishTime - dt;
    }

    @computed get frontendVersion(): string {
        return CARTA_INFO.version;
    }

    @action startFileLoading = () => {
        this.isFileLoading = true;
    };

    @action endFileLoading = () => {
        this.isFileLoading = false;
    };

    @action startFileSaving = () => {
        this.isFileSaving = true;
    };

    @action endFileSaving = () => {
        this.isFileSaving = false;
    };

    // Keyboard shortcuts
    @computed get modifierString() {
        // Modifier string for shortcut keys.
        // - OSX/iOS use '⌘'
        // - Windows/Linux uses 'Ctrl + '
        // - Browser uses 'alt +' for compatibility reasons
        if (process.env.PUBLIC_REACT_APP_TARGET === "linux") {
            return "ctrl + ";
        } else if (process.env.PUBLIC_REACT_APP_TARGET === "darwin") {
            return "cmd +";
        }
        return "alt + ";
    }

    // System theme, based on media query
    @observable systemTheme: string = "";

    // Apply dark theme if it is forced or the system theme is dark
    @computed get isDarkTheme(): boolean {
        if (this.preferenceStore.theme === Theme.AUTO) {
            return this.systemTheme === Theme.DARK;
        } else {
            return this.preferenceStore.theme === Theme.DARK;
        }
    }

    // Spectral matching type, initialized by global preferences, modified by the Image List Settings
    @observable spectralMatchingType: SpectralType = SpectralType.VRAD;

    // Match generated moment image(s) to the spatial reference image
    @observable shouldMatchMoment: boolean = true;

    /** All the loaded images in the image list. */
    @computed get frames(): FrameStore[] {
        return this.imageViewConfigStore.frames;
    }

    /**
     * Whether the session is in no state to be asked to open a file.
     *
     * This gates the file browser and the close action, from the menu and from the keyboard alike,
     * so a workspace being restored is covered here rather than at each entry point: a restore is a
     * long run of opens and closes of its own, and the keyboard reaches past the dialog it puts up.
     */
    @computed get isOpenFileDisabled(): boolean {
        return this.backendService?.connectionStatus !== ConnectionStatus.ACTIVE || this.isFileLoading || this.isLoadingWorkspace || this.isResumingSession;
    }

    @computed get isAppendFileDisabled(): boolean {
        return this.isOpenFileDisabled || !this.activeFrame;
    }

    /** Whether the backend refuses to write files on the server, such as images and region files. */
    @computed get isReadOnly(): boolean {
        return this.backendService?.serverHasFeature(CARTA.ServerFeatureFlags.READ_ONLY) ?? false;
    }

    /**
     * Whether the server says that it stores workspaces but does not accept changes to them. A server that does not
     * report `database` gets the changes, and decides itself.
     */
    get isWorkspaceStorageReadOnly(): boolean {
        return ApiService.isUserDataReadOnly;
    }

    // Frame actions
    @computed get activeFrameFileId(): number | undefined {
        return this.activeFrame?.frameInfo.fileId;
    }

    @computed get activeFrameIndex(): number {
        if (!this.activeFrame) {
            return -1;
        }
        return this.frames.findIndex(frame => frame.frameInfo.fileId === this.activeFrame?.frameInfo.fileId);
    }

    @computed get frameNum(): number {
        return this.frames.length;
    }

    @computed get frameMap(): Map<number, FrameStore> {
        const frameMap = new Map<number, FrameStore>();

        for (const frame of this.frames) {
            frameMap.set(frame.frameInfo.fileId, frame);
        }

        return frameMap;
    }

    @computed get catalogNum(): number {
        return this.catalogStore.catalogProfileStores.size;
    }

    @computed get frameNames(): OptionProps[] {
        return this.frames?.map(frame => {
            const index = this.imageViewConfigStore.getImageListIndex(ImageType.FRAME, frame.id);
            return {
                label: index + ": " + frame.filename,
                value: frame.frameInfo.fileId
            };
        });
    }

    @computed get frameOptions(): FrameOption[] {
        return this.frames?.map(frame => {
            const index = this.imageViewConfigStore.getImageListIndex(ImageType.FRAME, frame.id);
            return {
                label: index + ": " + frame.filename,
                value: frame.frameInfo.fileId,
                hasZAxis: frame?.channelInfo !== undefined && frame?.channelInfo !== null
            };
        });
    }

    @computed get frameChannels(): number[] {
        return this.frames.map(frame => frame.requiredChannel);
    }

    @computed get frameStokes(): number[] {
        return this.frames.map(frame => frame.requiredStokes);
    }

    private spatialGroup(baseFrame: FrameStore): FrameStore[] {
        if (!this.frames || !this.frames.length || !this.activeFrame) {
            return [];
        }

        const baseGroupFrames: FrameStore[] = [];
        for (const frame of this.frames) {
            const isGroupMember =
                frame === baseFrame || // Frame is the base
                frame === baseFrame.spatialReference || // Frame is the active frame's reference
                frame.spatialReference === baseFrame || // Frame is a secondary image of the active frame
                (frame.spatialReference && frame.spatialReference === baseFrame.spatialReference); // Frame has the same reference as the base frame

            if (isGroupMember) {
                baseGroupFrames.push(frame);
            }
        }

        return baseGroupFrames;
    }

    @computed get spatialAndSpectalMatchedFileIds(): number[] {
        const matchedIds: number[] = [];
        const spatialReferenceId = this.spatialReference?.frameInfo?.fileId;
        const spectralReferenceId = this.spectralReference?.frameInfo?.fileId;

        const spatialMatchedFileIds = this.spatialReference?.spatialSiblings?.map(matchedFrame => {
            return matchedFrame.frameInfo.fileId;
        });
        if (spatialMatchedFileIds && spatialReferenceId !== undefined) {
            spatialMatchedFileIds.unshift(spatialReferenceId);
        }
        const spectralMatchedFileIds = this.spectralReference?.spectralSiblings?.map(matchedFrame => {
            return matchedFrame.frameInfo.fileId;
        });
        if (spectralMatchedFileIds && spectralReferenceId !== undefined) {
            spectralMatchedFileIds.unshift(spectralReferenceId);
        }

        spatialMatchedFileIds?.forEach(spatialMatchedFileId => {
            if (spectralMatchedFileIds?.includes(spatialMatchedFileId)) {
                matchedIds.push(spatialMatchedFileId);
            }
        });

        return [...new Set(matchedIds)]; //Remove duplicate
    }

    // Calculates which frames have a contour visible as a function of each visible frame
    @computed get contourFrames(): Map<FrameStore, FrameStore[]> {
        const frameMap = new Map<FrameStore, FrameStore[]>();
        for (const frame of this.imageViewConfigStore.visibleFrames) {
            const group = this.spatialGroup(frame).filter(f => f.contourConfig.isEnabled && f.contourConfig.isVisible);
            frameMap.set(frame, group);
        }
        return frameMap;
    }

    // Calculates which frames have a vector overlay visible as a function of each visible frame
    @computed get vectorOverlayFrames(): Map<FrameStore, FrameStore[]> {
        const frameMap = new Map<FrameStore, FrameStore[]>();
        for (const frame of this.imageViewConfigStore.visibleFrames) {
            const group = this.spatialGroup(frame).filter(f => f.vectorOverlayConfig.isEnabled && f.vectorOverlayConfig.isVisible);
            frameMap.set(frame, group);
        }
        return frameMap;
    }

    /**
     * This is devicePixelRatio * imageRatio, which is used to make image rendering consistent across different devices.
     */
    @computed get pixelRatio(): number {
        return this.devicePixelRatio * this.imageRatio;
    }

    /**
     * Adds a frame to the frame array based on the provided parameters.
     *
     * @param ack - The ack message received after opening a file.
     * @param directory - The path to the parent directory of the file.
     * @param isLelExpr - Whether the file is opened with an image arithmetic (CASA lattice expression) string.
     * @param hdu - The Header Data Unit (HDU) identifier of the file.
     * @param isGenerated - Whether the frame is a generated in-memory image. Used for the telemetry message. A generated image has no folder, so its folder is not saved as the last used folder.
     * @param shouldSetAsActive - Whether the frame should be set as the active frame.
     * @param shouldUpdateStartingDirectory - Whether to update the starting directory in the file browser. Required for carta-python.
     * @returns Whether the frame was successfully added.
     */
    @action addFrame = (ack: CARTA.OpenFileAck.$Properties, directory: string, isLelExpr: boolean, hdu: string, isGenerated: boolean = false, shouldSetAsActive: boolean = true, shouldUpdateStartingDirectory: boolean = true): boolean => {
        if (!ack) {
            return false;
        }

        let dimensionsString = `${ack.fileInfoExtended?.width}\u00D7${ack.fileInfoExtended?.height}`;
        if (ack.fileInfoExtended?.dimensions && ack.fileInfoExtended?.dimensions > 2) {
            dimensionsString += `\u00D7${ack.fileInfoExtended?.depth}`;
            if (ack.fileInfoExtended.dimensions > 3) {
                dimensionsString += ` (${ack.fileInfoExtended?.stokes} Stokes cubes)`;
            }
        }
        this.logStore.addInfo(`Loaded file ${ack.fileInfo?.name} with dimensions ${dimensionsString}`, ["file"]);
        const frameInfo: FrameInfo = {
            fileId: ack.fileId ?? -1,
            directory,
            lelExpr: isLelExpr,
            hdu,
            fileInfo: new CARTA.FileInfo(ack.fileInfo ?? {}),
            fileInfoExtended: new CARTA.FileInfoExtended(ack.fileInfoExtended ?? {}),
            fileFeatureFlags: ack.fileFeatureFlags ?? 0,
            renderMode: CARTA.RenderMode.RASTER,
            beamTable: ack.beamTable ?? [],
            generated: isGenerated
        };
        this.telemetryService.addFileOpenEntry(
            ack.fileId ?? -1,
            ack.fileInfo?.type ?? CARTA.FileType.UNKNOWN,
            ack.fileInfoExtended?.width ?? 0,
            ack.fileInfoExtended?.height ?? 0,
            ack.fileInfoExtended?.depth ?? 0,
            ack.fileInfoExtended?.stokes ?? 0,
            isGenerated
        );

        const newFrame = new FrameStore(frameInfo);

        // Place frame in frame array (replace frame with the same ID if it exists)
        const existingFrameIndex = this.imageViewConfigStore.getImageListIndex(ImageType.FRAME, ack.fileId ?? 0);
        if (existingFrameIndex !== -1) {
            this.imageViewConfigStore.replaceFrame(existingFrameIndex, newFrame);
        } else {
            this.imageViewConfigStore.addFrame(newFrame);
        }
        // Give the image the ID a workspace will know it by, so that saving only has to read it back.
        WorkspaceIdRegistry.Instance.register(WorkspaceItemKind.Image, frameInfo.fileId);

        // First image defaults to spatial reference and contour source
        if (this.frames.length === 1) {
            this.setSpatialReference(this.frames[0]);
            this.setRasterScalingReference(this.frames[0]);
            this.setContourDataSource(this.frames[0]);
        }

        // Use this image as a spectral reference if it has a spectral axis and there isn't an existing spectral reference
        if (newFrame.frameInfo.fileInfoExtended.depth > 1 && (this.frames.length === 1 || !this.spectralReference)) {
            this.setSpectralReference(newFrame);
        }

        if (shouldSetAsActive) {
            this.updateActiveImageByFrame(newFrame);
        }

        // Set animation mode to frame if the new image is 2D, or to channel if the image is 3D and there are no other frames
        if (newFrame.frameInfo.fileInfoExtended.depth <= 1 && newFrame.frameInfo.fileInfoExtended.stokes <= 1) {
            this.animatorStore.setAnimationMode(AnimationMode.FRAME);
        } else if (newFrame.frameInfo.fileInfoExtended.depth > 1) {
            this.animatorStore.setAnimationMode(AnimationMode.CHANNEL);
        } else if (newFrame.frameInfo.fileInfoExtended.stokes > 1) {
            this.animatorStore.setAnimationMode(AnimationMode.STOKES);
        }

        // A workspace restore matches the images as they were saved. So the preference does not
        // match the images that the restore opens.
        if (this.frames.length > 1 && !this.isLoadingWorkspace) {
            // putting spectral matching before spatial matching avoids spectral matching fail when spatial matching is unable.
            if (this.preferenceStore.autoWCSMatching & WCSMatchingType.SPECTRAL && this.spectralReference !== newFrame && newFrame.frameInfo.fileInfoExtended.depth > 1) {
                this.setSpectralMatchingEnabled(newFrame, true);
            }
            if (this.preferenceStore.autoWCSMatching & WCSMatchingType.SPATIAL && this.spatialReference !== newFrame) {
                this.setSpatialMatchingEnabled(newFrame, true);
            }
            if (this.preferenceStore.autoWCSMatching & WCSMatchingType.RASTER && this.rasterScalingReference !== newFrame) {
                this.setRasterScalingMatchingEnabled(newFrame, true);
            }
        }

        // A workspace restore does not change the preferences, so it does not save the folder of its images as the last used folder.
        // A generated image has no folder.
        if (shouldUpdateStartingDirectory && !isGenerated && !this.isLoadingWorkspace) {
            this.fileBrowserStore.saveStartingDirectory(newFrame.frameInfo.directory);
        }

        this.hooks.trigger("fileLoaded", {frame: newFrame, fileId: newFrame.frameInfo.fileId, isAppend: this.frames.length > 1});
        return true;
    };

    @action addPreviewFrame = (ack: any, directory: string, hdu: string, sourceFileId: number | undefined, pvGeneratorWidgetStore: PvGeneratorWidgetStore) => {
        if (!ack) {
            return undefined;
        }

        const frameInfo: FrameInfo = {
            fileId: PREVIEW_PV_FILEID,
            directory,
            lelExpr: false,
            hdu,
            fileInfo: new CARTA.FileInfo(ack.imageInfo),
            fileInfoExtended: new CARTA.FileInfoExtended(ack.imageInfo),
            fileFeatureFlags: ack.fileFeatureFlags,
            renderMode: CARTA.RenderMode.RASTER,
            beamTable: ack.beamTable,
            generated: true,
            preview: true,
            previewSourceFileId: sourceFileId
        };

        const newFrame = new FrameStore(frameInfo, pvGeneratorWidgetStore);

        if (newFrame) {
            this.previewFrames.set(ack.previewId, newFrame);
            newFrame.updatePreviewDataGenerator = newFrame.updatePreviewData(ack);
            // The initial next() function call executes the FrameStore.updatePreviewData until the first yield keyword
            newFrame.updatePreviewDataGenerator.next();
            // A workspace restore makes the preview again after it puts the saved image in front.
            // The preview must not take its place there.
            if (!this.isLoadingWorkspace) {
                this.updateActiveImageByFrame(newFrame);
            }
        }

        return newFrame;
    };

    /**
     * Tell the user that a file could not be loaded.
     *
     * A workspace restore does not show the alert. It lists the file in its report, with the
     * reason. Then the user does not have to close an alert for each file that the restore could
     * not open.
     *
     * @param isRestoring - Whether a workspace restore was running when the load started. Take it
     * before the request goes out. If the user cancels the restore while the request is in flight,
     * `isLoadingWorkspace` is already false when the error arrives.
     */
    private alertLoadError(task: "imageLoad" | "catalogLoad", message: string, isRestoring: boolean) {
        this.triggerTaskFailed(task, undefined, message);
        if (!isRestoring) {
            this.alertStore.showAlert(message);
        }
    }

    /**
     * Loads a file at the given path and adds it as a frame to the application.
     *
     * @param path - The path to the parent directory of the file to load, or of the file itself.
     * @param filename - The filename of the file to load.
     * @param hdu - The Header Data Unit (HDU) to load. If left blank, the first image HDU will be loaded.
     * @param isImageArithmetic - Whether to treat the file as an image arithmetic (CASA lattice expression) string.
     * @param shouldSetAsActive - Whether the loaded frame should be set as the active frame.
     * @param shouldUpdateStartingDirectory - Whether to update the starting directory in the file browser. Required for carta-python.
     * @returns The added frame.
     *
     * @throws If there is an error loading the file.
     */
    @flow.bound
    *loadFile(path: string, filename: string, hdu: string, isImageArithmetic: boolean, shouldSetAsActive: boolean = true, shouldUpdateStartingDirectory: boolean = true) {
        const isRestoring = this.isLoadingWorkspace;
        this.startFileLoading();
        this.openingImageCount++;

        if (isImageArithmetic) {
            hdu = "";
        } else {
            const fullPath = Path.join(path || "", filename || "");
            path = Path.dirname(fullPath);
            filename = Path.basename(fullPath);
        }

        // Separate HDU and filename if no HDU is specified
        if (!hdu?.length && !isImageArithmetic) {
            const hduRegex = /^(.*)\[(\S+)]$/;
            const matches = hduRegex.exec(filename);
            // Three matching groups. Second is filename, third is HDU
            if (matches?.length === 3) {
                filename = matches[1];
                hdu = matches[2];
            }
        }

        try {
            // Taken before the request goes out: a second load started while this one is still in
            // flight would otherwise be handed the same ID and replace the image this one opens.
            const fileId = this.fileCounter++;
            // Take the AIPS beam support of a restore only while a workspace loads. Then a value that a stopped restore left does not apply to the images that the user opens.
            const hasAipsBeamSupport = (isRestoring ? this.preferenceStore.hasAipsBeamSupportForRestore : undefined) ?? this.preferenceStore.hasAipsBeamSupport;
            const ack = yield this.backendService.loadFile(path, filename, hdu, fileId, isImageArithmetic, hasAipsBeamSupport);
            if (!this.addFrame(ack, path, isImageArithmetic, hdu, false, shouldSetAsActive, shouldUpdateStartingDirectory)) {
                AppToaster.show({icon: "warning-sign", message: "Load file failed.", intent: "danger", timeout: 3000});
            }
            const frame = this.getFrame(ack.fileId);
            if (frame) {
                frame.hasAipsBeamSupport = hasAipsBeamSupport;
                if (!isImageArithmetic) {
                    frame.frameInfo.openedFilename = filename;
                }
            }
            this.endFileLoading();
            this.fileBrowserStore.hideFileBrowser();
            WidgetsStore.resetWidgetPlotXYBounds(this.widgetsStore.spatialProfileWidgets);
            WidgetsStore.resetWidgetPlotXYBounds(this.widgetsStore.spectralProfileWidgets);
            WidgetsStore.resetWidgetPlotXYBounds(this.widgetsStore.stokesAnalysisWidgets);
            // Ensure loading finishes before next file is added
            yield this.delay(10);
            return this.getFrame(ack.fileId);
        } catch (err) {
            this.alertLoadError("imageLoad", `Error loading file: ${err}`, isRestoring);
            this.endFileLoading();
            throw err;
        } finally {
            this.openingImageCount--;
        }
    }

    /**
     * Loads a file by HiPS data queries and adds it as a frame.
     * @param remoteRequest - Parameters for the query.
     * @returns The added frame.
     * @throws If there is an error loading the file.
     */
    @flow.bound *loadRemoteFile(remoteRequest: CARTA.RemoteFileRequest.$Properties) {
        const isRestoring = this.isLoadingWorkspace;
        this.openingImageCount++;
        try {
            remoteRequest.fileId = this.fileCounter;
            this.fileCounter++;
            const ack: CARTA.RemoteFileResponse.$Properties = yield this.backendService.requestRemoteFile(remoteRequest);
            if (!ack.success || !ack.openFileAck) {
                // A workspace restore reports the failed query with the reason, in its report.
                if (isRestoring) {
                    throw new Error(ack.message || "the query returned no image");
                }
                AppToaster.show({icon: "warning-sign", message: `HiPS data query failed: ${ack.message}`, intent: "danger", timeout: 3000});
                this.triggerTaskFailed("imageLoad", undefined, `HiPS data query failed: ${ack.message}`);
            }
            if (ack.openFileAck) {
                if (!this.addFrame(ack.openFileAck, "", false, "", true, true, false)) {
                    AppToaster.show({icon: "warning-sign", message: "HiPS data query failed: Load file failed.", intent: "danger", timeout: 3000});
                } else {
                    this.hooks.trigger("remoteFileLoaded", {frame: this.activeFrame, fileId: ack.openFileAck?.fileId});
                }
            }
            // The file ID 0 is a valid ID: it is the first image of the session.
            const fileId = ack.openFileAck?.fileId;
            const hipsImage = fileId !== undefined && fileId !== null ? this.getFrame(fileId) : undefined;
            if (hipsImage) {
                const query = {...remoteRequest};
                delete query.fileId;
                hipsImage.generation = {request: {type: "hips", query}};
            }
            this.dialogStore.hideDialog(DialogId.OnlineDataQuery);
            WidgetsStore.resetWidgetPlotXYBounds(this.widgetsStore.spatialProfileWidgets);
            WidgetsStore.resetWidgetPlotXYBounds(this.widgetsStore.spectralProfileWidgets);
            WidgetsStore.resetWidgetPlotXYBounds(this.widgetsStore.stokesAnalysisWidgets);
            // Ensure loading finishes before next file is added
            yield this.delay(10);
            // Look the image up again, in case it was closed in the meantime.
            return hipsImage ? (this.getFrame(hipsImage.frameInfo.fileId) ?? undefined) : undefined;
        } catch (err) {
            this.alertLoadError("imageLoad", `HiPS data query failed: ${err}`, isRestoring);
            throw err;
        } finally {
            this.openingImageCount--;
        }
    }

    loadConcatStokes = async (stokesFiles: CARTA.StokesFile.$Properties[], directory: string, hdu: string) => {
        const isRestoring = this.isLoadingWorkspace;
        this.startFileLoading();
        this.openingImageCount++;
        try {
            const fileId = this.fileCounter++;
            const ack = await this.backendService.loadStokeFiles(stokesFiles, fileId, CARTA.RenderMode.RASTER);
            if (ack.openFileAck && !this.addFrame(ack.openFileAck, directory, false, hdu)) {
                AppToaster.show({icon: "warning-sign", message: "Load file failed.", intent: "danger", timeout: 3000});
            } else if (ack.openFileAck?.fileId !== undefined && ack.openFileAck.fileId !== null) {
                this.getFrame(ack.openFileAck.fileId)?.setStokesFiles(stokesFiles as CARTA.StokesFile[]);
            }
            this.endFileLoading();
            this.fileBrowserStore.hideFileBrowser();
            AppStore.Instance.dialogStore.hideDialog(DialogId.Stokes);
            WidgetsStore.resetWidgetPlotXYBounds(this.widgetsStore.spatialProfileWidgets);
            WidgetsStore.resetWidgetPlotXYBounds(this.widgetsStore.spectralProfileWidgets);
            WidgetsStore.resetWidgetPlotXYBounds(this.widgetsStore.stokesAnalysisWidgets);
            return ack.openFileAck?.fileId;
        } catch (err) {
            console.error(err);
            this.alertLoadError("imageLoad", `Error loading files: ${err}`, isRestoring);
            this.endFileLoading();
            throw err;
        } finally {
            this.openingImageCount--;
        }
    };

    @action appendConcatFile = (stokesFiles: CARTA.StokesFile.$Properties[], directory: string, hdu: string) => {
        // Stop animations playing before loading a new frame
        this.animatorStore.stopAnimation();
        return this.loadConcatStokes(stokesFiles, directory, hdu);
    };

    @action openConcatFile = (stokesFiles: CARTA.StokesFile.$Properties[], directory: string, hdu: string) => {
        this.removeAllFrames();
        return this.loadConcatStokes(stokesFiles, directory, hdu);
    };

    /**
     * Appends a file at the given path to the list of existing open files.
     *
     * @param path - The path to the parent directory of the file to open, or of the file itself.
     * @param filename - The filename of the file to open.
     * @param hdu - The Header Data Unit (HDU) to open. If left blank, the first image HDU will be opened.
     * @param isImageArithmetic - Whether to treat the filename as an image arithmetic (CASA lattice expression) string.
     * @param shouldSetAsActive - Whether to set the appended file as the active frame.
     * @param shouldUpdateStartingDirectory - Whether to update the starting directory in the file browser. Required for carta-python.
     * @returns A promise that resolves to the FrameStore of the opened file.
     *
     * @example
     * // Append a file with the given path and filename
     * const file = await appendFile("/path/to/directory", "example.fits");
     */
    @flow.bound
    *appendFile(path: string, filename?: string, hdu?: string, isImageArithmetic: boolean = false, shouldSetAsActive: boolean = true, shouldUpdateStartingDirectory: boolean = true) {
        // Stop animations playing before loading a new frame
        this.animatorStore.stopAnimation();
        return yield this.loadFile(path, filename ?? "", hdu ?? "", isImageArithmetic, shouldSetAsActive, shouldUpdateStartingDirectory);
    }

    /**
     * Closes all existing files and opens a file at the given path.
     *
     * @param path - The path to the parent directory of the file to open, or of the file itself.
     * @param filename - The filename of the file to open.
     * @param hdu - The Header Data Unit (HDU) to open. If left blank, the first image HDU will be opened.
     * @param isImageArithmetic - Whether to treat the filename as an image arithmetic (CASA lattice expression) string.
     * @param shouldUpdateStartingDirectory - Whether to update the starting directory in the file browser. Required for carta-python.
     * @returns A promise that resolves to the FrameStore of the opened file.
     *
     * @example
     * // Open a file with the given path and filename
     * const openedFile = await openFile("/path/to/directory", "example.fits");
     */
    @flow.bound
    *openFile(path: string, filename?: string, hdu?: string, isImageArithmetic?: boolean, shouldUpdateStartingDirectory: boolean = true) {
        this.removeAllFrames();
        this.overlaySettings.global.setSystem(SystemType.Auto);
        return yield this.loadFile(path, filename ?? "", hdu ?? "", isImageArithmetic ?? false, true, shouldUpdateStartingDirectory);
    }

    @flow.bound
    *saveFile(directory: string, filename: string, fileType: CARTA.FileType, regionId?: number, channels?: number[], stokes?: number[], shouldDropDegenerateAxes?: boolean, restFreq?: number, shouldOverwrite: boolean = false) {
        if (!this.activeFrame) {
            throw new Error("No active image");
        }
        if (this.activeFrame.isSpectralAxisNonlinear) {
            throw new Error(NONLINEAR_SPECTRAL_AXIS_MESSAGE);
        }
        this.startFileSaving();
        const fileId = this.activeFrame.frameInfo.fileId;
        try {
            const ack = yield this.backendService.saveFile(fileId, directory, filename, fileType, regionId, channels, stokes, !shouldDropDegenerateAxes, restFreq, shouldOverwrite);
            AppToaster.show({icon: "saved", message: `${filename} saved.`, intent: "success", timeout: 3000});
            this.hooks.trigger("fileSaved", {fileId, path: `${directory}/${filename}`});
            this.fileBrowserStore.hideFileBrowser();
            this.endFileSaving();
            return ack.fileId;
        } catch (err) {
            this.endFileSaving();
            throw err;
        }
    }

    /**
     * Closes a loaded image or a color blended image.
     * @param image - The image item to close.
     * @param shouldConfirmClose - Flag indicating whether to display a confirmation dialog before closing.
     */
    closeImage = (image: ImageViewItem, shouldConfirmClose: boolean = true) => {
        if (image?.type === ImageType.COLOR_BLENDING) {
            this.imageViewConfigStore.removeColorBlending(image.store);
        } else {
            this.closeFile(image.store, shouldConfirmClose);
        }
    };

    /**
     * Closes a loaded image.
     * @param frame - The loaded image.
     * @param shouldConfirmClose - Flag indicating whether to display a confirmation dialog before closing.
     */
    @flow.bound *closeFile(frame: FrameStore, shouldConfirmClose: boolean = true) {
        if (!frame) {
            return;
        }

        if (shouldConfirmClose) {
            const confirmed = yield this.confirmColorBlendingRemoval(frame);
            if (!confirmed) {
                return;
            }

            // Display confirmation if image has secondary images
            const secondaries = frame.secondarySpatialImages.concat(frame.secondarySpectralImages).filter(Distinct);
            const numSecondaries = secondaries.length;
            if (numSecondaries) {
                const confirmed = yield this.alertStore.showInteractiveAlert(`${numSecondaries} image${numSecondaries > 1 ? "s that are" : " that is"} matched to this image will be unmatched.`);
                if (!confirmed) {
                    return;
                }
            }
        }

        this.removeFrame(frame);
    }

    /**
     * Closes the currently active image if the active image is not a PV preview.
     * @param shouldConfirmClose - Flag indicating whether to display a confirmation dialog before closing.
     */
    @action closeCurrentFile = (shouldConfirmClose: boolean = false) => {
        if (this.activeImage && !this.isAppendFileDisabled && this.activeImage?.type !== ImageType.PV_PREVIEW) {
            this.closeImage(this.activeImage, shouldConfirmClose);
        }
    };

    /**
     * Closes all the images except the provided loaded image.
     * @param frame - A loaded image.
     */
    @action closeOtherImages = (frame: FrameStore) => {
        const colorBlendingImages = this.imageViewConfigStore.colorBlendingImages.slice();
        for (const colorBlendingImage of colorBlendingImages) {
            this.imageViewConfigStore.removeColorBlending(colorBlendingImage);
        }
        this.closeOtherFiles(frame, false);
    };

    /**
     * Closes all the loaded image except the provided one.
     * @param frame - A loaded image.
     * @param shouldConfirmClose - Flag indicating whether to display a confirmation dialog before closing.
     */
    @action closeOtherFiles = (frame: FrameStore, shouldConfirmClose: boolean = true) => {
        const otherFiles = this.frames.filter(f => f !== frame);
        for (const f of otherFiles) {
            this.closeFile(f, shouldConfirmClose);
        }
    };

    /**
     * Closes a loaded image.
     * @param frame - A loaded image.
     */
    @action private removeFrame = (frame: FrameStore) => {
        if (frame) {
            // Stop animations playing before removing frame
            this.animatorStore.stopAnimation();
            // Unlink any associated secondary images
            // Create a copy of the array, since clearing the spatial reference will modify it
            const secondarySpatialImages = frame.secondarySpatialImages.slice();
            for (const f of secondarySpatialImages) {
                f.clearSpatialReference();
            }
            // Create a copy of the array, since clearing the spatial reference will modify it
            const secondarySpectralImages = frame.secondarySpectralImages.slice();
            for (const f of secondarySpectralImages) {
                f.clearSpectralReference();
            }

            const isRemovedFrameSpatialReference = frame === this.spatialReference;
            const isRemovedFrameSpectralReference = frame === this.spectralReference;
            const isRemovedFrameRasterScalingReference = frame === this.rasterScalingReference;
            const fileId = frame.frameInfo.fileId;

            // adjust requirements for stores
            this.widgetsStore.removeFrameFromRegionWidgets(fileId);

            // clear pv preview frames
            const previewFrame = this.previewFrames.get(fileId);
            let pvGeneratorWidgetId;

            for (const [key, value] of this.widgetsStore.pvGeneratorWidgets) {
                if (_.isEqual(value?.previewFrame, previewFrame)) {
                    pvGeneratorWidgetId = key;
                }
            }

            this.widgetsStore.pvGeneratorWidgets.get(pvGeneratorWidgetId)?.removePreviewFrame(parseInt(pvGeneratorWidgetId.split("-")[2]));
            this.previewFrames.delete(fileId);

            // clear existing requirements for the frame
            this.spectralRequirements.delete(fileId);
            this.spatialRequirements.delete(fileId);
            this.statsRequirements.delete(fileId);
            this.histogramRequirements.delete(fileId);

            this.tileService.handleFileClosed(fileId);
            this.telemetryService.addFileCloseEntry(fileId);

            if (this.backendService.closeFile(fileId)) {
                // The image is on its way out, so the workspace has no more use for its ID. A close
                // that did not go through leaves the image loaded, and a workspace saved afterwards
                // still has to be able to name it.
                WorkspaceIdRegistry.Instance.release(WorkspaceItemKind.Image, fileId);
                frame.clearSpatialReference(false);
                frame.clearSpectralReference();
                frame.clearContours(false);
                const removedIndex = this.frames.indexOf(frame);
                this.widgetsStore.layerListWidgets.forEach(widgetStore => widgetStore.handleFrameRemoved(removedIndex));
                this.imageViewConfigStore.removeFrame(fileId);
                const firstFrame = this.frames.length ? this.frames[0] : null;

                // Clean up if frame is active
                if (this.activeFrame?.frameInfo.fileId === fileId) {
                    const firstImage = this.imageViewConfigStore.imageNum ? this.imageViewConfigStore.getImage(0) : null;
                    this.setActiveImage(firstImage);
                }

                // Clean up if frame is contour data source
                if (this.contourDataSource?.frameInfo.fileId === fileId) {
                    this.contourDataSource = firstFrame;
                }
                // Forget the image under the mouse. Cursor Info then shows the active image until the mouse moves over an image.
                if (this.hoveredFrame === frame) {
                    this.hoveredFrame = null;
                }
                // Clean up if frame is currently spatial reference
                if (isRemovedFrameSpatialReference) {
                    const newReference = firstFrame;
                    if (newReference) {
                        this.setSpatialReference(newReference, false);
                    } else {
                        this.clearSpatialReference();
                    }
                }
                // Clean up if frame is currently spectral reference
                if (isRemovedFrameSpectralReference) {
                    // New spectral reference must have spectral axis
                    const spectralFrames = this.frames.filter(f => f.frameInfo.fileInfoExtended.depth > 1);
                    const newReference = spectralFrames.length ? spectralFrames[0] : null;
                    if (newReference) {
                        this.setSpectralReference(newReference);
                    } else {
                        this.clearSpectralReference();
                    }
                }

                if (isRemovedFrameRasterScalingReference) {
                    const newReference = firstFrame;
                    if (newReference) {
                        this.setRasterScalingReference(newReference);
                    } else {
                        this.clearRasterScalingReference();
                    }
                }
                // Choosing a new reference links the old one to it, so unlink the closed image last.
                frame.clearRasterScalingReference();

                if (!this.frames?.length) {
                    this.activeWorkspace = undefined;
                    // The preferences of a workspace belong to its images. A restore that closes an image keeps them.
                    if (!this.isLoadingWorkspace) {
                        this.preferenceStore.clearSessionPreferences();
                    }

                    const colorBlendingImages = this.imageViewConfigStore?.colorBlendingImages.slice();
                    for (const colorBlendingImage of colorBlendingImages) {
                        this.imageViewConfigStore?.removeColorBlending(colorBlendingImage);
                    }
                }
                this.overlaySettings.updateDefaultsAfterClose(frame);

                this.setTimeSeriesMember(frame, false);

                // TODO: check this
                this.tileService.handleFileClosed(fileId);
                // Clean up if frame has associated catalog files
                if (this.catalogNum) {
                    CatalogStore.Instance.closeCatalogsOn(fileId);
                    if (firstFrame) {
                        CatalogStore.Instance.resetActiveCatalogFile(firstFrame.frameInfo.fileId);
                    }
                }

                frame.dispose?.();
                this.hooks.trigger("fileClosed", {fileId});
                if (!this.frames.length) {
                    this.hooks.trigger("allFilesClosed", {});
                }
            }
        }
    };

    /** Closes all the images in the image view widget. */
    @action removeAllFrames = () => {
        // Stop animations playing before removing frames
        this.animatorStore.stopAnimation();
        this.timeSeriesStore.clearMembers();
        this.clearSpectralReference();
        // Do not move the regions and the cursor of the reference to the matched images. Moving them
        // sends their places to the backend right before it closes the images. The backend can then
        // crash on the cursor of an image that it is closing.
        this.clearSpatialReference(false);
        this.clearRasterScalingReference();
        this.activeWorkspace = undefined;
        // The preferences of a workspace belong to its images. A restore applies its own after this.
        this.preferenceStore.clearSessionPreferences();
        if (this.backendService.closeFile(-1)) {
            // Nothing this session opened is left to name, so give every workspace ID back. A close
            // that did not go through leaves everything loaded, still to be named by a later save.
            WorkspaceIdRegistry.Instance.clear(WorkspaceItemKind.Image);
            WorkspaceIdRegistry.Instance.clear(WorkspaceItemKind.Catalog);
            this.tileService.clearCompressedCache(-1);
            this.previewFrames.forEach((previewFrameStore, previewFrameId) => {
                this.removePreviewFrame(previewFrameId);
            });
            // Clear the active image after the previews are closed. Closing a preview makes the first
            // image of the image view active, and that image is closed below. A closed image that
            // stays active breaks the WCS of the next image that opens.
            this.setActiveImage(null);
            // Cursor Info shows the image under the mouse. No image is left under it.
            this.hoveredFrame = null;
            this.contourDataSource = null;
            this.widgetsStore.pvGeneratorWidgets.forEach((value, key) => {
                this.widgetsStore.removeFloatingWidget(key);
            });
            const closedFileIds = this.frames.map(frame => frame.frameInfo.fileId);
            this.frames.forEach(frame => {
                frame.dispose?.();
                frame.clearContours(false);
                const fileId = frame.frameInfo.fileId;
                this.telemetryService.addFileCloseEntry(fileId);
                this.tileService.handleFileClosed(fileId);
                if (this.catalogNum) {
                    CatalogStore.Instance.closeCatalogsOn(fileId);
                }
            });
            this.imageViewConfigStore.removeAllImages();
            this.widgetsStore.layerListWidgets.forEach(widgetStore => widgetStore.resetSelectedFrameIndex());
            this.overlaySettings.clearDefaults();
            // adjust requirements for stores
            this.widgetsStore.removeFrameFromRegionWidgets();
            this.renderedPlanes = "";
            closedFileIds.forEach(fileId => this.hooks.trigger("fileClosed", {fileId}));
            if (closedFileIds.length) {
                this.hooks.trigger("allFilesClosed", {});
            }
        }
    };

    /**
     * Closes a PV preview.
     * @param previewId - The file id of the image cube from which the PV preview was created.
     */
    @action removePreviewFrame = (previewId: number) => {
        const previewFrame = this.previewFrames.get(previewId);
        previewFrame?.dispose?.();
        if (this.previewFrames.delete(previewId)) {
            if (previewFrame && this.hoveredFrame === previewFrame) {
                this.hoveredFrame = null;
            }
            this.backendService.closePvPreview(previewId);
            this.setActiveImage(this.imageViewConfigStore.visibleImages[0]);
        }
    };

    /**
     * Shifts the active image.
     * @param delta - The amount to shift the active image by.
     *                A positive delta shifts to the next image, while a negative delta shifts to the previous image.
     *                If the active image is a PV preview, the shift doesn't occur.
     */
    @action private shiftImage = (delta: number) => {
        if (this.activeImage && this.activeImage.type !== ImageType.PV_PREVIEW && this.imageViewConfigStore.imageNum > 1) {
            const currentIndex = this.imageViewConfigStore.getImageListIndex(this.activeImage.type, this.activeImage.store.id);
            const requiredIndex = (this.imageViewConfigStore.imageNum + currentIndex + delta) % this.imageViewConfigStore.imageNum;
            this.setActiveImageByIndex(requiredIndex);
        }
    };

    /** Shifts the active image to the next image. If the active image is a PV preview, the shift doesn't occur. */
    @action nextImage = () => {
        this.shiftImage(+1);
    };

    /** Shifts the active image to the previous image. If the active image is a PV preview, the shift doesn't occur. */
    @action prevImage = () => {
        this.shiftImage(-1);
    };

    // Open catalog file
    @flow.bound
    *appendCatalog(directory: string, file: string, previewDataSize: number, targetFrameId?: number) {
        const frame = targetFrameId === undefined ? this.activeFrame : this.getFrame(targetFrameId);
        if (!frame) {
            AppToaster.show(ErrorToast("Please load the image file"));
            throw new Error("No image file");
        }
        const isRestoring = this.isLoadingWorkspace;
        this.startFileLoading();

        try {
            const fileId: number | undefined = yield this.catalogStore.open(frame, async catalogFileId => {
                const ack = await this.backendService.loadCatalogFile(directory, file, catalogFileId, previewDataSize);
                if (!ack.success || !ack.dataSize) {
                    throw new Error(ack.message || "No catalog file loaded");
                }
                const catalogInfo: CatalogInfo = {fileId: catalogFileId, directory, fileInfo: ack.fileInfo ?? {}, dataSize: ack.dataSize};
                return new CatalogProfileStore(catalogInfo, (ack.headers ?? []) as CARTA.CatalogHeader[], ProtobufProcessing.processCatalogData(ack.previewData ?? {}), CatalogType.FILE);
            });
            this.endFileLoading();
            const profileStore = fileId === undefined ? undefined : this.catalogStore.catalogProfileStores.get(fileId);
            if (profileStore) {
                TelemetryService.Instance.addTelemetryEntry(TelemetryAction.CatalogLoading, {column: profileStore.catalogHeader.length, row: profileStore.catalogInfo.dataSize, remote: false});
                this.fileBrowserStore.hideFileBrowser();
                this.hooks.trigger("catalogLoaded", {catalogId: fileId});
            }
            return fileId;
        } catch (err) {
            console.error(err);
            this.alertLoadError("catalogLoad", `Error loading catalogs: ${err}`, isRestoring);
            this.endFileLoading();
            throw err;
        }
    }

    /**
     * Opens a catalog from columns in memory, such as a list of sources that a snippet has found. Workspaces do not save it.
     *
     * @param name - the name of the catalog.
     * @param columns - the columns, which must all have the same length.
     * @param options - `frame` is the image to show it on, by default the active one. With `x` and `y`, the names of the
     *                  columns with the positions, the sources are drawn on the image. `system` is the coordinate system of the
     *                  positions, by default image pixels with the centre of the first pixel at 0. World coordinates are in
     *                  degrees unless the columns have other units.
     * @returns the file ID of the catalog, for `catalogStore`. It is undefined when the image was closed.
     */
    addCatalog = async (name: string, columns: CatalogTableColumn[], options: {frame?: FrameStore; x?: string; y?: string; system?: CatalogSystemType} = {}): Promise<number | undefined> => {
        const {frame = this.activeFrame, x, y, system = CatalogSystemType.Pixel0} = options;
        if (!frame) {
            throw new Error("No image file");
        }
        const dataSize = columns[0]?.data.length;
        if (!dataSize || columns.some(column => column.data.length !== dataSize)) {
            throw new Error("The columns must have the same number of rows, and at least one");
        }
        const missingColumn = [x, y].find(column => column !== undefined && !columns.some(c => c.name === column));
        if (missingColumn !== undefined || (x === undefined) !== (y === undefined)) {
            throw new Error(missingColumn === undefined ? "Give both x and y, or neither" : `There is no column ${missingColumn}`);
        }
        const fileId = await this.catalogStore.open(frame, async catalogFileId => {
            const {headers, dataMap} = processCatalogTable(columns);
            const info: CatalogInfo = {fileId: catalogFileId, directory: "", fileInfo: {name, type: CARTA.CatalogFileType.VOTable}, dataSize};
            const catalog = new CatalogOnlineQueryProfileStore(info, headers, dataMap, CatalogType.TABLE);
            catalog.setCatalogCoordinateSystem(system);
            return catalog;
        });
        if (fileId === undefined) {
            return undefined;
        }
        if (x !== undefined && y !== undefined) {
            const displayStore = this.catalogStore.getOrCreateCatalogDisplayStore(fileId);
            displayStore.setxAxis(x);
            displayStore.setyAxis(y);
            this.catalogStore.plotImageOverlay(fileId);
        }
        this.hooks.trigger("catalogLoaded", {catalogId: fileId});
        return fileId;
    };

    /**
     * Reorders images in the image list.
     * @param oldIndex - The first index of the images to move.
     * @param newIndex - The index to move the image to.
     * @param length - The length of the images to move.
     */
    @action reorderFrame = (oldIndex: number, newIndex: number, length: number) => {
        this.imageViewConfigStore.reorderImage(oldIndex, newIndex, length);
    };

    /** Sorts the image list by ascending observation time; images without a valid time keep their relative order at the end. */
    @action sortImagesByTime = () => {
        this.imageViewConfigStore.sortImagesByTime();
    };

    @action setTimeSeriesMember = (frame: FrameStore, isMember: boolean): boolean => {
        const didUpdate = this.timeSeriesStore.setMember(frame, isMember);
        this.reconcileTimeSeriesAnimationMode(didUpdate);
        return didUpdate;
    };

    @action setTimeSeriesMembers = (frames: readonly FrameStore[], isMember: boolean): number => {
        const numUpdated = this.timeSeriesStore.setMembers(frames, isMember);
        this.reconcileTimeSeriesAnimationMode(numUpdated > 0);
        return numUpdated;
    };

    @action toggleTimeSeriesMember = (frame: FrameStore) => {
        if (!this.animatorStore.isAnimationActive) {
            this.setTimeSeriesMember(frame, !this.timeSeriesStore.isMember(frame));
        }
    };

    @action toggleAllEligibleTimeSeriesMembers = (anchor: FrameStore) => {
        if (this.animatorStore.isAnimationActive || !this.timeSeriesStore.canBeMember(anchor)) {
            return;
        }
        const eligibleFrames = this.frames.filter(this.timeSeriesStore.canBeMember);
        const areAllMembers = eligibleFrames.every(this.timeSeriesStore.isMember);
        this.setTimeSeriesMembers(eligibleFrames, !areAllMembers);
    };

    private reconcileTimeSeriesAnimationMode = (didUpdate: boolean) => {
        if (didUpdate && this.animatorStore.animationMode === AnimationMode.TIME_SERIES && this.timeSeriesStore.elements.length < 2) {
            this.animatorStore.stopAnimation();
            this.animatorStore.selectFirstAvailableAnimationMode();
        }
    };

    // Region file actions

    /**
     * Imports a region file to the active frame or a specified frame.
     * Supported file types are CRTF and DS9.
     *
     * @param directory - The directory containing the region file.
     * @param file - The filename of the region file.
     * @param type - The {@link https://carta-protobuf.readthedocs.io/en/latest/enums.html#filetype | type} of the region file (`CRTF` or `DS9_REG`).
     * @param targetFrame - The frame to which the regions should be imported. If not provided, the active frame is used. If the frame is spatially matched, the reference frame is used.
     */
    @flow.bound
    *importRegion(directory: string, file: string, type: CARTA.FileType | CARTA.CatalogFileType, targetFrame?: FrameStore) {
        if (!(type === CARTA.FileType.CRTF || type === CARTA.FileType.DS9_REG)) {
            AppToaster.show(ErrorToast("Region type not supported"));
            return;
        }

        let frame: FrameStore | undefined = undefined;
        if (targetFrame) {
            frame = targetFrame.spatialReference ?? targetFrame;
        } else if (this.activeFrame) {
            frame = this.activeFrame.spatialReference ?? this.activeFrame;
        }

        if (!frame) {
            AppToaster.show(ErrorToast("No image file"));
            return;
        }

        try {
            const ack = yield this.backendService.importRegion(directory, file, type, frame.frameInfo.fileId);
            if (frame && ack.success && ack.regions) {
                this.fileBrowserStore.setHasReceivedImportRegionAck(true);
                const regions = Object.entries(ack.regions) as [string, CARTA.RegionInfo.$Properties][];
                const regionStyleMap = new Map<string, CARTA.RegionStyle.$Properties>(Object.entries(ack.regionStyles));
                let startIndex = 0;
                while (startIndex < regions.length) {
                    this.addRegionsInBatch(frame, regions, regionStyleMap, startIndex, IMPORT_REGION_BATCH_SIZE);
                    startIndex += IMPORT_REGION_BATCH_SIZE;
                    yield this.delay(0);
                }
                this.fileBrowserStore.setImportingRegions(false);
                this.fileBrowserStore.resetLoadingStates();
                this.fileBrowserStore.hideFileBrowser();
                this.hooks.trigger("regionsImported", {fileId: frame.frameInfo.fileId, count: regions.length});
            }
        } catch (err) {
            console.error(err);
            this.fileBrowserStore.setImportingRegions(false);
            this.fileBrowserStore.resetLoadingStates();
            AppToaster.show(ErrorToast(err));
        }
    }

    @action addRegionsInBatch = (frame: FrameStore, regions: [string, CARTA.RegionInfo.$Properties][], regionStyleMap: Map<string, CARTA.RegionStyle.$Properties>, startIndex: number, count: number) => {
        if (!frame || !regions || !regionStyleMap || !isFinite(startIndex)) {
            return;
        }

        const batchEnd = Math.min(startIndex + count, regions.length);
        for (let i = startIndex; i < batchEnd; i++) {
            const [regionIdString, regionInfo] = regions[i];
            const styleInfo = regionStyleMap.get(regionIdString);
            frame.regionSet.addExistingRegion(
                regionInfo.controlPoints as Point2D[],
                regionInfo.rotation ?? 0,
                regionInfo.regionType ?? CARTA.RegionType.RECTANGLE,
                parseInt(regionIdString),
                styleInfo?.name ?? "",
                styleInfo?.color ?? "",
                styleInfo?.lineWidth ?? 1,
                styleInfo?.dashList ?? [],
                true,
                styleInfo?.annotationStyle
            );
        }
        this.fileBrowserStore.updateLoadingState(batchEnd / regions.length, batchEnd, regions.length);
    };

    /**
     * Exports specified regions and saves a region file to the provided directory.
     *
     * @param directory - The directory where the region file will be saved.
     * @param file - The filename of the region file.
     * @param coordType - The coordinate system used in the exported region file.
     * @param fileType - The type of the exported region file.
     * @param exportRegions - The indices of the regions to be exported.
     * @param shouldOverwrite - Whether to allow overwriting existing files.
     * @param targetFrame - The target frame containing the regions. If not provided, the active frame is used.
     */
    @flow.bound
    *exportRegions(directory: string, file: string, coordType: CARTA.CoordinateType, fileType: RegionFileType, exportRegions: number[], shouldOverwrite: boolean = false, targetFrame?: FrameStore) {
        const frame = targetFrame ?? this.activeFrame;
        // Prevent exporting if only the cursor region exists
        if (!frame?.regionSet?.regions || frame.regionSet.regions.length <= 1 || exportRegions?.length < 1) {
            return;
        }

        const regionStyles = new Map<number, CARTA.RegionStyle.$Properties>();
        for (const region of exportRegions.map(value => frame.regionSet.regions[value])) {
            let annotationStyle: CARTA.AnnotationStyle.$Properties = {};

            switch (region.regionType) {
                case CARTA.RegionType.ANNPOINT:
                    annotationStyle = (region as PointAnnotationStore).getAnnotationStylesForExport();
                    break;
                case CARTA.RegionType.ANNTEXT:
                    annotationStyle = (region as TextAnnotationStore).getAnnotationStylesForExport();
                    break;
                case CARTA.RegionType.ANNCOMPASS:
                    annotationStyle = (region as CompassAnnotationStore).getAnnotationStylesForExport();
                    break;
                case CARTA.RegionType.ANNRULER:
                    annotationStyle = (region as RulerAnnotationStore).getAnnotationStylesForExport();
                    break;
                default:
                    break;
            }

            regionStyles.set(region.regionId, {
                name: region.name,
                color: region.color,
                lineWidth: region.lineWidth,
                dashList: region.dashLength ? [region.dashLength] : [],
                annotationStyle
            });
        }

        try {
            yield this.backendService.exportRegion(directory, file, fileType, coordType, frame.frameInfo.fileId, regionStyles, shouldOverwrite);
            AppToaster.show(SuccessToast("saved", `Exported regions for ${frame.filename} using ${coordType === CARTA.CoordinateType.WORLD ? "world" : "pixel"} coordinates`));
            this.fileBrowserStore.hideFileBrowser();
            this.hooks.trigger("regionsExported", {fileId: frame.frameInfo.fileId, count: exportRegions.length});
        } catch (err) {
            throw err;
        }
    }

    /**
     * Deletes all regions including annotations.
     */
    @action deleteAllRegions = () => {
        const frame = this.activeFrame;
        const hasRegions = !!frame?.regionSet.editableRegionsList.length;
        this.deleteAllMatchingRegions(() => true);
        AppToaster.show(SuccessToast("console", `Regions deleted successfully.`, 3000));
        // Locked regions stay
        if (frame && hasRegions && !frame.regionSet.editableRegionsList.length) {
            this.hooks.trigger("allRegionsDeleted", {fileId: frame.frameInfo.fileId});
        }
    };

    /**
     * Deletes all annotations.
     */
    @action deleteAllAnnotations = () => {
        this.deleteAllMatchingRegions(region => region.isAnnotation);
    };

    /**
     * Deletes all regular regions.
     */
    @action deleteAllRegularRegions = () => {
        this.deleteAllMatchingRegions(region => !region.isAnnotation);
    };

    @action private deleteAllMatchingRegions = (predicate: (region: RegionStore) => boolean) => {
        const regionSet = this.activeFrame?.regionSet;
        if (!regionSet || regionSet.isLocked) {
            return;
        }

        regionSet.regionMap.forEach(region => {
            if (region.regionId !== CURSOR_REGION_ID && !region.isLocked && predicate(region)) {
                this.deleteRegion(region);
            }
        });
    };

    /**
     * Ask the backend for the cube histogram of an image.
     *
     * @param fileId - The image. When it is left out, the active image is used.
     * @param coordinate - The polarization to compute the histogram for, such as "Qz". When it is left out, the backend uses the Stokes that the frontend last sent for the image.
     *
     * Send nothing when the histogram is complete, or while an earlier request is still being computed. Otherwise the backend would compute the histogram twice.
     */
    @action requestCubeHistogram = (fileId: number = -1, coordinate?: string) => {
        const frame = this.getFrame(fileId);
        if (frame && frame.renderConfig.cubeHistogramProgress < 1.0 && !frame.renderConfig.isCubeHistogramRequested) {
            this.backendService.setHistogramRequirements({fileId: frame.frameInfo.fileId, regionId: -2, histograms: [{coordinate, channel: -2, fixedNumBins: false, numBins: -1, fixedBounds: false, bounds: {min: 0, max: 0}}]});
            frame.renderConfig.markCubeHistogramRequested();
            this.restartTaskProgress();
        }
    };

    @action cancelCubeHistogramRequest = (fileId: number = -1) => {
        const frame = this.getFrame(fileId);
        if (frame && frame.renderConfig.cubeHistogramProgress < 1.0) {
            frame.renderConfig.updateCubeHistogram(null, 0);
            this.backendService.setHistogramRequirements({fileId: frame.frameInfo.fileId, regionId: -2, histograms: []});
        }
    };

    /**
     * Request moment images of an image.
     *
     * @returns the moment images added to the session.
     * @throws When `momentProblemOf` finds a problem with the request. Also the error of the
     *         backend when `options.shouldThrow` is true, or during a workspace
     *         restore when `options.shouldThrow` is left out. Also an `ImageRequestCancelledError`
     *         when the request is cancelled and `options.shouldThrow` is true.
     */
    @flow.bound
    *requestMoment(message: CARTA.MomentRequest.$Properties, frame: FrameStore, options: ImageRequestOptions = {}) {
        if (!message || !frame) {
            return [];
        }
        const problem = momentProblemOf(frame, message.moments);
        if (problem) {
            throw new Error(problem);
        }
        // Take the shape of the region and the plane now. The user can change them while the backend works.
        const regionShape = options.regionShape ?? regionShapeOf(frame, message.regionId ?? RegionIdType.CURSOR);
        const plane = requestPlaneOf(frame, options.plane);

        const isStillWanted = options.isStillWanted ?? (() => true);
        const shouldThrow = options.shouldThrow ?? this.isLoadingWorkspace;
        // A workspace restore matches the images as they were saved, as in addFrame.
        const isRestoring = this.isLoadingWorkspace;
        this.startFileLoading();
        // clear previously generated moment images under this frame if keep is false
        if (!message.keep) {
            if (frame.momentImages && frame.momentImages.length > 0) {
                frame.momentImages.forEach(momentFrame => this.closeFile(momentFrame));
            }

            frame.removeMomentImage();
        }

        this.restartTaskProgress();

        const momentImages: FrameStore[] = [];
        try {
            const ack = yield this.backendService.requestMoment(message);
            if (ack.cancel && options.shouldThrow) {
                throw new ImageRequestCancelledError();
            }
            if (!ack.cancel && ack.openFileAcks && !isStillWanted()) {
                this.discardGeneratedImages(ack.openFileAcks);
            } else if (!ack.cancel && ack.openFileAcks) {
                const request: ImageGenerationRequest = {
                    type: "moment",
                    source: frame,
                    regionId: message.regionId ?? RegionIdType.CURSOR,
                    moments: message.moments ?? [],
                    channelRange: {min: message.spectralRange?.min ?? 0, max: message.spectralRange?.max ?? 0},
                    mask: message.mask ?? CARTA.MomentMask.None,
                    pixelRange: {min: message.pixelRange?.min ?? 0, max: message.pixelRange?.max ?? 0},
                    regionShape,
                    regionShapeOwner: regionShape ? (options.regionShapeOwner ?? frame.spatialReference ?? frame) : undefined,
                    plane
                };
                const moments = momentsMade(message.moments ?? [], ack.openFileAcks.length);
                for (const [index, openFileAck] of ack.openFileAcks.entries()) {
                    if (this.addFrame(CARTA.OpenFileAck.create(openFileAck), "", false, "", true)) {
                        this.fileCounter++;
                        const newMomentImage = this.frames.find(f => f.frameInfo.fileId === openFileAck.fileId);
                        if (!newMomentImage) {
                            continue;
                        }
                        newMomentImage.generation = {request, moment: moments?.[index]};
                        momentImages.push(newMomentImage);
                        frame.addMomentImage(newMomentImage);
                        if (frame === this.spatialReference && this.shouldMatchMoment && !isRestoring) {
                            newMomentImage.setSpatialReference(this.spatialReference);
                        }
                    } else {
                        AppToaster.show({icon: "warning-sign", message: "Load file failed.", intent: "danger", timeout: 3000});
                    }
                }
                this.triggerAfterRequest("momentGenerated", {fileId: frame.frameInfo.fileId, momentImageIds: ack.openFileAcks.map(a => a.fileId)});
            }
            frame.resetMomentRequestState();
            this.endFileLoading();
        } catch (err) {
            frame.resetMomentRequestState();
            this.endFileLoading();
            console.error(err);
            if (!(err instanceof ImageRequestCancelledError)) {
                this.triggerTaskFailed("moment", frame.frameInfo.fileId, err);
            }
            if (shouldThrow) {
                throw err;
            }
        }
        return momentImages;
    }

    /** Reports generated images once the image and its job are idle, so that a hook can request the next ones. */
    private triggerAfterRequest(event: "momentGenerated" | "pvGenerated", payload: object) {
        setTimeout(() => this.hooks.trigger(event, payload));
    }

    private triggerTaskFailed(task: "moment" | "pv" | "imageFit" | "imageLoad" | "catalogLoad", fileId: number | null | undefined, reason: unknown) {
        this.hooks.trigger("taskFailed", {task, fileId, message: reason instanceof Error ? reason.message : String(reason)});
    }

    /** Close images the backend made that are no longer wanted, without showing them first. */
    private discardGeneratedImages(openFileAcks: CARTA.OpenFileAck.$Properties[]) {
        for (const openFileAck of openFileAcks) {
            if (typeof openFileAck.fileId === "number") {
                this.backendService.closeFile(openFileAck.fileId);
            }
        }
    }

    @action cancelRequestingMoment = (fileId: number = -1) => {
        const frame = this.getFrame(fileId);
        if (frame) {
            // A script job that still waits for the region data has sent no request to cancel.
            this.imageGenerationJobs.cancelWaitingMomentJob(frame);
        }
        if (frame && frame.requestingMomentsProgress < 1.0) {
            this.backendService.cancelRequestingMoment(fileId);
        }
    };

    /**
     * Request a PV image of an image.
     *
     * @returns the PV image added to the session.
     * @throws When `pvProblemOf` finds a problem with the request. Also the error of the backend
     *         when `options.shouldThrow` is true, or during a workspace restore when
     *         `options.shouldThrow` is left out. Also an `ImageRequestCancelledError` when the
     *         request is cancelled and `options.shouldThrow` is true. A toast shows the error of
     *         the backend only when the error is not thrown.
     */
    @flow.bound
    *requestPV(message: CARTA.PvRequest.$Properties, frame: FrameStore, shouldKeepExisting: boolean, options: ImageRequestOptions = {}) {
        if (!message || !frame) {
            return undefined;
        }
        const spectralRange = message.spectralRange ? {min: message.spectralRange.min ?? 0, max: message.spectralRange.max ?? 0} : undefined;
        const problem = pvProblemOf(frame, message.regionId ?? RegionIdType.NONE, spectralRange, options.regionShape, options.regionShapeOwner);
        if (problem) {
            throw new Error(problem);
        }
        // Take the shape of the cut and the plane now. The user can change them while the backend works.
        const regionShape = options.regionShape ?? regionShapeOf(frame, message.regionId ?? RegionIdType.NONE);
        const plane = requestPlaneOf(frame, options.plane);

        const isStillWanted = options.isStillWanted ?? (() => true);
        const shouldThrow = options.shouldThrow ?? this.isLoadingWorkspace;
        this.startFileLoading();
        // clear previously generated moment images under this frame
        if (!shouldKeepExisting) {
            if (frame.pvImages) {
                frame.pvImages.forEach(pvImage => this.closeFile(pvImage));
            }
            frame.removePvImage();
        }

        this.restartTaskProgress();

        let pvImage: FrameStore | undefined;
        try {
            const ack = yield this.backendService.requestPV(message);
            if (ack.cancel && options.shouldThrow) {
                throw new ImageRequestCancelledError();
            }
            if (!ack.cancel && ack.openFileAck && !isStillWanted()) {
                this.discardGeneratedImages([ack.openFileAck]);
            } else if (!ack.cancel && ack.openFileAck) {
                if (this.addFrame(CARTA.OpenFileAck.create(ack.openFileAck), "", false, "", true)) {
                    this.fileCounter++;
                    const newPVImage = this.frames.find(f => f.frameInfo.fileId === ack.openFileAck.fileId);
                    if (newPVImage) {
                        const spectralRange = message.spectralRange;
                        newPVImage.generation = {
                            request: {
                                type: "pv",
                                source: frame,
                                regionId: message.regionId ?? RegionIdType.NONE,
                                width: message.width ?? 1,
                                channelRange: spectralRange ? {min: spectralRange.min ?? 0, max: spectralRange.max ?? 0} : undefined,
                                reverse: !!message.reverse,
                                regionShape,
                                regionShapeOwner: regionShape ? (options.regionShapeOwner ?? frame.spatialReference ?? frame) : undefined,
                                plane
                            }
                        };
                        pvImage = newPVImage;
                        frame.addPvImage(newPVImage);
                    }
                } else {
                    AppToaster.show({icon: "warning-sign", message: "Load file failed.", intent: "danger", timeout: 3000});
                }
                this.triggerAfterRequest("pvGenerated", {fileId: frame.frameInfo.fileId, pvImageId: ack.openFileAck.fileId});
            }
            frame.resetPvRequestState();
            frame.setIsRequestPVCancelling(false);
            this.endFileLoading();
        } catch (err) {
            // The backend answers a cancelled PV request as a failed request, so the error alone does
            // not say that the request was cancelled. The image says it while it cancels.
            const isCancelled = frame.isRequestPVCancelling;
            frame.resetPvRequestState();
            frame.setIsRequestPVCancelling(false);
            this.endFileLoading();
            console.error(err);
            if (!isCancelled && !(err instanceof ImageRequestCancelledError)) {
                this.triggerTaskFailed("pv", frame.frameInfo.fileId, err);
            }
            if (options.shouldThrow && isCancelled) {
                throw new ImageRequestCancelledError();
            }
            if (shouldThrow) {
                throw err;
            }
            AppToaster.show(ErrorToast(err));
        }
        return pvImage;
    }

    @flow.bound *requestPreviewPV(message: CARTA.PvRequest.$Properties, frame: FrameStore, id: string) {
        if (!message || !frame) {
            return;
        }
        if (frame.isSpectralAxisNonlinear) {
            throw new Error(NONLINEAR_SPECTRAL_AXIS_MESSAGE);
        }
        try {
            this.startFileLoading();
            const ack = yield this.backendService.requestPV(message);
            this.restartTaskProgress();
            if (!ack.cancel && ack.previewData) {
                const pvGeneratorWidgetStore = WidgetsStore.Instance.pvGeneratorWidgets.get(id);
                if (pvGeneratorWidgetStore) {
                    if (pvGeneratorWidgetStore.previewFrame) {
                        pvGeneratorWidgetStore.previewFrame.updatePreviewDataGenerator = pvGeneratorWidgetStore.previewFrame.updatePreviewData(ack.previewData);
                        pvGeneratorWidgetStore.setPvCutRegionId(message.regionId ?? null);
                        // The initial next() function call executes the FrameStore.updatePreviewData until the first yield keyword
                        pvGeneratorWidgetStore.previewFrame.updatePreviewDataGenerator.next();
                    } else {
                        const newFrame = this.addPreviewFrame(ack.previewData, "", "", message.fileId ?? undefined, pvGeneratorWidgetStore);
                        pvGeneratorWidgetStore.setPreviewFrame(newFrame ?? null);
                        pvGeneratorWidgetStore.setPvCutRegionId(message.regionId ?? null);
                        WidgetsStore.Instance.openPvPreviewViewer(id, pvGeneratorWidgetStore);
                    }
                }
            } else {
                AppToaster.show({icon: "warning-sign", message: "Load preview failed.", intent: "danger", timeout: 3000});
            }
            frame.resetPvRequestState();
            frame.setIsRequestPVCancelling(false);
            this.endFileLoading();
        } catch (err) {
            console.error(err);
            frame.resetPvRequestState();
            frame.setIsRequestPVCancelling(false);
            this.endFileLoading();
            AppToaster.show(ErrorToast(err));
        }
    }

    @action cancelRequestingPV = (fileId: number = -1, previewId?: number) => {
        const frame = this.getFrame(fileId);
        if (frame && frame.requestingPVProgress < 1.0) {
            this.backendService.cancelRequestingPV(fileId);
            // The ID of the first preview is 0.
            if (previewId !== undefined && isFinite(previewId) && this.backendService.stopPvPreview(previewId)) {
                frame.resetPvRequestState();
            }
        }
    };

    /**
     * Request an image fitting.
     *
     * @param isStillWanted - called when the fit is done. When it returns false, the model and
     *                        residual images are closed on the backend, and the result is not shown.
     * @param requestPlane - the plane that the images record, as `ImageRequestOptions.plane`.
     * @returns the model and residual images added to the session.
     * @throws The error of the backend, or why the fit did not succeed, during a workspace restore
     *         only. The restore lists it in its report, so no toast shows it.
     */
    @flow.bound
    *requestFitting(message: CARTA.FittingRequest.$Properties, isStillWanted: () => boolean = () => true, requestPlane?: WorkspaceImagePlane | null) {
        if (!message) {
            return [];
        }

        const isRestoring = this.isLoadingWorkspace;
        if (message.createModelImage || message.createResidualImage) {
            this.startFileLoading();
        }
        const frame = this.getFrame(message.fileId ?? -1);
        if (frame?.fittingModelImage) {
            this.closeFile(frame.fittingModelImage);
        }
        if (frame?.fittingResidualImage) {
            this.closeFile(frame.fittingResidualImage);
        }
        frame?.resetFitting();
        this.restartTaskProgress();
        // Take the shape of the region and the plane now. The user can change them while the backend works.
        const regionShape = regionShapeOf(frame, message.regionId ?? 0);
        const plane = requestPlaneOf(frame, requestPlane);

        const fittingImages: FrameStore[] = [];
        let failure: unknown;
        let completedFit: CARTA.FittingResponse.$Properties | undefined;
        try {
            const ack = yield this.backendService.requestFitting(message);
            if (!ack.success && isRestoring) {
                throw new Error(ack.message || "the fit did not succeed");
            }
            if (!ack.success && !this.imageFittingStore.isCancelling) {
                this.triggerTaskFailed("imageFit", message.fileId, ack.message);
            }
            if (ack.success && !isStillWanted()) {
                this.discardGeneratedImages([ack.modelImage, ack.residualImage].filter(image => !!image));
            } else if (ack.success) {
                const request: ImageGenerationRequest | undefined = frame
                    ? {
                          type: "fitting",
                          source: frame,
                          regionId: message.regionId ?? 0,
                          fovInfo: message.fovInfo ?? undefined,
                          initialValues: message.initialValues ?? [],
                          fixedParams: message.fixedParams ?? [],
                          offset: message.offset ?? 0,
                          solver: message.solver ?? CARTA.FittingSolverType.Cholesky,
                          regionShape,
                          regionShapeOwner: regionShape ? (frame.spatialReference ?? frame) : undefined,
                          plane
                      }
                    : undefined;
                this.imageFittingStore.setResultString(
                    frame ?? undefined,
                    message.regionId ?? 0,
                    message.fovInfo ?? {},
                    message.fixedParams ?? [],
                    ack.resultValues,
                    ack.resultErrors,
                    ack.offsetValue,
                    ack.offsetError,
                    ack.integratedFluxValues,
                    ack.integratedFluxErrors,
                    ack.log
                );
                if (ack.modelImage) {
                    if (this.addFrame(CARTA.OpenFileAck.create(ack.modelImage), "", false, "", true)) {
                        this.fileCounter++;
                        const newModelFrame = this.getFrame(ack.modelImage.fileId);
                        if (newModelFrame) {
                            newModelFrame.generation = request && {request, fittingImage: "model"};
                            fittingImages.push(newModelFrame);
                            frame?.addFittingModelImage(newModelFrame);
                            if (this.spatialReference && frame === this.spatialReference && !isRestoring) {
                                newModelFrame.setSpatialReference(this.spatialReference);
                            }
                        }
                    } else {
                        AppToaster.show({icon: "warning-sign", message: "Load model image failed.", intent: "danger", timeout: 3000});
                    }
                }
                if (ack.residualImage) {
                    if (this.addFrame(CARTA.OpenFileAck.create(ack.residualImage), "", false, "", true)) {
                        this.fileCounter++;
                        const newResidualFrame = this.getFrame(ack.residualImage.fileId);
                        if (newResidualFrame) {
                            newResidualFrame.generation = request && {request, fittingImage: "residual"};
                            fittingImages.push(newResidualFrame);
                            frame?.addFittingResidualImage(newResidualFrame);
                            if (this.spatialReference && frame === this.spatialReference && !isRestoring) {
                                newResidualFrame.setSpatialReference(this.spatialReference);
                            }
                        }
                    } else {
                        AppToaster.show({icon: "warning-sign", message: "Load residual image failed.", intent: "danger", timeout: 3000});
                    }
                }
                completedFit = ack;
            }
            if (message.initialValues?.length && ack.resultValues?.length < message.initialValues.length && !isRestoring) {
                AppToaster.show(WarningToast(`Image fitting: generated initial values of ${ack.resultValues.length} component(s) instead of ${message.initialValues.length}.`));
            }
            if (ack.message && !isRestoring) {
                AppToaster.show(WarningToast(`Image fitting: ${ack.message}.`));
            }
        } catch (err) {
            if (!this.imageFittingStore.isCancelling) {
                this.triggerTaskFailed("imageFit", message.fileId, err);
            }
            if (isRestoring) {
                failure = err;
            } else {
                AppToaster.show(ErrorToast(`Image fitting failed: ${err}.`));
            }
        }

        this.setActiveImageById(ImageType.FRAME, message.fileId ?? -1);
        if (message.createModelImage || message.createResidualImage) {
            this.endFileLoading();
        }
        this.imageFittingStore.resetFittingState();
        if (completedFit) {
            this.hooks.trigger("imageFitCompleted", {fileId: message.fileId, results: completedFit});
        }
        if (failure !== undefined) {
            throw failure;
        }
        return fittingImages;
    }

    @action setAstReady = (isReady: boolean) => {
        this.isAstReady = isReady;
    };

    @action setDarkTheme = () => {
        this.setTheme(Theme.DARK);
    };

    @action setLightTheme = () => {
        this.setTheme(Theme.LIGHT);
    };

    @action setAutoTheme = () => {
        this.setTheme(Theme.AUTO);
    };

    @action setTheme = (theme: string) => {
        if (Theme.isValid(theme)) {
            this.preferenceStore.setPreference(PreferenceKeys.GLOBAL_THEME, theme);
            this.updateASTColors();
        }
    };

    private updateASTColors() {
        if (this.isAstReady) {
            const astColors = [
                getColorForTheme(this.overlaySettings.global.color),
                getColorForTheme(this.overlaySettings.title.color),
                getColorForTheme(this.overlaySettings.grid.color),
                getColorForTheme(this.overlaySettings.border.color),
                getColorForTheme(this.overlaySettings.ticks.color),
                getColorForTheme(this.overlaySettings.axes.color),
                getColorForTheme(this.overlaySettings.numbers.color),
                getColorForTheme(this.overlaySettings.labels.color)
            ];
            AST.setColors(astColors);
        }
    }

    @action toggleCursorFrozen = () => {
        this.setCursorFrozen(!this.isCursorFrozen);
    };

    @action setCursorFrozen = (isFrozen: boolean) => {
        if (isFrozen !== this.isCursorFrozen) {
            this.isCursorFrozen = isFrozen;
            this.hooks.trigger("cursorFrozenToggled", {frozen: isFrozen});
        }
    };

    @action toggleCursorMirror = () => {
        this.isCursorMirrored = !this.isCursorMirrored;
    };

    @action toggleToolbarExpanded = () => {
        this.isToolbarExpanded = !this.isToolbarExpanded;
    };

    @action setToolbarExpanded = (isExpanded: boolean) => {
        this.isToolbarExpanded = isExpanded;
    };

    @action updateActiveLayer = (layer: ImageViewLayer) => {
        this.activeLayer = layer;
    };

    @action toggleActiveLayer = () => {
        this.activeLayer = this.activeLayer === ImageViewLayer.RegionCreating ? ImageViewLayer.RegionMoving : ImageViewLayer.RegionCreating;
    };

    @action setImageRatio = (val: number) => {
        const imageRatioScale = val / this.imageRatio;
        for (const f of this.frames) {
            if (!f.spatialReference) {
                scaleFrameZoom(f, imageRatioScale);
            }
        }
        this.previewFrames.forEach(previewFrame => scaleFrameZoom(previewFrame, imageRatioScale));
        this.imageRatio = val;
    };

    @action setIsExportingImage = (isExporting: boolean) => {
        this.isExportingImage = isExporting;
    };

    @action setIsCanvasUpdated = (isUpdated: boolean) => {
        this.isCanvasUpdated = isUpdated;
    };

    private static readonly CursorThrottleTime = 200;
    private static readonly CursorThrottleTimeRotated = 100;
    private static readonly ImageThrottleTime = 50;
    private static readonly ImageChannelThrottleTime = 500;
    private static readonly RequirementsCheckInterval = 200;

    private spectralRequirements: Map<number, Map<number, CARTA.SetSpectralRequirements>>;
    private spatialRequirements: Map<number, Map<number, CARTA.SetSpatialRequirements>>;
    private statsRequirements: Map<number, Map<number, CARTA.SetStatsRequirements>>;
    private histogramRequirements: Map<number, Map<number, CARTA.SetHistogramRequirements>>;
    private pendingChannelHistograms: Map<string, CARTA.RegionHistogramData.$Properties>;

    @action updateChannels = (updates: ChannelUpdate[]) => {
        if (!updates || !updates.length) {
            return;
        }

        for (const update of updates) {
            const frame = update.frame;
            if (!frame) {
                return;
            }

            frame.channel = update.channel;
            frame.stokes = update.stokes;

            if (this.channelMapStore.isChannelMapEnabled) {
                this.tileService.updateChannelMapActiveChannel(frame.frameInfo.fileId, frame.channel, frame.stokes);
            } else if (this.imageViewConfigStore.visibleFrames.includes(frame)) {
                const [tiles, midPointTileCoords] = frame.requiredTiles;
                const compressionQuality = GetTileCompressionQuality(frame.headerUnit, this.preferenceStore.imageCompressionQuality);
                this.tileService.requestTiles(tiles, frame.frameInfo.fileId, frame.channel, frame.stokes, midPointTileCoords, compressionQuality, true);
            } else {
                this.tileService.updateHiddenFileChannels(frame.frameInfo.fileId, frame.channel, frame.stokes);
            }
        }
    };

    /** Sends the channel of an image that is neither on screen nor matched to one that is. The others are updated when they change. */
    updateChannelOfHiddenFrame = (frame: FrameStore) => {
        const isUpdatedOnChange = this.imageViewConfigStore.visibleFrames.some(visibleFrame => visibleFrame === frame || visibleFrame.spectralSiblings.includes(frame));
        if (!isUpdatedOnChange && (frame.requiredChannel !== frame.channel || frame.requiredStokes !== frame.stokes)) {
            this.updateChannels([{frame, channel: frame.requiredChannel, stokes: frame.requiredStokes}]);
        }
    };

    private throttledSetChannels = _.throttle(this.updateChannels, AppStore.ImageChannelThrottleTime);

    @action setChannelsByFrame = (frame: FrameStore) => {
        if (frame) {
            const updates: ChannelUpdate[] = [];
            // Calculate if new data is required for the active channel
            const isChannelUpdateRequired = frame.requiredChannel !== frame.channel || frame.requiredStokes !== frame.stokes;
            // Don't auto-update when animation is playing
            if (!this.animatorStore.isAnimationActive && isChannelUpdateRequired) {
                updates.push({frame: frame, channel: frame.requiredChannel, stokes: frame.requiredStokes});
            }

            // Update any sibling channels
            frame.spectralSiblings.forEach(frame => {
                const isSiblingUpdateRequired = frame.requiredChannel !== frame.channel || frame.requiredStokes !== frame.stokes;
                if (isSiblingUpdateRequired) {
                    updates.push({frame, channel: frame.requiredChannel, stokes: frame.requiredStokes});
                }
            });

            if (updates.length) {
                this.throttledSetChannels(updates);
            }
        }
    };

    private updateViews = (updates: ViewUpdate[]) => {
        for (const update of updates) {
            this.updateView(update.tiles, update.fileId, update.channel, update.stokes, update.focusPoint, update.headerUnit);
        }
    };

    private updateView = (tiles: TileCoordinate[], fileId: number, channel: number, stokes: number, focusPoint: Point2D, headerUnit: string) => {
        // A throttled view update can run after its image is closed. The backend does not answer requests for a closed image, so the tiles would stay pending.
        if (!this.getFrame(fileId)) {
            return;
        }
        const isAnimating = this.animatorStore.isServerAnimationActive;
        if (isAnimating && !this.channelMapStore.isChannelMapEnabled) {
            this.backendService.addRequiredTiles(
                fileId,
                tiles.map(t => t.encode()),
                this.preferenceStore.animationCompressionQuality
            );
        } else if (!this.channelMapStore.isChannelMapEnabled) {
            const compressionQuality = GetTileCompressionQuality(headerUnit, this.preferenceStore.imageCompressionQuality);
            this.tileService.requestTiles(tiles, fileId, channel, stokes, focusPoint, compressionQuality);
        }
    };

    private initCarta = async (isAstReady: boolean, isZfpReady: boolean, isCartaComputeReady: boolean, isApiServiceAuthenticated: boolean) => {
        if (isAstReady && isZfpReady && isCartaComputeReady && isApiServiceAuthenticated) {
            try {
                await this.preferenceStore.fetchPreferences();
                this.telemetryService.checkAndGenerateId(true);
                await this.connectToServer();
                await this.fileBrowserStore.restoreStartingDirectory();
                const hasLoadedLayouts = await flowResult(this.layoutStore.fetchLayouts());
                await this.snippetStore.fetchSnippets();

                this.tileService.setCache(this.preferenceStore.gpuTileCache, this.preferenceStore.systemTileCache);
                const startupLayout = this.preferenceStore.layout;
                if (!this.layoutStore.applyLayout(startupLayout)) {
                    this.layoutStore.applyLayout(PresetLayout.DEFAULT);
                    if (hasLoadedLayouts) {
                        AlertStore.Instance.showAlert(`Applying preference layout "${startupLayout}" failed! Resetting preference layout to default.`);
                        this.preferenceStore.setPreference(PreferenceKeys.LAYOUT, PresetLayout.DEFAULT);
                    } else {
                        // The layout can still be on the server, so keep it as the preference.
                        AlertStore.Instance.showAlert(`Loading user-defined layouts failed! The default layout is used instead of "${startupLayout}" in this session.`);
                    }
                }
                await this.loadDefaultFiles();
                this.updateASTColors();
                // Not awaited: a snippet can run for as long as it likes, and startup must not wait for it
                this.runSnippetFromUrl().catch(console.error);
                if (this.preferenceStore.shouldCheckNewRelease) {
                    await this.checkNewRelease();
                }
            } catch (err) {
                console.error(err);
            }
        }
    };

    private checkNewRelease = async () => {
        try {
            const response = await axios("https://api.github.com/repos/CARTAvis/carta/releases", {headers: {Accept: "application/vnd.github+json"}});
            const latestRelease = response?.data?.[0]?.tag_name;

            if (latestRelease && Semver.gt(latestRelease, this.preferenceStore.latestRelease)) {
                console.log("new release available: ", latestRelease);
                this.updateNewRelease(latestRelease);
            }
        } catch (err) {
            console.error("Failed to check new releases: ", err);
        }
    };

    private constructor() {
        makeObservable(this);
        AppStore.staticInstance = this;
        window["app"] = this;
        window["carta"] = this;
        window["utils"] = Utils;
        window["enums"] = Enums;
        window["CARTA"] = CARTA;
        window["AST"] = AST;
        window["GSL"] = GSL;

        // Assign service instances
        this.backendService = BackendService.Instance;
        this.tileService = TileService.Instance;
        this.scriptingService = ScriptingService.Instance;
        this.apiService = ApiService.Instance;
        this.telemetryService = TelemetryService.Instance;

        // Assign lower level store instances
        this.alertStore = AlertStore.Instance;
        this.animatorStore = AnimatorStore.Instance;
        this.catalogStore = CatalogStore.Instance;
        this.dialogStore = DialogStore.Instance;
        this.fileBrowserStore = FileBrowserStore.Instance;
        this.helpStore = HelpStore.Instance;
        this.layoutStore = LayoutStore.Instance;
        this.dynamicLayoutStore = DynamicLayoutStore.Instance;
        this.snippetStore = SnippetStore.Instance;
        this.logStore = LogStore.Instance;
        this.preferenceStore = PreferenceStore.Instance;
        this.overlaySettings = OverlaySettings.Instance;
        this.widgetsStore = WidgetsStore.Instance;
        this.imageFittingStore = ImageFittingStore.Instance;
        this.channelMapStore = ChannelMapStore.Instance;
        this.timeSeriesStore = TimeSeriesStore.Instance;
        this.hooks = HookStore.Instance;
        this.customUIStore = CustomUIStore.Instance;
        const isCustomUIShown = (id: string, surface: "widget" | "dialog") => {
            const hostId = toCustomUIHostId(id);
            return surface === "widget" ? this.widgetsStore.floatingWidgets.some(w => w.id === hostId) || this.layoutStore.hasTab(hostId) : !!this.dialogStore.dialogVisible.get(hostId);
        };
        this.customUIStore.setHostHandlers({
            isShown: isCustomUIShown,
            floatWidget: (id, def) => {
                const hostId = toCustomUIHostId(id);
                const config = new WidgetConfig(hostId, {
                    ...CustomWidgetComponent.WidgetConfig,
                    id: hostId,
                    type: CustomWidgetComponent.WidgetConfig.type,
                    title: def.title ?? "Custom",
                    defaultWidth: def.width ?? CustomWidgetComponent.WidgetConfig.defaultWidth,
                    defaultHeight: def.height ?? CustomWidgetComponent.WidgetConfig.defaultHeight
                });
                this.widgetsStore.addFloatingWidget(config);
            },
            renameWidget: (id, def) => this.widgetsStore.setWidgetTitle(toCustomUIHostId(id), def.title ?? "Custom"),
            closeWidget: id => {
                this.widgetsStore.removeFloatingWidget(toCustomUIHostId(id));
                this.layoutStore.closeTab(toCustomUIHostId(id));
            },
            openDialog: id => this.dialogStore.showDialog(toCustomUIHostId(id)),
            closeDialog: id => this.dialogStore.hideDialog(toCustomUIHostId(id))
        });

        // Detect when a custom widget/dialog is actually closed (user action or programmatic) so
        // the CustomUIStore can fire the snippet's onClose handle callback. Custom widgets are then
        // neither floating nor docked; custom dialogs flip to hidden in the dialog-visibility map.
        reaction(
            () =>
                Array.from(this.customUIStore.definitions.values())
                    .filter(def => isCustomUIShown(def.id, def.surface))
                    .map(def => def.id),
            (currentOpen, previousOpen) => {
                const currentSet = new Set(currentOpen);
                for (const id of previousOpen ?? []) {
                    if (!currentSet.has(id)) {
                        this.customUIStore.notifyClosed(id);
                    }
                }
            }
        );

        reaction(
            () => this.backendService.connectionStatus,
            status => this.hooks.trigger("connectionStatusChanged", {status})
        );
        const watchMatching = (event: HookEvent, getImages: () => (FrameStore | null | undefined)[]) =>
            reaction(getImages, ([referenceFrame, ...matchedFrames]) => this.hooks.trigger(event, {referenceFrame: referenceFrame ?? null, matchedFileIds: matchedFrames.map(f => f?.frameInfo.fileId)}), {equals: comparer.shallow});
        watchMatching("spatialMatchChanged", () => [this.spatialReference, ...(this.spatialReference?.spatialSiblings ?? [])]);
        watchMatching("spectralMatchChanged", () => [this.spectralReference, ...(this.spectralReference?.spectralSiblings ?? [])]);
        watchMatching("rasterScalingMatchChanged", () => [this.rasterScalingReference, ...(this.rasterScalingReference?.secondaryRasterScalingImages ?? [])]);

        reaction(
            () => this.activeWorkspace,
            (workspace, previousWorkspace) => {
                if (previousWorkspace && !workspace) {
                    this.hooks.trigger("workspaceClosed", {name: previousWorkspace.name});
                }
            }
        );
        // The last data can arrive without a new drawing, such as a contour level without contours
        reaction(
            () => this.isLoadingImageData,
            isLoading => {
                if (!isLoading) {
                    this.setCanvasUpdated();
                }
            }
        );
        reaction(
            () => this.isDarkTheme,
            isDark => this.hooks.trigger("themeChanged", {isDark})
        );
        reaction(
            () => new Map([...this.preferenceStore.preferences, ...this.preferenceStore.sessionPreferences]),
            (values, previousValues) => {
                for (const key of new Set([...values.keys(), ...previousValues.keys()])) {
                    if (!_.isEqual(values.get(key), previousValues.get(key))) {
                        this.hooks.trigger("preferenceChanged", {key, value: values.get(key)});
                    }
                }
            }
        );
        // Wait for the information of the file, because it sets the HDU
        reaction(
            () => {
                const {browserMode, getfileListByMode: fileList, selectedFile, selectedHDU, isLoadingInfo} = this.fileBrowserStore;
                return selectedFile && !isLoadingInfo ? {mode: BrowserMode[browserMode], directory: fileList?.directory, filename: selectedFile.name, hdu: selectedHDU} : null;
            },
            selection => {
                if (selection) {
                    this.hooks.trigger("fileSelected", selection);
                }
            },
            {equals: comparer.shallow}
        );

        this.spatialProfiles = new Map<string, SpatialProfileStore>();
        this.spectralProfiles = new Map<FileId, ObservableMap<RegionId, SpectralProfileStore>>();
        this.regionStats = new Map<number, ObservableMap<number, ObservableMap<number, CARTA.RegionStatsData>>>();
        this.regionHistograms = new Map<number, ObservableMap<number, ObservableMap<number, ObservableMap<string, CARTA.RegionHistogramData.$Properties>>>>();
        this.pendingChannelHistograms = new Map<string, CARTA.RegionHistogramData.$Properties>();
        this.initRequirements();
        this.shouldMatchMoment = true;

        this.devicePixelRatio = devicePixelRatio;

        AST.onReady.then(
            action(() => {
                this.setAstReady(true);
                this.logStore.addInfo("AST library loaded", ["ast"]);
            })
        );

        CARTACompute.onReady.then(
            action(() => {
                this.isCartaComputeReady = true;
                this.logStore.addInfo("Compute module loaded", ["compute"]);
            })
        );

        // Log the frontend git commit hash
        this.logStore.addDebug(`Current frontend version: ${GitCommit.logMessage}`, ["version"]);

        this.previousConnectionStatus = ConnectionStatus.CLOSED;

        // Adjust document background when theme changes
        autorun(() => {
            document.body.style.backgroundColor = this.isDarkTheme ? Colors.DARK_GRAY4 : Colors.WHITE;
        });

        // Watch for system theme preference changes
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        if (mediaQuery) {
            mediaQuery.addEventListener("change", changeEvent => this.handleThemeChange(changeEvent.matches));
        }
        this.handleThemeChange(mediaQuery.matches);

        // Add spellcheck="false" in input elements with no spellcheck attribute
        document.addEventListener("input", (ev: Event) => {
            const target = ev.target;
            const isInput = target && target instanceof HTMLInputElement;
            if (isInput && !target.getAttribute("spellcheck")) {
                target.setAttribute("spellcheck", "false");
            }
        });

        // Display toasts when connection status changes
        autorun(() => {
            const newConnectionStatus = this.backendService.connectionStatus;
            const userString = this.username ? ` as ${this.username}` : "";
            switch (newConnectionStatus) {
                case ConnectionStatus.ACTIVE:
                    AppToaster.clear();
                    if (this.backendService.hasConnectionDropped) {
                        AppToaster.show(WarningToast(`Reconnected to server${userString}. Some errors may occur`));
                    } else {
                        AppToaster.show(SuccessToast("swap-vertical", `Connected to CARTA server${userString}`));
                    }
                    break;
                case ConnectionStatus.CLOSED:
                    this.catalogStore?.resetRequests("The server connection was lost while restoring catalog data");
                    this.stopLoadingVectorOverlays();
                    if (this.previousConnectionStatus === ConnectionStatus.ACTIVE || this.previousConnectionStatus === ConnectionStatus.PENDING) {
                        AppToaster.show(ErrorToast("Disconnected from server"));
                        this.alertStore
                            .showRetryAlert(
                                "You have been disconnected from the server. Do you want to reconnect? Please note that temporary images such as moment images, PV images, or fitting model/residual images generated via the GUI will be unloaded.",
                                "offline",
                                true
                            )
                            .then(this.onReconnectAlertClosed);

                        if (this.layoutStore?.layoutModel) {
                            for (const [, layoutConfig] of this.layoutStore.layoutModel.getLayouts()) {
                                if (layoutConfig.isMainLayout()) {
                                    continue;
                                }
                                const win = layoutConfig.getWindow();
                                if (win && !win.closed) {
                                    win.close();
                                }
                            }
                        }
                    }
                    break;
                default:
                    break;
            }
            this.previousConnectionStatus = newConnectionStatus;
        });

        // Throttled functions for use in autoruns
        const throttledSetViews = _.throttle(this.updateViews, AppStore.ImageThrottleTime);
        const throttledSetChannels = _.throttle(this.updateChannels, AppStore.ImageChannelThrottleTime);
        const throttledSetCursorRotated = _.throttle(this.setCursor, AppStore.CursorThrottleTimeRotated);
        const throttledSetCursor = _.throttle(this.setCursor, AppStore.CursorThrottleTime);
        // Low-bandwidth mode
        const throttledSetCursorLowBandwidth = _.throttle(this.setCursor, AppStore.CursorThrottleTime * 2);

        // Update frame view for each visible frame
        autorun(() => {
            // Ignore view changes when zooming if preference not set
            if (this.activeFrame && (!this.activeFrame.isZooming || this.preferenceStore.shouldStreamContoursWhileZooming)) {
                // Group all view updates for visible images into one throttled call
                const viewUpdates: ViewUpdate[] = [];
                for (const frame of this.imageViewConfigStore.visibleFrames) {
                    const reqView = frame.requiredFrameView;
                    const croppedReq: FrameView = {
                        xMin: Math.max(-0.5, reqView.xMin),
                        xMax: Math.min(frame.frameInfo.fileInfoExtended.width - 0.5, reqView.xMax),
                        yMin: Math.max(-0.5, reqView.yMin),
                        yMax: Math.min(frame.frameInfo.fileInfoExtended.height - 0.5, reqView.yMax),
                        mip: reqView.mip
                    };

                    const imageSize: Point2D = {x: frame.frameInfo.fileInfoExtended.width, y: frame.frameInfo.fileInfoExtended.height};
                    const tiles = GetRequiredTiles(croppedReq, imageSize, {x: 256, y: 256});
                    const midPointImageCoords = {x: (reqView.xMax + reqView.xMin) / 2.0, y: (reqView.yMin + reqView.yMax) / 2.0};
                    const tileSizeFullRes = reqView.mip * 256;
                    const midPointTileCoords = {x: midPointImageCoords.x / tileSizeFullRes - 0.5, y: midPointImageCoords.y / tileSizeFullRes - 0.5};
                    if (tiles.length) {
                        viewUpdates.push({tiles, fileId: frame.frameInfo.fileId, channel: frame.channel, stokes: frame.stokes, focusPoint: midPointTileCoords, headerUnit: frame.headerUnit ?? ""});
                    }
                }

                // Clear tiles of invisible matched images during animation
                if (this.animatorStore?.isServerAnimationActive) {
                    for (const frame of this.activeFrame.spectralSiblings) {
                        if (!this.imageViewConfigStore.visibleFrames.includes(frame)) {
                            viewUpdates.push({tiles: [], fileId: frame.frameInfo.fileId, channel: frame.channel, stokes: frame.stokes, focusPoint: {x: 0, y: 0}, headerUnit: frame.headerUnit ?? ""});
                        }
                    }
                }

                throttledSetViews(viewUpdates);
            }
        });

        // TODO: Move setChannels actions to AppStore and remove this autorun
        // Update channels when manually changed
        autorun(() => {
            const updates: ChannelUpdate[] = [];

            for (const visibleFrame of this.imageViewConfigStore.visibleFrames) {
                if (visibleFrame) {
                    // Calculate if new data is required for the active channel
                    const isChannelUpdateRequired = visibleFrame.requiredChannel !== visibleFrame?.channel || visibleFrame.requiredStokes !== visibleFrame.stokes;
                    // Don't auto-update when animation is playing
                    if (!this.animatorStore.isAnimationActive && isChannelUpdateRequired) {
                        updates.push({frame: visibleFrame, channel: visibleFrame.requiredChannel, stokes: visibleFrame.requiredStokes});
                    }

                    // Update any sibling channels
                    visibleFrame.spectralSiblings.forEach(frame => {
                        const isVisible = this.imageViewConfigStore.visibleFrames.includes(frame);
                        const isSiblingUpdateRequired = frame.requiredChannel !== frame.channel || frame.requiredStokes !== frame.stokes;
                        if (!isVisible && isSiblingUpdateRequired) {
                            updates.push({frame, channel: frame.requiredChannel, stokes: frame.requiredStokes});
                        }
                    });
                }
            }

            if (updates.length) {
                throttledSetChannels(updates);
            }
        });

        // Update cursor profiles
        autorun(() => {
            const pos = this.hoveredFrame?.cursorInfo?.posImageSpace;
            if (this.hoveredFrame && pos) {
                if (this.hoveredFrame.isPreview) {
                    // Preview values are local. Sharing a backend throttle would drop the last
                    // preview pixel when the pointer moves straight to another image.
                    this.setCursor(this.hoveredFrame, pos);
                } else if (this.preferenceStore.isLowBandwidthMode) {
                    throttledSetCursorLowBandwidth(this.hoveredFrame, pos);
                } else if (this.hoveredFrame.frameInfo.fileFeatureFlags & CARTA.FileFeatureFlags.ROTATED_DATASET) {
                    throttledSetCursorRotated(this.hoveredFrame, pos);
                } else {
                    throttledSetCursor(this.hoveredFrame, pos);
                }
            }
        });

        reaction(
            () => this.activeImage,
            image => {
                if (image && image.type === ImageType.FRAME) {
                    const frame = image.store;
                    this.catalogStore.resetActiveCatalogFile(frame?.id);
                    if (this.shouldSyncContourToFrame) {
                        this.contourDataSource = frame;
                    }
                }
            }
        );

        // Update image panel page buttons (now handled reactively via onRenderTab in FlexLayout)
        autorun(() => {
            if (this.activeFrame && this.imageViewConfigStore.imagesPerPage) {
                // FlexLayout re-renders tab buttons automatically via onRenderTab
            }
        });

        // Update requirements every 200 ms
        if (process.env.NODE_ENV !== "test") {
            setInterval(this.recalculateRequirements, AppStore.RequirementsCheckInterval);
        }

        // Subscribe to frontend streams
        this.backendService.spatialProfileStream.subscribe(this.handleSpatialProfileStream);
        this.backendService.spectralProfileStream.subscribe(this.handleSpectralProfileStream);
        this.backendService.histogramStream.subscribe(this.handleRegionHistogramStream);
        this.backendService.contourStream.subscribe(this.handleContourImageStream);
        this.backendService.catalogStream.subscribe(this.handleCatalogFilterStream);
        this.backendService.errorStream.subscribe(this.handleErrorStream);
        this.backendService.statsStream.subscribe(this.handleRegionStatsStream);
        this.backendService.momentProgressStream.subscribe(this.handleMomentProgressStream);
        this.backendService.scriptingStream.subscribe(this.handleScriptingRequest);
        this.tileService.tileStream.subscribe(this.handleTileStream);
        this.backendService.listProgressStream.subscribe(this.handleFileProgressStream);
        this.backendService.pvProgressStream.subscribe(this.handlePvProgressStream);
        this.backendService.fittingProgressStream.subscribe(this.handleFittingProgressStream);
        this.backendService.vectorTileStream.subscribe(this.handleVectorTileStream);
        this.backendService.pvPreviewStream.subscribe(this.handlePvPreviewStream);

        // Set auth token from URL if it exists
        const url = new URL(window.location.href);
        const authTokenParam = url.searchParams.get("token");
        if (authTokenParam) {
            this.apiService.setToken(authTokenParam);
        }

        autorun(() => {
            this.initCarta(this.isAstReady, this.tileService?.isZfpReady ?? false, this.isCartaComputeReady, !!this.apiService?.authenticated);
        });

        autorun(() => {
            if (this.backendService.connectionStatus === ConnectionStatus.ACTIVE) {
                setTimeout(this.hideSplashScreen, 500);
            } else {
                this.showSplashScreen();
            }
        });

        autorun(() => {
            this.activateStatsPanel(this.preferenceStore.isStatsPanelEnabled);
        });

        // listen devicePixelRatio
        let remove: (() => void) | null = null;
        const updatePixelRatio = () => {
            if (remove != null) {
                remove();
            }
            const mqString = `(resolution: ${window.devicePixelRatio}dppx)`;
            const media = matchMedia(mqString);
            media.addEventListener("change", updatePixelRatio);
            remove = () => {
                media.removeEventListener("change", updatePixelRatio);
            };

            this.handleDevicePixelRatioChange(this.devicePixelRatio);
        };
        updatePixelRatio();
    }

    // update devicePixelRatio and make the image size invariant on screen
    @action private handleDevicePixelRatioChange(prevDevicePixelRatio: number) {
        const devicePixelRatioScale = devicePixelRatio / prevDevicePixelRatio;
        this.frames.forEach(frame => {
            if (frame === this.spatialReference || !frame.spatialReference) {
                scaleFrameZoom(frame, devicePixelRatioScale);
            }
        });

        this.previewFrames.forEach(previewFrame => scaleFrameZoom(previewFrame, devicePixelRatioScale));

        this.devicePixelRatio = devicePixelRatio;
    }

    // region Subscription handlers
    @action handleSpatialProfileStream = (spatialProfileData: CARTA.SpatialProfileData.$Properties) => {
        if (this.frames.find(frame => frame.frameInfo.fileId === spatialProfileData.fileId)) {
            const key = `${spatialProfileData.fileId}-${spatialProfileData.regionId}`;
            let profileStore = this.spatialProfiles.get(key);
            if (!profileStore) {
                profileStore = new SpatialProfileStore(spatialProfileData.fileId ?? -1, spatialProfileData.regionId ?? -1);
                this.spatialProfiles.set(key, profileStore);
            }
            // A spectral profile of the last pixel can arrive after the cursor moved, but not after the values of the new pixel. Some backends still send it later for HDF5 images
            const hasCursorMoved = spatialProfileData.regionId === CURSOR_REGION_ID && profileStore.x !== undefined && (profileStore.x !== spatialProfileData.x || profileStore.y !== spatialProfileData.y);
            if (hasCursorMoved) {
                this.resetCursorRegionSpectralProfileProgress(spatialProfileData.fileId ?? -1);
            }
            profileStore.updateFromStream(spatialProfileData);

            // The backend sends a cursor value for each polarization that a spatial profiler shows. Use
            // the one of the displayed polarization. A polarization animation sends it before the image.
            const frame = this.getFrame(spatialProfileData.fileId ?? -1);
            const isAnimatingStokes = this.animatorStore.isServerAnimationActive && this.animatorStore.animationMode === AnimationMode.STOKES;
            if (spatialProfileData.regionId === CURSOR_REGION_ID && (isAnimatingStokes || (spatialProfileData.stokes ?? 0) === frame?.requiredStokes)) {
                frame?.setCursorValue({x: spatialProfileData.x ?? 0, y: spatialProfileData.y ?? 0}, spatialProfileData.channel ?? 0, spatialProfileData.value ?? 0);
            }
        }
        this.hooks.trigger("spatialProfileUpdated", {fileId: spatialProfileData.fileId, profile: spatialProfileData});
    };

    @action handleSpectralProfileStream = (spectralProfileData: CARTA.SpectralProfileData) => {
        const frame = this.frames.find(frame => frame.frameInfo.fileId === spectralProfileData.fileId);
        if (frame) {
            let frameMap = this.spectralProfiles.get(spectralProfileData.fileId);
            if (!frameMap) {
                frameMap = new ObservableMap<number, SpectralProfileStore>();
                this.spectralProfiles.set(spectralProfileData.fileId, frameMap);
            }
            let profileStore = frameMap.get(spectralProfileData.regionId);
            if (!profileStore) {
                profileStore = new SpectralProfileStore(spectralProfileData.fileId, spectralProfileData.regionId);
                frameMap.set(spectralProfileData.regionId, profileStore);
            }

            if (spectralProfileData.progress >= 1 && spectralProfileData.regionId !== CURSOR_REGION_ID && !this.animatorStore.isAnimationActive) {
                const region = frame.getRegion(spectralProfileData.regionId);
                if (region) {
                    TelemetryService.Instance.addSpectralProfileEntry(spectralProfileData.profiles.length, region.regionType, region.regionId, region.size.x, region.size.y, frame.frameInfo.fileInfoExtended.depth);
                }
            }

            for (const profile of spectralProfileData.profiles) {
                profileStore.setProfile(ProtobufProcessing.processSpectralProfile(profile, spectralProfileData.progress));
            }
        }
        this.hooks.trigger("spectralProfileUpdated", {fileId: spectralProfileData.fileId, regionId: spectralProfileData.regionId, profile: spectralProfileData});
    };

    @action handleRegionHistogramStream = (regionHistogramData: CARTA.RegionHistogramData) => {
        if (!regionHistogramData) {
            return;
        }

        let frameHistogramMap = this.regionHistograms.get(regionHistogramData.fileId);
        if (!frameHistogramMap) {
            frameHistogramMap = new ObservableMap<number, ObservableMap<number, ObservableMap<string, CARTA.RegionHistogramData.$Properties>>>();
            this.regionHistograms.set(regionHistogramData.fileId, frameHistogramMap);
        }

        let regionHistogramMap = frameHistogramMap.get(regionHistogramData.regionId);

        if (!regionHistogramMap) {
            regionHistogramMap = new ObservableMap<number, ObservableMap<string, CARTA.RegionHistogramData.$Properties>>();
            frameHistogramMap.set(regionHistogramData.regionId, regionHistogramMap);
        }

        let configHistogramMap = regionHistogramMap.get(regionHistogramData.stokes);
        if (!configHistogramMap) {
            configHistogramMap = new ObservableMap<string, CARTA.RegionHistogramData.$Properties>();
            regionHistogramMap.set(regionHistogramData.stokes, configHistogramMap);
        }

        configHistogramMap.set(getHistogramConfigKey(regionHistogramData.config), regionHistogramData);
        // TODO: update histograms directly if the image is not active!

        // Add histogram to pending histogram list
        if (regionHistogramData.regionId === RegionIdType.IMAGE && !regionHistogramData.config?.fixedNumBins && !regionHistogramData.config?.fixedBounds) {
            const key = `${regionHistogramData.fileId}_${regionHistogramData.stokes}_${regionHistogramData.channel}`;
            this.pendingChannelHistograms.set(key, regionHistogramData);
            const frame = this.getFrame(regionHistogramData.fileId);
            if (frame) {
                this.applyHiddenFrameHistogram(frame);
            }
        } else if (regionHistogramData.regionId === -2) {
            // Update cube histogram if it is still required
            const updatedFrame = this.getFrame(regionHistogramData.fileId);
            if (updatedFrame) {
                const cubeHist = regionHistogramData.histograms;
                if (cubeHist && (updatedFrame.renderConfig.isUsingCubeHistogram || updatedFrame.renderConfig.isUsingCubeHistogramContours)) {
                    updatedFrame.renderConfig.updateCubeHistogram(cubeHist, regionHistogramData.progress);
                    this.updateTaskProgress(regionHistogramData.progress);
                }
            }
        }

        // update the render config widget histogram for channel map view mode
        if (this.channelMapStore.isChannelMapEnabled && regionHistogramData.regionId === RegionIdType.IMAGE && regionHistogramData.stokes === this.activeFrame?.stokes) {
            this.updateHistogram(regionHistogramData.fileId, regionHistogramData.stokes, regionHistogramData.channel);
        }
        this.hooks.trigger("histogramUpdated", {fileId: regionHistogramData.fileId, regionId: regionHistogramData.regionId, histogram: regionHistogramData});
    };

    @action handleTileStream = (tileStreamDetails: TileStreamDetails) => {
        if (this.animatorStore.isServerAnimationActive && tileStreamDetails?.fileId === this.activeFrameFileId) {
            const frame = this.getFrame(tileStreamDetails.fileId ?? -1);

            // Get stokes from the backend tile stream message
            const stokes = tileStreamDetails.stokes ?? 0;

            // Set stokes index in the animation flow control message
            const stokesIndex = COMPUTED_POLARIZATIONS.has(stokes) ? frame?.polarizations.indexOf(stokes) : stokes;

            // Flow control
            const flowControlMessage: CARTA.AnimationFlowControl.$Properties = {
                fileId: tileStreamDetails.fileId,
                animationId: 0,
                receivedFrame: {
                    channel: tileStreamDetails.channel,
                    stokes: stokesIndex
                },
                timestamp: Long.fromNumber(Date.now())
            };

            this.backendService.sendAnimationFlowControl(flowControlMessage);

            if (frame) {
                const tileStreamChannel = tileStreamDetails.channel ?? 0;
                const tileStreamStokes = tileStreamDetails.stokes ?? 0;
                frame.setChannels(tileStreamChannel, tileStreamStokes, false);
                frame.channel = tileStreamChannel;
                frame.stokes = tileStreamStokes;
            }
        }

        this.updateHistogram(tileStreamDetails.fileId ?? -1, tileStreamDetails.stokes ?? 0, tileStreamDetails.channel ?? 0);
    };

    updateHistogram = (fileId: number, stokes: number, channel: number) => {
        // Apply pending channel histogram
        const key = `${fileId}_${stokes}_${channel}`;
        const pendingHistogram = this.pendingChannelHistograms.get(key);
        if (pendingHistogram?.histograms) {
            const updatedFrame = this.getFrame(pendingHistogram.fileId ?? -1);
            const channelHist = pendingHistogram.histograms;
            // Skip the histogram of a channel or Stokes that the image has left. Its tiles can arrive
            // late, such as when a workspace restore sets the channel right after it opens the image.
            // Applying it would set the image back to that channel, and the view would ask for tiles
            // of that channel, which the backend no longer sends. Apply the histogram of the channel
            // that the image shows or is set to. During an animation, apply every histogram, because
            // the images matched to the active image follow it only through their histograms.
            const isCurrent = channel === updatedFrame?.channel && stokes === updatedFrame.stokes;
            const isRequired = channel === updatedFrame?.requiredChannel && stokes === updatedFrame.requiredStokes;
            const isLeft = !!updatedFrame && !this.channelMapStore.isChannelMapEnabled && !this.animatorStore.isServerAnimationActive && !isCurrent && !isRequired;
            if (updatedFrame && channelHist && !isLeft) {
                const pendingHistogramStokes = pendingHistogram.stokes ?? 0;
                const stokesIndex = COMPUTED_POLARIZATIONS.has(pendingHistogramStokes) && updatedFrame.polarizations.includes(pendingHistogramStokes) ? updatedFrame.polarizations.indexOf(pendingHistogramStokes) : pendingHistogramStokes;
                updatedFrame.renderConfig.setStokesIndex(stokesIndex);
                updatedFrame.renderConfig.setHistChannel(pendingHistogram.channel ?? 0);
                updatedFrame.renderConfig.updateChannelHistogram(channelHist);
                updatedFrame.channel = channel;
                updatedFrame.stokes = stokes;
            }

            this.pendingChannelHistograms.delete(key);
        }
    };

    @action handleRegionStatsStream = (regionStatsData: CARTA.RegionStatsData) => {
        if (!regionStatsData) {
            return;
        }

        let frameStatsMap = this.regionStats.get(regionStatsData.fileId);
        if (!frameStatsMap) {
            frameStatsMap = new ObservableMap<number, ObservableMap<number, CARTA.RegionStatsData>>();
            this.regionStats.set(regionStatsData.fileId, frameStatsMap);
        }

        let regionStatsMap = frameStatsMap.get(regionStatsData.regionId);
        if (!regionStatsMap) {
            regionStatsMap = new ObservableMap<number, CARTA.RegionStatsData>();
            frameStatsMap.set(regionStatsData.regionId, regionStatsMap);
        }

        regionStatsMap.set(regionStatsData.stokes, regionStatsData);
        this.hooks.trigger("statsUpdated", {fileId: regionStatsData.fileId, regionId: regionStatsData.regionId, stats: regionStatsData});
    };

    handleContourImageStream = (contourImageData: CARTA.ContourImageData) => {
        const updatedFrame = this.getFrame(contourImageData.fileId);
        if (updatedFrame) {
            updatedFrame.updateFromContourData(contourImageData);
        }
    };

    @action handleCatalogFilterStream = (stream: StreamedMessage<CARTA.CatalogFilterResponse>) => {
        this.catalogStore.handleFilterStream(stream);
    };

    handleMomentProgressStream = (momentProgress: CARTA.MomentProgress) => {
        if (!momentProgress) {
            return;
        }
        const frame = this.getFrame(momentProgress.fileId);
        if (frame) {
            frame.updateRequestingMomentsProgress(momentProgress.progress);
            this.updateTaskProgress(momentProgress.progress);
        }
    };

    handleFileProgressStream = (fileProgress: CARTA.ListProgress) => {
        if (!fileProgress) {
            return;
        }
        this.fileBrowserStore.updateLoadingState(fileProgress.percentage, fileProgress.checkedCount, fileProgress.totalCount);
        this.fileBrowserStore.showLoadingDialog();
        this.updateTaskProgress(fileProgress.percentage);
    };

    handlePvPreviewStream = (pvPreviewData: CARTA.PvPreviewData) => {
        if (!pvPreviewData.width && !pvPreviewData.height && !pvPreviewData.imageData) {
            return;
        }
        const previewFrame = this.widgetsStore.pvGeneratorWidgets.get(PvGeneratorComponent.WidgetConfig.id + "-" + pvPreviewData.previewId)?.previewFrame;

        if (previewFrame) {
            previewFrame.updatePreviewDataGenerator = previewFrame.updatePreviewData(pvPreviewData);
            // The initial next() function call executes the FrameStore.updatePreviewData until the first yield keyword
            previewFrame.updatePreviewDataGenerator.next();
        }
    };

    handlePvProgressStream = (pvProgress: CARTA.PvProgress) => {
        if (!pvProgress) {
            return;
        }
        const frame = this.getFrame(pvProgress.fileId);
        if (frame) {
            frame.updateRequestingPvProgress(pvProgress.progress);
            this.updateTaskProgress(pvProgress.progress);
        }
    };

    handleFittingProgressStream = (fittingProgress: CARTA.FittingProgress) => {
        if (!fittingProgress) {
            return;
        }
        this.imageFittingStore.setProgress(fittingProgress.progress);
        this.updateTaskProgress(fittingProgress.progress);
    };

    handleVectorTileStream = (vectorTileData: CARTA.VectorOverlayTileData) => {
        const updatedFrame = this.getFrame(vectorTileData.fileId);
        if (updatedFrame) {
            updatedFrame.updateFromVectorOverlayData(vectorTileData);
        }
    };

    @action private stopLoadingVectorOverlays = () => this.frames.forEach(frame => frame.vectorOverlayStore.stopLoading());

    handleErrorStream = (errorData: CARTA.ErrorData) => {
        if (errorData) {
            const errorMessage = errorData.message || "The server reported an error while restoring catalog data";
            const isFatal = errorData.severity >= CARTA.ErrorSeverity.ERROR;
            const isCatalogError = errorData.tags?.some(tag => tag.toLowerCase().includes("catalog"));
            if (isFatal && isCatalogError) {
                // By convention with the backend, an error tagged as a catalog's carries that
                // catalog's file ID in its data field. This is how the catalog whose request failed is
                // found, whether or not a restore waits for it.
                const errorDataId = errorData.data?.trim();
                const catalogFileId = errorDataId ? Number(errorDataId) : NaN;
                if (Number.isInteger(catalogFileId) && catalogFileId >= 0) {
                    this.catalogStore.failRequest(catalogFileId, errorMessage);
                }
            }
            // This error does not name the image, so it is only clear which overlay failed when one is loading
            if (errorData.tags?.includes("vector field") && this.frames.filter(frame => frame.vectorOverlayStore.isLoading).length === 1) {
                this.stopLoadingVectorOverlays();
            }
            const logEntry: LogEntry = {
                level: errorData.severity,
                message: errorData.message,
                tags: errorData.tags.concat(["server-sent"]),
                title: ""
            };
            this.logStore.addLog(logEntry);
        }
    };

    handleScriptingRequest = (request: CARTA.ScriptingRequest.$Properties) => {
        this.scriptingService.handleScriptingRequest(request).then(this.backendService.sendScriptingResponse);
    };

    // endregion

    onReconnectAlertClosed = async () => {
        try {
            const ack = await this.backendService.connect(this.backendService.serverUrl);
            if (ack.sessionType === CARTA.SessionType.RESUMED) {
                console.log(`Reconnected with session ID ${ack.sessionId}`);
                this.logStore.addInfo(`Reconnected to server with session ID ${ack.sessionId}`, ["network"]);
                this.telemetryService.addTelemetryEntry(TelemetryAction.RetryConnection, {status: "success"});
                this.resumeSession();
            }
        } catch (err) {
            this.telemetryService.addTelemetryEntry(TelemetryAction.RetryConnection, {status: "failed"});
            console.error(err);
        }
    };

    @flow.bound
    private *resumeSession() {
        // Some things should be reset when the user reconnects
        this.animatorStore.stopAnimation();
        this.tileService.clearRequestQueue();

        // Ignore & remove generated in-memory images
        const inMemoryImages = this.frames.filter(frame => frame?.frameInfo?.generated);
        inMemoryImages.forEach(frame => this.removeFrame(frame));

        const images: CARTA.ImageProperties.$Properties[] = this.frames.map(frame => {
            const info = frame.frameInfo;

            // A matched image keeps its hidden regions. Its visible regions resume on the reference.
            const regions = new Map<string, CARTA.RegionInfo.$Properties>();
            for (const region of frame.frameRegionSet.regions) {
                // The answer to a change from before the connection was lost never comes, and the backend gets the region here
                region.lastUpdate = undefined;
                if (frame.spatialReference && region.regionId <= RegionIdType.CURSOR) {
                    continue;
                }
                regions.set(region.regionId.toFixed(), {
                    regionType: region.regionType,
                    controlPoints: region.controlPoints,
                    rotation: region.rotation
                });
            }

            let contourSettings: CARTA.SetContourParameters.$Properties = {};
            if (frame.contourConfig.isEnabled) {
                contourSettings = {
                    fileId: frame.frameInfo.fileId,
                    levels: frame.contourConfig.levels,
                    smoothingMode: frame.contourConfig.smoothingMode,
                    smoothingFactor: frame.contourConfig.smoothingFactor,
                    decimationFactor: this.preferenceStore.contourDecimation,
                    compressionLevel: this.preferenceStore.contourCompressionLevel,
                    contourChunkSize: this.preferenceStore.contourChunkSize
                };
            }

            // The backend reads absent settings as the settings of file 0, so name the image and no source.
            let vectorOverlaySettings: CARTA.SetVectorOverlayParameters.$Properties = {
                fileId: frame.frameInfo.fileId,
                stokesIntensity: VectorOverlaySource.None,
                stokesAngle: VectorOverlaySource.None
            };
            if (frame.vectorOverlayConfig.isEnabled) {
                vectorOverlaySettings = {
                    fileId: frame.frameInfo.fileId,
                    imageBounds: {
                        xMin: 0,
                        xMax: frame.frameInfo.fileInfoExtended.width,
                        yMin: 0,
                        yMax: frame.frameInfo.fileInfoExtended.height
                    },
                    smoothingFactor: frame.vectorOverlayConfig.pixelAveraging,
                    fractional: frame.vectorOverlayConfig.isFractionalIntensity,
                    threshold: frame.vectorOverlayConfig.isThresholdEnabled ? frame.vectorOverlayConfig.threshold : NaN,
                    thresholdOption: frame.vectorOverlayConfig.isThresholdEnabled ? frame.vectorOverlayConfig.thresholdOption : NaN,
                    debiasing: frame.vectorOverlayConfig.isDebiasing,
                    qError: frame.vectorOverlayConfig.qError,
                    uError: frame.vectorOverlayConfig.uError,
                    stokesIntensity: frame.vectorOverlayConfig.intensitySource,
                    stokesAngle: frame.vectorOverlayConfig.angularSource,
                    compressionType: CARTA.CompressionType.NONE,
                    compressionQuality: this.preferenceStore.contourCompressionLevel
                };
            }

            return {
                file: info.openedFilename ?? info.fileInfo.name,
                directory: info.directory,
                lelExpr: info.lelExpr,
                hdu: info.hdu,
                fileId: info.fileId,
                renderMode: info.renderMode,
                channel: frame.requiredChannel,
                stokes: frame.requiredStokes,
                regions: mapToObject(regions),
                contourSettings,
                stokesFiles: frame.stokesFiles,
                supportAipsBeam: frame.hasAipsBeamSupport ?? AppStore.Instance.preferenceStore.hasAipsBeamSupport,
                vectorOverlaySettings
            };
        });

        const catalogFiles: CARTA.OpenCatalogFile.$Properties[] = [];

        this.catalogStore.catalogProfileStores.forEach(profileStore => {
            const catalogInfo = profileStore.catalogInfo;
            const existingEntry = catalogFiles.find(entry => entry.fileId === catalogInfo.fileId);
            // Skip duplicates
            if (existingEntry) {
                return;
            }
            catalogFiles.push({
                fileId: catalogInfo.fileId,
                name: catalogInfo.fileInfo.name,
                directory: catalogInfo.directory
            });
        });

        this.isResumingSession = true;

        try {
            yield this.backendService.resumeSession({images, catalogFiles});
            this.onSessionResumed();
        } catch (err) {
            console.error(err);
            // The progress dialog covers the page and has no cancel button, so close it before the question.
            this.isResumingSession = false;
            const shouldRetry: boolean = yield this.alertStore.showInteractiveAlert("Could not resume the session. Do you want to try again?");
            if (shouldRetry) {
                yield this.resumeSession();
            }
        }
    }

    @action private onSessionResumed = () => {
        console.log(`Resumed successfully`);
        // Clear requirements once session has resumed
        this.initRequirements();
        this.isResumingSession = false;
        this.backendService.hasConnectionDropped = false;

        // The backend service drops the requests that wait for an answer when it reconnects, so an
        // image or a catalog that was being opened then is never opened. Forget it. Otherwise it
        // would refuse every workspace save for the rest of the session.
        this.openingImageCount = 0;
        this.catalogStore.forgetPendingOpens();
        this.endFileLoading();

        // Reset file browser loading states
        if (this.fileBrowserStore.isImportingRegions) {
            this.fileBrowserStore.setImportingRegions(false);
            if (this.fileBrowserStore.hasReceivedImportRegionAck) {
                this.fileBrowserStore.hideFileBrowser();
            }
            this.fileBrowserStore.resetLoadingStates();
        }

        // Reset the PV and moment generator states of every image. A request may have been made for
        // an image that is not the active image now. A state that is left set would refuse every
        // workspace save until the image is closed.
        for (const image of this.frames) {
            if (image?.isRequestingPV) {
                image.resetPvRequestState();
                image.setIsRequestPVCancelling(false);
                this.endFileLoading();
            }
            if (image?.isRequestingMoments) {
                image.resetMomentRequestState();
                this.endFileLoading();
            }
        }

        const frame = this.activeFrame;

        // Reset cube histogram states
        if (frame?.renderConfig?.isUsingCubeHistogram) {
            frame.renderConfig.setUseCubeHistogram(false);
            this.cancelCubeHistogramRequest();
        }

        // Reset cube histogram states for contour
        const dataSource = this.contourDataSource;
        if (dataSource?.renderConfig?.isUsingCubeHistogramContours) {
            dataSource.renderConfig.setUseCubeHistogramContours(false);
            this.cancelCubeHistogramRequest(dataSource.frameInfo.fileId);
        }

        // Reset fitting states
        const fittingStore = this.imageFittingStore;
        if (fittingStore?.isFitting) {
            if (this.isFileLoading) {
                this.endFileLoading();
            }
            fittingStore.resetFittingState();
        }

        this.hooks.trigger("sessionResumed", {sessionId: this.backendService.sessionId});
    };

    @flow.bound
    /**
     * Opens a workspace and restores it into the session.
     *
     * @param prepared - the workspace that the Workspace dialog already read and checked, with the
     * new locations that the user chose, and the items to open it without. Without it, the workspace
     * is read by its name.
     * @param options - `checkWindowSize` asks the restore to report when the browser window does not
     * have the size that the workspace was saved in.
     */
    public *loadWorkspace(name: string, isKey = false, prepared?: {workspace: Workspace; leftOut?: WorkspaceLeftOutItems}, options?: {checkWindowSize?: boolean}) {
        this.isLoadingWorkspace = true;
        this.loadingWorkspaceName = isKey ? "" : name;
        this.closeWorkspaceRestoreReport();
        this.workspaceRestoreProgress = {stage: "Reading the workspace"};
        // Skip the step that an earlier load still waits for, and remove it from the dialog. The
        // earlier load does not remove the step itself once this load owns the session.
        this.workspaceLoadingStep?.onSkip?.();
        this.workspaceLoadingStep = undefined;
        // A load started while this one is still running owns the session from here on, and this one
        // stops rather than mixing its workspace into the other's.
        const generation = WorkspaceRestorer.claimGeneration();
        this.workspaceRecovery?.abandon();
        this.workspaceRecovery = undefined;
        this.fileBrowserStore.cancelFilePick();

        try {
            const workspace: Workspace = prepared?.workspace ?? (yield this.apiService.getWorkspace(name, isKey));
            if (!WorkspaceRestorer.isCurrentGeneration(generation)) {
                return false;
            }
            if (!workspace) {
                this.finishLoadingWorkspace();
                // A shared workspace is kept on the server, so it cannot be opened when the browser keeps the workspaces.
                const message = isKey && !ApiService.isUserDataOnServer ? "This server does not keep workspaces, so it cannot open shared workspaces" : `Could not load workspace "${name}"`;
                AppToaster.show({icon: "warning-sign", message, intent: "danger", timeout: 3000});
                return false;
            }
            this.setLoadingWorkspaceName(workspace.name || name);

            this.hasRestoreChangedSession = true;
            const restorer = new WorkspaceRestorer(workspace, generation, prepared?.leftOut, options);
            const restoreIssues: WorkspaceIssue[] = yield* restorer.restore();
            if (!WorkspaceRestorer.isCurrentGeneration(generation)) {
                return false;
            }
            restoreIssues.forEach(issue => this.logStore.addWarning(issue.message, ["workspace", issue.kind]));
            const newerVersion = newerWorkspaceVersion(workspace);
            if (newerVersion !== undefined) {
                this.logStore.addWarning(describeNewerWorkspace(newerVersion), ["workspace"]);
            }

            // Take the name before `finishLoadingWorkspace` clears it. The report shows the name.
            const workspaceName = this.loadingWorkspaceName;
            this.finishLoadingWorkspace();
            this.activeWorkspace = workspace;
            this.hooks.trigger("workspaceLoaded", {name});
            const {repointed} = restorer;
            if (restoreIssues.length || repointed.images.size || repointed.catalogs.size || newerVersion !== undefined) {
                this.showWorkspaceRestoreReport({name: workspaceName, issues: restoreIssues, repointed, storedName: !isKey && workspace.editable !== false ? name : undefined, newerVersion});
            }
            return true;
        } catch (err) {
            console.error(err);
            if (!WorkspaceRestorer.isCurrentGeneration(generation)) {
                return false;
            }
            // The restore may have applied the preferences, the code snippets and the overlay of the
            // workspace before it failed. Do not keep them.
            this.preferenceStore.clearSessionPreferences();
            this.preferenceStore.setCodeSnippetsEnabledForSession(false);
            this.overlaySettings.forgetRestoredSettings();
            const message = err instanceof NewerWorkspaceError ? `Could not load workspace "${name}". ${err.message}` : `Could not load workspace "${name}"`;
            AppToaster.show({icon: "warning-sign", message, intent: "danger", timeout: err instanceof NewerWorkspaceError ? 6000 : 3000});
            this.finishLoadingWorkspace();
            return false;
        }
    }

    /** Close a workspace load out, whether or not everything in it came back. */
    @action private finishLoadingWorkspace = () => {
        this.workspaceRecovery?.abandon();
        this.workspaceRecovery = undefined;
        // A file that the user is still choosing for this restore is no longer wanted.
        this.fileBrowserStore.cancelFilePick();
        this.isLoadingWorkspace = false;
        this.hasRestoreChangedSession = false;
        this.workspaceLoadingStep = undefined;
        this.workspaceRestoreProgress = undefined;
        this.loadingWorkspaceName = "";
    };

    @action private setLoadingWorkspaceName = (name: string) => {
        this.loadingWorkspaceName = name;
    };

    @action private showWorkspaceRestoreReport = (report: WorkspaceRestoreReport) => {
        this.workspaceWriteBack = "none";
        this.workspaceWriteBackSkipped = undefined;
        this.workspaceRestoreReport = report;
    };

    @action setWorkspaceRecovery = (recovery: WorkspaceRecoveryStore | undefined) => {
        this.workspaceRecovery = recovery;
    };

    @action private setWorkspaceWriteBack = (state: WorkspaceWriteBackState, skipped?: WorkspaceSourceChanges) => {
        this.workspaceWriteBack = state;
        this.workspaceWriteBackSkipped = skipped;
    };

    /**
     * Write the files that the user chose during the last restore to the stored workspace. Change
     * only the sources of those images and catalogs, and keep everything else that is stored. A
     * restore never does this by itself.
     */
    @flow.bound
    public *writeBackRepointedLocations() {
        const report = this.workspaceRestoreReport;
        const storedName = report?.storedName;
        if (!report?.repointed || storedName === undefined || this.workspaceWriteBack !== "none" || this.isWorkspaceStorageReadOnly) {
            return false;
        }
        // Change the state only while the report that started the write is still shown. A later
        // restore may show its own report before this write ends.
        const setState = (state: WorkspaceWriteBackState, skipped?: WorkspaceSourceChanges) => {
            if (this.workspaceRestoreReport === report) {
                this.setWorkspaceWriteBack(state, skipped);
            }
        };
        setState("writing");
        const result: WorkspaceSourceWriteResult = yield this.writeWorkspaceSourceChanges(storedName, report.repointed);
        if (result.state === "written") {
            setState(result.skipped ? "partial" : "written", result.skipped);
        } else {
            setState(result.state === "failed" ? "none" : "outdated");
        }
        showSourceWriteToast(result, report.name, "opened");
        return result.state === "written";
    }

    /**
     * Write new locations and mirrors to a stored workspace. Change only those sources and mirrors,
     * and keep everything else that is stored. A workspace written by an earlier version is not
     * changed, because writing it back would change more than the sources.
     *
     * @returns the result, and the stored workspace after the write, upgraded to the form that a
     * restore reads.
     */
    public writeWorkspaceSourceChanges = async (storedName: string, changes: WorkspaceSourceChanges): Promise<WorkspaceSourceWriteResult> => {
        if (this.isWorkspaceStorageReadOnly) {
            return {state: "failed", reason: "The server is in read-only mode, so it cannot save workspaces."};
        }
        try {
            // Read the workspace as it is stored. The form that a restore reads is upgraded. If that
            // form were written back, the write would change more than the sources.
            const stored = await this.apiService.getStoredWorkspace(storedName);
            if (!stored) {
                throw new Error(`Could not read workspace "${storedName}"`);
            }
            // Compare the two as JSON. JSON drops the fields that the upgrade sets to undefined.
            const asJson = (workspace: Workspace) => JSON.parse(JSON.stringify(workspace));
            if (!_.isEqual(asJson(WorkspaceConfig.upgradeForRuntime(stored)), asJson(stored))) {
                return {state: "earlier-version"};
            }
            const {workspace: patched, skipped} = WorkspaceRestorer.applyRepointedSources(stored, changes);
            if (!patched) {
                return {state: "outdated"};
            }
            const saved = await this.apiService.setWorkspace(storedName, patched);
            if (!saved) {
                throw new Error(`Could not write workspace "${storedName}"`);
            }
            const workspace = WorkspaceConfig.upgradeForRuntime(saved);
            if (this.activeWorkspace?.name === storedName) {
                runInAction(() => (this.activeWorkspace = workspace));
            }
            return {state: "written", workspace, ...(countSourceChanges(skipped) > 0 && {skipped})};
        } catch (err) {
            console.error(err);
            if (err instanceof WorkspaceWriteError) {
                return {state: "failed", reason: err.message};
            }
            return {state: "failed"};
        }
    };

    @action closeWorkspaceRestoreReport = () => {
        this.workspaceRestoreReport = undefined;
    };

    /** Set the stage that a workspace restore is in. */
    @action setWorkspaceRestoreProgress = (progress: WorkspaceRestoreProgress | undefined) => {
        this.workspaceRestoreProgress = progress;
    };

    /**
     * Whether a restore has started to change the session, and has not finished. A restore that a
     * later load stops leaves this true, because the session still has what it opened.
     */
    private hasRestoreChangedSession = false;

    /**
     * Stop the workspace load that is running, and close everything that it has opened so far. The
     * session is then empty.
     *
     * While the load still reads the workspace, no restore has changed the session yet. Then Cancel
     * keeps the images that the user has open.
     */
    @action cancelLoadingWorkspace = () => {
        if (!this.isLoadingWorkspace) {
            return;
        }
        const name = this.loadingWorkspaceName;
        // Skip the step that the load is waiting for. Then the backend also stops what it computes
        // for the step, such as moment images.
        this.workspaceLoadingStep?.onSkip?.();
        // The load stops as soon as it sees that it no longer owns the session. Images and catalogs
        // that are still on their way are closed when they arrive.
        WorkspaceRestorer.claimGeneration();
        this.workspaceRecovery?.abandon();
        if (this.hasRestoreChangedSession) {
            WorkspaceRestorer.clearSession();
        }
        this.finishLoadingWorkspace();
        AppToaster.show({icon: "disable", message: name ? `Cancelled opening workspace "${name}"` : "Cancelled opening the workspace", timeout: 3000});
    };

    /** Set the step that a workspace load is waiting for. Pass undefined when the load no longer waits for anything. */
    @action setWorkspaceLoadingStep = (step: WorkspaceLoadingStep | undefined) => {
        this.workspaceLoadingStep = step;
    };

    /**
     * Returns why the session cannot be saved as a workspace now, or undefined when it can. The
     * Workspace dialog shows the reason before the user saves.
     */
    @computed get workspaceSaveBlocker(): string | undefined {
        if (this.isWorkspaceStorageReadOnly) {
            return "Cannot save workspace in read-only mode.";
        }

        if (this.layoutStore?.hasPopoutWidget) {
            return "Cannot save workspace while an image view is popped out. Please dock it first.";
        }

        // During an animation the channel, the Stokes or the image changes all the time, so the
        // workspace would keep one frame of the animation that the user did not choose.
        if (this.animatorStore?.isAnimationActive) {
            // The Stop button of the animator is disabled while the channel map mode is on.
            if (this.channelMapStore?.isChannelMapEnabled) {
                return "Cannot save workspace while an animation is playing. Please turn off the channel map mode and stop the animation first.";
            }
            return "Cannot save workspace while an animation is playing. Please stop it first.";
        }

        // A workspace still being restored is only partly in the session: saving it now would write
        // back less than was opened, without the user being told.
        if (this.isLoadingWorkspace) {
            return "Cannot save workspace while a workspace is still loading. Please wait for it to finish.";
        }

        // A moment, PV or fitting image that is still being made is not in the session yet. Check each
        // request from the GUI and each script job, because the shared loading flag is cleared by the
        // first of them that ends. Check them before the loading flag, which they also set, so that
        // the message names them.
        if (this.frames.some(frame => frame.isRequestingMoments || frame.isRequestingPV) || this.imageFittingStore.isFitting || this.imageGenerationJobs.hasRunningJobs()) {
            return "Cannot save workspace while a moment or PV image is still being made or an image fitting is still running. Please wait for it to finish.";
        }

        // An image or catalog on its way from the backend is not in the session yet, and so would be
        // left out of the workspace without the user being told. isFileLoading alone cannot say so:
        // every load and generator shares it, and the first to finish clears it for the others.
        if (this.isFileLoading || this.openingImageCount > 0 || this.catalogStore.isOpeningCatalog) {
            return "Cannot save workspace while a file is still loading. Please wait for it to finish.";
        }

        // An online catalog that is still being queried is not part of the session yet, so it would
        // be left out of the workspace without the user being told.
        if (CatalogOnlineQueryStore.Instance.isQuerying) {
            return "Cannot save workspace while an online catalog query is still running. Please wait for it to finish.";
        }

        // A catalog that is still streaming holds part of its rows, so what it would be saved with
        // is neither the state it was asked for nor the one it is in.
        const streamingCatalogs = this.catalogStore.streamingCatalogNames;
        if (streamingCatalogs.length) {
            return `Cannot save workspace while catalog data is still loading (${streamingCatalogs.join(", ")}). Please wait for it to finish.`;
        }
        return undefined;
    }

    @flow.bound
    public *saveWorkspace(name: string) {
        const blocker = this.workspaceSaveBlocker;
        if (blocker) {
            this.alertStore.showAlert(blocker);
            return false;
        }

        const {workspace, issues} = new WorkspaceSnapshotter().capture();
        issues.forEach(issue => this.logStore.addWarning(issue.message, ["workspace", issue.kind]));
        // Show one toast for all the issues. A toast for each issue would cover the screen.
        if (issues.length) {
            AppToaster.show(WarningToast(`${issues.length} item(s) could not be saved in workspace "${name}". See the log for details.`));
        }

        // The thumbnail shows the whole app, so that the workspace can be told apart by its layout too.
        // It is 1024 pixels wide, so that the text of the widgets can be read on high-density screens.
        const thumbnail = yield exportScreenshot(false, 1024);
        if (thumbnail) {
            workspace.thumbnail = thumbnail;
        } else {
            this.logStore.addWarning(`Could not take the thumbnail of workspace "${name}". The workspace is saved without one.`, ["workspace"]);
        }

        const savedWorkspace = yield this.apiService.setWorkspace(name, workspace);
        if (savedWorkspace) {
            this.activeWorkspace = savedWorkspace;
            this.hooks.trigger("workspaceSaved", {name});
            return true;
        }
        return false;
    }

    /**
     * Deletes the workspaces one at a time. Shows one toast for the workspaces that are deleted, and
     * one alert for the workspaces that could not be deleted.
     */
    async deleteWorkspaces(names: string[]) {
        if (this.isWorkspaceStorageReadOnly) {
            return;
        }
        const failed: string[] = [];
        // The reason that the storage gave for the first refused delete. The others usually fail for the same reason.
        let reason: string | undefined;
        for (const name of names) {
            try {
                if (!(await this.apiService.clearWorkspace(name))) {
                    failed.push(name);
                }
            } catch (err) {
                console.error(err);
                failed.push(name);
                if (err instanceof WorkspaceWriteError) {
                    reason ??= err.message;
                }
            }
        }
        const deletedCount = names.length - failed.length;
        if (deletedCount) {
            const text = names.length === 1 ? `Workspace ${names[0]} deleted successfully.` : `${deletedCount} workspace${deletedCount === 1 ? "" : "s"} deleted successfully.`;
            AppToaster.show(SuccessToast("console", text, SnippetStore.TOASTER_TIMEOUT));
        }
        if (failed.length) {
            AlertStore.Instance.showAlert(`Deleting workspace${failed.length === 1 ? "" : "s"} ${failed.join(", ")} failed!${reason ? ` ${reason}` : ""}`);
        }
    }

    @action closeWorkspace = () => {
        this.animatorStore.stopAnimation();
        this.tileService.clearRequestQueue();
        this.removeAllFrames();
    };

    /**
     * Sets the active image. Ignores when animating.
     * @param image - The image to set as the active image.
     */
    @action updateActiveImage = (image: ImageItem) => {
        if (!image) {
            return;
        }

        // Ignore changes when animating
        if (this.animatorStore.isServerAnimationActive) {
            return;
        }

        this.setActiveImage(image);
    };

    /**
     * Sets the active image with a loaded image or a PV preview. Ignores when animating.
     * @param frame - The loaded image or the PV preview.
     */
    @action updateActiveImageByFrame = (frame: FrameStore) => {
        if (!frame) {
            return;
        }

        // Ignore changes when animating
        if (this.animatorStore.isServerAnimationActive) {
            return;
        }

        if (frame.isPreview) {
            this.setActiveImage({type: ImageType.PV_PREVIEW, store: frame});
        } else {
            this.setActiveImageById(ImageType.FRAME, frame.id);
        }
    };

    /**
     * Sets the active image by its type and stable store id.
     *
     * For `ImageType.FRAME`, `id` is `frameInfo.fileId` (i.e. `FrameStore.id`).
     * For `ImageType.COLOR_BLENDING`, `id` is `ColorBlendingStore.id`.
     * For `ImageType.PV_PREVIEW`, `id` is `FrameStore.id`, which is always
     * `PREVIEW_PV_FILEID` (-2). Only one PV preview can exist at a time
     * (creating a new one replaces the old), so this id is unique in practice.
     *
     * Preferred over `setActiveImageByIndex` for programmatic activation,
     * because `imageList` indices are volatile (images can be added,
     * removed, or reordered), whereas `(type, id)` is stable.
     *
     * @param type - The image-view item type.
     * @param id - The stable store id for that type.
     */
    @action setActiveImageById = (type: ImageType, id: number) => {
        if (type === ImageType.PV_PREVIEW) {
            const previewFrame = [...this.previewFrames.values()].find(f => f.id === id);
            if (previewFrame) {
                this.setActiveImage({type: ImageType.PV_PREVIEW, store: previewFrame});
            } else {
                console.error(`Can't find image of type ${type} with id ${id}`);
            }
            return;
        }

        if (type !== ImageType.FRAME && type !== ImageType.COLOR_BLENDING) {
            console.error(`setActiveImageById: unsupported image type ${type}`);
            return;
        }
        const index = this.imageViewConfigStore.getImageListIndex(type, id);
        const image = this.imageViewConfigStore.getImage(index);

        if (image) {
            this.setActiveImage(image);
        } else {
            console.error(`Can't find image of type ${type} with id ${id}`);
        }
    };

    /**
     * Sets the active image based on the image list index.
     * @param index - The image list index.
     */
    @action setActiveImageByIndex = (index: number) => {
        if (index >= 0 && this.imageViewConfigStore.imageNum > index) {
            const image = this.imageViewConfigStore.getImage(index);
            if (image) {
                this.setActiveImage(image);
            }
        } else {
            console.error(`Invalid image index ${index}`);
        }
    };

    /**
     * Sets the active image.
     * @param activeImage - The image to set as the active image.
     */
    @action setActiveImage = (activeImage: ImageItem | null) => {
        const hasChanged = !this.isActiveImage(activeImage);
        this.activeImage = activeImage;
        if (hasChanged) {
            this.hooks.trigger("activeImageChanged", {frame: activeImage?.store ?? null, fileId: (activeImage?.store as {frameInfo?: {fileId: number}})?.frameInfo?.fileId});
        }
    };

    /** The index of the active image in the image list. */
    @computed get activeImageIndex(): number {
        if (!this.activeImage || this.activeImage.type === ImageType.PV_PREVIEW) {
            return -1;
        }
        return this.imageViewConfigStore.getImageListIndex(this.activeImage.type, this.activeImage.store?.id);
    }

    /** The active frame. If the active image is a loaded image or a PV preview, returns the corresponding frame.
     * If the active image is a color blended image, returns the base frame. */
    @computed get activeFrame(): FrameStore | null {
        if (this.activeImage) {
            const type = this.activeImage.type;

            if (type === ImageType.FRAME || type === ImageType.PV_PREVIEW) {
                return this.activeImage.store;
            } else if (type === ImageType.COLOR_BLENDING) {
                return this.activeImage.store.baseFrame;
            }
        }

        return null;
    }

    /**
     * Checks if the given image is the active image.
     * @param image - The image to check.
     * @returns Whether the given image is the active image.
     */
    isActiveImage = (image: ImageItem | null): boolean => {
        return image?.type === this.activeImage?.type && image?.store === this.activeImage?.store;
    };

    @action setHoveredFrame(frame: FrameStore) {
        if (!frame) {
            return;
        }
        this.hoveredFrame = frame;
    }

    @action setContourDataSource = (frame: FrameStore) => {
        this.contourDataSource = frame;
        if (this.shouldSyncFrameToContour) {
            this.updateActiveImageByFrame(frame);
        }
        this.applyHiddenFrameHistogram(frame);
    };

    /**
     * Applies the waiting channel histogram of an image that no view shows, for the channel and the
     * Stokes that the image is set to. A channel histogram waits until a tile of its channel arrives,
     * and no tile arrives for an image that no view shows. For example, a workspace restore can open
     * images that are never shown. The Contour dialog and the Histogram widget can still show such an
     * image, and without its channel histogram they would show no histogram.
     */
    private applyHiddenFrameHistogram = (frame: FrameStore) => {
        if (!this.imageViewConfigStore.visibleFrames.includes(frame)) {
            this.updateHistogram(frame.frameInfo.fileId, frame.requiredStokes, frame.requiredChannel);
        }
    };

    @computed get isFrameLockedToContour() {
        return this.shouldSyncFrameToContour && this.shouldSyncContourToFrame;
    }

    /**
     * Sets whether the Contour dialog follows the active image, and the image it shows when it does
     * not. Setting the image does not change the active image.
     */
    @action setContourDataSourceUnlocked = (frame: FrameStore) => {
        this.shouldSyncFrameToContour = false;
        this.shouldSyncContourToFrame = false;
        this.contourDataSource = frame;
        this.applyHiddenFrameHistogram(frame);
    };

    @action toggleFrameContourLock = () => {
        if (this.isFrameLockedToContour) {
            this.shouldSyncFrameToContour = false;
            this.shouldSyncContourToFrame = false;
        } else {
            this.shouldSyncContourToFrame = true;
            this.shouldSyncFrameToContour = true;
            this.contourDataSource = this.activeFrame;
        }
    };

    getFrame(fileId: number) {
        if (fileId === -1) {
            return this.activeFrame;
        }
        return this.frames.find(f => f.frameInfo.fileId === fileId);
    }

    getFrameName(fileId: number) {
        return this.getFrame(fileId)?.filename;
    }

    getFrameIndex(fileId: number): number {
        return this.frames?.findIndex(frame => frame?.frameInfo.fileId === fileId);
    }

    @computed get focusedRegion(): RegionStore | null {
        return this.activeFrame?.regionSet?.focusedRegion ?? null;
    }

    @action copySelectedRegion = (): boolean => {
        const focusedRegion = this.focusedRegion;
        const regionSet = this.activeFrame?.regionSet;
        if (!focusedRegion || !regionSet || focusedRegion.regionId === CURSOR_REGION_ID) {
            return false;
        }

        const regions = regionSet.selectedRegionsList;
        if (!regions.length) {
            return false;
        }

        const toClipboardItem = (region: RegionStore): RegionClipboardItem => ({
            regionType: region.regionType,
            controlPoints: region.controlPoints.map(point => ({x: point.x, y: point.y})),
            rotation: region.rotation,
            name: region.name,
            color: region.color,
            lineWidth: region.lineWidth,
            dashLength: region.dashLength,
            annotationStyles: _.cloneDeep((region as any).getAnnotationStyles?.())
        });
        const focusedRegionIndex = Math.max(
            0,
            regions.findIndex(region => region.regionId === focusedRegion.regionId)
        );

        this.regionClipboard = {
            sourceFileId: focusedRegion.fileId,
            regions: regions.map(toClipboardItem),
            focusedRegionIndex
        };
        AppToaster.show(SuccessToast("clipboard", `${regions.length === 1 ? "Region" : `${regions.length} regions`} copied to clipboard`));
        return true;
    };

    @action pasteRegion = (): boolean => {
        const clipboard = this.regionClipboard;
        const frame = this.activeFrame;
        if (!clipboard?.regions?.length || !frame) {
            return false;
        }

        const targetRegionFrame = frame.spatialReference ?? frame;
        const targetRegionSet = targetRegionFrame.regionSet;
        const shouldApplyInitialOffset = clipboard.sourceFileId === targetRegionFrame.frameInfo.fileId;
        const pasteOffset = getPasteRegionOffset(this.preferenceStore.regionPasteOffsetUnit, targetRegionFrame.zoomLevel);

        const pastedRegions = clipboard.regions
            .map(regionData => {
                const targetPoints = offsetPointsToAvoidCollision(
                    regionData.controlPoints.map(point => ({...point})),
                    regionData.regionType,
                    targetRegionSet.regions,
                    shouldApplyInitialOffset,
                    pasteOffset
                );
                const region = targetRegionSet.addExistingRegion(
                    targetPoints,
                    regionData.rotation,
                    regionData.regionType,
                    targetRegionSet.getTempRegionId(),
                    regionData.name,
                    regionData.color,
                    regionData.lineWidth,
                    regionData.dashLength ? [regionData.dashLength] : [],
                    false,
                    _.cloneDeep(regionData.annotationStyles)
                );
                region?.setLocked(false);
                return region;
            })
            .filter((region): region is RegionStore => !!region);

        if (!pastedRegions.length) {
            return false;
        }

        targetRegionSet.setSelectionByIds(
            pastedRegions.map(region => region.regionId),
            (pastedRegions[clipboard.focusedRegionIndex] ?? pastedRegions[0])?.regionId
        );
        return true;
    };

    @action deleteSelectedRegions = (): boolean => {
        const frame = this.activeFrame;
        if (!frame || !frame.regionSet) {
            return false;
        }

        const regionSet = frame.regionSet;
        if (regionSet.isLocked) {
            return false;
        }

        if (regionSet.selectedRegionIds?.size > 0) {
            const toDelete = frame.regionSet.regions.filter(r => regionSet.selectedRegionIds.has(r.regionId) && r.regionId !== CURSOR_REGION_ID && !r.isLocked);
            if (toDelete.length > 0) {
                toDelete.forEach(r => this.deleteRegion(r));
                return true;
            }
            return false;
        }

        if (regionSet.focusedRegion && regionSet.focusedRegion.regionId !== CURSOR_REGION_ID) {
            if (!regionSet.focusedRegion.isLocked) {
                this.deleteRegion(regionSet.focusedRegion);
                return true;
            }
            return false;
        }

        return false;
    };

    @action deleteRegion = (region: RegionStore) => {
        if (region) {
            const frame = this.getFrame(region.fileId);
            // adjust requirements for stores
            this.widgetsStore.removeRegionFromRegionWidgets(region.fileId, region.regionId);
            // delete region
            if (frame) {
                frame.secondarySpatialImages.forEach(image => {
                    this.widgetsStore.removeRegionFromRegionWidgets(image.frameInfo.fileId, region.regionId);
                });
                frame.regionSet.deleteRegion(region);
            }
        }
    };

    /**
     * Moves the cursor region of an image to the cursor.
     * Takes the image itself, not its file id: every PV preview has the file id `PREVIEW_PV_FILEID`.
     * @param frame - The image under the cursor.
     * @param pos - The cursor position, in the image's pixel coordinates.
     */
    private setCursor = (frame: FrameStore, pos: Point2D) => {
        // Backend calls are throttled, so the image may have closed since.
        // The leading call runs inside the cursor autorun, which should not follow the image lists.
        const isOpen = untracked(() => (frame.isPreview ? [...this.previewFrames.values()].includes(frame) : this.frames.includes(frame)));
        if (isOpen) {
            frame.updateCursorRegion(pos);
        }
    };

    /**
     * Sets the spatial reference frame.
     * @param frame - The frame to set as the spatial reference.
     * @param shouldShowColorBlendingAlert - Whether to show an alert when layers will be removed from color blended images.
     */
    @flow.bound *setSpatialReference(frame: FrameStore, shouldShowColorBlendingAlert = true) {
        const oldRef = this.spatialReference;

        if (shouldShowColorBlendingAlert && oldRef) {
            const confirmed = yield this.confirmColorBlendingRemoval(oldRef);
            if (!confirmed) {
                return;
            }
        }

        // check if the new reference is currently a secondary image of the existing reference
        const isNewRefSecondary = oldRef && oldRef.secondarySpatialImages.includes(frame);

        this.spatialReference = frame;

        // Maintain link between old and new references
        if (isNewRefSecondary) {
            oldRef.setSpatialReference(frame);
        }

        for (const f of this.frames) {
            // The reference image can't reference itself
            if (f === frame) {
                f.clearSpatialReference();
            } else if (f.spatialReference) {
                f.setSpatialReference(frame);
            }
        }

        if (oldRef?.secondarySpatialImages.length) {
            oldRef.secondarySpatialImages = [];
        }
    }

    /**
     * Stops matching every image to the spatial reference.
     *
     * @param shouldMoveRegions - whether each matched image takes a copy of the regions and the cursor
     *                            of the reference. Leave them where they are when the images are
     *                            closed next.
     */
    @action clearSpatialReference = (shouldMoveRegions: boolean = true) => {
        this.spatialReference = null;
        for (const f of this.frames) {
            f.clearSpatialReference(shouldMoveRegions);
        }
    };

    /**
     * Sets the spatial matching for a frame.
     * @param frame - The frame for which to set spatial matching.
     * @param isEnabled - Whether to enable or disable spatial matching.
     */
    @flow.bound *setSpatialMatchingEnabled(frame: FrameStore, isEnabled: boolean) {
        if (!frame || frame === this.spatialReference) {
            return;
        }

        if (isEnabled && this.spatialReference) {
            if (!frame.setSpatialReference(this.spatialReference)) {
                AppToaster.show(WarningToast(`Could not enable spatial matching of ${frame.filename} to reference image ${this.spatialReference.filename}. No valid transform was found.`));
            }
        } else {
            const confirmed = yield this.confirmColorBlendingRemoval(frame);
            if (!confirmed) {
                return;
            }

            frame.clearSpatialReference();
        }
    }

    /**
     * Shows an alert when layers will be removed from the color blended images due to unmatching or closing a frame.
     * @param frame - The frame which will be unmatched or closed.
     * @returns Whether unmatching or closing the frame is confirmed or canceled.
     */
    private confirmColorBlendingRemoval = async (frame: FrameStore): Promise<boolean> => {
        if (frame === this.spatialReference && this.imageViewConfigStore.colorBlendingImages.length) {
            if (this.frames?.length === 1) {
                return await this.alertStore.showInteractiveAlert("The color blending images will be closed.");
            } else {
                return await this.alertStore.showInteractiveAlert("The base layer in the color blending images will be replaced.");
            }
        }

        if (this.isFrameInColorBlendingImages(frame)) {
            return await this.alertStore.showInteractiveAlert("Layers in the color blending images will be removed.");
        }
        return true;
    };

    private isFrameInColorBlendingImages = (frame: FrameStore): boolean => {
        return this.imageViewConfigStore.colorBlendingImages.some(store => store.selectedFrames.includes(frame));
    };

    @action toggleSpatialMatching = (frame: FrameStore) => {
        if (!frame || frame === this.spatialReference) {
            return;
        }

        this.setSpatialMatchingEnabled(frame, !frame.spatialReference);
    };

    @flow.bound *matchAllSpatial() {
        if (!this.spatialReference) {
            return;
        }

        const shouldEnable = !this.frames.some(frame => frame !== this.spatialReference && frame.spatialReference);
        const framesToUpdate = this.frames.filter(frame => frame !== this.spatialReference && (shouldEnable || frame.spatialReference));

        if (!shouldEnable && framesToUpdate.some(frame => this.isFrameInColorBlendingImages(frame))) {
            const confirmed = yield this.alertStore.showInteractiveAlert("Layers in the color blending images will be removed.");
            if (!confirmed) {
                return;
            }

            for (const frame of framesToUpdate) {
                frame.clearSpatialReference();
            }
            return;
        }

        for (const frame of framesToUpdate) {
            yield this.setSpatialMatchingEnabled(frame, shouldEnable);
        }
    }

    @action setSpectralReference = (frame: FrameStore) => {
        const oldRef = this.spectralReference;

        // check if the new reference is currently a secondary image of the existing reference
        const isNewRefSecondary = oldRef && oldRef.secondarySpectralImages.includes(frame);

        this.spectralReference = frame;

        // Maintain link between old and new references
        if (isNewRefSecondary) {
            oldRef.setSpectralReference(frame);
        }

        for (const f of this.frames) {
            // The reference image can't reference itself
            if (f === frame) {
                f.clearSpectralReference();
            } else if (f.spectralReference) {
                f.setSpectralReference(frame);
            }
        }

        if (oldRef?.secondarySpectralImages.length) {
            oldRef.secondarySpectralImages = [];
        }
    };

    @action clearSpectralReference = () => {
        this.spectralReference = null;
        for (const f of this.frames) {
            f.clearSpectralReference();
        }
    };

    @action setSpectralMatchingEnabled = (frame: FrameStore, isEnabled: boolean) => {
        if (!frame || frame === this.spectralReference) {
            return;
        }

        if (isEnabled && this.spectralReference) {
            if (!frame.setSpectralReference(this.spectralReference)) {
                AppToaster.show(WarningToast(`Could not enable spectral matching (velocity system) of ${frame.filename} to reference image ${this.spectralReference.filename}. No valid transform was found`));
            }
        } else {
            frame.clearSpectralReference();
        }
    };

    @action toggleSpectralMatching = (frame: FrameStore) => {
        if (!frame || frame === this.spectralReference) {
            return;
        }

        this.setSpectralMatchingEnabled(frame, !frame.spectralReference);
    };

    @action matchAllSpectral = () => {
        if (!this.spectralReference) {
            return;
        }

        const eligibleFrames = this.frames.filter(frame => frame !== this.spectralReference && frame.frameInfo.fileInfoExtended.depth > 1);
        const shouldEnable = !eligibleFrames.some(frame => frame.spectralReference);
        for (const frame of eligibleFrames) {
            this.setSpectralMatchingEnabled(frame, shouldEnable);
        }
    };

    @action setSpectralMatchingType = (spectralMatchingType: SpectralType) => {
        this.spectralMatchingType = spectralMatchingType;
        for (const f of this.frames) {
            if (f.spectralReference) {
                this.setSpectralMatchingEnabled(f, true);
            }
        }
    };

    @action setRasterScalingReference = (frame: FrameStore) => {
        const oldRef = this.rasterScalingReference;

        // check if the new reference is currently a secondary image of the existing reference
        const isNewRefSecondary = oldRef && oldRef.secondaryRasterScalingImages.includes(frame);

        this.rasterScalingReference = frame;

        // Maintain link between old and new references
        if (isNewRefSecondary) {
            oldRef.setRasterScalingReference(frame);
        }

        for (const f of this.frames) {
            // The reference image can't reference itself
            if (f === frame) {
                f.clearRasterScalingReference();
            } else if (f.rasterScalingReference) {
                f.setRasterScalingReference(frame);
            }
        }

        if (oldRef?.secondaryRasterScalingImages.length) {
            oldRef.secondaryRasterScalingImages = [];
        }
    };

    @flow.bound *setAllReferences(frame: FrameStore) {
        if (this.spatialReference !== frame) {
            yield this.setSpatialReference(frame);
        }

        // User cancelled the color-blending alert; abort setting the remaining references.
        if (this.spatialReference !== frame) {
            return;
        }

        if (frame.frameInfo.fileInfoExtended.depth > 1) {
            this.setSpectralReference(frame);
        }

        this.setRasterScalingReference(frame);
    }

    @action clearRasterScalingReference = () => {
        this.rasterScalingReference = null;
        for (const f of this.frames) {
            f.clearRasterScalingReference();
        }
    };

    @action setRasterScalingMatchingEnabled = (frame: FrameStore, isEnabled: boolean) => {
        if (!frame || frame === this.rasterScalingReference) {
            return;
        }

        if (isEnabled && this.rasterScalingReference) {
            frame.setRasterScalingReference(this.rasterScalingReference);
        } else {
            frame.clearRasterScalingReference();
        }
    };

    @action toggleRasterScalingMatching = (frame: FrameStore) => {
        if (!frame || frame === this.rasterScalingReference) {
            return;
        }

        this.setRasterScalingMatchingEnabled(frame, !frame.rasterScalingReference);
    };

    @action matchAllRasterScaling = () => {
        if (!this.rasterScalingReference) {
            return;
        }

        const shouldEnable = !this.frames.some(frame => frame !== this.rasterScalingReference && frame.rasterScalingReference);
        const framesToUpdate = this.frames.filter(frame => frame !== this.rasterScalingReference);
        for (const frame of framesToUpdate) {
            this.setRasterScalingMatchingEnabled(frame, shouldEnable);
        }
    };

    @action setMatchingEnabled = (isSpatial: boolean, isSpectral: boolean) => {
        if (this.activeFrame) {
            this.setSpatialMatchingEnabled(this.activeFrame, isSpatial);
            this.setSpectralMatchingEnabled(this.activeFrame, isSpectral);
        }
    };

    @action toggleMomentToMatch = () => {
        this.shouldMatchMoment = !this.shouldMatchMoment;
    };

    exportImage = (imageRatio: number) => {
        if (this.activeFrame) {
            const index = this.imageViewConfigStore.visibleFrames.indexOf(this.activeFrame);
            if (index === -1) {
                return;
            }

            this.setIsExportingImage(true);
            this.setImageRatio(imageRatio);
            this.waitForImageData()
                .then(() => {
                    const backgroundColor = this.preferenceStore.hasTransparentImageBackground ? "rgba(255, 255, 255, 0)" : this.isDarkTheme ? "rgba(0, 0, 0, 1)" : Colors.WHITE;
                    if (this.activeFrame) {
                        const composedCanvas = getImageViewCanvas(this.activeFrame.overlayStore.padding, this.overlaySettings.colorbar.position, backgroundColor);
                        if (composedCanvas) {
                            composedCanvas.toBlob(blob => {
                                if (blob) {
                                    const joinedNames = this.imageViewConfigStore.visibleFrames.map(f => f.filename).join("-");
                                    downloadBlob(blob, `${getExportFileName(joinedNames, "image")}.png`);
                                    this.hooks.trigger("imageExported", {fileId: this.activeFrame?.frameInfo?.fileId});
                                }
                            }, "image/png");
                        }
                    }
                })
                .catch(err => console.error(err))
                .finally(() => {
                    this.setIsExportingImage(false);
                    this.resetImageRatio();
                });
        }
    };

    updateLayerPixelRatio = layerRef => {
        const canvas = layerRef?.current?.getCanvas();
        if (canvas && canvas.pixelRatio !== this.pixelRatio) {
            canvas.setPixelRatio(this.pixelRatio);
        }
    };

    resetImageRatio = () => {
        if (this.imageRatio !== 1 && this.isExportingImage === false) {
            this.setImageRatio(1);
        }
    };

    decreaseImageRatio = () => {
        if (this.imageRatio !== 1 && this.isExportingImage === true) {
            AppToaster.show(WarningToast(`Exceeded the maximum canvas size; exporting image with ${this.imageRatio - 1}00% resolution instead.`));
            this.setImageRatio(this.imageRatio - 1);
        }
    };

    getImageDataUrl = (backgroundColor: string) => {
        if (this.activeFrame) {
            const composedCanvas = getImageViewCanvas(this.activeFrame.overlayStore.padding, this.overlaySettings.colorbar.position, backgroundColor);
            if (composedCanvas) {
                return composedCanvas.toDataURL();
            }
        }
        return null;
    };

    delay(time: number) {
        return new Promise(resolve => {
            setTimeout(resolve, time);
        });
    }

    // Waits for image data to be ready. This consists of four steps:
    // 1. Wait 500 ms to allow other commands that may request new data to execute
    // 2. Use a MobX "when" to wait until no tiles or contours are required
    // 3. Use a MobX "when" to wait for the vector overlays that are shown, including those of matched images
    // 4. Use a MobX "when" to wait for re-rendering of raster, contour and vector overlay canvas
    waitForImageData = async () => {
        await this.delay(500);
        await when(() => !this.isLoadingImageData);
        const shownOverlays = () => [...this.vectorOverlayFrames.values()].flat().map(frame => frame.vectorOverlayStore);
        try {
            await when(() => !shownOverlays().some(overlay => overlay.isLoading), {timeout: VECTOR_OVERLAY_TIMEOUT});
        } catch {
            AppToaster.show(WarningToast("The vector overlay did not load in time. The image is exported without waiting for it."));
            shownOverlays().forEach(overlay => overlay.stopLoading());
        }
        this.setIsCanvasUpdated(false);
        this.setCanvasUpdated();
        await when(() => this.isCanvasUpdated);
    };

    setCanvasUpdated = () => {
        clearTimeout(this.canvasUpdatedTimer);
        this.canvasUpdatedTimer = undefined;
        this.canvasUpdatedTimer = setTimeout(() => {
            this.setIsCanvasUpdated(true);
            this.triggerImageRendered();
        }, EXPORT_IMAGE_DELAY);
    };

    @computed private get isLoadingImageData(): boolean {
        return this.tileService.remainingTiles > 0 || this.imageViewConfigStore.visibleFrames.some(frame => frame.contourProgress >= 0 && frame.contourProgress < 1);
    }

    /** Report each newly shown plane once. An export draws the image again, so a hook that exports would otherwise never stop. */
    private triggerImageRendered = () => {
        const frames = this.imageViewConfigStore.visibleFrames;
        const isWaiting = (frame: FrameStore) => frame.channel !== frame.requiredChannel || frame.stokes !== frame.requiredStokes || (frame.contourProgress >= 0 && !frame.hasContoursOfPlane);
        if (this.isLoadingImageData || frames.some(isWaiting)) {
            return;
        }
        const planes = frames.map(frame => `${frame.frameInfo.fileId}/${frame.channel}/${frame.stokes}`).join();
        if (planes !== this.renderedPlanes) {
            this.renderedPlanes = planes;
            if (planes) {
                this.hooks.trigger("imageRendered", {images: frames.map(({frameInfo, channel, stokes}) => ({fileId: frameInfo.fileId, channel, stokes}))});
            }
        }
    };

    fetchParameter = (val: any) => {
        if (val instanceof Map) {
            return markAsScriptingMap(scriptingMapToObject(val));
        }
        return val;
    };

    getFileList = async (directory: string) => {
        return await this.backendService.getFileList(directory, ToFileListFilterMode(this.preferenceStore.fileFilterMode));
    };

    // region requirements calculations

    /** Requests for statistics and spectral profiles that do not need a widget. */
    readonly regionDataRequests = new RegionDataRequests({
        isOpen: frame => this.frames.includes(frame),
        updateChannel: this.updateChannelOfHiddenFrame,
        updateStatsRequirements: (fileId, repeatedRegionId) => {
            if (repeatedRegionId !== undefined) {
                this.statsRequirements?.get(fileId)?.delete(repeatedRegionId);
            }
            this.recalculateStatsRequirements();
        },
        updateSpectralRequirements: () => this.recalculateSpectralRequirements(),
        spectralRequirementsOf: (fileId, regionId) => this.spectralRequirements?.get(fileId)?.get(regionId),
        spectralProfilesOf: (fileId, regionId) => this.spectralProfiles.get(fileId)?.get(regionId),
        cursorPixelOf: fileId => this.spatialProfiles.get(`${fileId}-${CURSOR_REGION_ID}`)
    });

    private initRequirements = () => {
        this.spectralRequirements = new Map<number, Map<number, CARTA.SetSpectralRequirements>>();
        this.spatialRequirements = new Map<number, Map<number, CARTA.SetSpatialRequirements>>();
        this.statsRequirements = new Map<number, Map<number, CARTA.SetStatsRequirements>>();
        this.histogramRequirements = new Map<number, Map<number, CARTA.SetHistogramRequirements>>();
    };

    recalculateRequirements = () => {
        this.recalculateSpatialRequirements();
        this.recalculateSpectralRequirements();
        this.recalculateStatsRequirements();
        this.recalculateHistogramRequirements();
    };

    /** Returns the statistics that the widgets ask for of a region, as last sent to the backend. */
    statsRequirementsOf(fileId: number, regionId: number): CARTA.SetStatsRequirements | undefined {
        return this.statsRequirements?.get(fileId)?.get(regionId);
    }

    private recalculateStatsRequirements() {
        if (!this.activeFrame) {
            return;
        }

        const updatedRequirements = StatsWidgetStore.calculateRequirementsMap(this.widgetsStore.statsWidgets);
        this.regionDataRequests.addStatsRequirements(updatedRequirements);
        const diffList = StatsWidgetStore.diffStatsRequirements(this.statsRequirements, updatedRequirements);
        this.statsRequirements = updatedRequirements;

        if (diffList.length) {
            for (const requirements of diffList) {
                this.backendService.setStatsRequirements(requirements);
            }
        }
    }

    private recalculateHistogramRequirements() {
        if (!this.activeFrame) {
            return;
        }

        const updatedRequirements = HistogramWidgetStore.calculateRequirementsMap(this.widgetsStore.histogramWidgets);
        const diffList = HistogramWidgetStore.diffHistoRequirements(this.histogramRequirements, updatedRequirements);
        this.histogramRequirements = updatedRequirements;

        if (diffList.length) {
            for (const requirements of diffList) {
                this.backendService.setHistogramRequirements(requirements);
                this.removeUnrequiredHistograms(requirements);
            }
        }
    }

    /**
     * Removes the histograms that no widget asks for any more. The backend does not update them, so a
     * widget that asks for one later would show the channel or the region that it was made for. The
     * backend always updates the automatic histogram of an image.
     */
    @action private removeUnrequiredHistograms({fileId, regionId, histograms}: CARTA.SetHistogramRequirements) {
        const regionMap = this.regionHistograms.get(fileId)?.get(regionId);
        if (!regionMap) {
            return;
        }
        const frame = this.getFrame(fileId);
        if (!frame) {
            const requiredKeys = new Set(histograms.map(getHistogramConfigKey));
            if (regionId === RegionIdType.IMAGE) {
                requiredKeys.add(AUTO_HISTOGRAM_CONFIG_KEY);
            }
            regionMap.forEach(configHistogramMap => {
                for (const key of [...configHistogramMap.keys()]) {
                    if (!requiredKeys.has(key)) {
                        configHistogramMap.delete(key);
                    }
                }
            });
            return;
        }
        const requiredKeysByStokes = new Map<number, Set<string>>();
        const addRequired = (stokes: number, key: string) => {
            let keys = requiredKeysByStokes.get(stokes);
            if (!keys) {
                keys = new Set<string>();
                requiredKeysByStokes.set(stokes, keys);
            }
            keys.add(key);
        };
        for (const histogram of histograms) {
            const coordinate = histogram.coordinate ?? "z";
            const stokesIndex = frame.polarizationInfo.findIndex(polarization => polarization.replace("Stokes ", "") === coordinate.slice(0, coordinate.length - 1));
            const mappedStokes = stokesIndex >= frame.frameInfo.fileInfoExtended.stokes ? frame.polarizations[stokesIndex] : stokesIndex;
            const stokes = mappedStokes === -1 ? frame.requiredStokes : mappedStokes;
            addRequired(stokes, getHistogramConfigKey(histogram));
        }
        if (regionId === RegionIdType.IMAGE) {
            addRequired(frame.requiredStokes, AUTO_HISTOGRAM_CONFIG_KEY);
        }
        regionMap.forEach((configHistogramMap, stokes) => {
            const requiredKeys = requiredKeysByStokes.get(stokes);
            for (const key of [...configHistogramMap.keys()]) {
                if (!requiredKeys?.has(key)) {
                    configHistogramMap.delete(key);
                }
            }
        });
    }

    private recalculateSpectralRequirements() {
        if (!this.activeFrame) {
            return;
        }

        const updatedRequirements = SpectralProfileWidgetStore.calculateRequirementsMap(this.widgetsStore.spectralProfileWidgets);
        if (this.widgetsStore.stokesAnalysisWidgets.size > 0) {
            StokesAnalysisWidgetStore.addToRequirementsMap(updatedRequirements, this.widgetsStore.stokesAnalysisWidgets);
        }
        this.regionDataRequests.addSpectralRequirements(updatedRequirements);
        const diffList = SpectralProfileWidgetStore.diffSpectralRequirements(this.spectralRequirements, updatedRequirements);
        this.spectralRequirements = updatedRequirements;

        if (diffList.length) {
            diffList.forEach(requirements => this.backendService.setSpectralRequirements(requirements));
        }
    }

    private recalculateSpatialRequirements() {
        if (!this.activeFrame) {
            return;
        }

        const updatedRequirements = SpatialProfileWidgetStore.calculateRequirementsMap(this.widgetsStore.spatialProfileWidgets);
        const diffList = SpatialProfileWidgetStore.diffSpatialRequirements(this.spatialRequirements, updatedRequirements);
        this.spatialRequirements = updatedRequirements;

        if (diffList.length) {
            diffList.forEach(requirements => this.backendService.setSpatialRequirements(requirements));
        }
    }

    // endregion

    private activateStatsPanel = (isStatsPanelEnabled: boolean) => {
        if (isStatsPanelEnabled) {
            import("stats-js")
                .then(({default: statsClass}) => {
                    const stats = new statsClass();
                    stats.showPanel(this.preferenceStore.statsPanelMode); // 0: fps, 1: ms, 2: mb, 3+: custom
                    document.body.appendChild(stats.dom);

                    function animate() {
                        stats.begin();
                        // monitored code goes here
                        stats.end();
                        requestAnimationFrame(animate);
                    }

                    requestAnimationFrame(animate);
                    stats.dom.style.right = "0";
                    stats.dom.style.left = "initial";
                })
                .catch(err => {
                    console.error(err);
                });
        }
    };

    // Reset spectral profile's progress to 0 instead of cleaning the entire out-dated profile to avoid flashy effect in spectral profiler.
    // Flashy effect: render empty profile and then render the coming profile, repeatedly.
    public resetCursorRegionSpectralProfileProgress = (fileId: FileId) => {
        this.spectralProfiles.get(fileId)?.get(CURSOR_REGION_ID)?.resetProfilesProgress();
    };

    public resetRegionSpectralProfileProgress = (regionId: RegionId) => {
        this.spectralProfiles?.forEach(regionProfileStoreMap => {
            regionProfileStoreMap.get(regionId)?.resetProfilesProgress();
        });
    };

    /** Snippet-facing custom UI facade, exposed as `app.ui` / `carta.ui`. */
    get ui() {
        const store = this.customUIStore;
        return {
            registerWidget: store.registerWidget,
            registerDialog: store.registerDialog,
            open: store.open,
            close: store.close,
            update: store.update,
            getData: store.getData,
            unregister: store.unregister,
            clear: store.clear,
            plot: (id: string, plot: ChartConfiguration) => {
                store.registerWidget(id, {
                    title: "Plot",
                    isPlot: true,
                    formData: {plot}
                });
            }
        };
    }
}
