import {rs} from "@rstest/core";
import {Subject} from "rxjs";

import {ContourDashMode} from "enums";
import {ContourWebGLService} from "services";
import {AppStore} from "stores";

import {ContourViewComponent, getContourDashLength, getContourZoomParameters} from "./ContourViewComponent";

describe("contour zoom parameters", () => {
    test("preserves screen-space thickness for independent axis zoom", () => {
        expect(getContourZoomParameters({x: 2, y: 4}, 1.5)).toEqual({pixelAspectRatio: 0.75, zoomY: 4});
    });

    test("includes the spatial transform scale in the screen-space zoom", () => {
        expect(getContourZoomParameters({x: 2, y: 4}, 1.5, 0.5)).toEqual({pixelAspectRatio: 0.75, zoomY: 2});
    });
});

test("a contour view stops listening to the contour stream when it unmounts", () => {
    const contourStream = new Subject();
    const frameStream = new Subject();
    rs.spyOn(AppStore, "Instance", "get").mockReturnValue({backendService: {contourStream}, tileService: {frameStream}, contourFrames: new Map()} as unknown as AppStore);
    rs.spyOn(ContourWebGLService, "Instance", "get").mockReturnValue({gl: {}} as ContourWebGLService);
    const view = new ContourViewComponent({docked: true, frame: {}, row: 0, column: 0} as any);
    Object.assign(view, {canvas: {}, triggerUpdate: rs.fn()});

    view.componentDidMount();
    // In an animation, the contours change with the frame.
    expect([contourStream.observed, frameStream.observed]).toEqual([true, true]);
    view.componentWillUnmount?.();
    expect([contourStream.observed, frameStream.observed]).toEqual([false, false]);
    rs.restoreAllMocks();
});

// The shader draws 75% of each period of two dash lengths, so a dash is 1.5 dash lengths long
function dashOnScreen(dashLength: number, zoomLevel: number, imageRatio: number) {
    return (1.5 * dashLength * zoomLevel) / imageRatio;
}

describe("getContourDashLength", () => {
    test.each([
        [2, 24],
        [4, 16],
        [6, 24]
    ])("draws dashes of the same length on the screen at zoom %d", (zoomLevel, screenDash) => {
        expect(dashOnScreen(getContourDashLength(zoomLevel, 1), zoomLevel, 1)).toBeCloseTo(screenDash);
    });

    test.each([
        [2, 2],
        [2, 4],
        [4, 2],
        [4, 4],
        [6, 2],
        [6, 4]
    ])("keeps the dashes of the screen at zoom %d in an export at %d00%%", (zoomLevel, imageRatio) => {
        const screen = getContourDashLength(zoomLevel, 2);
        const exported = getContourDashLength(zoomLevel * imageRatio, 2, imageRatio);
        expect(exported).toBeCloseTo(screen);
        expect(dashOnScreen(exported, zoomLevel * imageRatio, imageRatio)).toBeCloseTo(dashOnScreen(screen, zoomLevel, 1));
    });
});

describe("contour dash length uniform", () => {
    const view = {xMin: 0, xMax: 100, yMin: 0, yMax: 100};

    const mockFrame = (zoomLevel: number) => ({
        spatialReference: null,
        requiredFrameView: view,
        zoomLevel,
        effectiveZoomLevel: {x: zoomLevel, y: zoomLevel},
        aspectRatio: 1,
        contourConfig: {thickness: 1, isColormapEnabled: false, color: {r: 255, g: 255, b: 255, a: 1}, dashMode: ContourDashMode.Dashed},
        contourStores: new Map([[1, {chunkCount: 0, numGeneratedVertices: []}]])
    });

    const mockMatchedFrame = (referenceZoomLevel: number) => {
        const reference = mockFrame(referenceZoomLevel);
        return {
            ...mockFrame(1),
            spatialReference: reference,
            spatialTransform: {origin: {x: 0, y: 0}, rotation: 0, scale: 1, translation: {x: 0, y: 0}}
        };
    };

    const renderDashLengths = (frame: object, devicePixelRatio: number, imageRatio: number) => {
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({devicePixelRatio, imageRatio, pixelRatio: devicePixelRatio * imageRatio} as any);
        const uniform1f = rs.fn();
        const gl = new Proxy({uniform1f}, {get: (target, key) => target[key] ?? (() => {})});
        const shaderUniforms = new Proxy({}, {get: (_target, key) => key});
        const component = new ContourViewComponent({docked: false, frame: frame as any, row: 0, column: 0});
        Object.assign(component, {gl, contourWebGLService: {shaderUniforms}});
        (component as any).renderFrameContours(frame, frame, (frame as any).contourStores);
        return uniform1f.mock.calls.filter(([location]) => location === "DashLength").map(([, value]) => value);
    };

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test.each([
        [ContourDashMode.None, [0, 0, 0]],
        [ContourDashMode.NegativeOnly, [8, 0, 0]],
        [ContourDashMode.Dashed, [8, 8, 8]]
    ] as const)("sets the dash length for negative, zero and positive levels in mode %s", (mode, expected) => {
        const frame = mockFrame(1);
        frame.contourConfig.dashMode = mode;
        frame.contourStores = new Map([-1, 0, 1].map(level => [level, {chunkCount: 0, numGeneratedVertices: []}]));
        expect(renderDashLengths(frame, 1, 1)).toEqual(expected);
    });

    test.each([1, 2, 4])("uses the screen zoom and device pixel ratio at %d00%% resolution", imageRatio => {
        // Zoom 4 selects a factor of 1/3. The matched frame's own zoom of 1 would select 1.
        const expected = [expect.closeTo(16 / 3)];
        expect(renderDashLengths(mockFrame(4 * imageRatio), 2, imageRatio)).toEqual(expected);
        expect(renderDashLengths(mockMatchedFrame(4 * imageRatio), 2, imageRatio)).toEqual(expected);
    });
});
