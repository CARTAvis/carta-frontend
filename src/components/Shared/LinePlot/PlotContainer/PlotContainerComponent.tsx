import * as React from "react";
import {Scatter} from "react-chartjs-2";
import {Colors} from "@blueprintjs/core";
import {Chart, type ChartArea, type ChartDataset, type ChartOptions, type FontSpec, Legend, LinearScale, LineElement, LogarithmicScale, type Plugin, PointElement, type Scale, type Tick} from "chart.js";
import {clipArea, toFont, unclipArea} from "chart.js/helpers";
import Annotation from "chartjs-plugin-annotation";
import * as _ from "lodash";
import tinycolor from "tinycolor2";

import {PlotType, PointShape, TickType} from "enums";
import {clamp, formatTicks, type NumberFormat, toFixed} from "utilities";

Chart.register(Legend, LinearScale, LineElement, LogarithmicScale, PointElement, Annotation);

export class PlotContainerProps {
    width?: number;
    height?: number;
    data?: {x: number; y: number; z?: number}[];
    xMin?: number;
    xMax?: number;
    yMin?: number;
    yMax?: number;
    xLabel?: string;
    yLabel?: string;
    isLogY?: boolean;
    /** Whether the values are counts. Then a logarithmic axis draws a count of 0 at 0.5, and has no ticks below 1. */
    isHistogram?: boolean;
    lineColor?: string;
    opacity?: number;
    isDarkMode?: boolean;
    /** The labels of the ticks are written in it. */
    numberFormat?: NumberFormat;
    tickTypeX?: TickType;
    /** Returns the ticks of an axis that is not linear, by their positions. */
    getTicksX?: (min: number, max: number) => {value: number; label: string}[];
    tickTypeY?: TickType;
    shouldShowTopAxis?: boolean;
    topAxisTickFormatter?: (value: number, index: number, values: Tick[]) => string | number;
    chartAreaUpdated?: (chartArea: ChartArea) => void;
    plotRefUpdated?: (plotRef: Chart) => void;
    shouldShowXAxisTicks?: boolean;
    shouldShowXAxisLabel?: boolean;
    shouldShowYAxisTicks?: boolean;
    shouldShowYAxisLabel?: boolean;
    xZeroLineColor?: string;
    yZeroLineColor?: string;
    shouldShowLegend?: boolean;
    xTickMarkLength?: number;
    plotType?: PlotType;
    dataBackgroundColor?: Array<string>;
    isGroupSubPlot?: boolean;
    pointRadius?: number;
    zeroLineWidth?: number;
    shouldShowZeroLine?: boolean;
    multiColorSingleLineColors?: Array<string>;
    multiColorMultiLinesColors?: Map<string, Array<string>>;
    borderWidth?: number;
    order?: number;
    multiPlotPropsMap?: Map<string, MultiPlotProps>;
    shouldAlignChartAreaRight?: boolean;
    extraPluginOptions?: ChartOptions<"scatter">["plugins"];
}

/** The errors of all points of one column of pixels */
export interface ErrorColumn {
    x: [number, number];
    y: [number, number];
    color: string;
}

export class MultiPlotProps {
    imageName: string;
    plotName: string;
    exportTitle?: string;
    data: {x: number; y: number}[];
    type: PlotType;
    borderColor?: string;
    borderWidth?: number;
    pointRadius?: number;
    opacity?: number;
    order?: number;
    comments?: string[];
    isHidden?: boolean;
    followingData?: string[];
    shouldNotExport?: boolean;
    /** The lower and the upper end of the error bar of each point. Undefined for a point without one */
    errorRanges?: ([number, number] | undefined)[];
    /** The color of each point. Left out for that of the line */
    pointColors?: string[];
    /** The errors of points that are too many for error bars. They are drawn as a band. */
    errorColumns?: ErrorColumn[];
    /** Left out for circles */
    pointShape?: PointShape;
    /** Which points are upper limits. Each one is drawn as an arrow that points down from its value. */
    upperLimits?: boolean[];
}

type DatasetWithErrors = ChartDataset<"scatter"> & Pick<MultiPlotProps, "errorRanges" | "errorColumns" | "upperLimits"> & {pointShape?: PointShape; symbolRadius?: number};

/** The corners of each shape, for a radius of 1. All shapes look about as large as the circle. */
export const SHAPE_CORNERS: Record<Exclude<PointShape, PointShape.Circle>, [number, number][]> = {
    [PointShape.Square]: [
        [-0.88, -0.88],
        [0.88, -0.88],
        [0.88, 0.88],
        [-0.88, 0.88]
    ],
    [PointShape.Triangle]: [
        [0, -1.25],
        [1.15, 0.85],
        [-1.15, 0.85]
    ],
    [PointShape.Diamond]: [
        [0, -1.35],
        [1.35, 0],
        [0, 1.35],
        [-1.35, 0]
    ],
    [PointShape.Plus]: [
        [-0.4, -1.2],
        [0.4, -1.2],
        [0.4, -0.4],
        [1.2, -0.4],
        [1.2, 0.4],
        [0.4, 0.4],
        [0.4, 1.2],
        [-0.4, 1.2],
        [-0.4, 0.4],
        [-1.2, 0.4],
        [-1.2, -0.4],
        [-0.4, -0.4]
    ],
    [PointShape.Star]: Array.from({length: 10}, (_, i) => {
        const radius = i % 2 ? 0.62 : 1.45;
        const angle = (i * Math.PI) / 5;
        return [radius * Math.sin(angle), -radius * Math.cos(angle)];
    })
};

/** The length of the arrow of an upper limit, in pixels */
export const UPPER_LIMIT_LENGTH = 12;

function* isolatedSampleIndices(line: LineElement) {
    if (!line.options.segment) {
        // Reuse the cached segments for ordinary profiles, including long ones.
        for (const {start, end} of line.segments) {
            if (start === end) {
                yield start;
            }
        }
        return;
    }

    // Chart.js drops singletons when splitting segments by color (Stokes plots).
    const points = line.points as PointElement[];
    for (let i = 0; i < points.length; i++) {
        if (!points[i].skip && (i === 0 || points[i - 1].skip) && (i === points.length - 1 || points[i + 1].skip)) {
            yield i;
        }
    }
}

// Chart.js splits lines at missing values. A single-point segment has no
// stroke, so draw it separately without changing the data or bridging gaps.
const ISOLATED_SAMPLES: Plugin = {
    id: "isolatedSamples",
    afterDatasetDraw({ctx, chartArea, data}, {meta, index}) {
        const line = meta.dataset;
        if (!(line instanceof LineElement) || !line.options.borderWidth) {
            // Point plots use a zero-width line and already draw their markers.
            return;
        }

        const {borderWidth, borderColor, stepped} = line.options;
        const segment = (data.datasets[index] as ChartDataset<"scatter">).segment;
        const segmentColor = typeof segment === "object" ? segment.borderColor : undefined;
        const points = line.points as PointElement[];
        // Chart.js can leave points outside the X range at old pixel positions after a resize,
        // so take the positions from the current scale instead of from the points.
        const parsed = meta._parsed as {x: number}[];
        const getPixelX = (i: number) => (parsed[i] ? meta.xScale!.getPixelForValue(parsed[i].x) : NaN);
        let isClipped = false;
        for (const i of isolatedSampleIndices(line)) {
            const point = points[i];
            const x = getPixelX(i);
            const y = point.y;
            if (point.skip || !Number.isFinite(x) || !Number.isFinite(y)) {
                continue;
            }

            if (!isClipped) {
                clipArea(ctx, chartArea);
                isClipped = true;
            }
            // Use the same color callback as a segment starting at this sample.
            let color = borderColor;
            if (typeof segmentColor === "function") {
                color = segmentColor({type: "segment", p0: point, p1: point, p0DataIndex: i, p1DataIndex: i, datasetIndex: index}, line.options) ?? borderColor;
            }
            const previous = getPixelX(i - 1);
            const next = getPixelX(i + 1);
            ctx.beginPath();
            if (stepped === "middle" && (Number.isFinite(previous) || Number.isFinite(next))) {
                // Match Chart.js midpoint steps, mirroring the spacing at an endpoint.
                const start = Number.isFinite(previous) ? (previous + x) / 2 : x - (next - x) / 2;
                const end = Number.isFinite(next) ? (x + next) / 2 : x + (x - previous) / 2;
                // At low zoom a subpixel stroke can disappear into the background.
                const isSubpixel = Math.abs(end - start) < 1;
                ctx.moveTo(isSubpixel ? x - 0.5 : start, y);
                ctx.lineTo(isSubpixel ? x + 0.5 : end, y);
                ctx.lineWidth = borderWidth;
                ctx.strokeStyle = color;
                ctx.stroke();
            } else {
                ctx.arc(x, y, Math.max(2, borderWidth), 0, 2 * Math.PI);
                ctx.fillStyle = color;
                ctx.fill();
            }
        }
        if (isClipped) {
            unclipArea(ctx);
        }
    }
};

const ERROR_BAND_OPACITY = 0.3;

/** Draws the error bars and the error bands of the datasets that have them. They are under the points. */
const ERROR_BARS: Plugin = {
    id: "errorBars",
    beforeDatasetDraw({ctx, chartArea, data}, {meta, index}) {
        const {errorRanges, errorColumns, data: values, pointBackgroundColor: colors} = data.datasets[index] as DatasetWithErrors;
        const {xScale, yScale} = meta;
        if ((!errorRanges && !errorColumns) || !xScale || !yScale) {
            return;
        }
        // A logarithmic axis has no place for 0 and below. Such an end is at the lower edge.
        const isBelowAxis = (value: number) => yScale.type === "logarithmic" && value <= 0;
        const getPixelY = (value: number) => (isBelowAxis(value) ? chartArea.bottom : yScale.getPixelForValue(value));
        const spacing = (chartArea.right - chartArea.left) / Math.max(1, values.length);
        // The caps of many points would only make a band.
        const cap = spacing < 8 ? 0 : 3;
        clipArea(ctx, chartArea);
        // One path for each color, so that there are no seams between the columns.
        const bands = new Map<string, ErrorColumn[]>();
        for (const column of errorColumns ?? []) {
            if (!isBelowAxis(column.y[1])) {
                const columns = bands.get(column.color) ?? [];
                columns.push(column);
                bands.set(column.color, columns);
            }
        }
        bands.forEach((columns, color) => {
            ctx.fillStyle = tinycolor(color)
                .setAlpha(ERROR_BAND_OPACITY * tinycolor(color).getAlpha())
                .toRgbString();
            ctx.beginPath();
            columns.forEach(({x, y}) => {
                const [left, right] = x.map(end => xScale.getPixelForValue(end));
                const [bottom, top] = y.map(getPixelY);
                ctx.rect(left, top, right - left, bottom - top);
            });
            ctx.fill();
        });
        ctx.lineWidth = 1;
        errorRanges?.forEach((range, i) => {
            if (!range?.every(isFinite) || isBelowAxis(range[1])) {
                return;
            }
            const pixelX = xScale.getPixelForValue((values[i] as {x: number}).x);
            const [bottom, top] = range.map(getPixelY);
            ctx.strokeStyle = Array.isArray(colors) ? colors[i] : (colors as string);
            ctx.beginPath();
            ctx.moveTo(pixelX, bottom);
            ctx.lineTo(pixelX, top);
            if (cap) {
                for (const end of [bottom, top]) {
                    ctx.moveTo(pixelX - cap, end);
                    ctx.lineTo(pixelX + cap, end);
                }
            }
            ctx.stroke();
        });
        unclipArea(ctx);
    }
};

/** Draws the points that are no circles, and the arrows of the upper limits. */
const SYMBOLS: Plugin = {
    id: "symbols",
    afterDatasetDraw({ctx, chartArea, data}, {meta, index}) {
        const {upperLimits, pointShape, symbolRadius: radius, data: values, pointBackgroundColor: colors} = data.datasets[index] as DatasetWithErrors;
        const {xScale, yScale} = meta;
        if (!radius || !xScale || !yScale) {
            return;
        }
        const corners = pointShape && pointShape !== PointShape.Circle ? SHAPE_CORNERS[pointShape] : undefined;
        clipArea(ctx, chartArea);
        (values as {x: number; y: number}[]).forEach((value, i) => {
            const isLimit = !!upperLimits?.[i];
            const x = xScale.getPixelForValue(value.x);
            const y = yScale.getPixelForValue(value.y);
            // The chart draws the circles.
            if ((!isLimit && !corners) || !isFinite(value.y) || !isFinite(x) || !isFinite(y)) {
                return;
            }
            const color = Array.isArray(colors) ? colors[i] : (colors as string);
            ctx.beginPath();
            if (isLimit) {
                const end = y + UPPER_LIMIT_LENGTH;
                ctx.moveTo(x - 4, y);
                ctx.lineTo(x + 4, y);
                ctx.moveTo(x, y);
                ctx.lineTo(x, end);
                ctx.moveTo(x - 3, end - 4);
                ctx.lineTo(x, end);
                ctx.lineTo(x + 3, end - 4);
                ctx.lineWidth = 1.4;
                ctx.strokeStyle = color;
                ctx.stroke();
            } else {
                corners?.forEach(([cornerX, cornerY]) => ctx.lineTo(x + radius * cornerX, y + radius * cornerY));
                ctx.closePath();
                ctx.fillStyle = color;
                ctx.fill();
            }
        });
        unclipArea(ctx);
    }
};

export class PlotContainerComponent extends React.Component<PlotContainerProps> {
    private plotRef: Chart;
    private chartArea: ChartArea;

    // Chart.js 4.5.1 exposes no public setter for the pixel range used by scale conversion.
    // Keep this compatibility workaround isolated so a future Chart.js upgrade has one place to revisit.
    private setScalePixelRange = (scale: Scale, left: number, right: number) => {
        scale.left = left;
        scale.right = right;
        scale.width = right - left;
        const privateScale = scale as Scale & {_startPixel: number; _length: number};
        privateScale._startPixel = left;
        privateScale._length = scale.width;
    };

    private afterChartLayout = (chart: Chart) => {
        if (this.props.isGroupSubPlot) {
            var xScale = chart.scales["x"];
            var yScale = chart.scales["y"];
            const currentWidth = chart.width;

            chart.chartArea.left = 85;
            chart.chartArea.right = currentWidth - 1;

            this.setScalePixelRange(xScale, 85, currentWidth - 1);

            chart.chartArea.left = 85;
            chart.chartArea.right = currentWidth - 1;

            yScale.right = xScale.left;
            yScale.width = yScale.right - yScale.left;
        }

        if (this.props.shouldAlignChartAreaRight) {
            const xScale = chart.scales["x"];
            if (xScale) {
                const right = chart.width - 1;
                chart.chartArea.right = right;
                this.setScalePixelRange(xScale, xScale.left, right);
            }
        }

        if (this.props.shouldShowTopAxis && this.props.topAxisTickFormatter) {
            this.skipOverlappingTopAxisTicks(chart);
        }

        if (!_.isEqual(chart.chartArea, this.chartArea)) {
            this.chartArea = chart.chartArea;
            if (this.props.chartAreaUpdated) {
                this.props.chartAreaUpdated(this.chartArea);
            }
        }
    };

    private onRef = ref => {
        if (ref !== this.plotRef) {
            this.plotRef = ref;
            if (this.props.plotRefUpdated) {
                this.props.plotRefUpdated(this.plotRef);
            }
        }
    };

    private filterLogTicks = (axis: Scale) => {
        const ticks = this.shouldRemoveAdditionalTicks(axis.ticks);
        if (ticks && ticks.length) {
            // The axis of a histogram starts at 0.5 to show a count of zero, so leave out the ticks below 1 when there are others.
            const hasTicksFromOne = !!this.props.isHistogram && ticks.some(v => v.value >= 1);
            // Limit log axis ticks to integer multiples of power of 10 (i.e 1, 2, 3, 0.8, 0.5)
            let filteredTicks = ticks.filter(v => {
                const power = Math.floor(Math.log10(v.value));
                const mantissa = v.value * Math.pow(10, -power);
                return (v.value >= 1 || !hasTicksFromOne) && Math.abs(mantissa - Math.round(mantissa)) < 1e-6;
            });
            if (filteredTicks.length > 8 && !this.props.isHistogram) {
                // The marks 1, 2 and 5 are about as far from each other. A long axis has only the powers of 10.
                const withMantissa = (mantissas: number[]) => filteredTicks.filter(({value}) => mantissas.includes(Math.round(value / 10 ** Math.floor(Math.log10(value) + 1e-9))));
                const evenTicks = withMantissa([1, 2, 5]);
                filteredTicks = evenTicks.length > 8 ? withMantissa([1]) : evenTicks;
            } else if (filteredTicks.length > 8) {
                // Limit log axis ticks to power of 10 values or multiples of 2 of powers of 10 (i.e. 1, 2, 10, 0.1, 0.2)
                filteredTicks = filteredTicks.filter(v => Math.abs(Math.log10(v.value) % 1.0) < 0.001 || Math.abs(Math.log10(v.value / 2.0) % 1.0) < 0.001);
                if (filteredTicks.length > 8) {
                    // Limit log axis ticks to power of 10 values
                    filteredTicks = filteredTicks.filter(v => Math.abs(Math.log10(v.value) % 1.0) < 0.001);
                }
            }
            // A narrow zoom can fall entirely between round ticks. Keep the bounds in that case.
            if (!filteredTicks.length) {
                filteredTicks = ticks.length > 1 ? [ticks[0], ticks[ticks.length - 1]] : ticks;
            }
            axis.ticks = filteredTicks;
        }
    };

    private filterLinearTicks = (axis: Scale, shouldRemoveAdditionalTicks: boolean = true) => {
        let shouldRemoveFirstTick = false;
        let shouldRemoveLastTick = false;
        let roundingDecimalDigits: number | undefined;
        const ticks = shouldRemoveAdditionalTicks ? this.shouldRemoveAdditionalTicks(axis.ticks) : axis.ticks;
        // Get inter-tick distance
        if (ticks && ticks.length >= 4) {
            const interTickDist = Math.abs(ticks[2].value - ticks[1].value);
            const initialDist = Math.abs(ticks[1].value - ticks[0].value);
            const finalDist = Math.abs(ticks[ticks.length - 1].value - ticks[ticks.length - 2].value);

            // Flag initial tick removal if tick is too close to the subsequent tick
            if (initialDist < interTickDist * 0.999 || initialDist > interTickDist * 1.001) {
                shouldRemoveFirstTick = true;
            }
            // Flag final tick removal if tick is too close to the preceding tick
            if (finalDist < interTickDist * 0.999 || finalDist > interTickDist * 1.001) {
                shouldRemoveLastTick = true;
            }
            // Ensure that very small ticks display as zero
            // This is necessary due to a bug in Chart.js 2.8.0 that should be fixed in the next release
            const delta = ticks.length > 3 ? ticks[2].value - ticks[1].value : ticks[1].value - ticks[0].value;
            for (let i = 1; i < ticks.length - 1; i++) {
                const tickVal = ticks[i].value;
                const prevVal = ticks[i - 1].value;
                const nextVal = ticks[i + 1].value;
                // check if this tick might be the zero tick. If so, set it to exactly zero
                if (prevVal * nextVal < 0 && Math.abs(tickVal) < Math.abs(delta * 1e-3)) {
                    ticks[i].value = 0.0;
                    break;
                }
            }

            // Round ticks by inter-tick distance.
            // This is a workaround for the float number bug in Chart.js that the ticks could be like [45.451, 45.4520000001,45.4529999998] when users zoom in.
            if (interTickDist < 1) {
                roundingDecimalDigits = Math.abs(Math.floor(Math.log10(interTickDist)));
            }
        }
        // Remove first and last ticks if they've been flagged
        const newticks = ticks.slice(shouldRemoveFirstTick ? 1 : 0, shouldRemoveLastTick ? -1 : undefined);
        axis.ticks = roundingDecimalDigits
            ? newticks.map(tick => {
                  tick.value = Number(tick.value.toFixed(roundingDecimalDigits));
                  return tick;
              })
            : newticks;
    };

    private filterYLogTicks = (axis: Scale) => {
        return this.filterLogTicks(axis);
    };

    private filterYLinearTicks = (axis: Scale) => {
        return this.filterLinearTicks(axis);
    };

    // remove the additional ticks, which are equal to the data value, when there is only one data
    // otherwise the additional ticks could overlap other ticks
    private shouldRemoveAdditionalTicks = (ticks: Tick[]) => {
        let newTicks: Tick[] = ticks;
        if (this.props.data?.length === 1 && !this.props.multiPlotPropsMap?.size) {
            newTicks = ticks.slice(1, ticks.length - 1);
        } else if (!this.props.data?.length && this.props.multiPlotPropsMap?.size === 1) {
            this.props.multiPlotPropsMap.forEach(props => {
                if (props.data?.length === 1) {
                    newTicks = ticks.slice(1, ticks.length - 1);
                }
            });
        }
        return newTicks;
    };

    private static measureLabelWidth(ctx: CanvasRenderingContext2D, label: Tick["label"]): number {
        if (label == null) {
            return 0;
        }
        if (Array.isArray(label)) {
            return label.reduce((max, line) => (line == null ? max : Math.max(max, ctx.measureText(String(line)).width)), 0);
        }
        return ctx.measureText(String(label)).width;
    }

    private static readonly TopAxisLabelGapFraction = 0.2;

    private skipOverlappingTopAxisTicks = (chart: Chart) => {
        const axis = chart.scales?.["x-secondary"];
        if (!axis?.ticks || axis.ticks.length < 2 || !chart.ctx) {
            return;
        }

        // Runs after the axes are fitted, so the tick positions are final. Pick the smallest uniform
        // stride anchored on the rightmost tick that leaves a clear gap between neighbouring labels:
        // a fifth of the wider label's width, and at least autoSkipPadding (3 px). A gap of only a
        // few pixels makes the WCS labels read as one string.
        const {ctx} = chart;
        const tickOptions = (axis.options as {ticks?: {font?: Partial<FontSpec>; autoSkipPadding?: number}} | undefined)?.ticks;
        const tickFont = typeof tickOptions?.font === "object" && tickOptions.font !== null ? tickOptions.font : undefined;
        const minimumGap = typeof tickOptions?.autoSkipPadding === "number" ? tickOptions.autoSkipPadding : 3;

        ctx.save();
        const fontString = toFont(tickFont ?? {}, toFont(chart.options?.font ?? {})).string;
        if (fontString) {
            ctx.font = fontString;
        }
        const centers = axis.ticks.map(tick => axis.getPixelForValue(tick.value));
        const halfWidths = axis.ticks.map(tick => PlotContainerComponent.measureLabelWidth(ctx, tick.label) / 2);
        ctx.restore();

        const n = axis.ticks.length;
        let step = 1;
        for (; step < n; step++) {
            let hasOverlap = false;
            for (let i = n - 1; i - step >= 0; i -= step) {
                const gap = Math.abs(centers[i] - centers[i - step]) - halfWidths[i] - halfWidths[i - step];
                const requiredGap = Math.max(minimumGap, 2 * Math.max(halfWidths[i], halfWidths[i - step]) * PlotContainerComponent.TopAxisLabelGapFraction);
                if (gap < requiredGap) {
                    hasOverlap = true;
                    break;
                }
            }
            if (!hasOverlap) {
                break;
            }
        }

        if (step > 1) {
            const visibleTicks: Tick[] = [];
            for (let i = (n - 1) % step; i < n; i += step) {
                visibleTicks.push(axis.ticks[i]);
            }
            axis.ticks = visibleTicks;
        }
    };

    private static formatTicksScientific = (value: number, index: number, ticks: Tick[]) => {
        return formatTicks(ticks.map(tick => tick.value))[index];
    };

    private static formatTicksInteger = (value: number, index: number, ticks: Tick[]) => {
        return toFixed(value);
    };

    private static formatTicksAutomatic = (value: number, index: number, ticks: Tick[]) => {
        // TODO: Work out how to revert to the automatic ChartJS formatting function
        return value;
    };

    private static getCallbackForTickType(tickType: TickType) {
        switch (tickType) {
            case TickType.Scientific:
                return PlotContainerComponent.formatTicksScientific;
            case TickType.Integer:
                return PlotContainerComponent.formatTicksInteger;
            default:
                return PlotContainerComponent.formatTicksAutomatic;
        }
    }

    /** Returns the points for a logarithmic axis, in a copy, because the exports use the same data. A count of 0 is at 0.5. Other values of 0 and below have no place. */
    private convertLogData(data: {x: number; y: number; z?: number}[]) {
        // Skip undefined or empty arrays
        if (!data?.length) {
            return data;
        }
        if (this.props.isHistogram) {
            return data.map(point => (point.y === 0 ? {...point, y: 0.5} : point));
        }
        return data.map(point => (point.y <= 0 ? {...point, y: NaN} : point));
    }

    shouldComponentUpdate(nextProps: PlotContainerProps) {
        const props = this.props;

        // Basic prop check
        if (props.width !== nextProps.width) {
            return true;
        } else if (props.height !== nextProps.height) {
            return true;
        } else if (props.lineColor !== nextProps.lineColor) {
            return true;
        } else if (props.opacity !== nextProps.opacity) {
            return true;
        } else if (props.tickTypeX !== nextProps.tickTypeX) {
            return true;
        } else if (props.numberFormat?.digits !== nextProps.numberFormat?.digits || props.numberFormat?.notation !== nextProps.numberFormat?.notation) {
            return true;
        } else if (props.getTicksX !== nextProps.getTicksX) {
            return true;
        } else if (props.tickTypeY !== nextProps.tickTypeY) {
            return true;
        } else if (props.isDarkMode !== nextProps.isDarkMode) {
            return true;
        } else if (props.isLogY !== nextProps.isLogY) {
            return true;
        } else if (props.isHistogram !== nextProps.isHistogram) {
            return true;
        } else if (props.xLabel !== nextProps.xLabel) {
            return true;
        } else if (props.xMin !== nextProps.xMin) {
            return true;
        } else if (props.xMax !== nextProps.xMax) {
            return true;
        } else if (props.yMin !== nextProps.yMin) {
            return true;
        } else if (props.yMax !== nextProps.yMax) {
            return true;
        } else if (props.yLabel !== nextProps.yLabel) {
            return true;
        } else if (props.shouldShowTopAxis !== nextProps.shouldShowTopAxis) {
            return true;
        } else if (props.topAxisTickFormatter !== nextProps.topAxisTickFormatter) {
            return true;
        } else if (props.shouldShowXAxisTicks !== nextProps.shouldShowXAxisTicks) {
            return true;
        } else if (props.shouldShowXAxisLabel !== nextProps.shouldShowXAxisLabel) {
            return true;
        } else if (props.xZeroLineColor !== nextProps.xZeroLineColor) {
            return true;
        } else if (props.yZeroLineColor !== nextProps.yZeroLineColor) {
            return true;
        } else if (props.shouldShowZeroLine !== nextProps.shouldShowZeroLine) {
            return true;
        } else if (props.shouldShowLegend !== nextProps.shouldShowLegend) {
            return true;
        } else if (props.xTickMarkLength !== nextProps.xTickMarkLength) {
            return true;
        } else if (props.plotType !== nextProps.plotType) {
            return true;
        } else if (props.dataBackgroundColor !== nextProps.dataBackgroundColor) {
            return true;
        } else if (props.isGroupSubPlot !== nextProps.isGroupSubPlot) {
            return true;
        } else if (props.shouldAlignChartAreaRight !== nextProps.shouldAlignChartAreaRight) {
            return true;
        } else if (props.pointRadius !== nextProps.pointRadius) {
            return true;
        } else if (props.zeroLineWidth !== nextProps.zeroLineWidth) {
            return true;
        } else if (props.borderWidth !== nextProps.borderWidth) {
            return true;
        }

        // Deep check of arrays (this should be optimised!)
        if (props.data?.length !== nextProps.data?.length) {
            return true;
        }
        if (props.data && nextProps.data) {
            for (let i = 0; i < props.data.length; i++) {
                const currentPoint = props.data[i];
                const nextPoint = nextProps.data[i];
                if (!currentPoint || !nextPoint || currentPoint.x !== nextPoint.x || currentPoint.y !== nextPoint.y) {
                    return true;
                }
            }
        }

        if (props.multiColorSingleLineColors?.length !== nextProps.multiColorSingleLineColors?.length) {
            return true;
        }
        if (props.multiColorSingleLineColors && nextProps.multiColorSingleLineColors) {
            for (let i = 0; i < props.multiColorSingleLineColors.length; i++) {
                if (props.multiColorSingleLineColors[i] !== nextProps.multiColorSingleLineColors[i]) {
                    return true;
                }
            }
        }

        // Deep check of maps
        if (!_.isEqual(props.multiPlotPropsMap, nextProps.multiPlotPropsMap)) {
            return true;
        }
        if (!_.isEqual(props.multiColorMultiLinesColors, nextProps.multiColorMultiLinesColors)) {
            return true;
        }

        if (!_.isEqual(props.extraPluginOptions, nextProps.extraPluginOptions)) {
            return true;
        }

        // Skip any other changes
        return false;
    }

    render() {
        const labelColor = this.props.isDarkMode ? Colors.LIGHT_GRAY4 : Colors.GRAY1;
        const gridColor = this.props.isDarkMode ? Colors.DARK_GRAY5 : Colors.LIGHT_GRAY1;
        let lineColor = this.props.lineColor || (this.props.isDarkMode ? Colors.BLUE4 : Colors.BLUE2);
        const opacity = clamp(this.props.opacity ?? 1.0, 0, 1);
        if (opacity < 1.0) {
            lineColor = tinycolor(lineColor).setAlpha(opacity).toRgbString();
        }

        const yZeroLineColor = this.props.yZeroLineColor ?? this.props.xZeroLineColor;
        const isZeroLine = (grid: {tick: Tick}, color: string | undefined) => grid.tick.value === 0 && !!this.props.shouldShowZeroLine && !!color;

        // ChartJS plot
        const plotOptions: ChartOptions<"scatter"> = {
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: this.props.shouldShowLegend === undefined ? false : this.props.shouldShowLegend
                },
                ...this.props.extraPluginOptions
            },
            scales: {
                x: {
                    position: "bottom",
                    min: this.props.xMin,
                    max: this.props.xMax,
                    afterBuildTicks: (axis: Scale) => {
                        if (this.props.getTicksX) {
                            axis.ticks = this.props.getTicksX(axis.min, axis.max);
                        } else {
                            this.filterLinearTicks(axis, false);
                        }
                    },
                    title: {
                        color: labelColor,
                        display: this.props.shouldShowXAxisLabel === undefined ? true : this.props.shouldShowXAxisLabel,
                        text: this.props.xLabel
                    },
                    ticks: {
                        includeBounds: false,
                        display: this.props.shouldShowXAxisTicks === undefined ? true : this.props.shouldShowXAxisTicks,
                        maxRotation: 0,
                        color: labelColor,
                        // The ticks of an axis that is not linear have their own labels.
                        callback: this.props.getTicksX ? (_value, index, ticks) => ticks[index].label : PlotContainerComponent.getCallbackForTickType(this.props.tickTypeX ?? TickType.Automatic)
                    },
                    grid: {
                        z: -1,
                        color: grid => (isZeroLine(grid, this.props.xZeroLineColor) ? this.props.xZeroLineColor : gridColor),
                        lineWidth: grid => (isZeroLine(grid, this.props.xZeroLineColor) ? this.props.zeroLineWidth : 1),
                        tickLength: this.props.xTickMarkLength === 0 ? this.props.xTickMarkLength : 10
                    },
                    border: {
                        display: false
                    }
                },
                "x-secondary": {
                    position: "top",
                    min: this.props.xMin,
                    max: this.props.xMax,
                    afterBuildTicks: (axis: Scale) => this.filterLinearTicks(axis, false),
                    type: "linear",
                    display: this.props.shouldShowTopAxis === true,
                    ticks: {
                        includeBounds: false,
                        color: labelColor,
                        maxRotation: 0,
                        // skipOverlappingTopAxisTicks thins the WCS labels after layout. Chart.js's own skipping would
                        // thin them first from the left, so which labels show would depend on the axis width.
                        autoSkip: !this.props.topAxisTickFormatter,
                        callback: this.props.topAxisTickFormatter ? this.props.topAxisTickFormatter : PlotContainerComponent.getCallbackForTickType(this.props.tickTypeX ?? TickType.Automatic)
                    }
                },
                y: {
                    min: this.props.yMin,
                    max: this.props.yMax,
                    title: {
                        color: labelColor,
                        display: this.props.shouldShowYAxisLabel === undefined ? true : this.props.shouldShowYAxisLabel,
                        text: this.props.yLabel
                    },
                    ticks: {
                        includeBounds: false,
                        color: labelColor,
                        display: this.props.shouldShowYAxisTicks === undefined ? true : this.props.shouldShowYAxisTicks,
                        callback: PlotContainerComponent.getCallbackForTickType(this.props.tickTypeY ?? TickType.Automatic)
                    },
                    grid: {
                        z: -1,
                        color: grid => (isZeroLine(grid, yZeroLineColor) ? yZeroLineColor : gridColor),
                        lineWidth: grid => (isZeroLine(grid, yZeroLineColor) ? this.props.zeroLineWidth : 1)
                    },
                    border: {
                        display: false
                    }
                }
            },
            animation: false,
            layout: {
                padding: 5
            }
        };

        if (this.props.isLogY && plotOptions.scales?.y) {
            plotOptions.scales.y.afterBuildTicks = this.filterYLogTicks;
            plotOptions.scales.y.type = "logarithmic";
        } else if (plotOptions.scales?.y) {
            plotOptions.scales.y.afterBuildTicks = this.filterYLinearTicks;
            plotOptions.scales.y.type = "linear";
        }

        const plotData: ChartDataset<"scatter">[] = [];
        if (this.props.data?.length) {
            const datasetConfig: ChartDataset<"scatter"> = {
                label: "LineGraph",
                type: "scatter",
                data: this.props.isLogY ? this.convertLogData(this.props.data) : this.props.data,
                fill: false,
                tension: 0,
                order: this.props.order ? this.props.order : 0
            };
            if (this.props.plotType === PlotType.POINTS) {
                datasetConfig.pointRadius = this.props.pointRadius ? this.props.pointRadius : 1;
                datasetConfig.pointBackgroundColor = lineColor;

                // chartjs bug workaround: plot 0 width lines to avoid previous lines remaining in the graph
                datasetConfig.showLine = true;
                datasetConfig.borderWidth = 0;
                datasetConfig.borderColor = "rgba(0, 0, 0, 0)";
            } else {
                datasetConfig.pointRadius = 0;
                datasetConfig.showLine = true;
                datasetConfig.stepped = this.props.plotType === PlotType.STEPS ? "middle" : false;
                datasetConfig.borderWidth = this.props.borderWidth ? this.props.borderWidth : 1;
                datasetConfig.borderColor = lineColor;
            }

            // change line segments or points color with interaction
            if (this.props.multiColorSingleLineColors?.length) {
                if (this.props.plotType === PlotType.POINTS) {
                    datasetConfig.pointStyle = "circle";
                    datasetConfig.pointBackgroundColor = this.props.multiColorSingleLineColors;
                } else {
                    datasetConfig.pointRadius = 0.5;
                    datasetConfig.pointStyle = "line";
                    datasetConfig.segment = {
                        borderColor: segment => {
                            return this.props.multiColorSingleLineColors?.[segment.p0DataIndex] || lineColor;
                        }
                    };
                }
            }
            // line data point background color
            if (this.props.dataBackgroundColor) {
                datasetConfig.pointBackgroundColor = this.props.dataBackgroundColor;
            }
            plotData.push(datasetConfig);
        }

        if (this.props.multiPlotPropsMap && this.props.multiPlotPropsMap.size > 0) {
            this.props.multiPlotPropsMap.forEach((props, key) => {
                if (props.isHidden) {
                    return;
                }

                let currentLineColor = props.borderColor ? props.borderColor : lineColor;
                const currentOpacity = clamp(props.opacity ?? opacity, 0, 1);
                if (currentOpacity < 1.0) {
                    currentLineColor = tinycolor(currentLineColor).setAlpha(currentOpacity).toRgbString();
                }
                const multiPlotDatasetConfig: ChartDataset<"scatter"> = {
                    type: "scatter",
                    label: key,
                    data: this.props.isLogY ? this.convertLogData(props.data) : props.data,
                    fill: false,
                    tension: 0,
                    backgroundColor: currentLineColor,
                    order: props.order ? props.order : 0
                };

                if (this.props.multiColorMultiLinesColors?.size) {
                    if (props.type === PlotType.POINTS) {
                        multiPlotDatasetConfig.pointBackgroundColor = this.props.multiColorMultiLinesColors.get(key);
                        multiPlotDatasetConfig.borderColor = currentLineColor;
                        multiPlotDatasetConfig.pointBorderColor = "rgba(0, 0, 0, 0)";
                    } else {
                        const colors = this.props.multiColorMultiLinesColors.get(key);
                        if (colors) {
                            multiPlotDatasetConfig.segment = {
                                borderColor: segment => {
                                    return colors[segment.p0DataIndex];
                                }
                            };
                        }
                    }
                }

                const currentPointRadius = props.pointRadius ? props.pointRadius : this.props.pointRadius;
                const currentLineWidth = props.borderWidth ? props.borderWidth : this.props.borderWidth;

                if (props.type === PlotType.POINTS) {
                    multiPlotDatasetConfig.pointStyle = "circle";
                    multiPlotDatasetConfig.pointRadius = currentPointRadius ? currentPointRadius : 1;

                    // chartjs bug workaround: plot 0 width lines to avoid previous lines remaining in the graph
                    multiPlotDatasetConfig.showLine = true;
                    multiPlotDatasetConfig.borderWidth = 0;
                    multiPlotDatasetConfig.borderColor = "rgba(0, 0, 0, 0)";
                } else if (props.type === PlotType.LINES || props.type === PlotType.STEPS) {
                    multiPlotDatasetConfig.showLine = true;
                    multiPlotDatasetConfig.pointRadius = 0.5;
                    multiPlotDatasetConfig.pointStyle = "line";
                    multiPlotDatasetConfig.stepped = props.type === PlotType.STEPS ? "middle" : false;
                    multiPlotDatasetConfig.borderWidth = currentLineWidth ? currentLineWidth : 1;
                    multiPlotDatasetConfig.borderColor = currentLineColor;
                }

                if (props.pointColors) {
                    multiPlotDatasetConfig.pointBackgroundColor = props.pointColors;
                    multiPlotDatasetConfig.pointBorderColor = "rgba(0, 0, 0, 0)";
                }
                if (props.errorRanges) {
                    (multiPlotDatasetConfig as DatasetWithErrors).errorRanges = props.errorRanges;
                    multiPlotDatasetConfig.pointBackgroundColor ??= currentLineColor;
                }
                if (props.errorColumns) {
                    (multiPlotDatasetConfig as DatasetWithErrors).errorColumns = props.errorColumns;
                }
                const {pointShape = PointShape.Circle, upperLimits} = props;
                if (props.type === PlotType.POINTS && (pointShape !== PointShape.Circle || upperLimits?.some(isLimit => isLimit))) {
                    const symbolRadius = currentPointRadius || 1;
                    Object.assign(multiPlotDatasetConfig, {pointShape, upperLimits, symbolRadius});
                    multiPlotDatasetConfig.pointBackgroundColor ??= currentLineColor;
                    // The chart itself draws only the circles.
                    multiPlotDatasetConfig.pointRadius = pointShape === PointShape.Circle ? props.data.map((_point, i) => (upperLimits?.[i] ? 0 : symbolRadius)) : 0;
                }

                plotData.push(multiPlotDatasetConfig);
            });
        }

        const plugins: Plugin[] = [
            {
                id: "afterLayout",
                afterLayout: this.afterChartLayout
            },
            ISOLATED_SAMPLES,
            ERROR_BARS,
            SYMBOLS
        ];

        // https://github.com/reactchartjs/react-chartjs-2/issues/734 fixed in v3.1.1
        return <Scatter data={{datasets: plotData}} options={plotOptions} plugins={plugins} ref={this.onRef} />;
    }
}
