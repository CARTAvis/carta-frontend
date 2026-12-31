import {CARTA} from "carta-protobuf";
import type {ControlHeader} from "stores";
import type {ProcessedColumnData} from "utilities";

export function getSortedIndexMap(
    controlHeader: Map<string, ControlHeader>,
    sortingInfo: {columnName: string | null; sortingType: CARTA.SortingType | null},
    sortedIndexMap: Array<number>,
    hasFilter: boolean,
    numVisibleRows: number,
    sortData: Map<number, ProcessedColumnData>
): number[] {
    const dataIndex = controlHeader.get(sortingInfo.columnName ?? "")?.dataIndex;

    if (dataIndex !== undefined && dataIndex >= 0) {
        let direction = 0;

        if (sortingInfo.sortingType != null) {
            direction = sortingInfo.sortingType === CARTA.SortingType.Descending ? -1 : 1;
        } else {
            return getInitIndexMap(numVisibleRows);
        }

        if (hasFilter) {
            sortedIndexMap = getInitIndexMap(numVisibleRows);
        }
        const queryColumn = sortData.get(dataIndex);

        switch (queryColumn?.dataType) {
            case CARTA.ColumnType.String:
                sortedIndexMap.sort((a: number, b: number) => {
                    const aString = String(queryColumn?.data?.[a]);
                    const bString = String(queryColumn?.data?.[b]);
                    if (!aString) {
                        return direction * -1;
                    }

                    if (!bString) {
                        return direction * 1;
                    }
                    return direction * aString.localeCompare(bString);
                });
                break;
            case CARTA.ColumnType.UnsupportedType:
                console.log("Data type is not supported");
                break;
            default:
                // `Number` gives 0 for null or "". A missing value has no place in the order, so it goes last.
                const values = queryColumn?.exactData ?? queryColumn?.data;
                const getNumber = (index: number) => {
                    const raw = values?.[index];
                    if (typeof raw === "bigint") {
                        return raw;
                    }
                    return raw === null || raw === undefined || (typeof raw === "string" && raw.trim() === "") ? NaN : Number(raw);
                };
                sortedIndexMap.sort((a: number, b: number) => {
                    const aNumber = getNumber(a);
                    const bNumber = getNumber(b);
                    if (Number.isNaN(aNumber) || Number.isNaN(bNumber)) {
                        return Number(Number.isNaN(aNumber)) - Number(Number.isNaN(bNumber));
                    }
                    if (aNumber === bNumber) {
                        return 0;
                    }
                    return direction * (aNumber < bNumber ? -1 : 1);
                });
                break;
        }
    }
    return sortedIndexMap;
}

export function getInitIndexMap(numVisibleRows: number): number[] {
    const sortedIndexMap: number[] = [];
    for (let index = 0; index < numVisibleRows; index++) {
        sortedIndexMap.push(index);
    }
    return sortedIndexMap;
}
