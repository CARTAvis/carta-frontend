// load the stores first: importing this module alone reaches the stores through a circular import
import {CARTA} from "carta-protobuf";

import "stores";

import {getHasFilter, numericFiltering} from "./table";

describe("numericFiltering", () => {
    const filter = (data: any[], filterString: string) =>
        numericFiltering(
            data,
            data.map((_value, index) => index),
            filterString
        ).map(index => data[index]);

    test("leaves out the limits of '..' and keeps those of '...', as the backend does", () => {
        expect(filter([0, 1, 2, 3, 4], "1..3")).toEqual([2]);
        expect(filter([0, 1, 2, 3, 4], "1...3")).toEqual([1, 2, 3]);
        expect(filter([0, 1, 2, 3, 4], "3...1")).toEqual([1, 2, 3]);
    });

    test.each(["< 5", "== 0", "!= 5", "-1...5"])("leaves out missing values for '%s'", filterString => {
        expect(filter([null, 0, undefined, NaN, 7], filterString)).toEqual(filterString === "!= 5" ? [0, 7] : [0]);
    });

    test.each(["< 5", "== 0", "!= 5", "-1...5"])("leaves out blank string and NaN values for '%s'", filterString => {
        expect(filter(["", "  ", "0", NaN, "7"], filterString)).toEqual(filterString === "!= 5" ? ["0", "7"] : ["0"]);
    });
});

describe("getHasFilter", () => {
    const hasFilter = (dataType: CARTA.ColumnType, filter: string, isShown = true) => getHasFilter(new Map([["name", {dataIndex: 0, filter, display: isShown}]]), new Map([[0, {dataType}]]));

    test.each([
        [CARTA.ColumnType.String, "Source 1", true],
        [CARTA.ColumnType.String, "", false],
        [CARTA.ColumnType.Bool, "true", true],
        [CARTA.ColumnType.Bool, "x", false],
        [CARTA.ColumnType.Double, "> 1", true],
        [CARTA.ColumnType.Double, "Source 1", false]
    ])("column type %s with the filter '%s': %s", (dataType, filter, isExpected) => {
        expect(hasFilter(dataType, filter)).toBe(isExpected);
        expect(hasFilter(dataType, filter, false)).toBe(false);
    });

    test("keeps a valid filter on an earlier column when a boolean column has an invalid filter", () => {
        const headers = new Map([
            ["name", {dataIndex: 0, filter: "Source 1", display: true}],
            ["flag", {dataIndex: 1, filter: "x", display: true}]
        ]);
        const columns = new Map([
            [0, {dataType: CARTA.ColumnType.String}],
            [1, {dataType: CARTA.ColumnType.Bool}]
        ]);
        expect(getHasFilter(headers, columns)).toBe(true);
    });
});
