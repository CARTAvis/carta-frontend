import {Colors} from "@blueprintjs/core";
import {CARTA} from "carta-protobuf";
import type {ChartArea} from "chart.js";
import {action, comparer, computed, type IReactionDisposer, makeObservable, observable, override, reaction} from "mobx";
import tinycolor from "tinycolor2";

import {ColorMap, LineSettings, PlotType, RegionsType, ScatterSettings, type SpectralSystem, StokesAnalysisSettingsTabs, StokesCoordinate} from "enums";
import {
    type ConfigurableStore,
    type Persisted,
    type WorkspaceConfigurableWidget,
    type WorkspaceIdReader,
    type WorkspaceIdWriter,
    type WorkspaceLayoutConfigurable,
    type WorkspaceStokesAnalysisRange,
    type WorkspaceStokesAnalysisWidgetConfig
} from "models";
import {AppStore, type ProfileSmoothingConfig, ProfileSmoothingStore} from "stores";
import {getColorsForValues, isAutoColor} from "utilities";

import {RegionWidgetStore} from "../RegionWidgetStore/RegionWidgetStore";
import {isWorkspaceRange} from "../WorkspacePlotRange";

const DEFAULTS = {
    fractionalPolVisible: false,
    scatterOutRangePointsZIndex: [],
    primaryLineColor: "auto-blue",
    secondaryLineColor: "auto-orange",
    lineWidth: 1,
    linePlotPointSize: 1.5,
    scatterPlotPointSize: 3,
    equalAxes: true,
    colorMap: ColorMap.Jet,
    pointTransparency: 1,
    invertedColorMap: false
};

/** The zoom ranges of the plots of a Stokes analysis widget, as pairs of bounds. */
const STOKES_ANALYSIS_RANGES: [WorkspaceStokesAnalysisRange, WorkspaceStokesAnalysisRange][] = [
    ["sharedMinX", "sharedMaxX"],
    ["quMinY", "quMaxY"],
    ["polIntensityMinY", "polIntensityMaxY"],
    ["polAngleMinY", "polAngleMaxY"],
    ["quScatterMinX", "quScatterMaxX"],
    ["quScatterMinY", "quScatterMaxY"],
    ["quScatterEqualXmin", "quScatterEqualXmax"],
    ["quScatterEqualYmin", "quScatterEqualYmax"]
];

/** What a Stokes analysis widget saves of its plots in a regular layout. */
export interface StokesAnalysisWidgetConfig {
    primaryLineColor: string;
    secondaryLineColor: string;
    lineWidth: number;
    linePlotPointSize: number;
    plotType: PlotType;
    colorMap: string;
    scatterPlotPointSize: number;
    pointTransparency: number;
    equalAxes: boolean;
}

/** What a Stokes analysis widget saves in the layout copy of a workspace. */
export interface StokesAnalysisWorkspaceLayoutConfig extends StokesAnalysisWidgetConfig {
    /** The own ID of the widget. It stays the same in every session that restores the workspace. */
    widgetId: string;
    invertedColorMap: boolean;
    fractionalPolVisible: boolean;
    referenceAxesVisible: boolean;
    settingsTabId: StokesAnalysisSettingsTabs;
    smoothing: ProfileSmoothingConfig;
}

export class StokesAnalysisWidgetStore
    extends RegionWidgetStore
    implements ConfigurableStore<StokesAnalysisWidgetConfig, Persisted<StokesAnalysisWidgetConfig>>, WorkspaceLayoutConfigurable<StokesAnalysisWorkspaceLayoutConfig>, WorkspaceConfigurableWidget<WorkspaceStokesAnalysisWidgetConfig>
{
    private readonly disposers: IReactionDisposer[] = [];

    widgetId: string = "";
    @observable sharedMinX: number | undefined = undefined;
    @observable sharedMaxX: number | undefined = undefined;
    @observable quMinY: number | undefined = undefined;
    @observable quMaxY: number | undefined = undefined;
    @observable polIntensityMinY: number | undefined = undefined;
    @observable polIntensityMaxY: number | undefined = undefined;
    @observable polAngleMinY: number | undefined = undefined;
    @observable polAngleMaxY: number | undefined = undefined;
    @observable quScatterMinX: number | undefined = undefined;
    @observable quScatterMaxX: number | undefined = undefined;
    @observable quScatterMinY: number | undefined = undefined;
    @observable quScatterMaxY: number | undefined = undefined;
    @observable quScatterEqualXmin: number | undefined = undefined;
    @observable quScatterEqualXmax: number | undefined = undefined;
    @observable quScatterEqualYmin: number | undefined = undefined;
    @observable quScatterEqualYmax: number | undefined = undefined;
    @observable linePlotcursorX: number = 0;
    @observable channel: number = 0;
    @observable scatterPlotCursorX: number = 0;
    @observable scatterPlotCursorY: number = 0;
    @observable isMouseMoveIntoScatterPlots: boolean = false;
    @observable isMouseMoveIntoLinePlots: boolean = false;
    @observable scatterChartArea: ChartArea | undefined = undefined;
    @observable statsType: CARTA.StatsType = CARTA.StatsType.Mean;
    @observable isFractionalPolVisible: boolean = DEFAULTS.fractionalPolVisible;
    scatterOutRangePointsZIndex: Array<{min: number; max: number}>;

    // settings
    @observable plotType: PlotType = PlotType.STEPS;
    @observable primaryLineColor: string = DEFAULTS.primaryLineColor;
    @observable secondaryLineColor: string = DEFAULTS.secondaryLineColor;
    @observable lineWidth: number = DEFAULTS.lineWidth;
    @observable linePlotPointSize: number = DEFAULTS.linePlotPointSize;
    @observable scatterPlotPointSize: number = DEFAULTS.scatterPlotPointSize;
    @observable areAxesEqual: boolean = DEFAULTS.equalAxes;
    @observable colorMap: string = DEFAULTS.colorMap;
    @observable colorPixel: {color: Uint8ClampedArray; size: number} = getColorsForValues(DEFAULTS.colorMap);
    @observable pointTransparency: number = DEFAULTS.pointTransparency;
    @observable isInvertedColorMap: boolean = DEFAULTS.invertedColorMap;
    @observable shouldShowReferenceAxes: boolean = true;
    referenceAxesThickness: number = 2;
    readonly smoothingStore: ProfileSmoothingStore = new ProfileSmoothingStore();
    @observable settingsTabId: StokesAnalysisSettingsTabs = StokesAnalysisSettingsTabs.CONVERSION;
    /** How much of the profiles has arrived, such as "[50% complete]". It is empty when they are complete. */
    @observable progressString: string = "";

    private static requestDataType = [StokesCoordinate.LinearPolarizationQ, StokesCoordinate.LinearPolarizationU];
    private static validStatsTypes = [CARTA.StatsType.Mean];

    // return regionRequirements spectralProfiles coordinate array
    private static requiredCoordinate(widgetStore: StokesAnalysisWidgetStore): Array<StokesCoordinate> {
        const {requestDataType} = StokesAnalysisWidgetStore;
        return widgetStore.isFractionalPolVisible ? [...requestDataType, StokesCoordinate.TotalIntensity] : requestDataType;
    }

    public static addToRequirementsMap(updatedRequirements: Map<number, Map<number, CARTA.SetSpectralRequirements>>, widgetsMap: Map<string, StokesAnalysisWidgetStore>): Map<number, Map<number, CARTA.SetSpectralRequirements>> {
        widgetsMap.forEach(widgetStore => {
            const frame = widgetStore.effectiveFrame;
            if (frame && frame.hasStokes) {
                const fileId = frame.frameInfo.fileId;
                const regionId = widgetStore.effectiveRegionId;
                const coordinates = StokesAnalysisWidgetStore.requiredCoordinate(widgetStore);
                let statsType = widgetStore.statsType;

                if (!frame.regionSet) {
                    return;
                }
                const region = frame.regionSet.regions.find(r => r.regionId === regionId);
                if (region) {
                    // Point regions have no meaningful stats type, default to Sum
                    if (region.regionType === CARTA.RegionType.POINT) {
                        statsType = CARTA.StatsType.Sum;
                    }

                    let frameRequirements = updatedRequirements.get(fileId);
                    if (!frameRequirements) {
                        frameRequirements = new Map<number, CARTA.SetSpectralRequirements>();
                        updatedRequirements.set(fileId, frameRequirements);
                    }

                    let regionRequirements = frameRequirements.get(regionId ?? NaN);
                    if (!regionRequirements && regionId !== null) {
                        regionRequirements = new CARTA.SetSpectralRequirements({regionId, fileId});
                        frameRequirements.set(regionId, regionRequirements);
                    }

                    if (regionRequirements && !regionRequirements.spectralProfiles) {
                        regionRequirements.spectralProfiles = [];
                    }

                    coordinates.forEach(coordinate => {
                        const spectralConfig = regionRequirements?.spectralProfiles.find(profiles => profiles.coordinate === coordinate);
                        if (!spectralConfig) {
                            // create new spectral config
                            regionRequirements?.spectralProfiles.push({coordinate, statsTypes: [statsType]});
                        } else if (spectralConfig.statsTypes?.indexOf(statsType) === -1) {
                            // add to the stats type array
                            spectralConfig.statsTypes.push(statsType);
                        }
                    });
                }
            }
        });
        return updatedRequirements;
    }

    @action setScatterChartAres = (chartArea: ChartArea) => {
        this.scatterChartArea = chartArea;
    };

    @action setMouseMoveIntoScatterPlots = (isMouseMoveIntoScatterPlots: boolean) => {
        this.isMouseMoveIntoScatterPlots = isMouseMoveIntoScatterPlots;
    };

    @action setMouseMoveIntoLinePlots = (isMouseMoveIntoLinePlots: boolean) => {
        this.isMouseMoveIntoLinePlots = isMouseMoveIntoLinePlots;
    };

    @action setStatsType = (statsType: CARTA.StatsType) => {
        if (StokesAnalysisWidgetStore.validStatsTypes.indexOf(statsType) !== -1) {
            this.statsType = statsType;
        }
    };

    @action setSpectralCoordinate = (coordStr: string) => {
        this.effectiveFrame?.setSpectralCoordinate(coordStr);
    };

    @action setSpectralSystem = (specsys: SpectralSystem) => {
        if (this.effectiveFrame?.setSpectralSystem(specsys)) {
            this.clearSharedXBounds();
        }
    };

    @action setSharedXBounds = (minVal: number, maxVal: number) => {
        this.sharedMinX = minVal;
        this.sharedMaxX = maxVal;
    };

    @action clearSharedXBounds = () => {
        this.sharedMinX = undefined;
        this.sharedMaxX = undefined;
    };

    @action setPolIntensityYBounds = (minVal: number, maxVal: number) => {
        this.polIntensityMinY = minVal;
        this.polIntensityMaxY = maxVal;
    };

    @action clearPolIntensityYBounds = () => {
        this.polIntensityMinY = undefined;
        this.polIntensityMaxY = undefined;
    };

    @action setChannel = (channel: number) => {
        this.channel = channel;
    };

    @action setlinePlotCursorX = (cursorVal: number) => {
        this.linePlotcursorX = cursorVal;
    };

    @action setScatterPlotCursor = (cursorVal: {x: number; y: number}) => {
        this.scatterPlotCursorX = cursorVal.x;
        this.scatterPlotCursorY = cursorVal.y;
    };

    @action setFractionalPolVisible = (isFractionalPolVisible: boolean) => {
        this.isFractionalPolVisible = isFractionalPolVisible;
        this.clearScatterPlotXYBounds();
    };

    @override setRegionId(fileId: number, regionId: number) {
        this.regionIdMap.set(fileId, regionId);
        this.clearLinePlotsXYBounds();
        this.clearScatterPlotXYBounds();
    }

    constructor() {
        super(RegionsType.CLOSED_AND_POINT);
        makeObservable(this);
        this.scatterOutRangePointsZIndex = DEFAULTS.scatterOutRangePointsZIndex;

        // The coordinate also changes outside this widget, such as when the rest frequency is removed
        this.disposers.push(
            reaction(
                () => ({frame: this.effectiveFrame, coordinate: this.effectiveFrame?.spectralCoordinate}),
                (current, previous) => {
                    if (current.frame === previous.frame) {
                        this.clearSharedXBounds();
                    }
                },
                {equals: comparer.shallow}
            )
        );
    }

    public dispose = () => {
        this.disposers.forEach(disposer => disposer());
        this.disposers.length = 0;
    };

    @action setQUScatterPlotXBounds = (minVal: number, maxVal: number) => {
        this.quScatterMinX = minVal;
        this.quScatterMaxX = maxVal;
    };

    @action setPolAngleYBounds = (minVal: number, maxVal: number) => {
        this.polAngleMinY = minVal;
        this.polAngleMaxY = maxVal;
    };

    @action setQULinePlotYBounds = (minVal: number, maxVal: number) => {
        this.quMinY = minVal;
        this.quMaxY = maxVal;
    };

    @action setQUScatterPlotYBounds = (minVal: number, maxVal: number) => {
        this.quScatterMinY = minVal;
        this.quScatterMaxY = maxVal;
    };

    @action clearLinePlotsXYBounds = () => {
        this.sharedMinX = undefined;
        this.sharedMaxX = undefined;
        this.quMinY = undefined;
        this.quMaxY = undefined;
        this.polIntensityMinY = undefined;
        this.polIntensityMaxY = undefined;
        this.polAngleMinY = undefined;
        this.polAngleMaxY = undefined;
    };

    @action clearScatterPlotXYBounds = () => {
        this.quScatterMinX = undefined;
        this.quScatterMaxX = undefined;
        this.quScatterMinY = undefined;
        this.quScatterMaxY = undefined;
        this.quScatterEqualXmin = undefined;
        this.quScatterEqualXmax = undefined;
        this.quScatterEqualYmin = undefined;
        this.quScatterEqualYmax = undefined;
        this.scatterOutRangePointsZIndex = [];
    };

    @action clearXYBounds = () => {
        this.clearLinePlotsXYBounds();
        this.clearScatterPlotXYBounds();
    };

    @action setQULinePlotsXYBounds = (minX: number, maxX: number, minY: number, maxY: number) => {
        this.sharedMinX = minX;
        this.sharedMaxX = maxX;
        this.quMinY = minY;
        this.quMaxY = maxY;
    };

    @action setPolIntensityXYBounds = (minX: number, maxX: number, minY: number, maxY: number) => {
        this.sharedMinX = minX;
        this.sharedMaxX = maxX;
        this.polIntensityMinY = minY;
        this.polIntensityMaxY = maxY;
    };

    @action setPolAngleXYBounds = (minX: number, maxX: number, minY: number, maxY: number) => {
        this.sharedMinX = minX;
        this.sharedMaxX = maxX;
        this.polAngleMinY = minY;
        this.polAngleMaxY = maxY;
    };

    @action setQUScatterPlotXYBounds = (minX: number, maxX: number, minY: number, maxY: number) => {
        this.quScatterMinX = minX;
        this.quScatterMaxX = maxX;
        this.quScatterMinY = minY;
        this.quScatterMaxY = maxY;
    };

    @action setQUScatterPlotEqualXYBounds = (xMin: number, xMax: number, yMin: number, yMax: number) => {
        this.quScatterEqualXmin = xMin;
        this.quScatterEqualXmax = xMax;
        this.quScatterEqualYmin = yMin;
        this.quScatterEqualYmax = yMax;
    };

    // settings
    @action setInvertedColorMap = (isInvertedColorMap: boolean) => {
        this.isInvertedColorMap = isInvertedColorMap;
    };

    @action setPlotType = (val: PlotType) => {
        this.plotType = val;
    };

    @action setPrimaryLineColor = (color: string) => {
        this.primaryLineColor = color;
    };

    @action setSecondaryLineColor = (color: string) => {
        this.secondaryLineColor = color;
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

    @action setScatterPlotPointSize = (val: number) => {
        if (val >= ScatterSettings.MIN_POINT_SIZE && val <= ScatterSettings.MAX_POINT_SIZE) {
            this.scatterPlotPointSize = val;
        }
    };

    @action setEqualAxesValue = (hasEqualAxes: boolean) => {
        this.areAxesEqual = hasEqualAxes;
    };

    @action setColormap = (colormap: string) => {
        this.colorMap = colormap;
        this.colorPixel = getColorsForValues(colormap);
    };

    @action setPointTransparency = (val: number) => {
        if (val >= ScatterSettings.MIN_TRANSPARENCY && val <= ScatterSettings.MAX_TRANSPARENCY) {
            this.pointTransparency = val;
        }
    };

    @action setProgressString = (progressString: string) => {
        this.progressString = progressString;
    };

    @action setSettingsTabId = (tabId: StokesAnalysisSettingsTabs) => {
        this.settingsTabId = tabId;
    };

    @action setShowReferenceAxes = (shouldShowReferenceAxes: boolean) => {
        this.shouldShowReferenceAxes = shouldShowReferenceAxes;
    };

    /** Returns the title of the widget's tab. Returns undefined when no image is open. */
    @computed get tabTitle(): string | undefined {
        if (!this.effectiveFrame) {
            return undefined;
        }
        const regionId = this.effectiveRegionId;
        const regionString = regionId === 0 ? "Cursor" : `Region #${regionId}`;
        const selectedString = this.isMatchingSelectedRegion ? "(Active)" : "";
        return `Stokes Analysis : ${regionString} ${selectedString} ${this.progressString}`;
    }

    @computed get isLinePlotsAutoScaledX() {
        return this.sharedMinX === undefined || this.sharedMaxX === undefined;
    }

    @computed get isQULinePlotAutoScaledY() {
        return this.quMinY === undefined || this.quMaxY === undefined;
    }

    @computed get isPolIntensityAutoScaledY() {
        return this.polIntensityMinY === undefined || this.polIntensityMaxY === undefined;
    }

    @computed get isPolAngleAutoScaledY() {
        return this.polAngleMinY === undefined || this.polAngleMaxY === undefined;
    }

    @computed get referenceAxesColor() {
        return AppStore.Instance.isDarkTheme ? Colors.GRAY2 : Colors.GRAY3;
    }

    public toWorkspaceConfig = (ids: WorkspaceIdWriter): WorkspaceStokesAnalysisWidgetConfig => {
        const ranges: Partial<Record<WorkspaceStokesAnalysisRange, number>> = {};
        for (const [min, max] of this.isShowingSavedImage(ids) ? STOKES_ANALYSIS_RANGES : []) {
            if (isWorkspaceRange(this[min], this[max])) {
                ranges[min] = this[min];
                ranges[max] = this[max];
            }
        }
        return {...this.toWorkspaceBinding(ids), ...(Object.keys(ranges).length ? {ranges} : {})};
    };

    public applyWorkspaceBinding = (config: WorkspaceStokesAnalysisWidgetConfig, ids: WorkspaceIdReader): string[] => this.applyWorkspaceBindingOf(config, ids);

    public applyWorkspaceConfig = (): string[] => [];

    @action public applyWorkspaceView = (config: WorkspaceStokesAnalysisWidgetConfig): void => {
        if (this.isShowingWorkspaceData) {
            for (const [min, max] of STOKES_ANALYSIS_RANGES) {
                if (isWorkspaceRange(config.ranges?.[min], config.ranges?.[max])) {
                    this[min] = config.ranges![min];
                    this[max] = config.ranges![max];
                }
            }
        }
    };

    /** Applies the settings of a regular layout. */
    public applyConfig = (widgetSettings: Persisted<StokesAnalysisWidgetConfig>): void => {
        if (!widgetSettings) {
            return;
        }
        if (typeof widgetSettings.primaryLineColor === "string" && (tinycolor(widgetSettings.primaryLineColor).isValid() || isAutoColor(widgetSettings.primaryLineColor))) {
            this.primaryLineColor = widgetSettings.primaryLineColor;
        }
        if (typeof widgetSettings.secondaryLineColor === "string" && (tinycolor(widgetSettings.secondaryLineColor).isValid() || isAutoColor(widgetSettings.secondaryLineColor))) {
            this.secondaryLineColor = widgetSettings.secondaryLineColor;
        }
        if (typeof widgetSettings.lineWidth === "number" && widgetSettings.lineWidth >= LineSettings.MIN_WIDTH && widgetSettings.lineWidth <= LineSettings.MAX_WIDTH) {
            this.lineWidth = widgetSettings.lineWidth;
        }
        if (typeof widgetSettings.linePlotPointSize === "number" && widgetSettings.linePlotPointSize >= LineSettings.MIN_POINT_SIZE && widgetSettings.linePlotPointSize <= LineSettings.MAX_POINT_SIZE) {
            this.linePlotPointSize = widgetSettings.linePlotPointSize;
        }
        if (typeof widgetSettings.plotType === "string" && (widgetSettings.plotType === PlotType.STEPS || widgetSettings.plotType === PlotType.LINES || widgetSettings.plotType === PlotType.POINTS)) {
            this.plotType = widgetSettings.plotType;
        }
        // Set only the colormap name. The colors of the scatter plot are not made again.
        if (typeof widgetSettings.colorMap === "string") {
            this.colorMap = widgetSettings.colorMap;
        }
        if (typeof widgetSettings.scatterPlotPointSize === "number" && widgetSettings.scatterPlotPointSize >= ScatterSettings.MIN_POINT_SIZE && widgetSettings.scatterPlotPointSize <= ScatterSettings.MAX_POINT_SIZE) {
            this.scatterPlotPointSize = widgetSettings.scatterPlotPointSize;
        }
        if (typeof widgetSettings.pointTransparency === "number" && widgetSettings.pointTransparency >= ScatterSettings.MIN_TRANSPARENCY && widgetSettings.pointTransparency <= ScatterSettings.MAX_TRANSPARENCY) {
            this.pointTransparency = widgetSettings.pointTransparency;
        }
        if (typeof widgetSettings.equalAxes === "boolean") {
            this.areAxesEqual = widgetSettings.equalAxes;
        }
    };

    /** Applies the settings in the layout copy of a workspace. */
    public applyWorkspaceLayoutConfig = (widgetSettings: Persisted<StokesAnalysisWorkspaceLayoutConfig>): void => {
        if (!widgetSettings) {
            return;
        }
        this.applyConfig(widgetSettings);
        // Make the colors of the scatter plot for the colormap too.
        if (typeof widgetSettings.colorMap === "string") {
            this.setColormap(widgetSettings.colorMap);
        }
        if (typeof widgetSettings.widgetId === "string" && widgetSettings.widgetId) {
            this.widgetId = widgetSettings.widgetId;
        }
        if (typeof widgetSettings.invertedColorMap === "boolean") {
            this.isInvertedColorMap = widgetSettings.invertedColorMap;
        }
        if (typeof widgetSettings.fractionalPolVisible === "boolean") {
            this.isFractionalPolVisible = widgetSettings.fractionalPolVisible;
        }
        if (typeof widgetSettings.referenceAxesVisible === "boolean") {
            this.shouldShowReferenceAxes = widgetSettings.referenceAxesVisible;
        }
        if (Object.values(StokesAnalysisSettingsTabs).includes(widgetSettings.settingsTabId as StokesAnalysisSettingsTabs)) {
            this.settingsTabId = widgetSettings.settingsTabId as StokesAnalysisSettingsTabs;
        }
        if (widgetSettings.smoothing && typeof widgetSettings.smoothing === "object") {
            this.smoothingStore.applyConfig(widgetSettings.smoothing as Persisted<ProfileSmoothingConfig>);
        }
    };

    /** Returns the settings of a regular layout. */
    public toConfig = (): StokesAnalysisWidgetConfig => {
        return {
            primaryLineColor: this.primaryLineColor,
            secondaryLineColor: this.secondaryLineColor,
            lineWidth: this.lineWidth,
            linePlotPointSize: this.linePlotPointSize,
            plotType: this.plotType,
            colorMap: this.colorMap,
            scatterPlotPointSize: this.scatterPlotPointSize,
            pointTransparency: this.pointTransparency,
            equalAxes: this.areAxesEqual
        };
    };

    /** Returns the settings in the layout copy of a workspace. */
    public toWorkspaceLayoutConfig = (): StokesAnalysisWorkspaceLayoutConfig => {
        return {
            primaryLineColor: this.primaryLineColor,
            secondaryLineColor: this.secondaryLineColor,
            lineWidth: this.lineWidth,
            linePlotPointSize: this.linePlotPointSize,
            plotType: this.plotType,
            colorMap: this.colorMap,
            scatterPlotPointSize: this.scatterPlotPointSize,
            pointTransparency: this.pointTransparency,
            equalAxes: this.areAxesEqual,
            widgetId: this.widgetId,
            invertedColorMap: this.isInvertedColorMap,
            fractionalPolVisible: this.isFractionalPolVisible,
            referenceAxesVisible: this.shouldShowReferenceAxes,
            settingsTabId: this.settingsTabId,
            smoothing: this.smoothingStore.toConfig()
        };
    };
}
