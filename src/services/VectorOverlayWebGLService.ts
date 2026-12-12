import {getShaderProgram, GL2, initWebGL2, loadImageTexture} from "utilities";

import allMaps from "../static/allmaps.png";

import {VECTOR_OVERLAY_SHADERS} from "./GLSL";

interface ShaderUniforms {
    DataTexture: WebGLUniformLocation | null;
    RangeScale: WebGLUniformLocation | null;
    RangeOffset: WebGLUniformLocation | null;
    RotationOffset: WebGLUniformLocation | null;
    RotationAngle: WebGLUniformLocation | null;
    ScaleAdjustment: WebGLUniformLocation | null;
    ZoomLevel: WebGLUniformLocation | null;
    PixelRatio: WebGLUniformLocation | null;
    CanvasSpaceLineWidth: WebGLUniformLocation | null;
    FeatherWidth: WebGLUniformLocation | null;
    LengthMin: WebGLUniformLocation | null;
    LengthMax: WebGLUniformLocation | null;
    IntensityMin: WebGLUniformLocation | null;
    IntensityMax: WebGLUniformLocation | null;
    IntensityPlot: WebGLUniformLocation | null;
    CmapEnabled: WebGLUniformLocation | null;
    CmapTexture: WebGLUniformLocation | null;
    NumCmaps: WebGLUniformLocation | null;
    CmapIndex: WebGLUniformLocation | null;
    CmapInverted: WebGLUniformLocation | null;
    Bias: WebGLUniformLocation | null;
    Contrast: WebGLUniformLocation | null;
    LineColor: WebGLUniformLocation | null;
    ControlMapEnabled: WebGLUniformLocation | null;
    ControlMapSize: WebGLUniformLocation | null;
    ControlMapTexture: WebGLUniformLocation | null;
    ControlMapMin: WebGLUniformLocation | null;
    ControlMapMax: WebGLUniformLocation | null;
}

export class VectorOverlayWebGLService {
    private static staticInstance: VectorOverlayWebGLService;

    readonly gl: WebGL2RenderingContext | null;
    private cmapTexture: WebGLTexture;
    shaderUniforms: ShaderUniforms;

    public static get Instance() {
        if (!VectorOverlayWebGLService.staticInstance) {
            VectorOverlayWebGLService.staticInstance = new VectorOverlayWebGLService();
        }
        return VectorOverlayWebGLService.staticInstance;
    }

    public setCanvasSize = (width: number, height: number) => {
        // Skip if no update needed
        if (!this.gl || (this.gl.canvas.width === width && this.gl.canvas.height === height)) {
            return;
        }
        this.gl.canvas.width = width;
        this.gl.canvas.height = height;
    };

    private initShaders() {
        if (!this.gl) {
            return;
        }
        const shaderProgram = getShaderProgram(this.gl, VECTOR_OVERLAY_SHADERS.vertexShader, VECTOR_OVERLAY_SHADERS.fragmentShader);

        if (shaderProgram) {
            this.gl.useProgram(shaderProgram);

            this.shaderUniforms = {
                DataTexture: this.gl.getUniformLocation(shaderProgram, "uDataTexture"),
                RangeScale: this.gl.getUniformLocation(shaderProgram, "uRangeScale"),
                RangeOffset: this.gl.getUniformLocation(shaderProgram, "uRangeOffset"),
                RotationOffset: this.gl.getUniformLocation(shaderProgram, "uRotationOffset"),
                ScaleAdjustment: this.gl.getUniformLocation(shaderProgram, "uScaleAdjustment"),
                RotationAngle: this.gl.getUniformLocation(shaderProgram, "uRotationAngle"),
                ZoomLevel: this.gl.getUniformLocation(shaderProgram, "uZoomLevel"),
                PixelRatio: this.gl.getUniformLocation(shaderProgram, "uPixelRatio"),
                CanvasSpaceLineWidth: this.gl.getUniformLocation(shaderProgram, "uCanvasSpaceLineWidth"),
                FeatherWidth: this.gl.getUniformLocation(shaderProgram, "uFeatherWidth"),
                LengthMin: this.gl.getUniformLocation(shaderProgram, "uLengthMin"),
                LengthMax: this.gl.getUniformLocation(shaderProgram, "uLengthMax"),
                IntensityMin: this.gl.getUniformLocation(shaderProgram, "uIntensityMin"),
                IntensityMax: this.gl.getUniformLocation(shaderProgram, "uIntensityMax"),
                IntensityPlot: this.gl.getUniformLocation(shaderProgram, "uIntensityPlot"),
                CmapEnabled: this.gl.getUniformLocation(shaderProgram, "uCmapEnabled"),
                CmapTexture: this.gl.getUniformLocation(shaderProgram, "uCmapTexture"),
                NumCmaps: this.gl.getUniformLocation(shaderProgram, "uNumCmaps"),
                CmapIndex: this.gl.getUniformLocation(shaderProgram, "uCmapIndex"),
                CmapInverted: this.gl.getUniformLocation(shaderProgram, "uCmapInverted"),
                Contrast: this.gl.getUniformLocation(shaderProgram, "uContrast"),
                Bias: this.gl.getUniformLocation(shaderProgram, "uBias"),
                LineColor: this.gl.getUniformLocation(shaderProgram, "uLineColor"),
                ControlMapEnabled: this.gl.getUniformLocation(shaderProgram, "uControlMapEnabled"),
                ControlMapSize: this.gl.getUniformLocation(shaderProgram, "uControlMapSize"),
                ControlMapMin: this.gl.getUniformLocation(shaderProgram, "uControlMapMin"),
                ControlMapMax: this.gl.getUniformLocation(shaderProgram, "uControlMapMax"),
                ControlMapTexture: this.gl.getUniformLocation(shaderProgram, "uControlMapTexture")
            };
        }

        this.gl.uniform1i(this.shaderUniforms.DataTexture, 0);
        this.gl.uniform1i(this.shaderUniforms.NumCmaps, 79);
        this.gl.uniform1i(this.shaderUniforms.CmapTexture, 2);
    }

    private constructor() {
        // The fragment shader computes coverage. Multisampling the enclosing quad would attenuate its edge pixels twice.
        this.gl = initWebGL2({antialias: false});
        if (!this.gl) {
            return;
        }

        this.initShaders();
        // The fragment shader writes premultiplied colour. Blend it over what is already drawn, so that the faded
        // edge of a vector does not erase a vector below it.
        this.gl.enable(GL2.BLEND);
        this.gl.blendFunc(GL2.ONE, GL2.ONE_MINUS_SRC_ALPHA);
        loadImageTexture(this.gl, allMaps, GL2.TEXTURE2).then(texture => {
            this.cmapTexture = texture;
        });
    }
}
