import {rs} from "@rstest/core";

import {ZoomPoint} from "models/Zoom/ZoomPoint" with {rstest: "importActual"};

// Loading the models barrel also initializes frame stores through a circular dependency.
rs.mock("models", () => ({ZoomPoint}));

rs.mock("stores", () => ({
    AppStore: {
        Instance: {
            imageRatio: 1,
            updateActiveLayer: rs.fn(),
            updateLayerPixelRatio: rs.fn(),
            isCursorFrozen: false,
            hoveredFrame: null,
            setHoveredFrame: rs.fn(),
            preferenceStore: {
                isRegionCornerMode: false
            },
            fileBrowserStore: {
                isLoadingDialogOpen: false
            }
        }
    },
    PreferenceStore: {
        Instance: {
            zoomPoint: "cursor",
            regionSize: 10
        }
    }
}));

import {RegionMode} from "enums";

import {RegionComponents, RegionViewComponent} from "./RegionViewComponent";
import {adjustPosToUnityStage, transformedImageToCanvasPos} from "./shared";

describe("RegionViewComponent", () => {
    let mockFrame: any;
    let mockRegionSet: any;
    let component: RegionViewComponent;

    beforeEach(() => {
        mockRegionSet = {
            mode: RegionMode.MOVING,
            isLocked: false,
            newRegionType: 0,
            regionsAndAnnotationsForRender: [],
            selectedRegionIds: new Set(),
            applyRegionBoxSelection: rs.fn(),
            clearSelection: rs.fn()
        };

        mockFrame = {
            aspectRatio: 1,
            zoomLevel: 1,
            centerMovement: {x: 0, y: 0},
            regionSet: mockRegionSet,
            spatialReference: null,
            wcsInfo: null,
            isPreview: false
        };

        component = new RegionViewComponent({
            frame: mockFrame,
            dragPanningEnabled: true,
            docked: false,
            width: 800,
            height: 600,
            left: 0,
            top: 0,
            onClickToCenter: rs.fn()
        });

        (component as any).stageRef = {
            current: {
                getPosition: () => ({x: 0, y: 0}),
                scaleX: () => 1,
                scaleY: () => 1
            }
        };
    });

    afterEach(() => {
        component.componentWillUnmount();
    });

    test.each([
        [1.25, 1, 1200],
        [0.75, 0.5, 600],
        [1.25, 2, 1200],
        [1, 2, 1200]
    ])("keeps a region centered when resizing with pixel aspect ratio %f at zoom %f to width %i", (aspectRatio, zoom, width) => {
        const view = component as any;
        const frame = view.frame;
        frame.aspectRatio = aspectRatio;
        frame.effectiveZoomLevel = {x: zoom, y: zoom};
        let origin = {x: 0, y: 0};
        const stage = {
            getPosition: () => origin,
            position: (point: typeof origin) => {
                origin = point;
            },
            scale: rs.fn(),
            scaleX: () => zoom,
            scaleY: () => zoom
        };
        view.stageRef.current = stage;
        view.syncStage(frame.centerMovement, frame.effectiveZoomLevel);

        // React renders the new view against the previous stage transform before componentDidUpdate moves the stage.
        const previous = component.props;
        const height = previous.height;
        view.props = {...previous, width};
        const halfWidth = width / (2 * zoom * aspectRatio);
        const halfHeight = height / (2 * zoom);
        frame.requiredFrameViewForRegionRender = {xMin: -halfWidth, xMax: halfWidth, yMin: -halfHeight, yMax: halfHeight};
        const local = transformedImageToCanvasPos({x: 0, y: 0}, frame, width, height, stage);
        component.componentDidUpdate(previous);
        const rendered = adjustPosToUnityStage(local, stage);
        expect(rendered.x).toBeCloseTo(width / 2);
        expect(rendered.y).toBeCloseTo(height / 2);
    });

    test("shift+drag box selection suppresses subsequent stage click to prevent clearSelection", () => {
        const stageTarget = {id: () => ""};
        const mouseDownKonvaEvent = {
            evt: {button: 0, shiftKey: true, offsetX: 100, offsetY: 100, x: 100, y: 100} as MouseEvent,
            target: stageTarget,
            currentTarget: stageTarget
        } as any;

        (component as any).handleStageMouseDown(mouseDownKonvaEvent);

        const moveKonvaEvent = {
            evt: {offsetX: 200, offsetY: 200, x: 200, y: 200, buttons: 1} as MouseEvent,
            target: stageTarget,
            currentTarget: stageTarget
        } as any;

        component.handleMove(moveKonvaEvent);

        const mouseUpKonvaEvent = {
            evt: {button: 0, shiftKey: true, offsetX: 200, offsetY: 200, x: 200, y: 200} as MouseEvent,
            target: stageTarget,
            currentTarget: stageTarget
        } as any;

        (component as any).handleStageMouseUp(mouseUpKonvaEvent);

        expect(mockRegionSet.applyRegionBoxSelection).toHaveBeenCalled();

        const clickKonvaEvent = {
            evt: {button: 0, shiftKey: true, offsetX: 200, offsetY: 200, x: 200, y: 200, ctrlKey: false, metaKey: false} as MouseEvent,
            target: stageTarget,
            currentTarget: stageTarget
        } as any;

        component.handleClick(clickKonvaEvent);

        expect(mockRegionSet.clearSelection).not.toHaveBeenCalled();
    });

    test("shift+click without drag does not suppress next stage click", () => {
        const stageTarget = {id: () => ""};
        const mouseDownKonvaEvent = {
            evt: {button: 0, shiftKey: true, offsetX: 100, offsetY: 100, x: 100, y: 100} as MouseEvent,
            target: stageTarget,
            currentTarget: stageTarget
        } as any;

        (component as any).handleStageMouseDown(mouseDownKonvaEvent);

        const mouseUpKonvaEvent = {
            evt: {button: 0, shiftKey: true, offsetX: 100, offsetY: 100, x: 100, y: 100} as MouseEvent,
            target: stageTarget,
            currentTarget: stageTarget
        } as any;

        (component as any).handleStageMouseUp(mouseUpKonvaEvent);

        expect(mockRegionSet.applyRegionBoxSelection).not.toHaveBeenCalled();

        const clickKonvaEvent = {
            evt: {button: 0, shiftKey: false, offsetX: 100, offsetY: 100, x: 100, y: 100, ctrlKey: false, metaKey: false} as MouseEvent,
            target: stageTarget,
            currentTarget: stageTarget
        } as any;

        component.handleClick(clickKonvaEvent);

        expect(mockRegionSet.clearSelection).toHaveBeenCalled();
    });

    test("shift+drag box selection suppresses subsequent region click selection", () => {
        const stageTarget = {id: () => ""};
        const mouseDownKonvaEvent = {
            evt: {button: 0, shiftKey: true, offsetX: 50, offsetY: 50, x: 50, y: 50} as MouseEvent,
            target: stageTarget,
            currentTarget: stageTarget
        } as any;

        (component as any).handleStageMouseDown(mouseDownKonvaEvent);

        const moveKonvaEvent = {
            evt: {offsetX: 150, offsetY: 150, x: 150, y: 150, buttons: 1} as MouseEvent,
            target: stageTarget,
            currentTarget: stageTarget
        } as any;

        component.handleMove(moveKonvaEvent);

        const mouseUpKonvaEvent = {
            evt: {button: 0, shiftKey: true, offsetX: 150, offsetY: 150, x: 150, y: 150} as MouseEvent,
            target: stageTarget,
            currentTarget: stageTarget
        } as any;

        (component as any).handleStageMouseUp(mouseUpKonvaEvent);

        const shouldSuppress = (component as any).shouldSuppressRegionSelection({button: 0} as MouseEvent);
        expect(shouldSuppress).toBe(true);

        const shouldSuppressNext = (component as any).shouldSuppressRegionSelection({button: 0} as MouseEvent);
        expect(shouldSuppressNext).toBe(false);
    });

    test("box selection suppression does not leak into a later gesture when no region click consumes it", () => {
        const stageTarget = {id: () => ""};
        const boxSelect = (from: number, to: number) => {
            (component as any).handleStageMouseDown({
                evt: {button: 0, shiftKey: true, offsetX: from, offsetY: from, x: from, y: from} as MouseEvent,
                target: stageTarget,
                currentTarget: stageTarget
            } as any);
            component.handleMove({
                evt: {offsetX: to, offsetY: to, x: to, y: to, buttons: 1} as MouseEvent,
                target: stageTarget,
                currentTarget: stageTarget
            } as any);
            (component as any).handleStageMouseUp({
                evt: {button: 0, shiftKey: true, offsetX: to, offsetY: to, x: to, y: to} as MouseEvent,
                target: stageTarget,
                currentTarget: stageTarget
            } as any);
        };

        // The box selection ends over empty canvas, so no region click arrives to consume the flag.
        boxSelect(50, 150);

        // A later plain left click on a region must still select it.
        (component as any).handleStageMouseDown({
            evt: {button: 0, shiftKey: false, offsetX: 300, offsetY: 300, x: 300, y: 300} as MouseEvent,
            target: stageTarget,
            currentTarget: stageTarget
        } as any);

        expect((component as any).shouldSuppressRegionSelection({button: 0} as MouseEvent)).toBe(false);
    });

    test("anchor drag selection is not suppressed after a box selection", () => {
        const stageTarget = {id: () => ""};

        (component as any).handleStageMouseDown({
            evt: {button: 0, shiftKey: true, offsetX: 50, offsetY: 50, x: 50, y: 50} as MouseEvent,
            target: stageTarget,
            currentTarget: stageTarget
        } as any);
        component.handleMove({
            evt: {offsetX: 150, offsetY: 150, x: 150, y: 150, buttons: 1} as MouseEvent,
            target: stageTarget,
            currentTarget: stageTarget
        } as any);
        (component as any).handleStageMouseUp({
            evt: {button: 0, shiftKey: true, offsetX: 150, offsetY: 150, x: 150, y: 150} as MouseEvent,
            target: stageTarget,
            currentTarget: stageTarget
        } as any);

        // Anchor drag start calls onSelect without a mouse event and must keep updating the selection.
        expect((component as any).shouldSuppressRegionSelection()).toBe(false);
    });
});

describe("RegionComponents", () => {
    const makeProps = (isDisposed: boolean): any => {
        const regionSet = {focusedRegion: null, selectedRegionIds: new Set(), mode: RegionMode.MOVING};
        return {
            frame: {isDisposed, regionSet},
            regions: [{regionId: 1, regionType: 14}],
            width: 800,
            height: 600,
            stageRef: {current: null}
        };
    };

    test("draws the regions of an open image", () => {
        expect(new RegionComponents(makeProps(false)).render()).toHaveLength(1);
    });

    test("draws nothing for a closed image", () => {
        expect(new RegionComponents(makeProps(true)).render()).toBeNull();
    });
});

describe("RegionViewComponent stretched image resize", () => {
    test.each([
        [810, 600],
        [800, 450],
        [1200, 900]
    ])("keeps the rendered stage origin stable at %i × %i and pans at the new pixel scale", (width, height) => {
        const zoom = {x: 3, y: 2};
        const movement = {x: 12, y: -4};
        const frame = {isStretchedToView: true, aspectRatio: 800 / 600, centerMovement: movement, effectiveZoomLevel: zoom};
        const component = new RegionViewComponent({frame, width: 800, height: 600});
        const view = component as any;
        let origin = {x: 0, y: 0};
        view.stageRef.current = {
            getPosition: () => origin,
            position: (point: typeof origin) => {
                origin = point;
            },
            scale: rs.fn(),
            scaleX: () => zoom.x,
            scaleY: () => zoom.y
        };
        try {
            view.syncStage(movement, zoom);
            const initial = origin;
            const previous = component.props;
            view.props = {...previous, width, height};
            view.frame.aspectRatio = width / height;
            component.componentDidUpdate(previous);
            // The new canvas coordinates already include the resize. Moving the stage again shifts every region.
            expect(origin.x).toBeCloseTo(initial.x);
            expect(origin.y).toBeCloseTo(initial.y);

            view.syncStage({x: movement.x + 1, y: movement.y + 1}, zoom);
            expect(origin.x - initial.x).toBeCloseTo((zoom.x * width) / height);
            expect(origin.y - initial.y).toBeCloseTo(-zoom.y);
        } finally {
            component.componentWillUnmount();
        }
    });
});
