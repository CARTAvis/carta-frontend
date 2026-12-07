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

// The scale bar spans 88 by 20 pixels at the bottom right, and the beam 20 by 20 pixels at the bottom left, of an 800 by 600 panel.
rs.mock("../ScaleBarOverlay/ScaleBarOverlayComponent", () => ({
    getScaleBarLayout: (frame: any) => (frame.overlayScaleBarSettings ? {box: {left: 702, top: 570, width: 88, height: 20}} : undefined)
}));
rs.mock("../BeamProfileOverlay/BeamProfileOverlayComponent", () => ({
    getBeamPlotProps: (frame: any) => (frame.overlayBeamSettings ? {box: {left: 10, top: 570, width: 20, height: 20}} : null)
}));

import {OverlayCorner, RegionMode} from "enums";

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
});
