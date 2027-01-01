import {CARTA} from "carta-protobuf";
import type {ControlHeader} from "stores";

import {getInitIndexMap, getSortedIndexMap} from "./sorting";

describe("getInitIndexMap", () => {
    test("returns the correct indexes", () => {
        const rowNumber: number = 4;
        expect(getInitIndexMap(rowNumber)).toEqual([0, 1, 2, 3]);
    });
});

describe("getSortedIndexMap", () => {
    const sort = (data: any[], sortingType: CARTA.SortingType) => {
        const controlHeader = new Map<string, ControlHeader>([["FLUX", {columnIndex: 0, dataIndex: 0, display: true, filter: "", columnWidth: null}]]);
        const columns = new Map([[0, {dataType: CARTA.ColumnType.Double, data}]]);
        return getSortedIndexMap(controlHeader, {columnName: "FLUX", sortingType}, getInitIndexMap(data.length), false, data.length, columns);
    };

    test.each([[[3, NaN, 2, 1]], [[3, null, 2, 1]], [[3, undefined, 2, 1]]])("sorts the values around a missing one, which goes last (%s)", data => {
        expect(sort(data, CARTA.SortingType.Ascending)).toEqual([3, 2, 0, 1]);
        expect(sort(data, CARTA.SortingType.Descending)).toEqual([0, 2, 3, 1]);
    });

    test("sorts large whole numbers that are the same as numbers", () => {
        const ids = [BigInt("5853498713190525698"), BigInt("5853498713190525696"), BigInt("5853498713190525697")];
        const controlHeader = new Map<string, ControlHeader>([["ID", {columnIndex: 0, dataIndex: 0, display: true, filter: "", columnWidth: null}]]);
        const columns = new Map([[0, {dataType: CARTA.ColumnType.Int64, data: ids.map(Number), wholeNumbers: BigInt64Array.from(ids)}]]);
        expect(getSortedIndexMap(controlHeader, {columnName: "ID", sortingType: CARTA.SortingType.Ascending}, [0, 1, 2], false, 3, columns)).toEqual([1, 2, 0]);
    });

    test("sorts a missing text like an empty one, not as the word undefined", () => {
        const controlHeader = new Map<string, ControlHeader>([["NAME", {columnIndex: 0, dataIndex: 0, display: true, filter: "", columnWidth: null}]]);
        const columns = new Map([[0, {dataType: CARTA.ColumnType.String, data: ["z", undefined, "a"]}]]);
        expect(getSortedIndexMap(controlHeader, {columnName: "NAME", sortingType: CARTA.SortingType.Ascending}, [0, 1, 2], false, 3, columns)).toEqual([1, 2, 0]);
    });

    test("keeps the order of equal values", () => {
        expect(sort([2, 1, 2, 1], CARTA.SortingType.Ascending)).toEqual([1, 3, 0, 2]);
        expect(sort([2, 1, 2, 1], CARTA.SortingType.Descending)).toEqual([0, 2, 1, 3]);
    });

    test.each([[["3", "", "-1", "1"]], [["3", "  ", "-1", "1"]]])("places empty strings last when sorting numeric string columns (%j)", data => {
        expect(sort(data, CARTA.SortingType.Ascending)).toEqual([2, 3, 0, 1]);
        expect(sort(data, CARTA.SortingType.Descending)).toEqual([0, 3, 2, 1]);
    });
});
