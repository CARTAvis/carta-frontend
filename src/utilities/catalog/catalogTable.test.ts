import {CARTA} from "carta-protobuf";
import type {WorkspaceCatalogTableColumn} from "models";

import {catalogValueOf, readCatalogTable, toCatalogTableColumns} from "./catalogTable";

const COLUMNS: WorkspaceCatalogTableColumn[] = [
    {name: "RA", type: "number", unit: "deg", description: "Right ascension", values: [10.5, null, -3]},
    {name: "ID", type: "integer", values: ["4295806720038400001", 7, null]},
    {name: "Name", type: "string", values: ["a", "", "c"]},
    {name: "isStar", type: "boolean", values: [true, false, null]}
];

describe("tables of scripts", () => {
    test("read the columns, with the exact values of large integers", () => {
        const {headers, data, size} = readCatalogTable(COLUMNS);
        expect(size).toBe(3);
        expect(headers.map(({name, dataType, units, columnIndex}) => [name, dataType, units, columnIndex])).toEqual([
            ["RA", CARTA.ColumnType.Double, "deg", 0],
            ["ID", CARTA.ColumnType.Int64, "", 1],
            ["Name", CARTA.ColumnType.String, "", 2],
            ["isStar", CARTA.ColumnType.Bool, "", 3]
        ]);
        expect(Array.from(data.get(0)!.data as Float64Array)).toEqual([10.5, NaN, -3]);
        expect(data.get(1)!.wholeNumbers?.[0].toString()).toBe("4295806720038400001");
        expect(catalogValueOf(data.get(1)!, 0)).toBe("4295806720038400001");
        expect(catalogValueOf(data.get(1)!, 1)).toBe(7);
        expect(catalogValueOf(data.get(1)!, 2)).toBeNull();
    });

    test("give the same columns back for a workspace, also after JSON", () => {
        const {headers, data} = readCatalogTable(COLUMNS);
        expect(JSON.parse(JSON.stringify(toCatalogTableColumns(headers, data)))).toEqual(COLUMNS);
    });

    test("use an unsigned type for integers above 2^63", () => {
        const {headers, data} = readCatalogTable([{name: "ID", type: "integer", values: ["18446744073709551615", 1]}]);
        expect(headers[0].dataType).toBe(CARTA.ColumnType.Uint64);
        expect(catalogValueOf(data.get(0)!, 0)).toBe("18446744073709551615");
    });

    test("refuse a table that is not valid, and name the part that is wrong", () => {
        const column = (values: unknown[], type = "number", name = "x") => ({name, type, values}) as WorkspaceCatalogTableColumn;
        const cases: [unknown, string][] = [
            [[], "columns"],
            [[column([])], "columns"],
            [[column([1]), column([1])], "columns[1].name"],
            [[column([1], "number", " ")], "columns[0].name"],
            [[column([1, 2]), column([1], "number", "y")], "columns[1].values"],
            [[column([1], "date")], "columns[0].type"],
            [[column(["1"])], "columns[0].values"],
            [[column([1.5], "integer")], "columns[0].values"],
            [[column([2 ** 60], "integer")], "columns[0].values"],
            [[column(["18446744073709551616"], "integer")], "columns[0].values"],
            [[column(["18446744073709551615", -1], "integer")], "columns[0].values"],
            [[column([1], "string")], "columns[0].values"],
            [[column([1], "boolean")], "columns[0].values"]
        ];
        for (const [columns, parameter] of cases) {
            let error: unknown;
            try {
                readCatalogTable(columns as WorkspaceCatalogTableColumn[]);
            } catch (err) {
                error = err;
            }
            expect(error).toMatchObject({name: "CatalogTableError", parameter});
        }
    });
});
