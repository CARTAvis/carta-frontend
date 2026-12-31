import {CARTA} from "carta-protobuf";

import {CatalogSystemType} from "enums";

import {type ProcessedColumnData} from "../Processed/Processed";

import {createVotable, type VotableSource} from "./votable";

type TestColumn = {name: string; dataType: CARTA.ColumnType; data: unknown[]; units?: string; description?: string};

function write(columns: TestColumn[], options: Partial<VotableSource> = {}) {
    const {content, inexactColumnNames} = createVotable({
        name: "test",
        headers: columns.map(({name, dataType, units, description}, columnIndex) => ({name, dataType, units, description, columnIndex})),
        columns: new Map(columns.map(({dataType, data}, index) => [index, {dataType, data} as ProcessedColumnData])),
        rowIndices: columns[0].data.map((_, i) => i),
        ...options
    });
    const text = content.join("");
    const dom = new DOMParser().parseFromString(text, "application/xml");
    expect(dom.getElementsByTagName("parsererror")).toHaveLength(0);
    const cells = Array.from(dom.getElementsByTagName("TR"), row => Array.from(row.getElementsByTagName("TD"), cell => cell.textContent));
    const fields = Array.from(dom.getElementsByTagName("FIELD"));
    return {text, dom, cells, fields, types: fields.map(field => field.getAttribute("datatype")), inexactColumnNames};
}

describe("createVotable", () => {
    test("writes the name, type, unit, description and values of each column", () => {
        const {dom, cells, fields, types} = write([
            {name: "ra", dataType: CARTA.ColumnType.Double, data: [180.004, 1e-7], units: "deg", description: "Right ascension"},
            {name: "id", dataType: CARTA.ColumnType.String, data: ["Alpha", "Beta"]}
        ]);
        expect(types).toEqual(["double", "char"]);
        expect(fields.map(field => field.getAttribute("arraysize"))).toEqual([null, "*"]);
        expect(fields.map(field => field.getAttribute("unit"))).toEqual(["deg", null]);
        expect(fields[0].getElementsByTagName("DESCRIPTION")[0].textContent).toBe("Right ascension");
        expect(dom.getElementsByTagName("TABLE")[0].getAttribute("nrows")).toBe("2");
        expect(cells).toEqual([
            ["180.004", "Alpha"],
            ["1e-7", "Beta"]
        ]);
    });

    test("writes only the given rows and columns", () => {
        const {cells} = write([{name: "n", dataType: CARTA.ColumnType.Int32, data: [10, 11, 12, 13]}], {rowIndices: [1, 3]});
        expect(cells).toEqual([["11"], ["13"]]);
    });

    test("keeps every row of a catalog longer than one piece", () => {
        const data = Array.from({length: 20001}, (_, i) => i);
        const {cells} = write([{name: "n", dataType: CARTA.ColumnType.Int32, data}]);
        expect(cells.map(([cell]) => Number(cell))).toEqual(data);
    });

    test("escapes markup and drops characters that XML does not allow", () => {
        const value = 'a<b> & "c"\n\td';
        const {cells, fields, types, dom} = write([{name: value, dataType: CARTA.ColumnType.String, data: [value, "x\u0001y", "α Cen"], description: value}], {params: [{name: "p", value}]});
        expect(cells).toEqual([[value], ["xy"], ["α Cen"]]);
        expect(fields[0].getAttribute("name")).toBe(value);
        expect(dom.getElementsByTagName("PARAM")[0].getAttribute("value")).toBe(value);
        expect(types).toEqual(["unicodeChar"]);
    });

    test("widens an integer type to hold the values", () => {
        const {types} = write([
            {name: "short", dataType: CARTA.ColumnType.Int16, data: [-32768, 32767]},
            {name: "int", dataType: CARTA.ColumnType.Int16, data: [1, 32768]},
            {name: "long", dataType: CARTA.ColumnType.Int32, data: [1, 2147483648]},
            {name: "uint16", dataType: CARTA.ColumnType.Uint16, data: [0, 65535]},
            {name: "byte", dataType: CARTA.ColumnType.Uint8, data: [0, 255]}
        ]);
        expect(types).toEqual(["short", "int", "long", "int", "unsignedByte"]);
    });

    test("keeps missing values missing", () => {
        const {types, cells} = write([
            {name: "int", dataType: CARTA.ColumnType.Int32, data: [7, NaN, null]},
            {name: "double", dataType: CARTA.ColumnType.Double, data: [Infinity, NaN, null]},
            {name: "text", dataType: CARTA.ColumnType.String, data: ["a", null, undefined]}
        ]);
        // CARTA reads an empty integer cell as 0, and an empty double cell as NaN.
        expect(types).toEqual(["double", "double", "char"]);
        expect(cells).toEqual([
            ["7", "+Inf", "a"],
            ["", "", ""],
            ["", "", ""]
        ]);
    });

    test("names the columns with integers that are not exact", () => {
        const {inexactColumnNames, cells} = write([
            {name: "exact", dataType: CARTA.ColumnType.Int32, data: [Number.MAX_SAFE_INTEGER]},
            {name: "inexact", dataType: CARTA.ColumnType.Int32, data: [parseInt("2252802052894084353")]}
        ]);
        expect(inexactColumnNames).toEqual(["inexact"]);
        // The nearest value a number can hold, not 2252802052894084400 as String() gives.
        expect(cells).toEqual([["9007199254740991", "2252802052894084352"]]);
    });

    test("avoids overflowing long when the largest signed ID rounds up", () => {
        const {types, cells, inexactColumnNames} = write([{name: "id", dataType: CARTA.ColumnType.Int64, data: [Number("9223372036854775807")]}]);
        expect(types).toEqual(["char"]);
        expect(cells).toEqual([["9223372036854775808"]]);
        expect(inexactColumnNames).toEqual(["id"]);
    });

    test("keeps exact IDs when available, including alongside missing values", () => {
        const id = BigInt("3462352802052894085");
        const column = {dataType: CARTA.ColumnType.Int64, data: [Number(id), NaN], exactData: [id, NaN]};
        const source = [{name: "id", ...column}];
        const columns = new Map([[0, column]]);
        expect(write(source, {columns})).toMatchObject({types: ["char"], cells: [[String(id)], [""]], inexactColumnNames: []});
        expect(write(source, {columns, rowIndices: [0]})).toMatchObject({types: ["long"], cells: [[String(id)]], inexactColumnNames: []});
    });

    test("writes a column of an unsupported type as text", () => {
        const {types, cells} = write([{name: "flag", dataType: CARTA.ColumnType.UnsupportedType, data: ["T", ""]}]);
        expect(types).toEqual(["char"]);
        expect(cells).toEqual([["T"], [""]]);
    });

    test.each([
        [CatalogSystemType.ICRS, "ICRS", null],
        [CatalogSystemType.FK5, "eq_FK5", "J2000"],
        [CatalogSystemType.FK4, "eq_FK4", "B1950"],
        [CatalogSystemType.Galactic, "galactic", null]
    ])("declares %s as the VOTable system %s", (system, expected, equinox) => {
        const coosys = write([{name: "x", dataType: CARTA.ColumnType.Double, data: [1]}], {coosys: {system}}).dom.getElementsByTagName("COOSYS")[0];
        expect(coosys.getAttribute("system")).toBe(expected);
        expect(coosys.getAttribute("equinox")).toBe(equinox);
    });
});
