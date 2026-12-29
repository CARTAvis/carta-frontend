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

describe("annulus drawing and handle drags", () => {
    const view = {xMin: 0, xMax: 100, yMin: 0, yMax: 100};
    const stage = {current: {getPosition: () => ({x: 0, y: 0}), scaleX: () => 1, scaleY: () => 1}};

    // The view spans image pixels 0-100 on a 100 px layer, so image (x, y) is canvas (x, 100 - y).
    const toCanvas = (point: {x: number; y: number}) => ({x: point.x, y: 100 - point.y});

    function makeAnnulus(overrides: Partial<any> = {}) {
        return {
            regionType: CARTA.RegionType.ANNULUS,
            center: {x: 20, y: 20},
            size: {x: 3, y: 6},
            innerSize: {x: 1.5, y: 3},
            rotation: 0,
            color: "#ff00ff",
            lineWidth: 2,
            dashLength: 0,
            visualOpacity: 1,
            isLocked: false,
            setInnerSize: rs.fn(),
            setAnnulusGeometry: rs.fn(),
            setControlPoints: rs.fn(),
            setSize: rs.fn(),
            setRotation: rs.fn(),
            ...overrides
        };
    }

    function makeComponent(region: any, props: Partial<any> = {}, frameOverrides: Partial<any> = {}) {
        const frame = {aspectRatio: 1, effectiveZoomLevel: {x: 1, y: 1}, requiredFrameView: view, unitFrameView: view, ...frameOverrides};
        return new SimpleShapeRegionComponent({region, frame, layerWidth: 100, layerHeight: 100, stageRef: stage, listening: true, selected: false, ...props} as any);
    }

    function dragAnchor(component: any, anchorName: string, imagePoint: {x: number; y: number}) {
        const anchor = {id: () => anchorName, position: rs.fn((position?: any) => (position ? undefined : toCanvas(imagePoint)))};
        component.handleAnchorDrag({currentTarget: anchor, target: anchor, evt: {shiftKey: false, ctrlKey: false, metaKey: false}});
        return anchor;
    }

    test.each([CARTA.RegionType.ANNULUS, CARTA.RegionType.ANNANNULUS])("draws type %d as outer and inner ellipses around the center with the region's style", regionType => {
        const region = makeAnnulus({regionType, rotation: 30});
        const shape = (makeComponent(region, {}, {aspectRatio: 2}).render() as any).props.children[0];

        expect(shape.props).toMatchObject({x: 20, y: 80, scaleX: 2, draggable: true, listening: true});
        const rotated = shape.props.children;
        expect(rotated.props.rotation).toBe(-30);
        const [outer, inner] = rotated.props.children;
        expect(outer.props).toMatchObject({radiusY: 3 / devicePixelRatio, radiusX: 6 / devicePixelRatio, stroke: "#ff00ff", strokeWidth: 2});
        expect(inner.props).toMatchObject({radiusY: 1.5 / devicePixelRatio, radiusX: 3 / devicePixelRatio, stroke: "#ff00ff", strokeWidth: 2});
    });

    test("draws a matched annulus as two closed lines from its projected outer and inner edges", () => {
        const spatialTransformAST = {} as any;
        const getAnnulusApproximation = rs.fn(() => ({
            outer: [
                {x: 26, y: 20},
                {x: 20, y: 23},
                {x: 14, y: 20}
            ],
            inner: [
                {x: 23, y: 20},
                {x: 20, y: 21.5}
            ]
        }));
        const region = makeAnnulus({getAnnulusApproximation});
        const component = makeComponent(region, {}, {spatialReference: {requiredFrameView: view, unitFrameView: view, effectiveZoomLevel: {x: 1, y: 1}}, spatialTransformAST});
        const shape = (component.render() as any).props.children[0];

        expect(getAnnulusApproximation).toHaveBeenCalledWith(spatialTransformAST);
        expect(shape.props).toMatchObject({x: 20, y: 80, draggable: true});
        const [outer, inner] = shape.props.children;
        expect(outer.props).toMatchObject({closed: true, stroke: "#ff00ff", strokeWidth: 2, points: [6, 0, 0, -3, -6, 0].map(value => expect.closeTo(value, 9))});
        expect(inner.props).toMatchObject({closed: true, stroke: "#ff00ff", strokeWidth: 2, points: [3, 0, 0, -1.5].map(value => expect.closeTo(value, 9))});
    });

    test.each([
        [0, {x: 20, y: 22}, 2],
        [90, {x: 17.5, y: 20}, 2.5]
    ])("dragging the inner handle at P.A. %d sets the inner minor axis and snaps the handle back", (rotation, imagePoint, innerAxis) => {
        const region = makeAnnulus({rotation});
        const anchor = dragAnchor(makeComponent(region), "inner-radius", imagePoint);

        expect(region.setInnerSize).toHaveBeenCalledWith({x: expect.closeTo(innerAxis, 9), y: 3}, false, "x");
        expect(region.setSize).not.toHaveBeenCalled();
        const snapped = anchor.position.mock.calls.at(-1)[0];
        const radians = (rotation * Math.PI) / 180;
        expect(snapped.x).toBeCloseTo(toCanvas({x: 20 - 1.5 * Math.sin(radians), y: 20 + 1.5 * Math.cos(radians)}).x);
        expect(snapped.y).toBeCloseTo(toCanvas({x: 20 - 1.5 * Math.sin(radians), y: 20 + 1.5 * Math.cos(radians)}).y);
    });

    test("dragging a corner in corner mode moves the center and resizes both axes through setAnnulusGeometry", () => {
        const region = makeAnnulus();
        const component = makeComponent(region, {isRegionCornerMode: true});
        (component as any).editOppositeAnchorPoint = {x: 14, y: 17};
        dragAnchor(component, "top-right", {x: 30, y: 25});

        expect(region.setAnnulusGeometry).toHaveBeenCalledTimes(1);
        const [center, size] = region.setAnnulusGeometry.mock.calls[0];
        expect(center.x).toBeCloseTo(22);
        expect(center.y).toBeCloseTo(21);
        expect(size.x).toBeCloseTo(4);
        expect(size.y).toBeCloseTo(8);
        expect(region.setControlPoints).not.toHaveBeenCalled();
        expect(region.setSize).not.toHaveBeenCalled();
    });

    test("dragging a side handle in center mode resizes the outer axes about the center", () => {
        const region = makeAnnulus();
        dragAnchor(makeComponent(region, {isRegionCornerMode: false}), "right", {x: 28, y: 20});

        expect(region.setSize).toHaveBeenCalledTimes(1);
        expect(region.setSize.mock.calls[0][0].x).toBeCloseTo(3);
        expect(region.setSize.mock.calls[0][0].y).toBeCloseTo(8);
        expect(region.setAnnulusGeometry).not.toHaveBeenCalled();
    });

    test("dragging the rotator turns the annulus without resizing it", () => {
        const region = makeAnnulus({rotation: 10});
        dragAnchor(makeComponent(region), "rotator", {x: 20 - 5 * Math.sin((40 * Math.PI) / 180), y: 20 + 5 * Math.cos((40 * Math.PI) / 180)});

        expect(region.setRotation).toHaveBeenCalledTimes(1);
        expect(region.setRotation.mock.calls[0][0]).toBeCloseTo(40);
        expect(region.setSize).not.toHaveBeenCalled();
        expect(region.setInnerSize).not.toHaveBeenCalled();
    });
});
