import {rs} from "@rstest/core";
import {runInAction} from "mobx";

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

function createUniforms() {
    return {
        DataTexture: {name: "uDataTexture"},
        RangeScale: {name: "uRangeScale"},
        RangeOffset: {name: "uRangeOffset"},
        RotationOffset: {name: "uRotationOffset"},
        RotationAngle: {name: "uRotationAngle"},
        ScaleAdjustment: {name: "uScaleAdjustment"},
        ZoomLevel: {name: "uZoomLevel"},
        PixelRatio: {name: "uPixelRatio"},
        CanvasSpaceLineWidth: {name: "uCanvasSpaceLineWidth"},
        FeatherWidth: {name: "uFeatherWidth"},
        LengthMin: {name: "uLengthMin"},
        LengthMax: {name: "uLengthMax"},
        IntensityMin: {name: "uIntensityMin"},
        IntensityMax: {name: "uIntensityMax"},
        IntensityPlot: {name: "uIntensityPlot"},
        CmapEnabled: {name: "uCmapEnabled"},
        CmapTexture: {name: "uCmapTexture"},
        NumCmaps: {name: "uNumCmaps"},
        CmapIndex: {name: "uCmapIndex"},
        CmapInverted: {name: "uCmapInverted"},
        Bias: {name: "uBias"},
        Contrast: {name: "uContrast"},
        LineColor: {name: "uLineColor"},
        ControlMapEnabled: {name: "uControlMapEnabled"},
        ControlMapSize: {name: "uControlMapSize"},
        ControlMapTexture: {name: "uControlMapTexture"},
        ControlMapMin: {name: "uControlMapMin"},
        ControlMapMax: {name: "uControlMapMax"}
    };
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
            tiles: []
        }
    } as unknown as FrameStore;
}

describe("VectorOverlayWebGLService", () => {
    let previousStaticInstance: unknown;

    beforeEach(() => {
        previousStaticInstance = (VectorOverlayWebGLService as any).staticInstance;
        (VectorOverlayWebGLService as any).staticInstance = undefined;
    });

    afterEach(() => {
        (VectorOverlayWebGLService as any).staticInstance = previousStaticInstance;
        rs.restoreAllMocks();
    });

    test("uses shader antialiasing and premultiplied alpha blending", () => {
        const gl = createMockGL();
        const getContext = rs.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(((type: string) => (type === "webgl2" ? gl : null)) as any);

        const service = VectorOverlayWebGLService.Instance;

        expect(service.gl).toBe(gl);
        expect(getContext).toHaveBeenCalledWith("webgl2", {antialias: false});
        expect(gl.enable).toHaveBeenCalledWith(WebGL2RenderingContext.BLEND);
        expect(gl.blendFunc).toHaveBeenCalledWith(WebGL2RenderingContext.ONE, WebGL2RenderingContext.ONE_MINUS_SRC_ALPHA);
    });
});

describe("VectorOverlayViewComponent uniforms", () => {
    let previousShaderUniforms: unknown;

    beforeEach(() => {
        previousShaderUniforms = (VectorOverlayWebGLService.Instance as any).shaderUniforms;
    });

    afterEach(() => {
        (VectorOverlayWebGLService.Instance as any).shaderUniforms = previousShaderUniforms;
        rs.restoreAllMocks();
    });

    test("preserves zero and fractional color alpha and defaults missing alpha to 1", () => {
        const gl = createMockGL();
        const uniforms = createUniforms();
        (VectorOverlayWebGLService.Instance as any).shaderUniforms = uniforms;
        const frame = createMockFrame({r: 200, g: 118, b: 25, a: 0});
        const component = new VectorOverlayViewComponent({docked: false, frame, row: 0, column: 0});
        (component as any).vectorOverlayWebGLService = VectorOverlayWebGLService.Instance;
        (component as any).gl = gl;

        (component as any).renderFrameVectorOverlay(frame, frame);
        expect(gl.uniform4f).toHaveBeenLastCalledWith(uniforms.LineColor, 200 / 255, 118 / 255, 25 / 255, 0);

        frame.vectorOverlayConfig.color = {r: 200, g: 118, b: 25, a: 0.5};
        (component as any).renderFrameVectorOverlay(frame, frame);
        expect(gl.uniform4f).toHaveBeenLastCalledWith(uniforms.LineColor, 200 / 255, 118 / 255, 25 / 255, 0.5);

        frame.vectorOverlayConfig.color = {r: 200, g: 118, b: 25} as any;
        (component as any).renderFrameVectorOverlay(frame, frame);
        expect(gl.uniform4f).toHaveBeenLastCalledWith(uniforms.LineColor, 200 / 255, 118 / 255, 25 / 255, 1);
    });

    test("passes pixelRatio as FeatherWidth regardless of spatialTransform scale", () => {
        const gl = createMockGL();
        const uniforms = createUniforms();
        (VectorOverlayWebGLService.Instance as any).shaderUniforms = uniforms;
        const previousImageRatio = AppStore.Instance.imageRatio;

        try {
            runInAction(() => {
                AppStore.Instance.imageRatio = 2;
            });
            const frame = createMockFrame({r: 255, g: 255, b: 255, a: 1}, 0.1);
            const component = new VectorOverlayViewComponent({docked: false, frame, row: 0, column: 0});
            (component as any).vectorOverlayWebGLService = VectorOverlayWebGLService.Instance;
            (component as any).gl = gl;

            (component as any).renderFrameVectorOverlay(frame, frame);
            expect(gl.uniform1f).toHaveBeenCalledWith(uniforms.FeatherWidth, AppStore.Instance.pixelRatio);
            expect(gl.uniform1f).toHaveBeenCalledWith(uniforms.ScaleAdjustment, 0.1);
        } finally {
            runInAction(() => {
                AppStore.Instance.imageRatio = previousImageRatio;
            });
        }
    });
});
