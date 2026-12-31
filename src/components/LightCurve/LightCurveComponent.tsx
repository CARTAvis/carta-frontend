import * as React from "react";
import {Button, Colors, FormGroup, HTMLSelect, Icon, NonIdealState, ProgressBar, Tag, Tooltip} from "@blueprintjs/core";
import {action, computed, type IReactionDisposer, makeObservable, observable, reaction} from "mobx";
import {observer} from "mobx-react";
import type {Subscription} from "rxjs";
import tinycolor from "tinycolor2";

import {LinePlotComponent, type LinePlotComponentProps} from "components/Shared/LinePlot/LinePlotComponent";
import type {MultiPlotProps} from "components/Shared/LinePlot/PlotContainer/PlotContainerComponent";
import {ResizeDetector} from "components/Shared/ResizeDetector/ResizeDetector";
import {ScrollingRow} from "components/Shared/ScrollingRow/ScrollingRow";
import {HelpType, PlotType, RegionId, TickType} from "enums";
import {FormatIntensityUnit} from "models";
import {BackendService} from "services";
import {AppStore, type DefaultWidgetConfig, TimeSeriesStore, type WidgetProps} from "stores";
import type {LightCurve} from "stores/LightCurve/LightCurve";
import {hasMuchLeft, isMeasurable, keyOfElement, LIGHT_CURVE_STATISTICS, LightCurveMethod, type LightCurveSample, timeTextOf} from "stores/LightCurve/measurement";
import {reducePoints} from "stores/LightCurve/plotReduction";
import {type LightCurvePlotPoint, LightCurveWidgetStore, MAX_LIGHT_CURVES} from "stores/Widgets";
import {clamp, exportTsvFile, getColorForTheme, toFixed} from "utilities";

import "./LightCurveComponent.scss";

/** A region that the user moves is measured again after it stops for this time, in ms. */
const UPDATE_DELAY = 300;

/** The opacity of a point that is not above the noise */
const FAINT_OPACITY = 0.35;

/** Returns a value with its error. The error has two digits, and the value ends at the same place. */
function formatMeasured(value: number, error: number | undefined): string {
    if (error === undefined || !(error > 0)) {
        return `${Number(value.toPrecision(4))}`;
    }
    const digits = clamp(1 - Math.floor(Math.log10(error)), 0, 12);
    return `${value.toFixed(digits)} ± ${error.toFixed(digits)}`;
}

/** How the brightness in a region changes with time, over the images of a time series or the times of a cube */
@observer
export class LightCurveComponent extends React.Component<WidgetProps> {
    public static get WidgetConfig(): DefaultWidgetConfig {
        return {
            id: "light-curve",
            type: "light-curve",
            minWidth: 400,
            minHeight: 260,
            defaultWidth: 720,
            defaultHeight: 380,
            title: "Light Curve",
            isCloseable: true,
            helpType: HelpType.LIGHT_CURVE
        };
    }

    private readonly widgetId: string;
    private readonly widgetStore: LightCurveWidgetStore;
    private readonly disposers: IReactionDisposer[] = [];
    private readonly subscriptions: Subscription[] = [];

    @observable private cursorX: number | undefined = undefined;
    @observable private plotWidth: number = 0;

    constructor(props: WidgetProps) {
        super(props);
        makeObservable(this);
        const {widgetsStore} = AppStore.Instance;
        let id = props.id;
        if (!props.docked && id === LightCurveComponent.WidgetConfig.type) {
            const newId = widgetsStore.addWidget(LightCurveComponent.WidgetConfig.type);
            if (newId) {
                widgetsStore.changeWidgetId(props.id, newId);
                id = newId;
            }
        }
        this.widgetId = id;
        const known = widgetsStore.lightCurveWidgets.get(id);
        this.widgetStore = known ?? new LightCurveWidgetStore();
        if (!known) {
            widgetsStore.lightCurveWidgets.set(id, this.widgetStore);
        }
    }

    componentDidMount() {
        const {lightCurvePositionStream, lightCurveInfoStream, lightCurvePointsStream, progressStream} = BackendService.Instance;
        const each = (handle: (curve: LightCurve) => void) => action(() => this.widgetStore.curves.forEach(handle))();
        this.subscriptions.push(
            lightCurvePositionStream.subscribe(({requestId, message}) => each(curve => curve.handlePosition(requestId, message))),
            lightCurveInfoStream.subscribe(({requestId, message}) => each(curve => curve.handleInfo(requestId, message))),
            lightCurvePointsStream.subscribe(({requestId, message}) => each(curve => curve.handlePoints(requestId, message))),
            progressStream.subscribe(({requestId, progress}) => each(curve => curve.handleProgress(requestId, progress.progress)))
        );
        this.disposers.push(
            reaction(
                () => this.widgetStore.curves.map(({id, wish, isUpdateNeeded}) => `${id}:${isUpdateNeeded}:${typeof wish === "string" ? wish : wish.key}`).join("\n"),
                () => this.widgetStore.curves.forEach(curve => curve.update()),
                {delay: UPDATE_DELAY, fireImmediately: true}
            ),
            reaction(
                () => this.widgetStore.timePositions,
                () => this.widgetStore.dropEmptyZoom()
            )
        );
    }

    componentWillUnmount() {
        this.subscriptions.forEach(subscription => subscription.unsubscribe());
        this.disposers.forEach(disposer => disposer());
        this.widgetStore.curves.forEach(curve => curve.cancel());
    }

    @action private handleResized = (width: number) => {
        this.plotWidth = width;
    };

    @action private handleCursorMoved = (x: number) => {
        this.cursorX = x;
    };

    /** The sample of the time that is nearest to a place on the axis, of the selected curve if it has a value there */
    private nearestSample(x: number): LightCurveSample | undefined {
        const {selectedCurve} = this.widgetStore;
        const points = this.widgetStore.pointsOf(selectedCurve);
        const distance = (point: LightCurvePlotPoint) => Math.abs(point.x - x);
        return points.reduce<LightCurvePlotPoint | undefined>((nearest, point) => (!nearest || distance(point) < distance(nearest) ? point : nearest), undefined)?.sample;
    }

    private handleClicked = (x: number) => {
        const sample = this.nearestSample(x);
        if (sample) {
            TimeSeriesStore.Instance.goToElement(sample.element);
        }
    };

    private exportData = () => {
        const {curves} = this.widgetStore;
        curves.forEach((curve, i) => curve.samples.length && exportTsvFile(AppStore.Instance.activeFrame?.filename ?? "images", `light-curve${curves.length > 1 ? `-${i + 1}` : ""}`, this.widgetStore.tableOf(curve)));
    };

    @computed private get plots(): Map<string, MultiPlotProps> {
        const {curves, plotType, pointSize, lineWidth, selectedCurve, zoom} = this.widgetStore;
        const plots = new Map<string, MultiPlotProps>();
        const {fullRange} = this;
        if (!fullRange) {
            return plots;
        }
        for (const curve of curves) {
            const allPoints = this.widgetStore.pointsOf(curve).map(({x, y, error, isDetected}) => ({x, y, isDetected, errorRange: error === undefined ? undefined : ([y - error, y + error] as [number, number])}));
            if (!allPoints.length) {
                continue;
            }
            const points = reducePoints(allPoints, zoom.xMin ?? fullRange.xMin, zoom.xMax ?? fullRange.xMax, Math.floor(this.plotWidth));
            const color = getColorForTheme(curve.color);
            const faint = tinycolor(color).setAlpha(FAINT_OPACITY).toRgbString();
            const data = points.map(({x, y}) => ({x, y}));
            const common = {imageName: "", plotName: curve.name, data, order: curve === selectedCurve ? 0 : 1};
            if (plotType !== PlotType.POINTS) {
                plots.set(`${curve.id}-line`, {...common, type: plotType, borderColor: color, borderWidth: lineWidth, order: 2});
            }
            plots.set(`${curve.id}`, {
                ...common,
                type: PlotType.POINTS,
                borderColor: color,
                pointRadius: pointSize,
                pointColors: points.map(({isDetected}) => (isDetected ? color : faint)),
                errorRanges: points.map(({errorRange}) => errorRange)
            });
        }
        return plots;
    }

    /** The limits of the axes that show all points with their errors */
    @computed private get fullRange(): {xMin: number; xMax: number; yMin: number; yMax: number} | undefined {
        const points = this.widgetStore.curves.flatMap(curve => this.widgetStore.pointsOf(curve));
        if (!points.length) {
            return undefined;
        }
        const range = {xMin: Infinity, xMax: -Infinity, yMin: Infinity, yMax: -Infinity};
        for (const {x, y, error = 0} of points) {
            range.xMin = Math.min(range.xMin, x);
            range.xMax = Math.max(range.xMax, x);
            range.yMin = Math.min(range.yMin, y - error);
            range.yMax = Math.max(range.yMax, y + error);
        }
        // Zero says how large a change is, if it is not far away.
        if (range.yMin > 0 && range.yMin < 0.5 * range.yMax) {
            range.yMin = 0;
        }
        const padX = 0.04 * (range.xMax - range.xMin) || 0.5;
        const padY = 0.06 * (range.yMax - range.yMin) || Math.abs(range.yMax) * 0.1 || 1;
        return {xMin: range.xMin - padX, xMax: range.xMax + padX, yMin: range.yMin - padY, yMax: range.yMax + padY};
    }

    private renderToolbar() {
        const {widgetStore} = this;
        const curve = widgetStore.selectedCurve;
        const frame = AppStore.Instance.activeFrame;
        const regions = frame?.regionSet?.regions.filter(isMeasurable) ?? [];
        const currentSample = curve.samples[TimeSeriesStore.Instance.currentMeasurableIndex];
        const isHidden = !!currentSample && widgetStore.hiddenKeys.has(keyOfElement(currentSample.element));
        const change = widgetStore.changeCurve;
        // The region can be one of an image that is not active now.
        const regionOptions = curve.region && curve.regionId !== RegionId.ACTIVE && !regions.includes(curve.region.region) ? [...regions, curve.region.region] : regions;
        return (
            <ScrollingRow className="light-curve-toolbar" isDraggable={true}>
                <FormGroup label="Region" inline={true}>
                    <HTMLSelect value={curve.regionId} onChange={ev => change({regionId: parseInt(ev.currentTarget.value)})} data-testid="light-curve-region">
                        <option value={RegionId.ACTIVE}>Active</option>
                        {regionOptions.map(({regionId, nameString}) => (
                            <option key={regionId} value={regionId}>
                                {nameString}
                            </option>
                        ))}
                    </HTMLSelect>
                </FormGroup>
                <FormGroup label="Method" inline={true}>
                    <HTMLSelect
                        value={curve.method === LightCurveMethod.PointSource ? curve.method : curve.statistic}
                        onChange={ev => {
                            const {value} = ev.currentTarget;
                            change(value === LightCurveMethod.PointSource ? {method: LightCurveMethod.PointSource} : {method: LightCurveMethod.Statistics, statistic: parseInt(value)});
                        }}
                        data-testid="light-curve-method"
                    >
                        <option value={LightCurveMethod.PointSource}>Point source</option>
                        <optgroup label="Pixels of the region">
                            {LIGHT_CURVE_STATISTICS.map(({value, label}) => (
                                <option key={value} value={value}>
                                    {label}
                                </option>
                            ))}
                        </optgroup>
                    </HTMLSelect>
                </FormGroup>
                {curve.polarizationOptions && (
                    <FormGroup label="Polarization" inline={true}>
                        <HTMLSelect value={curve.coordinate} onChange={ev => change({coordinate: ev.currentTarget.value})} options={[{value: "z", label: "Current"}, ...curve.polarizationOptions]} data-testid="light-curve-polarization" />
                    </FormGroup>
                )}
                {currentSample && (
                    <Tooltip content={isHidden ? "Show the current time in the plot" : "Hide the current time from the plot. The table keeps it."}>
                        <Button icon={isHidden ? "eye-open" : "eye-off"} variant="minimal" onClick={() => widgetStore.toggleHidden(currentSample)} data-testid="light-curve-hide" />
                    </Tooltip>
                )}
                <Tooltip content={widgetStore.curves.length < MAX_LIGHT_CURVES ? "Add a curve" : `There can be ${MAX_LIGHT_CURVES} curves`}>
                    <Button icon="plus" variant="minimal" onClick={widgetStore.addCurve} disabled={widgetStore.curves.length >= MAX_LIGHT_CURVES} data-testid="light-curve-add" />
                </Tooltip>
            </ScrollingRow>
        );
    }

    private renderCurveList() {
        const {curves, selectedCurve, selectCurve, removeCurve} = this.widgetStore;
        return (
            curves.length > 1 && (
                <div className="light-curve-list">
                    {curves.map(curve => (
                        <Tag key={curve.id} minimal={curve !== selectedCurve} interactive={true} onClick={() => selectCurve(curve)} onRemove={() => removeCurve(curve)} data-testid="light-curve-tag">
                            <Icon icon="full-circle" size={10} color={getColorForTheme(curve.color)} /> {curve.name}
                        </Tag>
                    ))}
                </div>
            )
        );
    }

    /** The measurement under the pointer, or else that of the current time */
    private renderSample() {
        const {samples} = this.widgetStore.selectedCurve;
        const sample = this.cursorX === undefined ? samples[TimeSeriesStore.Instance.currentMeasurableIndex] : this.nearestSample(this.cursorX);
        if (!sample) {
            return null;
        }
        const {element, value, error, unit, problem} = sample;
        const isHidden = this.widgetStore.hiddenKeys.has(keyOfElement(element));
        const measured = value === undefined ? (problem ?? "Not calculated yet") : `${formatMeasured(value, error)} ${FormatIntensityUnit(unit)}${error ? `, S/N ${toFixed(value / error, 1)}` : ""}`;
        const isDoubtful = value !== undefined && hasMuchLeft(sample);
        return [timeTextOf(element), measured, ...(isDoubtful ? ["does not look like a single point"] : []), element.frame.filename, ...(isHidden ? ["hidden"] : [])].join(" · ");
    }

    private renderStatus() {
        const {summary, warnings} = this.widgetStore;
        return (
            <div className="light-curve-status">
                {warnings.length > 0 && (
                    <Tooltip
                        content={
                            <ul className="light-curve-warnings">
                                {warnings.map(warning => (
                                    <li key={warning}>{warning}</li>
                                ))}
                            </ul>
                        }
                    >
                        <Tag intent="warning" icon="warning-sign" minimal={true} data-testid="light-curve-warnings">
                            {warnings.length}
                        </Tag>
                    </Tooltip>
                )}
                <span className="light-curve-summary" title={summary} data-testid="light-curve-summary">
                    {summary}
                </span>
            </div>
        );
    }

    private renderPlot() {
        const {widgetStore, plots, fullRange} = this;
        const {isDarkTheme} = AppStore.Instance;
        const {selectedCurve, zoom, unit} = widgetStore;
        if (!fullRange) {
            const isRunning = selectedCurve.progress !== undefined;
            return <NonIdealState icon={isRunning ? "time" : "timeline-line-chart"} title={isRunning ? "Measuring" : "No light curve"} description={isRunning ? undefined : (selectedCurve.error ?? widgetStore.warnings[0])} />;
        }
        const {measurableElements, currentMeasurableIndex: currentIndex} = TimeSeriesStore.Instance;
        const current = measurableElements[currentIndex];
        const label = widgetStore.valueLabel;
        const props: LinePlotComponentProps = {
            xLabel: widgetStore.timeLabel,
            yLabel: unit ? `${label} (${FormatIntensityUnit(unit)})` : label,
            isDarkMode: isDarkTheme,
            imageName: AppStore.Instance.activeFrame?.filename,
            plotName: "light-curve",
            plotType: PlotType.POINTS,
            tickTypeY: TickType.Automatic,
            getTicksX: widgetStore.getTimeTicks,
            multiPlotPropsMap: plots,
            xMin: zoom.xMin ?? fullRange.xMin,
            xMax: zoom.xMax ?? fullRange.xMax,
            yMin: zoom.yMin ?? fullRange.yMin,
            yMax: zoom.yMax ?? fullRange.yMax,
            graphZoomedX: (xMin, xMax) => widgetStore.setZoom({...widgetStore.zoom, xMin, xMax}),
            graphZoomedY: (yMin, yMax) => widgetStore.setZoom({...widgetStore.zoom, yMin, yMax}),
            graphZoomedXY: (xMin, xMax, yMin, yMax) => widgetStore.setZoom({xMin, xMax, yMin, yMax}),
            graphZoomReset: () => widgetStore.setZoom({}),
            graphClicked: this.handleClicked,
            graphCursorMoved: this.handleCursorMoved,
            exportData: this.exportData,
            shouldScrollZoom: true,
            zeroLineWidth: 1,
            markers: current ? [{value: widgetStore.positionOf(current.mjdUtc, currentIndex), id: "marker-current-time", draggable: false, horizontal: false, color: isDarkTheme ? Colors.RED4 : Colors.RED2, opacity: 0.6}] : [],
            testId: this.widgetId
        };
        return <LinePlotComponent {...props} />;
    }

    render() {
        const {progress} = this.widgetStore.selectedCurve;
        return (
            <div className="light-curve-widget" onMouseLeave={action(() => (this.cursorX = undefined))}>
                {this.renderToolbar()}
                {this.renderCurveList()}
                <div className="light-curve-progress">{progress !== undefined && <ProgressBar value={progress} intent="primary" />}</div>
                <ResizeDetector onResize={this.handleResized} throttleTime={UPDATE_DELAY}>
                    <div className="light-curve-plot">{this.renderPlot()}</div>
                </ResizeDetector>
                <div className="light-curve-sample" data-testid="light-curve-sample">
                    {this.renderSample()}
                </div>
                {this.renderStatus()}
            </div>
        );
    }
}
