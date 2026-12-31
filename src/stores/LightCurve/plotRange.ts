export interface PlotRange {
    xMin: number;
    xMax: number;
    yMin: number;
    yMax: number;
}

interface PlottedPoint {
    x: number;
    y: number;
    error?: number;
    /** Whether an arrow points down from the value */
    isUpperLimit?: boolean;
}

const PADDING_X = 0.04;
const PADDING_Y = 0.06;
/** The space for the arrows below the lowest value */
const PADDING_UPPER_LIMIT = 0.14;

/**
 * Returns the limits of the axes that show all values with their errors, or undefined if there is nothing to show.
 * A logarithmic axis leaves out the values of 0 and below. An error that goes down to 0 does not count there.
 */
export function plotRangeOf(points: Iterable<PlottedPoint>, isLogY = false): PlotRange | undefined {
    const toPosition = (value: number) => (isLogY ? Math.log10(value) : value);
    const toValue = (position: number) => (isLogY ? 10 ** position : position);
    let [xMin, xMax, low, high] = [Infinity, -Infinity, Infinity, -Infinity];
    let hasUpperLimits = false;
    for (const {x, y, error = 0, isUpperLimit} of points) {
        if (isLogY && !(y > 0)) {
            continue;
        }
        const bottom = isUpperLimit || (isLogY && y - error <= 0) ? y : y - error;
        xMin = Math.min(xMin, x);
        xMax = Math.max(xMax, x);
        low = Math.min(low, toPosition(bottom));
        high = Math.max(high, toPosition(isUpperLimit ? y : y + error));
        hasUpperLimits ||= !!isUpperLimit;
    }
    if (!(xMin <= xMax)) {
        return undefined;
    }
    const paddingX = PADDING_X * (xMax - xMin) || 0.5;
    // All values can be the same.
    const span = high - low || (isLogY ? 1 : Math.abs(high)) || 10;
    return {
        xMin: xMin - paddingX,
        xMax: xMax + paddingX,
        yMin: toValue(low - (hasUpperLimits ? PADDING_UPPER_LIMIT : PADDING_Y) * span),
        yMax: toValue(high + PADDING_Y * span)
    };
}

/** Returns the range with the ends of the Y axis that the user typed. If all values are outside of them, the other end moves too, so that the axis keeps its length. */
export function withLimits(range: PlotRange, {min, max}: {min?: number; max?: number}, isLogY = false): PlotRange {
    const yMin = min ?? range.yMin;
    const yMax = max ?? range.yMax;
    if (yMin < yMax) {
        return {...range, yMin, yMax};
    }
    const far = (end: number, sign: 1 | -1) => (isLogY ? end * (range.yMax / range.yMin) ** sign : end + sign * (range.yMax - range.yMin));
    return min === undefined ? {...range, yMin: far(yMax, -1), yMax} : {...range, yMin, yMax: far(yMin, 1)};
}

/** Returns the point that is nearest to a place in a plot of `width` by `height` pixels, on the screen, and its distance in pixels. Without `y`, only the horizontal distance counts. */
export function nearestPoint<T extends {x: number; y: number}>(points: Iterable<T>, x: number, y: number | undefined, range: PlotRange, width: number, height: number, isLogY = false): {point: T; distance: number} | undefined {
    const toPosition = (value: number) => (isLogY ? Math.log10(value) : value);
    const scaleX = width / (range.xMax - range.xMin);
    const scaleY = height / (toPosition(range.yMax) - toPosition(range.yMin));
    let nearest: T | undefined;
    let shortest = Infinity;
    for (const point of points) {
        // A logarithmic axis does not show values of 0 and below.
        if (isLogY && !(point.y > 0)) {
            continue;
        }
        const distance = Math.hypot((point.x - x) * scaleX, y === undefined ? 0 : (toPosition(point.y) - toPosition(y)) * scaleY);
        if (distance < shortest) {
            nearest = point;
            shortest = distance;
        }
    }
    return nearest && {point: nearest, distance: shortest};
}
