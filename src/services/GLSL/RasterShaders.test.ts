import {RASTER_SHADERS} from "./RasterShaders";

describe("RASTER_SHADERS", () => {
    const fragmentShader = RASTER_SHADERS.fragmentShader;

    test("uses high precision for FP32 data and integer texel coordinates", () => {
        expect(fragmentShader).toContain("uniform highp sampler2D uDataTexture;");
        expect(fragmentShader).toContain("precision highp int;");
    });

    test("samples uDataTexture with WebGL2 texelFetch instead of normalized texture lookup", () => {
        expect(fragmentShader).toContain("#version 300 es");
        expect(fragmentShader).toContain("texelFetch(uDataTexture, texCoordsPixel, 0).r");
        expect(fragmentShader).not.toContain("texture(uDataTexture,");
    });

    test("bounds each axis by the actual tile size, including partial atlas tiles", () => {
        expect(fragmentShader).toContain("maxTilePixel = max(min(ivec2(uTileSize), ivec2(uTileTextureSize)) - 1, ivec2(0))");
    });

    test("floors tile coordinates before adding uTileTextureOffset to preserve high-zoom precision", () => {
        expect(fragmentShader).toMatch(/ivec2\s+texCoordsPixel\s*=\s*clamp\(\s*ivec2\(floor\(tileCoordsPixel\)\)\s*,\s*ivec2\(0\)\s*,\s*maxTilePixel\s*\)\s*\+\s*ivec2\(uTileTextureOffset\)/);
    });

    test("takes the steps of a colormap after the inversion, with the colors of both ends", () => {
        expect(fragmentShader).toContain("x = min(floor(x * float(uNumColors)), float(uNumColors - 1)) / float(uNumColors - 1);");
        expect(fragmentShader.indexOf("uNumColors > 1")).toBeGreaterThan(fragmentShader.indexOf("uInverted > 0"));
    });
});
