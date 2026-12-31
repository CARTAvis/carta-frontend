import type React from "react";
import {rs} from "@rstest/core";
import {render} from "@testing-library/react";
import {CARTA} from "carta-protobuf";

const MOCK_SHARED = rs.hoisted(() => ({
    adjustPosToUnityStage: rs.fn((pos: {x: number; y: number}) => pos),
    canvasToRegionImagePos: rs.fn(),
    getEffectiveZoomLevel: rs.fn(() => ({x: 1, y: 1})),
    getZoomInvariantCanvasOffset: rs.fn(() => ({x: 0, y: 0})),
    getZoomInvariantTransform: rs.fn(() => ({scaleX: 1, scaleY: 1, skewX: 0, skewY: 0})),
    regionImageToCanvasPos: rs.fn(),
    transformedImageToCanvasPos: rs.fn((pos: {x: number; y: number}) => pos)
}));

let lastLineProps: any;
let lastAnchorProps: Record<string, any> = {};

rs.mock("react-konva", () => ({
    Ellipse: () => null,
    Group: ({children}: {children?: React.ReactNode}) => <>{children}</>,
    Line: (props: any) => {
        lastLineProps = props;
        return null;
    },
    Rect: () => null,
    Text: () => null
}));

rs.mock("./InvariantShapes", () => ({
    Anchor: (props: any) => {
        lastAnchorProps[props.anchor] = props;
        return null;
    }
}));

rs.mock("./shared", () => MOCK_SHARED);

import {AppStore} from "stores";

import {SimpleShapeRegionComponent} from "./SimpleShapeRegionComponent";

describe("SimpleShapeRegionComponent on a matched image", () => {
    beforeEach(() => {
        lastLineProps = undefined;
        lastAnchorProps = {};
        MOCK_SHARED.canvasToRegionImagePos.mockReset();
        MOCK_SHARED.regionImageToCanvasPos.mockReset();
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            imageRatio: 1,
            pixelRatio: 1,
            resetImageRatio: rs.fn(),
            activeFrame: {regionSet: {isLocked: false}}
        } as unknown as AppStore);
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    const makeMatchedFrame = () =>
        ({
            aspectRatio: 1,
            hasSquarePixels: true,
            spatialReference: {},
            spatialTransform: {rotation: 0, scale: 1},
            spatialTransformAST: 1,
            regionSet: {
                beginRegionDrag: rs.fn(),
                endRegionDrag: rs.fn(),
                translateRegionDrag: rs.fn()
            }
        }) as any;

    test("does not crash when mounting a zero-size ANNTEXT whose center is outside the matched image", () => {
        MOCK_SHARED.regionImageToCanvasPos.mockReturnValue(null);
        const region = {
            regionType: CARTA.RegionType.ANNTEXT,
            center: {x: 10, y: 20},
            size: {x: 0, y: 0},
            rotation: 0,
            color: "#fff",
            lineWidth: 1,
            visualOpacity: 1,
            dashLength: 0,
            isLocked: false,
            text: "hi",
            fontSize: 12,
            font: "Helvetica",
            fontStyle: "normal",
            position: CARTA.TextAnnotationPosition.CENTER,
            setControlPoint: rs.fn(),
            getRegionApproximation: () => []
        };

        expect(() =>
            render(
                <SimpleShapeRegionComponent region={region as any} frame={makeMatchedFrame()} layerWidth={800} layerHeight={600} listening={true} selected={false} isFocused={false} isRegionCornerMode={false} stageRef={{current: null}} />
            )
        ).not.toThrow();
        expect(region.setControlPoint).not.toHaveBeenCalled();
    });

    test("snaps the shape back when dragged to a position outside the reference sky", () => {
        MOCK_SHARED.regionImageToCanvasPos.mockReturnValue({x: 100, y: 200});
        MOCK_SHARED.canvasToRegionImagePos.mockReturnValue(null);
        const frame = makeMatchedFrame();
        const region = {
            regionType: CARTA.RegionType.RECTANGLE,
            center: {x: 10, y: 20},
            size: {x: 4, y: 4},
            rotation: 0,
            color: "#fff",
            lineWidth: 1,
            visualOpacity: 1,
            dashLength: 0,
            isLocked: false,
            isSimpleShapeRegion: true,
            hasSelectedPoint: false,
            selectedPointIndex: -1,
            getRegionApproximation: () => [
                {x: 98, y: 198},
                {x: 102, y: 202}
            ]
        };

        render(<SimpleShapeRegionComponent region={region as any} frame={frame} layerWidth={800} layerHeight={600} listening={true} selected={false} isFocused={false} isRegionCornerMode={false} stageRef={{current: null}} />);

        const positionFn = rs.fn((pos?: {x: number; y: number}) => pos ?? {x: 999, y: 999});
        lastLineProps.onDragMove({target: {position: positionFn}});

        expect(frame.regionSet.translateRegionDrag).not.toHaveBeenCalled();
        expect(positionFn).toHaveBeenCalledWith({x: 100, y: 200});
    });

    test("snaps an anchor back to its last valid canvas position when dragged outside the reference sky", () => {
        MOCK_SHARED.regionImageToCanvasPos.mockReturnValue({x: 100, y: 200});
        MOCK_SHARED.canvasToRegionImagePos.mockReturnValue(null);
        const frame = makeMatchedFrame();
        const region = {
            regionType: CARTA.RegionType.RECTANGLE,
            center: {x: 10, y: 20},
            size: {x: 4, y: 4},
            rotation: 0,
            color: "#fff",
            lineWidth: 1,
            visualOpacity: 1,
            dashLength: 0,
            isLocked: false,
            isSimpleShapeRegion: true,
            hasSelectedPoint: false,
            selectedPointIndex: -1,
            beginEditing: rs.fn(),
            endEditing: rs.fn(),
            selectPoint: rs.fn(),
            setSize: rs.fn(),
            setControlPoints: rs.fn(),
            getRegionApproximation: () => [
                {x: 98, y: 198},
                {x: 102, y: 202}
            ]
        };

        render(<SimpleShapeRegionComponent region={region as any} frame={frame} layerWidth={800} layerHeight={600} listening={true} selected={true} isFocused={true} isRegionCornerMode={false} stageRef={{current: null}} />);

        const anchor = lastAnchorProps["top"];
        const startPosition = rs.fn(() => ({x: 100, y: 190}));
        anchor.onDragStart({target: {id: () => "top", position: startPosition}, currentTarget: {}});

        const dragPosition = rs.fn((pos?: {x: number; y: number}) => pos ?? {x: 500, y: 500});
        anchor.onDragMove({
            evt: {shiftKey: false, ctrlKey: false, metaKey: false},
            target: {id: () => "top", position: dragPosition},
            currentTarget: {}
        });

        expect(region.setSize).not.toHaveBeenCalled();
        expect(dragPosition).toHaveBeenCalledWith({x: 100, y: 190});
    });
});
