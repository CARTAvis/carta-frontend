import {type CARTA} from "carta-protobuf";

import {type Point2D} from "models";
import {type NonlinearAxis} from "utilities/histogram/asinhAxis";

import {clamp} from "./math";

export interface HistogramPlotData {
    values: Point2D[];
    xMin: number;
    xMax: number;
    yMin: number;
    yMax: number;
}

/**
 * Returns the points of a histogram, in the unit of the image.
 *
 * @param xBounds - The range that is shown, in the unit of the image
 * @param axis - The axis that the bins of the histogram have the same width on. Left out for the usual bins
 */
export function getHistogramPlotData(histogram: CARTA.Histogram.$Properties | null | undefined, xBounds?: {min: number; max: number}, axis?: Pick<NonlinearAxis, "toPosition" | "toValue">): HistogramPlotData | null {
    const bins = histogram?.bins;
    const firstBinCenter = histogram?.firstBinCenter;
    const binWidth = histogram?.binWidth;
    if (!bins?.length || firstBinCenter == null || binWidth == null || !isFinite(firstBinCenter) || !isFinite(binWidth)) {
        return null;
    }

    const lastIndex = bins.length - 1;
    let minIndex = 0;
    let maxIndex = lastIndex;

    // Truncate array if zoomed in (sidestepping ChartJS bug with off-canvas rendering and speeding up layout)
    if (xBounds && binWidth !== 0 && isFinite(xBounds.min) && isFinite(xBounds.max)) {
        minIndex = clamp(Math.floor(((axis ? axis.toPosition(xBounds.min) : xBounds.min) - firstBinCenter) / binWidth), 0, lastIndex);
        maxIndex = clamp(Math.ceil(((axis ? axis.toPosition(xBounds.max) : xBounds.max) - firstBinCenter) / binWidth), 0, lastIndex);
    }

    const values: Point2D[] = [];
    let yMin = Number.POSITIVE_INFINITY;
    let yMax = Number.NEGATIVE_INFINITY;
    for (let i = minIndex; i <= maxIndex; i++) {
        const y = bins[i] ?? 0;
        const position = firstBinCenter + binWidth * i;
        values.push({x: axis ? axis.toValue(position) : position, y});
        yMin = Math.min(yMin, y);
        yMax = Math.max(yMax, y);
    }

    if (!values.length) {
        return null;
    }

    return {values, xMin: values[0].x, xMax: values[values.length - 1].x, yMin, yMax};
}

/**
 * Returns the values where a plot has the ends of a histogram, in the unit of the image. A plot of the whole histogram ends at the middle of its
 * first and last bin. A plot that shows more has the ends of these bins, and one that is zoomed in does not show the ends.
 *
 * @param shown - The range of the plot
 * @param axis - The axis that the bins of the histogram have the same width on. Left out for the usual bins
 */
export function getHistogramEnds(histogram: CARTA.Histogram.$Properties | null | undefined, shown: {min?: number; max?: number}, axis?: Pick<NonlinearAxis, "toPosition" | "toValue">): {min: number; max: number} | undefined {
    const {bins, firstBinCenter, binWidth} = histogram ?? {};
    if (!bins?.length || firstBinCenter == null || binWidth == null) {
        return undefined;
    }
    const at = (bin: number) => (axis ? axis.toValue(firstBinCenter + binWidth * bin) : firstBinCenter + binWidth * bin);
    const last = bins.length - 1;
    const [start, end] = [at(-0.5), at(last + 0.5)];
    const {min = at(0), max = at(last)} = shown;
    return {min: min <= at(0) ? Math.max(min, start) : start, max: max >= at(last) ? Math.min(max, end) : end};
}
