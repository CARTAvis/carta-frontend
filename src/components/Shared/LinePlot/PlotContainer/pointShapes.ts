import {PointShape} from "enums";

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
