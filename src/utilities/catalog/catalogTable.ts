import {CARTA} from "carta-protobuf";
import type {WorkspaceCatalogTableColumn} from "models";
import type {ProcessedColumnData} from "utilities";

import type {WholeNumbers} from "./wholeNumbers";

const INT64_MIN = BigInt("-9223372036854775808");
const INT64_MAX = BigInt("9223372036854775807");
const UINT64_MAX = BigInt("18446744073709551615");

/** The columns of a catalog as the stores of catalogs hold them. */
export interface CatalogTableData {
    headers: CARTA.CatalogHeader[];
    /** By the index of the column */
    data: Map<number, ProcessedColumnData>;
    size: number;
}

/** A table that is not valid, with the part that is wrong, such as "columns[2].values". */
export class CatalogTableError extends Error {
    constructor(
        message: string,
        readonly parameter: string
    ) {
        super(message);
        this.name = "CatalogTableError";
    }
}

function readIntegers(values: unknown[], onError: (row: number) => never): ProcessedColumnData {
    let [isInexact, isUnsigned, isSigned] = [false, false, false];
    const integers = values.map((value, row): bigint | undefined => {
        if (value === null || value === undefined) {
            return undefined;
        }
        if (!(typeof value === "number" && Number.isSafeInteger(value)) && !(typeof value === "string" && /^-?\d{1,20}$/.test(value))) {
            return onError(row);
        }
        const integer = BigInt(value);
        if (integer < INT64_MIN || integer > UINT64_MAX) {
            return onError(row);
        }
        isInexact ||= !Number.isSafeInteger(Number(integer));
        isUnsigned ||= integer > INT64_MAX;
        isSigned ||= integer < BigInt(0);
        return integer;
    });
    if (isUnsigned && isSigned) {
        // No type of 64 bits holds both.
        onError(integers.findIndex(integer => integer !== undefined && integer > INT64_MAX));
    }
    let wholeNumbers: WholeNumbers | undefined;
    if (isInexact) {
        const exact = integers.map(integer => integer ?? BigInt(0));
        wholeNumbers = isUnsigned ? BigUint64Array.from(exact) : BigInt64Array.from(exact);
    }
    return {
        dataType: isUnsigned ? CARTA.ColumnType.Uint64 : CARTA.ColumnType.Int64,
        data: Float64Array.from(integers, integer => (integer === undefined ? NaN : Number(integer))),
        ...(wholeNumbers && {wholeNumbers})
    };
}

function readColumn(column: WorkspaceCatalogTableColumn, index: number): ProcessedColumnData {
    const {name, type, values} = column;
    const onError = (row: number): never => {
        throw new CatalogTableError(`Row ${row} of the column "${name}" is not a valid ${type}: ${JSON.stringify(values[row])}`, `columns[${index}].values`);
    };
    const check = (isValid: (value: unknown) => boolean) => {
        const row = values.findIndex(value => value !== null && value !== undefined && !isValid(value));
        if (row >= 0) {
            onError(row);
        }
    };
    switch (type) {
        case "number":
            check(value => typeof value === "number");
            return {dataType: CARTA.ColumnType.Double, data: Float64Array.from(values as (number | null)[], value => value ?? NaN)};
        case "integer":
            return readIntegers(values, onError);
        case "string":
            check(value => typeof value === "string");
            return {dataType: CARTA.ColumnType.String, data: Array.from(values as (string | null)[], value => value ?? undefined)};
        case "boolean":
            check(value => typeof value === "boolean");
            return {dataType: CARTA.ColumnType.Bool, data: Array.from(values as (boolean | null)[], isTrue => isTrue ?? undefined)};
        default:
            throw new CatalogTableError(`The type of the column "${name}" must be one of: number, integer, string, boolean`, `columns[${index}].type`);
    }
}

/**
 * Reads the columns of a table that a script made, or that a workspace holds.
 *
 * @throws A `CatalogTableError` when the table is not valid.
 */
export function readCatalogTable(columns: readonly WorkspaceCatalogTableColumn[]): CatalogTableData {
    if (!Array.isArray(columns) || !columns.length) {
        throw new CatalogTableError("The table has no columns", "columns");
    }
    const names = new Set<string>();
    const size = columns[0]?.values?.length;
    const data = new Map<number, ProcessedColumnData>();
    const headers = columns.map((column, index) => {
        if (typeof column?.name !== "string" || !column.name.trim() || names.has(column.name)) {
            throw new CatalogTableError(`Each column needs a name of its own, but column ${index} has ${JSON.stringify(column?.name)}`, `columns[${index}].name`);
        }
        if (!Array.isArray(column.values) || column.values.length !== size) {
            throw new CatalogTableError(`The column "${column.name}" must have ${size} values, as the first column has`, `columns[${index}].values`);
        }
        names.add(column.name);
        const columnData = readColumn(column, index);
        data.set(index, columnData);
        return new CARTA.CatalogHeader({name: column.name, dataType: columnData.dataType, units: column.unit ?? "", description: column.description ?? "", columnIndex: index});
    });
    if (!size) {
        throw new CatalogTableError("The table has no rows", "columns");
    }
    return {headers, data, size};
}

/**
 * Returns the value of a row of a column in a form that JSON can hold. A missing value, NaN and infinity are null. An integer that a JSON
 * reader would round is a string of its digits.
 */
export function catalogValueOf(column: ProcessedColumnData, row: number): string | number | boolean | null {
    const value = column.data?.[row];
    if (typeof value === "number") {
        if (!Number.isFinite(value)) {
            return null;
        }
        const whole = column.wholeNumbers?.[row];
        return whole !== undefined && !Number.isSafeInteger(value) ? whole.toString() : value;
    }
    return value ?? null;
}

/** Returns the columns of a table as a workspace saves them. It is the reverse of `readCatalogTable`. */
export function toCatalogTableColumns(headers: readonly CARTA.CatalogHeader[], data: ReadonlyMap<number, ProcessedColumnData>): WorkspaceCatalogTableColumn[] {
    return headers.map(header => {
        const column = data.get(header.columnIndex) ?? {dataType: header.dataType, data: []};
        const type = header.dataType === CARTA.ColumnType.String ? "string" : header.dataType === CARTA.ColumnType.Bool ? "boolean" : header.dataType === CARTA.ColumnType.Double ? "number" : "integer";
        return {
            name: header.name,
            type,
            ...(header.units && {unit: header.units}),
            ...(header.description && {description: header.description}),
            values: Array.from({length: column.data?.length ?? 0}, (_, row) => catalogValueOf(column, row))
        };
    });
}
