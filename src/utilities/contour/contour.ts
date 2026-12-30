import {type Point2D} from "models";

/**
 * Traces the contours of an image at a level, with marching squares. NaN pixels, and those outside the image, count as below the level.
 *
 * @returns the points of each closed contour, in pixels, with the centre of the first pixel at 0. A hole has a contour of its own.
 */
export function traceContours(data: ArrayLike<number>, width: number, height: number, level: number): Point2D[][] {
    const valueAt = (x: number, y: number) => (x < 0 || y < 0 || x >= width || y >= height ? NaN : data[y * width + x]);
    const isAbove = (x: number, y: number) => valueAt(x, y) > level;
    // Each crossing is on the edge between a pixel and the next one across (0) or up (1), and links to two others.
    const keyOf = (x: number, y: number, direction: number) => ((y + 1) * (width + 2) + x + 1) * 2 + direction;
    const links = new Map<number, number[]>();
    const link = (a: number, b: number) => {
        links.set(a, [...(links.get(a) ?? []), b]);
        links.set(b, [...(links.get(b) ?? []), a]);
    };

    for (let y = -1; y < height; y++) {
        for (let x = -1; x < width; x++) {
            const [isBottomLeft, isBottomRight, isTopRight, isTopLeft] = [isAbove(x, y), isAbove(x + 1, y), isAbove(x + 1, y + 1), isAbove(x, y + 1)];
            const [bottom, right, top, left] = [keyOf(x, y, 0), keyOf(x + 1, y, 1), keyOf(x, y + 1, 0), keyOf(x, y, 1)];
            if (isBottomLeft === isTopRight && isBottomRight === isTopLeft && isBottomLeft !== isBottomRight) {
                // Pixels that only touch at a corner get separate contours.
                link(bottom, isBottomLeft ? left : right);
                link(top, isBottomLeft ? right : left);
                continue;
            }
            const crossings = [isBottomLeft !== isBottomRight ? bottom : -1, isBottomRight !== isTopRight ? right : -1, isTopLeft !== isTopRight ? top : -1, isBottomLeft !== isTopLeft ? left : -1].filter(key => key >= 0);
            if (crossings.length === 2) {
                link(crossings[0], crossings[1]);
            }
        }
    }

    const toPoint = (key: number): Point2D => {
        const direction = key % 2;
        const index = (key - direction) / 2;
        const x = (index % (width + 2)) - 1;
        const y = Math.floor(index / (width + 2)) - 1;
        const [start, end] = [valueAt(x, y), valueAt(x + 1 - direction, y + direction)];
        // Halfway to a pixel without a value
        const fraction = isFinite(start) && isFinite(end) ? (level - start) / (end - start) : 0.5;
        return {x: x + (direction ? 0 : fraction), y: y + (direction ? fraction : 0)};
    };

    const contours: Point2D[][] = [];
    const visited = new Set<number>();
    for (const first of links.keys()) {
        const contour: Point2D[] = [];
        for (let key: number | undefined = first; key !== undefined && !visited.has(key); key = links.get(key)?.find(next => !visited.has(next))) {
            visited.add(key);
            contour.push(toPoint(key));
        }
        if (contour.length) {
            contours.push(contour);
        }
    }
    return contours;
}

/** Leaves out the points of a closed polygon that are within a distance of the line without them (Douglas-Peucker). */
export function simplifyPolygon(points: Point2D[], tolerance: number): Point2D[] {
    const kept: Point2D[] = [];
    const ranges = points.length ? [[0, points.length]] : [];
    while (ranges.length) {
        const [from, to] = ranges.pop() as [number, number];
        const start = points[from];
        const end = points[to % points.length];
        const length = Math.hypot(end.x - start.x, end.y - start.y);
        let farthest = -1;
        let maxDistance = tolerance;
        for (let i = from + 1; i < to; i++) {
            const {x, y} = points[i];
            const distance = length ? Math.abs((end.x - start.x) * (start.y - y) - (start.x - x) * (end.y - start.y)) / length : Math.hypot(x - start.x, y - start.y);
            if (distance > maxDistance) {
                farthest = i;
                maxDistance = distance;
            }
        }
        if (farthest < 0) {
            kept.push(start);
        } else {
            ranges.push([farthest, to], [from, farthest]);
        }
    }
    return kept;
}
