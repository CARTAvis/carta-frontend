import {CARTA} from "carta-protobuf";

import {type ColumnArray, type ProcessedColumnData, type TypedArray} from "../Processed/Processed";

/** A column of a catalog that is made in memory. */
export interface CatalogTableColumn {
    name: string;
    data: ColumnArray | TypedArray;
    units?: string;
    description?: string;
}

function getColumnType({data}: CatalogTableColumn): CARTA.ColumnType {
    switch (typeof Array.from(data as ArrayLike<unknown>).find(value => value !== null && value !== undefined)) {
        case "string":
            return CARTA.ColumnType.String;
        case "boolean":
            return CARTA.ColumnType.Bool;
        default:
            return CARTA.ColumnType.Double;
    }
}

/** Converts columns to the headers and data that the catalog stores use. */
export function processCatalogTable(columns: CatalogTableColumn[]): {headers: CARTA.CatalogHeader[]; dataMap: Map<number, ProcessedColumnData>} {
    const dataMap = new Map<number, ProcessedColumnData>();
    const headers = columns.map((column, columnIndex) => {
        const dataType = getColumnType(column);
        dataMap.set(columnIndex, {dataType, data: dataType === CARTA.ColumnType.Double ? Float64Array.from(column.data as ArrayLike<number>, value => value ?? NaN) : Array.from(column.data as string[])});
        return new CARTA.CatalogHeader({name: column.name, dataType, columnIndex, units: column.units, description: column.description});
    });
    return {headers, dataMap};
}
