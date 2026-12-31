import {CARTA} from "carta-protobuf";
import type {ControlHeader} from "stores";

import {type ColumnArray, getComparisonOperatorAndValue, type ProcessedColumnData} from "utilities";

export function getDataTypeString(dataType: CARTA.ColumnType | null | undefined): string {
    switch (dataType) {
        case CARTA.ColumnType.String:
            return "string";
        case CARTA.ColumnType.Uint8:
            return "uint8";
        case CARTA.ColumnType.Int8:
            return "int8";
        case CARTA.ColumnType.Uint16:
            return "uint16";
        case CARTA.ColumnType.Int16:
            return "int16";
        case CARTA.ColumnType.Uint32:
            return "uint32";
        case CARTA.ColumnType.Int32:
            return "int32";
        case CARTA.ColumnType.Uint64:
            return "uint64";
        case CARTA.ColumnType.Int64:
            return "int64";
        case CARTA.ColumnType.Float:
            return "float";
        case CARTA.ColumnType.Double:
            return "double";
        case CARTA.ColumnType.Bool:
            return "bool";
        default:
            return "unsupported";
    }
}

export function filterProcessedColumnData(columnData: ProcessedColumnData, selectedIndices: Array<number>): ProcessedColumnData {
    const N = selectedIndices.length;
    let data: ColumnArray;

    // Special cases for bool and string arrays
    if (columnData.dataType === CARTA.ColumnType.String) {
        const srcData = columnData.data as Array<string>;
        data = new Array<string>(N);
        for (let i = 0; i < N; i++) {
            data[i] = srcData[selectedIndices[i]];
        }
    } else if (columnData.dataType === CARTA.ColumnType.Bool) {
        const srcData = columnData.data as Array<boolean>;
        data = new Array<boolean>(N);
        for (let i = 0; i < N; i++) {
            data[i] = srcData[selectedIndices[i]];
        }
    } else if (columnData.dataType === CARTA.ColumnType.UnsupportedType) {
        return {dataType: CARTA.ColumnType.UnsupportedType, data: []};
    } else {
        // All other arrays are simply typed arrays
        const srcData = columnData.data as Array<number>;
        data = new Array<number>(N);
        for (let i = 0; i < N; i++) {
            data[i] = srcData[selectedIndices[i]];
        }
    }
    const filteredData: ProcessedColumnData = {dataType: columnData.dataType, data};
    const exactData = columnData.exactData;
    if (exactData) {
        filteredData.exactData = selectedIndices.map(index => exactData[index]);
    }
    return filteredData;
}

export function numericFiltering(columnData: Array<number>, dataIndexes: number[], filterString: string): number[] {
    if (columnData?.length <= 0 || dataIndexes?.length <= 0 || !filterString) {
        return [];
    }

    const filter = getComparisonOperatorAndValue(filterString);
    if (filter?.operator === undefined || filter?.values.length <= 0) {
        return [];
    }

    let compareFunction: ((data: number) => boolean) | undefined = undefined;
    if (filter.operator === CARTA.ComparisonOperator.Equal && filter.values.length === 1) {
        compareFunction = (data: number): boolean => {
            return data - filter.values[0] === 0;
        };
    } else if (filter.operator === CARTA.ComparisonOperator.NotEqual && filter.values.length === 1) {
        compareFunction = (data: number): boolean => {
            return data - filter.values[0] !== 0;
        };
    } else if (filter.operator === CARTA.ComparisonOperator.Lesser && filter.values.length === 1) {
        compareFunction = (data: number): boolean => {
            return data < filter.values[0];
        };
    } else if (filter.operator === CARTA.ComparisonOperator.LessorOrEqual && filter.values.length === 1) {
        compareFunction = (data: number): boolean => {
            return data <= filter.values[0];
        };
    } else if (filter.operator === CARTA.ComparisonOperator.Greater && filter.values.length === 1) {
        compareFunction = (data: number): boolean => {
            return data > filter.values[0];
        };
    } else if (filter.operator === CARTA.ComparisonOperator.GreaterOrEqual && filter.values.length === 1) {
        compareFunction = (data: number): boolean => {
            return data >= filter.values[0];
        };
    } else if (filter.operator === CARTA.ComparisonOperator.RangeClosed && filter.values.length === 2) {
        const min = Math.min(filter.values[0], filter.values[1]);
        const max = Math.max(filter.values[0], filter.values[1]);
        compareFunction = (data: number): boolean => {
            return data >= min && data <= max;
        };
    } else if (filter.operator === CARTA.ComparisonOperator.RangeOpen && filter.values.length === 2) {
        const min = Math.min(filter.values[0], filter.values[1]);
        const max = Math.max(filter.values[0], filter.values[1]);
        compareFunction = (data: number): boolean => {
            return data > min && data < max;
        };
    } else {
        return [];
    }

    const filteredDataIndexes: number[] = [];
    dataIndexes.forEach(dataIndex => {
        // A comparison reads null or "" as 0. A missing value passes no filter.
        const raw = columnData[dataIndex];
        const value = raw === null || raw === undefined || (typeof raw === "string" && (raw as string).trim() === "") ? NaN : Number(raw);
        if (!Number.isNaN(value) && compareFunction?.(value)) {
            filteredDataIndexes.push(dataIndex);
        }
    });
    return filteredDataIndexes;
}

export function booleanFiltering(columnData: Array<boolean>, dataIndexes: number[], filterString: string): number[] {
    if (columnData?.length <= 0 || dataIndexes?.length <= 0 || !filterString) {
        return [];
    }

    const filteredDataIndexes: number[] = [];
    const trimmedLowercase = filterString?.trim()?.toLowerCase();
    if (trimmedLowercase === "t" || trimmedLowercase === "true") {
        dataIndexes.forEach(dataIndex => {
            if (dataIndex >= 0 && dataIndex < columnData.length && columnData[dataIndex]) {
                filteredDataIndexes.push(dataIndex);
            }
        });
    } else if (trimmedLowercase === "f" || trimmedLowercase === "false") {
        dataIndexes.forEach(dataIndex => {
            if (dataIndex >= 0 && dataIndex < columnData.length && !columnData[dataIndex]) {
                filteredDataIndexes.push(dataIndex);
            }
        });
    }
    return filteredDataIndexes;
}

export function stringFiltering(columnData: Array<string>, dataIndexes: number[], filterString: string): number[] {
    if (columnData?.length <= 0 || dataIndexes?.length <= 0 || !filterString) {
        return [];
    }

    const filteredDataIndexes: number[] = [];
    dataIndexes.forEach(dataIndex => {
        if (dataIndex >= 0 && dataIndex < columnData.length && columnData[dataIndex]?.includes(filterString)) {
            filteredDataIndexes.push(dataIndex);
        }
    });
    return filteredDataIndexes;
}

/**
 * Whether any shown column has a filter that applies to its values.
 * @param controlHeader - The table state of each column.
 * @param columns - The data type of each column, by its data index.
 */
export function getHasFilter(controlHeader: Map<string, ControlHeader>, columns: ReadonlyMap<number, {dataType?: CARTA.ColumnType | null}>): boolean {
    const trueRegex = /^[tTyY].*$/;
    const falseRegex = /^[fFnN].*$/;

    let hasFilter = false;
    controlHeader.forEach((value, key) => {
        if (value.filter && value.display) {
            const column = columns.get(value.dataIndex ?? NaN);
            if (column?.dataType === CARTA.ColumnType.String) {
                hasFilter = true;
            } else if (column?.dataType === CARTA.ColumnType.Bool) {
                if ((value.filter.match(trueRegex) ?? []).length > 0 || (value.filter.match(falseRegex) ?? []).length > 0) {
                    hasFilter = true;
                }
            } else {
                const {operator, values} = getComparisonOperatorAndValue(value.filter);
                if (operator >= 0 && values.length) {
                    hasFilter = true;
                }
            }
        }
    });
    return hasFilter;
}
