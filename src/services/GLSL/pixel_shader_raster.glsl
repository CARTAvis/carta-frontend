precision highp float;

in vec2 vUV;
out vec4 outColor;
// Textures
uniform sampler2D uDataTexture;
uniform sampler2D uCmapTexture;
// Render parameters
uniform int uNumCmaps;
uniform int uCmapIndex;
uniform vec3 uCmapCustomGradientEnd;
uniform vec3 uCmapCustomGradientStart;
uniform int uScaleType;
uniform int uInverted;
uniform int uUseSmoothedBiasContrast;
uniform float uMinVal;
uniform float uMaxVal;
uniform float uPixelHighlightVal;
uniform float uBias;
uniform float uContrast;
uniform float uGamma;
uniform float uAlpha;
// The background and the width of the noise reduction, as fractions of the range. A width of zero is off.
uniform float uNoiseCenter;
uniform float uNoiseWidth;
uniform vec4 uNaNColor;

// Tile texture parameters in pixels
uniform float uTileBorder;
uniform vec2 uTileTextureOffset;
uniform vec2 uTextureSize;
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

void main(void) {
    // Tile border
    if (uTileBorder > 0.0 && (vUV.x < uTileBorder || vUV.y < uTileBorder)) {
        outColor = vec4(1.0, 1.0, 1.0, 1.0);
        return;
    }
    vec2 texCoords;

    // Mimics texel fetch in WebGL1
    vec2 tileCoordsPixel = vUV * uTileTextureSize;
    // Prevent edge artefacts
    vec2 texCoordsPixel = clamp(floor(tileCoordsPixel), 0.5, max(uTileTextureSize.x, uTileTextureSize.y) - 0.5) + uTileTextureOffset;
    vec2 f = fract(tileCoordsPixel);

    // Pixel grid: 1.1px feather on line width. 1.1 instead of 1.0 to reduce Moire effects
    float edgeX = min(f.x, 1.0 - f.x);
    float edgeY = min(f.y, 1.0 - f.y);
    float featherWidth = 1.1;
    float opA = smoothstep(uPixelGridCutoff * (1.0 + featherWidth / 2.0), uPixelGridCutoff * (1.0 - featherWidth / 2.0), edgeX * uPixelAspectRatio);
    float opB = smoothstep(uPixelGridCutoff * (1.0 + featherWidth / 2.0), uPixelGridCutoff * (1.0 - featherWidth / 2.0), edgeY);
    float gridOpacity = max(opA, opB) * uPixelGridOpacity;

    texCoords = texCoordsPixel / uTextureSize;

    float range = uMaxVal - uMinVal;
    float rawVal = texture(uDataTexture, texCoords).r;

    // Scaling types
    // LINEAR (Default: uScaleType == LINEAR)
    float x = (rawVal - uMinVal) / range;
    if (uNoiseWidth > 0.0) {
        // The same as reduceNoise() in noiseReduction.ts
        float noiseDistance = x - uNoiseCenter;
        float noiseRatio = noiseDistance / uNoiseWidth;
        x = uNoiseCenter + noiseDistance * noiseRatio * noiseRatio / (noiseRatio * noiseRatio + 1.0);
    }
    x = clamp(x, 0.0, 1.0);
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

        // Apply pixel highlight
    if (isNaN(rawVal)) {
        outColor = uNaNColor * uNaNColor.a;
    } else if (rawVal < uPixelHighlightVal) {
        outColor = vec4(x, x, x, 1);
    } else if (uCmapIndex == -1 || uCmapIndex >= uNumCmaps) {
        outColor = vec4(uCmapCustomGradientStart + (uCmapCustomGradientEnd - uCmapCustomGradientStart) * x, 1);
    } else {
        float cmapYVal = (float(uCmapIndex) + 0.5) / float(uNumCmaps);
        vec2 cmapCoords = vec2(x, cmapYVal);
        outColor = texture(uCmapTexture, cmapCoords);
    }

    // Apply pixel grid
    outColor = mix(outColor, uPixelGridColor, gridOpacity);
}
