import {CARTA} from "carta-protobuf";
import {action, autorun, computed, type IReactionDisposer, makeObservable, observable} from "mobx";
import tinycolor from "tinycolor2";

import {HistogramSettingsTabs, LineSettings, PlotType, Polarizations, RegionId, RegionsType} from "enums";
import {type ConfigurableStore, type Persisted, VALID_COORDINATES, type WorkspaceConfigurableWidget, type WorkspaceHistogramWidgetConfig, type WorkspaceIdReader, type WorkspaceIdWriter, type WorkspaceLayoutConfigurable} from "models";
import {closeTo, isAutoColor} from "utilities";

import {type NoiseHistogramRequest} from "../../Frame/RenderConfigStore/RenderConfigStore";
import {applyLinePlotDataRange, type LinePlotDataRangeField} from "../LinePlotDataRange";
import {RegionWidgetStore} from "../RegionWidgetStore/RegionWidgetStore";
import {applyWorkspacePlotRange, isWorkspaceRange, toWorkspacePlotRange} from "../WorkspacePlotRange";

/** What a histogram widget saves of its plot in a regular layout. */
export interface HistogramWidgetConfig {
    primaryLineColor: string;
    lineWidth: number;
    linePlotPointSize: number;
    logScaleY: boolean;
    meanRmsVisible: boolean;
    plotType: PlotType;
    /** The range of the data that the widget last plotted. The settings panel shows it in its range inputs before the widget plots data. */
    minXVal: number;
    maxXVal: number;
    minYVal: number;
    maxYVal: number;
}

/** What a histogram widget saves in the layout copy of a workspace. */
export interface HistogramWorkspaceLayoutConfig extends Omit<HistogramWidgetConfig, LinePlotDataRangeField> {
    /** The own ID of the widget. It stays the same in every session that restores the workspace. */
    widgetId: string;
    settingsTabId: HistogramSettingsTabs;
    autoBins: boolean;
    /** The number of bins. Left out when the bins are chosen automatically. */
    numBins?: number;
}

export class HistogramWidgetStore
    extends RegionWidgetStore
    implements ConfigurableStore<HistogramWidgetConfig, Persisted<HistogramWidgetConfig>>, WorkspaceLayoutConfigurable<HistogramWorkspaceLayoutConfig>, WorkspaceConfigurableWidget<WorkspaceHistogramWidgetConfig>
{
    widgetId: string = "";
    protected override readonly canShowPvPreview = true;
    @observable settingsTabId: HistogramSettingsTabs = HistogramSettingsTabs.CONFIG;

    @observable coordinate: string = "z";
    @observable minX: number | undefined = undefined;
    @observable maxX: number | undefined = undefined;
    @observable minY: number | undefined = undefined;
    @observable maxY: number | undefined = undefined;
    @observable cursorX: number = 0;
    @observable isMouseMoveIntoLinePlots: boolean = false;

    // settings
    @observable isLogScaleY: boolean = true;
    @observable plotType: PlotType = PlotType.STEPS;
    @observable primaryLineColor: string = "auto-blue";
    @observable lineWidth: number = 1;
    @observable linePlotPointSize: number = 1.5;
    @observable isMeanRmsVisible: boolean = false;
    @observable linePlotInitXYBoundaries: {minXVal: number; maxXVal: number; minYVal: number; maxYVal: number} = {minXVal: 0, maxXVal: 0, minYVal: 0, maxYVal: 0};

    // Current config settings
    @observable isCurrentAutoBounds: boolean = true;
    @observable currentMinPix: number | undefined = undefined;
    @observable currentMaxPix: number | undefined = undefined;
    @observable isCurrentAutoBins: boolean = true;
    @observable currentNumBins: number | null | undefined = null;

    private readonly disposers: IReactionDisposer[] = [];

    // Maximum number of histogram bins on the slider
    @observable maxNumBins: number;

    // Config settings in the protobuf message
    public isFixedNumBins: boolean;
    public numBins: number | null | undefined;
    public isFixedBounds: boolean;
    public minPix: number | undefined;
    public maxPix: number | undefined;

    // Cached histogram config settings
    private cachedMinPix: number;
    private cachedMaxPix: number;
    private cachedNumBins: number;

    public toWorkspaceConfig = (ids: WorkspaceIdWriter): WorkspaceHistogramWidgetConfig => ({
        ...this.toWorkspaceBinding(ids),
        coordinate: this.coordinate,
        ...(this.isShowingSavedImage(ids) ? toWorkspacePlotRange(this) : {}),
        ...(this.isShowingSavedImage(ids) && !this.isCurrentAutoBounds && isWorkspaceRange(this.currentMinPix, this.currentMaxPix) ? {pixelBounds: {min: this.currentMinPix!, max: this.currentMaxPix!}} : {})
    });

    public applyWorkspaceBinding = (config: WorkspaceHistogramWidgetConfig, ids: WorkspaceIdReader): string[] => this.applyWorkspaceBindingOf(config, ids);

    public applyWorkspaceConfig = (config: WorkspaceHistogramWidgetConfig): string[] => {
        const problems: string[] = [];
        if (config.coordinate !== undefined && config.coordinate !== this.coordinate) {
            if (VALID_COORDINATES.includes(config.coordinate)) {
                this.setCoordinate(config.coordinate);
            } else {
                problems.push(`it cannot be taken in the Stokes ${config.coordinate}`);
            }
        }
        return problems;
    };

    public applyWorkspaceView = (config: WorkspaceHistogramWidgetConfig): void => {
        if (this.isShowingWorkspaceData) {
            applyWorkspacePlotRange(this, config);
            if (isWorkspaceRange(config.pixelBounds?.min, config.pixelBounds?.max)) {
                this.setAutoBounds(false);
                this.setMinPix(config.pixelBounds!.min);
                this.setMaxPix(config.pixelBounds!.max);
            }
        }
    };

    @action setCoordinate = (coordinate: string) => {
        // Check coordinate validity
        if (VALID_COORDINATES.indexOf(coordinate) !== -1) {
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

    @action setLogScale = (isLogScale: boolean) => {
        this.isLogScaleY = isLogScale;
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

    @action setSettingsTabId = (tabId: HistogramSettingsTabs) => {
        this.settingsTabId = tabId;
    };

    @action setAutoBounds = (isAutoBounds: boolean) => {
        this.isCurrentAutoBounds = isAutoBounds;
    };

    @action setMinPix = (minPix: number) => {
        this.currentMinPix = minPix;
    };

    @action setMaxPix = (maxPix: number) => {
        this.currentMaxPix = maxPix;
    };

    @action setAutoBins = (isAutoBins: boolean) => {
        this.isCurrentAutoBins = isAutoBins;
        this.resetNumBins();
    };

    @action setNumBins = (numBins: number) => {
        this.currentNumBins = numBins;
    };

    @action setMaxNumBins = (maxNumBins: number) => {
        this.maxNumBins = maxNumBins;
    };

    @computed get tabTitle(): string {
        if (!this.effectiveFrame) {
            return "Histogram";
        }
        const selectedString = this.isMatchingSelectedRegion ? "(Active)" : "";
        return `Histogram: ${this.effectiveRegionInfo ?? "Unknown"} ${selectedString}`;
    }

    @computed get isAutoScaledX() {
        return this.minX === undefined || this.maxX === undefined;
    }

    @computed get isAutoScaledY() {
        return this.minY === undefined || this.maxY === undefined;
    }

    @computed get effectivePolarization(): Polarizations | undefined {
        if (this.coordinate === "z") {
            return this.effectiveFrame?.requiredPolarization;
        } else {
            return Polarizations[this.coordinate.substring(0, this.coordinate.length - 1)];
        }
    }

    @action onResetConfig = () => {
        this.isCurrentAutoBounds = true;
        this.resetBounds();
        this.isCurrentAutoBins = true;
        this.resetNumBins();
    };

    @action resetBounds = () => {
        if (this.cachedMinPix === undefined) {
            this.currentMinPix = this.effectiveFrame?.renderConfig.histogramMin;
        } else {
            this.currentMinPix = this.cachedMinPix;
        }

        if (this.cachedMaxPix === undefined) {
            this.currentMaxPix = this.effectiveFrame?.renderConfig.histogramMax;
        } else {
            this.currentMaxPix = this.cachedMaxPix;
        }
    };

    @action resetNumBins = () => {
        if (this.cachedNumBins === undefined) {
            this.currentNumBins = this.effectiveFrame?.renderConfig.histogram?.numBins;
        } else {
            this.currentNumBins = this.cachedNumBins;
        }
    };

    @computed get isAbleToGenerate(): boolean {
        if (!this.isCurrentAutoBounds && this.currentMinPix !== undefined && this.currentMaxPix !== undefined && this.currentMinPix >= this.currentMaxPix) {
            return false;
        }
        return !(!this.isCurrentAutoBins && this.currentNumBins !== null && this.currentNumBins !== undefined && this.currentNumBins <= 0);
    }

    public static calculateRequirementsMap(widgetsMap: Map<string, HistogramWidgetStore>) {
        const updatedRequirements = new Map<number, Map<number, CARTA.SetHistogramRequirements>>();

        widgetsMap.forEach(widgetStore => {
            const frame = widgetStore.effectiveFrame;
            if (!frame || !frame.regionSet) {
                return;
            }
            const fileId = frame.frameInfo.fileId;
            const regionId = widgetStore.effectiveRegionId;
            const coordinate = widgetStore.coordinate;
            const region = frame.regionSet.regions.find(r => r.regionId === regionId);
            if (regionId === -1 || (region && region.isClosedRegion)) {
                let frameRequirements = updatedRequirements.get(fileId);
                if (!frameRequirements) {
                    frameRequirements = new Map<number, CARTA.SetHistogramRequirements>();
                    updatedRequirements.set(fileId, frameRequirements);
                }

                let regionRequirements = frameRequirements.get(regionId ?? NaN);
                if (!regionRequirements) {
                    regionRequirements = new CARTA.SetHistogramRequirements({fileId, regionId});
                    if (regionId !== null) {
                        frameRequirements.set(regionId, regionRequirements);
                    }
                }

                if (!regionRequirements.histograms) {
                    regionRequirements.histograms = [];
                }

                const isFixedNumBins = widgetStore.isFixedNumBins;
                const numBins = widgetStore.numBins;
                const isFixedBounds = widgetStore.isFixedBounds;
                const minPix = widgetStore.minPix;
                const maxPix = widgetStore.maxPix;

                const histogramConfig = regionRequirements.histograms.find(
                    config =>
                        config.coordinate === coordinate &&
                        config.fixedNumBins === isFixedNumBins &&
                        config.numBins === numBins &&
                        config.fixedBounds === isFixedBounds &&
                        closeTo(config.bounds?.min ?? NaN, minPix ?? NaN) &&
                        closeTo(config.bounds?.max ?? NaN, maxPix ?? NaN)
                );

                if (!histogramConfig) {
                    regionRequirements.histograms.push({
                        coordinate: coordinate,
                        channel: -1,
                        fixedNumBins: isFixedNumBins,
                        numBins: numBins,
                        fixedBounds: isFixedBounds,
                        bounds: {min: minPix, max: maxPix}
                    });
                }
            }
        });
        return updatedRequirements;
    }

    /** Adds the histogram that auto scaling waits for to the requirements of an image. A new requirement of an image replaces all its old ones. */
    public static addNoiseHistogramRequest(requirements: Map<number, Map<number, CARTA.SetHistogramRequirements>>, fileId: number, request: NoiseHistogramRequest | null) {
        if (!request) {
            return;
        }
        const frameRequirements = requirements.get(fileId) ?? new Map<number, CARTA.SetHistogramRequirements>();
        const imageRequirements = frameRequirements.get(RegionId.IMAGE) ?? new CARTA.SetHistogramRequirements({fileId, regionId: RegionId.IMAGE, histograms: []});
        const {channel, numBins, min, max} = request;
        imageRequirements.histograms.push({coordinate: "z", channel, fixedNumBins: true, numBins, fixedBounds: true, bounds: {min, max}});
        frameRequirements.set(RegionId.IMAGE, imageRequirements);
        requirements.set(fileId, frameRequirements);
    }

    // This function diffs the updated requirements map with the existing requirements map, and reacts to changes
    // Three diff cases are checked:
    // 1. The old map has an entry, but the new one does not => send an "empty" SetHistogramRequirements message
    // 2. The old and new maps both have entries, but they are different => send the new SetHistogramRequirements message
    // 3. The new map has an entry, but the old one does not => send the new SetHistogramRequirements message
    // The easiest way to check all three is to first add any missing entries to the new map (as empty requirements), and then check the updated maps entries
    public static diffHistoRequirements(originalRequirements: Map<number, Map<number, CARTA.SetHistogramRequirements>>, updatedRequirements: Map<number, Map<number, CARTA.SetHistogramRequirements>>) {
        const diffList: CARTA.SetHistogramRequirements[] = [];

        // Fill updated requirements with missing entries
        originalRequirements.forEach((frameRequirements, fileId) => {
            let updatedFrameRequirements = updatedRequirements.get(fileId);
            if (!updatedFrameRequirements) {
                updatedFrameRequirements = new Map<number, CARTA.SetHistogramRequirements>();
                updatedRequirements.set(fileId, updatedFrameRequirements);
            }
            frameRequirements.forEach((regionRequirements, regionId) => {
                let updatedRegionRequirements = updatedFrameRequirements?.get(regionId);
                if (!updatedRegionRequirements) {
                    updatedRegionRequirements = new CARTA.SetHistogramRequirements({fileId, regionId, histograms: []});
                    updatedFrameRequirements?.set(regionId, updatedRegionRequirements);
                }
            });
        });

        // Go through updated requirements entries and find differences
        updatedRequirements.forEach((updatedFrameRequirements, fileId) => {
            const frameRequirements = originalRequirements.get(fileId);
            if (!frameRequirements) {
                // If there are no existing requirements for this fileId, all entries for this file are new
                updatedFrameRequirements.forEach(regionRequirements => diffList.push(regionRequirements));
            } else {
                updatedFrameRequirements.forEach((updatedRegionRequirements, regionId) => {
                    const regionRequirements = frameRequirements?.get(regionId);
                    if (!regionRequirements) {
                        // If there are no existing requirements for this regionId, this is a new entry
                        diffList.push(updatedRegionRequirements);
                    } else {
                        // Deep equality comparison with sorted arrays
                        const configCount = regionRequirements.histograms ? regionRequirements.histograms.length : 0;
                        const updatedConfigCount = updatedRegionRequirements.histograms ? updatedRegionRequirements.histograms.length : 0;

                        if (configCount !== updatedConfigCount) {
                            diffList.push(updatedRegionRequirements);
                            return;
                        }

                        if (configCount === 0) {
                            return;
                        }
                        const sortedUpdatedConfigs = updatedRegionRequirements.histograms;
                        const sortedConfigs = regionRequirements.histograms;

                        for (let i = 0; i < updatedConfigCount; i++) {
                            const updatedConfig = sortedUpdatedConfigs[i];
                            const config = sortedConfigs[i];
                            if (
                                updatedConfig.coordinate !== config.coordinate ||
                                updatedConfig.channel !== config.channel ||
                                updatedConfig.fixedNumBins !== config.fixedNumBins ||
                                updatedConfig.numBins !== config.numBins ||
                                updatedConfig.fixedBounds !== config.fixedBounds ||
                                // Compare exactly: the whole range of an image in Jy/beam can be smaller than a fixed tolerance.
                                !Object.is(updatedConfig.bounds?.min, config.bounds?.min) ||
                                !Object.is(updatedConfig.bounds?.max, config.bounds?.max)
                            ) {
                                diffList.push(updatedRegionRequirements);
                                return;
                            }
                        }
                    }
                });
            }
        });
        // Sort list so that requirements clearing occurs first
        return diffList.sort((a, b) => (a.histograms.length > b.histograms.length ? 1 : -1));
    }

    constructor() {
        super(RegionsType.CLOSED);
        this.resetBounds();
        this.resetNumBins();

        this.isFixedNumBins = false;
        this.numBins = -1;
        this.isFixedBounds = false;
        this.minPix = 0;
        this.maxPix = 0;
        this.maxNumBins = (this.effectiveFrame?.renderConfig.histogram?.numBins ?? NaN) * 2;

        makeObservable(this);

        this.disposers.push(
            autorun(() => {
                // Update the config parameters
                if (this.isAbleToGenerate) {
                    if (this.isCurrentAutoBounds) {
                        this.isFixedBounds = false;
                        this.minPix = 0;
                        this.maxPix = 0;
                    } else {
                        this.isFixedBounds = true;
                        this.minPix = this.currentMinPix;
                        this.maxPix = this.currentMaxPix;
                    }

                    if (this.isCurrentAutoBins) {
                        this.isFixedNumBins = false;
                        this.numBins = -1;
                    } else {
                        this.isFixedNumBins = true;
                        this.numBins = this.currentNumBins;
                    }
                }
            })
        );
    }

    public dispose = () => {
        this.disposers.forEach(disposer => disposer());
        this.disposers.length = 0;
    };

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

    @action setMeanRmsVisible = (isMeanRmsVisible: boolean) => {
        this.isMeanRmsVisible = isMeanRmsVisible;
    };

    @action initXYBoundaries(minXVal: number, maxXVal: number, minYVal: number, maxYVal: number) {
        this.linePlotInitXYBoundaries = {minXVal: minXVal, maxXVal: maxXVal, minYVal: minYVal, maxYVal: maxYVal};
    }

    public cacheBounds = (minPix: number, maxPix: number): void => {
        this.cachedMinPix = minPix;
        this.cachedMaxPix = maxPix;
    };

    public cacheNumBins = (numBins: number): void => {
        this.cachedNumBins = numBins;
    };

    /** Applies the settings of a regular layout. */
    public applyConfig = (widgetSettings: Persisted<HistogramWidgetConfig>): void => {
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
    public applyWorkspaceLayoutConfig = (widgetSettings: Persisted<HistogramWorkspaceLayoutConfig>): void => {
        if (!widgetSettings) {
            return;
        }
        this.applyPlotSettings(widgetSettings);
        if (typeof widgetSettings.widgetId === "string" && widgetSettings.widgetId) {
            this.widgetId = widgetSettings.widgetId;
        }
        if (Object.values(HistogramSettingsTabs).includes(widgetSettings.settingsTabId as HistogramSettingsTabs)) {
            this.settingsTabId = widgetSettings.settingsTabId as HistogramSettingsTabs;
        }
        if (widgetSettings.autoBins === false && typeof widgetSettings.numBins === "number" && Number.isInteger(widgetSettings.numBins) && widgetSettings.numBins > 0) {
            this.setAutoBins(false);
            this.setNumBins(widgetSettings.numBins);
        }
    };

    private applyPlotSettings = (widgetSettings: Persisted<HistogramWidgetConfig>): void => {
        if (typeof widgetSettings.primaryLineColor === "string" && (tinycolor(widgetSettings.primaryLineColor).isValid() || isAutoColor(widgetSettings.primaryLineColor))) {
            this.primaryLineColor = widgetSettings.primaryLineColor;
        }
        if (typeof widgetSettings.lineWidth === "number" && widgetSettings.lineWidth >= LineSettings.MIN_WIDTH && widgetSettings.lineWidth <= LineSettings.MAX_WIDTH) {
            this.lineWidth = widgetSettings.lineWidth;
        }
        if (typeof widgetSettings.linePlotPointSize === "number" && widgetSettings.linePlotPointSize >= LineSettings.MIN_POINT_SIZE && widgetSettings.linePlotPointSize <= LineSettings.MAX_POINT_SIZE) {
            this.linePlotPointSize = widgetSettings.linePlotPointSize;
        }
        if (typeof widgetSettings.logScaleY === "boolean") {
            this.isLogScaleY = widgetSettings.logScaleY;
        }
        if (typeof widgetSettings.meanRmsVisible === "boolean") {
            this.isMeanRmsVisible = widgetSettings.meanRmsVisible;
        }
        if (typeof widgetSettings.plotType === "string" && (widgetSettings.plotType === PlotType.STEPS || widgetSettings.plotType === PlotType.LINES || widgetSettings.plotType === PlotType.POINTS)) {
            this.plotType = widgetSettings.plotType;
        }
    };

    /** Returns the settings of a regular layout. */
    public toConfig = (): HistogramWidgetConfig => {
        return {
            primaryLineColor: this.primaryLineColor,
            lineWidth: this.lineWidth,
            linePlotPointSize: this.linePlotPointSize,
            logScaleY: this.isLogScaleY,
            meanRmsVisible: this.isMeanRmsVisible,
            plotType: this.plotType,
            minXVal: this.linePlotInitXYBoundaries.minXVal,
            maxXVal: this.linePlotInitXYBoundaries.maxXVal,
            minYVal: this.linePlotInitXYBoundaries.minYVal,
            maxYVal: this.linePlotInitXYBoundaries.maxYVal
        };
    };

    /** Returns the settings in the layout copy of a workspace. It keeps no range of the data. */
    public toWorkspaceLayoutConfig = (): HistogramWorkspaceLayoutConfig => {
        return {
            primaryLineColor: this.primaryLineColor,
            lineWidth: this.lineWidth,
            linePlotPointSize: this.linePlotPointSize,
            logScaleY: this.isLogScaleY,
            meanRmsVisible: this.isMeanRmsVisible,
            plotType: this.plotType,
            widgetId: this.widgetId,
            settingsTabId: this.settingsTabId,
            autoBins: this.isCurrentAutoBins,
            ...(!this.isCurrentAutoBins && typeof this.currentNumBins === "number" ? {numBins: this.currentNumBins} : {})
        };
    };
}
