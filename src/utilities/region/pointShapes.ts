import {CARTA} from "carta-protobuf";

import Shape = CARTA.PointAnnotationShape;

/** The space in the middle of a crosshair, in percent of its size */
export const DEFAULT_CROSSHAIR_GAP = 33;
/** The change of the size and the gap of a crosshair with one click. A crosshair is much larger than the other points. */
export const CROSSHAIR_STEP_SIZE = 5;
const DEFAULT_CROSSHAIR_WIDTH = 80;
const DEFAULT_POINT_WIDTH = 6;

/** The sides of the source that have a line, as directions with y down */
const CROSSHAIR_SIDES = new Map<Shape, readonly [number, number][]>([
    [
        Shape.CROSSHAIR,
        [
            [0, -1],
            [1, 0],
            [0, 1],
            [-1, 0]
        ]
    ],
    [
        Shape.CROSSHAIR_UPPER_RIGHT,
        [
            [0, -1],
            [1, 0]
        ]
    ],
    [
        Shape.CROSSHAIR_UPPER_LEFT,
        [
            [0, -1],
            [-1, 0]
        ]
    ],
    [
        Shape.CROSSHAIR_LOWER_LEFT,
        [
            [0, 1],
            [-1, 0]
        ]
    ],
    [
        Shape.CROSSHAIR_LOWER_RIGHT,
        [
            [0, 1],
            [1, 0]
        ]
    ]
]);

/** The crosshairs with two lines, by the corner between the lines */
export const CROSSHAIR_CORNERS: readonly {value: Shape; label: string}[] = [
    {value: Shape.CROSSHAIR_UPPER_RIGHT, label: "Upper right"},
    {value: Shape.CROSSHAIR_UPPER_LEFT, label: "Upper left"},
    {value: Shape.CROSSHAIR_LOWER_LEFT, label: "Lower left"},
    {value: Shape.CROSSHAIR_LOWER_RIGHT, label: "Lower right"}
];

/** Whether a shape is a cross that is open in the middle, so that it does not cover the source */
export function isCrosshair(shape: Shape | undefined): boolean {
    return shape !== undefined && CROSSHAIR_SIDES.has(shape);
}

export function hasCrosshairCorner(shape: Shape): boolean {
    return CROSSHAIR_CORNERS.some(({value}) => value === shape);
}

/**
 * Returns the lines of a crosshair around the origin, with y down.
 *
 * @param gap - the space in the middle, in percent of the size.
 */
export function crosshairLines(shape: Shape, width: number, gap: number): {start: {x: number; y: number}; end: {x: number; y: number}}[] {
    const end = width / 2;
    const start = (end * gap) / 100;
    return (CROSSHAIR_SIDES.get(shape) ?? []).map(([x, y]) => ({start: {x: x * start, y: y * start}, end: {x: x * end, y: y * end}}));
}

/** Returns the size of a new point annotation. A crosshair needs another one than the other shapes, so the preferred size counts only for shapes of the same kind as the preferred one. */
export function pointWidthFor(shape: Shape, preferred: {shape: Shape; width: number}): number {
    if (isCrosshair(shape) === isCrosshair(preferred.shape)) {
        return preferred.width;
    }
    return isCrosshair(shape) ? DEFAULT_CROSSHAIR_WIDTH : DEFAULT_POINT_WIDTH;
}
