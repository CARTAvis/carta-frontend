precision highp float;
precision highp int;

in vec2 vUV;
out vec4 outColor;
// Textures
// Preserve FP32 raster values, including the -FLT_MAX placeholder for NaNs.
uniform highp sampler2D uDataTexture;
uniform sampler2D uCmapTexture;
// Render parameters
uniform int uNumCmaps;
uniform int uCmapIndex;
uniform vec3 uCmapCustomGradientEnd;
uniform vec3 uCmapCustomGradientStart;
uniform vec3 uCmapCustomGradientMiddle;
uniform int uCmapCustomHasMiddle;
uniform float uCmapCustomGamma;
uniform int uScaleType;
uniform int uInverted;
uniform int uNumColors;
uniform int uUseSmoothedBiasContrast;
uniform float uMinVal;
uniform float uMaxVal;
uniform float uPixelHighlightVal;
uniform float uBias;
uniform float uContrast;
uniform float uGamma;
uniform float uAlpha;
uniform vec4 uNaNColor;
// See PixelSelection in RasterViewComponent.
uniform int uPixelSelection;

// Tile texture parameters in pixels
uniform float uTileBorder;
uniform vec2 uTileTextureOffset;
uniform vec2 uTileSize;
uniform vec2 uTileTextureSize;

// Pixel grid
uniform float uPixelGridCutoff;
uniform vec4 uPixelGridColor;
uniform float uPixelGridOpacity;
uniform float uPixelAspectRatio;

// Some shader compilers have trouble with NaN checks, so we instead use a dummy value of -FLT_MAX
bool isNaN(float val) {
    return val <= -FLT_MAX;
}

float errorFunction(float x, float c, float x0) {
    float y = exp(c * (x - x0));
    return y / (y + 1.0);
}

float asinhScale(float x) {
    return log(x + sqrt(x * x + 1.0));
}

float sinhScale(float x) {
    return (exp(x) - exp(-x)) / 2.0;
}

float normalizedSinhScale(float x, float alpha) {
    float invAlpha = 1.0 / alpha;
    if (invAlpha > 20.0) {
        return exp((x - 1.0) * invAlpha) * (1.0 - exp(-2.0 * x * invAlpha)) / (1.0 - exp(-2.0 * invAlpha));
    }
    return sinhScale(x * invAlpha) / sinhScale(invAlpha);
}

// See getCustomColor in colormapStyle.ts.
vec3 customColor(float x) {
    vec3 start = uCmapCustomGradientStart;
    vec3 end = uCmapCustomGradientEnd;
    if (uCmapCustomHasMiddle > 0) {
        if (x < 0.5) {
            end = uCmapCustomGradientMiddle;
            x = 2.0 * x;
        } else {
            start = uCmapCustomGradientMiddle;
            x = 2.0 * x - 1.0;
        }
    }
    if (uCmapCustomGamma == 1.0) {
        return mix(start, end, x);
    }
    vec3 gamma = vec3(uCmapCustomGamma);
    return pow(mix(pow(start, gamma), pow(end, gamma), x), 1.0 / gamma);
}

void main(void) {
    // Tile border
    if (uTileBorder > 0.0 && (vUV.x < uTileBorder || vUV.y < uTileBorder)) {
        outColor = vec4(1.0, 1.0, 1.0, 1.0);
        return;
    }
    vec2 tileCoordsPixel = vUV * uTileTextureSize;
    vec2 f = fract(tileCoordsPixel);

    // Pixel grid: 1.1px feather on line width. 1.1 instead of 1.0 to reduce Moire effects
    float edgeX = min(f.x, 1.0 - f.x);
    float edgeY = min(f.y, 1.0 - f.y);
    float featherWidth = 1.1;
    float opA = smoothstep(uPixelGridCutoff * (1.0 + featherWidth / 2.0), uPixelGridCutoff * (1.0 - featherWidth / 2.0), edgeX * uPixelAspectRatio);
    float opB = smoothstep(uPixelGridCutoff * (1.0 + featherWidth / 2.0), uPixelGridCutoff * (1.0 - featherWidth / 2.0), edgeY);
    float gridOpacity = max(opA, opB) * uPixelGridOpacity;

    // Clamp to valid tile bounds before adding atlas offset to prevent edge bleed and preserve precision at high zoom
    ivec2 maxTilePixel = max(min(ivec2(uTileSize), ivec2(uTileTextureSize)) - 1, ivec2(0));
    ivec2 texCoordsPixel = clamp(ivec2(floor(tileCoordsPixel)), ivec2(0), maxTilePixel) + ivec2(uTileTextureOffset);

    float range = uMaxVal - uMinVal;
    float rawVal = texelFetch(uDataTexture, texCoordsPixel, 0).r;
    if (uPixelSelection == 1 || uPixelSelection == 4) {
        outColor = vec4(0.0, 0.0, 0.0, isNaN(rawVal) == (uPixelSelection == 4) ? 1.0 : 0.0);
        return;
    }
    if (uPixelSelection == 2 && !isNaN(rawVal)) {
        outColor = vec4(0.0);
        return;
    }

    // Scaling types
    // LINEAR (Default: uScaleType == LINEAR)
    float x = clamp((rawVal - uMinVal) / range, 0.0, 1.0);
    // Other scaling types
    // normalized to [0, 1] for LOG and POWER, different from the scaling in ds9
    if (uScaleType == SQUARE) {
        x = x * x;
    }
    else if (uScaleType == SQRT) {
        x = sqrt(x);
    }
    else if (uScaleType == LOG) {
        x = log(uAlpha * x + 1.0) / log(uAlpha + 1.0);
    }
    else if (uScaleType == POWER) {
        if (abs(uAlpha - 1.0) >= 1.0e-6) {
            x = (pow(uAlpha, x) - 1.0) / (uAlpha - 1.0);
        }
    }
    else if (uScaleType == GAMMA) {
        x = pow(x, uGamma);
    }
    else if (uScaleType == SINH) {
        x = normalizedSinhScale(x, uAlpha);
    }
    else if (uScaleType == ASINH) {
        x = asinhScale(x / uAlpha) / asinhScale(1.0 / uAlpha);
    }

    if (uUseSmoothedBiasContrast > 0) {
        if (uContrast <= 1.0) {
            float smoothedBias = 0.5 - uBias / 2.0; // [-1, 1] map to [1, 0]
            x = clamp((x - smoothedBias) * uContrast + smoothedBias, 0.0, 1.0);
        } else {
            float smoothedBias = uBias / 2.0 + 0.5; // [-1, 1] map to [0, 1]
            float smoothedContrast = uContrast < 1.0 ? 0.0 : uContrast - 1.0; // [1, 2] map to [0, 1]
            smoothedContrast = (smoothedContrast == 0.0) ? 0.001 : smoothedContrast * 12.0;
            float offset = errorFunction(0.0, smoothedContrast, smoothedBias);
            float denominator = errorFunction(1.0, smoothedContrast, smoothedBias) - offset;
            if (denominator <= 0.0) {
                denominator = 0.1;
            }
            x = (errorFunction(x, smoothedContrast, smoothedBias) - offset) / denominator;
        }
    } else {
        // bias mod
        x = clamp(x - uBias, 0.0, 1.0);
        // contrast mod
        x = clamp((x - 0.5) * uContrast + 0.5, 0.0, 1.0);
    }
    
    // invert mod
    if (uInverted > 0) {
        x = 1.0 - x;
    }

    // A colormap with steps
    if (uNumColors > 1) {
        x = min(floor(x * float(uNumColors)), float(uNumColors - 1)) / float(uNumColors - 1);
    }

    // Apply pixel highlight
    if (isNaN(rawVal)) {
        outColor = uPixelSelection == 3 ? vec4(0.0, 0.0, 0.0, 1.0) : uNaNColor * uNaNColor.a;
    } else if (rawVal < uPixelHighlightVal) {
        outColor = vec4(x, x, x, 1);
    } else if (uCmapIndex == -1 || uCmapIndex >= uNumCmaps) {
        outColor = vec4(customColor(x), 1);
    } else {
        float cmapYVal = (float(uCmapIndex) + 0.5) / float(uNumCmaps);
        vec2 cmapCoords = vec2(x, cmapYVal);
        outColor = texture(uCmapTexture, cmapCoords);
    }

    // Apply pixel grid
    outColor = mix(outColor, uPixelGridColor, gridOpacity);
}
