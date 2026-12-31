import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";

const BAD = -Number.MAX_VALUE;

rs.mock("stores", () => ({
    AppStore: {
        Instance: {
            overlaySettings: {isWcsCoordinates: true}
        }
    }
}));

rs.mock("utilities", () => ({
    doSelectionRectAndRegionPointsIntersect: rs.fn((_rect, points: {x: number; y: number}[]) => points.length > 0),
    doSelectionRectAndRulerPathsIntersect: rs.fn(() => false),
    getRegionSelectionPoints: rs.fn(() => []),
    getRegionSelectionSegments: rs.fn(() => []),
    isAstBadPoint: (point: {x: number; y: number}) => !point || !Number.isFinite(point.x) || !Number.isFinite(point.y) || point.x === BAD || point.y === BAD,
    transformPoint: rs.fn(() => ({x: BAD, y: BAD}))
}));

rs.mock("./shared", () => ({
    getCanvasPathAtScreenDistance: rs.fn(() => [{x: -1e307, y: -1e307}]),
    getZoomInvariantCanvasOffset: rs.fn(() => ({x: 0, y: 0})),
    transformedImageToCanvasPos: rs.fn((point: {x: number; y: number}) => ({x: point.x / 10, y: point.y / 10}))
}));

import {isRegionInSelectionRect} from "./regionSelectionCanvasGeometry";

describe("isRegionInSelectionRect", () => {
    test("does not select a compass whose origin cannot be shown on a matched image even when scaled to a finite number", () => {
        const compass = {
            regionType: CARTA.RegionType.ANNCOMPASS,
            controlPoints: [
                {x: 10, y: 20},
                {x: 100, y: 100}
            ],
            length: 100,
            getCompassApproximation: () => ({northApproximatePoints: [], eastApproximatePoints: []})
        };
        const context = {
            frame: {
                spatialReference: {},
                spatialTransformAST: 1,
                isValidWcs: false,
                wcsInfoForTransformation: 1
            },
            layerWidth: 800,
            layerHeight: 600,
            stage: null
        };

        expect(isRegionInSelectionRect(compass as any, {x: 0, y: 0, width: 100, height: 100}, context as any)).toBe(false);
    });
});
