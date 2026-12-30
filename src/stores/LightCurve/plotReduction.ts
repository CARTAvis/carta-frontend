/** A point of a plot. `errorRange` has the ends of its error bar. */
export interface ReduciblePoint {
    x: number;
    y: number;
    errorRange?: [number, number];
}

/** A plot with more points than this for each pixel of its width is drawn with fewer. */
const MAX_POINTS_PER_PIXEL = 2;

/**
 * Returns the points that look like all of them in a plot of `width` pixels from `xMin` to `xMax`. A plot with few enough points keeps those
 * in the range, and the next ones on both sides, so that the lines go on to the edge. Otherwise each column of pixels has its lowest and its highest point.
 * The highest one has an error bar around the errors of the whole column.
 */
export function reducePoints<T extends ReduciblePoint>(points: T[], xMin: number, xMax: number, width: number): T[] {
    const limit = MAX_POINTS_PER_PIXEL * width;
    if (points.length <= limit || !(width > 0) || !(xMax > xMin)) {
        return points;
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
        return withNeighbors(inside);
    }

    const columns = new Map<number, {lowest: T; highest: T; range?: [number, number]}>();
    for (const point of inside) {
        const index = Math.min(Math.floor(((point.x - xMin) / (xMax - xMin)) * width), width - 1);
        const column = columns.get(index);
        if (!column) {
            columns.set(index, {lowest: point, highest: point, range: point.errorRange});
            continue;
        }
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
    const reduced = Array.from(columns.entries())
        .sort(([a], [b]) => a - b)
        .flatMap(([, {lowest, highest, range}]) => {
            const top = {...highest, errorRange: range};
            if (lowest === highest) {
                return [top];
            }
            const bottom = {...lowest, errorRange: undefined};
            return lowest.x <= highest.x ? [bottom, top] : [top, bottom];
        });
    return withNeighbors(reduced);
}
