/** A point of a plot. `errorRange` has the ends of its error bar. */
export interface ReduciblePoint {
    x: number;
    y: number;
    errorRange?: [number, number];
    /** Whether the value is above the noise. Left out for true */
    isDetected?: boolean;
}

/** The errors of all points of one kind in one column of pixels */
export interface ReducedErrors {
    x: [number, number];
    y: [number, number];
    isDetected: boolean;
}

/** A plot with more points than this for each pixel of its width is drawn with fewer. */
const MAX_POINTS_PER_PIXEL = 2;

/**
 * Returns the points that look like all of them in a plot of `width` pixels from `xMin` to `xMax`. A plot with few enough points keeps those
 * in the range, and the next ones on both sides, so that the lines go on to the edge. Otherwise each column of pixels has its lowest and its highest point.
 * Points above and below the noise are reduced apart. The errors of a column with several points are in `errors`, and not at one of its points.
 */
export function reducePoints<T extends ReduciblePoint>(points: T[], xMin: number, xMax: number, width: number): {points: T[]; errors: ReducedErrors[]} {
    const limit = MAX_POINTS_PER_PIXEL * width;
    if (points.length <= limit || !(width > 0) || !(xMax > xMin)) {
        return {points, errors: []};
    }
    let before: T | undefined;
    let after: T | undefined;
    const inside: T[] = [];
    for (const point of points) {
        if (point.x < xMin) {
            before = before && before.x > point.x ? before : point;
        } else if (point.x > xMax) {
            after = after && after.x < point.x ? after : point;
        } else {
            inside.push(point);
        }
    }
    const withNeighbors = (shown: T[]) => [...(before ? [before] : []), ...shown, ...(after ? [after] : [])];
    if (inside.length <= limit) {
        return {points: withNeighbors(inside), errors: []};
    }

    const columns = new Map<number, {index: number; isDetected: boolean; lowest: T; highest: T; count: number; range?: [number, number]}>();
    for (const point of inside) {
        const index = Math.min(Math.floor(((point.x - xMin) / (xMax - xMin)) * width), width - 1);
        const isDetected = point.isDetected ?? true;
        const key = 2 * index + (isDetected ? 1 : 0);
        const column = columns.get(key);
        if (!column) {
            columns.set(key, {index, isDetected, lowest: point, highest: point, count: 1, range: point.errorRange});
            continue;
        }
        column.count++;
        if (point.y < column.lowest.y) {
            column.lowest = point;
        }
        if (point.y > column.highest.y) {
            column.highest = point;
        }
        if (point.errorRange) {
            const [low, high] = point.errorRange;
            column.range = column.range ? [Math.min(column.range[0], low), Math.max(column.range[1], high)] : point.errorRange;
        }
    }
    const reduced: T[] = [];
    const errors: ReducedErrors[] = [];
    const positionOf = (index: number) => xMin + ((xMax - xMin) * index) / width;
    for (const {index, isDetected, lowest, highest, count, range} of columns.values()) {
        if (count === 1) {
            reduced.push(lowest);
            continue;
        }
        reduced.push(...(lowest === highest ? [lowest] : [lowest, highest]).map(point => ({...point, errorRange: undefined})));
        if (range) {
            errors.push({x: [positionOf(index), positionOf(index + 1)], y: range, isDetected});
        }
    }
    return {points: withNeighbors(reduced.sort((a, b) => a.x - b.x)), errors};
}
