import {rs} from "@rstest/core";

rs.hoisted(() => {
    if (!globalThis.WebGL2RenderingContext) {
        (globalThis as any).WebGL2RenderingContext = {
            VERTEX_SHADER: 0x8b31,
            FRAGMENT_SHADER: 0x8b30,
            COMPILE_STATUS: 0x8b81,
            LINK_STATUS: 0x8b82,
            BLEND: 0x0be2,
            ONE: 1,
            ONE_MINUS_SRC_ALPHA: 0x0303,
            TEXTURE_2D: 0x0de1,
            TEXTURE0: 0x84c0,
            TEXTURE1: 0x84c1,
            TEXTURE2: 0x84c2,
            TRIANGLES: 0x0004,
            SCISSOR_TEST: 0x0c11,
            COLOR_BUFFER_BIT: 0x4000,
            DEPTH_BUFFER_BIT: 0x0100,
            STENCIL_BUFFER_BIT: 0x0400
        };
    }
});

import {VectorOverlaySource} from "enums";
import {VectorOverlayWebGLService} from "services";
import {AppStore} from "stores";
import {type FrameStore} from "stores/Frame";

import {VectorOverlayViewComponent} from "./VectorOverlayView";

function createMockGL() {
    return {
        createShader: rs.fn(() => ({}) as WebGLShader),
        shaderSource: rs.fn(),
        compileShader: rs.fn(),
        getShaderParameter: rs.fn(() => true),
        getShaderInfoLog: rs.fn(() => ""),
        deleteShader: rs.fn(),
        createProgram: rs.fn(() => ({}) as WebGLProgram),
        attachShader: rs.fn(),
        linkProgram: rs.fn(),
        getProgramParameter: rs.fn(() => true),
        deleteProgram: rs.fn(),
        useProgram: rs.fn(),
        getUniformLocation: rs.fn((_program: WebGLProgram, name: string) => ({name}) as unknown as WebGLUniformLocation),
        enable: rs.fn(),
        blendFunc: rs.fn(),
        uniform1i: rs.fn(),
        uniform1f: rs.fn(),
        uniform2f: rs.fn(),
        uniform4f: rs.fn(),
        activeTexture: rs.fn(),
        bindTexture: rs.fn(),
        drawArrays: rs.fn()
    } as unknown as WebGL2RenderingContext;
}

function createMockFrame(color: {r: number; g: number; b: number; a?: number}, spatialScale?: number): FrameStore {
    const view = {xMin: 0, xMax: 100, yMin: 0, yMax: 100};
    return {
        aspectRatio: 1,
        requiredFrameView: view,
        effectiveZoomLevel: {x: 1, y: 1},
        spatialReference: spatialScale !== undefined ? {requiredFrameView: view, effectiveZoomLevel: {x: 1, y: 1}} : null,
        spatialTransform: spatialScale !== undefined ? {origin: {x: 0, y: 0}, rotation: 0, scale: spatialScale, translation: {x: 0, y: 0}} : null,
        vectorOverlayConfig: {
            thickness: 2,
            rotationOffset: 0,
            intensityMin: 0,
            intensityMax: 1,
            angularSource: VectorOverlaySource.Computed,
            intensitySource: VectorOverlaySource.Computed,
            lengthMin: 0,
            lengthMax: 20,
            isColormapEnabled: false,
            isColormapInverted: false,
            colormap: "viridis",
            colormapBias: 0,
            colormapContrast: 1,
            color
        },
        vectorOverlayStore: {
            intensityMin: 0,
            intensityMax: 1,
            intensityRange: {min: 0, max: 1},
            tiles: []
        }
    } as unknown as FrameStore;
}

describe("vector overlay rendering", () => {
    let gl: WebGL2RenderingContext;
    let previousInstance: VectorOverlayWebGLService;

    beforeEach(() => {
        gl = createMockGL();
        previousInstance = VectorOverlayWebGLService["staticInstance"];
        Reflect.deleteProperty(VectorOverlayWebGLService, "staticInstance");
        rs.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(type => (type === "webgl2" ? gl : null));
    });

    afterEach(() => {
        VectorOverlayWebGLService["staticInstance"] = previousInstance;
        rs.restoreAllMocks();
    });

    function renderOverlay(frame: FrameStore, pixelRatio = 1) {
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({pixelRatio} as AppStore);
        const component = new VectorOverlayViewComponent({docked: false, frame, row: 0, column: 0});
        component.componentDidMount();
        component["renderFrameVectorOverlay"](frame, frame);
    }

    test("uses shader antialiasing and premultiplied alpha blending", () => {
        expect(VectorOverlayWebGLService.Instance.gl).toBe(gl);
        expect(HTMLCanvasElement.prototype.getContext).toHaveBeenCalledWith("webgl2", {antialias: false});
        expect(gl.enable).toHaveBeenCalledWith(WebGL2RenderingContext.BLEND);
        expect(gl.blendFunc).toHaveBeenCalledWith(WebGL2RenderingContext.ONE, WebGL2RenderingContext.ONE_MINUS_SRC_ALPHA);
    });

    test("preserves zero and fractional color alpha and defaults missing alpha to 1", () => {
        for (const a of [0, 0.5, undefined]) {
            const color = {r: 200, g: 118, b: 25, a};
            renderOverlay(createMockFrame(color));
            expect(gl.uniform4f).toHaveBeenLastCalledWith({name: "uLineColor"}, 200 / 255, 118 / 255, 25 / 255, a ?? 1);
        }
    });

    test.each([
        [0.75, 1],
        [1.5, 2],
        [2, 2]
    ])("samples whole device pixels at ratio %s for spatially matched frames", (pixelRatio, featherWidth) => {
        renderOverlay(createMockFrame({r: 255, g: 255, b: 255, a: 1}, 0.1), pixelRatio);
        expect(gl.uniform1f).toHaveBeenCalledWith({name: "uFeatherWidth"}, featherWidth);
        expect(gl.uniform1f).toHaveBeenCalledWith({name: "uCanvasSpaceLineWidth"}, 2 * pixelRatio);
        expect(gl.uniform1f).toHaveBeenCalledWith({name: "uScaleAdjustment"}, 0.1);
    });
});
