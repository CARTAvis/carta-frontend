import {rs} from "@rstest/core";
import * as AST from "ast_wrapper";
import {CARTA} from "carta-protobuf";
import {runInAction} from "mobx";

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

// The scale bar spans 88 by 20 pixels at the bottom right, and the beam 20 by 20 pixels at the bottom left, of an 800 by 600 panel.
rs.mock("./MeasuredAreaComponent", () => ({MeasuredAreaComponent: () => null}));
rs.mock("../ScaleBarOverlay/ScaleBarOverlayComponent", () => ({
    getScaleBarLayout: (frame: any) => (frame.overlayScaleBarSettings ? {box: {left: 702, top: 570, width: 88, height: 20}} : undefined)
}));
rs.mock("../BeamProfileOverlay/BeamProfileOverlayComponent", () => ({
    getBeamPlotProps: (frame: any) => (frame.overlayBeamSettings ? {box: {left: 10, top: 570, width: 20, height: 20}} : null)
}));

import {OverlayCorner, RegionMode} from "enums";
import {AppStore} from "stores";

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
                scaleY: () => 1,
                scale: rs.fn(),
                position: rs.fn()
            }
        };
    });

    afterEach(() => {
        component.componentWillUnmount();
        rs.useRealTimers();
    });

    test("starts annulus annotation creation at the clicked position", () => {
        const center = {x: 42, y: 73};
        rs.spyOn(component as any, "getCursorPosImageSpace").mockReturnValue(center);
        const region = {beginCreating: rs.fn()};
        const addAnnAnnulusRegion = rs.fn(() => region);
        const frame = (component as any).frame;
        frame.regionSet.newRegionType = CARTA.RegionType.ANNANNULUS;
        frame.regionSet.addAnnAnnulusRegion = addAnnAnnulusRegion;
        (component as any).regionCreationStart({offsetX: 100, offsetY: 100});
        expect(addAnnAnnulusRegion).toHaveBeenCalledWith(center, 0, 0, 0, 0, true);
        expect(region.beginCreating).toHaveBeenCalled();
    });

    test.each([CARTA.RegionType.ANNULUS, CARTA.RegionType.ANNANNULUS])("creates annulus %s radii using independent axis zoom", regionType => {
        rs.useFakeTimers();
        const frame = (component as any).frame;
        runInAction(() => {
            frame.effectiveZoomLevel = {x: 2, y: 4};
            frame.regionSet.mode = RegionMode.CREATING;
            frame.regionSet.newRegionType = regionType;
        });
        expect((component as any).stageRef.current.scale).toHaveBeenCalledWith({x: 2, y: 4});
        frame.regionSet.selectSingleRegion = rs.fn();
        frame.regionSet.setMode = rs.fn();
        const region = {
            regionType,
            controlPoints: [
                {x: 0, y: 0},
                {x: 0, y: 0},
                {x: 0, y: 0}
            ],
            size: {x: 0, y: 0},
            isValid: true,
            setSize: rs.fn(function (size) {
                this.size = size;
            }),
            endCreating: rs.fn()
        };
        component.creatingRegion = region as any;
        (component as any).regionCreationEnd();
        expect(region.setSize).toHaveBeenCalledWith({x: 1.25, y: 2.5});
        expect(region.endCreating).toHaveBeenCalled();
        rs.runOnlyPendingTimers();
    });

    test("listens to drags in the popout window that it moved to when the pointer enters", () => {
        const popoutWindow = {addEventListener: rs.fn(), removeEventListener: rs.fn()};
        let ownerWindow: unknown = window;
        (component as any).stageRef.current.container = () => ({ownerDocument: {defaultView: ownerWindow}});
        (component as any).syncStage = rs.fn();
        (component as any).frame.regionSet.regions = [];
        component.componentDidMount();
        ownerWindow = popoutWindow;

        const {onPointerEnter} = (component.render() as any).props;
        onPointerEnter();
        const added = popoutWindow.addEventListener.mock.calls;
        expect(added.map(([type]) => type)).toEqual(expect.arrayContaining(["mousemove", "mouseup", "touchmove", "touchend"]));

        // Entering again must not leave each listener there twice.
        const numAdded = added.length;
        onPointerEnter();
        expect(popoutWindow.removeEventListener).toHaveBeenCalledTimes(numAdded);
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

describe("RegionViewComponent overlay drag", () => {
    let component: RegionViewComponent;
    let scaleBarSettings: any;
    let beamSettings: any;
    const stageTarget = {id: () => ""};
    const container = {contains: () => true};

    const press = (x: number, y: number, isShiftPressed = false) =>
        (component as any).handleStageMouseDown({
            evt: {button: 0, shiftKey: isShiftPressed, offsetX: x, offsetY: y, x, y, clientX: x, clientY: y} as MouseEvent,
            target: stageTarget,
            currentTarget: stageTarget
        });

    beforeEach(() => {
        const settings = () => ({setCorner: rs.fn(), setShiftX: rs.fn(), setShiftY: rs.fn()});
        scaleBarSettings = settings();
        beamSettings = settings();
        const frame = {
            regionSet: {mode: RegionMode.MOVING, isLocked: false, regionsAndAnnotationsForRender: []},
            renderWidth: 800,
            renderHeight: 600,
            overlayScaleBarSettings: scaleBarSettings,
            overlayBeamSettings: beamSettings
        };
        component = new RegionViewComponent({
            frame: frame as any,
            dragPanningEnabled: true,
            docked: false,
            width: 800,
            height: 600,
            left: 0,
            top: 0,
            onClickToCenter: rs.fn(),
            overlays: {padding: 10, isBeamShown: true, isScaleBarShown: true}
        });
        // The stage was moved by a drag pan. The overlays stay fixed on the canvas.
        (component as any).stageRef = {current: {getPosition: () => ({x: -300, y: 200}), scaleX: () => 1, scaleY: () => 1, container: () => container}};
    });

    afterEach(() => {
        component.componentWillUnmount();
    });

    test("moves the scale bar to the nearest corner and its shift", () => {
        press(740, 580);
        (component as any).handleOverlayDragMove({clientX: 140, clientY: 100} as MouseEvent);
        // The box moves by (-600, -480) to (102, 90), which is nearest to the top-left corner
        expect(scaleBarSettings.setCorner).toHaveBeenLastCalledWith(OverlayCorner.TopLeft);
        expect(scaleBarSettings.setShiftX).toHaveBeenLastCalledWith(92);
        expect(scaleBarSettings.setShiftY).toHaveBeenLastCalledWith(80);
        expect(beamSettings.setCorner).not.toHaveBeenCalled();

        // The release away from the last move moves the scale bar to the release
        (component as any).handleOverlayDragEnd({clientX: 150, clientY: 100, target: {}} as MouseEvent);
        expect(scaleBarSettings.setShiftX).toHaveBeenLastCalledWith(102);
        expect((component as any).shouldSuppressClick({button: 0} as MouseEvent)).toBe(true);
    });

    test("moves the beam with its padding times the device pixel ratio", () => {
        press(20, 580);
        (component as any).handleOverlayDragMove({clientX: 60, clientY: 580} as MouseEvent);
        expect(beamSettings.setCorner).toHaveBeenLastCalledWith(OverlayCorner.BottomLeft);
        expect(beamSettings.setShiftX).toHaveBeenLastCalledWith(50 - 10 * devicePixelRatio);
        expect(beamSettings.setShiftY).toHaveBeenLastCalledWith(Math.max(0, 10 - 10 * devicePixelRatio));
    });

    test("does not move an overlay for a move within the drag threshold", () => {
        press(740, 580);
        (component as any).handleOverlayDragMove({clientX: 742, clientY: 581} as MouseEvent);
        (component as any).handleOverlayDragEnd({clientX: 742, clientY: 581, target: {}} as MouseEvent);
        expect(scaleBarSettings.setCorner).not.toHaveBeenCalled();
        expect((component as any).shouldSuppressClick({button: 0} as MouseEvent)).toBe(false);
    });

    test("does not drag an overlay for a press elsewhere or with Shift", () => {
        press(400, 300);
        expect((component as any).overlayDrag).toBeNull();
        press(740, 580, true);
        expect((component as any).overlayDrag).toBeNull();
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

    test("draws a selected region without control points during an export", () => {
        const props = makeProps(false);
        props.frame.regionSet.selectedRegionIds.add(1);
        const appStore = AppStore.Instance as any;
        expect((new RegionComponents(props).render() as any)[0].props.selected).toBe(true);
        appStore.isExportingImage = true;
        try {
            expect((new RegionComponents(props).render() as any)[0].props.selected).toBe(false);
        } finally {
            appStore.isExportingImage = false;
        }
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

describe("RegionViewComponent matched image outside-sky handling", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("zooms the stage around canvas center when wheel cursor cannot map to the spatial reference", () => {
        const bad = -Number.MAX_VALUE;
        rs.spyOn(AST, "transformPoint").mockReturnValue({x: bad, y: bad});
        const viewBox = {xMin: 0, xMax: 800, yMin: 0, yMax: 600, mip: 1};
        const zoomToPoint = rs.fn();
        const frame = {
            aspectRatio: 1,
            zoomLevel: 1,
            centerMovement: {x: 0, y: 0},
            effectiveZoomLevel: {x: 1, y: 1},
            isAxisZoomable: false,
            requiredFrameView: viewBox,
            spatialReference: {effectiveZoomLevel: {x: 1, y: 1}, requiredFrameView: viewBox},
            spatialTransform: {rotation: 0, scale: 1, transformCoordinate: (p: {x: number; y: number}) => p},
            spatialTransformAST: 1,
            regionSet: {mode: RegionMode.MOVING, isLocked: false, regionsAndAnnotationsForRender: [], selectedRegionIds: new Set()},
            zoomToPoint
        };
        const component = new RegionViewComponent({frame, width: 800, height: 600, dragPanningEnabled: true, docked: false, left: 0, top: 0, onClickToCenter: rs.fn()} as any);
        const stageZoomSpy = rs.spyOn(component, "stageZoomToPoint").mockImplementation(() => {});
        try {
            component.handleWheel({evt: {offsetX: 50, offsetY: 50, deltaY: -100, deltaMode: 0, shiftKey: false}} as any);
            expect(stageZoomSpy).toHaveBeenCalledWith(400, 300, expect.anything());
        } finally {
            component.componentWillUnmount();
        }
    });

    test("still draws the polyline rubber-band from the last point when the first point is off-sky", () => {
        const bad = -Number.MAX_VALUE;
        rs.spyOn(AST, "transformPoint").mockImplementation((_transform, x: number, y: number) => (x === 10 ? {x: bad, y: bad} : {x, y}));
        const viewBox = {xMin: 0, xMax: 800, yMin: 0, yMax: 600, mip: 1};
        const frame = {
            aspectRatio: 1,
            zoomLevel: 1,
            centerMovement: {x: 0, y: 0},
            effectiveZoomLevel: {x: 1, y: 1},
            isAxisZoomable: false,
            isPreview: false,
            requiredFrameView: viewBox,
            requiredFrameViewForRegionRender: viewBox,
            spatialReference: {effectiveZoomLevel: {x: 1, y: 1}, requiredFrameView: viewBox, requiredFrameViewForRegionRender: viewBox, unitFrameView: viewBox},
            spatialTransform: {rotation: 0, scale: 1, transformCoordinate: (p: {x: number; y: number}) => p},
            spatialTransformAST: 1,
            regionSet: {mode: RegionMode.CREATING, isLocked: false, regionsAndAnnotationsForRender: [], selectedRegionIds: new Set()}
        };
        const component = new RegionViewComponent({frame, width: 800, height: 600, dragPanningEnabled: true, docked: false, left: 0, top: 0, onClickToCenter: rs.fn()} as any);
        (component as any).stageRef.current = {getPosition: () => ({x: 0, y: 0}), scaleX: () => 1, scaleY: () => 1};
        (component as any).currentCursorPos = {x: 300, y: 400};
        (component as any).creatingRegion = {
            regionType: CARTA.RegionType.POLYLINE,
            isPolygonalRegion: true,
            isValid: true,
            color: "#fff",
            lineWidth: 1,
            controlPoints: [
                {x: 10, y: 10},
                {x: 200, y: 200}
            ]
        };
        try {
            const tree = component.render() as any;
            const stage = tree.props.children;
            const layer = stage.props.children;
            const creatingLine = layer.props.children[3];
            expect(creatingLine).toBeTruthy();
            expect(creatingLine.props.points).toHaveLength(4);
        } finally {
            component.componentWillUnmount();
        }
    });
});
