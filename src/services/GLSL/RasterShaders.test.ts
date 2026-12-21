import {RASTER_SHADERS} from "./RasterShaders";

describe("RASTER_SHADERS", () => {
    const fragmentShader = RASTER_SHADERS.fragmentShader;

    test("samples uDataTexture with WebGL2 texelFetch instead of normalized texture lookup", () => {
        expect(fragmentShader).toContain("#version 300 es");
        expect(fragmentShader).toContain("texelFetch(uDataTexture, texCoordsPixel, 0).r");
        expect(fragmentShader).not.toContain("texture(uDataTexture,");
    });

    test("does not normalize by uTextureSize or clamp both axes to the max dimension", () => {
        expect(fragmentShader).not.toContain("uTextureSize");
        expect(fragmentShader).not.toContain("max(uTileTextureSize.x, uTileTextureSize.y)");
    });

    test("floors tile coordinates before adding uTileTextureOffset to preserve high-zoom precision", () => {
        expect(fragmentShader).toMatch(/ivec2\s+texCoordsPixel\s*=\s*clamp\(\s*ivec2\(floor\(tileCoordsPixel\)\)\s*,\s*ivec2\(0\)\s*,\s*maxTilePixel\s*\)\s*\+\s*ivec2\(uTileTextureOffset\)/);
    });
});
