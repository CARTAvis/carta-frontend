import * as React from "react";
import {NonIdealState} from "@blueprintjs/core";
import {type CARTA} from "carta-protobuf";
import * as _ from "lodash";
import {autorun, computed, type IReactionDisposer, makeObservable, reaction} from "mobx";
import {observer} from "mobx-react";

import {genMeanRmsMarkers, LinePlotComponent, type LinePlotComponentProps, ProfilerInfoComponent} from "components/Shared";
import {HelpType, LinePlotSelectingMode, Polarizations, TickType} from "enums";
import {FormatIntensityUnit} from "models";
import {AppStore, type DefaultWidgetConfig, type WidgetProps} from "stores";
import {inputCommentsOf} from "stores/Frame";
import {histogramKey, type ShownHistogram, stokesOfCoordinate} from "stores/RegionAnalysis/RegionAnalysisStore";
import {HistogramWidgetStore} from "stores/Widgets";
import {binarySearchByX, formatNumber, getColorForTheme, getHistogramEnds, getHistogramPlotData, type HistogramPlotData, withUnit} from "utilities";

import {HistogramToolbarComponent} from "./HistogramToolbarComponent/HistogramToolbarComponent";

import "./HistogramComponent.scss";

@observer
export class HistogramComponent extends React.Component<WidgetProps> {
    private widgetId: string;
    private readonly cachedWidgetStore: HistogramWidgetStore;
    private readonly disposers: IReactionDisposer[] = [];

    public static get WidgetConfig(): DefaultWidgetConfig {
        return {
            id: "histogram",
            type: "histogram",
            minWidth: 400,
            minHeight: 225,
            defaultWidth: 650,
            defaultHeight: 225,
            title: "Histogram",
            isCloseable: true,
            helpType: HelpType.HISTOGRAM
        };
    }

    private currentLinePlotProps: LinePlotComponentProps;
    private currentHistogram: CARTA.Histogram.$Properties | null = null;

    get widgetStore(): HistogramWidgetStore {
        return this.cachedWidgetStore;
    }

    /** Whether the histogram that the settings of the widget ask for is there */
    @computed get isTargetData(): boolean {
        return !!this.shownHistogram;
    }

    @computed get histogramData(): CARTA.Histogram.$Properties | null {
        return this.shownHistogram?.histogram ?? null;
    }

    get plotData(): HistogramPlotData | null {
        const histogram = this.histogramData;
        const {isAutoScaledX, minX, maxX} = this.widgetStore;
        const plotData = getHistogramPlotData(histogram, !isAutoScaledX && minX != null && maxX != null ? {min: minX, max: maxX} : undefined, this.widgetStore.axisX);
        if (!plotData || !histogram?.bins) {
            return null;
        }

        // Cache automatic settings for histogram min and max values
        if (this.widgetStore.isCurrentAutoBounds) {
            // A zoomed plot has only a part of the histogram.
            const wholeData = isAutoScaledX ? plotData : (getHistogramPlotData(histogram, undefined, this.widgetStore.axisX) ?? plotData);
            this.widgetStore.cacheBounds(wholeData.xMin, wholeData.xMax);
            this.widgetStore.resetBounds();
        }

        // Cache automatic setting for the number of histogram bins
        if (this.widgetStore.isCurrentAutoBins) {
            this.widgetStore.cacheNumBins(histogram.bins.length);
            this.widgetStore.resetNumBins();
        }

        return plotData;
    }

    @computed get exportHeaders(): string[] {
        const frame = this.widgetStore.effectiveFrame;
        const regionId = this.widgetStore.effectiveRegionId;
        return frame && regionId !== null ? inputCommentsOf(frame, regionId, {histogram: this.shownHistogram?.pixels}) : [];
    }

    constructor(props: WidgetProps) {
        super(props);

        this.widgetId = props.id ?? "";
        const appStore = AppStore.Instance;
        // Check if this widget hasn't been assigned an ID yet
        if (!props.docked && props.id === HistogramComponent.WidgetConfig.type) {
            // Assign the next unique ID
            const id = appStore.widgetsStore.addWidget(HistogramComponent.WidgetConfig.type);
            if (id) {
                appStore.widgetsStore.changeWidgetId(props.id as string, id);
                this.widgetId = id;
            }
        } else {
            const widgetId = this.widgetId;
            if (widgetId && !appStore.widgetsStore.histogramWidgets.has(widgetId)) {
                appStore.widgetsStore.histogramWidgets.set(widgetId, new HistogramWidgetStore());
            }
        }
        this.cachedWidgetStore = appStore.widgetsStore.histogramWidgets.get(this.widgetId) ?? new HistogramWidgetStore();

        makeObservable(this);

        // Update widget title when region or coordinate changes
        this.disposers.push(
            autorun(() => {
                appStore.widgetsStore.setWidgetTitle(this.widgetId, this.widgetStore?.tabTitle ?? "Histogram");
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

    componentWillUnmount() {
        this.disposers.forEach(disposer => disposer());
        this.disposers.length = 0;
    }

    componentDidMount() {
        // Reset the zoom range when the image that the widget shows changes. A reaction runs at the
        // change, so a zoom range that is set right after it, such as one that a workspace restored,
        // stays. A zoom range that the widget has when it mounts belongs to the image it shows.
        this.disposers.push(
            reaction(
                () => this.widgetStore?.effectiveFrame,
                () => this.widgetStore?.clearXYBounds()
            )
        );
    }

    onGraphCursorMoved = _.throttle(x => {
        this.widgetStore.setCursor(x);
    }, 100);

    private genProfilerInfo = (unit: string): string[] => {
        const profilerInfo: string[] = [];
        // The histogram can be slower than the image, such as during an animation.
        const channel = this.shownHistogram?.channel;
        if (channel !== undefined && channel !== this.widgetStore.effectiveFrame?.chosen.channel) {
            profilerInfo.push(`Channel ${channel}`);
        }
        if (this.plotData) {
            if (this.widgetStore.isMouseMoveIntoLinePlots) {
                const nearest = binarySearchByX(this.plotData.values, this.widgetStore.cursorX);
                if (nearest?.point) {
                    let xValueLabel = formatNumber(nearest.point.x, (this.widgetStore.effectiveFrame?.pixelValueDecimals(nearest.point.x) ?? 5) + 1);
                    let yValueLabel = `${nearest.point.y !== 0.5 ? nearest.point.y : 0}`;
                    xValueLabel = withUnit(xValueLabel, unit);
                    if (nearest.point.y <= 1) {
                        yValueLabel += ` Count`;
                    } else {
                        yValueLabel += ` Counts`;
                    }
                    if (this.widgetStore.cursorX > this.plotData.xMax || this.widgetStore.cursorX < this.plotData.xMin) {
                        xValueLabel = `NaN`;
                        yValueLabel = `NaN`;
                    }
                    profilerInfo.push(`Cursor: ${xValueLabel}, ${yValueLabel}`);
                }
            }
        }
        return profilerInfo;
    };

    @computed private get shownHistogram(): ShownHistogram | undefined {
        const {effectiveFrame: frame, effectiveRegionId: regionId, coordinate, histogramConfig} = this.widgetStore;
        const stokes = frame ? stokesOfCoordinate(frame, coordinate) : undefined;
        if (!frame || regionId === null || stokes === undefined) {
            return undefined;
        }
        return AppStore.Instance.regionHistograms.get(frame.frameInfo.fileId)?.get(regionId)?.get(histogramKey(stokes, histogramConfig));
    }

    render() {
        const appStore = AppStore.Instance;
        const frame = this.widgetStore.effectiveFrame;

        if (!frame || !this.widgetStore) {
            return (
                <div className="histogram-widget">
                    <NonIdealState icon={"folder-open"} title={"No file loaded"} description={"Load a file using the menu"} />
                </div>
            );
        }

        let unit = "";
        if (frame && frame.headerUnit) {
            const effectivePolarization = this.widgetStore.effectivePolarization;
            if (effectivePolarization && [Polarizations.PFtotal, Polarizations.PFlinear].includes(effectivePolarization)) {
                unit = "%";
            } else if (effectivePolarization === Polarizations.Pangle) {
                unit = "degree";
            } else {
                unit = FormatIntensityUnit(frame.headerUnit);
            }
        }

        const imageName = frame.filename;
        const plotName = `channel ${this.shownHistogram?.channel ?? frame.shownChannel} histogram`;

        if (this.isTargetData || !this.currentLinePlotProps) {
            const linePlotProps: LinePlotComponentProps = {
                xLabel: unit ? `Value (${unit})` : "Value",
                yLabel: "Count",
                isDarkMode: appStore.isDarkTheme,
                imageName: imageName,
                plotName: plotName,
                isLogY: this.widgetStore.isLogScaleY,
                isHistogram: true,
                plotType: this.widgetStore.plotType,
                tickTypeY: TickType.Scientific,
                graphZoomedX: this.widgetStore.setXBounds,
                graphZoomedY: this.widgetStore.setYBounds,
                graphZoomedXY: this.widgetStore.setXYBounds,
                graphZoomReset: this.widgetStore.clearXYBounds,
                graphCursorMoved: this.onGraphCursorMoved,
                shouldScrollZoom: true,
                mouseEntered: this.widgetStore.setMouseMoveIntoLinePlots,
                borderWidth: this.widgetStore.lineWidth,
                pointRadius: this.widgetStore.linePlotPointSize,
                zeroLineWidth: 2,
                testId: this.widgetId
            };

            // the markers must follow the plot: no cached histogram when the plot is rebuilt without data
            this.currentHistogram = null;
            if (frame.renderConfig?.histogram?.bins?.length) {
                const currentPlotData = this.plotData;
                this.currentHistogram = currentPlotData ? this.histogramData : null;
                if (currentPlotData) {
                    linePlotProps.data = currentPlotData.values;
                    linePlotProps.axisX = this.widgetStore.axisX;

                    // set line color
                    linePlotProps.lineColor = getColorForTheme(this.widgetStore.primaryLineColor);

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

                linePlotProps.comments = this.exportHeaders;
            }

            this.currentLinePlotProps = linePlotProps;
        }

        const ends = getHistogramEnds(this.histogramData, {min: this.currentLinePlotProps.xMin, max: this.currentLinePlotProps.xMax}, this.widgetStore.axisX);
        const setSelectedRange = appStore.maskEditor.receiverOf(frame, stokesOfCoordinate(frame, this.widgetStore.coordinate), ends);
        const selectingProps = setSelectedRange && {selectingMode: LinePlotSelectingMode.HORIZONTAL, setSelectedRange};
        const markers = this.widgetStore.isMeanRmsVisible ? genMeanRmsMarkers(this.currentHistogram, appStore.isDarkTheme) : [];

        return (
            <div className="histogram-widget">
                <div className="histogram-container">
                    <HistogramToolbarComponent widgetStore={this.widgetStore} />
                    <div className="histogram-plot">
                        <LinePlotComponent {...this.currentLinePlotProps} {...selectingProps} markers={markers} />
                    </div>
                    <div>
                        <ProfilerInfoComponent info={this.genProfilerInfo(unit)} />
                    </div>
                </div>
            </div>
        );
    }
}
