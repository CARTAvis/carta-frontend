import {CARTA} from "carta-protobuf";
import type {ProcessedColumnData} from "utilities";

import {CatalogSystemType} from "enums";

import {readCatalogTable} from "./catalogTable";
import {toVotable, type VotableCatalog} from "./votable";

import ColumnType = CARTA.ColumnType;

function parse(catalog: Partial<VotableCatalog>) {
    const text = toVotable({name: "a", description: "", system: CatalogSystemType.ICRS, headers: [], data: new Map(), rows: [], ...catalog});
    const xml = new DOMParser().parseFromString(text, "application/xml");
    expect(xml.querySelector("parsererror")).toBeNull();
    const cells = Array.from(xml.querySelectorAll("TR"), row => Array.from(row.querySelectorAll("TD"), cell => cell.textContent));
    const fields = Array.from(xml.querySelectorAll("FIELD"));
    return {text, xml, cells, types: fields.map(field => [field.getAttribute("datatype"), field.getAttribute("arraysize")]), fields};
}

/** A catalog with one column */
function column(dataType: CARTA.ColumnType, data: ProcessedColumnData["data"], wholeNumbers?: ProcessedColumnData["wholeNumbers"]) {
    return parse({headers: [new CARTA.CatalogHeader({name: "x", dataType, columnIndex: 0})], data: new Map([[0, {dataType, data, wholeNumbers}]]), rows: Array.from({length: data!.length}, (_, i) => i)});
}

describe("a VOTable", () => {
    test("has the chosen rows of every column, with names, units, descriptions and missing values", () => {
        const table = readCatalogTable([
            {name: "RA", type: "number", unit: "deg", description: 'Right "ascension" <J2000>', values: [10.5, null, -3e-9]},
            {name: "ID & more", type: "integer", values: ["4295806720038400001", 7, null]},
            {name: "Name", type: "string", values: ["a<b & c", "", "\u0001z"]},
            {name: "isStar", type: "boolean", values: [true, false, null]}
        ]);
        const {xml, cells, types, fields} = parse({...table, name: "My <sources>", description: "From & to", rows: [0, 2]});
        expect(cells).toEqual([
            ["10.5", "4295806720038400001", "a<b & c", "T"],
            ["-3e-9", "", "z", ""]
        ]);
        expect(types).toEqual([
            ["double", null],
            ["long", null],
            ["char", "*"],
            ["boolean", null]
        ]);
        expect(fields.map(field => field.getAttribute("name"))).toEqual(["RA", "ID & more", "Name", "isStar"]);
        expect(fields[0].getAttribute("unit")).toBe("deg");
        expect(fields[0].textContent).toBe('Right "ascension" <J2000>');
        expect(xml.querySelector("TABLE")?.getAttribute("name")).toBe("My <sources>");
        expect(xml.querySelector("TABLE")?.getAttribute("nrows")).toBe("2");
        expect(xml.querySelector("VOTABLE > DESCRIPTION")?.textContent).toBe("From & to");
    });

    test("keeps the digits of every number", () => {
        const doubles = [0.1 + 0.2, 1 / 3, 5e-324, 1.7976931348623157e308, -0, NaN, Infinity, -Infinity];
        const texts = column(ColumnType.Double, Float64Array.from(doubles)).cells.map(([text]) => text!);
        expect(texts.slice(0, 5).map(Number)).toEqual(doubles.slice(0, 5));
        expect(texts.slice(5)).toEqual(["NaN", "+Inf", "-Inf"]);

        const floats = Float32Array.from([0.1, 1 / 3, 16777216, 3.4028234e38, 1e-45]);
        const floatTexts = column(ColumnType.Float, floats).cells.map(([text]) => text!);
        expect(floatTexts[0]).toBe("0.1");
        expect(Array.from(Float32Array.from(floatTexts, Number))).toEqual(Array.from(floats));
    });

    test("writes an unsigned integer that no type of the standard holds as text", () => {
        const large = ["18446744073709551615", "3"].map(BigInt);
        const {types, cells} = column(ColumnType.Uint64, large.map(Number), BigUint64Array.from(large));
        expect(types).toEqual([["char", "*"]]);
        expect(cells).toEqual([["18446744073709551615"], ["3"]]);
        expect(column(ColumnType.Uint64, [3, 4]).types).toEqual([["long", null]]);
        expect(column(ColumnType.Uint16, [65535]).types).toEqual([["int", null]]);
    });

    test("takes a larger type for integers that do not fit in the type of an online catalog", () => {
        const ids = ["4295806720038400001", "-5"].map(BigInt);
        const {types, cells} = column(ColumnType.Int32, ids.map(Number), BigInt64Array.from(ids));
        expect(types).toEqual([["long", null]]);
        expect(cells).toEqual([["4295806720038400001"], ["-5"]]);
        expect(column(ColumnType.Int16, [40000, NaN]).types).toEqual([["int", null]]);
        expect(column(ColumnType.Uint8, [-1]).types).toEqual([["short", null]]);
        expect(column(ColumnType.Int32, [3000000000]).types).toEqual([["long", null]]);
        expect(column(ColumnType.Uint8, [NaN, 255]).types).toEqual([["unsignedByte", null]]);
    });

    test("finds the type of a column with a type that CARTA does not know", () => {
        const typeOf = (data: unknown[]) => column(ColumnType.UnsupportedType, data as number[]).types[0][0];
        expect([typeOf([12, null]), typeOf([3e9, 1]), typeOf([0.5, 1]), typeOf(["12", null]), typeOf([null])]).toEqual(["int", "long", "double", "char", "char"]);
    });

    test("reads the booleans of an online catalog, which are texts", () => {
        const texts = ["T", "true", "1", "F", "false", "0", "", "?"] as unknown as boolean[];
        expect(column(ColumnType.Bool, texts).cells.flat()).toEqual(["T", "T", "T", "F", "F", "F", "", ""]);
        expect(column(ColumnType.Bool, [true, false, undefined]).cells.flat()).toEqual(["T", "F", ""]);
    });

    test("uses Unicode only for a column that needs it", () => {
        expect(column(ColumnType.String, ["α Cen", null]).types).toEqual([["unicodeChar", "*"]]);
        expect(column(ColumnType.String, ["a", undefined]).cells).toEqual([["a"], [""]]);
    });

    test.each([
        [CatalogSystemType.ICRS, "ICRS"],
        [CatalogSystemType.FK5, "eq_FK5"],
        [CatalogSystemType.FK4, "eq_FK4"],
        [CatalogSystemType.Galactic, "galactic"],
        [CatalogSystemType.Ecliptic, "ecl_FK5"],
        [CatalogSystemType.Pixel0, "pix0"],
        [CatalogSystemType.Pixel1, "pix1"]
    ])("names the coordinate system %s as %s", (system, name) => {
        const coosys = parse({system, equinox: "J2000.0", epoch: null}).xml.querySelector("COOSYS");
        expect([coosys?.getAttribute("system"), coosys?.getAttribute("equinox"), coosys?.getAttribute("epoch")]).toEqual([name, "J2000.0", null]);
    });
});
