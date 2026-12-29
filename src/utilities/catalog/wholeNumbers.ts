import {CARTA} from "carta-protobuf";
import type {ProcessedColumnData} from "utilities";

/**
 * The exact values of a column of 64-bit integers, such as the IDs of Gaia. A `number` is exact only up to 2^53. The value of a row that is
 * missing means nothing: `data` has NaN there.
 */
export type WholeNumbers = BigInt64Array | BigUint64Array;

/** Returns the exact values of a column of 64-bit integers, or undefined when all of its `numbers` are exact. */
export function getWholeNumbers(bytes: Uint8Array, dataType: CARTA.ColumnType.Int64 | CARTA.ColumnType.Uint64, numbers: ArrayLike<number>): WholeNumbers | undefined {
    for (let i = 0; i < numbers.length; i++) {
        if (Math.abs(numbers[i]) > Number.MAX_SAFE_INTEGER) {
            const {buffer} = new Uint8Array(bytes);
            return dataType === CARTA.ColumnType.Uint64 ? new BigUint64Array(buffer) : new BigInt64Array(buffer);
        }
    }
    return undefined;
}

/**
 * Puts the exact values of new rows into those of a column.
 *
 * @param startIndex - the row of the column where the new rows start
 * @param size - the number of rows to allocate
 * @returns the exact values, or undefined when neither the column nor the new rows need them
 */
export function joinWholeNumbers(column: ProcessedColumnData, newRows: ProcessedColumnData, startIndex: number, size: number): WholeNumbers | undefined {
    const existing = column.wholeNumbers;
    if (!existing && !newRows.wholeNumbers) {
        return undefined;
    }
    let joined: WholeNumbers;
    if (existing?.length === size) {
        joined = existing;
    } else {
        joined = column.dataType === CARTA.ColumnType.Uint64 ? new BigUint64Array(size) : new BigInt64Array(size);
        for (let i = 0; i < startIndex; i++) {
            joined[i] = existing?.[i] ?? toBigInt(column.data?.[i]);
        }
    }
    const numNewRows = newRows.data?.length ?? 0;
    for (let i = 0; i < numNewRows; i++) {
        joined[startIndex + i] = newRows.wholeNumbers?.[i] ?? toBigInt(newRows.data?.[i]);
    }
    return joined;
}

function toBigInt(value: unknown): bigint {
    return typeof value === "number" && Number.isFinite(value) ? BigInt(value) : BigInt(0);
}

/** Reads a decimal number without rounding if it is whole, such as "-12", "12.0" or "1.2e1". Returns undefined for anything else. */
export function parseWholeNumber(text: string): bigint | undefined {
    const [, sign, whole, fraction = "", exponent = "0"] = /^([+-]?)(\d*)\.?(\d*)(?:e([+-]?\d+))?$/i.exec(text.trim()) ?? [];
    const digits = `${whole ?? ""}${fraction}`;
    const numZeros = Number(exponent) - fraction.length;
    // Integers of catalogs have at most 20 digits.
    if (!digits || numZeros > 20) {
        return undefined;
    }
    const numDecimals = Math.max(-numZeros, 0);
    if (/[1-9]/.test(digits.slice(Math.max(digits.length - numDecimals, 0)))) {
        return undefined;
    }
    const magnitude = BigInt((digits.slice(0, Math.max(digits.length - numDecimals, 0)) || "0") + "0".repeat(Math.max(numZeros, 0)));
    return sign === "-" ? -magnitude : magnitude;
}
