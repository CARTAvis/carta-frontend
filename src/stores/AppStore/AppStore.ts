import {Colors, type OptionProps} from "@blueprintjs/core";
import * as AST from "ast_wrapper";
import axios from "axios";
import * as CARTACompute from "carta_computation";
import {CARTA} from "carta-protobuf";
import * as _ from "lodash";
import Long from "long";
import {action, autorun, computed, flow, makeObservable, observable, ObservableMap, reaction, when} from "mobx";
import * as Path from "path-browserify";
import * as Semver from "semver";

import {getImageViewCanvas, PvGeneratorComponent} from "components";
import {AppToaster, ErrorToast, SuccessToast, WarningToast} from "components/Shared";
import {
    AnimationMode,
    BrowserMode,
    CatalogOverlay,
    CatalogType,
    CatalogUpdateMode,
    ConnectionStatus,
    DialogId,
    ImageType,
    ImageViewLayer,
    PreferenceKeys,
    RegionGroupType,
    RegionId as RegionIdType,
    SpectralType,
    SystemType,
    TelemetryAction,
    WCSMatchingType
} from "enums";
import * as Enums from "enums";
import {
    CARTA_INFO,
    type CatalogInfo,
    COMPUTED_POLARIZATIONS,
    type FileId,
    FloatingObjzIndexManager,
    type FrameView,
    type ImageItem,
    type ImageViewItem,
    NONLINEAR_SPECTRAL_AXIS_MESSAGE,
    NONLINEAR_SPECTRAL_AXIS_UNSUPPORTED_MOMENTS,
    type Point2D,
    PresetLayout,
    type RegionId,
    Theme,
    type TileCoordinate,
    ToFileListFilterMode,
    type Workspace,
    type WorkspaceFile
} from "models";
import {ApiService, BackendService, ScriptingService, TelemetryService, TileService, type TileStreamDetails} from "services";
import {
    AlertStore,
    AnimatorStore,
    type CatalogDisplayStore,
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
    RegionGroupStore,
    SnippetStore,
    SpatialProfileStore,
    SpectralProfileStore,
    TimeSeriesStore,
    WidgetsStore
} from "stores";
import {type CompassAnnotationStore, CURSOR_REGION_ID, type FrameInfo, FrameStore, getWorkspaceAnnotationStyles, type PointAnnotationStore, type RegionStore, type RulerAnnotationStore, type TextAnnotationStore} from "stores/Frame";
import {HistogramWidgetStore, type PvGeneratorWidgetStore, SpatialProfileWidgetStore, SpectralProfileWidgetStore, StatsWidgetStore, StokesAnalysisWidgetStore} from "stores/Widgets";
import {
    CatalogAxisEligibility,
    Distinct,
    exportScreenshot,
    getColorForTheme,
    getExportFileName,
    getPasteRegionOffset,
    GetRequiredTiles,
    mapToObject,
    markAsScriptingMap,
    offsetPointsToAvoidCollision,
    pixelToFluxDensityUnit,
    ProtobufProcessing,
    type RegionClipboardData,
    type RegionClipboardItem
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
            frame.zoomLevel = workspaceZoom.zoomLevel;
        }
    }
    if (zoomFrame.isAxisZoomable && (workspaceZoom.zoomAxis === "x" || workspaceZoom.zoomAxis === "y")) {
        zoomFrame.setZoomAxis(workspaceZoom.zoomAxis);
    }
}

function scaleFrameZoom(frame: FrameStore, imageRatioScale: number) {
    const zoom = scaleZoomForImageRatio(frame, imageRatioScale);
    if (frame.isAxisZoomable) {
        frame.setAxisZoom(zoom.x, zoom.y);
    } else {
        frame.setZoom(zoom.x, true);
    }
}

/** The two columns currently plotted on the image overlay, or undefined when either slot is empty. */
function getPlottedOverlayColumns(catalogDisplayStore: CatalogDisplayStore | undefined): [string, string] | undefined {
    const xColumn = catalogDisplayStore?.xAxis;
    const yColumn = catalogDisplayStore?.yAxis;
    if (!xColumn || !yColumn || xColumn === CatalogOverlay.NONE || yColumn === CatalogOverlay.NONE) {
        return undefined;
    }
    return [xColumn, yColumn];
}

export class AppStore {
    public static readonly MAX_CURVES = 10;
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
    @observable regionHistograms: Map<number, ObservableMap<number, ObservableMap<number, CARTA.RegionHistogramData.$Properties>>> = new Map();
    @observable regionClipboard: RegionClipboardData | null = null;
    @observable private regionGroups: ObservableMap<string, RegionGroupStore> = new ObservableMap();
    @observable regionGroupManagerSelectedId: string | undefined = undefined;
    private regionGroupIdCounter = 1;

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
    @observable private devicePixelRatio: number = devicePixelRatio;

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
        this.fullViewWidth = w;
        this.fullViewHeight = h;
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

    @flow.bound
    *loadDefaultFiles() {
        const url = new URL(window.location.href);
        const folderSearchParam = url.searchParams.get("folder");
        const workspaceKeyParam = url.searchParams.get("key");
        const workspaceNameParam = url.searchParams.get("workspace");
        const hasWorkspaceParam = workspaceKeyParam || workspaceNameParam;

        // Load workspace first if it exists
        if (hasWorkspaceParam) {
            const workspaceName = workspaceKeyParam ?? workspaceNameParam;
            if (workspaceName) {
                try {
                    yield this.loadWorkspace(workspaceName, !!workspaceKeyParam);
                } catch (err) {
                    console.error(err);
                }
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
                for (const file of fileList) {
                    yield this.loadFile(folderSearchParam ?? "", file, "", false);
                }
                this.setLoadingMultipleFiles(false);
            } else if (this.preferenceStore.shouldAutoLaunch && !hasWorkspaceParam) {
                if (folderSearchParam) {
                    this.fileBrowserStore.setStartingDirectory(folderSearchParam);
                }
                this.fileBrowserStore.showFileBrowser(BrowserMode.File);
            }
        } catch (err) {
            console.error(err);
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
    @observable isFileSaving: boolean = false;
    @observable isResumingSession: boolean = false;
    @observable isLoadingWorkspace: boolean = false;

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

    @computed get regionGroupStores(): RegionGroupStore[] {
        return Array.from(this.regionGroups.values());
    }

    @computed get isCurveLimitReached(): boolean {
        return this.regionGroupStores.filter(group => group.regionGroupType === RegionGroupType.TIME_SERIES || group.regionGroupType === RegionGroupType.REGION_SERIES).length >= AppStore.MAX_CURVES;
    }

    @action createRegionGroup = (type: RegionGroupType = RegionGroupType.TIME_SERIES): RegionGroupStore | undefined => {
        if ((type === RegionGroupType.TIME_SERIES || type === RegionGroupType.REGION_SERIES) && this.isCurveLimitReached) {
            return undefined;
        }

        const index = this.regionGroupIdCounter++;
        const regionGroupId = `region-group-${index}`;

        const regionGroup = new RegionGroupStore(regionGroupId, `Region Group ${index}`, type);
        this.regionGroups.set(regionGroupId, regionGroup);
        return regionGroup;
    };

    syncRegionSeriesGroup = (group: RegionGroupStore): void => {
        const frame = this.getFrame(group.regionSeriesFrameId ?? NaN);
        if (!frame) {
            group.setRegionSeriesFrame(undefined);
            return;
        }

        group.syncRegionSeriesFrame(
            {
                frameId: frame.id,
                stokes: frame.requiredStokes,
                regionIds: frame.regionSet.editableRegionsList.filter(region => region.isClosedRegion).map(region => region.regionId),
                regionSumUnit: frame.headerUnit ?? "",
                regionFluxDensityUnit: pixelToFluxDensityUnit(frame.headerUnit ?? "")
            },
            (frameId, regionId, stokes) => {
                const statistics = this.regionStats?.get(frameId)?.get(regionId)?.get(stokes)?.statistics;
                return {
                    regionSum: statistics?.find(stat => stat.statsType === CARTA.StatsType.Sum)?.value ?? undefined,
                    regionFluxDensity: statistics?.find(stat => stat.statsType === CARTA.StatsType.FluxDensity)?.value ?? undefined,
                    regionMean: statistics?.find(stat => stat.statsType === CARTA.StatsType.Mean)?.value ?? undefined,
                    regionMax: statistics?.find(stat => stat.statsType === CARTA.StatsType.Max)?.value ?? undefined
                };
            }
        );
    };

    @action deleteRegionGroup = (regionGroupId: string): void => {
        this.regionGroups.get(regionGroupId)?.clear();
        this.regionGroups.delete(regionGroupId);
        if (this.regionGroupManagerSelectedId === regionGroupId) {
            this.regionGroupManagerSelectedId = this.regionGroupStores[0]?.regionGroupId;
        }
    };

    @action setRegionGroupManagerSelectedId = (regionGroupId?: string): void => {
        this.regionGroupManagerSelectedId = regionGroupId;
    };

    @computed get isOpenFileDisabled(): boolean {
        return this.backendService?.connectionStatus !== ConnectionStatus.ACTIVE || this.isFileLoading;
    }

    @computed get isAppendFileDisabled(): boolean {
        return this.isOpenFileDisabled || !this.activeFrame;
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

    @computed get catalogNextFileId(): number {
        let id = 1;
        const currentCatalogIds = Array.from(this.catalogStore.catalogProfileStores.keys());
        while (currentCatalogIds?.includes(id) && currentCatalogIds.length) {
            id += 1;
        }
        return id;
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
     * @param isGenerated - Whether the frame is a generated in-memory image. Used for the telemetry message.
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
        // init image associated catalog
        this.catalogStore.updateImageAssociatedCatalogId(newFrame.frameInfo.fileId, []);

        // Set animation mode to frame if the new image is 2D, or to channel if the image is 3D and there are no other frames
        if (newFrame.frameInfo.fileInfoExtended.depth <= 1 && newFrame.frameInfo.fileInfoExtended.stokes <= 1) {
            this.animatorStore.setAnimationMode(AnimationMode.FRAME);
        } else if (newFrame.frameInfo.fileInfoExtended.depth > 1) {
            this.animatorStore.setAnimationMode(AnimationMode.CHANNEL);
        } else if (newFrame.frameInfo.fileInfoExtended.stokes > 1) {
            this.animatorStore.setAnimationMode(AnimationMode.STOKES);
        }

        if (this.frames.length > 1) {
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

        if (shouldUpdateStartingDirectory) {
            this.fileBrowserStore.saveStartingDirectory(newFrame.frameInfo.directory);
        }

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
            this.updateActiveImageByFrame(newFrame);
        }

        return newFrame;
    };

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
        this.startFileLoading();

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
            const ack = yield this.backendService.loadFile(path, filename, hdu, this.fileCounter, isImageArithmetic);
            this.fileCounter++;
            if (!this.addFrame(ack, path, isImageArithmetic, hdu, false, shouldSetAsActive, shouldUpdateStartingDirectory)) {
                AppToaster.show({icon: "warning-sign", message: "Load file failed.", intent: "danger", timeout: 3000});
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
            this.alertStore.showAlert(`Error loading file: ${err}`);
            this.endFileLoading();
            throw err;
        }
    }

    /**
     * Loads a file by HiPS data queries and adds it as a frame.
     * @param remoteRequest - Parameters for the query.
     * @returns The added frame.
     * @throws If there is an error loading the file.
     */
    @flow.bound *loadRemoteFile(remoteRequest: CARTA.RemoteFileRequest.$Properties) {
        try {
            remoteRequest.fileId = this.fileCounter;
            this.fileCounter++;
            const ack: CARTA.RemoteFileResponse.$Properties = yield this.backendService.requestRemoteFile(remoteRequest);
            if (!ack.success || !ack.openFileAck) {
                AppToaster.show({icon: "warning-sign", message: `HiPS data query failed: ${ack.message}`, intent: "danger", timeout: 3000});
            }
            if (ack.openFileAck && !this.addFrame(ack.openFileAck, "", false, "", true, true, false)) {
                AppToaster.show({icon: "warning-sign", message: "HiPS data query failed: Load file failed.", intent: "danger", timeout: 3000});
            }
            this.dialogStore.hideDialog(DialogId.OnlineDataQuery);
            WidgetsStore.resetWidgetPlotXYBounds(this.widgetsStore.spatialProfileWidgets);
            WidgetsStore.resetWidgetPlotXYBounds(this.widgetsStore.spectralProfileWidgets);
            WidgetsStore.resetWidgetPlotXYBounds(this.widgetsStore.stokesAnalysisWidgets);
            // Ensure loading finishes before next file is added
            yield this.delay(10);
            return ack.openFileAck?.fileId && this.getFrame(ack.openFileAck.fileId);
        } catch (err) {
            this.alertStore.showAlert(`HiPS data query failed: ${err}`);
            throw err;
        }
    }

    loadConcatStokes = async (stokesFiles: CARTA.StokesFile.$Properties[], directory: string, hdu: string) => {
        this.startFileLoading();
        try {
            const ack = await this.backendService.loadStokeFiles(stokesFiles, this.fileCounter, CARTA.RenderMode.RASTER);
            this.fileCounter++;
            if (ack.openFileAck && !this.addFrame(ack.openFileAck, directory, false, hdu)) {
                AppToaster.show({icon: "warning-sign", message: "Load file failed.", intent: "danger", timeout: 3000});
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
            this.alertStore.showAlert(`Error loading files: ${err}`);
            this.endFileLoading();
            throw err;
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
            const isRemovedFrameLastFrame = this.frames[this.frames.length - 1].frameInfo.fileId === fileId;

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
                this.cleanRegionSeriesGroupsForFrame(fileId);
                frame.clearSpatialReference();
                frame.clearSpectralReference();
                frame.clearContours(false);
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

                if (!this.frames?.length) {
                    this.activeWorkspace = undefined;

                    const colorBlendingImages = this.imageViewConfigStore?.colorBlendingImages.slice();
                    for (const colorBlendingImage of colorBlendingImages) {
                        this.imageViewConfigStore?.removeColorBlending(colorBlendingImage);
                    }
                } else {
                    // update overlay defaults from the last frame
                    if (isRemovedFrameLastFrame) {
                        this.overlaySettings.setDefaultsFromFrame(this.frames[this.frames.length - 1]);
                    }
                }

                this.setTimeSeriesMember(frame, false);

                // TODO: check this
                this.tileService.handleFileClosed(fileId);
                // Clean up if frame has associated catalog files
                if (this.catalogNum) {
                    CatalogStore.Instance.closeAssociatedCatalog(fileId);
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
        this.clearSpatialReference();
        this.clearRasterScalingReference();
        this.activeWorkspace = undefined;
        if (this.backendService.closeFile(-1)) {
            this.regionGroupStores.filter(group => group.regionGroupType === RegionGroupType.REGION_SERIES).forEach(group => this.deleteRegionGroup(group.regionGroupId));
            this.setActiveImage(null);
            this.tileService.clearCompressedCache(-1);
            this.previewFrames.forEach((previewFrameStore, previewFrameId) => {
                this.removePreviewFrame(previewFrameId);
            });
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
                    CatalogStore.Instance.closeAssociatedCatalog(fileId);
                }
            });
            this.imageViewConfigStore.removeAllImages();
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
    *appendCatalog(directory: string, file: string, previewDataSize: number) {
        if (!this.activeFrame) {
            AppToaster.show(ErrorToast("Please load the image file"));
            throw new Error("No image file");
        }
        this.startFileLoading();

        const frame = this.activeFrame;
        const fileId = this.catalogNextFileId;

        try {
            const ack = yield this.backendService.loadCatalogFile(directory, file, fileId, previewDataSize);
            this.endFileLoading();
            if (frame && ack.success && ack.dataSize) {
                const catalogInfo: CatalogInfo = {fileId, directory, fileInfo: ack.fileInfo, dataSize: ack.dataSize};
                const columnData = ProtobufProcessing.processCatalogData(ack.previewData);
                const catalogComponentId = this.updateCatalogProfile(fileId, frame, catalogInfo);
                if (catalogComponentId) {
                    TelemetryService.Instance.addTelemetryEntry(TelemetryAction.CatalogLoading, {column: ack.headers.length, row: ack.dataSize, remote: false});
                    this.catalogStore.addCatalog(fileId, ack.dataSize);
                    this.fileBrowserStore.hideFileBrowser();
                    const catalogProfileStore = new CatalogProfileStore(catalogInfo, ack.headers, columnData, CatalogType.FILE);
                    this.catalogStore.catalogProfileStores.set(fileId, catalogProfileStore);
                    this.catalogStore.validateCatalogPlotColumns(fileId);
                    return fileId;
                } else {
                    throw new Error("No catalog widget");
                }
            } else {
                throw new Error("No catalog file loaded");
            }
        } catch (err) {
            console.error(err);
            this.alertStore.showAlert(`Error loading catalogs: ${err}`);
            this.endFileLoading();
            throw err;
        }
    }

    @action updateCatalogProfile = (fileId: number, frame: FrameStore, catalogInfo?: Pick<CatalogInfo, "directory" | "fileInfo">): string | undefined => {
        // update image associated catalog file
        let associatedCatalogFiles: number[] = [];
        const catalogStore = CatalogStore.Instance;
        this.widgetsStore.bindPendingCatalogWidgets(fileId, catalogInfo);
        const currentAssociatedCatalogFile = catalogStore.imageAssociatedCatalogId.get(frame.frameInfo.fileId);
        if (currentAssociatedCatalogFile?.length) {
            associatedCatalogFiles = currentAssociatedCatalogFile;
        } else {
            // new image append
            this.widgetsStore.resetCatalogWidgetSelections([fileId]);
        }
        associatedCatalogFiles.push(fileId);
        if (AppStore.Instance.activeFrame) {
            catalogStore.updateImageAssociatedCatalogId(AppStore.Instance.activeFrame.frameInfo.fileId, associatedCatalogFiles);
        }

        catalogStore.getOrCreateCatalogDisplayStore(fileId);
        catalogStore.bindPendingCatalogPlots(fileId, catalogInfo);
        return this.widgetsStore.updateCatalogWidgetSelection(fileId) ?? this.widgetsStore.createFloatingCatalogWidget(fileId);
    };

    @action removeCatalog(fileId: number, catalogComponentId?: string) {
        if (fileId > -1 && this.backendService.closeCatalogFile(fileId)) {
            const catalogStore = CatalogStore.Instance;
            // close all associated catalog plots widgets
            catalogStore.clearCatalogPlotsByFileId(fileId);
            // remove catalog overlay display store
            catalogStore.removeCatalogDisplayStore(fileId);
            // remove overlay
            catalogStore.removeCatalog(fileId, catalogComponentId);
            // remove profile store
            catalogStore.catalogProfileStores.delete(fileId);

            if (!this.activeFrame) {
                return;
            }
        }
    }

    @action sendCatalogFilter(catalogFilter: CARTA.CatalogFilterRequest.$Properties): number | false {
        if (!this.activeFrame) {
            return false;
        }
        const requestId = this.backendService.setCatalogFilterRequest(catalogFilter);
        if (typeof requestId === "number" && catalogFilter.fileId !== null && catalogFilter.fileId !== undefined) {
            this.catalogStore.registerCatalogRequest(catalogFilter.fileId, requestId);
        }
        return requestId;
    }

    /** Request catalog columns needed by a display config restored before the preview contained them. */
    @action requestCatalogColumns = (catalogFileId: number, columnNames: string[]): number | false => {
        const profileStore = this.catalogStore.catalogProfileStores.get(catalogFileId);
        if (!profileStore?.isFileBasedCatalog || profileStore.isLoadingOntoImage) {
            return false;
        }

        const previousUpdateMode = profileStore.updateMode;
        const isOriginalUpdateColumnMode = profileStore.isUpdateColumnMode;
        const isOriginalLoadingData = profileStore.isLoadingData;

        // Hidden config columns must be displayed temporarily so the backend includes their data;
        // this intentionally changes the table's displayed-column selection during restoration.
        columnNames.forEach(columnName => profileStore.setHeaderDisplay(true, columnName));
        profileStore.setUpdateMode(CatalogUpdateMode.TableUpdate);
        profileStore.setIsUpdateColumn(true);

        const filter = profileStore.updateRequestDataSize;
        const displayStore = this.catalogStore.getCatalogDisplayStore(catalogFileId);
        if (filter.imageBounds) {
            filter.imageBounds.xColumnName = displayStore?.xAxis ?? CatalogOverlay.NONE;
            filter.imageBounds.yColumnName = displayStore?.yAxis ?? CatalogOverlay.NONE;
        }
        filter.fileId = catalogFileId;
        filter.filterConfigs = profileStore.getUserFilters();
        filter.columnIndices = profileStore.displayedColumnHeaders.map(column => column.columnIndex);
        const requestId = this.sendCatalogFilter(filter);
        if (requestId === false) {
            profileStore.setIsUpdateColumn(isOriginalUpdateColumnMode);
            profileStore.setUpdateMode(previousUpdateMode);
            profileStore.setLoadingDataStatus(isOriginalLoadingData);
            return false;
        }

        profileStore.resetFilterRequest();
        return requestId;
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

    @action requestCubeHistogram = (fileId: number = -1) => {
        const frame = this.getFrame(fileId);
        if (frame && frame.renderConfig.cubeHistogramProgress < 1.0) {
            this.backendService.setHistogramRequirements({fileId: frame.frameInfo.fileId, regionId: -2, histograms: [{channel: -2, fixedNumBins: false, numBins: -1, fixedBounds: false, bounds: {min: 0, max: 0}}]});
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

    @flow.bound
    *requestMoment(message: CARTA.MomentRequest.$Properties, frame: FrameStore) {
        if (!message || !frame) {
            return;
        }
        if (frame.isSpectralAxisNonlinear && message.moments?.some(momentType => NONLINEAR_SPECTRAL_AXIS_UNSUPPORTED_MOMENTS.includes(momentType))) {
            throw new Error(NONLINEAR_SPECTRAL_AXIS_MESSAGE);
        }

        this.startFileLoading();
        // clear previously generated moment images under this frame if keep is false
        if (!message.keep) {
            if (frame.momentImages && frame.momentImages.length > 0) {
                frame.momentImages.forEach(momentFrame => this.closeFile(momentFrame));
            }

            frame.removeMomentImage();
        }

        this.restartTaskProgress();

        try {
            const ack = yield this.backendService.requestMoment(message);
            if (!ack.cancel && ack.openFileAcks) {
                for (const openFileAck of ack.openFileAcks) {
                    if (this.addFrame(CARTA.OpenFileAck.create(openFileAck), this.fileBrowserStore.startingDirectory ?? "", false, "", true)) {
                        this.fileCounter++;
                        const newMomentImage = this.frames.find(f => f.frameInfo.fileId === openFileAck.fileId);
                        if (!newMomentImage) {
                            continue;
                        }
                        frame.addMomentImage(newMomentImage);
                        if (frame === this.spatialReference && this.shouldMatchMoment) {
                            newMomentImage.setSpatialReference(this.spatialReference);
                        }
                    } else {
                        AppToaster.show({icon: "warning-sign", message: "Load file failed.", intent: "danger", timeout: 3000});
                    }
                }
            }
            frame.resetMomentRequestState();
            this.endFileLoading();
        } catch (err) {
            frame.resetMomentRequestState();
            this.endFileLoading();
            console.error(err);
        }
    }

    @action cancelRequestingMoment = (fileId: number = -1) => {
        const frame = this.getFrame(fileId);
        if (frame && frame.requestingMomentsProgress < 1.0) {
            this.backendService.cancelRequestingMoment(fileId);
        }
    };

    @flow.bound
    *requestPV(message: CARTA.PvRequest.$Properties, frame: FrameStore, shouldKeepExisting: boolean) {
        if (!message || !frame) {
            return;
        }
        if (frame.isSpectralAxisNonlinear) {
            throw new Error(NONLINEAR_SPECTRAL_AXIS_MESSAGE);
        }

        this.startFileLoading();
        // clear previously generated moment images under this frame
        if (!shouldKeepExisting) {
            if (frame.pvImages) {
                frame.pvImages.forEach(pvImage => this.closeFile(pvImage));
            }
            frame.removePvImage();
        }

        this.restartTaskProgress();

        try {
            const ack = yield this.backendService.requestPV(message);
            if (!ack.cancel && ack.openFileAck) {
                if (this.addFrame(CARTA.OpenFileAck.create(ack.openFileAck), this.fileBrowserStore.startingDirectory ?? "", false, "", true)) {
                    this.fileCounter++;
                    const newPVImage = this.frames.find(f => f.frameInfo.fileId === ack.openFileAck.fileId);
                    if (newPVImage) {
                        frame.addPvImage(newPVImage);
                    }
                } else {
                    AppToaster.show({icon: "warning-sign", message: "Load file failed.", intent: "danger", timeout: 3000});
                }
            }
            frame.resetPvRequestState();
            frame.setIsRequestPVCancelling(false);
            this.endFileLoading();
        } catch (err) {
            frame.resetPvRequestState();
            frame.setIsRequestPVCancelling(false);
            this.endFileLoading();
            console.error(err);
            AppToaster.show(ErrorToast(err));
        }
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
                        const newFrame = this.addPreviewFrame(ack.previewData, this.fileBrowserStore.startingDirectory ?? "$BASE", "", message.fileId ?? undefined, pvGeneratorWidgetStore);
                        pvGeneratorWidgetStore.setPreviewFrame(newFrame ?? null);
                        pvGeneratorWidgetStore.setPvCutRegionId(message.regionId ?? null);
                        WidgetsStore.Instance.createFloatingSettingsWidget("PV Preview Viewer", id, PvGeneratorComponent.WidgetConfig.type);
                        pvGeneratorWidgetStore.onResizePreviewWidget(PvGeneratorComponent.WidgetConfig.defaultWidth, PvGeneratorComponent.WidgetConfig.defaultHeight);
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
            if (previewId && this.backendService.stopPvPreview(previewId)) {
                frame.resetPvRequestState();
            }
        }
    };

    @flow.bound
    *requestFitting(message: CARTA.FittingRequest.$Properties) {
        if (!message) {
            return;
        }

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

        try {
            const ack = yield this.backendService.requestFitting(message);
            if (ack.success) {
                this.imageFittingStore.setResultString(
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
                    if (this.addFrame(CARTA.OpenFileAck.create(ack.modelImage), this.fileBrowserStore.startingDirectory ?? "", false, "", true)) {
                        this.fileCounter++;
                        const newModelFrame = this.getFrame(ack.modelImage.fileId);
                        if (newModelFrame) {
                            frame?.addFittingModelImage(newModelFrame);
                            if (this.spatialReference && frame === this.spatialReference) {
                                newModelFrame.setSpatialReference(this.spatialReference);
                            }
                        }
                    } else {
                        AppToaster.show({icon: "warning-sign", message: "Load model image failed.", intent: "danger", timeout: 3000});
                    }
                }
                if (ack.residualImage) {
                    if (this.addFrame(CARTA.OpenFileAck.create(ack.residualImage), this.fileBrowserStore.startingDirectory ?? "", false, "", true)) {
                        this.fileCounter++;
                        const newResidualFrame = this.getFrame(ack.residualImage.fileId);
                        if (newResidualFrame) {
                            frame?.addFittingResidualImage(newResidualFrame);
                            if (this.spatialReference && frame === this.spatialReference) {
                                newResidualFrame.setSpatialReference(this.spatialReference);
                            }
                        }
                    } else {
                        AppToaster.show({icon: "warning-sign", message: "Load residual image failed.", intent: "danger", timeout: 3000});
                    }
                }
            }
            if (message.initialValues?.length && ack.resultValues?.length < message.initialValues.length) {
                AppToaster.show(WarningToast(`Image fitting: generated initial values of ${ack.resultValues.length} component(s) instead of ${message.initialValues.length}.`));
            }
            if (ack.message) {
                AppToaster.show(WarningToast(`Image fitting: ${ack.message}.`));
            }
        } catch (err) {
            AppToaster.show(ErrorToast(`Image fitting failed: ${err}.`));
        }

        this.setActiveImageById(ImageType.FRAME, message.fileId ?? -1);
        if (message.createModelImage || message.createResidualImage) {
            this.endFileLoading();
        }
        this.imageFittingStore.resetFittingState();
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

    public static readonly DEFAULT_STATS_TYPES = [
        CARTA.StatsType.NumPixels,
        CARTA.StatsType.Sum,
        CARTA.StatsType.FluxDensity,
        CARTA.StatsType.Mean,
        CARTA.StatsType.RMS,
        CARTA.StatsType.Sigma,
        CARTA.StatsType.SumSq,
        CARTA.StatsType.Min,
        CARTA.StatsType.Max,
        CARTA.StatsType.Extrema
    ];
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
                // If BUNIT = km/s, adopted compressionQuality is set to 32 regardless the preferences setup
                const bunitVariant = ["km/s", "km s-1", "km s^-1", "km.s-1"];
                const compressionQuality = frame.headerUnit && bunitVariant.includes(frame.headerUnit) ? Math.max(this.preferenceStore.imageCompressionQuality, 32) : this.preferenceStore.imageCompressionQuality;
                this.tileService.requestTiles(tiles, frame.frameInfo.fileId, frame.channel, frame.stokes, midPointTileCoords, compressionQuality, true);
            } else {
                this.tileService.updateHiddenFileChannels(frame.frameInfo.fileId, frame.channel, frame.stokes);
            }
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
        const isAnimating = this.animatorStore.isServerAnimationActive;
        if (isAnimating && !this.channelMapStore.isChannelMapEnabled) {
            this.backendService.addRequiredTiles(
                fileId,
                tiles.map(t => t.encode()),
                this.preferenceStore.animationCompressionQuality
            );
        } else if (!this.channelMapStore.isChannelMapEnabled) {
            // If BUNIT = km/s, adopted compressionQuality is set to 32 regardless the preferences setup
            const bunitVariant = ["km/s", "km s-1", "km s^-1", "km.s-1"];
            const compressionQuality = bunitVariant.includes(headerUnit) ? Math.max(this.preferenceStore.imageCompressionQuality, 32) : this.preferenceStore.imageCompressionQuality;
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
                await this.layoutStore.fetchLayouts();
                await this.snippetStore.fetchSnippets();

                this.tileService.setCache(this.preferenceStore.gpuTileCache, this.preferenceStore.systemTileCache);
                if (!this.layoutStore.applyLayout(this.preferenceStore.layout)) {
                    AlertStore.Instance.showAlert(`Applying preference layout "${this.preferenceStore.layout}" failed! Resetting preference layout to default.`);
                    this.layoutStore.applyLayout(PresetLayout.DEFAULT);
                    this.preferenceStore.setPreference(PreferenceKeys.LAYOUT, PresetLayout.DEFAULT);
                }
                await this.loadDefaultFiles();
                this.setCursorFrozen(this.preferenceStore.isCursorFrozen);
                this.updateASTColors();
                this.setSpectralMatchingType(this.preferenceStore.spectralMatchingType);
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

        autorun(() => {
            const frames = this.timeSeriesStore.elements.map(({frame, mjdUtc, isoUtc}) => ({
                frameId: frame.id,
                mjdUtc,
                isoUtc,
                stokes: frame.requiredStokes,
                regionIds: frame.regionSet.editableRegionsList.filter(region => region.isClosedRegion).map(region => region.regionId),
                regionSumUnit: frame.headerUnit ?? "",
                regionFluxDensityUnit: pixelToFluxDensityUnit(frame.headerUnit ?? "")
            }));
            if (!frames.length) {
                this.regionGroupStores.filter(group => group.regionGroupType === RegionGroupType.TIME_SERIES).forEach(group => this.deleteRegionGroup(group.regionGroupId));
            } else {
                this.regionGroupStores
                    .filter(group => group.regionGroupType === RegionGroupType.TIME_SERIES)
                    .forEach(group =>
                        group.syncTimeSeriesFrames(frames, (frameId, regionId, stokes) => {
                            const statistics = this.regionStats.get(frameId)?.get(regionId)?.get(stokes)?.statistics;
                            return {
                                regionSum: statistics?.find(stat => stat.statsType === CARTA.StatsType.Sum)?.value ?? undefined,
                                regionFluxDensity: statistics?.find(stat => stat.statsType === CARTA.StatsType.FluxDensity)?.value ?? undefined,
                                regionMean: statistics?.find(stat => stat.statsType === CARTA.StatsType.Mean)?.value ?? undefined,
                                regionMax: statistics?.find(stat => stat.statsType === CARTA.StatsType.Max)?.value ?? undefined
                            };
                        })
                    );
            }

            this.regionGroupStores.filter(group => group.regionGroupType === RegionGroupType.REGION_SERIES).forEach(this.syncRegionSeriesGroup);

            if (!this.regionGroups.size) {
                this.regionGroupIdCounter = 1;
            }
        });

        this.spatialProfiles = new Map<string, SpatialProfileStore>();
        this.spectralProfiles = new Map<FileId, ObservableMap<RegionId, SpectralProfileStore>>();
        this.regionStats = new Map<number, ObservableMap<number, ObservableMap<number, CARTA.RegionStatsData>>>();
        this.regionHistograms = new Map<number, ObservableMap<number, ObservableMap<number, CARTA.RegionHistogramData.$Properties>>>();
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
                if (this.preferenceStore.isLowBandwidthMode) {
                    throttledSetCursorLowBandwidth(this.hoveredFrame.frameInfo.fileId, pos);
                } else if (this.hoveredFrame.frameInfo.fileFeatureFlags & CARTA.FileFeatureFlags.ROTATED_DATASET) {
                    throttledSetCursorRotated(this.hoveredFrame.frameInfo.fileId, pos);
                } else {
                    throttledSetCursor(this.hoveredFrame.frameInfo.fileId, pos);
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
            profileStore.updateFromStream(spatialProfileData);

            // Update cursor value from profile if it is the cursor data
            if (spatialProfileData.regionId === CURSOR_REGION_ID) {
                this.getFrame(spatialProfileData.fileId ?? -1)?.setCursorValue({x: spatialProfileData.x ?? 0, y: spatialProfileData.y ?? 0}, spatialProfileData.channel ?? 0, spatialProfileData.value ?? 0);
            }
        }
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
    };

    @action handleRegionHistogramStream = (regionHistogramData: CARTA.RegionHistogramData) => {
        if (!regionHistogramData) {
            return;
        }

        let frameHistogramMap = this.regionHistograms.get(regionHistogramData.fileId);
        if (!frameHistogramMap) {
            frameHistogramMap = new ObservableMap<number, ObservableMap<number, CARTA.RegionHistogramData.$Properties>>();
            this.regionHistograms.set(regionHistogramData.fileId, frameHistogramMap);
        }

        let regionHistogramMap = frameHistogramMap.get(regionHistogramData.regionId);

        if (!regionHistogramMap) {
            regionHistogramMap = new ObservableMap<number, CARTA.RegionHistogramData.$Properties>();
            frameHistogramMap.set(regionHistogramData.regionId, regionHistogramMap);
        }

        regionHistogramMap.set(regionHistogramData.stokes, regionHistogramData);
        // TODO: update histograms directly if the image is not active!

        // Add histogram to pending histogram list
        if (regionHistogramData.regionId === RegionIdType.IMAGE && !regionHistogramData.config?.fixedNumBins && !regionHistogramData.config?.fixedBounds) {
            const key = `${regionHistogramData.fileId}_${regionHistogramData.stokes}_${regionHistogramData.channel}`;
            this.pendingChannelHistograms.set(key, regionHistogramData);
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
            if (updatedFrame && channelHist) {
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
        this.regionGroupStores.forEach(regionGroup => regionGroup.updateRegionStats(regionStatsData));
    };

    handleContourImageStream = (contourImageData: CARTA.ContourImageData) => {
        const updatedFrame = this.getFrame(contourImageData.fileId);
        if (updatedFrame) {
            updatedFrame.updateFromContourData(contourImageData);
        }
    };

    @action handleCatalogFilterStream = (catalogFilter: CARTA.CatalogFilterResponse & {eventId?: number}) => {
        const catalogFileId = catalogFilter.fileId;
        if (!this.catalogStore.acceptsCatalogResponse(catalogFileId, catalogFilter.eventId)) {
            return;
        }
        const catalogProfileStore = this.catalogStore.catalogProfileStores.get(catalogFileId);

        const progress = catalogFilter.progress;
        if (progress === 1) {
            this.catalogStore.completeCatalogRequest(catalogFileId, catalogFilter.eventId);
        }
        if (catalogProfileStore) {
            const isColumnUpdateMode = catalogProfileStore.isUpdateColumnMode;
            const catalogDisplayStore = this.catalogStore.getCatalogDisplayStore(catalogFileId);
            const isViewUpdate = !isColumnUpdateMode && catalogProfileStore.updateMode === CatalogUpdateMode.ViewUpdate;
            const overlayColumns = getPlottedOverlayColumns(catalogDisplayStore);
            const getEligibilityStatus = (columnName: string) => catalogProfileStore.getCoordinateEligibility(columnName).status;
            const didHaveUnknownCoordinateFormat = isViewUpdate && Boolean(overlayColumns?.some(columnName => getEligibilityStatus(columnName) === CatalogAxisEligibility.Unknown));
            const catalogData = ProtobufProcessing.processCatalogData(catalogFilter.columns);
            catalogProfileStore.updateCatalogData(catalogFilter, catalogData);
            catalogProfileStore.setProgress(progress);
            if (progress === 1) {
                catalogProfileStore.setLoadingDataStatus(false);
                catalogProfileStore.setUpdatingDataStream(false);
            }

            if (isViewUpdate && overlayColumns) {
                const [xColumn, yColumn] = overlayColumns;
                const frame = this.getFrame(this.catalogStore.getFrameIdByCatalogId(catalogFileId));
                if (frame) {
                    let coords = catalogProfileStore.get2DCoordinateData(xColumn, yColumn, catalogData);
                    const isCoordinateFormatSettled = didHaveUnknownCoordinateFormat && overlayColumns.every(columnName => getEligibilityStatus(columnName) === CatalogAxisEligibility.Eligible);
                    if (isCoordinateFormatSettled) {
                        // Earlier chunks were deliberately kept in the buffer as NaN while the
                        // unitless string descriptor was unresolved. Re-read the accumulated
                        // prefix now that the descriptor is known, and write it from row zero.
                        this.catalogStore.clearImageCoordsData(catalogFileId);
                        coords = catalogProfileStore.get2DCoordinateData(xColumn, yColumn, catalogProfileStore.catalogData, catalogFilter.subsetEndIndex);
                    }
                    const wcs = frame.isValidWcs ? frame.wcsInfo : 0;
                    if (coords.wcsX && coords.wcsY) {
                        this.catalogStore.convertToImageCoordinate(
                            catalogFileId,
                            coords.wcsX,
                            coords.wcsY,
                            wcs,
                            coords.xHeaderInfo?.units ?? "",
                            coords.yHeaderInfo?.units ?? "",
                            catalogProfileStore.catalogCoordinateSystem,
                            isCoordinateFormatSettled ? 0 : catalogFilter.subsetEndIndex,
                            isCoordinateFormatSettled ? 0 : catalogFilter.subsetDataSize
                        );
                        catalogDisplayStore?.setPlottedImageOverlayState(xColumn, yColumn, catalogProfileStore.catalogCoordinateSystem.system);
                    }
                }
            }
        }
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

    handleErrorStream = (errorData: CARTA.ErrorData) => {
        if (errorData) {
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

            let regions = new Map<string, CARTA.RegionInfo.$Properties>();
            // Spatially matched images don't have their own regions
            if (!frame.spatialReference) {
                regions = new Map<string, CARTA.RegionInfo.$Properties>();

                for (const region of frame.regionSet.regions) {
                    regions.set(region.regionId.toFixed(), {
                        regionType: region.regionType,
                        controlPoints: region.controlPoints,
                        rotation: region.rotation
                    });
                }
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

            let vectorOverlaySettings: CARTA.SetVectorOverlayParameters.$Properties = {};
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
                file: info.fileInfo.name,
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
                supportAipsBeam: AppStore.Instance.preferenceStore.hasAipsBeamSupport,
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
            this.alertStore.showAlert("Error resuming session");
        }
    }

    @action private onSessionResumed = () => {
        console.log(`Resumed successfully`);
        // Clear requirements once session has resumed
        this.initRequirements();
        this.isResumingSession = false;
        this.backendService.hasConnectionDropped = false;

        // Reset file browser loading states
        if (this.fileBrowserStore.isImportingRegions) {
            this.fileBrowserStore.setImportingRegions(false);
            if (this.fileBrowserStore.hasReceivedImportRegionAck) {
                this.fileBrowserStore.hideFileBrowser();
            }
            this.fileBrowserStore.resetLoadingStates();
        }

        const frame = this.activeFrame;

        // Reset PV generator states
        if (frame?.isRequestingPV) {
            frame.resetPvRequestState();
            frame.setIsRequestPVCancelling(false);
            this.endFileLoading();
        }

        // Reset moment generator states
        if (frame?.isRequestingMoments) {
            frame.resetMomentRequestState();
            this.endFileLoading();
        }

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
    };

    @flow.bound
    public *loadWorkspace(name: string, isKey = false) {
        this.isLoadingWorkspace = true;

        try {
            const workspace: Workspace = yield this.apiService.getWorkspace(name, isKey);
            if (!workspace) {
                this.isLoadingWorkspace = false;
                AppToaster.show({icon: "warning-sign", message: `Could not load workspace "${name}"`, intent: "danger", timeout: 3000});
                return false;
            }

            // Some things should be reset when the user reconnects
            this.animatorStore.stopAnimation();
            this.tileService.clearRequestQueue();
            this.removeAllFrames();

            // Maps workspace file ID to new session's file ID
            const frameIdMap = new Map<number, number>();
            // Maps workspace region ID to new session's region ID
            const regionIdMap = new Map<number, number>();

            if (workspace.files) {
                for (const fileInfo of workspace.files) {
                    const frame: FrameStore = yield this.appendFile(fileInfo.directory ?? "", fileInfo.filename ?? "", fileInfo.hdu, false, false);
                    if (frame) {
                        frameIdMap.set(fileInfo.id, frame.frameInfo.fileId);

                        // Channel/Stokes
                        frame.setChannels(fileInfo.channel ?? 0, fileInfo.stokes ?? 0, false);

                        // References
                        if (workspace.references?.spatial === fileInfo.id) {
                            this.setSpatialReference(frame);
                        }
                        if (workspace.references?.spectral === fileInfo.id) {
                            this.setSpectralReference(frame);
                        }
                        if (workspace.references?.raster === fileInfo.id) {
                            this.setRasterScalingReference(frame);
                        }
                        if (fileInfo.timeSeriesMember) {
                            this.setTimeSeriesMember(frame, true);
                        }
                    }
                }

                for (const fileInfo of workspace.files) {
                    if (!frameIdMap.has(fileInfo.id)) {
                        continue;
                    }

                    const frameId = frameIdMap.get(fileInfo.id);
                    if (frameId === undefined) {
                        continue;
                    }
                    const frame = this.frameMap.get(frameId);
                    if (!frame) {
                        continue;
                    }

                    if (workspace.selectedFile === fileInfo.id) {
                        this.updateActiveImageByFrame(frame);
                    }

                    if (fileInfo.renderConfig) {
                        frame.renderConfig.applyConfig(fileInfo.renderConfig);
                    }

                    if (workspace.references && fileInfo.references) {
                        if (this.spatialReference && fileInfo.references.spatial === workspace.references.spatial) {
                            this.setSpatialMatchingEnabled(frame, true);
                        }
                        if (this.spectralReference && fileInfo.references.spectral === workspace.references.spectral) {
                            this.setSpectralMatchingEnabled(frame, true);
                        }
                        if (this.rasterScalingReference && fileInfo.references.raster === workspace.references.raster) {
                            this.setRasterScalingMatchingEnabled(frame, true);
                        }
                    }

                    if (fileInfo.contourConfig) {
                        frame.contourConfig.applyConfig(fileInfo.contourConfig);
                        frame.applyContours();
                    }
                    if (fileInfo.vectorOverlayConfig) {
                        frame.vectorOverlayConfig.applyConfig(fileInfo.vectorOverlayConfig);
                        frame.applyVectorOverlay();
                    }

                    // Set pan/zoom parameters
                    if (fileInfo.center) {
                        frame.center = fileInfo.center;
                    }
                    restoreWorkspaceZoom(frame, fileInfo);

                    // Apply regions if spatial matching isn't enabled
                    if (!frame.spatialReference && fileInfo.regionsSet?.regions) {
                        const preferenceStore = AppStore.Instance.preferenceStore;
                        for (const regionInfo of fileInfo.regionsSet.regions) {
                            const region = frame.regionSet.addExistingRegion(
                                regionInfo.points,
                                regionInfo.rotation,
                                regionInfo.type,
                                regionInfo.id,
                                regionInfo.name ?? "",
                                regionInfo.color ?? preferenceStore.regionColor,
                                regionInfo.lineWidth ?? preferenceStore.regionLineWidth,
                                regionInfo.dashes ?? [preferenceStore.regionDashLength],
                                false,
                                getWorkspaceAnnotationStyles(regionInfo.type, regionInfo.annotationStyles)
                            );
                            if (region) {
                                region.setLocked(regionInfo.locked ?? false);
                                regionIdMap.set(regionInfo.id, region.regionId);
                                if (fileInfo.regionsSet.selectedRegion === regionInfo.id) {
                                    frame.regionSet.selectSingleRegion(region);
                                }
                            }
                        }
                    }
                }
            }

            if (workspace.colorBlendingImages) {
                workspace.colorBlendingImages.sort((a, b) => a.imageListIndex - b.imageListIndex);

                for (const {imageListIndex, selectedFrameId, alpha} of workspace.colorBlendingImages) {
                    const colorBlending = this.imageViewConfigStore.createColorBlending();
                    while (colorBlending?.selectedFrames.length) {
                        colorBlending.deleteSelectedFrame(0);
                    }
                    colorBlending?.setAlpha(0, alpha[0]);

                    for (let i = 0; i < selectedFrameId.length; i++) {
                        const frameId = frameIdMap.get(selectedFrameId[i]);
                        if (frameId === undefined) {
                            continue;
                        }
                        const frame = this.frameMap.get(frameId);
                        if (frame) {
                            colorBlending?.addSelectedFrame(frame);
                            colorBlending?.setAlpha(colorBlending.selectedFrames.length, alpha[i + 1]);
                        }
                    }

                    this.reorderFrame(this.imageViewConfigStore.imageNum - 1, imageListIndex, 1);
                }
            }

            // A workspace replaces the session's catalogs. Keep restores that matched one of its
            // catalogs, but discard pending widget state still waiting for a catalog from an older workspace.
            this.widgetsStore.clearUnmatchedPendingCatalogRestores();

            // Sync up raster scaling once all images are loaded and configured
            if (this.rasterScalingReference) {
                this.rasterScalingReference.renderConfig.updateSiblings();
            }

            this.isLoadingWorkspace = false;
            this.activeWorkspace = workspace;
            return true;
        } catch (err) {
            console.error(err);
            AppToaster.show({icon: "warning-sign", message: `Could not load workspace "${name}"`, intent: "danger", timeout: 3000});
            this.isLoadingWorkspace = false;
            return false;
        }
    }

    @flow.bound
    public *saveWorkspace(name: string) {
        if (this.layoutStore?.hasPopoutWidget) {
            this.alertStore.showAlert("Cannot save workspace while an image view is popped out. Please dock it first.");
            return false;
        }

        const workspace: Workspace = {
            workspaceVersion: 0,
            frontendVersion: CARTA_INFO.version,
            description: "Workspace exported from CARTA",
            date: Date.now() / 1000
        };
        workspace.files = [];
        workspace.colorBlendingImages = [];
        workspace.references = {};

        const thumbnail = yield exportScreenshot();
        if (thumbnail) {
            workspace.thumbnail = thumbnail;
        }

        if (this.spatialReference) {
            workspace.references.spatial = this.spatialReference.frameInfo.fileId;
        }
        if (this.spectralReference) {
            workspace.references.spectral = this.spectralReference.frameInfo.fileId;
        }
        if (this.rasterScalingReference) {
            workspace.references.raster = this.rasterScalingReference.frameInfo.fileId;
        }

        let hasTemporaryFiles = false;

        for (const frame of this.frames) {
            if (frame?.frameInfo?.generated) {
                hasTemporaryFiles = true;
                continue;
            }

            const workspaceFile: WorkspaceFile = {
                id: frame.frameInfo.fileId,
                directory: frame.frameInfo.directory,
                filename: frame.frameInfo.fileInfo.name,
                hdu: frame.frameInfo.hdu,
                timeSeriesMember: this.timeSeriesStore.isMember(frame) || undefined
            };
            workspaceFile.references = {};

            if (frame.spatialReference) {
                workspaceFile.references.spatial = frame.spatialReference.frameInfo.fileId;
            } else if (frame.regionSet?.regions.length) {
                workspaceFile.regionsSet = {
                    selectedRegion: frame.regionSet.focusedRegion?.regionId
                };
                workspaceFile.regionsSet.regions = [];
                for (const region of frame.regionSet.regions) {
                    // Skip cursor region
                    if (region.regionId === CURSOR_REGION_ID) {
                        continue;
                    }
                    workspaceFile.regionsSet.regions.push({
                        id: region.regionId,
                        type: region.regionType,
                        rotation: region.rotation,
                        points: region.controlPoints,
                        name: region.name,
                        color: region.color,
                        lineWidth: region.lineWidth,
                        locked: region.isLocked,
                        dashes: region.dashLength ? [region.dashLength] : [],
                        // Check if styles are available. If so, add them to the region
                        annotationStyles: (region as any).getAnnotationStyles?.()
                    });
                }
            }

            workspaceFile.center = frame.center;
            workspaceFile.zoomLevel = frame.zoomLevel;
            const zoomFrame = frame.spatialReference ?? frame;
            if (zoomFrame.isAxisZoomable) {
                workspaceFile.axisZoomLevel = {...zoomFrame.effectiveZoomLevel};
                workspaceFile.zoomAxis = zoomFrame.zoomAxis;
            }
            workspaceFile.channel = frame.channel;
            workspaceFile.stokes = frame.stokes;

            if (frame.spectralReference) {
                workspaceFile.references.spectral = frame.spectralReference.frameInfo.fileId;
            }
            if (frame.rasterScalingReference) {
                workspaceFile.references.raster = frame.rasterScalingReference.frameInfo.fileId;
            }

            // Render config (TODO: A more extensible way of saving/loading state for simple stores)
            workspaceFile.renderConfig = frame.renderConfig.toConfig();

            const contourConfig = frame.contourConfig.toConfig();
            if (contourConfig) {
                workspaceFile.contourConfig = contourConfig;
            }

            const vectorOverlayConfig = frame.vectorOverlayConfig.toConfig();
            if (vectorOverlayConfig) {
                workspaceFile.vectorOverlayConfig = vectorOverlayConfig;
            }

            workspace.files.push(workspaceFile);
        }

        for (const [id, colorBlending] of this.imageViewConfigStore.colorBlendingImageMap) {
            const index = this.imageViewConfigStore.getImageListIndex(ImageType.COLOR_BLENDING, id);
            workspace.colorBlendingImages.push({imageListIndex: index, selectedFrameId: colorBlending.selectedFrames.map(f => f.id), alpha: colorBlending.alpha});
        }

        if (hasTemporaryFiles) {
            AppToaster.show(WarningToast("The workspace contains generated files. These will not be preserved when reloading."));
        }
        if (this.activeFrame) {
            workspace.selectedFile = this.activeFrameFileId;
        }
        const savedWorkspace = yield this.apiService.setWorkspace(name, workspace);
        if (savedWorkspace) {
            this.activeWorkspace = savedWorkspace;
            return true;
        }
        return false;
    }

    async deleteWorkspace(name: string) {
        try {
            const success = await this.apiService.clearWorkspace(name);
            if (success) {
                AppToaster.show(SuccessToast("console", `Workspace ${name} deleted successfully.`, SnippetStore.TOASTER_TIMEOUT));
                return;
            }
        } catch (err) {
            console.error(err);
        }
        AlertStore.Instance.showAlert(`Deleting workspace ${name} failed!`);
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

    private cleanRegionSeriesGroupsForFrame = (fileId: number) => {
        this.regionGroupStores.filter(group => group.regionGroupType === RegionGroupType.REGION_SERIES && group.regionSeriesFrameId === fileId).forEach(group => this.deleteRegionGroup(group.regionGroupId));
    };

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
                // A new region can reuse this ID. Drop the cached statistics so they are not shown for it, and
                // the record of requirements sent, which the backend dropped with the region, so they are sent again.
                for (const fileId of [region.fileId, ...frame.secondarySpatialImages.map(image => image.frameInfo.fileId)]) {
                    this.regionStats.get(fileId)?.delete(region.regionId);
                    this.statsRequirements?.get(fileId)?.delete(region.regionId);
                }
            }
        }
    };

    private setCursor = (fileId: number, pos: Point2D) => {
        const frame = this.getFrame(fileId);
        frame?.updateCursorRegion(pos);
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

    @action clearSpatialReference = () => {
        this.spatialReference = null;
        for (const f of this.frames) {
            f.clearSpatialReference();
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
            this.waitForImageData().then(() => {
                const backgroundColor = this.preferenceStore.hasTransparentImageBackground ? "rgba(255, 255, 255, 0)" : this.isDarkTheme ? "rgba(0, 0, 0, 1)" : Colors.WHITE;
                if (this.activeFrame) {
                    const composedCanvas = getImageViewCanvas(this.activeFrame.overlayStore.padding, this.overlaySettings.colorbar.position, backgroundColor);
                    if (composedCanvas) {
                        composedCanvas.toBlob(blob => {
                            if (blob) {
                                const link = document.createElement("a") as HTMLAnchorElement;
                                const joinedNames = this.imageViewConfigStore.visibleFrames.map(f => f.filename).join("-");
                                link.download = `${getExportFileName(joinedNames, "image")}.png`;
                                link.href = URL.createObjectURL(blob);
                                link.dispatchEvent(new MouseEvent("click"));
                            }
                        }, "image/png");
                    }
                }
                this.setIsExportingImage(false);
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

    // Waits for image data to be ready. This consists of three steps:
    // 1. Wait 500 ms to allow other commands that may request new data to execute
    // 2. Use a MobX "when" to wait until no tiles or contours are required
    // 3. Use a MobX "when" to wait for re-rendering of raster and contour canvas
    waitForImageData = async () => {
        await this.delay(500);
        return new Promise<void>(resolve => {
            when(
                () => {
                    const isLoadingTiles = this.tileService.remainingTiles > 0;
                    let isLoadingContours = false;
                    for (const frame of this.imageViewConfigStore.visibleFrames) {
                        if (frame.contourProgress >= 0 && frame.contourProgress < 1) {
                            isLoadingContours = true;
                            break;
                        }
                    }
                    return !isLoadingTiles && !isLoadingContours;
                },
                () => {
                    this.setIsCanvasUpdated(false);
                    this.setCanvasUpdated();
                    when(
                        () => this.isCanvasUpdated,
                        async () => resolve()
                    );
                }
            );
        });
    };

    setCanvasUpdated = () => {
        clearTimeout(this.canvasUpdatedTimer);
        this.canvasUpdatedTimer = undefined;
        this.canvasUpdatedTimer = setTimeout(() => this.setIsCanvasUpdated(true), EXPORT_IMAGE_DELAY);
    };

    fetchParameter = (val: any) => {
        if (val instanceof Map) {
            return markAsScriptingMap(Object.fromEntries(val));
        }
        return val;
    };

    getFileList = async (directory: string) => {
        return await this.backendService.getFileList(directory, ToFileListFilterMode(this.preferenceStore.fileFilterMode));
    };

    // region requirements calculations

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

    private recalculateStatsRequirements() {
        if (!this.activeFrame) {
            return;
        }

        const updatedRequirements = StatsWidgetStore.calculateRequirementsMap(
            this.widgetsStore.statsWidgets,
            this.regionGroupStores.filter(group => group.regionGroupType === RegionGroupType.TIME_SERIES || group.regionGroupType === RegionGroupType.REGION_SERIES)
        );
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
            }
        }
    }

    private recalculateSpectralRequirements() {
        if (!this.activeFrame) {
            return;
        }

        const updatedRequirements = SpectralProfileWidgetStore.calculateRequirementsMap(this.widgetsStore.spectralProfileWidgets);
        if (this.widgetsStore.stokesAnalysisWidgets.size > 0) {
            StokesAnalysisWidgetStore.addToRequirementsMap(updatedRequirements, this.widgetsStore.stokesAnalysisWidgets);
        }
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
}
