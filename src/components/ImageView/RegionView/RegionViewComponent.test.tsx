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

describe("RegionViewComponent shift+drag box selection click suppression", () => {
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

    test("ends the movement of the reference that a drag of a matched image starts", () => {
        const reference = {center: {x: 0, y: 0}, requiredFrameView: {}, startMoving: rs.fn(), endMoving: rs.fn()};
        const [startMoving, endMoving] = [rs.fn(), rs.fn()];
        Object.assign((component as any).frame, {spatialReference: reference, startMoving, endMoving});
        const stage = {getStage: () => ({getPointerPosition: () => ({x: 1, y: 1})})};
        const konvaEvent = {evt: {}, target: stage, currentTarget: stage} as any;

        component.handleDragStart(konvaEvent);
        component.handleDragEnd(konvaEvent);

        expect(reference.startMoving).toHaveBeenCalledTimes(1);
        expect(reference.endMoving).toHaveBeenCalledTimes(1);
        expect(startMoving).not.toHaveBeenCalled();
        expect(endMoving).not.toHaveBeenCalled();
    });

    test("pinches a matched image from the zoom of its reference", () => {
        const zoomToPoint = rs.fn();
        const requiredFrameView = {xMin: 0, xMax: 800, yMin: 0, yMax: 600, mip: 1};
        Object.assign((component as any).frame, {spatialReference: {effectiveZoomLevel: {x: 4, y: 4}, requiredFrameView}, requiredFrameView, zoomToPoint});

        component.handlePinch({x: 100, y: 100}, {x: 200, y: 100});
        component.handlePinch({x: 50, y: 100}, {x: 250, y: 100});

        // zoomToPoint divides a zoom that is not absolute by the scale between the two images
        expect(zoomToPoint).toHaveBeenCalledWith(expect.any(Number), expect.any(Number), 8, true);
    });

    test("pinches around the transformed pixel of a rotated matched image", () => {
        const zoomToPoint = rs.fn();
        const view = {xMin: -400, xMax: 400, yMin: -300, yMax: 300, mip: 1};
        Object.assign((component as any).frame, {
            spatialReference: {effectiveZoomLevel: {x: 4, y: 4}, requiredFrameView: view},
            spatialTransform: {rotation: Math.PI / 2, scale: 1, transformCoordinate: (p: {x: number; y: number}, isForward: boolean) => (isForward ? {x: -p.y, y: p.x} : {x: p.y, y: -p.x})},
            requiredFrameView: view,
            zoomToPoint
        });

        component.handlePinch({x: 550, y: 300}, {x: 650, y: 300});
        component.handlePinch({x: 500, y: 300}, {x: 700, y: 300});

        const [x, y, zoom, isAbsolute] = zoomToPoint.mock.calls[0];
        expect(x).toBeCloseTo(0);
        expect(y).toBeCloseTo(-200);
        expect(zoom).toBe(8);
        expect(isAbsolute).toBe(true);
    });

    test("continues panning the frame that started the drag if the active frame changes mid-drag", () => {
        const frameA = {center: {x: 100, y: 100}, requiredFrameView: {xMin: 0, xMax: 200, yMin: 0, yMax: 200, mip: 1}, startMoving: rs.fn(), endMoving: rs.fn(), setCenter: rs.fn()};
        const frameB = {center: {x: 500, y: 500}, requiredFrameView: {xMin: 400, xMax: 600, yMin: 400, yMax: 600, mip: 1}, startMoving: rs.fn(), endMoving: rs.fn(), setCenter: rs.fn()};
        (component as any).frame = frameA;
        const stage = {getStage: () => ({getPointerPosition: () => ({x: 10, y: 10})})};
        const konvaEvent = {evt: {}, target: stage, currentTarget: stage} as any;

        component.handleDragStart(konvaEvent);
        (component as any).frame = frameB;
        component.handlePan({x: 20, y: 10});
        component.handleDragEnd(konvaEvent);

        expect(frameA.setCenter).toHaveBeenCalledTimes(1);
        expect(frameB.setCenter).not.toHaveBeenCalled();
        expect(frameA.endMoving).toHaveBeenCalledTimes(1);
    });

    test("ends movement on unmount if a drag is in progress", () => {
        const startMoving = rs.fn();
        const endMoving = rs.fn();
        Object.assign((component as any).frame, {center: {x: 0, y: 0}, requiredFrameView: {}, startMoving, endMoving});
        const stage = {getStage: () => ({getPointerPosition: () => ({x: 1, y: 1})})};
        const konvaEvent = {evt: {}, target: stage, currentTarget: stage} as any;

        component.handleDragStart(konvaEvent);
        component.componentWillUnmount();

        expect(endMoving).toHaveBeenCalledTimes(1);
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
