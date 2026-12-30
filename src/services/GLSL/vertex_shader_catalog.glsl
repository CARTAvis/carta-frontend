precision highp float;
precision highp int;

uniform sampler2D uCmapTexture;
uniform highp sampler2D uControlMapTexture;
uniform sampler2D uPositionTexture;
uniform sampler2D uSizeTexture;
uniform sampler2D uColorTexture;
uniform sampler2D uOrientationTexture;
uniform usampler2D uSelectedSourceTexture;
uniform sampler2D uSizeMinorTexture;

uniform vec2 uFrameViewMin;
uniform vec2 uFrameViewMax;
uniform vec3 uPointColor;
uniform int uShapeType;
uniform int uNumCmaps;
uniform int uCmapIndex;
uniform float uFeatherWidth;
uniform float uPointSize;
uniform bool uSizeMajorMapEnabled;
uniform bool uAreaMode;
uniform bool uShowSelectedSource;
uniform bool uSizeMinorMapEnabled;
uniform bool uIsImagePixelSize;
uniform bool uIsAngularSizeMode;
uniform bool uAreaModeMinor;
uniform bool uCmapEnabled;
uniform bool uOmapEnabled;

uniform float uRotationAngle;
uniform vec2 uRangeOffset;
uniform vec2 uRangeScale;
uniform float uScaleAdjustment;
uniform vec2 uZoomLevel;
uniform float uPixelRatio;

// Control-map based transformation
uniform int uControlMapEnabled;
uniform vec2 uControlMapMin;
uniform vec2 uControlMapMax;
uniform vec2 uControlMapSize;
uniform float uLineThickness;

out vec2 v_pointCoord;
out vec3 v_colour;
out float v_pointSize;
out float v_orientation;
out float v_selected;
out float v_minorSize;
out float v_featherWidth;


float getSquareSideByArea(float area, float minorSize) {
    if (uShapeType == BOX_FILLED || uShapeType == BOX_LINED || uShapeType == RHOMB_FILLED || uShapeType == RHOMB_LINED || uShapeType == CROSS_FILLED || uShapeType == CROSS_LINED || uShapeType == X_FILLED || uShapeType == X_LINED || uShapeType == LineSegment_FILLED) {
        return sqrt(area);
    } else if (uShapeType == CIRCLE_FILLED || uShapeType == CIRCLE_LINED) {
        return sqrt(area / PI) * 2.0;
    } else if (uShapeType == HEXAGON_FILLED || uShapeType == HEXAGON_LINED || uShapeType == HEXAGON_FILLED_2 || uShapeType == HEXAGON_LINED_2) {
        return sqrt((2.0 * area) / (3.0 * SQRT3)) * SIN_60 * 2.0;
    } else if (uShapeType == TRIANGLE_FILLED_UP || uShapeType == TRIANGLE_LINED_UP || uShapeType == TRIANGLE_FILLED_DOWN || uShapeType == TRIANGLE_LINED_DOWN) {
        return sqrt(area * 4.0 / SQRT3);
    } else if (uShapeType == ELLIPSE_FILLED || uShapeType == ELLIPSE_LINED) {
        float side = sqrt(area / PI) * 2.0;
        if (minorSize >= 0.0 && area < minorSize) {
            side = sqrt(minorSize / PI) * 2.0;
        }   
        return side;
    } else {
        return 0.0;
    }
}

float tuneSize(float pointSize) {
    if (uShapeType == BOX_FILLED || uShapeType == BOX_LINED || uShapeType == X_FILLED || uShapeType == X_LINED) {
        return pointSize / COS_45;
    } else if (uShapeType == TRIANGLE_FILLED_UP || uShapeType == TRIANGLE_LINED_UP || uShapeType == TRIANGLE_FILLED_DOWN || uShapeType == TRIANGLE_LINED_DOWN) {
        return pointSize / SIN_60;
    } else if (uShapeType == ELLIPSE_FILLED || uShapeType == ELLIPSE_LINED) {
        return pointSize * 2.0;
    } else {
        return pointSize;
    }
}

// NaN or infinite: all bits of the exponent are set. Some shader compilers, such as Direct3D on Windows, take isnan() as always false.
bool isNaN(float val) {
    return (floatBitsToUint(val) & 0x7f800000u) == 0x7f800000u;
}

void main() {
    int dataPointIndex = gl_VertexID / 6;  
    uvec4 selectedSource = getValueByIndexFromTextureU(uSelectedSourceTexture, dataPointIndex);
    vec4 position = getValueByIndexFromTexture(uPositionTexture, dataPointIndex);
    vec2 posImageSpace = position.xy;

    if (uControlMapEnabled > 0) {
        posImageSpace = controlMapLookup(uControlMapTexture, posImageSpace, uControlMapSize, uControlMapMin, uControlMapMax);
    }

    float point_size = 0.0;
    bool hideSource = false;

    v_colour = uPointColor;
    v_orientation = 0.0;
    v_minorSize = -1.0;
    v_selected = float(selectedSource.x);
    v_pointSize = uPointSize;
    if (uIsImagePixelSize) {
        v_pointSize = tuneSize(uPointSize) * uZoomLevel.y;
    }    
    v_featherWidth = uFeatherWidth;

    if (uCmapEnabled) {
        vec4 color = getValueByIndexFromTexture(uColorTexture, dataPointIndex);
        float x = clamp(color.x, 0.0, 1.0);
        float cmapYVal = (float(uCmapIndex) + 0.5) / float(uNumCmaps);
        vec2 cmapCoords = vec2(x, cmapYVal);
        v_colour = texture(uCmapTexture, cmapCoords).xyz;
    }

    if (uOmapEnabled) {
        vec4 orientation = getValueByIndexFromTexture(uOrientationTexture, dataPointIndex);
        if (!isNaN(orientation.x)) {
            v_orientation = orientation.x;
        }
    }

    if (uSizeMajorMapEnabled) {
        vec4 sizeMajor = getValueByIndexFromTexture(uSizeTexture, dataPointIndex);
        // Check the value of the texture, and not what is calculated from it.
        if (!isNaN(sizeMajor.x)) {
            v_pointSize = uIsImagePixelSize ? tuneSize(sizeMajor.x) * uZoomLevel.y : sizeMajor.x;
        } else if (uIsAngularSizeMode) {
            hideSource = true;
        }
    }

    if (uAreaMode) {
        v_pointSize = getSquareSideByArea(v_pointSize, v_minorSize);
    }

    if (uShowSelectedSource) {
        if (v_selected == 1.0) {
            point_size = v_pointSize + v_featherWidth;
        } else {
            point_size = 0.0;
        }
    } else {
        point_size = v_pointSize + v_featherWidth;
    }

    if (uSizeMinorMapEnabled) {
        vec4 sizeMinor = getValueByIndexFromTexture(uSizeMinorTexture, dataPointIndex);
        float minorSize = sizeMinor.x;
        if (uIsImagePixelSize) {
            minorSize = tuneSize(minorSize) * uZoomLevel.y;
        }

        if (uIsAngularSizeMode && isNaN(sizeMinor.x)) {
            hideSource = true;
        } else {
            // The fragment shader compares it, and browsers do not agree on comparisons with NaN.
            v_minorSize = isNaN(sizeMinor.x) ? -1.0 : minorSize;
            if (uAreaModeMinor) {
                v_minorSize = getSquareSideByArea(v_pointSize, v_minorSize);
            }
            if (v_pointSize < v_minorSize) {
                point_size = v_minorSize + v_featherWidth;
            }
        }
    }

    if (hideSource) {
        v_pointSize = 0.0;
        v_minorSize = -1.0;
        v_pointCoord = vec2(0.5);
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        return;
    }

    if (uShapeType == ELLIPSE_LINED) {
        if (uIsImagePixelSize) {
            v_featherWidth = v_pointSize;
        } else {
            v_featherWidth = v_pointSize / 50.0 * 15.0 + 0.7;
        }
    }

    vec2 offset = getOffsetFromId(gl_VertexID);
    v_pointCoord = vec2(offset.x, -offset.y) + 0.5;
    vec2 positionOffset = offset * point_size / (uZoomLevel.y * uScaleAdjustment);
    positionOffset = rotate2D(positionOffset, uRotationAngle);
    positionOffset.x /= uPixelRatio * (uZoomLevel.x / uZoomLevel.y);

    // Scale and rotate
    vec2 posRefSpace = scaleAndRotate2D(posImageSpace, uRotationAngle, uScaleAdjustment) + positionOffset * uScaleAdjustment;
    vec2 pos = posRefSpace * uRangeScale + uRangeOffset;

    gl_Position = vec4(imageToGL(pos), 0.5, 1.0);
}
