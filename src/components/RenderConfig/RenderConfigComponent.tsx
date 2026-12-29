import * as React from "react";
import {Button, ButtonGroup, Colors, FormGroup, HTMLSelect, NonIdealState, type OptionProps, Tooltip} from "@blueprintjs/core";
import {CARTA} from "carta-protobuf";
import * as _ from "lodash";
import {action, autorun, type IReactionDisposer, makeObservable, observable, reaction} from "mobx";
import {observer} from "mobx-react";

import {TaskProgressDialogComponent} from "components/Dialogs";
import {genMeanRmsMarkers, LinePlotComponent, type LinePlotComponentProps, ProfilerInfoComponent, ResizeDetector, SafeNumericInput, ScrollShadow} from "components/Shared";
import {HelpType, ImageType, LinePlotSelectingMode, PlotType, RegionId} from "enums";
import {AppStore, type DefaultWidgetConfig, type WidgetProps} from "stores";
import {type FrameStore, RenderConfigStore} from "stores/Frame";
import {type HistogramAxis} from "stores/RegionAnalysis/HistogramAxes";
import {histogramKey} from "stores/RegionAnalysis/RegionAnalysisStore";
import {DEFAULT_HISTOGRAM} from "stores/RegionAnalysis/RegionRequirements";
import {RenderConfigWidgetStore} from "stores/Widgets";
import {CLIP_RULE_TEXTS, formatNumber, getColorForTheme, getHistogramPlotData, type HistogramPlotData, isClipRule, scaleValue, withUnit} from "utilities";

import {type MultiPlotProps} from "../Shared/LinePlot/PlotContainer/PlotContainerComponent";

import {ColorBlendingConfigComponent} from "./ColorBlendingConfigComponent/ColorBlendingConfigComponent";
import {ColormapConfigComponent} from "./ColormapConfigComponent/ColormapConfigComponent";
import {HistogramConfigComponent} from "./HistogramConfigComponent/HistogramConfigComponent";

import "./RenderConfigComponent.scss";

const COLORSCALE_LENGTH = 2048;

@observer
export class RenderConfigComponent extends React.Component<WidgetProps> {
    private readonly disposers: IReactionDisposer[] = [];

    public static get WidgetConfig(): DefaultWidgetConfig {
        return {
            id: "render-config",
            type: "render-config",
            minWidth: 350,
            minHeight: 225,
            defaultWidth: 650,
            defaultHeight: 225,
            title: "Render Configuration",
            isCloseable: true,
            helpType: [HelpType.RENDER_CONFIG, HelpType.RENDER_CONFIG_COLOR_BLENDING]
        };
    }

    private cachedHistogram: CARTA.Histogram.$Properties | undefined;
    private widgetId: string;
    private readonly cachedWidgetStore: RenderConfigWidgetStore;

    @observable width: number = 650;
    @observable height: number = 225;

    get widgetStore(): RenderConfigWidgetStore {
        return this.cachedWidgetStore;
    }

    /** The polarization, the logarithmic axis of the active image, and the histogram for it. Undefined for a linear axis. */
    private get logPlot(): {frame: FrameStore; stokes: number; axis: HistogramAxis; histogram: CARTA.Histogram.$Properties | undefined} | undefined {
        const appStore = AppStore.Instance;
        const frame = appStore.activeFrame;
        if (!this.widgetStore.isLogScaleX || !frame) {
            return undefined;
        }
        const {histogramAxes} = appStore.regionAnalyses;
        const stokes = frame.requiredStokes;
        const axis = histogramAxes.find(frame, stokes);
        if (!axis) {
            return undefined;
        }
        const histogram = frame.renderConfig.isUsingCubeHistogram
            ? histogramAxes.findCube(frame, stokes)?.histogram
            : appStore.regionHistograms
                  .get(frame.frameInfo.fileId)
                  ?.get(frame.renderConfig.clipRegionId ?? RegionId.IMAGE)
                  ?.get(histogramKey(stokes, {...DEFAULT_HISTOGRAM, asinh: axis.settings}))?.histogram;
        return {frame, stokes, axis, histogram};
    }

    get plotData(): HistogramPlotData | null {
        const {isAutoScaledX, minX, maxX} = this.widgetStore;
        const bounds = !isAutoScaledX && minX != null && maxX != null ? {min: minX, max: maxX} : undefined;
        const {axis, histogram} = this.logPlot ?? {};
        // The linear axis is shown until the other histogram is there.
        return histogram ? getHistogramPlotData(histogram, bounds, axis) : getHistogramPlotData(AppStore.Instance.activeFrame?.renderConfig.clipHistogram, bounds);
    }

    constructor(props: WidgetProps) {
        super(props);
        makeObservable(this);

        this.widgetId = props.id;
        const appStore = AppStore.Instance;
        // Check if this widget hasn't been assigned an ID yet
        if (!props.docked && props.id === RenderConfigComponent.WidgetConfig.type) {
            // Assign the next unique ID
            const id = appStore.widgetsStore.addWidget(RenderConfigComponent.WidgetConfig.type);
            if (id) {
                appStore.widgetsStore.changeWidgetId(props.id, id);
                this.widgetId = id;
            }
        } else {
            if (!appStore.widgetsStore.renderConfigWidgets.has(this.widgetId)) {
                appStore.widgetsStore.renderConfigWidgets.set(this.widgetId, new RenderConfigWidgetStore());
            }
        }
        this.cachedWidgetStore = appStore.widgetsStore.renderConfigWidgets.get(this.widgetId) ?? new RenderConfigWidgetStore();

        this.disposers.push(
            autorun(() => {
                if (appStore.activeFrame) {
                    const newHist = appStore.activeFrame.renderConfig.clipHistogram;
                    // A zoom range that the widget already has, such as one that a workspace
                    // restored, belongs to the first histogram that the widget sees. Only a later
                    // histogram resets the zoom range.
                    if (newHist !== this.cachedHistogram) {
                        if (this.cachedHistogram !== undefined) {
                            this.widgetStore.clearXYBounds();
                        }
                        this.cachedHistogram = newHist;
                    }
                }
                const widgetStore = this.widgetStore;
                if (widgetStore) {
                    const currentData = this.plotData;
                    if (currentData) {
                        widgetStore.initXYBoundaries(currentData.xMin, currentData.xMax, currentData.yMin, currentData.yMax);
                    }
                }
            })
        );
    }

    componentDidMount() {
        // Reset the zoom range when the image in front changes. A reaction runs at the change, so a
        // zoom range that is set right after it, such as one that a workspace restored, stays. A
        // zoom range that the widget has when it mounts belongs to the image in front.
        this.disposers.push(
            reaction(
                () => AppStore.Instance.activeFrame,
                () => this.widgetStore.clearXYBounds()
            )
        );
    }

    componentWillUnmount() {
        this.disposers.forEach(disposer => disposer());
        this.disposers.length = 0;
    }

    handleClipRegionChange = (ev: React.ChangeEvent<HTMLSelectElement>) => {
        const regionId = Number(ev.currentTarget.value);
        AppStore.Instance.activeFrame?.renderConfig.setClipRegion(regionId === RegionId.IMAGE ? null : regionId);
    };

    handleScaleMinChange = ev => {
        if (ev.type === "keydown" && ev.key !== "Enter") {
            return;
        }

        const val = parseFloat(ev.currentTarget.value);
        const frame = AppStore.Instance.activeFrame;
        if (frame && isFinite(val) && val !== frame.renderConfig.scaleMinVal) {
            frame.renderConfig.setCustomScale(val, frame.renderConfig.scaleMaxVal);
        }
    };

    handleScaleMaxChange = ev => {
        if (ev.type === "keydown" && ev.key !== "Enter") {
            return;
        }

        const val = parseFloat(ev.currentTarget.value);
        const frame = AppStore.Instance.activeFrame;
        if (frame && isFinite(val) && val !== frame.renderConfig.scaleMaxVal) {
            frame.renderConfig.setCustomScale(frame.renderConfig.scaleMinVal, val);
        }
    };

    @action onResize = (width: number, height: number) => {
        this.width = width;
        this.height = height;
    };

    handlePercentileRankClick = (value: number) => {
        const appStore = AppStore.Instance;
        if (appStore.activeFrame && !appStore.activeFrame.renderConfig.setPercentileRank(value)) {
            appStore.alertStore.showAlert(`Couldn't set percentile of rank ${value}%`);
            appStore.logStore.addError(`Couldn't set percentile of rank ${value}%`, ["render"]);
        }
    };

    handlePercentileRankSelectChanged = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const {value} = event.currentTarget;
        const renderConfig = AppStore.Instance.activeFrame?.renderConfig;
        if (isClipRule(value)) {
            renderConfig?.setClipRule(value);
        } else {
            renderConfig?.setPercentileRank(+value);
        }
    };

    setCustomPercentileRank = () => {
        AppStore.Instance.activeFrame?.renderConfig.setPercentileRank(-1);
    };

    handleCubeHistogramSelected = () => {
        const appStore = AppStore.Instance;
        const frame = appStore.activeFrame;
        if (frame && frame.renderConfig) {
            frame.renderConfig.setUseCubeHistogram(true);
            if (frame.renderConfig.cubeHistogramProgress < 1.0) {
                appStore.requestCubeHistogram();
            }
        }
    };

    handleCubeHistogramCancelled = () => {
        const appStore = AppStore.Instance;
        const frame = appStore.activeFrame;
        if (frame && frame.renderConfig) {
            frame.renderConfig.setUseCubeHistogram(false);
        }
        appStore.cancelCubeHistogramRequest();
    };

    onMinMoved = (x: number) => {
        const frame = AppStore.Instance.activeFrame;
        // Check bounds first, to make sure the max isn't being moved below the min
        if (frame && frame.renderConfig && x < frame.renderConfig.scaleMaxVal) {
            frame.renderConfig.setCustomScale(x, frame.renderConfig.scaleMaxVal);
        }
    };

    onMaxMoved = (x: number) => {
        const frame = AppStore.Instance.activeFrame;
        // Check bounds first, to make sure the max isn't being moved below the min
        if (frame && frame.renderConfig && x > frame.renderConfig.scaleMinVal) {
            frame.renderConfig.setCustomScale(frame.renderConfig.scaleMinVal, x);
        }
    };

    onGraphCursorMoved = _.throttle(x => {
        this.widgetStore.setCursor(x);
    }, 100);

    private genProfilerInfo = (): string[] => {
        const profilerInfo: string[] = [];
        if (this.widgetStore.cursorX !== undefined) {
            const {cursorX} = this.widgetStore;
            const frame = AppStore.Instance.activeFrame;
            let numberString = formatNumber(cursorX, (frame?.pixelValueDecimals(cursorX) ?? 5) + 1);
            if (frame?.requiredUnit) {
                numberString = withUnit(numberString, frame.shownUnit);
            }

            profilerInfo.push(`Cursor: ${numberString}`);
        }
        return profilerInfo;
    };

    render() {
        const appStore = AppStore.Instance;
        const image = appStore.activeImage;

        if (!image || !this.widgetStore) {
            return (
                <div className="render-config-container">
                    <NonIdealState icon={"folder-open"} title={"No file loaded"} description={"Load a file using the menu"} />
                </div>
            );
        }

        if (image.type === ImageType.COLOR_BLENDING) {
            return (
                <ResizeDetector onResize={this.onResize} throttleTime={1000}>
                    <div className="render-config-container">
                        <ColorBlendingConfigComponent widgetWidth={this.width} />
                    </div>
                </ResizeDetector>
            );
        }

        const frame = image.store;

        let unitString = "Value";
        if (frame && frame.requiredUnit) {
            unitString = `Value (${frame.shownUnit})`;
        }

        const imageName = frame.filename;
        const plotName = `channel ${frame.channel} histogram`;
        const linePlotProps: LinePlotComponentProps = {
            xLabel: unitString,
            isDarkMode: appStore.isDarkTheme,
            imageName: imageName,
            plotName: plotName,
            isLogY: this.widgetStore.isLogScaleY,
            plotType: this.widgetStore.plotType,
            shouldShowYAxisTicks: false,
            shouldShowYAxisLabel: false,
            graphClicked: this.onMinMoved,
            graphRightClicked: this.onMaxMoved,
            graphZoomedX: this.widgetStore.setXBounds,
            graphZoomedY: this.widgetStore.setYBounds,
            graphZoomedXY: this.widgetStore.setXYBounds,
            graphZoomReset: this.widgetStore.clearXYBounds,
            graphCursorMoved: this.onGraphCursorMoved,
            shouldScrollZoom: true,
            borderWidth: this.widgetStore.lineWidth,
            pointRadius: this.widgetStore.linePlotPointSize,
            zeroLineWidth: 2,
            multiPlotPropsMap: new Map(),
            testId: this.widgetId + "-histogram"
        };

        const scaleMinVal = frame.renderConfig.scaleMinVal;
        const scaleMaxVal = frame.renderConfig.scaleMaxVal;
        const primaryLineColor = getColorForTheme(this.widgetStore.primaryLineColor);
        const histogram = frame.renderConfig.clipHistogram;

        const logPlot = this.logPlot;
        const axisX = logPlot?.histogram && logPlot.axis;
        linePlotProps.axisX = axisX;

        if (histogram && histogram.bins && histogram.bins.length) {
            const currentPlotData = this.plotData;
            if (currentPlotData) {
                const histogramProps: MultiPlotProps = {
                    imageName: imageName,
                    plotName: plotName,
                    data: currentPlotData.values,
                    type: this.widgetStore.plotType,
                    borderColor: primaryLineColor
                };
                linePlotProps.multiPlotPropsMap?.set("histogram", histogramProps);

                // Determine scale in X and Y directions. If auto-scaling, use the bounds of the current data
                if (this.widgetStore.isAutoScaledX) {
                    linePlotProps.xMin = currentPlotData.xMin;
                    linePlotProps.xMax = currentPlotData.xMax;
                } else {
                    linePlotProps.xMin = this.widgetStore.minX;
                    linePlotProps.xMax = this.widgetStore.maxX;
                }

                if (this.widgetStore.isAutoScaledY) {
                    linePlotProps.yMin = currentPlotData.yMin;
                    linePlotProps.yMax = currentPlotData.yMax;
                } else {
                    linePlotProps.yMin = this.widgetStore.minY;
                    linePlotProps.yMax = this.widgetStore.maxY;
                }
                // Fix log plot min bounds for entries with zeros in them
                if (this.widgetStore.isLogScaleY && linePlotProps.yMin !== undefined && linePlotProps.yMin <= 0) {
                    linePlotProps.yMin = 0.5;
                }
            }
        }

        const setSelectedRange = appStore.maskEditor.receiverOf(frame, frame.requiredStokes, this.plotData);
        if (setSelectedRange) {
            Object.assign(linePlotProps, {selectingMode: LinePlotSelectingMode.HORIZONTAL, setSelectedRange, graphClicked: undefined, graphRightClicked: undefined});
        }

        if (frame.renderConfig) {
            linePlotProps.markers = [
                {
                    value: scaleMinVal,
                    id: "marker-min",
                    label: this.widgetStore.isMarkerTextVisible ? "Min" : undefined,
                    draggable: true,
                    dragCustomBoundary: {xMax: scaleMaxVal},
                    dragMove: this.onMinMoved,
                    horizontal: false
                },
                {
                    value: scaleMaxVal,
                    id: "marker-max",
                    label: this.widgetStore.isMarkerTextVisible ? "Max" : undefined,
                    draggable: true,
                    dragCustomBoundary: {xMin: scaleMinVal},
                    dragMove: this.onMaxMoved,
                    horizontal: false
                }
            ];

            if (this.widgetStore.isMeanRmsVisible) {
                linePlotProps.markers.push(...genMeanRmsMarkers(histogram, appStore.isDarkTheme));
            }

            if (isFinite(scaleMinVal) && isFinite(scaleMaxVal) && scaleMinVal < scaleMaxVal) {
                // The points have the same distance on the axis.
                const [first, last] = axisX ? [axisX.toPosition(scaleMinVal), axisX.toPosition(scaleMaxVal)] : [scaleMinVal, scaleMaxVal];
                const colormapScalingX = Array.from({length: COLORSCALE_LENGTH}, (_, i) => {
                    const position = first + (i / (COLORSCALE_LENGTH - 1)) * (last - first);
                    return axisX ? axisX.toValue(position) : position;
                });
                let colormapScalingY = colormapScalingX.map(x => _.clamp((x - scaleMinVal) / (scaleMaxVal - scaleMinVal), 0, 1));
                colormapScalingY = colormapScalingY.map(x =>
                    scaleValue(x, frame.renderConfig.scaling, frame.renderConfig.alpha, frame.renderConfig.gamma, frame.renderConfig.bias, frame.renderConfig.contrast, appStore.imageViewConfigStore.shouldUseSmoothedBiasContrast)
                );
                // fit to the histogram y axis
                if (linePlotProps.isLogY) {
                    colormapScalingY = colormapScalingY.map(x => Math.pow(10, Math.log10(linePlotProps.yMin!) + x * (Math.log10(linePlotProps.yMax!) - Math.log10(linePlotProps.yMin!))));
                } else {
                    colormapScalingY = colormapScalingY.map(x => linePlotProps.yMin! + x * (linePlotProps.yMax! - linePlotProps.yMin!));
                }

                const colormapScalingData: {x: number; y: number}[] = [];
                for (let i = 0; i < COLORSCALE_LENGTH; i++) {
                    colormapScalingData.push({x: colormapScalingX[i], y: colormapScalingY[i]});
                }
                const colormapScalingProps: MultiPlotProps = {
                    imageName: imageName,
                    plotName: plotName,
                    data: colormapScalingData,
                    type: PlotType.LINES,
                    borderColor: appStore.isDarkTheme ? Colors.GRAY5 : Colors.GRAY1,
                    borderWidth: 0.5,
                    opacity: 0.5,
                    shouldNotExport: true
                };
                linePlotProps.multiPlotPropsMap?.set("colormapScaling", colormapScalingProps);
            }
        }

        const {histogramAxes} = appStore.regionAnalyses;
        const cubeOfLogPlot = logPlot && histogramAxes.findCube(logPlot.frame, logPlot.stokes);
        const percentileButtonCutoff = 630;
        const histogramCutoff = 430;
        const shouldDisplayRankButtons = this.width > percentileButtonCutoff;
        let percentileButtonsDiv, percentileSelectDiv;
        if (shouldDisplayRankButtons) {
            const percentileRankButtons = RenderConfigStore.PERCENTILE_RANKS.map(rank => (
                <Button size="small" key={rank} onClick={() => this.handlePercentileRankClick(rank)} active={!frame.renderConfig.clipRule && frame.renderConfig.selectedPercentileVal === rank} data-testid={"clip-button-" + rank}>
                    {`${rank}%`}
                </Button>
            ));
            percentileRankButtons.push(
                <Button size="small" key={-1} onClick={this.setCustomPercentileRank} active={!frame.renderConfig.clipRule && frame.renderConfig.selectedPercentileVal === -1}>
                    Custom
                </Button>
            );
            const clipRuleButtons = [...CLIP_RULE_TEXTS].map(([rule, {name, description}]) => (
                <Tooltip key={rule} content={description} placement="top">
                    <Button size="small" active={frame.renderConfig.clipRule === rule} onClick={() => frame.renderConfig.setClipRule(rule)} text={name} data-testid={`clip-button-${rule}`} />
                </Tooltip>
            ));
            percentileButtonsDiv = (
                <div className="percentile-buttons">
                    <ButtonGroup>{clipRuleButtons}</ButtonGroup>
                    <ButtonGroup>{percentileRankButtons}</ButtonGroup>
                </div>
            );
        } else {
            const percentileRankOptions: OptionProps[] = RenderConfigStore.PERCENTILE_RANKS.map(rank => ({label: `${rank}%`, value: rank}));
            percentileRankOptions.push({label: "Custom", value: -1});
            percentileRankOptions.unshift(...[...CLIP_RULE_TEXTS].map(([rule, {name}]) => ({label: name, value: rule})));
            percentileSelectDiv = (
                <div className="percentile-select">
                    <FormGroup label="Clip Percentile" inline={true}>
                        <HTMLSelect options={percentileRankOptions} value={frame.renderConfig.clipRule ?? frame.renderConfig.selectedPercentileVal} onChange={this.handlePercentileRankSelectChanged} />
                    </FormGroup>
                </div>
            );
        }

        return (
            <ResizeDetector onResize={this.onResize} throttleTime={1000}>
                <div className="render-config-container">
                    {this.width > histogramCutoff && (
                        <div className="histogram-container">
                            {shouldDisplayRankButtons ? percentileButtonsDiv : percentileSelectDiv}
                            <div className="histogram-plot">
                                <LinePlotComponent {...linePlotProps} />
                                {logPlot && frame.renderConfig.isUsingCubeHistogram && frame.renderConfig.cubeHistogram && !cubeOfLogPlot && (
                                    <Button
                                        className="cube-histogram-button"
                                        size="small"
                                        icon="time"
                                        text="Calculate for the logarithmic axis"
                                        onClick={() => histogramAxes.startCube(logPlot.frame, logPlot.stokes)}
                                        data-testid="log-cube-histogram-button"
                                    />
                                )}
                                {this.width >= histogramCutoff && <ProfilerInfoComponent info={this.genProfilerInfo()} />}
                            </div>
                        </div>
                    )}
                    <div className="options-container">
                        <ScrollShadow>
                            <div className="options-form">
                                <HistogramConfigComponent
                                    darkTheme={appStore.isDarkTheme}
                                    renderConfig={frame.renderConfig}
                                    onCubeHistogramSelected={this.handleCubeHistogramSelected}
                                    showHistogramSelect={frame.frameInfo.fileInfoExtended.depth > 1}
                                    disableHistogramSelect={appStore.animatorStore.isAnimationActive || frame.renderConfig.clipRegionId !== null}
                                    warnOnCubeHistogram={(frame.frameInfo.fileFeatureFlags & CARTA.FileFeatureFlags.CUBE_HISTOGRAMS) === 0}
                                />
                                {!frame.isPreview && (
                                    <FormGroup label="Range from" inline={true}>
                                        <HTMLSelect
                                            className="clip-region-select"
                                            value={frame.renderConfig.clipRegionId ?? RegionId.IMAGE}
                                            onChange={this.handleClipRegionChange}
                                            title={frame.getRegion(frame.renderConfig.clipRegionId ?? RegionId.IMAGE)?.nameString}
                                            data-testid="clip-region-select"
                                        >
                                            <option value={RegionId.IMAGE}>Image</option>
                                            {frame.regionSet.regions
                                                .filter(region => region.isClosedRegion && !region.isAnnotation && !region.isTemporary)
                                                .map(region => (
                                                    <option key={region.regionId} value={region.regionId}>
                                                        {region.nameString}
                                                    </option>
                                                ))}
                                        </HTMLSelect>
                                    </FormGroup>
                                )}
                                <FormGroup label={"Clip min"} inline={true}>
                                    <SafeNumericInput
                                        value={frame.renderConfig.scaleMinVal}
                                        selectAllOnFocus={true}
                                        buttonPosition={"none"}
                                        onBlur={this.handleScaleMinChange}
                                        onKeyDown={this.handleScaleMinChange}
                                        data-testid="clip-min-input"
                                    />
                                </FormGroup>
                                <FormGroup label={"Clip max"} inline={true}>
                                    <SafeNumericInput
                                        value={frame.renderConfig.scaleMaxVal}
                                        selectAllOnFocus={true}
                                        buttonPosition={"none"}
                                        onBlur={this.handleScaleMaxChange}
                                        onKeyDown={this.handleScaleMaxChange}
                                        data-testid="clip-max-input"
                                    />
                                </FormGroup>
                                <ColormapConfigComponent renderConfig={frame.renderConfig} isBiasContrastOpen={this.widgetStore.isBiasContrastOpen} onBiasContrastOpenChange={this.widgetStore.setBiasContrastOpen} />
                                {this.width < histogramCutoff && percentileSelectDiv}
                            </div>
                        </ScrollShadow>
                    </div>
                    <TaskProgressDialogComponent
                        isOpen={frame.renderConfig.isUsingCubeHistogram && frame.renderConfig.isCubeHistogramRequested && frame.renderConfig.cubeHistogramProgress < 1.0 && !appStore.isLoadingWorkspace}
                        progress={frame.renderConfig.cubeHistogramProgress}
                        timeRemaining={appStore.estimatedTaskRemainingTime || 0}
                        cancellable={true}
                        onCancel={this.handleCubeHistogramCancelled}
                        text={"Calculating cube histogram"}
                    />
                    <TaskProgressDialogComponent
                        isOpen={!!cubeOfLogPlot && cubeOfLogPlot.progress < 1}
                        progress={cubeOfLogPlot?.progress ?? 0}
                        timeRemaining={0}
                        cancellable={true}
                        onCancel={() => logPlot && histogramAxes.cancelCube(logPlot.frame, logPlot.stokes)}
                        text={"Calculating cube histogram"}
                    />
                </div>
            </ResizeDetector>
        );
    }
}
