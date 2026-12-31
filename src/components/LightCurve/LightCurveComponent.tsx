import * as React from "react";
import {Button, ButtonGroup, Colors, FormGroup, HTMLSelect, NonIdealState, ProgressBar, Tag, Tooltip} from "@blueprintjs/core";
import type {ChartArea} from "chart.js";
import classNames from "classnames";
import {action, computed, type IReactionDisposer, makeObservable, observable, reaction} from "mobx";
import {observer} from "mobx-react";
import type {Subscription} from "rxjs";
import tinycolor from "tinycolor2";

import {LinePlotComponent, type LinePlotComponentProps} from "components/Shared/LinePlot/LinePlotComponent";
import type {MultiPlotProps} from "components/Shared/LinePlot/PlotContainer/PlotContainerComponent";
import type {PlotStrip} from "components/Shared/LinePlot/PlotContainer/plotStrip";
import {ResizeDetector} from "components/Shared/ResizeDetector/ResizeDetector";
import {ScrollingRow} from "components/Shared/ScrollingRow/ScrollingRow";
import {HelpType, PlotType, PointShape, RegionId, TickType} from "enums";
import {FormatIntensityUnit} from "models";
import {BackendService} from "services";
import {AppStore, type DefaultWidgetConfig, TimeSeriesStore, type WidgetProps} from "stores";
import type {Band} from "stores/LightCurve/bands";
import {MODELS, ratioText, shortResult} from "stores/LightCurve/fitText";
import type {LightCurve} from "stores/LightCurve/LightCurve";
import {hasMuchLeft, isMeasurable, keyOfElement, LIGHT_CURVE_STATISTICS, LightCurveMethod, type LightCurveSample} from "stores/LightCurve/measurement";
import {nearestPoint, type PlotRange, plotRangeOf, withLimits} from "stores/LightCurve/plotRange";
import {reducePoints} from "stores/LightCurve/plotReduction";
import {formatEta, formatMean, formatMeasured, formatScatter} from "stores/LightCurve/valueText";
import {ETA_TEXT, type LightCurvePlotPoint, LightCurveScale, LightCurveTimeFormat, LightCurveWidgetStore, MAX_LIGHT_CURVES, type ModelLine, type ModelPoint, SCATTER_TEXT} from "stores/Widgets";
import {exportTsvFile, formatMjdUtcAsIso, getColorForTheme, toFixed} from "utilities";

import {LightCurveDetailsComponent} from "./LightCurveDetailsComponent";
import {PointShapeIcon} from "./PointShapeIcon";

import "./LightCurveComponent.scss";

/** A region that the user moves is measured again after it stops for this time, in ms. */
const UPDATE_DELAY = 300;

/** The opacity of a point that is not above the noise */
const FAINT_OPACITY = 0.35;
/** In a narrower widget, in pixels, the texts leave out what is not needed. */
const LEAST_WIDE = 560;
/** The pointer is at a model if its line is nearer than this, in pixels, and no point is nearer. */
const MODEL_REACH = 12;
/** The model can make the vertical axis longer by this part, at each end. */
const MODEL_PADDING = 0.25;
const MODEL_WIDTH = 1.5;
/** The space at both ends of a folded curve, in cycles */
const PHASE_PADDING = 0.03;
/** The height of the residuals, in pixels, also in a narrow widget */
const RESIDUAL_HEIGHT = 62;
const RESIDUAL_HEIGHT_NARROW = 44;
/** With the residuals, the plot and its axis need this height, in pixels. A lower widget leaves the residuals out. */
const LEAST_PLOT_HEIGHT = 140;

/** Where the pointer is in the plot, in the values of the curves. `chartArea` has the size of the plot. */
interface Place {
    x: number;
    y?: number;
    chartArea?: ChartArea;
}

/** A measurement of a curve, with its point if it is drawn */
interface Reading {
    curve: LightCurve;
    sample: LightCurveSample;
    point?: LightCurvePlotPoint;
}

/** A place on the line of a model */
interface ModelReading extends Pick<ModelLine, "curve" | "band"> {
    point: ModelPoint;
}

/** Returns the range with the lines of the models, but not all of a very high one. */
function withModel(range: PlotRange, lines: readonly ModelLine[], isLogY: boolean): PlotRange {
    const toPosition = (value: number) => (isLogY ? Math.log10(value) : value);
    const toValue = (position: number) => (isLogY ? 10 ** position : position);
    let [low, high] = [toPosition(range.yMin), toPosition(range.yMax)];
    const more = MODEL_PADDING * (high - low);
    const [least, most] = [low - more, high + more];
    for (const {points} of lines) {
        for (const {y} of points) {
            const position = toPosition(y);
            if (isFinite(position)) {
                low = Math.min(low, Math.max(position, least));
                high = Math.max(high, Math.min(position, most));
            }
        }
    }
    return {...range, yMin: toValue(low), yMax: toValue(high)};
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

    @observable.ref private cursor: Place | undefined = undefined;
    @observable private plotWidth: number = 0;
    @observable private plotHeight: number = 0;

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
                // A new array each time, so that a fit that is still needed after the points change again starts.
                () => [this.widgetStore.isFitNeeded, this.widgetStore.fitInputs],
                () => this.widgetStore.updateFits(),
                {fireImmediately: true}
            ),
            reaction(
                () => this.widgetStore.axisKey,
                () => this.widgetStore.resetZoomX()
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
        this.widgetStore.cancel();
    }

    @action private handleResized = (width: number, height: number) => {
        this.plotWidth = width;
        this.plotHeight = height;
    };

    @action private handleCursorMoved = (x: number, y?: number, chartArea?: ChartArea) => {
        this.cursor = this.placeOf(x, y, chartArea);
    };

    /** The plot can have another unit than the curves, such as mJy. */
    private placeOf(x: number, y: number | undefined, chartArea: ChartArea | undefined): Place {
        return {x, y: y === undefined ? undefined : y / this.widgetStore.displayUnit.factor, chartArea};
    }

    /** The drawn point of any curve that is nearest to a place in the plot */
    private nearest({x, y, chartArea}: Place): (Reading & {distance: number}) | undefined {
        const {range, widgetStore} = this;
        if (!range) {
            return undefined;
        }
        const isInPlot = ({x, y}: LightCurvePlotPoint) => x >= range.xMin && x <= range.xMax && y >= range.yMin && y <= range.yMax;
        const points = widgetStore.curves.flatMap(curve =>
            widgetStore
                .drawnPointsOf(curve)
                .filter(isInPlot)
                .map(point => ({...point, curve}))
        );
        // Without the size of the plot, only the time counts.
        const [width, height] = chartArea ? [chartArea.right - chartArea.left, chartArea.bottom - chartArea.top] : [1, 1];
        const nearest = nearestPoint(points, x, chartArea && y, range, width, height, widgetStore.isLogarithmic);
        return nearest && {curve: nearest.point.curve, sample: nearest.point.sample, point: nearest.point, distance: nearest.distance};
    }

    /** The model under the pointer, if no point is nearer */
    @computed private get modelReading(): ModelReading | undefined {
        const {cursor, range, widgetStore} = this;
        if (!cursor?.chartArea || cursor.y === undefined || !range) {
            return undefined;
        }
        const {left, right, top, bottom} = cursor.chartArea;
        let shortest = Math.min(MODEL_REACH, this.nearest(cursor)?.distance ?? Infinity);
        let reading: ModelReading | undefined;
        for (const {curve, band, points} of widgetStore.modelLines) {
            const nearest = nearestPoint(points, cursor.x, cursor.y, range, right - left, bottom - top, widgetStore.isLogarithmic);
            if (nearest && nearest.distance < shortest) {
                shortest = nearest.distance;
                reading = {curve, band, point: nearest.point};
            }
        }
        return reading;
    }

    /** What the lines below the plot tell: the point under the pointer, or else the selected curve at the current time */
    @computed private get reading(): Reading | undefined {
        const pointed = this.cursor && this.nearest(this.cursor);
        if (pointed) {
            return pointed;
        }
        const {selectedCurve: curve} = this.widgetStore;
        const sample = curve.samples[TimeSeriesStore.Instance.currentMeasurableIndex];
        return sample && {curve, sample, point: this.widgetStore.pointsOf(curve).find(point => keyOfElement(point.sample.element) === keyOfElement(sample.element))};
    }

    private handleClicked = (x: number, y?: number, chartArea?: ChartArea) => {
        const sample = this.nearest(this.placeOf(x, y, chartArea))?.sample;
        if (sample) {
            TimeSeriesStore.Instance.goToElement(sample.element);
        }
    };

    private exportData = () => {
        const {curves} = this.widgetStore;
        curves.forEach((curve, i) => curve.samples.length && exportTsvFile(AppStore.Instance.activeFrame?.filename ?? "images", `light-curve${curves.length > 1 ? `-${i + 1}` : ""}`, this.widgetStore.tableOf(curve)));
    };

    @computed private get plots(): Map<string, MultiPlotProps> {
        const {curves, plotType, pointSize, lineWidth, selectedCurve} = this.widgetStore;
        const plots = new Map<string, MultiPlotProps>();
        const {range} = this;
        const {factor} = this.widgetStore.displayUnit;
        if (!range) {
            return plots;
        }
        const {bands} = this.widgetStore;
        for (const curve of curves) {
            const pointsOfCurve = this.widgetStore.drawnPointsOf(curve);
            for (const band of bands) {
                const allPoints = pointsOfCurve
                    .filter(({bandKey}) => bandKey === band.key)
                    .map(({x, y, error, isDetected, isUpperLimit}) => ({
                        x,
                        y: y * factor,
                        isDetected,
                        isUpperLimit,
                        errorRange: error === undefined ? undefined : ([(y - error) * factor, (y + error) * factor] as [number, number])
                    }));
                if (!allPoints.length) {
                    continue;
                }
                const {points, errors} = reducePoints(allPoints, range.xMin, range.xMax, Math.floor(this.plotWidth));
                const {color: autoColor, shape} = this.widgetStore.styleOf(curve, band);
                const color = getColorForTheme(autoColor);
                const faint = tinycolor(color).setAlpha(FAINT_OPACITY).toRgbString();
                const data = points.map(({x, y}) => ({x, y}));
                const id = `${curve.id}-${band.key}`;
                const common = {imageName: "", plotName: curve.name, data, order: curve === selectedCurve ? 0 : 1};
                // In a folded curve, the next point is one of another cycle.
                if (plotType !== PlotType.POINTS && !this.widgetStore.isFolded) {
                    // An arrow says only that the brightness is lower, so the line leaves it out.
                    plots.set(`${id}-line`, {...common, data: data.filter((_, i) => !points[i].isUpperLimit), type: plotType, borderColor: color, borderWidth: lineWidth, order: curve === selectedCurve ? 2 : 3});
                }
                plots.set(id, {
                    ...common,
                    type: PlotType.POINTS,
                    borderColor: color,
                    pointRadius: pointSize,
                    pointShape: shape,
                    pointColors: points.map(({isDetected, isUpperLimit}) => (isDetected || isUpperLimit ? color : faint)),
                    upperLimits: points.map(({isUpperLimit}) => isUpperLimit),
                    errorRanges: points.map(({errorRange}) => errorRange),
                    errorColumns: errors.map(({x, y, isDetected}) => ({x, y, color: isDetected ? color : faint}))
                });
            }
        }
        for (const {curve, band, isPale, points} of this.widgetStore.modelLines) {
            const color = getColorForTheme(this.widgetStore.styleOf(curve, band).color);
            plots.set(`${curve.id}-${band.key}-model`, {
                imageName: "",
                plotName: `${curve.name}, model`,
                data: points.map(({x, y}) => ({x, y: y * factor})),
                type: PlotType.LINES,
                borderColor: isPale ? tinycolor(color).setAlpha(FAINT_OPACITY).toRgbString() : color,
                borderWidth: MODEL_WIDTH,
                // Above the points
                order: -1
            });
        }
        return plots;
    }

    @computed private get fullRange(): PlotRange | undefined {
        const {curves, isLogarithmic, limits} = this.widgetStore;
        const range = plotRangeOf(
            curves.flatMap(curve => this.widgetStore.pointsOf(curve)),
            isLogarithmic
        );
        const {isFolded, phaseCycles} = this.widgetStore;
        const whole = range && isFolded ? {...range, xMin: -PHASE_PADDING, xMax: phaseCycles + PHASE_PADDING} : range;
        return whole && withLimits(withModel(whole, this.widgetStore.modelLines, isLogarithmic), limits, isLogarithmic);
    }

    /** The residuals of all models, for the strip below the plot */
    @computed private get residualStrip(): PlotStrip | undefined {
        const {widgetStore, range, isNarrow} = this;
        const {residuals, hasResiduals, isLogarithmic, pointSize, displayUnit} = widgetStore;
        const height = isNarrow ? RESIDUAL_HEIGHT_NARROW : RESIDUAL_HEIGHT;
        if (!hasResiduals || !range || !residuals.length || this.plotHeight < LEAST_PLOT_HEIGHT + height) {
            return undefined;
        }
        return {
            height,
            label: isLogarithmic ? "Value / model" : `Residuals${displayUnit.unit && ` (${FormatIntensityUnit(displayUnit.unit)})`}`,
            middle: isLogarithmic ? 1 : 0,
            series: residuals.map(({curve, band, points}) => {
                const {color: autoColor, shape} = widgetStore.styleOf(curve, band);
                const color = getColorForTheme(autoColor);
                const faint = tinycolor(color).setAlpha(FAINT_OPACITY).toRgbString();
                const shown = reducePoints(points, range.xMin, range.xMax, Math.floor(this.plotWidth)).points;
                return {shape, radius: Math.max(1, pointSize * 0.75), points: shown.map(({x, y, isDetected}) => ({x, y: isLogarithmic ? y : y * displayUnit.factor, color: isDetected ? color : faint}))};
            })
        };
    }

    /** The limits of the axes as they are shown */
    private get range(): PlotRange | undefined {
        const {fullRange} = this;
        const {xMin, xMax, yMin, yMax} = this.widgetStore.zoom;
        return fullRange && {xMin: xMin ?? fullRange.xMin, xMax: xMax ?? fullRange.xMax, yMin: yMin ?? fullRange.yMin, yMax: yMax ?? fullRange.yMax};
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
                    <Tooltip content={isHidden ? "Use the current time again" : "Leave out the current time from the plot, the mean, the scatter and η. The table keeps it."}>
                        <Button icon={isHidden ? "eye-open" : "eye-off"} variant="minimal" onClick={() => widgetStore.toggleHidden(currentSample)} data-testid="light-curve-hide" />
                    </Tooltip>
                )}
                <Tooltip content={widgetStore.curves.length < MAX_LIGHT_CURVES ? "Add a curve" : `There can be ${MAX_LIGHT_CURVES} curves`}>
                    <Button icon="plus" variant="minimal" onClick={widgetStore.addCurve} disabled={widgetStore.curves.length >= MAX_LIGHT_CURVES} data-testid="light-curve-add" />
                </Tooltip>
                <ButtonGroup className="light-curve-scale">
                    <Button size="small" text="Linear" active={!widgetStore.isLogarithmic} onClick={() => widgetStore.setValueScale(LightCurveScale.Linear)} data-testid="light-curve-linear" />
                    <Button size="small" text="Log" active={widgetStore.isLogarithmic} onClick={() => widgetStore.setValueScale(LightCurveScale.Logarithmic)} data-testid="light-curve-log" />
                </ButtonGroup>
            </ScrollingRow>
        );
    }

    /** The labels of the curves and of the bands, in one row */
    private renderLabels() {
        const {widgetStore, isNarrow} = this;
        const {curves, selectedCurve, selectCurve, removeCurve, bands} = widgetStore;
        const [hasCurves, hasBands] = [curves.length > 1, bands.length > 1];
        const {hasModel} = widgetStore;
        if (!hasCurves && !hasBands && !hasModel) {
            return null;
        }
        const {isDarkTheme} = AppStore.Instance;
        const neutral = isDarkTheme ? Colors.GRAY4 : Colors.GRAY1;
        const unit = isNarrow ? bands.find(band => band.unit)?.unit : undefined;
        return (
            <div className="light-curve-list">
                {hasCurves &&
                    curves.map(curve => (
                        <Tag
                            key={curve.id}
                            minimal={curve !== selectedCurve}
                            interactive={true}
                            title={`${curve.name}. Click to choose this curve for the toolbar and the settings`}
                            onClick={() => selectCurve(curve)}
                            onRemove={() => removeCurve(curve)}
                            data-testid="light-curve-tag"
                        >
                            <PointShapeIcon shape={PointShape.Circle} color={getColorForTheme(curve.color)} /> {isNarrow ? widgetStore.shortNameOf(curve) : curve.name}
                        </Tag>
                    ))}
                {hasCurves && hasBands && <span className="light-curve-list-divider" />}
                {hasBands &&
                    bands.map(band => {
                        const isHidden = widgetStore.isBandHidden(band);
                        return (
                            <Tag
                                key={band.key}
                                className={classNames("light-curve-band", {"is-hidden": isHidden})}
                                minimal={true}
                                interactive={true}
                                title={`Click to ${isHidden ? "show" : "hide"} this band`}
                                aria-pressed={!isHidden}
                                onClick={() => widgetStore.toggleBand(band)}
                                data-testid="light-curve-band"
                            >
                                <PointShapeIcon shape={band.shape} color={isHidden || hasCurves ? neutral : getColorForTheme(band.color)} />{" "}
                                <span>
                                    {band.label}
                                    {isNarrow ? "" : band.unit}
                                </span>
                            </Tag>
                        );
                    })}
                {unit && hasBands && <span className="light-curve-list-unit">{unit.trim()}</span>}
                {hasModel && (hasCurves || hasBands) && <span className="light-curve-list-divider" />}
                {curves.map(curve => {
                    const {model, isShown, toggleShown} = curve.fit;
                    return (
                        model && (
                            <Tag
                                key={`model-${curve.id}`}
                                className={classNames("light-curve-band", {"is-hidden": !isShown})}
                                minimal={true}
                                interactive={true}
                                title={`Click to ${isShown ? "hide" : "show"} the model`}
                                aria-pressed={isShown}
                                onClick={toggleShown}
                                data-testid="light-curve-model"
                            >
                                <svg className="point-shape-icon" width={16} height={12} aria-hidden={true}>
                                    <line x1={0} x2={16} y1={6} y2={6} stroke={isShown && hasCurves ? getColorForTheme(curve.color) : neutral} strokeWidth={1.5} />
                                </svg>{" "}
                                <span>
                                    {hasCurves ? `${widgetStore.shortNameOf(curve)}: ` : ""}
                                    {(isNarrow && MODELS[model].shortLabel) || MODELS[model].label}
                                </span>
                            </Tag>
                        )
                    );
                })}
            </div>
        );
    }

    /** The width of the widget is not known before it is drawn. */
    private get isNarrow(): boolean {
        return this.plotWidth > 0 && this.plotWidth < LEAST_WIDE;
    }

    /** Which curve and which band the lines below the plot are for. Empty if there is only one */
    private nameOf(curve: LightCurve, band?: Band): string {
        const {widgetStore} = this;
        return [widgetStore.curves.length > 1 ? widgetStore.shortNameOf(curve) : "", band && widgetStore.bands.length > 1 ? `${band.label}${band.unit}` : ""].filter(part => part).join(", ");
    }

    /** The first line below the plot */
    private renderSample() {
        const {widgetStore, reading, modelReading} = this;
        if (modelReading) {
            const {curve, band, point} = modelReading;
            const {unit, factor} = widgetStore.displayUnit;
            const value = `model ${formatMean(point.y * factor)} ${FormatIntensityUnit(unit)}`.trim();
            // A folded curve has times of all cycles at each phase.
            const parts = [widgetStore.phaseTextOf(point.mjdUtc) || widgetStore.dateTextOf(point.mjdUtc, formatMjdUtcAsIso(point.mjdUtc, 6)), this.nameOf(curve, band), value];
            return <span>{parts.filter(part => part).join(" · ")}</span>;
        }
        if (!reading) {
            return null;
        }
        const {curve, sample} = reading;
        const {element, value, error, unit, problem} = sample;
        const band = widgetStore.bandOf(sample);
        const {unit: shownUnit, factor} = unit === widgetStore.unit ? widgetStore.displayUnit : {unit, factor: 1};
        const totalError = widgetStore.totalErrorOf(sample);
        const measured =
            value === undefined
                ? (problem ?? "Not calculated yet")
                : `${formatMeasured(value * factor, totalError === undefined ? undefined : totalError * factor)} ${FormatIntensityUnit(shownUnit)}${error ? `, S/N ${toFixed(value / error, 1)}` : ""}`;
        const parts = [
            widgetStore.timeTextOf(element),
            widgetStore.phaseTextOf(element.mjdUtc),
            this.nameOf(curve, value === undefined ? undefined : band),
            measured,
            reading.point?.isDetected === false ? `below ${widgetStore.detectionLimit} sigma` : "",
            value !== undefined && hasMuchLeft(sample) ? "does not look like a single point" : "",
            widgetStore.hiddenKeys.has(keyOfElement(element)) || (band && widgetStore.isBandHidden(band)) ? "hidden" : "",
            this.isNarrow ? "" : element.frame.filename
        ];
        return <span>{parts.filter(part => part).join(" · ")}</span>;
    }

    /** The model of the curve and the band of the first line, or else the mean and how much the brightness changes */
    private renderSummary() {
        const {widgetStore, reading, modelReading, isNarrow} = this;
        const curve = (modelReading ?? reading)?.curve ?? widgetStore.selectedCurve;
        const band = modelReading?.band ?? (reading && widgetStore.bandOf(reading.sample)) ?? widgetStore.bands.at(0);
        const {model, degree} = curve.fit;
        const result = band && widgetStore.fitOf(curve, band);
        if (model && band && result) {
            const name = this.nameOf(curve, band);
            const parts = [
                (isNarrow && MODELS[model].shortLabel) || MODELS[model].label,
                shortResult(model, degree, result, widgetStore.displayUnit, isNarrow),
                result.chance === undefined || isNarrow ? "" : `χ² ratio ${ratioText(result)}`
            ];
            return (
                <span className="light-curve-variability" data-testid="light-curve-fit-result">
                    {name && `${name}: `}
                    {parts.filter(part => part).join(" · ")}
                </span>
            );
        }
        const variability = band && widgetStore.variabilityOf(curve, band);
        if (!variability) {
            return null;
        }
        const {count, mean, scatter, eta} = variability;
        const {unit, factor} = widgetStore.displayUnit;
        const name = isNarrow ? "" : this.nameOf(curve, band);
        return (
            <span className="light-curve-variability" data-testid="light-curve-variability">
                {name && `${name}: `}
                {count > 1 ? `mean ${formatMean(mean * factor)} ${FormatIntensityUnit(unit)}` : "one time only"}
                {scatter !== undefined && (
                    <>
                        {" · "}
                        <abbr title={`V: ${SCATTER_TEXT.toLowerCase()}`}>scatter {formatScatter(scatter)} (V)</abbr>
                    </>
                )}
                {eta !== undefined && (
                    <>
                        {" · "}
                        <abbr title={`η: ${ETA_TEXT.charAt(0).toLowerCase()}${ETA_TEXT.slice(1)}`}>η {formatEta(eta)}</abbr>
                    </>
                )}
            </span>
        );
    }

    /** The second line below the plot */
    private renderStatus() {
        const {warnings} = this.widgetStore;
        const name = this.nameOf(this.widgetStore.selectedCurve);
        return (
            <div className="light-curve-status">
                {warnings.length > 0 && (
                    <Tooltip
                        content={
                            <ul className="light-curve-warnings">
                                {warnings.map(warning => (
                                    <li key={warning}>{name ? `${name}: ${warning}` : warning}</li>
                                ))}
                            </ul>
                        }
                    >
                        <Tag intent="warning" icon="warning-sign" minimal={true} data-testid="light-curve-warnings">
                            {warnings.length}
                        </Tag>
                    </Tooltip>
                )}
                {this.renderSummary()}
                <LightCurveDetailsComponent widgetStore={this.widgetStore} />
            </div>
        );
    }

    private renderPlot() {
        const {widgetStore, plots, range} = this;
        const {isDarkTheme} = AppStore.Instance;
        const {selectedCurve, isLogarithmic, displayUnit} = widgetStore;
        const {unit, factor} = displayUnit;
        if (!range) {
            const isRunning = selectedCurve.progress !== undefined;
            if (!isRunning && widgetStore.bands.length && widgetStore.bands.every(band => widgetStore.isBandHidden(band))) {
                return <NonIdealState icon="eye-off" title="All bands are hidden" description="Click a label above to show its band." />;
            }
            if (!isRunning && widgetStore.curves.some(curve => widgetStore.pointsOf(curve).length)) {
                return <NonIdealState icon="timeline-line-chart" title="No value above 0" description="A logarithmic axis cannot show values of 0 and below." />;
            }
            if (!isRunning && widgetStore.effectiveTimeFormat === LightCurveTimeFormat.Phase && widgetStore.foldPeriod === undefined) {
                return <NonIdealState icon="repeat" title="No period" description="Enter a period in the settings, or find one in the tab Period." />;
            }
            if (!isRunning && widgetStore.isTimeLogarithmic && widgetStore.unit) {
                return <NonIdealState icon="timeline-line-chart" title="No time after the reference time" description="A logarithmic time axis cannot show the reference time and what is before it." />;
            }
            return <NonIdealState icon={isRunning ? "time" : "timeline-line-chart"} title={isRunning ? "Measuring" : "No light curve"} description={isRunning ? undefined : (selectedCurve.error ?? widgetStore.warnings[0])} />;
        }
        const {measurableElements, currentMeasurableIndex: currentIndex} = TimeSeriesStore.Instance;
        const current = measurableElements[currentIndex];
        const currentPosition = current ? widgetStore.positionOf(current.mjdUtc, currentIndex) : NaN;
        // A narrow widget is also low, and has no place for more.
        const label = this.isNarrow ? widgetStore.valueLabel.replace(" density", "") : widgetStore.valueLabel;
        const point = this.modelReading ? undefined : this.reading?.point;
        const props: LinePlotComponentProps = {
            xLabel: this.isNarrow && widgetStore.isFolded ? `Phase (period ${widgetStore.foldPeriodText})` : widgetStore.timeLabel,
            yLabel: unit ? `${label} (${FormatIntensityUnit(unit)})` : label,
            isDarkMode: isDarkTheme,
            imageName: AppStore.Instance.activeFrame?.filename,
            plotName: "light-curve",
            plotType: PlotType.POINTS,
            tickTypeY: TickType.Automatic,
            getTicksX: widgetStore.getTimeTicks,
            multiPlotPropsMap: plots,
            ...range,
            yMin: range.yMin * factor,
            yMax: range.yMax * factor,
            isLogY: isLogarithmic,
            strip: this.residualStrip,
            ringedPoint: point && {x: point.x, y: point.y * factor},
            graphZoomedX: (xMin, xMax) => widgetStore.setZoom({...widgetStore.zoom, xMin, xMax}),
            graphZoomedY: (yMin, yMax) => widgetStore.setZoom({...widgetStore.zoom, yMin: yMin / factor, yMax: yMax / factor}),
            graphZoomedXY: (xMin, xMax, yMin, yMax) => widgetStore.setZoom({xMin, xMax, yMin: yMin / factor, yMax: yMax / factor}),
            graphZoomReset: () => widgetStore.setZoom({}),
            graphClicked: this.handleClicked,
            graphCursorMoved: this.handleCursorMoved,
            exportData: this.exportData,
            shouldScrollZoom: true,
            shouldShowZeroLine: true,
            yZeroLineColor: isDarkTheme ? Colors.LIGHT_GRAY4 : Colors.GRAY1,
            zeroLineWidth: 1,
            markers: widgetStore
                .cyclesOf(currentPosition)
                .filter(isFinite)
                .map((value, i) => ({value, id: `marker-current-time${i || ""}`, draggable: false, horizontal: false, color: isDarkTheme ? Colors.RED4 : Colors.RED2, opacity: 0.6})),
            testId: this.widgetId
        };
        return <LinePlotComponent {...props} />;
    }

    render() {
        const {progress} = this.widgetStore.selectedCurve;
        return (
            <div className="light-curve-widget" onMouseLeave={action(() => (this.cursor = undefined))}>
                {this.renderToolbar()}
                {this.renderLabels()}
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
