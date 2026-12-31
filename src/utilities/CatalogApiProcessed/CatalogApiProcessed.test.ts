import {CARTA} from "carta-protobuf";

import {hashCatalogContent} from "../catalog/contentHash";

import {CatalogApiProcessing} from "./CatalogApiProcessed";

const GAIA_IDS = ["3462352802052894084", "3462352802052894085", "3462352802052894086"];

/** Reads a VizieR response with one column. */
function readColumn(datatype: string, cells: string[]) {
    const votable = `<VOTABLE><RESOURCE><TABLE name="t"><FIELD name="Source" datatype="${datatype}"/><DATA><TABLEDATA>${cells.map(cell => `<TR><TD>${cell}</TD></TR>`).join("")}</TABLEDATA></DATA></TABLE></RESOURCE></VOTABLE>`;
    const resource = CatalogApiProcessing.processVizierData(votable).get("t");
    if (!resource) {
        throw new Error("The response has no table");
    }
    const {headers, dataMap} = CatalogApiProcessing.processVizierTableData(resource.table.tableElement);
    return {header: headers[0], column: dataMap.get(0), headers, dataMap};
}

describe("processVizierTableData", () => {
    test("keeps every digit of integers that a number cannot hold", () => {
        const {column, header} = readColumn("long", GAIA_IDS);

        expect(column?.exactData?.map(String)).toEqual(GAIA_IDS);
        expect(column?.data).toEqual(GAIA_IDS.map(Number));
        expect(header.dataType).toBe(CARTA.ColumnType.Int64);
    });

    test("keeps the other values of a column with a large integer as numbers", () => {
        const {column} = readColumn("long", ["7", "", "-9007199254740993", "12"]);

        expect(column?.exactData).toEqual([7, NaN, BigInt("-9007199254740993"), 12]);
    });

    test.each(["short", "int", "long"])("reads an ordinary %s column as numbers only", datatype => {
        const {column} = readColumn(datatype, ["1", "", "-3", "9007199254740991"]);

        expect(column?.data).toEqual([1, NaN, -3, 9007199254740991]);
        expect(column).not.toHaveProperty("exactData");
    });

    test("gives a column with large integers the content hash that saved workspaces have", () => {
        const {headers, dataMap, column} = readColumn("long", GAIA_IDS);
        const rounded = new Map([[0, {dataType: CARTA.ColumnType.Int32, data: column?.data}]]);

        expect(hashCatalogContent(headers, dataMap)).toBe(hashCatalogContent(headers, rounded));
    });
});
