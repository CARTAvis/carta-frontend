import {rs} from "@rstest/core";

import {ContourDashMode} from "enums";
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

// The shader draws 75% of each period of two dash lengths, so a dash is 1.5 dash lengths long
function dashOnScreen(dashLength: number, zoomLevel: number, imageRatio: number) {
    return (1.5 * dashLength * zoomLevel) / imageRatio;
}

describe("getContourDashLength", () => {
    test("returns no dashes for solid contours and positive levels in negative-only mode", () => {
        expect(getContourDashLength(ContourDashMode.None, -1, 4, 1)).toBe(0);
        expect(getContourDashLength(ContourDashMode.NegativeOnly, 1, 4, 1)).toBe(0);
        expect(getContourDashLength(ContourDashMode.NegativeOnly, -1, 4, 1)).toBeGreaterThan(0);
    });

    test.each([
        [2, 24],
        [4, 16],
        [6, 24]
    ])("draws dashes of the same length on the screen at zoom %d", (zoomLevel, screenDash) => {
        expect(dashOnScreen(getContourDashLength(ContourDashMode.Dashed, 1, zoomLevel, 1), zoomLevel, 1)).toBeCloseTo(screenDash);
    });

    test.each([
        [2, 2],
        [2, 4],
        [4, 2],
        [4, 4],
        [6, 2],
        [6, 4]
    ])("keeps the dashes of the screen at zoom %d in an export at %d00%%", (zoomLevel, imageRatio) => {
        const screen = getContourDashLength(ContourDashMode.Dashed, 1, zoomLevel, 2);
        const exported = getContourDashLength(ContourDashMode.Dashed, 1, zoomLevel * imageRatio, 2, imageRatio);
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
            spatialReference: {...reference, requiredFrameView: view},
            spatialTransform: {origin: {x: 0, y: 0}, rotation: 0, scale: 1, translation: {x: 0, y: 0}}
        };
    };

    const renderDashLength = (frame: object, devicePixelRatio: number, imageRatio: number) => {
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({devicePixelRatio, imageRatio, pixelRatio: devicePixelRatio * imageRatio} as any);
        const uniform1f = rs.fn();
        const gl = new Proxy({uniform1f}, {get: (target, key) => target[key] ?? (() => {})});
        const shaderUniforms = new Proxy({}, {get: (_target, key) => key});
        const component = new ContourViewComponent({docked: false, frame: frame as any, row: 0, column: 0});
        Object.assign(component, {gl, contourWebGLService: {shaderUniforms}});
        (component as any).renderFrameContours(frame, frame);
        return uniform1f.mock.calls.find(([location]) => location === "DashLength")[1];
    };

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test.each([2, 4])("is the same in a %d00% export as on the screen", imageRatio => {
        const screen = renderDashLength(mockFrame(4), 2, 1);
        expect(renderDashLength(mockFrame(4 * imageRatio), 2, imageRatio)).toBeCloseTo(screen);
    });

    test.each([2, 4])("is the same in a %d00% export as on the screen for a matched image", imageRatio => {
        const screen = renderDashLength(mockMatchedFrame(4), 2, 1);
        expect(renderDashLength(mockMatchedFrame(4 * imageRatio), 2, imageRatio)).toBeCloseTo(screen);
    });
});
