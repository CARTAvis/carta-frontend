import {Colors, type OptionProps} from "@blueprintjs/core";
import * as AST from "ast_wrapper";
import axios from "axios";
import * as CARTACompute from "carta_computation";
import {CARTA} from "carta-protobuf";
import * as _ from "lodash";
import {action, autorun, comparer, computed, flow, flowResult, makeObservable, observable, ObservableMap, reaction, runInAction, untracked, when} from "mobx";
import * as Path from "path-browserify";
import tinycolor from "tinycolor2";

import {getImageViewCanvas} from "components";
import {AppToaster, ErrorToast, SuccessToast, WarningToast} from "components/Shared";
import {
    AnimationMode,
    BrowserMode,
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
    VectorGraphicFormat,
    WCSMatchingType,
    WorkspaceItemKind
} from "enums";
import * as Enums from "enums";
import {
    CARTA_INFO,
    type CatalogInfo,
    describeNewerWorkspace,
    type FileId,
    FloatingObjzIndexManager,
    type ImageItem,
    type ImageViewItem,
    InvalidWorkspaceError,
    MOMENT_TEXT,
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
    WORKSPACE_VERSION,
    WorkspaceConfig,
    type WorkspaceFile,
    type WorkspaceImagePlane,
    type WorkspaceIssue,
    WorkspaceWriteError
} from "models";
import {ApiService, BackendService, IsCancelledRequest, type ProgressOfRequest, ScriptingService, type StreamedMessage, TelemetryService, TileService} from "services";
import {type CompleteFrame, planeOf} from "services/PlaneFrames";
import {
    AlertStore,
    AnimatorStore,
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
    ScriptingStore,
    SnippetStore,
    type SpatialProfileStore,
    type SpectralProfileStore,
    TimeSeriesStore,
    WidgetsStore
} from "stores";
import {AxesDialogStore} from "stores/AxesDialogStore/AxesDialogStore";
import {DesktopUpdateStore} from "stores/DesktopUpdate/DesktopUpdateStore";
import {
    axisPositionMessagesOf,
    type AxisPositions,
    checkPositions,
    type CompassAnnotationStore,
    CURSOR_REGION_ID,
    type ExistingRegionSettings,
    type FrameInfo,
    FrameStore,
    type ImageGenerationRequest,
    type ImageMask,
    type PixelState,
    type PointAnnotationStore,
    type RegionStore,
    type RulerAnnotationStore,
    type TextAnnotationStore
} from "stores/Frame";
import {restartRegionNumbers} from "stores/Frame/Region/RegionIds";
import {
    fittingCalculationOf,
    type FittingImageRequest,
    ImageRequestCancelledError,
    type ImageRequestOptions,
    momentCalculationOf,
    type MomentImageRequest,
    momentProblemOf,
    type OwnedRegionShape,
    pvCalculationOf,
    type PvImageRequest,
    pvProblemOf,
    requestPlaneOf,
    requestShapeOf
} from "stores/ImageGeneration/ImageGenerationRequests";
import {maskRangeMessageOf, regionShapeMessageOf, shownRegionShapeMessageOf} from "stores/ImageGeneration/ImageSelections";
import {ImageMaskEditorStore} from "stores/ImageMaskEditor/ImageMaskEditorStore";
import {LastSessionStore} from "stores/LastSession/LastSessionStore";
import {PlaneRequests} from "stores/PlaneRequests/PlaneRequests";
import {ClipRegionFollower} from "stores/RegionAnalysis/ClipRegionFollower";
import {ClipRuleApplier} from "stores/RegionAnalysis/ClipRuleApplier";
import {histogramKey, RegionAnalysisStore, type ShownHistogram, type ShownStatistics, stokesOfCoordinate} from "stores/RegionAnalysis/RegionAnalysisStore";
import {SessionRestoreStore} from "stores/SessionRestore/SessionRestoreStore";
import {WhatsNewStore} from "stores/WhatsNew/WhatsNewStore";
import {type PvGeneratorWidgetStore} from "stores/Widgets";
import {CHECK_WINDOW_SIZE_PARAM} from "stores/Workspace/WorkspaceFieldOfView";
import {WorkspaceIdRegistry} from "stores/Workspace/WorkspaceIdRegistry";
import {type WorkspaceRecoveryStore} from "stores/Workspace/WorkspaceRecoveryStore";
import {type WorkspaceLeftOutItems, type WorkspaceRepointedSources, WorkspaceRestorer, type WorkspaceSourceChanges} from "stores/Workspace/WorkspaceRestorer";
import {WorkspaceSnapshotter} from "stores/Workspace/WorkspaceSnapshotter";
import {
    CUSTOM_COLORMAP,
    type CustomColormap,
    Distinct,
    downloadBlob,
    exportScreenshot,
    findNewReleases,
    getColorForTheme,
    GetExportBackgroundColor,
    getExportFileName,
    getPasteRegionOffset,
    hasDrive,
    markAsScriptingMap,
    type NewReleases,
    offsetPointsToAvoidCollision,
    ProtobufProcessing,
    type RegionClipboardData,
    type RegionClipboardItem,
    type SavedCustomColormap,
    scriptingMapToObject,
    withServerSlashes
} from "utilities";
import * as Utils from "utilities";
import {downloadSvg} from "utilities/export/svgExport";
import {histogramOf} from "utilities/histogram/histogram";
import {RefusedRequestError} from "utilities/scripting/errors";

import GitCommit from "../../static/gitInfo";

interface FrameOption extends OptionProps {
    hasZAxis: boolean;
}

type ExportFormat = "png" | VectorGraphicFormat;

type LinesName = "contours" | "vector overlay";

interface ViewUpdate {
    frame: FrameStore;
    tiles: TileCoordinate[];
    focusPoint: Point2D;
}

const IMPORT_REGION_BATCH_SIZE = 1000;
const EXPORT_IMAGE_DELAY = 500;
// The shortest wait for the canvas to be drawn. The canvas counts as drawn after 500 ms without a redraw.
const CANVAS_MIN_WAIT_MS = 1000;
const IMAGE_VIEW_TOO_LARGE = "The image view is too large for this browser. Make it smaller, or show fewer images.";

/** What `waitForImageData` can still wait for, as the user reads it */
const PENDING_DRAWING_NAMES: Record<string, string> = {
    tiles: "image tiles",
    channel: "the selected channel or polarization",
    axisPositions: "the selected time or place on another axis",
    contours: "contours",
    vectorOverlay: "vector overlays",
    catalogs: "catalog sources",
    pvPreview: "the PV preview",
    canvas: "the last changes of the view"
};
/** How long an export waits for image data that stops arriving, such as when the backend fails or stops partway. */
const EXPORT_DATA_STALL_TIMEOUT = 30000;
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
    /** Management of the virtual time-series axis. */
    readonly timeSeriesStore: TimeSeriesStore;
    /** Management of HiPS data queries. */
    readonly hipsQueryStore = HipsQueryStore.Instance;
    /** Configuration of the images in the image view widget. */
    readonly imageViewConfigStore = ImageViewConfigStore.Instance;
    /** The interface that scripts use. */
    readonly scripting: ScriptingStore = new ScriptingStore(this);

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
    /** By image, region and polarization */
    @observable regionStats: Map<number, ObservableMap<number, ObservableMap<number, ShownStatistics>>> = new Map();
    /** By image, region, and polarization with the settings, see `histogramKey` */
    @observable regionHistograms: Map<number, ObservableMap<number, ObservableMap<string, ShownHistogram>>> = new Map();
    readonly regionAnalyses = new RegionAnalysisStore(this);
    readonly sessionRestore = new SessionRestoreStore(this);
    readonly planeRequests = new PlaneRequests(this);
    readonly maskEditor = new ImageMaskEditorStore(this);
    readonly axesDialog = new AxesDialogStore(this);
    /** Why lines of an image are missing, as the user was told */
    private readonly missingLines = new WeakMap<FrameStore, Set<string>>();

    /** Whether the images are being restored after a reconnect. */
    get isResumingSession(): boolean {
        return this.sessionRestore.isRunning;
    }

    /** Whether the backend has an image. It has none while the connection is lost. */
    isImageAvailable(frame: FrameStore): boolean {
        return this.sessionRestore.isAvailable(frame);
    }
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
    /** Whether the browser cannot draw an image view of the present size, so that it stays blank */
    @observable isImageViewTooLarge: boolean = false;
    @observable private isCanvasUpdated: boolean = false;
    /** The device pixel ratio of the screen. Unlike `pixelRatio`, it does not include the `imageRatio` of an image export. */
    @observable devicePixelRatio: number = devicePixelRatio;

    // dynamic zIndex
    public zIndexManager = new FloatingObjzIndexManager();

    private appContainer: HTMLElement | null = null;
    private fileCounter = 0;
    /** How often all images were closed, also those that were being opened */
    private closeAllCount = 0;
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
    readonly lastSessionStore = new LastSessionStore(this);
    readonly whatsNewStore = new WhatsNewStore(PreferenceStore.Instance);
    readonly desktopUpdateStore = new DesktopUpdateStore();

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
    @observable.ref newReleases: NewReleases | undefined = undefined;
    @action setShowNewRelease = (shouldShow: boolean) => {
        this.shouldShowNewRelease = shouldShow;
    };
    @action private updateNewReleases = (releases: NewReleases) => {
        this.newReleases = releases;
        this.shouldShowNewRelease = true;
    };

    private connectToServer = async (ready: Promise<unknown>) => {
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
            const ack = await this.backendService.connect(wsURL, ready);
            console.log(`Connected with session ID ${ack.sessionId}`);
            this.logStore.addInfo(`Connected to server ${wsURL} (${this.backendService.serverName} ${this.backendService.serverVersion}) with session ID ${ack.sessionId}`, ["network"]);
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
        const isFileNamed = url.searchParams.has("files") || url.searchParams.has("file");
        const isSessionRestored: boolean = yield this.lastSessionStore.start(isFileNamed || hasWorkspaceParam || !!folderSearchParam);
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
                yield this.loadFiles(fileList.map(filename => ({directory: folderSearchParam ?? "", filename})));
            } else if (this.preferenceStore.shouldAutoLaunch && !hasWorkspaceParam && !isSessionRestored) {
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
        if (!this.activeWorkspace && !this.isLoadingWorkspace && !isSessionRestored) {
            this.setCursorFrozen(this.preferenceStore.isCursorFrozen);
            this.setSpectralMatchingType(this.preferenceStore.spectralMatchingType);
        }
    }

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
    @observable openingImageCount = 0;
    @observable isFileSaving: boolean = false;
    @observable isLoadingWorkspace: boolean = false;
    /** The step that a workspace load is waiting for, with its progress and its Skip. It is undefined when the load waits for nothing. */
    @observable.ref workspaceLoadingStep: WorkspaceLoadingStep | undefined = undefined;
    /** The name of the workspace that is loading, as the user knows it. */
    @observable loadingWorkspaceName: string = "";
    @observable.ref workspaceRestoreProgress: WorkspaceRestoreProgress | undefined = undefined;
    /** The report of the last restore, while the report dialog is open. */
    @observable.ref workspaceRestoreReport: WorkspaceRestoreReport | undefined = undefined;
    /**
     * How the last workspace load ended: its report, or why it failed. It is undefined while a load runs, and after a load that a
     * later load, Cancel or a lost connection stopped.
     */
    lastWorkspaceLoad: {report?: WorkspaceRestoreReport; error?: string} | undefined = undefined;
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
        return this.frames.map(frame => frame.chosen.channel);
    }

    @computed get frameStokes(): number[] {
        return this.frames.map(frame => frame.chosenStokes);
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

        // An image that no view shows also needs its histogram, such as for the Contour dialog.
        if (!this.imageViewConfigStore.visibleFrames.includes(newFrame)) {
            this.tileService.requestTiles(newFrame, {tiles: [], focusPoint: {x: 0, y: 0}, quality: this.preferenceStore.imageCompressionQuality});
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
            if (this.preferenceStore.autoWCSMatching & WCSMatchingType.RASTER && this.rasterScalingReference && this.rasterScalingReference !== newFrame) {
                if (this.canMatchRasterScaling(newFrame)) {
                    this.setRasterScalingMatchingEnabled(newFrame, true);
                } else {
                    this.logStore.addWarning(this.unmatchedScalingText(newFrame, this.rasterScalingReference), ["render"]);
                }
            }
        }

        // A workspace restore does not change the preferences, so it does not save the folder of its images as the last used folder.
        // A generated image has no folder.
        if (shouldUpdateStartingDirectory && !isGenerated && !this.isLoadingWorkspace) {
            this.fileBrowserStore.saveStartingDirectory(newFrame.frameInfo.directory);
        }

        return true;
    };

    @action addPreviewFrame = (preview: CARTA.PvPreviewImage.$Properties, pixels: Float32Array, sourceFileId: number | undefined, pvGeneratorWidgetStore: PvGeneratorWidgetStore) => {
        const frameInfo: FrameInfo = {
            fileId: PREVIEW_PV_FILEID,
            directory: "",
            lelExpr: false,
            hdu: "",
            fileInfo: new CARTA.FileInfo(),
            fileInfoExtended: new CARTA.FileInfoExtended(preview.imageInfo ?? {}),
            fileFeatureFlags: 0,
            renderMode: CARTA.RenderMode.RASTER,
            beamTable: [],
            generated: true,
            preview: true,
            previewSourceFileId: sourceFileId
        };

        const newFrame = new FrameStore(frameInfo, pvGeneratorWidgetStore);
        this.previewFrames.set(preview.previewId ?? 0, newFrame);
        newFrame.updatePreviewData(preview, pixels);
        // A workspace restore makes the preview again after it puts the saved image in front.
        // The preview must not take its place there.
        if (!this.isLoadingWorkspace) {
            this.updateActiveImageByFrame(newFrame);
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
    private alertLoadError(message: string, isRestoring: boolean) {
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
     * @param axes - What the axes of the file are used for, and the places on the others. Left out for the usual use.
     * @param turn - The file before this one in a list. This one is asked for at once, but it is added, or its error shown, after that one.
     * @returns The added frame.
     *
     * @throws If there is an error loading the file.
     */
    @flow.bound
    *loadFile(path: string, filename: string, hdu: string, isImageArithmetic: boolean, shouldSetAsActive: boolean = true, shouldUpdateStartingDirectory: boolean = true, axes?: CARTA.ImageAxesSelection.$Properties, turn?: Promise<unknown>) {
        const isRestoring = this.isLoadingWorkspace;
        this.startFileLoading();
        this.openingImageCount++;

        if (isImageArithmetic) {
            hdu = "";
        } else {
            const fullPath = hasDrive(filename || "") ? withServerSlashes(filename) : Path.join(withServerSlashes(path || ""), filename || "");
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
            const {connectionNumber, connectionStatus} = this.backendService;
            const {closeAllCount} = this;
            const request = this.backendService.loadFile(path, filename, hdu, fileId, isImageArithmetic, hasAipsBeamSupport, axes);
            if (turn) {
                request.catch(() => {});
                yield turn;
                // The file before this one has ended the loading for all.
                this.startFileLoading();
            }
            const ack = yield request;
            // The backend can have closed the file while it waited for its turn.
            if (this.backendService.connectionNumber !== connectionNumber || this.backendService.connectionStatus !== connectionStatus) {
                throw new Error("The connection to the server was lost");
            }
            if (this.closeAllCount !== closeAllCount) {
                throw new Error("The file was closed.");
            }
            if (!this.addFrame(ack, path, isImageArithmetic, hdu, false, shouldSetAsActive, shouldUpdateStartingDirectory)) {
                AppToaster.show({icon: "warning-sign", message: "Load file failed.", intent: "danger", timeout: 3000});
            }
            const frame = this.getFrame(ack.fileId);
            if (frame) {
                frame.hasAipsBeamSupport = hasAipsBeamSupport;
                frame.hasChosenAxes = !!axes;
                if (!isImageArithmetic) {
                    frame.frameInfo.openedFilename = filename;
                }
            }
            this.endFileLoading();
            this.fileBrowserStore.hideFileBrowser();
            if (frame && !axes && !isRestoring) {
                this.axesDialog.offerSky(frame);
            }
            WidgetsStore.resetWidgetPlotXYBounds(this.widgetsStore.spatialProfileWidgets);
            WidgetsStore.resetWidgetPlotXYBounds(this.widgetsStore.spectralProfileWidgets);
            WidgetsStore.resetWidgetPlotXYBounds(this.widgetsStore.stokesAnalysisWidgets);
            // Ensure loading finishes before next file is added
            yield this.delay(10);
            return this.getFrame(ack.fileId);
        } catch (err) {
            this.alertLoadError(`Error loading file: ${err}`, isRestoring);
            this.endFileLoading();
            throw err;
        } finally {
            this.openingImageCount--;
        }
    }

    /**
     * Loads several files at once, and adds them in the order of the list. The user gets an alert about a file that cannot be opened,
     * and the others still open.
     * @returns The added frames.
     */
    loadFiles = async (files: {directory: string; filename: string; hdu?: string}[]): Promise<FrameStore[]> => {
        this.setLoadingMultipleFiles(true);
        const loads: Promise<FrameStore | null | undefined>[] = [];
        for (const {directory, filename, hdu} of files) {
            const load = flowResult(this.loadFile(directory, filename, hdu ?? "", false, true, true, undefined, loads.at(-1)));
            loads.push(
                load.catch(err => {
                    console.error(err);
                    return undefined;
                })
            );
        }
        const frames = await Promise.all(loads);
        this.setLoadingMultipleFiles(false);
        return frames.filter(frame => !!frame);
    };

    /**
     * Loads a file by HiPS data queries and adds it as a frame.
     * @param remoteRequest - Parameters for the query.
     * @param isStillWanted - For a script, which shows its errors itself: whether to open the image when it comes. The query then
     *        shows no alert, and leaves the dialog open.
     * @returns The added frame, or undefined when it was closed or is not wanted any more.
     * @throws If there is an error loading the file.
     */
    @flow.bound *loadRemoteFile(remoteRequest: CARTA.RemoteFileRequest.$Properties, isStillWanted?: () => boolean) {
        const isRestoring = this.isLoadingWorkspace;
        this.openingImageCount++;
        try {
            remoteRequest.fileId = this.fileCounter;
            this.fileCounter++;
            const ack: CARTA.RemoteFileResponse.$Properties = yield this.backendService.requestRemoteFile(remoteRequest);
            if (!ack.openFileAck) {
                throw new Error("the query returned no image");
            }
            if (isStillWanted?.() === false) {
                this.backendService.closeFile(ack.openFileAck.fileId ?? -1);
                return undefined;
            }
            if (!this.addFrame(ack.openFileAck, "", false, "", true, true, false)) {
                if (isStillWanted) {
                    throw new Error("the image could not be opened");
                }
                AppToaster.show({icon: "warning-sign", message: "HiPS data query failed: Load file failed.", intent: "danger", timeout: 3000});
            }
            // The file ID 0 is a valid ID: it is the first image of the session.
            const fileId = ack.openFileAck.fileId;
            const hipsImage = fileId !== undefined && fileId !== null ? this.getFrame(fileId) : undefined;
            if (hipsImage) {
                const query = {...remoteRequest};
                delete query.fileId;
                hipsImage.generation = {request: {type: "hips", query}};
            }
            if (!isStillWanted) {
                this.dialogStore.hideDialog(DialogId.OnlineDataQuery);
            }
            WidgetsStore.resetWidgetPlotXYBounds(this.widgetsStore.spatialProfileWidgets);
            WidgetsStore.resetWidgetPlotXYBounds(this.widgetsStore.spectralProfileWidgets);
            WidgetsStore.resetWidgetPlotXYBounds(this.widgetsStore.stokesAnalysisWidgets);
            // Ensure loading finishes before next file is added
            yield this.delay(10);
            // Look the image up again, in case it was closed in the meantime.
            return hipsImage ? (this.getFrame(hipsImage.frameInfo.fileId) ?? undefined) : undefined;
        } catch (err) {
            this.alertLoadError(`HiPS data query failed: ${err}`, isRestoring || Boolean(isStillWanted));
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
            this.alertLoadError(`Error loading files: ${err}`, isRestoring);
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
    *appendFile(path: string, filename?: string, hdu?: string, isImageArithmetic: boolean = false, shouldSetAsActive: boolean = true, shouldUpdateStartingDirectory: boolean = true, axes?: CARTA.ImageAxesSelection.$Properties) {
        // Stop animations playing before loading a new frame
        this.animatorStore.stopAnimation();
        return yield this.loadFile(path, filename ?? "", hdu ?? "", isImageArithmetic, shouldSetAsActive, shouldUpdateStartingDirectory, axes);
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
    *openFile(path: string, filename?: string, hdu?: string, isImageArithmetic?: boolean, shouldUpdateStartingDirectory: boolean = true, axes?: CARTA.ImageAxesSelection.$Properties) {
        this.removeAllFrames();
        this.overlaySettings.global.setSystem(SystemType.Auto);
        return yield this.loadFile(path, filename ?? "", hdu ?? "", isImageArithmetic ?? false, true, shouldUpdateStartingDirectory, axes);
    }

    @flow.bound
    *saveFile(
        directory: string,
        filename: string,
        fileType: CARTA.FileType,
        regionId?: number,
        channels?: number[],
        stokes?: number[],
        shouldDropDegenerateAxes?: boolean,
        restFreq?: number,
        shouldOverwrite: boolean = false,
        isMaskIgnored: boolean = false,
        axisRanges: CARTA.AxisRange.$Properties[] = [],
        targetFrame?: FrameStore
    ) {
        const frame = targetFrame ?? this.activeFrame;
        if (!frame) {
            throw new Error("No active image");
        }
        if (frame.isSpectralAxisNonlinear) {
            throw new Error(NONLINEAR_SPECTRAL_AXIS_MESSAGE);
        }
        this.startFileSaving();
        const fileId = frame.frameInfo.fileId;
        try {
            const region = regionId === undefined ? undefined : shownRegionShapeMessageOf(frame, regionId);
            const ack = yield this.backendService.saveFile(fileId, directory, filename, fileType, region, channels, stokes, !shouldDropDegenerateAxes, restFreq, shouldOverwrite, isMaskIgnored, axisRanges);
            AppToaster.show({icon: "saved", message: `${filename} saved.`, intent: "success", timeout: 3000});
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
            this.closeAllCount++;
            // Nothing this session opened is left to name, so give every workspace ID back. A close
            // that did not go through leaves everything loaded, still to be named by a later save.
            WorkspaceIdRegistry.Instance.clear(WorkspaceItemKind.Image);
            restartRegionNumbers();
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

    /**
     * Shows the next or the previous channel of the active image. In a channel map with a step, this is the channel of the next or
     * the previous panel, so that the map stays on its channels.
     */
    @action showAdjacentChannel = (direction: -1 | 1) => {
        const frame = this.activeFrame;
        const {isChannelMapEnabled, channelStep} = this.channelMapStore;
        if (frame && isChannelMapEnabled && channelStep > 1) {
            frame.setChannel(this.channelMapStore.getAdjacentChannel(frame.chosen.channel, direction));
        } else {
            frame?.incrementChannels(direction, 0);
        }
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
                if (!ack.dataSize) {
                    throw new Error("No catalog file loaded");
                }
                const catalogInfo: CatalogInfo = {fileId: catalogFileId, directory, fileInfo: ack.fileInfo ?? {}, dataSize: ack.dataSize};
                return new CatalogProfileStore(catalogInfo, (ack.headers ?? []) as CARTA.CatalogHeader[], ProtobufProcessing.processCatalogData(ack.previewData ?? {}), CatalogType.FILE);
            });
            this.endFileLoading();
            const profileStore = fileId === undefined ? undefined : this.catalogStore.catalogProfileStores.get(fileId);
            if (profileStore) {
                TelemetryService.Instance.addTelemetryEntry(TelemetryAction.CatalogLoading, {column: profileStore.catalogHeader.length, row: profileStore.catalogInfo.dataSize, remote: false});
                this.fileBrowserStore.hideFileBrowser();
            }
            return fileId;
        } catch (err) {
            console.error(err);
            this.alertLoadError(`Error loading catalogs: ${err}`, isRestoring);
            this.endFileLoading();
            throw err;
        }
    }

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
        return this.timeSeriesStore.setMember(frame, isMember);
    };

    @action setTimeSeriesMembers = (frames: readonly FrameStore[], isMember: boolean): number => {
        return this.timeSeriesStore.setMembers(frames, isMember);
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
            this.fileBrowserStore.setHasReceivedImportRegionAck(true);
            const regions: CARTA.StyledRegion.$Properties[] = ack.styledRegions ?? [];
            for (let startIndex = 0; startIndex < regions.length; startIndex += IMPORT_REGION_BATCH_SIZE) {
                const batch = regions.slice(startIndex, startIndex + IMPORT_REGION_BATCH_SIZE);
                frame.regionSet.addExistingRegions(batch.map(AppStore.regionSettingsOf));
                const count = startIndex + batch.length;
                this.fileBrowserStore.updateLoadingState(count / regions.length, count, regions.length);
                yield this.delay(0);
            }
            this.fileBrowserStore.setImportingRegions(false);
            this.fileBrowserStore.resetLoadingStates();
            this.fileBrowserStore.hideFileBrowser();
        } catch (err) {
            console.error(err);
            this.fileBrowserStore.setImportingRegions(false);
            this.fileBrowserStore.resetLoadingStates();
            AppToaster.show(ErrorToast(`${err}`));
        }
    }

    /** Returns the settings of a region from a region file. */
    private static regionSettingsOf({shape, style}: CARTA.StyledRegion.$Properties): ExistingRegionSettings {
        return {
            points: (shape?.controlPoints ?? []).map(({x, y}) => ({x: x ?? 0, y: y ?? 0})),
            rotation: shape?.rotationDegrees ?? 0,
            regionType: shape?.regionType ?? CARTA.RegionType.POINT,
            name: style?.name ?? "",
            color: style?.color ?? "",
            lineWidth: style?.lineWidth ?? 1,
            dashes: style?.dashList ?? [],
            annotationStyles: style?.annotationStyle
        };
    }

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

        const owner = frame.spatialReference ?? frame;
        const styledRegions: CARTA.StyledRegion.$Properties[] = [];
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

            styledRegions.push({
                shape: regionShapeMessageOf(region, owner),
                style: {
                    name: region.name,
                    color: region.color,
                    lineWidth: region.lineWidth,
                    dashList: region.dashLength ? [region.dashLength] : [],
                    annotationStyle
                }
            });
        }

        try {
            yield this.backendService.exportRegion(directory, file, fileType, coordType, frame.frameInfo.fileId, styledRegions, shouldOverwrite);
            AppToaster.show(SuccessToast("saved", `Exported regions for ${frame.filename} using ${coordType === CARTA.CoordinateType.WORLD ? "world" : "pixel"} coordinates`));
            this.fileBrowserStore.hideFileBrowser();
        } catch (err) {
            throw err;
        }
    }

    /**
     * Deletes all regions including annotations.
     */
    @action deleteAllRegions = () => {
        this.deleteAllMatchingRegions(() => true);
        AppToaster.show(SuccessToast("console", `Regions deleted successfully.`, 3000));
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
     * @param coordinate - The polarization to compute the histogram for, such as "Qz". When it is left out, it is the one that the image shows.
     *
     * Send nothing when the histogram is complete, or while an earlier request is still being computed. Otherwise the backend would compute the histogram twice.
     */
    @action requestCubeHistogram = (fileId: number = -1, coordinate?: string) => {
        const frame = this.getFrame(fileId);
        if (frame && frame.renderConfig.cubeHistogramProgress < 1.0 && !frame.renderConfig.isCubeHistogramRequested) {
            frame.renderConfig.markCubeHistogramRequested();
            this.restartTaskProgress();
            this.regionAnalyses.requestCubeHistogram(frame, stokesOfCoordinate(frame, coordinate ?? "z") ?? frame.chosen.stokes);
        }
    };

    @action cancelCubeHistogramRequest = (fileId: number = -1) => {
        const frame = this.getFrame(fileId);
        if (frame && frame.renderConfig.cubeHistogramProgress < 1.0) {
            frame.renderConfig.updateCubeHistogram(null, 0);
            this.regionAnalyses.cancelCubeHistogram(frame);
        }
    };

    /**
     * Request moment images of an image.
     *
     * @returns the moment images added to the session.
     * @throws When `momentProblemOf` finds a problem with the request. Also the error of the
     *         backend when `options.shouldThrow` is true, or during a workspace
     *         restore when `options.shouldThrow` is left out. Also an `ImageRequestCancelledError`
     *         when the request is cancelled and `options.shouldThrow` is true. A toast shows the
     *         error of the backend only when the error is not thrown.
     */
    @flow.bound
    *requestMoment(message: MomentImageRequest, frame: FrameStore, options: ImageRequestOptions = {}) {
        if (!message || !frame) {
            return [];
        }
        const problem = momentProblemOf(frame, message.moments);
        if (problem) {
            throw new Error(problem);
        }
        const region = requestShapeOf(frame, message.regionId, options);
        const plane = requestPlaneOf(frame, options.plane);
        const masks = options.masks ?? frame.requested.pixels.masks;
        const axisPositions = options.axisPositions ?? frame.requested.pixels.axisPositions;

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
            const sent = momentCalculationOf(message, frame, region, plane, this.reserveFileId);
            const ack: CARTA.MomentCalculationAck.$Properties = yield this.sendWith(frame, {masks, axisPositions}, () => this.backendService.requestMoment(sent));
            options.onAnswer?.(ack);
            const made = (ack.images ?? []).filter(({image, outcome}) => image && !outcome?.code);
            if (!isStillWanted()) {
                this.discardGeneratedImages(made.map(({image}) => image!));
            } else {
                const request: ImageGenerationRequest = {
                    type: "moment",
                    message: sent,
                    source: frame,
                    regionId: message.regionId,
                    moments: message.moments,
                    channelRange: {...message.spectralRange},
                    mask: message.mask,
                    pixelRange: {...message.pixelRange},
                    pixelRangeUnit: message.pixelRangeUnit,
                    restFreq: message.restFreq,
                    regionShape: region?.shape,
                    regionShapeOwner: region?.owner,
                    plane,
                    masks,
                    axisPositions
                };
                for (const {image, output} of made) {
                    if (this.addFrame(CARTA.OpenFileAck.create(image!), "", false, "", true)) {
                        const newMomentImage = this.frames.find(f => f.frameInfo.fileId === image!.fileId);
                        if (!newMomentImage) {
                            continue;
                        }
                        newMomentImage.generation = {request, moment: output?.moment ?? undefined};
                        momentImages.push(newMomentImage);
                        frame.addMomentImage(newMomentImage);
                        if (frame === this.spatialReference && this.shouldMatchMoment && !isRestoring) {
                            newMomentImage.setSpatialReference(this.spatialReference);
                        }
                    } else {
                        AppToaster.show({icon: "warning-sign", message: "Load file failed.", intent: "danger", timeout: 3000});
                    }
                }
                // A restore reports the images that are missing.
                if (!isRestoring) {
                    this.showMissingMoments(ack.images ?? []);
                }
            }
            frame.resetMomentRequestState();
            this.endFileLoading();
        } catch (err) {
            frame.resetMomentRequestState();
            this.endFileLoading();
            if (IsCancelledRequest(err)) {
                if (options.shouldThrow) {
                    throw new ImageRequestCancelledError();
                }
                return momentImages;
            }
            console.error(err);
            if (shouldThrow) {
                throw err;
            }
            AppToaster.show(ErrorToast(`Moment images failed: ${err}`));
        }
        return momentImages;
    }

    /** Close images the backend made that are no longer wanted, without showing them first. */
    private discardGeneratedImages(openFileAcks: CARTA.OpenFileAck.$Properties[]) {
        for (const openFileAck of openFileAcks) {
            if (typeof openFileAck.fileId === "number") {
                this.backendService.closeFile(openFileAck.fileId);
            }
        }
    }

    /** Tells the user which moments have no image, and why. */
    private showMissingMoments(images: CARTA.MomentImage.$Properties[]) {
        const reasons = images.filter(({outcome}) => outcome?.code).map(({output, outcome}) => `${MOMENT_TEXT.get(output?.moment as CARTA.Moment)?.text ?? "Moment"}: ${outcome?.message}`);
        if (reasons.length) {
            this.handleNoteStream(reasons);
        }
    }

    /** Returns the file ID for an image that the backend is asked to make. */
    readonly reserveFileId = (): number => this.fileCounter++;

    @action cancelRequestingMoment = (fileId: number = -1) => {
        const frame = this.getFrame(fileId);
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
    *requestPV(message: PvImageRequest, frame: FrameStore, shouldKeepExisting: boolean, options: ImageRequestOptions = {}) {
        if (!message || !frame) {
            return undefined;
        }
        const problem = pvProblemOf(frame, message.regionId, message.spectralRange ?? undefined, options.regionShape, options.regionShapeOwner);
        if (problem) {
            throw new Error(problem);
        }
        const region = requestShapeOf(frame, message.regionId, options);
        const plane = requestPlaneOf(frame, options.plane);
        const masks = options.masks ?? frame.requested.pixels.masks;
        const axisPositions = options.axisPositions ?? frame.requested.pixels.axisPositions;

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
            const sent = pvCalculationOf(message, frame, region, plane, this.reserveFileId);
            const ack: CARTA.PvCalculationAck.$Properties = yield this.sendWith(frame, {masks, axisPositions}, () => this.backendService.requestPV(sent));
            options.onAnswer?.(ack);
            const {image} = ack;
            if (!image) {
                throw new Error("the backend made no image");
            }
            if (!isStillWanted()) {
                this.discardGeneratedImages([image]);
            } else if (this.addFrame(CARTA.OpenFileAck.create(image), "", false, "", true)) {
                const newPVImage = this.frames.find(f => f.frameInfo.fileId === image.fileId);
                if (newPVImage) {
                    newPVImage.generation = {
                        request: {
                            type: "pv",
                            message: sent,
                            source: frame,
                            regionId: message.regionId,
                            width: message.width,
                            channelRange: message.spectralRange ? {...message.spectralRange} : undefined,
                            reverse: message.reverse,
                            regionShape: region?.shape,
                            regionShapeOwner: region?.owner,
                            plane,
                            masks,
                            axisPositions
                        }
                    };
                    pvImage = newPVImage;
                    frame.addPvImage(newPVImage);
                }
            } else {
                AppToaster.show({icon: "warning-sign", message: "Load file failed.", intent: "danger", timeout: 3000});
            }
            frame.resetPvRequestState();
            frame.setIsRequestPVCancelling(false);
            this.endFileLoading();
        } catch (err) {
            frame.resetPvRequestState();
            frame.setIsRequestPVCancelling(false);
            this.endFileLoading();
            if (IsCancelledRequest(err)) {
                if (options.shouldThrow) {
                    throw new ImageRequestCancelledError();
                }
                return undefined;
            }
            console.error(err);
            if (shouldThrow) {
                throw err;
            }
            AppToaster.show(ErrorToast(`${err}`));
        }
        return pvImage;
    }

    /** Asks for an image of a PV preview, and returns it with its pixels. */
    private async makePreview(message: CARTA.PvPreviewRequest.$Properties): Promise<{preview: CARTA.PvPreviewImage.$Properties; pixels: Float32Array}> {
        const preview = await this.backendService.requestPvPreview(message);
        if (!preview.pixels) {
            throw new Error("the backend made no preview");
        }
        const pixels = await this.tileService.decompressPreview(preview);
        if (!pixels) {
            throw new Error("the connection to the server was lost");
        }
        return {preview, pixels};
    }

    /**
     * Makes a PV preview, and opens its window with the first image. After a failure, an earlier preview in the window stays.
     *
     * @param id - the PV generator widget.
     * @param regionId - the line that the preview follows.
     * @param onFailure - called with the error in place of the message for the user.
     * @param pixels - the masks and the places on other axes to make it with. Those of the image if they are left out.
     * @returns whether the preview is shown.
     */
    @flow.bound *requestPreviewPV(message: CARTA.PvPreviewRequest.$Properties, frame: FrameStore, id: string, regionId: number, onFailure?: (err: unknown) => void, pixels: Partial<PixelState> = {}) {
        if (frame.isSpectralAxisNonlinear) {
            throw new Error(NONLINEAR_SPECTRAL_AXIS_MESSAGE);
        }
        const requester = WidgetsStore.Instance.pvGeneratorWidgets.get(id);
        const requestNumber = requester?.takePreviewNumber();
        let isShown = false;
        try {
            this.startFileLoading();
            this.restartTaskProgress();
            const {preview, pixels: values} = yield this.sendWith(frame, pixels, () => this.makePreview(message));
            const generator = WidgetsStore.Instance.pvGeneratorWidgets.get(id);
            if (!generator || requestNumber === undefined) {
                // The user closed the widget. The backend does not need the small cube any more.
                this.backendService.closePvPreview(message.previewId ?? 0);
            } else if (generator.acceptPreview(requestNumber)) {
                if (generator.previewFrame) {
                    generator.previewFrame.updatePreviewData(preview, values);
                } else {
                    generator.setPreviewFrame(this.addPreviewFrame(preview, values, frame.frameInfo.fileId, generator));
                    WidgetsStore.Instance.openPvPreviewViewer(id, generator);
                }
                generator.setPvCutRegionId(regionId);
                isShown = true;
            }
        } catch (err) {
            if (onFailure) {
                onFailure(err);
            } else if (!IsCancelledRequest(err)) {
                console.error(err);
                AppToaster.show(ErrorToast(`Could not make the PV preview: ${err}`));
            }
        }
        requester?.endPreviewRequest(requestNumber ?? 0);
        frame.resetPvRequestState();
        frame.setIsRequestPVCancelling(false);
        this.endFileLoading();
        return isShown;
    }

    /**
     * Shows a PV preview again after its line has moved.
     *
     * @param remake - the image, and the masks and places to make the preview with, if the backend does not have its small cube any more.
     */
    updatePreviewPV = async (message: CARTA.PvPreviewRequest.$Properties, generator: PvGeneratorWidgetStore, remake?: {frame: FrameStore; pixels: Partial<PixelState>}) => {
        const previewFrame = generator.previewFrame;
        const requestNumber = generator.takePreviewNumber();
        try {
            const {preview, pixels} = await (remake ? this.sendWith(remake.frame, remake.pixels, () => this.makePreview(message)) : this.makePreview(message));
            // The user can close the preview while the backend works.
            if (previewFrame && generator.previewFrame === previewFrame && generator.acceptPreview(requestNumber)) {
                previewFrame.updatePreviewData(preview, pixels);
            }
        } catch (err) {
            if (!IsCancelledRequest(err)) {
                console.error(err);
                // Tell the user once, when the line stays, and not for each step of the move.
                if (!message.isDraft) {
                    AppToaster.show(ErrorToast(`Could not update the PV preview: ${err}`));
                }
            }
        } finally {
            generator.endPreviewRequest(requestNumber);
        }
    };

    @action cancelRequestingPV = (fileId: number = -1, previewId?: number) => {
        const frame = this.getFrame(fileId);
        if (frame && frame.requestingPVProgress < 1.0) {
            this.backendService.cancelRequestingPV(fileId, previewId);
        }
    };

    /**
     * Adds the model and residual images of a fit to the session.
     *
     * @param sent - the message of the fit, with the masks and the places on other axes that the image had then.
     * @param isReplacedByNextFit - whether the next fit of the Image Fitting dialog closes the images.
     */
    @action addFittingImages(
        frame: FrameStore,
        message: FittingImageRequest,
        {modelImage, residualImage}: CARTA.FittingCalculationAck.$Properties,
        region: OwnedRegionShape | undefined,
        plane: WorkspaceImagePlane | undefined,
        sent: PixelState & {message: CARTA.FittingCalculation.$Properties},
        isReplacedByNextFit: boolean = true
    ): FrameStore[] {
        const request: ImageGenerationRequest = {
            type: "fitting",
            source: frame,
            regionId: message.regionId,
            fovInfo: message.fovInfo ?? undefined,
            initialValues: message.initialValues,
            fixedParams: message.fixedParams,
            offset: message.offset,
            solver: message.solver,
            regionShape: region?.shape,
            regionShapeOwner: region?.owner,
            plane,
            ...sent
        };
        const images: FrameStore[] = [];
        for (const [image, fittingImage] of [
            [modelImage, "model"],
            [residualImage, "residual"]
        ] as const) {
            if (!image) {
                continue;
            }
            if (!this.addFrame(CARTA.OpenFileAck.create(image), "", false, "", true)) {
                AppToaster.show({icon: "warning-sign", message: `Load ${fittingImage} image failed.`, intent: "danger", timeout: 3000});
                continue;
            }
            const newFrame = this.getFrame(image.fileId!);
            if (newFrame) {
                newFrame.generation = {request, fittingImage};
                images.push(newFrame);
                if (isReplacedByNextFit) {
                    if (fittingImage === "model") {
                        frame.addFittingModelImage(newFrame);
                    } else {
                        frame.addFittingResidualImage(newFrame);
                    }
                }
                if (this.spatialReference && frame === this.spatialReference && !this.isLoadingWorkspace) {
                    newFrame.setSpatialReference(this.spatialReference);
                }
            }
        }
        return images;
    }

    /**
     * Request an image fitting.
     *
     * @param options - when `isStillWanted` returns false after the fit, the model and residual images
     *                  are closed on the backend, and the result is not shown.
     * @returns the model and residual images added to the session.
     * @throws The error of the backend, or why the fit did not succeed, during a workspace restore
     *         only. The restore lists it in its report, so no toast shows it.
     */
    @flow.bound
    *requestFitting(message: FittingImageRequest, options: Omit<ImageRequestOptions, "shouldThrow"> = {}) {
        if (!message) {
            return [];
        }

        const isStillWanted = options.isStillWanted ?? (() => true);
        const isRestoring = this.isLoadingWorkspace;
        if (message.createModelImage || message.createResidualImage) {
            this.startFileLoading();
        }
        const frame = this.getFrame(message.fileId);
        if (frame?.fittingModelImage) {
            this.closeFile(frame.fittingModelImage);
        }
        if (frame?.fittingResidualImage) {
            this.closeFile(frame.fittingResidualImage);
        }
        frame?.resetFitting();
        this.restartTaskProgress();

        const fittingImages: FrameStore[] = [];
        let failure: unknown;
        try {
            if (!frame) {
                throw new Error("the image is not open");
            }
            const region = requestShapeOf(frame, message.regionId, options);
            const plane = requestPlaneOf(frame, options.plane);
            const masks = options.masks ?? frame.requested.pixels.masks;
            const axisPositions = options.axisPositions ?? frame.requested.pixels.axisPositions;
            const request = fittingCalculationOf(message, frame, region, plane, this.reserveFileId);
            this.imageFittingStore.sentRequest = request;
            const ack: CARTA.FittingCalculationAck.$Properties = yield this.sendWith(frame, {masks, axisPositions}, () => this.backendService.requestFitting(request));
            if (!isStillWanted()) {
                this.discardGeneratedImages([ack.modelImage, ack.residualImage].filter(image => !!image));
            } else {
                this.imageFittingStore.setResultString(frame, message, ack);
                fittingImages.push(...this.addFittingImages(frame, message, ack, region, plane, {message: request, masks, axisPositions}));
            }
            const madeCount = ack.resultValues?.length ?? 0;
            if (madeCount < message.initialValues.length && !isRestoring) {
                AppToaster.show(WarningToast(`Image fitting: generated initial values of ${madeCount} component(s) instead of ${message.initialValues.length}.`));
            }
        } catch (err) {
            if (isRestoring) {
                failure = err;
            } else if (!IsCancelledRequest(err)) {
                AppToaster.show(ErrorToast(`Image fitting failed: ${err}.`));
            }
        }

        this.setActiveImageById(ImageType.FRAME, message.fileId);
        if (message.createModelImage || message.createResidualImage) {
            this.endFileLoading();
        }
        this.imageFittingStore.resetFittingState();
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
        this.isCursorFrozen = !this.isCursorFrozen;
    };

    @action setCursorFrozen = (isFrozen: boolean) => {
        this.isCursorFrozen = isFrozen;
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

    /** Changes a custom colormap in the list of the user, and in the images and the default colormap that use it. */
    @action updateCustomColormap = (name: string, next: SavedCustomColormap) => {
        const preferences = this.preferenceStore;
        const previous = preferences.customColormaps.find(custom => custom.name === name);
        if (!previous) {
            return;
        }
        const isUsedBy = ({colorMap, customColormap}: {colorMap: string; customColormap: CustomColormap}) => colorMap === CUSTOM_COLORMAP && preferences.findCustomColormap(customColormap) === previous;
        const renderConfigs = this.frames.map(frame => frame.renderConfig).filter(isUsedBy);
        const isDefault = isUsedBy({colorMap: preferences.colormap, customColormap: preferences.customColormap});

        renderConfigs.forEach(renderConfig => {
            // An image with a number of steps of its own keeps it.
            const hasOwnSteps = renderConfig.numSteps !== (previous.numSteps ?? 0);
            renderConfig.setColormapStyle({...renderConfig.colormapStyle, numSteps: hasOwnSteps ? renderConfig.numSteps : next.numSteps, custom: next});
        });
        if (isDefault) {
            preferences.setCustomColormap(next);
        }
        preferences.replaceCustomColormap(name, next);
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
    private static readonly RequirementsCheckInterval = 200;

    private updateViews = (updates: ViewUpdate[]) => {
        for (const {frame, tiles, focusPoint} of updates) {
            // A throttled view update can run after its image is closed.
            if (this.getFrame(frame.frameInfo.fileId) !== frame || !this.isImageAvailable(frame)) {
                continue;
            }
            if (this.channelMapStore.isChannelMapEnabled) {
                // The map asks for its tiles itself. The image still needs its histogram.
                if (!this.tileService.hasPlane(frame.frameInfo.fileId)) {
                    this.tileService.requestTiles(frame, {tiles: [], focusPoint, quality: this.preferenceStore.imageCompressionQuality});
                }
            } else if (this.animatorStore.isAnimatedByServer(frame)) {
                this.tileService.setAnimationView(frame.frameInfo.fileId, tiles, this.preferenceStore.animationCompressionQuality);
            } else {
                this.tileService.requestTiles(frame, {tiles, focusPoint, quality: this.preferenceStore.imageCompressionQuality});
            }
        }
    };

    private initCarta = async (isAstReady: boolean, isZfpReady: boolean, isCartaComputeReady: boolean, isApiServiceAuthenticated: boolean) => {
        if (isAstReady && isZfpReady && isCartaComputeReady && isApiServiceAuthenticated) {
            try {
                // All of this is asked for at once, and used in the order below. The session with the server starts only when the preferences are here.
                const preferences = flowResult(this.preferenceStore.fetchPreferences());
                const layouts = this.apiService.getLayouts();
                const snippets = this.apiService.getSnippets();
                [layouts, snippets].forEach(request => request.catch(() => {}));
                if (!AppStore.startingWorkspace()) {
                    this.lastSessionStore.prepare();
                }
                const connection = this.connectToServer(preferences);
                await preferences;
                this.whatsNewStore.start();
                this.telemetryService.checkAndGenerateId(true);
                await connection;
                await this.fileBrowserStore.restoreStartingDirectory();
                const hasLoadedLayouts = await flowResult(this.layoutStore.fetchLayouts(layouts));
                await this.snippetStore.fetchSnippets(snippets);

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
                if (this.preferenceStore.shouldCheckNewRelease && !this.desktopUpdateStore.isSupported) {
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
            const newReleases = findNewReleases(response?.data ?? [], CARTA_INFO.version, this.preferenceStore.latestRelease);
            if (newReleases) {
                console.log("new releases available: ", newReleases);
                this.updateNewReleases(newReleases);
            }
        } catch (err) {
            console.error("Failed to check new releases: ", err);
        }
    };

    private constructor() {
        // The browser asks the user whether to leave. An empty page has nothing to lose.
        window.addEventListener("beforeunload", ev => {
            if (this.frames.length > 0 && !this.apiService.isLoggingOut) {
                ev.preventDefault();
            }
        });
        makeObservable(this);
        AppStore.staticInstance = this;
        window["app"] = this;
        window["carta"] = this;
        window["utils"] = Utils;
        window["enums"] = Enums;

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

        this.spatialProfiles = new Map<string, SpatialProfileStore>();
        this.spectralProfiles = new Map<FileId, ObservableMap<RegionId, SpectralProfileStore>>();
        this.regionStats = new Map<number, ObservableMap<number, ObservableMap<number, ShownStatistics>>>();
        this.regionHistograms = new Map<number, ObservableMap<number, ObservableMap<string, ShownHistogram>>>();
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
            }),
            err => {
                console.error(err);
                this.logStore.addError(`The compute module could not be loaded: ${err}`, ["compute"]);
                this.alertStore.showAlert("CARTA could not load all of its parts. Please reload the page.");
            }
        );

        // Log the frontend git commit hash
        this.logStore.addDebug(`Current frontend version: ${GitCommit.logMessage}`, ["version"]);

        this.previousConnectionStatus = ConnectionStatus.CLOSED;

        // Adjust document background when theme changes
        autorun(() => {
            document.body.style.backgroundColor = this.isDarkTheme ? Colors.DARK_GRAY4 : Colors.WHITE;
        });

        reaction(
            () => ({source: this.timeSeriesStore.source, hasTimes: this.timeSeriesStore.elements.length > 1, frame: this.activeFrame, axes: this.activeFrame?.sliderAxes?.map(({name}) => name)}),
            () => this.animatorStore.followSliders(),
            {equals: comparer.structural}
        );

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
                    untracked(() => {
                        this.catalogStore?.resetRequests("The server connection was lost while restoring catalog data");
                        this.interruptLoadingWorkspace();
                        this.sessionRestore.suspend();
                    });
                    if (this.backendService.incompatibility) {
                        AppToaster.clear();
                        this.alertStore.showAlert(this.backendService.incompatibility, "offline");
                    } else if (this.previousConnectionStatus === ConnectionStatus.ACTIVE || this.previousConnectionStatus === ConnectionStatus.PENDING) {
                        AppToaster.show(ErrorToast("Disconnected from server"));
                        this.alertStore
                            .showRetryAlert(
                                "You have been disconnected from the server. Do you want to reconnect? Your images are then opened again, and moment images, PV images, and fitting model/residual images are made again.",
                                "offline",
                                true
                            )
                            // Every button of the alert reconnects. When alerts are not shown, nobody was asked, and a server that is gone would be tried again without end.
                            .then(shouldRetry => (shouldRetry === null ? undefined : this.onReconnectAlertClosed()));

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
                // When the channel map is closed, the images need their own tiles again.
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
                const isChannelMapEnabled = this.channelMapStore.isChannelMapEnabled;
                for (const frame of this.imageViewConfigStore.visibleFrames) {
                    const [tiles, focusPoint] = frame.requiredTiles;
                    // The first view tells the backend that the image is shown, also when the image is out of view.
                    if (tiles.length || !this.tileService.hasPlane(frame.frameInfo.fileId)) {
                        viewUpdates.push({frame, tiles, focusPoint});
                    }
                }

                // Clear tiles of invisible matched images during animation
                if (this.animatorStore?.isServerAnimationActive) {
                    for (const frame of this.activeFrame.spectralSiblings) {
                        if (!this.imageViewConfigStore.visibleFrames.includes(frame)) {
                            viewUpdates.push({frame, tiles: [], focusPoint: {x: 0, y: 0}});
                        }
                    }
                }

                throttledSetViews(viewUpdates);
            }
        });

        this.planeRequests.follow();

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

        // The widgets can need other results of regions at any time.
        if (process.env.NODE_ENV !== "test") {
            setInterval(this.regionAnalyses.refresh, AppStore.RequirementsCheckInterval);
            this.regionAnalyses.followImages();
            new ClipRegionFollower(this).follow();
            this.maskEditor.follow();
            new ClipRuleApplier(this).follow();
        }

        // Subscribe to frontend streams
        this.backendService.regionAnalysisStream.subscribe(this.regionAnalyses.handleResult);
        this.backendService.contourStream.subscribe(this.handleContourImageStream);
        this.backendService.catalogStream.subscribe(this.handleCatalogFilterStream);
        this.backendService.errorStream.subscribe(this.handleErrorStream);
        this.backendService.scriptingStream.subscribe(this.handleScriptingRequest);
        this.tileService.frameStream.subscribe(this.handleFrameStream);
        this.backendService.progressStream.subscribe(this.handleProgressStream);
        this.backendService.noteStream.subscribe(this.handleNoteStream);
        this.backendService.vectorTileStream.subscribe(this.handleVectorTileStream);

        // Set auth token from URL if it exists
        const url = new URL(window.location.href);
        const authTokenParam = url.searchParams.get("token");
        if (authTokenParam) {
            this.apiService.setToken(authTokenParam);
        }

        autorun(() => {
            const isReady = [this.isAstReady, this.tileService?.isZfpReady ?? false, this.isCartaComputeReady, !!this.apiService?.authenticated] as const;
            // What the start reads must not start CARTA again when it changes, such as the token.
            untracked(() => this.initCarta(...isReady));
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
    /**
     * Shows the planes of a frame, when all of its tiles are here. A frame of an animation moves its images. Any other plane is shown
     * only if its image is there. A channel that waits to be asked for can come early, as a panel of the channel map, but without its histogram.
     */
    @action handleFrameStream = ({frame: {requestId, planes}, showHeld}: {frame: CompleteFrame; showHeld: () => void}) => {
        const isAnimation = requestId === this.backendService.animationRequestId;
        let isShown = false;
        for (const {fileId, channel, stokes, pixels, failure, isPartial, histogram} of planes) {
            const frame = this.getFrame(fileId);
            if (!frame || failure?.code === CARTA.ErrorCode.ERROR_CANCELLED) {
                continue;
            }
            const isCurrent = channel === frame.requested.channel && stokes === frame.requested.stokes;
            if (isAnimation) {
                frame.setChannels(channel, stokes, false);
            } else if (!isCurrent) {
                continue;
            }
            isShown = true;
            const shownHistogram = histogram ? histogramOf(histogram) : undefined;
            frame.show({channel, stokes, pixels, histogram: shownHistogram, hasFailed: !!failure && !isPartial, isPartial});
            if (shownHistogram) {
                this.regionAnalyses.showHistogram(fileId, RegionIdType.IMAGE, histogramKey(stokes), {channel, stokes, pixels: pixels ?? frame.backendPixels, histogram: shownHistogram});
            }
            if (failure) {
                const message = `${isPartial ? "A part of channel" : "Channel"} ${channel} of ${frame.filename} cannot be shown: ${failure.message || "it could not be read"}`;
                this.logStore.addError(message, ["server-sent"]);
                // An animation would show one for each frame.
                if (!isAnimation) {
                    AppToaster.show(ErrorToast(message));
                }
            }
        }
        // Contours and vectors of a frame that the images have left would not fit to the tiles.
        if (isShown) {
            showHeld();
        }
    };

    handleContourImageStream = (contourImageData: CARTA.ContourImageData) => {
        const parts = contourImageData.contourSets?.map(({part}) => part) ?? [];
        const plane = planeOf(parts[0]?.plane);
        if (this.tileService.isMapped(plane)) {
            const frame = this.getFrame(plane.fileId);
            frame?.mapLines.addContours(plane.channel, contourImageData);
            this.notifyMissingLines(frame, parts, "contours");
            return;
        }
        this.showWithFrame(contourImageData.fileId, parts, "contours", frame => frame.updateFromContourData(contourImageData));
    };

    /** Shows contours or vectors. In an animation, they wait for the tiles of their frame, and else for the plane that they are of. */
    private showWithFrame(fileId: number, parts: (CARTA.PartOfResult.$Properties | null | undefined)[], name: LinesName, show: (frame: FrameStore) => void) {
        const showNow = () => {
            const frame = this.getFrame(fileId);
            if (!frame) {
                return;
            }
            show(frame);
            this.notifyMissingLines(frame, parts, name);
            for (const part of parts) {
                if (part?.outcome?.code && part.outcome.code !== CARTA.ErrorCode.ERROR_CANCELLED) {
                    this.logStore.addError(`The ${name} of ${frame.filename} failed: ${part.outcome.message}`, ["server-sent"]);
                }
            }
        };
        const {frameId, plane} = parts[0] ?? {};
        const isHeld = frameId ? this.tileService.holdForFrame(frameId, showNow) : !!plane && this.tileService.holdUntilShown(planeOf(plane), showNow);
        if (!isHeld) {
            showNow();
        }
    }

    /**
     * Tells the user why contours or vectors are missing on the screen. The reason is shown once for each image and each setting of the
     * lines, because it comes again with every channel.
     */
    private notifyMissingLines(frame: FrameStore | null | undefined, parts: (CARTA.PartOfResult.$Properties | null | undefined)[], name: LinesName) {
        if (!frame) {
            return;
        }
        const reasons = this.missingLines.get(frame) ?? new Set<string>();
        this.missingLines.set(frame, reasons);
        const {smoothingMode, smoothingFactor} = frame.contourConfig;
        for (const {outcome} of parts.filter(part => !!part)) {
            const key = `${name} ${outcome?.message} ${name === "contours" ? `${smoothingMode} ${smoothingFactor}` : ""}`;
            if (outcome?.code && outcome.code !== CARTA.ErrorCode.ERROR_CANCELLED && !reasons.has(key)) {
                reasons.add(key);
                AppToaster.show(WarningToast(`The ${name} of ${frame.filename} ${name === "contours" ? "are" : "is"} not complete. ${outcome.message}`));
            }
        }
    }

    @action handleCatalogFilterStream = (stream: StreamedMessage<CARTA.CatalogFilterResponse>) => {
        this.catalogStore.handleFilterStream(stream);
    };

    handleProgressStream = ({eventType, request, progress: {progress, checkedCount, totalCount}}: ProgressOfRequest) => {
        if (this.sessionRestore.noteProgress(request, progress)) {
            return;
        }
        switch (eventType) {
            case CARTA.EventType.MOMENT_CALCULATION:
                this.getFrame(request.selection.fileId)?.updateRequestingMomentsProgress(progress);
                break;
            case CARTA.EventType.PV_CALCULATION:
                this.getFrame(request.selection.fileId)?.updateRequestingPvProgress(progress);
                break;
            case CARTA.EventType.PV_PREVIEW_REQUEST:
                this.getFrame(request.cube.fileId)?.updateRequestingPvProgress(progress);
                break;
            case CARTA.EventType.FITTING_CALCULATION:
                // A fit of a script shows its progress to the script.
                if (request !== this.imageFittingStore.sentRequest) {
                    return;
                }
                this.imageFittingStore.setProgress(progress);
                break;
            case CARTA.EventType.LIGHT_CURVE_CALCULATION:
                // The widget shows it.
                break;
            default:
                this.fileBrowserStore.updateLoadingState(progress, checkedCount, totalCount);
                this.fileBrowserStore.showLoadingDialog();
        }
        this.updateTaskProgress(progress);
    };

    /** Shows what the user should know about a request that worked, such as the parts of a file that were left out. */
    handleNoteStream = (notes: string[]) => {
        notes.forEach(note => this.logStore.addWarning(note, ["server-sent"]));
        AppToaster.show(WarningToast(notes.join(" ")));
    };

    handleVectorTileStream = (vectorTileData: CARTA.VectorOverlayTileData) => {
        const plane = planeOf(vectorTileData.part?.plane);
        if (this.tileService.isMapped(plane)) {
            const frame = this.getFrame(plane.fileId);
            frame?.mapLines.addVectors(plane.channel, vectorTileData);
            this.notifyMissingLines(frame, [vectorTileData.part], "vector overlay");
            return;
        }
        this.showWithFrame(vectorTileData.fileId, [vectorTileData.part], "vector overlay", frame => frame.updateFromVectorOverlayData(vectorTileData));
    };

    handleErrorStream = (errorData: CARTA.ErrorData) => {
        if (errorData) {
            const changed = errorData.tags?.includes("file_changed") && errorData.data ? this.getFrame(Number(errorData.data)) : null;
            if (changed) {
                this.followFileChange(changed);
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
        const connectionNumber = this.backendService.connectionNumber;
        const notes: string[] = [];
        // Work of the user at the same time can add its notes too, because a note does not say what asked for it.
        const subscription = this.backendService.noteStream.subscribe(texts => notes.push(...texts));
        this.scriptingService.handleScriptingRequest(request).then(response => {
            subscription.unsubscribe();
            if (notes.length) {
                response.outcome = {...response.outcome, notes};
            }
            // The server of another connection does not know this request.
            if (this.backendService.connectionNumber === connectionNumber) {
                this.backendService.sendScriptingResponse(response);
            }
        });
    };

    // endregion

    onReconnectAlertClosed = async () => {
        try {
            const ack = await this.backendService.connect(this.backendService.serverUrl);
            console.log(`Reconnected with session ID ${ack.sessionId}`);
            this.logStore.addInfo(`Reconnected to server with session ID ${ack.sessionId}`, ["network"]);
            this.telemetryService.addTelemetryEntry(TelemetryAction.RetryConnection, {status: "success"});
        } catch (err) {
            this.telemetryService.addTelemetryEntry(TelemetryAction.RetryConnection, {status: "failed"});
            console.error(err);
            return;
        }
        await this.restoreSession();
    };

    /** Sends the session to the backend again after a reconnect. */
    private restoreSession = async () => {
        this.animatorStore.stopAnimation();
        this.tileService.forgetConnection();
        this.forgetLostRequests();
        this.closeBackgroundImages();
        this.regionAnalyses.reset();
        if (this.frames.length || this.catalogNum) {
            await this.sessionRestore.restore();
        }
    };

    /** The images that a workspace restore opened only to make others from. */
    private readonly backgroundImages = new Set<FrameStore>();

    addBackgroundImage(frame: FrameStore) {
        this.backgroundImages.add(frame);
    }

    /** Closes what an interrupted workspace restore left open in the background. */
    private closeBackgroundImages() {
        this.frames.filter(frame => this.backgroundImages.has(frame)).forEach(this.removeFrame);
        this.backgroundImages.clear();
    }

    /**
     * Asks for all that an image shows, after the backend has the image again.
     *
     * @param hasChanged - whether the image can have other pixels than before
     */
    @action showRestoredImage = (frame: FrameStore, hasChanged: boolean) => {
        const {renderConfig} = frame;
        const {fileId} = frame.frameInfo;
        if (hasChanged) {
            frame.pixelChanges.renewFile();
            renderConfig.updateCubeHistogram(null, 0);
        }
        if (frame.isChangingPixels) {
            // Chosen while the image was opened
            this.setAxisPositions(frame, new Map()).catch(error => this.alertStore.showAlert(`Could not go to the selected place of ${frame.filename}: ${error.message}`));
            this.applyMasks(frame, masks => masks).catch(error => this.alertStore.showAlert(`Could not apply the chosen mask of ${frame.filename}: ${error.message}`));
        }
        this.planeRequests.sendNow([frame]);
        if (frame.contourConfig?.isEnabled) {
            frame.applyContours();
        }
        if (frame.vectorOverlayConfig?.isEnabled) {
            frame.applyVectorOverlay();
        }
        this.regionAnalyses.resume();
        if (hasChanged && (renderConfig.isUsingCubeHistogram || renderConfig.isUsingCubeHistogramContours)) {
            this.requestCubeHistogram(fileId);
        }
    };

    /**
     * Replaces the masks of an image. They are chosen at once, and the picture changes when the new pixels come. While the connection is
     * lost, the image only keeps the masks, and is opened again with them.
     *
     * @param masks - the new masks, or a function that makes them from those that are chosen now
     * @throws the error of the backend. Then the image goes back to the masks that it has.
     */
    applyMasks = async (frame: FrameStore, masks: readonly ImageMask[] | ((current: readonly ImageMask[]) => readonly ImageMask[])): Promise<void> => {
        frame.pixelChanges.choose({masks: typeof masks === "function" ? masks(frame.chosen.pixels.masks) : masks});
        if (frame.pixelChanges.isDue("masks")) {
            this.animatorStore.stopAnimation();
        }
        await frame.pixelChanges.send("masks", {
            isAvailable: () => this.isOpenOnBackend(frame),
            send: wanted => {
                const isSet = this.sendMasks(frame, wanted);
                const requestId = this.backendService.newestRequestId;
                return isSet.then(() => requestId);
            },
            show: requestId => this.showNewPixels(frame, requestId)
        });
    };

    /** Tells the backend the masks of an image, and changes nothing here. */
    sendMasks(frame: FrameStore, masks: readonly ImageMask[]) {
        return this.backendService.setImageMask(
            frame.frameInfo.fileId,
            masks.map(mask => maskRangeMessageOf(frame, mask))
        );
    }

    /**
     * Sends a request that makes images from `frame`, with the masks and the places on other axes that they were made with before. The image
     * gets its own ones back. The backend handles the messages in their order, and a calculation keeps the pixels that it began with.
     */
    async sendWith<T>(frame: FrameStore, {masks, axisPositions}: Partial<PixelState>, send: () => Promise<T>): Promise<T> {
        const own = frame.requested.pixels;
        const setters: ((state: PixelState) => Promise<unknown>)[] = [];
        if (masks && !_.isEqual(masks, own.masks)) {
            setters.push(state => this.sendMasks(frame, state.masks));
        }
        if (axisPositions && !_.isEqual(axisPositions, own.axisPositions)) {
            setters.push(state => this.backendService.setAxisPositions(frame.frameInfo.fileId, axisPositionMessagesOf(state.axisPositions)));
        }
        if (!setters.length) {
            return send();
        }
        const other = {masks: masks ?? own.masks, axisPositions: axisPositions ?? own.axisPositions};
        const isSet = Promise.all(setters.map(set => set(other)));
        const answer = send();
        const areSentBack = setters.map(set => set(own));
        const lastRequestId = this.backendService.newestRequestId;
        const isBack = Promise.all(areSentBack).then(() => {
            // Some tiles can have come with the other pixels.
            if (this.isOpenOnBackend(frame)) {
                frame.pixelChanges.renew();
                this.showNewPixels(frame, lastRequestId);
            }
        });
        return (await Promise.all([answer, isSet, isBack]))[0];
    }

    /** Goes to another place on one axis for the user, who sees an error. Returns whether the image has the place. */
    async goToAxisPosition(frame: FrameStore, axis: number, index: number): Promise<boolean> {
        try {
            await this.setAxisPositions(frame, new Map([[axis, index]]));
            return true;
        } catch (error) {
            this.animatorStore.stopAnimation();
            const message = `Could not go to another place of ${frame.filename}: ${error.message}`;
            this.logStore.addError(message, ["server-sent"]);
            AppToaster.show(ErrorToast(message));
            return false;
        }
    }

    private readonly framesWithCoordinateWarning = new WeakSet<FrameStore>();

    /** Tells the user, once for each image, that its coordinates do not follow a new place, if they depend on it. */
    private warnAboutCoordinates(frame: FrameStore) {
        if (!frame.hasCoordinatesOfOnePlace || this.framesWithCoordinateWarning.has(frame)) {
            return;
        }
        this.framesWithCoordinateWarning.add(frame);
        const message = `The coordinates of ${frame.filename} change along an axis that is not shown. They stay those of the first place on that axis that was shown.`;
        this.logStore.addWarning(message, ["ast"]);
        AppToaster.show(WarningToast(message));
    }

    private isOpenOnBackend(frame: FrameStore): boolean {
        return this.getFrame(frame.frameInfo.fileId) === frame && this.isImageAvailable(frame);
    }

    /**
     * Goes to other places on the axes that an image neither shows nor steps through, such as another time. An axis that is left out
     * stays where it is. While the connection is lost, the image only keeps the places, and is opened again with them.
     *
     * @throws the error of the backend. Then the image goes back to the places that it has.
     */
    async setAxisPositions(frame: FrameStore, positions: AxisPositions): Promise<void> {
        if (this.animatorStore.isAnimatedByServer(frame)) {
            this.animatorStore.stopAnimation();
        }
        checkPositions(positions, frame.axesWithPlaces);
        frame.pixelChanges.choose({axisPositions: new Map([...frame.chosen.pixels.axisPositions, ...positions])});
        await frame.pixelChanges.send("axisPositions", {
            isAvailable: () => this.isOpenOnBackend(frame),
            send: (wanted, current) => {
                const changed = new Map([...wanted].filter(([axis, index]) => current.get(axis) !== index));
                return this.backendService.setAxisPositions(frame.frameInfo.fileId, axisPositionMessagesOf(changed));
            },
            show: action(({beamTable}) => {
                frame.frameInfo.beamTable = beamTable ?? [];
                this.warnAboutCoordinates(frame);
                this.expectNewResults(frame);
                // The old place stays on the screen until the tiles and the histogram of the new one are here.
                this.planeRequests.sendNow([frame]);
                this.channelMapStore.requestChannels();
                this.updateCubeHistogram(frame);
            })
        });
    }

    /** Another program has changed the file of an image. The picture, the results and the tiles in the cache are of the old one. */
    @action private followFileChange(frame: FrameStore) {
        frame.pixelChanges.renewFile();
        this.regionAnalyses.changePixels(frame);
        frame.renderConfig.updateCubeHistogram(null, 0);
        // The next frame of an animation has the new pixels.
        if (!this.animatorStore.isAnimatedByServer(frame)) {
            this.planeRequests.sendNow([frame]);
        }
        this.channelMapStore.requestChannels();
        this.updateCubeHistogram(frame);
    }

    /** Asks for the tiles of an image again, because it has other pixels at the same plane since the request with this ID. */
    @action private showNewPixels(frame: FrameStore, maskRequestId: number) {
        const {fileId} = frame.frameInfo;
        this.tileService.changeMask(frame, maskRequestId);
        this.expectNewResults(frame);
        if (!this.tileService.isPlaneShown(fileId)) {
            // The backend has cancelled the frame of the new plane.
            this.planeRequests.sendNow([frame]);
        } else if (!this.channelMapStore.isChannelMapEnabled && this.imageViewConfigStore.visibleFrames.includes(frame)) {
            const [tiles, focusPoint] = frame.requiredTiles;
            this.updateViews([{frame, tiles, focusPoint}]);
        }
        this.channelMapStore.requestChannels();
        this.updateCubeHistogram(frame);
    }

    /** Waits for the results of the new pixels of an image. The backend sends the live analyses, the contours and the vectors again. */
    private expectNewResults(frame: FrameStore) {
        this.regionAnalyses.changePixels(frame);
        frame.renderConfig.updateCubeHistogram(null, 0);
        frame.contourStores.forEach(contourStore => contourStore.expectNew());
        if (frame.vectorOverlayConfig.isEnabled) {
            frame.vectorOverlayStore.expectNew();
        }
        frame.mapLines.expectNew();
    }

    private updateCubeHistogram({renderConfig, frameInfo}: FrameStore) {
        if (renderConfig.isUsingCubeHistogram || renderConfig.isUsingCubeHistogramContours) {
            this.requestCubeHistogram(frameInfo.fileId);
        }
    }

    /** Names the images and catalogs that a reconnect could not bring back. */
    showRestoreFailure(message: string, isCancelled: boolean) {
        this.logStore.addWarning(message, ["network"]);
        if (isCancelled) {
            AppToaster.show(WarningToast(message));
        } else {
            this.alertStore.showAlert(message);
        }
    }

    /** Ends what waited for an answer on the lost connection. Otherwise it would refuse every workspace save for the rest of the session. */
    @action private forgetLostRequests = () => {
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

        // Reset fitting states
        const fittingStore = this.imageFittingStore;
        if (fittingStore?.isFitting) {
            if (this.isFileLoading) {
                this.endFileLoading();
            }
            fittingStore.resetFittingState();
        }
    };

    @flow.bound
    /**
     * Opens a workspace and restores it into the session.
     *
     * @param prepared - the workspace that the Workspace dialog already read and checked, with the
     * new locations that the user chose, and the items to open it without. Without it, the workspace
     * is read by its name.
     * @param options - `checkWindowSize` asks the restore to report when the browser window does not
     * have the size that the workspace was saved in. `isUnattended` is for scripts: the restore skips the
     * items that fail without asking, and the report dialog does not open. `savedIssues` is what the
     * workspace does not have, for the report.
     */
    public *loadWorkspace(name: string, isKey = false, prepared?: {workspace: Workspace; leftOut?: WorkspaceLeftOutItems}, options?: {checkWindowSize?: boolean; isUnattended?: boolean; savedIssues?: WorkspaceIssue[]}) {
        this.lastWorkspaceLoad = undefined;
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
                this.lastWorkspaceLoad = {error: message};
                AppToaster.show({icon: "warning-sign", message, intent: "danger", timeout: 3000});
                return false;
            }
            this.setLoadingWorkspaceName(workspace.name || name);

            this.hasRestoreChangedSession = true;
            const restorer = new WorkspaceRestorer(workspace, generation, prepared?.leftOut, options);
            const restoreIssues: WorkspaceIssue[] = [...(yield* restorer.restore()), ...(options?.savedIssues ?? [])];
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
            const {repointed} = restorer;
            const report: WorkspaceRestoreReport = {name: workspaceName, issues: restoreIssues, repointed, storedName: !isKey && workspace.editable !== false ? name : undefined, newerVersion};
            this.lastWorkspaceLoad = {report};
            if (!options?.isUnattended && (restoreIssues.length || repointed.images.size || repointed.catalogs.size || newerVersion !== undefined)) {
                this.showWorkspaceRestoreReport(report);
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
            this.lastWorkspaceLoad = {error: message};
            AppToaster.show({icon: "warning-sign", message, intent: "danger", timeout: err instanceof NewerWorkspaceError ? 6000 : 3000});
            this.finishLoadingWorkspace();
            return false;
        }
    }

    /** Opens a copy of a session that the browser kept. The session then has no workspace, because the user has not saved it as one. */
    restoreSavedSession = async (stored: Workspace, issues: readonly WorkspaceIssue[] = []): Promise<boolean> => {
        let message = "The session cannot be opened, because its copy in the browser is not valid";
        let workspace: Workspace | undefined;
        try {
            workspace = ApiService.readWorkspace(stored);
        } catch (err) {
            message = `The session cannot be opened. ${(err as Error).message}`;
        }
        if (!workspace) {
            runInAction(() => (this.lastWorkspaceLoad = {error: message}));
            AppToaster.show(ErrorToast(message));
            return false;
        }
        const savedIssues = issues.map(({kind, subject, message}) => ({kind, subject, message: `The copy of the session does not have all: ${message}`, isNote: true}));
        const isRestored = await flowResult(this.loadWorkspace("Previous session", false, {workspace}, {savedIssues}));
        // Another workspace can have replaced it in the meantime.
        if (isRestored) {
            this.setActiveWorkspace(undefined);
        }
        return isRestored;
    };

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
            if (stored.workspaceVersion < WORKSPACE_VERSION || !_.isEqual(asJson(WorkspaceConfig.upgradeForRuntime(stored)), asJson(stored))) {
                return {state: "earlier-version"};
            }
            const {workspace: patched, skipped} = WorkspaceRestorer.applyRepointedSources(stored, changes);
            if (!patched) {
                return {state: "outdated"};
            }
            const saved = await this.apiService.setWorkspace(storedName, patched, true);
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

    /** Stop a workspace load because the connection is lost. What it has opened stays, and is restored with the session. */
    @action private interruptLoadingWorkspace = () => {
        if (!this.isLoadingWorkspace) {
            return;
        }
        const name = this.loadingWorkspaceName;
        WorkspaceRestorer.claimGeneration();
        this.workspaceRecovery?.abandon();
        this.finishLoadingWorkspace();
        const message = `Opening workspace${name ? ` "${name}"` : ""} was stopped, because the connection to the server was lost. Please open it again`;
        this.logStore.addWarning(message, ["workspace"]);
        AppToaster.show(ErrorToast(message));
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
        return this.workspaceCaptureBlocker;
    }

    /** Returns why the session cannot be captured as a workspace now, or undefined when it can. It leaves out the read-only mode, because an export stores nothing. */
    @computed get workspaceCaptureBlocker(): string | undefined {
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
        if (this.frames.some(frame => frame.isRequestingMoments || frame.isRequestingPV) || this.imageFittingStore.isFitting || this.scripting.hasRunningImageJobs()) {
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

    /**
     * Saves the session as a workspace.
     *
     * @param options - whether to leave out the settings with a value that a workspace cannot have, and whether to replace a workspace with the
     *                  same name.
     * @throws An `InvalidWorkspaceError` or a `WorkspaceExistsError` when the option is not set. The user can then be asked.
     */
    @flow.bound
    public *saveWorkspace(name: string, {shouldLeaveOutInvalid = false, canOverwrite = false}: {shouldLeaveOutInvalid?: boolean; canOverwrite?: boolean} = {}) {
        const blocker = this.workspaceSaveBlocker;
        if (blocker) {
            this.alertStore.showAlert(blocker);
            return false;
        }

        const {workspace, issues}: {workspace: Workspace; issues: WorkspaceIssue[]} = yield this.captureWorkspace(name, true, shouldLeaveOutInvalid);
        // Show one toast for all the issues. A toast for each issue would cover the screen.
        if (issues.length) {
            AppToaster.show(WarningToast(`${issues.length} item(s) could not be saved in workspace "${name}". See the log for details.`));
        }

        const savedWorkspace = yield this.apiService.setWorkspace(name, workspace, canOverwrite);
        if (savedWorkspace) {
            this.activeWorkspace = savedWorkspace;
            return true;
        }
        return false;
    }

    /**
     * Captures the session as a workspace, and logs the items that cannot be saved. The caller checks `workspaceCaptureBlocker` first.
     *
     * @param shouldTakeThumbnail - whether to add a thumbnail of the whole app.
     * @param shouldLeaveOutInvalid - whether to leave out the settings with a value that a workspace cannot have.
     * @throws An `InvalidWorkspaceError` when there is such a setting and `shouldLeaveOutInvalid` is false. The user can then change it.
     */
    captureWorkspace = async (name: string, shouldTakeThumbnail = true, shouldLeaveOutInvalid = false): Promise<{workspace: Workspace; issues: WorkspaceIssue[]}> => {
        const {workspace, issues} = new WorkspaceSnapshotter().capture();
        const invalid = issues.filter(({kind}) => kind === WorkspaceItemKind.Setting);
        if (invalid.length && !shouldLeaveOutInvalid) {
            throw new InvalidWorkspaceError(invalid.map(({message}) => message).join("; "));
        }
        issues.forEach(issue => this.logStore.addWarning(issue.message, ["workspace", issue.kind]));
        if (shouldTakeThumbnail) {
            // The thumbnail shows the whole app, so that the workspace can be told apart by its layout too.
            // It is 1024 pixels wide, so that the text of the widgets can be read on high-density screens.
            const thumbnail = await exportScreenshot(false, 1024);
            if (thumbnail) {
                workspace.thumbnail = thumbnail;
            } else {
                this.logStore.addWarning(`Could not take the thumbnail of workspace "${name}". The workspace is saved without one.`, ["workspace"]);
            }
        }
        return {workspace, issues};
    };

    @action setActiveWorkspace = (workspace: Workspace | undefined) => {
        this.activeWorkspace = workspace;
    };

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
        this.activeImage = activeImage;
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
    isActiveImage = (image: ImageItem): boolean => {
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

        const pastedRegions = clipboard.regions.map(regionData => {
            const targetPoints = offsetPointsToAvoidCollision(
                regionData.controlPoints.map(point => ({...point})),
                regionData.regionType,
                targetRegionSet.regions,
                shouldApplyInitialOffset,
                pasteOffset
            );
            const region = targetRegionSet.addExistingRegion({
                points: targetPoints,
                rotation: regionData.rotation,
                regionType: regionData.regionType,
                name: regionData.name,
                color: regionData.color,
                lineWidth: regionData.lineWidth,
                dashes: regionData.dashLength ? [regionData.dashLength] : [],
                annotationStyles: _.cloneDeep(regionData.annotationStyles)
            });
            region.setLocked(false);
            return region;
        });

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
        if (frame === oldRef) {
            return;
        }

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
                AppToaster.show(WarningToast(`Could not enable spatial matching of ${frame.filename} to reference image ${this.spatialReference.filename}. ${frame.getSpatialMatchingError(this.spatialReference)}`));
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
        if (frame === oldRef) {
            return;
        }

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
        if (frame === oldRef) {
            return;
        }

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
                if (this.canMatchRasterScaling(f)) {
                    f.setRasterScalingReference(frame);
                } else {
                    f.clearRasterScalingReference();
                    this.logStore.addWarning(this.unmatchedScalingText(f, frame), ["render"]);
                }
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

    /** Whether the clip range of the reference can be given in the unit of an image. */
    canMatchRasterScaling(frame: FrameStore): boolean {
        return !this.rasterScalingReference || frame === this.rasterScalingReference || frame.getIntensityFactorFrom(this.rasterScalingReference) !== undefined;
    }

    /** @throws A `RefusedRequestError` when the units of the image and of the reference cannot be converted. Then nothing has changed. */
    @action setRasterScalingMatchingEnabled = (frame: FrameStore, isEnabled: boolean) => {
        if (!frame || frame === this.rasterScalingReference) {
            return;
        }

        if (isEnabled && this.rasterScalingReference) {
            if (!this.canMatchRasterScaling(frame)) {
                throw new RefusedRequestError("no_unit_conversion", this.unmatchedScalingText(frame, this.rasterScalingReference));
            }
            frame.setRasterScalingReference(this.rasterScalingReference);
        } else {
            frame.clearRasterScalingReference();
        }
    };

    private unmatchedScalingText(frame: FrameStore, reference: FrameStore): string {
        return `The raster scaling of ${frame.filename} cannot be matched to ${reference.filename}, because there is no conversion from ${reference.headerUnit} to ${frame.headerUnit}`;
    }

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
            this.setRasterScalingMatchingEnabled(frame, shouldEnable && this.canMatchRasterScaling(frame));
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

    private getExportFilename = (extension: ExportFormat): string => {
        const joinedNames = this.imageViewConfigStore.visibleFrames.map(f => f.filename).join("-");
        return `${getExportFileName(joinedNames, "image")}.${extension}`;
    };

    /**
     * Whether the user can start an image export. An export waits for the canvas to be still, which it
     * never is while an animation plays.
     */
    @computed get canExportImage(): boolean {
        return !this.isExportingImage && !this.animatorStore.isAnimationActive;
    }

    /** Why the user cannot start an image export, for the tooltips of the disabled buttons */
    @computed get exportBlocker(): string | undefined {
        return this.animatorStore.isAnimationActive ? "Stop the playback to export the image" : undefined;
    }

    private canExportActiveImage = (): boolean => {
        return Boolean(this.activeFrame && this.imageViewConfigStore.visibleFrames.includes(this.activeFrame));
    };

    private runImageExport = async (imageRatio: number, formatName: string, exportView: (backgroundColor: string) => void | Promise<void>): Promise<void> => {
        if (this.isExportingImage || !this.canExportActiveImage()) return;
        if (this.animatorStore.isAnimationActive) {
            const error = new Error("Stop the animation to export the image.");
            AppToaster.show(ErrorToast(`Failed to export the image as ${formatName}: ${error.message}`));
            throw error;
        }
        this.setIsExportingImage(true);
        try {
            this.setImageRatio(imageRatio);
            await this.waitForExportData();
            if (this.activeFrame) await exportView(GetExportBackgroundColor(this.preferenceStore.exportBackgroundColor, this.isDarkTheme, tinycolor(this.preferenceStore.nanColorHex).getAlpha() === 0));
        } catch (error) {
            // Tell the user, and still reject for the scripting interface.
            AppToaster.show(ErrorToast(`Failed to export the image as ${formatName}: ${error instanceof Error ? error.message : error}`));
            throw error;
        } finally {
            this.setIsExportingImage(false);
            // Return the view to the screen resolution. The layers reset the ratio
            // only when they redraw, and nothing may redraw after a long encode.
            this.resetImageRatio();
        }
    };

    exportImage = (imageRatio: number) =>
        this.runImageExport(imageRatio, "PNG", async backgroundColor => {
            const canvas = this.composeImageView(backgroundColor);
            if (!canvas) throw new Error("Could not create the PNG canvas.");
            const filename = this.getExportFilename("png");
            const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, "image/png"));
            if (!blob) throw new Error("Could not encode the PNG. Try a lower resolution.");
            downloadBlob(blob, filename);
        });

    private exportVectorImage = (imageRatio: number, format: VectorGraphicFormat) =>
        this.runImageExport(imageRatio, format === VectorGraphicFormat.SVG ? "SVG" : "PDF", async backgroundColor => {
            const {getImageViewSvg} = await import("utilities/export/imageViewSvgExport");
            const svgDoc = getImageViewSvg(backgroundColor, format === VectorGraphicFormat.PDF);
            if (!svgDoc) return;
            const filename = this.getExportFilename(format);
            if (format === VectorGraphicFormat.SVG) downloadSvg(svgDoc, filename);
            else {
                const {downloadPdf} = await import("utilities/export/pdfExport");
                await downloadPdf(svgDoc, filename);
            }
        });

    exportSvgImage = (imageRatio: number = 1) => this.exportVectorImage(imageRatio, VectorGraphicFormat.SVG);

    exportPdfImage = (imageRatio: number = 1) => this.exportVectorImage(imageRatio, VectorGraphicFormat.PDF);

    updateLayerPixelRatio = layerRef => {
        const layer = layerRef?.current;
        const canvas = layer?.getCanvas();
        if (canvas && canvas.pixelRatio !== this.pixelRatio) {
            // Resizing the canvas clears it. Redraw the layer, as its shapes may
            // not change, such as when an export returns to the screen resolution.
            canvas.setPixelRatio(this.pixelRatio);
            layer.batchDraw();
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
        } else if (this.imageRatio === 1 && !this.isImageViewTooLarge) {
            this.setIsImageViewTooLarge(true);
            // An export shows the message itself.
            if (!this.isExportingImage) {
                AppToaster.show(WarningToast(IMAGE_VIEW_TOO_LARGE));
            }
        }
    };

    @action setIsImageViewTooLarge = (isTooLarge: boolean) => {
        this.isImageViewTooLarge = isTooLarge;
    };

    /**
     * Returns the image view as the viewer shows it.
     *
     * @throws An error when the browser cannot draw or encode an image view of this size.
     */
    private composeImageView(backgroundColor: string): HTMLCanvasElement | undefined {
        if (!this.activeFrame) {
            return undefined;
        }
        if (!(this.fullViewWidth * this.pixelRatio >= 1 && this.fullViewHeight * this.pixelRatio >= 1)) {
            throw new Error("The image view is empty");
        }
        if (this.isImageViewTooLarge) {
            throw new Error(IMAGE_VIEW_TOO_LARGE);
        }
        return getImageViewCanvas(backgroundColor) ?? undefined;
    }

    getImageDataUrl = (backgroundColor: string) => {
        const url = this.composeImageView(backgroundColor)?.toDataURL();
        // The browser gives an empty image when a canvas is too large.
        if (url === "data:,") {
            throw new Error(IMAGE_VIEW_TOO_LARGE);
        }
        return url ?? null;
    };

    delay(time: number) {
        return new Promise(resolve => {
            setTimeout(resolve, time);
        });
    }

    /** The images whose contours the view waits for: the shown ones, and those that are matched to them, which can be on another page. */
    @computed private get contourSources(): FrameStore[] {
        return this.channelMapStore.isChannelMapEnabled ? this.channelMapStore.contourFrames : this.withMatchedSources(this.contourFrames);
    }

    /** The same for the vector overlays */
    @computed private get vectorOverlaySources(): FrameStore[] {
        return this.channelMapStore.isChannelMapEnabled ? this.channelMapStore.vectorOverlayFrames : this.withMatchedSources(this.vectorOverlayFrames);
    }

    private withMatchedSources(sources: Map<FrameStore, FrameStore[]>): FrameStore[] {
        return [...new Set([...this.imageViewConfigStore.visibleFrames, ...[...sources.values()].flat()])];
    }

    /**
     * Returns what the image view still waits for. It has drawn everything when the list is empty and the canvas is still, which
     * `waitForImageData` waits for. This is the last of three steps, after `isChosenPlaneShown` and `isRangeKnown` of an image. The list has "tiles", "channel", "axisPositions", "contours", "vectorOverlay", "catalogs" or "pvPreview".
     * "channel" means that an image does not show the plane that it is set to. Its tiles may not have been asked for yet.
     * For a channel map, it means that the clip range of the new page is not known yet.
     */
    @computed get pendingDrawing(): string[] {
        const frames = this.imageViewConfigStore.visibleFrames;
        const {isChannelMapEnabled} = this.channelMapStore;
        const isPending = (progress: number | undefined) => progress !== undefined && progress >= 0 && progress < 1;
        const pending: string[] = [];
        if (this.tileService.remainingTiles > 0) {
            pending.push("tiles");
        }
        // A channel map shows other channels, and an animation follows its own.
        const isChannelKnown = !isChannelMapEnabled && !this.animatorStore.isAnimationActive;
        if (isChannelKnown && frames.some(frame => this.isImageAvailable(frame) && !frame.isChosenPlaneShown)) {
            pending.push("channel");
        }
        if (this.channelMapStore.isWaitingForRange || (isChannelMapEnabled && this.channelMapStore.mappedFrames.some(({pixelChanges}) => pixelChanges.isDue("masks")))) {
            pending.push("channel");
        }
        const changing = (isChannelMapEnabled ? this.channelMapStore.mappedFrames : frames).filter(frame => frame.isChangingPixels);
        if (changing.some(({pixelChanges}) => pixelChanges.isDue("axisPositions"))) {
            pending.push("axisPositions");
        }
        // The lines of an animation are not of the plane that the image is set to.
        const {isAnimationActive} = this.animatorStore;
        if (this.contourSources.some(frame => (isAnimationActive ? isPending(frame.contourProgress) : frame.isWaitingForContours))) {
            pending.push("contours");
        }
        if (this.vectorOverlaySources.some(frame => (isAnimationActive ? isPending(frame.vectorOverlayStore.progress) : frame.isWaitingForVectorOverlay))) {
            pending.push("vectorOverlay");
        }
        if (this.catalogStore.isLoadingShownCatalog) {
            pending.push("catalogs");
        }
        if (Array.from(this.widgetsStore.pvGeneratorWidgets.values()).some(generator => generator.isPreviewUpdating)) {
            pending.push("pvPreview");
        }
        return pending;
    }

    /**
     * Waits until the image view has drawn everything, and then until the canvas no longer redraws.
     *
     * @param timeoutMs - the longest wait in all. The wait for the canvas takes at least 1 s of it, because the canvas counts as drawn
     * only after 500 ms without a redraw.
     * @param signal - ends the wait early. The result then means nothing.
     * @returns what the view still waited for when the time ran out, or an empty list. The list has "canvas" when the canvas kept
     * redrawing, such as during an animation. A move of an image during the wait for the canvas can ask for more tiles, so that is checked again.
     */
    waitForImageData = async (timeoutMs: number = 60000, signal?: AbortSignal): Promise<string[]> => {
        const end = performance.now() + timeoutMs;
        // The view asks for tiles at most every 100 ms, so a change can take that long to ask for its tiles.
        await this.delay(200);
        let pending: string[] = [];
        do {
            try {
                await when(() => !this.pendingDrawing.length, {timeout: Math.max(end - performance.now() - CANVAS_MIN_WAIT_MS, 0), signal});
            } catch {
                pending = [...this.pendingDrawing];
            }
            this.setIsCanvasUpdated(false);
            this.setCanvasUpdated();
            try {
                await when(() => this.isCanvasUpdated, {timeout: Math.max(end - performance.now(), CANVAS_MIN_WAIT_MS), signal});
            } catch {
                pending.push("canvas");
            }
        } while (this.pendingDrawing.length && !pending.length && !signal?.aborted);
        return pending;
    };

    /** Changes whenever more image data arrives for an export. */
    private exportDataProgress = (): string => {
        const contours = this.contourSources.map(frame => frame.contourProgress);
        const vectorOverlays = this.vectorOverlaySources.map(frame => frame.vectorOverlayStore.progress);
        return [this.tileService.remainingTiles, ...contours, ...vectorOverlays, ...this.pendingDrawing].join();
    };

    /** Waits until the image view has all its data. Rejects when no more data arrives for EXPORT_DATA_STALL_TIMEOUT. */
    private waitForPendingDrawing = async () => {
        const ready = when(() => !this.pendingDrawing.length);
        // A stall cancels the wait, which rejects it; the stall error is the one to report.
        ready.catch(() => {});
        let timer: ReturnType<typeof setTimeout> | undefined;
        let rejectStall: (error: Error) => void = () => {};
        const stalled = new Promise<never>((_, reject) => {
            rejectStall = reject;
        });
        const restartTimer = () => {
            clearTimeout(timer);
            timer = setTimeout(() => {
                const missing = this.pendingDrawing.map(item => PENDING_DRAWING_NAMES[item] ?? item).join(", ");
                rejectStall(new Error(`no image data arrived for ${EXPORT_DATA_STALL_TIMEOUT / 1000} s. Still missing: ${missing}.`));
            }, EXPORT_DATA_STALL_TIMEOUT);
        };
        restartTimer();
        const disposeProgress = reaction(this.exportDataProgress, restartTimer);
        try {
            await Promise.race([ready, stalled]);
        } finally {
            clearTimeout(timer);
            disposeProgress();
            ready.cancel();
        }
    };

    /** Waits until the image view has drawn everything for an export of the user. A slow server has as much time as it needs, while its data arrives. */
    waitForExportData = async () => {
        // Allow pending commands to request data, then wait for the last canvas redraw.
        await this.delay(500);
        do {
            await this.waitForPendingDrawing();
            this.setIsCanvasUpdated(false);
            this.setCanvasUpdated();
            await when(() => this.isCanvasUpdated);
        } while (this.pendingDrawing.length);
    };

    setCanvasUpdated = () => {
        clearTimeout(this.canvasUpdatedTimer);
        this.canvasUpdatedTimer = undefined;
        this.canvasUpdatedTimer = setTimeout(() => this.setIsCanvasUpdated(true), EXPORT_IMAGE_DELAY);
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
}
