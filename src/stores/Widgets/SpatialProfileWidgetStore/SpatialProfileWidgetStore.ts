import {CARTA} from "carta-protobuf";
import {action, autorun, computed, type IReactionDisposer, makeObservable, observable, override} from "mobx";
import tinycolor from "tinycolor2";

import {LineSettings, PlotType, Polarizations, RegionId, RegionsType, SpatialProfilerSettingsTabs} from "enums";
import {
    type ConfigurableStore,
    type LineOption,
    type Persisted,
    VALID_XY_COORDINATES,
    type WorkspaceConfigurableWidget,
    type WorkspaceIdReader,
    type WorkspaceIdWriter,
    type WorkspaceLayoutConfigurable,
    type WorkspaceSpatialProfileWidgetConfig
} from "models";
import {AppStore, type ProfileSmoothingConfig, ProfileSmoothingStore} from "stores";
import {type FrameStore, type RegionStore} from "stores/Frame";
import {regionNumberOf} from "stores/Frame/Region/RegionIds";
import {type RequirementsMap, requirementsOfRegion, type SpatialConfig} from "stores/RegionAnalysis/RegionRequirements";
import {clamp, isAutoColor} from "utilities";

import {applyLinePlotDataRange, type LinePlotDataRangeField} from "../LinePlotDataRange";
import {RegionWidgetStore} from "../RegionWidgetStore/RegionWidgetStore";
import {applyWorkspacePlotRange, toWorkspacePlotRange} from "../WorkspacePlotRange";

const DEFAULT_STOKES = "current";

/** What a spatial profiler widget saves of its plot in a regular layout. */
export interface SpatialProfileWidgetConfig {
    coordinate: string;
    primaryLineColor: string;
    lineWidth: number;
    linePlotPointSize: number;
    wcsAxisVisible: boolean;
    meanRmsVisible: boolean;
    plotType: PlotType;
    /** The range of the data that the widget last plotted. The settings panel shows it in its range inputs before the widget plots data. */
    minXVal: number;
    maxXVal: number;
    minYVal: number;
    maxYVal: number;
}

/** What a spatial profiler widget saves in the layout copy of a workspace. */
export interface SpatialProfileWorkspaceLayoutConfig extends Omit<SpatialProfileWidgetConfig, LinePlotDataRangeField> {
    /** The own ID of the widget. It stays the same in every session that restores the workspace. */
    widgetId: string;
    markerTextVisible: boolean;
    settingsTabId: SpatialProfilerSettingsTabs;
    smoothing: ProfileSmoothingConfig;
}

export class SpatialProfileWidgetStore
    extends RegionWidgetStore
    implements ConfigurableStore<SpatialProfileWidgetConfig, Persisted<SpatialProfileWidgetConfig>>, WorkspaceLayoutConfigurable<SpatialProfileWorkspaceLayoutConfig>, WorkspaceConfigurableWidget<WorkspaceSpatialProfileWidgetConfig>
{
    protected override readonly canShowPvPreview = true;
    widgetId: string = "";
    @observable coordinate: string = "x";
    @observable selectedStokes: string = DEFAULT_STOKES;
    @observable minX: number | undefined = undefined;
    @observable maxX: number | undefined = undefined;
    @observable minY: number | undefined = undefined;
    @observable maxY: number | undefined = undefined;
    @observable cursorX: number = 0;
    @observable isMarkerTextVisible: boolean = false;
    @observable isMouseMoveIntoLinePlots: boolean = false;

    // settings
    @observable isWcsAxisVisible: boolean = true;
    @observable plotType: PlotType = PlotType.STEPS;
    @observable isMeanRmsVisible: boolean = false;
    @observable primaryLineColor: string = "auto-blue";
    @observable lineWidth: number = 1;
    @observable linePlotPointSize: number = 1.5;
    @observable linePlotInitXYBoundaries: {minXVal: number; maxXVal: number; minYVal: number; maxYVal: number} = {minXVal: 0, maxXVal: 0, minYVal: 0, maxYVal: 0};
    readonly smoothingStore: ProfileSmoothingStore = new ProfileSmoothingStore();
    @observable settingsTabId: SpatialProfilerSettingsTabs = SpatialProfilerSettingsTabs.STYLING;

    private readonly disposers: IReactionDisposer[] = [];

    @override setRegionId = (fileId: number, regionId: number) => {
        this.regionIdMap.set(fileId, regionId);
        this.clearXYBounds();
    };

    @action setCoordinate = (coordinate: string) => {
        if (VALID_XY_COORDINATES.includes(coordinate)) {
            // Reset zoom when changing between coordinates
            this.clearXYBounds();
            this.coordinate = coordinate;
        }
    };

    @action setXBounds = (minVal: number, maxVal: number) => {
        this.minX = minVal;
        this.maxX = maxVal;
    };

    @action clearXBounds = () => {
        this.minX = undefined;
        this.maxX = undefined;
    };

    @action setYBounds = (minVal: number, maxVal: number) => {
        this.minY = minVal;
        this.maxY = maxVal;
    };

    @action clearYBounds = () => {
        this.minX = undefined;
        this.maxX = undefined;
    };

    @action setXYBounds = (minX: number, maxX: number, minY: number, maxY: number) => {
        this.minX = minX;
        this.maxX = maxX;
        this.minY = minY;
        this.maxY = maxY;
    };

    @action clearXYBounds = () => {
        this.minX = undefined;
        this.maxX = undefined;
        this.minY = undefined;
        this.maxY = undefined;
    };

    @action setMarkerTextVisible = (isMarkerTextVisible: boolean) => {
        this.isMarkerTextVisible = isMarkerTextVisible;
    };

    @action setMeanRmsVisible = (isMeanRmsVisible: boolean) => {
        this.isMeanRmsVisible = isMeanRmsVisible;
    };

    @action setWcsAxisVisible = (isWcsAxisVisible: boolean) => {
        this.isWcsAxisVisible = isWcsAxisVisible;
    };

    @action setPlotType = (val: PlotType) => {
        this.plotType = val;
    };

    @action setCursor = (cursorVal: number) => {
        this.cursorX = cursorVal;
    };

    @action setMouseMoveIntoLinePlots = (isMouseMoveIntoLinePlots: boolean) => {
        this.isMouseMoveIntoLinePlots = isMouseMoveIntoLinePlots;
    };

    @action setSettingsTabId = (val: SpatialProfilerSettingsTabs) => {
        this.settingsTabId = val;
    };

    @action setLineRegionSampleWidth = (val: number) => {
        this.effectiveRegion?.setLineRegionSampleWidth(val);
    };

    constructor(coordinate: string = "x") {
        super(RegionsType.POINT_AND_LINES);
        if (coordinate !== undefined) {
            this.coordinate = coordinate;
        }
        this.disposers.push(
            autorun(() => {
                if (this.effectiveFrame) {
                    action(() => {
                        this.selectedStokes = DEFAULT_STOKES;
                    })();
                }
            })
        );
        makeObservable(this);
    }

    public dispose = () => {
        this.disposers.forEach(disposer => disposer());
        this.disposers.length = 0;
    };

    @computed get isXProfile(): boolean {
        return this.coordinate?.includes("x");
    }

    @computed get isAutoScaledX() {
        return this.minX === undefined || this.maxX === undefined;
    }

    @computed get isAutoScaledY() {
        return this.minY === undefined || this.maxY === undefined;
    }

    @computed get stokesOptions(): LineOption[] {
        const options = [{value: DEFAULT_STOKES, label: "Current"}];
        if (this.effectiveFrame?.hasStokes) {
            options.push(...this.effectiveFrame.coordinateOptions);
        }
        return options;
    }

    @computed get fullCoordinate(): string {
        // stokes(IQUV) + coordinate(x/y)
        const frame = this.effectiveFrame;
        let stokes: string | undefined;
        if (frame?.hasStokes) {
            stokes = this.selectedStokes === DEFAULT_STOKES ? frame.requiredPolarizationInfo : this.selectedStokes;
        }
        return `${stokes?.replace("Stokes ", "") ?? ""}${this.isLineOrPolyline ? "" : this.coordinate}`;
    }

    @computed get tabTitle(): string {
        const coordinateString = this.isLineOrPolyline ? "" : this.coordinate.toUpperCase();
        const regionString = this.effectiveRegionId === RegionId.CURSOR ? "Cursor" : `Region #${regionNumberOf(this.effectiveRegionId)}`;
        return `${coordinateString} Profile: ${regionString}`;
    }

    @computed get isLineOrPolyline(): boolean {
        return this.effectiveRegion?.regionType === CARTA.RegionType.LINE || this.effectiveRegion?.regionType === CARTA.RegionType.POLYLINE;
    }

    @computed get effectivePolarization(): Polarizations | undefined {
        if (this.selectedStokes === DEFAULT_STOKES) {
            return this.effectiveFrame?.requiredPolarization;
        } else {
            // A profile along a line has no x or y after the polarization.
            const polarization = this.isLineOrPolyline ? this.fullCoordinate : this.fullCoordinate.slice(0, -1);
            return Polarizations[polarization];
        }
    }

    /** Which profile the widget shows of a region. While the cursor moves, only the part in view is needed, as coarse as the view. */
    private static getSpatialConfig(widgetStore: SpatialProfileWidgetStore, frame: FrameStore, region: RegionStore): SpatialConfig {
        const {fullCoordinate: coordinate, coordinate: axis} = widgetStore;
        const isFollowingStokes = widgetStore.selectedStokes === DEFAULT_STOKES;
        if (region.regionType === CARTA.RegionType.LINE || region.regionType === CARTA.RegionType.POLYLINE) {
            return {coordinate, axis: "", isFollowingStokes, mip: 1, width: region.lineRegionSampleWidth};
        }
        // Spatially matched images share the cursor. setCursorPosition always flags the spatial reference as moving,
        // so treat a secondary image as moving when its reference is moving.
        const isCursorMoving = frame.isCursorMoving || !!frame.spatialReference?.isCursorMoving;
        if (isCursorMoving && !AppStore.Instance.isCursorFrozen && region.regionId === RegionId.CURSOR) {
            const view = frame.requiredFrameView;
            const isX = axis === "x";
            const min = isX ? view.xMin : view.yMin;
            const max = isX ? view.xMax : view.yMax;
            const size = isX ? frame.frameInfo.fileInfoExtended.width : frame.frameInfo.fileInfoExtended.height;
            const [start, end] = [Math.floor(clamp(min, 0, size)), Math.ceil(clamp(max, 0, size))];
            if (end > start) {
                return {coordinate, axis, isFollowingStokes, mip: clamp(view.mip, 1, frame.maxMip), start, end};
            }
        }
        return {coordinate, axis, isFollowingStokes, mip: 1};
    }

    /** The profiles that the widgets show of each region */
    public static calculateRequirementsMap(widgetsMap: Map<string, SpatialProfileWidgetStore>): RequirementsMap<SpatialConfig[]> {
        const requirements: RequirementsMap<SpatialConfig[]> = new Map();
        widgetsMap.forEach(widgetStore => {
            const {effectiveFrame: frame, effectiveRegionId} = widgetStore;
            const region = frame?.regionSet?.regions.find(r => r.regionId === effectiveRegionId);
            // A widget that follows the selected region can show one with an area, which has no such profile.
            if (frame && region && [CARTA.RegionType.POINT, CARTA.RegionType.LINE, CARTA.RegionType.POLYLINE].includes(region.regionType)) {
                const configs = requirementsOfRegion(requirements, frame.frameInfo.fileId, region.regionId);
                // TODO: Join the profiles of one coordinate, and do not only take the first one
                if (!configs.some(config => config.coordinate === widgetStore.fullCoordinate)) {
                    configs.push(SpatialProfileWidgetStore.getSpatialConfig(widgetStore, frame, region));
                }
            }
        });
        return requirements;
    }

    // settings
    @action setPrimaryLineColor = (color: string) => {
        this.primaryLineColor = color;
    };

    @action setLineWidth = (val: number) => {
        if (val >= LineSettings.MIN_WIDTH && val <= LineSettings.MAX_WIDTH) {
            this.lineWidth = val;
        }
    };

    @action setLinePlotPointSize = (val: number) => {
        if (val >= LineSettings.MIN_POINT_SIZE && val <= LineSettings.MAX_POINT_SIZE) {
            this.linePlotPointSize = val;
        }
    };

    @action initXYBoundaries(minXVal: number, maxXVal: number, minYVal: number, maxYVal: number) {
        this.linePlotInitXYBoundaries = {minXVal: minXVal, maxXVal: maxXVal, minYVal: minYVal, maxYVal: maxYVal};
    }

    @action setSelectedStokes = (stokes: string) => {
        this.selectedStokes = stokes;
    };

    public toWorkspaceConfig = (ids: WorkspaceIdWriter): WorkspaceSpatialProfileWidgetConfig => ({
        ...this.toWorkspaceBinding(ids),
        ...(this.selectedStokes !== DEFAULT_STOKES ? {stokes: this.selectedStokes} : {}),
        ...(this.isShowingSavedImage(ids) ? toWorkspacePlotRange(this) : {})
    });

    public applyWorkspaceBinding = (config: WorkspaceSpatialProfileWidgetConfig, ids: WorkspaceIdReader): string[] => this.applyWorkspaceBindingOf(config, ids);

    public applyWorkspaceConfig = (config: WorkspaceSpatialProfileWidgetConfig): string[] => {
        const problems: string[] = [];
        if (config.stokes !== undefined) {
            if (this.stokesOptions.some(option => option.value === config.stokes)) {
                this.setSelectedStokes(config.stokes);
            } else {
                problems.push(`the image it shows has no Stokes ${config.stokes}, so it shows the current one`);
            }
        }
        return problems;
    };

    public applyWorkspaceView = (config: WorkspaceSpatialProfileWidgetConfig): void => {
        if (this.isShowingWorkspaceData) {
            applyWorkspacePlotRange(this, config);
        }
    };

    /** Applies the settings of a regular layout. */
    public applyConfig = (widgetSettings: Persisted<SpatialProfileWidgetConfig>): void => {
        if (!widgetSettings) {
            return;
        }
        this.applyPlotSettings(widgetSettings);
        applyLinePlotDataRange(this.linePlotInitXYBoundaries, widgetSettings);
    };

    /**
     * Applies the settings in the layout copy of a workspace. The range of the data is not applied.
     * The workspace restores the range that the widget was zoomed to.
     */
    public applyWorkspaceLayoutConfig = (widgetSettings: Persisted<SpatialProfileWorkspaceLayoutConfig>): void => {
        if (!widgetSettings) {
            return;
        }
        this.applyPlotSettings(widgetSettings);
        if (typeof widgetSettings.widgetId === "string" && widgetSettings.widgetId) {
            this.widgetId = widgetSettings.widgetId;
        }
        if (typeof widgetSettings.markerTextVisible === "boolean") {
            this.isMarkerTextVisible = widgetSettings.markerTextVisible;
        }
        if (Object.values(SpatialProfilerSettingsTabs).includes(widgetSettings.settingsTabId as SpatialProfilerSettingsTabs)) {
            this.settingsTabId = widgetSettings.settingsTabId as SpatialProfilerSettingsTabs;
        }
        if (widgetSettings.smoothing && typeof widgetSettings.smoothing === "object") {
            this.smoothingStore.applyConfig(widgetSettings.smoothing as Persisted<ProfileSmoothingConfig>);
        }
    };

    private applyPlotSettings = (widgetSettings: Persisted<SpatialProfileWidgetConfig>): void => {
        if (typeof widgetSettings.coordinate === "string" && VALID_XY_COORDINATES.includes(widgetSettings.coordinate)) {
            this.coordinate = widgetSettings.coordinate;
        }
        if (typeof widgetSettings.primaryLineColor === "string" && (tinycolor(widgetSettings.primaryLineColor).isValid() || isAutoColor(widgetSettings.primaryLineColor))) {
            this.primaryLineColor = widgetSettings.primaryLineColor;
        }
        if (typeof widgetSettings.lineWidth === "number" && widgetSettings.lineWidth >= LineSettings.MIN_WIDTH && widgetSettings.lineWidth <= LineSettings.MAX_WIDTH) {
            this.lineWidth = widgetSettings.lineWidth;
        }
        if (typeof widgetSettings.linePlotPointSize === "number" && widgetSettings.linePlotPointSize >= LineSettings.MIN_POINT_SIZE && widgetSettings.linePlotPointSize <= LineSettings.MAX_POINT_SIZE) {
            this.linePlotPointSize = widgetSettings.linePlotPointSize;
        }
        if (typeof widgetSettings.wcsAxisVisible === "boolean") {
            this.isWcsAxisVisible = widgetSettings.wcsAxisVisible;
        }
        if (typeof widgetSettings.meanRmsVisible === "boolean") {
            this.isMeanRmsVisible = widgetSettings.meanRmsVisible;
        }
        if (typeof widgetSettings.plotType === "string" && (widgetSettings.plotType === PlotType.STEPS || widgetSettings.plotType === PlotType.LINES || widgetSettings.plotType === PlotType.POINTS)) {
            this.plotType = widgetSettings.plotType;
        }
    };

    /** Returns the settings of a regular layout. */
    public toConfig = (): SpatialProfileWidgetConfig => {
        return {
            coordinate: this.coordinate,
            primaryLineColor: this.primaryLineColor,
            lineWidth: this.lineWidth,
            linePlotPointSize: this.linePlotPointSize,
            wcsAxisVisible: this.isWcsAxisVisible,
            meanRmsVisible: this.isMeanRmsVisible,
            plotType: this.plotType,
            minXVal: this.linePlotInitXYBoundaries.minXVal,
            maxXVal: this.linePlotInitXYBoundaries.maxXVal,
            minYVal: this.linePlotInitXYBoundaries.minYVal,
            maxYVal: this.linePlotInitXYBoundaries.maxYVal
        };
    };

    /** Returns the settings in the layout copy of a workspace. It keeps no range of the data. */
    public toWorkspaceLayoutConfig = (): SpatialProfileWorkspaceLayoutConfig => {
        return {
            coordinate: this.coordinate,
            primaryLineColor: this.primaryLineColor,
            lineWidth: this.lineWidth,
            linePlotPointSize: this.linePlotPointSize,
            wcsAxisVisible: this.isWcsAxisVisible,
            meanRmsVisible: this.isMeanRmsVisible,
            plotType: this.plotType,
            widgetId: this.widgetId,
            markerTextVisible: this.isMarkerTextVisible,
            settingsTabId: this.settingsTabId,
            smoothing: this.smoothingStore.toConfig()
        };
    };
}
