#include <stddef.h>
#include <math.h>
#include <cstdint>
#include <iostream>
#include <algorithm>
#include <stdlib.h>
#include <string.h>

#include "Point2D.h"

extern size_t ZSTD_decompress(void* dst, size_t dstCapacity, const void* src, size_t srcSize);

typedef enum {
    LINEAR = 0,
    LOG = 1,
    SQRT = 2,
    SQUARE = 3,
    POWER = 4,
    GAMMA = 5,
    EXP = 6,
    CUSTOM = 7,
    SINH = 8,
    ASINH = 9
} FrameScaling;

typedef enum {
    SIZE_DIAMETER = 0,
    SIZE_AREA = 1,
    COLOR = 2,
    ORIENTATION = 3,
    SIZE_DIAMETER_ANGULAR = 4
} CatalogMapType;

const float MiterLimit = 1.5f;
const int VertexDataElements = 8;


extern "C" {

void decodeArray(char* dst, size_t dstCapacity, int decimationFactor) {
    constexpr size_t valuesPerBlock = 4;
    constexpr size_t blockSize = valuesPerBlock * sizeof(int32_t);
    const double scale = 1.0 / decimationFactor;
    int64_t x = 0;
    int64_t y = 0;

    // Accumulate on the integer grid so a loop returns to the exact starting point.
    const auto decodePair = [&](const int32_t* deltas, char* output) {
        x += deltas[0];
        y += deltas[1];
        const float coordinates[] = {static_cast<float>(x * scale), static_cast<float>(y * scale)};
        memcpy(output, coordinates, sizeof(coordinates));
    };

    size_t offset = 0;
    for (; offset + blockSize <= dstCapacity; offset += blockSize) {
        int32_t deltas[valuesPerBlock];
        auto* bytes = reinterpret_cast<char*>(deltas);
        for (size_t byte = 0; byte < sizeof(int32_t); ++byte) {
            for (size_t value = 0; value < valuesPerBlock; ++value) {
                bytes[value * sizeof(int32_t) + byte] = dst[offset + byte * valuesPerBlock + value];
            }
        }
        decodePair(deltas, dst + offset);
        decodePair(deltas + 2, dst + offset + 2 * sizeof(float));
    }

    // An odd vertex count leaves one unshuffled XY pair.
    if (offset + 2 * sizeof(int32_t) <= dstCapacity) {
        int32_t deltas[2];
        memcpy(deltas, dst + offset, sizeof(deltas));
        decodePair(deltas, dst + offset);
    }
}

// Used for connecting the line strip between polylines with degenerate triangles
void fillDegenerateData(float* vertexData, int16_t* vertexDataShort, int offset, const Point2D& vertex, const Point2D& normal, float length) {
    vertexData[offset] = vertex.x;
    vertexData[offset + 1] = vertex.y;
    vertexData[offset + 2] = length;
    vertexDataShort[(offset + 3) * 2] = 16384 * normal.x;
    vertexDataShort[(offset + 3) * 2 + 1] = 16384 * normal.y;
}

void fillVertexData(float* vertexData, int16_t* vertexDataShort, int offset, const Point2D& vertex, const Point2D& normal, float length) {
    vertexData[offset] = vertex.x;
    vertexData[offset + 1] = vertex.y;
    vertexData[offset + 2] = length;
    vertexDataShort[(offset + 3) * 2] = 16384 * normal.x;
    vertexDataShort[(offset + 3) * 2 + 1] = 16384 * normal.y;

    vertexData[offset + 4] = vertex.x;
    vertexData[offset + 5] = vertex.y;
    vertexData[offset + 6] = -length;
    vertexDataShort[(offset + 7) * 2] = -16384 * normal.x;
    vertexDataShort[(offset + 7) * 2 + 1] = -16384 * normal.y;
}

void fillSinglePolyline(float* sourceVertices, int startIndex, int endIndex, int& dstIndex, float* vertexData, int16_t* vertexDataShort, bool duplicateFirst, bool duplicateLast) {
    int numVertices = endIndex - startIndex;
    if (numVertices < 2) {
        return;
    }

    // First vertex
    int vertexOffset = startIndex * 2;
    Point2D currentPoint = {sourceVertices[vertexOffset], sourceVertices[vertexOffset + 1]};
    Point2D nextPoint = {sourceVertices[vertexOffset + 2], sourceVertices[vertexOffset + 3]};

    float segmentLength = length2D(subtract2D(currentPoint, nextPoint));
    float cumulativeLength = segmentLength;

    Point2D firstDir = normalize2D(subtract2D(nextPoint, currentPoint));

    if (!isfinite(firstDir.x) || !isfinite(firstDir.y)) {
        // Find first non-degenerate vertex and use that as the initial direction
        for (int i = 2; i < numVertices - 1; i++) {
            int newOffset = (startIndex + i) * 2;
            nextPoint = {sourceVertices[newOffset], sourceVertices[newOffset + 1]};
            firstDir = normalize2D(subtract2D(nextPoint, currentPoint));
            if (isfinite(firstDir.x) && isfinite(firstDir.y)) {
                break;
            }
        }
    }

    Point2D prevDir = firstDir;
    Point2D prevNormal;

    int initialDstIndex = dstIndex;
    dstIndex += VertexDataElements;

    // Move pointer forward by half the size of a generated vertex. This will be written at the end of the loop
    if (duplicateFirst) {
        dstIndex += VertexDataElements / 2;
    }

    // Inner vertices
    for (int i = 1; i < numVertices - 1; i++) {
        int index = i + startIndex;
        vertexOffset = index * 2;
        int normalOffset = index * VertexDataElements;

        currentPoint = {sourceVertices[vertexOffset], sourceVertices[vertexOffset + 1]};
        nextPoint = {sourceVertices[vertexOffset + 2], sourceVertices[vertexOffset + 3]};

        Point2D currentDir = normalize2D(subtract2D(nextPoint, currentPoint));
        // Handle degenerate vertices
        if (!isfinite(currentDir.x) || !isfinite(currentDir.y)) {
            currentDir = prevDir;
        }

        Point2D currentNormal = perpVector2D(currentDir);
        Point2D tangent = normalize2D(add2D(prevDir, currentDir));
        Point2D tangentNormal = perpVector2D(tangent);
        float miterLength = std::min(1.0f / dot2D(tangent, prevDir), MiterLimit);
        // Prevent mitre issues when going backwards
        if (isnan(miterLength)) {
            miterLength = 1.0;
        }
        Point2D computedNormal = scale2D(tangentNormal, miterLength);

        fillVertexData(vertexData, vertexDataShort, dstIndex, currentPoint, computedNormal, cumulativeLength);

        prevNormal = currentNormal;
        prevDir = currentDir;
        segmentLength = length2D(subtract2D(currentPoint, nextPoint));
        cumulativeLength += segmentLength;
        dstIndex += VertexDataElements;
    }

    Point2D firstNorm, lastNorm;

    // Test if the line is a closed loop
    Point2D firstPoint = {sourceVertices[startIndex * 2], sourceVertices[startIndex * 2 + 1]};
    Point2D lastPoint = {sourceVertices[(endIndex - 1) * 2], sourceVertices[(endIndex - 1) * 2 + 1]};
    float firstLastDist = length2D(subtract2D(firstPoint, lastPoint));
    bool loop = firstLastDist < 1e-6;

    if (loop) {
        // Join first and last lines
        Point2D tangent = normalize2D(add2D(prevDir, firstDir));
        Point2D tangentNormal = perpVector2D(tangent);
        float mitreLength = std::min(1.0f / dot2D(tangent, prevDir), MiterLimit);
        firstNorm = scale2D(tangentNormal, mitreLength);
        lastNorm = firstNorm;
    } else {
        firstNorm = perpVector2D(firstDir);
        lastNorm = prevNormal;
    }

    // Fill in first and last normals
    if (duplicateFirst) {
        // Also write a degenerate vertex to join line strip
        fillDegenerateData(vertexData, vertexDataShort, initialDstIndex, firstPoint, firstNorm, 0);
        fillVertexData(vertexData, vertexDataShort, initialDstIndex + VertexDataElements / 2, firstPoint, firstNorm, 0);
    } else {
        fillVertexData(vertexData, vertexDataShort, initialDstIndex, firstPoint, firstNorm, 0);
    }

    fillVertexData(vertexData, vertexDataShort, dstIndex, lastPoint, lastNorm, cumulativeLength);
    dstIndex += VertexDataElements;

    if (duplicateLast) {
        // Also write a degenerate vertex to join line strip. Reverse the normal,
        // as the vertex needs to be degenerate with the second generated vertex
        fillDegenerateData(vertexData, vertexDataShort, dstIndex, lastPoint, scale2D(lastNorm, -1), cumulativeLength);
        dstIndex += VertexDataElements / 2;
    }
}

void generateVertexData(void* dst, size_t dstCapacity, float* srcVertices, int numVertices, int* indexOffsets, int numPolyLines) {
    int16_t* vertexDataShort = (int16_t*) dst;
    float* vertexData = (float*) dst;

    int dstIndex = 0;
    for (int i = 0; i < numPolyLines; i++) {
        int startIndex = indexOffsets[i] / 2;
        int endIndex = i < numPolyLines - 1 ? indexOffsets[i + 1] / 2 : numVertices;
        fillSinglePolyline(srcVertices, startIndex, endIndex, dstIndex, vertexData, vertexDataShort, i > 0, i < numPolyLines - 1);
    }
}

float clamp(float d, float min, float max) {
    if (d != d) {
        return min;
    }
    const double t = d < min ? min : d;
    return t > max ? max : t;
}

float normalizedSinhScale(float x, float alpha) {
    const float invAlpha = 1.0 / alpha;
    if (invAlpha > 20.0) {
        return exp((x - 1.0) * invAlpha) * (1.0 - exp(-2.0 * x * invAlpha)) / (1.0 - exp(-2.0 * invAlpha));
    }
    return sinh(x * invAlpha) / sinh(invAlpha);
}

float scaleValue(float x, int scaling, float alpha, float gamma) {
    switch (scaling) {
        case SQUARE:
            return x * x;
        case SQRT:
            return sqrt(x);
        case LOG:
            return log(alpha * x + 1.0) / log(alpha + 1.0);
        case POWER:
            return abs(alpha - 1.0) < 1.0e-6 ? x : (pow(alpha, x) - 1.0) / (alpha - 1.0);
        case GAMMA:
            return pow(x, gamma);
        case SINH:
            return normalizedSinhScale(x, alpha);
        case ASINH:
            return asinh(x / alpha) / asinh(1.0 / alpha);
        default:
            return x;
    }
}

float scaleCatalogValue(float value, float dataMin, float dataMax, int scaling, float alpha, float gamma) {
    const float dataRange = dataMax - dataMin;
    value = dataRange == 0.0 ? 0.0 : clamp((value - dataMin) / dataRange, 0.0, 1.0);
    return scaleValue(value, scaling, alpha, gamma);
}

void calculateCatalogMap(int mapType, float* data, size_t N, float dataMin, float dataMax, float clipMin, float clipMax, int scaling, float alpha, float gamma, float pixelSizeFactor, bool invert) {
    float columnMin = scaleCatalogValue(dataMin, dataMin, dataMax, scaling, alpha, gamma);
    float columnMax = scaleCatalogValue(dataMax, dataMin, dataMax, scaling, alpha, gamma);
    float range = columnMax - columnMin;

    switch (mapType) {
        case SIZE_DIAMETER:
            for (size_t i = 0; i < N; i++) {
                float v = clamp(data[i], dataMin, dataMax);
                float value = scaleCatalogValue(v, dataMin, dataMax, scaling, alpha, gamma);
                data[i] = ((value - columnMin) / range * (clipMax - clipMin) + clipMin) * pixelSizeFactor;
            }
            break;
        case SIZE_DIAMETER_ANGULAR:
            for (size_t i = 0; i < N; i++) {
                data[i] = data[i] * pixelSizeFactor;
            }
            break;
        case SIZE_AREA:
            for (size_t i = 0; i < N; i++) {
                float v = clamp(data[i], dataMin, dataMax);
                float value = scaleCatalogValue(v, dataMin, dataMax, scaling, alpha, gamma);
                data[i] = (sqrt((value - columnMin) / range) * (clipMax - clipMin) + clipMin) * pixelSizeFactor;
            }
            break;
        case COLOR:
            for (size_t i = 0; i < N; i++) {
                float v = clamp(data[i], dataMin, dataMax);
                float value = (scaleCatalogValue(v, dataMin, dataMax, scaling, alpha, gamma) - columnMin) / range;
                if (invert) {
                    value = 1 - value;
                }
                data[i] = value;
            }
            break;
        case ORIENTATION:
            for (size_t i = 0; i < N; i++) {
                float v = clamp(data[i], dataMin, dataMax);
                float value = scaleCatalogValue(v, dataMin, dataMax, scaling, alpha, gamma);
                data[i] = ((value - columnMin) / range * (clipMax - clipMin) + clipMin);
            }
            break;
        default:
            break;
    }
}

void convertInt64Array(std::int64_t* source, size_t length) {
    double* dest = (double*) source;
    for (auto i = 0; i < length; i++) {
        dest[i] = source[i];
    }
}

void convertUint64Array(std::uint64_t* source, size_t length) {
    double* dest = (double*) source;
    for (auto i = 0; i < length; i++) {
        dest[i] = source[i];
    }
}

}
