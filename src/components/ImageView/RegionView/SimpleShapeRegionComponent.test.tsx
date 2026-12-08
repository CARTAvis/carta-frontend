import {rs} from "@rstest/core";

rs.mock("stores", () => ({AppStore: {Instance: {imageRatio: 1}}}));
rs.mock("stores/Frame", () => ({}));
rs.mock("models", () => ({}));
rs.mock("utilities", () => ({
    ...rs.requireActual("utilities/math2d/math2d"),
    ...rs.requireActual("utilities/region/simpleShapePointEdit"),
    transformPoint: rs.fn((_mapping, point) => ({...point})),
    isAstBadPoint: rs.fn(() => false)
}));

import {CARTA} from "carta-protobuf";

import {isAstBadPoint, transformPoint} from "utilities";

import {SimpleShapeRegionComponent} from "./SimpleShapeRegionComponent";

const ANNULUS_ANCHORS: Array<[string, {x: number; y: number}]> = [
    ["top", {x: 0, y: 3}],
    ["bottom", {x: 0, y: -3}],
    ["left", {x: -6, y: 0}],
    ["right", {x: 6, y: 0}],
    ["top-left", {x: -6, y: 3}],
    ["top-right", {x: 6, y: 3}],
    ["bottom-left", {x: -6, y: -3}],
    ["bottom-right", {x: 6, y: -3}]
];

test("keeps the inner resize handle between the center and outer radius", () => {
    const region = {center: {x: 20, y: 20}, size: {x: 3, y: 6}, innerSize: {x: 1.5, y: 3}, rotation: 0};
    const view = {xMin: 0, xMax: 100, yMin: 0, yMax: 100};
    const component = new SimpleShapeRegionComponent({
        region,
        frame: {requiredFrameView: view, unitFrameView: view},
        layerWidth: 100,
        layerHeight: 100,
        stageRef: {current: {getPosition: () => ({x: 0, y: 0}), scaleX: () => 1, scaleY: () => 1}}
    } as any);
    const pastCenter = (component as any).getBoundedInnerRadiusAnchorPosition({x: 30, y: 90});
    expect(pastCenter.x).toBe(20);
    expect(pastCenter.y).toBeCloseTo(79.999, 6);

    const pastOuterRadius = (component as any).getBoundedInnerRadiusAnchorPosition({x: 30, y: 70});
    expect(pastOuterRadius.x).toBe(20);
    expect(pastOuterRadius.y).toBeCloseTo(77.003, 6);
});

test("preserves the current inner radius when inverse spatial transform fails", () => {
    const region = {center: {x: 20, y: 20}, size: {x: 3, y: 6}, innerSize: {x: 1.5, y: 3}, rotation: 0};
    const view = {xMin: 0, xMax: 100, yMin: 0, yMax: 100};
    const component = new SimpleShapeRegionComponent({
        region,
        frame: {
            requiredFrameView: view,
            unitFrameView: view,
            spatialReference: {requiredFrameView: view, unitFrameView: view},
            spatialTransformAST: {} as any
        },
        layerWidth: 100,
        layerHeight: 100,
        stageRef: {current: {getPosition: () => ({x: 0, y: 0}), scaleX: () => 1, scaleY: () => 1}}
    } as any);
    rs.mocked(transformPoint).mockImplementation((_mapping, point, isForward) => (isForward ? {x: -Number.MAX_VALUE, y: -Number.MAX_VALUE} : {...point}));
    rs.mocked(isAstBadPoint).mockImplementation(point => point.x === -Number.MAX_VALUE);
    try {
        const position = (component as any).getBoundedInnerRadiusAnchorPosition({x: 30, y: 70});
        expect(position.x).toBe(20);
        expect(position.y).toBeCloseTo(78.5, 6);
    } finally {
        rs.mocked(transformPoint).mockImplementation((_mapping, point) => ({...point}));
        rs.mocked(isAstBadPoint).mockImplementation(() => false);
    }
});

test.each(ANNULUS_ANCHORS)("keeps the annulus %s resize handle on its projected anchor", (anchor, offset) => {
    for (const regionType of [CARTA.RegionType.ANNULUS, CARTA.RegionType.ANNANNULUS]) {
        for (const aspectRatio of [0.5, 2]) {
            for (const rotation of [30, 90, 210]) {
                const center = {x: 20, y: 20};
                const region = {regionType, center, size: {x: 3, y: 6}, rotation};
                const view = {xMin: 0, xMax: 100, yMin: 0, yMax: 100};
                const frame = {aspectRatio, effectiveZoomLevel: {x: 1, y: 1}, unitFrameView: view};
                const component = new SimpleShapeRegionComponent({
                    region,
                    frame,
                    layerWidth: 100 * aspectRatio,
                    layerHeight: 100,
                    stageRef: {current: {getPosition: () => ({x: 0, y: 0}), scaleX: () => 1, scaleY: () => 1}}
                } as any);
                const radians = (rotation * Math.PI) / 180;
                const expectedX = aspectRatio * (center.x + offset.x * Math.cos(radians) - offset.y * Math.sin(radians));
                const expectedY = 100 - (center.y + offset.x * Math.sin(radians) + offset.y * Math.cos(radians));
                if (anchor.includes("-")) {
                    const position = (component as any).getDragBoundedDiagonalAnchorPos(region, anchor);
                    expect(position.x).toBeCloseTo(expectedX);
                    expect(position.y).toBeCloseTo(expectedY);
                } else {
                    for (const isCornerMode of [false, true]) {
                        const position = (component as any).getDragBoundedAnchorPos(region, anchor, isCornerMode);
                        expect(position.x).toBeCloseTo(expectedX);
                        expect(position.y).toBeCloseTo(expectedY);
                    }
                }
            }
        }
    }
});
