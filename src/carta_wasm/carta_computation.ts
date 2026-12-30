/* eslint-disable @typescript-eslint/naming-convention -- The names are those of the module that this one replaces. */
import {copyOf, viewOf, withArrays} from "./module";

export {onReady} from "./module";

/** What the values of a catalog column become. The numbers of the sizes are also the `mapType` of `CalculateCatalogSize`. */
enum ColumnKind {
    Color = 2,
    Orientation = 3
}

/** The coordinates of contour lines. `decodedSize` is their size in bytes after zstd. */
export function Decode(bytes: Uint8Array, decodedSize: number, decimationFactor: number): Float32Array {
    return withArrays([bytes], (wasm, address) => copyOf(Float32Array, wasm.contours(address, bytes.length, decodedSize, decimationFactor)));
}

/**
 * The corners of the triangles that draw lines, for the graphics card. The result is in the memory of the module, so use it before the next
 * call of any function here or in gsl_wrapper.
 * @param starts - the place of the first coordinate of each line
 */
export function GenerateVertexData(coordinates: Float32Array, starts: Int32Array): Float32Array {
    return withArrays([coordinates, starts], (wasm, ...addresses) => viewOf(Float32Array, wasm.triangles(addresses[0], coordinates.length, addresses[1], starts.length)));
}

function changeColumn(data: Float32Array, kind: number, scaling: number, min: number, max: number, alpha: number, gamma: number, from: number, to: number, pixelRatio: number, isInverted: boolean): Float32Array {
    return withArrays([data], (wasm, address) => {
        wasm.catalog_column(address, data.length, kind, scaling, min, max, alpha, gamma, from, to, pixelRatio, Number(isInverted));
        return copyOf(Float32Array, address, data.length);
    });
}

export function CalculateCatalogSize(data: Float32Array, min: number, max: number, sizeMin: number, sizeMax: number, scaling: number, mapType: number, devicePixelRatio: number, alpha: number = 1000, gamma: number = 1.5): Float32Array {
    return changeColumn(data, mapType, scaling, min, max, alpha, gamma, sizeMin, sizeMax, devicePixelRatio, false);
}

export function CalculateCatalogColor(data: Float32Array, isInverted: boolean, min: number, max: number, scaling: number, alpha: number = 1000, gamma: number = 1.5): Float32Array {
    return changeColumn(data, ColumnKind.Color, scaling, min, max, alpha, gamma, 0, 0, 1, isInverted);
}

export function CalculateCatalogOrientation(data: Float32Array, min: number, max: number, angleMin: number, angleMax: number, scaling: number, alpha: number = 1000, gamma: number = 1.5): Float32Array {
    return changeColumn(data, ColumnKind.Orientation, scaling, min, max, alpha, gamma, angleMin, angleMax, 1, false);
}

/** Whole numbers of 64 bits as the nearest `number` */
export function ConvertInt64Array(bytes: Uint8Array, isSigned: boolean): Float64Array {
    return withArrays([bytes], (wasm, address) => copyOf(Float64Array, wasm.whole_numbers(address, bytes.length, Number(isSigned))));
}
