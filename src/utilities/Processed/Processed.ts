import * as CARTACompute from "carta_computation";
import {CARTA} from "carta-protobuf";

import {getWholeNumbers, type WholeNumbers} from "../catalog/wholeNumbers";

export type TypedArray = Int8Array | Uint8Array | Int16Array | Uint16Array | Int32Array | Uint32Array | Float32Array | Float64Array;
export type ColumnArray = Array<string | null | undefined> | Array<boolean | undefined> | Array<number | undefined>;

export interface ProcessedSpatialProfile extends CARTA.SpatialProfile.$Properties {
    values: Float32Array | Float64Array | null;
}

export interface ProcessedSpectralProfile extends CARTA.SpectralProfile.$Properties {
    values: Float32Array | Float64Array | null;
    progress: number;
}

export interface ProcessedContourSet {
    level: number | null | undefined;
    indexOffsets: Int32Array;
    coordinates: Float32Array | undefined;
}

export interface ProcessedColumnData {
    dataType: CARTA.ColumnType | null | undefined;
    data: ColumnArray | TypedArray | null | undefined;
    /** Only for a column with whole numbers that `data` cannot hold exactly */
    wholeNumbers?: WholeNumbers;
}

/** Whether the bits of a column mark a row as missing. The first row is the lowest bit of the first byte. */
function isRowMissing(missingBits: Uint8Array | null | undefined, row: number): boolean {
    return missingBits ? ((missingBits[row >> 3] >> (row & 7)) & 1) === 1 : false;
}

/** Puts NaN in the missing rows. Integers become 64-bit floats if any row is missing, because they cannot hold NaN. */
function markMissingNumbers(data: TypedArray, missingBits: Uint8Array | null | undefined): TypedArray {
    if (!missingBits?.length) {
        return data;
    }
    const values = data instanceof Float32Array || data instanceof Float64Array ? data : Float64Array.from(data);
    for (let i = 0; i < values.length; i++) {
        if (isRowMissing(missingBits, i)) {
            values[i] = NaN;
        }
    }
    return values;
}

export class ProtobufProcessing {
    public static processSpatialProfile(profile: CARTA.SpatialProfile.$Properties): ProcessedSpatialProfile {
        if (profile.rawValuesFp64?.length && profile.rawValuesFp64.length % 8 === 0) {
            return {
                coordinate: profile.coordinate,
                start: profile.start,
                end: profile.end,
                mip: profile.mip,
                values: new Float64Array(profile.rawValuesFp64.slice().buffer),
                lineAxis: profile.lineAxis
            };
        }
        if (profile.rawValuesFp32 && profile.rawValuesFp32.length && profile.rawValuesFp32.length % 4 === 0) {
            return {
                coordinate: profile.coordinate,
                start: profile.start,
                end: profile.end,
                mip: profile.mip,
                values: new Float32Array(profile.rawValuesFp32.slice().buffer),
                lineAxis: profile.lineAxis
            };
        }

        return {
            coordinate: profile.coordinate,
            start: profile.start,
            end: profile.end,
            mip: profile.mip,
            values: null,
            lineAxis: profile.lineAxis
        };
    }

    public static processSpectralProfile(profile: CARTA.SpectralProfile.$Properties, progress: number): ProcessedSpectralProfile {
        if (profile.rawValuesFp64 && profile.rawValuesFp64.length && profile.rawValuesFp64.length % 8 === 0) {
            return {
                coordinate: profile.coordinate,
                statsType: profile.statsType,
                values: new Float64Array(profile.rawValuesFp64.slice().buffer),
                progress
            };
        } else if (profile.rawValuesFp32 && profile.rawValuesFp32.length && profile.rawValuesFp32.length % 4 === 0) {
            return {
                coordinate: profile.coordinate,
                statsType: profile.statsType,
                values: new Float32Array(profile.rawValuesFp32.slice().buffer),
                progress
            };
        }

        return {
            coordinate: profile.coordinate,
            statsType: profile.statsType,
            values: null,
            progress: 0
        };
    }

    public static processContourSet(contourSet: CARTA.ContourSet.$Properties): ProcessedContourSet {
        const isCompressed = contourSet.decimationFactor && contourSet.decimationFactor >= 1;

        let floatCoordinates: Float32Array | undefined;
        if (isCompressed && contourSet.decimationFactor) {
            // decode raw coordinates from Zstd-compressed binary to a float array
            if (contourSet.rawCoordinates && contourSet.uncompressedCoordinatesSize) {
                try {
                    floatCoordinates = CARTACompute.Decode(contourSet.rawCoordinates, contourSet.uncompressedCoordinatesSize, contourSet.decimationFactor);
                } catch (err) {
                    // The other levels of the message can still be shown.
                    console.error(`The contours of level ${contourSet.level} cannot be read`, err);
                }
            }
        } else {
            const u8Copy = contourSet.rawCoordinates?.slice();
            if (u8Copy?.buffer) {
                floatCoordinates = new Float32Array(u8Copy.buffer);
            }
        }
        // generate indices
        let indexOffsets;
        if (contourSet.rawStartIndices) {
            indexOffsets = new Int32Array(contourSet.rawStartIndices.buffer.slice(contourSet.rawStartIndices.byteOffset, contourSet.rawStartIndices.byteOffset + contourSet.rawStartIndices.byteLength));
        }

        return {
            level: contourSet.level,
            indexOffsets,
            coordinates: floatCoordinates
        };
    }

    /** Reads the values of a column. A missing number is NaN, and a missing logical value is undefined. */
    public static getProcessedData(column: CARTA.ColumnData.$Properties): ProcessedColumnData {
        let data: TypedArray;
        let wholeNumbers: WholeNumbers | undefined;
        switch (column.dataType) {
            case CARTA.ColumnType.Uint8:
                data = column.binaryData ? new Uint8Array(column.binaryData.slice().buffer) : new Uint8Array();
                break;
            case CARTA.ColumnType.Int8:
                data = column.binaryData ? new Int8Array(column.binaryData.slice().buffer) : new Int8Array();
                break;
            case CARTA.ColumnType.Uint16:
                data = column.binaryData ? new Uint16Array(column.binaryData.slice().buffer) : new Uint16Array();
                break;
            case CARTA.ColumnType.Int16:
                data = column.binaryData ? new Int16Array(column.binaryData.slice().buffer) : new Int16Array();
                break;
            case CARTA.ColumnType.Uint32:
                data = column.binaryData ? new Uint32Array(column.binaryData.slice().buffer) : new Uint32Array();
                break;
            case CARTA.ColumnType.Int32:
                data = column.binaryData ? new Int32Array(column.binaryData.slice().buffer) : new Int32Array();
                break;
            case CARTA.ColumnType.Float:
                data = column.binaryData ? new Float32Array(column.binaryData.slice().buffer) : new Float32Array();
                break;
            case CARTA.ColumnType.Double:
                data = column.binaryData ? new Float64Array(column.binaryData.slice().buffer) : new Float64Array();
                break;
            case CARTA.ColumnType.Int64:
                data = column.binaryData ? CARTACompute.ConvertInt64Array(column.binaryData, true) : new Float64Array();
                wholeNumbers = column.binaryData ? getWholeNumbers(column.binaryData, column.dataType, data) : undefined;
                break;
            case CARTA.ColumnType.Uint64:
                data = column.binaryData ? CARTACompute.ConvertInt64Array(column.binaryData, false) : new Float64Array();
                wholeNumbers = column.binaryData ? getWholeNumbers(column.binaryData, column.dataType, data) : undefined;
                break;
            case CARTA.ColumnType.Bool:
                const array = column.binaryData ? new Uint8Array(column.binaryData.slice().buffer) : new Uint8Array();
                const boolData = new Array<boolean | undefined>(array.length);
                for (let i = boolData.length - 1; i >= 0; i--) {
                    boolData[i] = isRowMissing(column.missingBits, i) ? undefined : array[i] !== 0;
                }
                return {dataType: column.dataType, data: boolData};
            case CARTA.ColumnType.String:
                return {dataType: column.dataType, data: column.stringData};
            default:
                return {dataType: CARTA.ColumnType.UnsupportedType, data: []};
        }
        return {dataType: column.dataType, data: markMissingNumbers(data, column.missingBits), ...(wholeNumbers && {wholeNumbers})};
    }

    public static processCatalogData(catalogData: {[k: string]: CARTA.ColumnData.$Properties}): Map<number, ProcessedColumnData> {
        const dataMap = new Map<number, ProcessedColumnData>();
        const originalMap = new Map(Object.entries(catalogData));
        originalMap.forEach((column, i) => {
            dataMap.set(parseInt(i), ProtobufProcessing.getProcessedData(column));
        });

        return dataMap;
    }
}
