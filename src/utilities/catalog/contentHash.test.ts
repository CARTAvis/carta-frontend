import {CARTA} from "carta-protobuf";

import {type ProcessedColumnData} from "../Processed/Processed";

import {catalogColumnsHolding, hashCatalogContent, hashCatalogRows} from "./contentHash";

describe("hashCatalogContent", () => {
    const headers = ["RA", "DEC", "NAME"].map((name, index) => new CARTA.CatalogHeader({columnIndex: index, dataType: index < 2 ? CARTA.ColumnType.Double : CARTA.ColumnType.String, name}));

    function catalogData(ra: number[], dec: number[], name: string[]): Map<number, ProcessedColumnData> {
        return new Map<number, ProcessedColumnData>([
            [0, {dataType: CARTA.ColumnType.Double, data: ra}],
            [1, {dataType: CARTA.ColumnType.Double, data: dec}],
            [2, {dataType: CARTA.ColumnType.String, data: name}]
        ]);
    }

    test("matches for the same rows", () => {
        const first = hashCatalogContent(headers, catalogData([1, 2], [3, 4], ["a", "b"]));
        const second = hashCatalogContent(headers, catalogData([1, 2], [3, 4], ["a", "b"]));

        expect(first).toBe(second);
    });

    test("differs when a query returns as many rows with different values", () => {
        const saved = hashCatalogContent(headers, catalogData([1, 2], [3, 4], ["a", "b"]));
        const requeried = hashCatalogContent(headers, catalogData([1, 2], [3, 4.5], ["a", "b"]));

        expect(requeried).not.toBe(saved);
    });

    test("differs when the rows come back in another order", () => {
        const saved = hashCatalogContent(headers, catalogData([1, 2], [3, 4], ["a", "b"]));
        const requeried = hashCatalogContent(headers, catalogData([2, 1], [4, 3], ["b", "a"]));

        expect(requeried).not.toBe(saved);
    });

    test("differs when a column is added", () => {
        const saved = hashCatalogContent(headers.slice(0, 2), catalogData([1, 2], [3, 4], ["a", "b"]));
        const requeried = hashCatalogContent(headers, catalogData([1, 2], [3, 4], ["a", "b"]));

        expect(requeried).not.toBe(saved);
    });

    test("differs when a query returns the same values under swapped names", () => {
        // Same column indices, same values, two names exchanged. Folding the names in on their own
        // leaves both sides with the same sorted names and the same values, and nothing notices
        // that RA now holds what DEC held.
        const swapped = [new CARTA.CatalogHeader({columnIndex: 0, dataType: CARTA.ColumnType.Double, name: "DEC"}), new CARTA.CatalogHeader({columnIndex: 1, dataType: CARTA.ColumnType.Double, name: "RA"}), headers[2]];

        const saved = hashCatalogContent(headers, catalogData([1, 2], [3, 4], ["a", "b"]));
        const requeried = hashCatalogContent(swapped, catalogData([1, 2], [3, 4], ["a", "b"]));

        expect(requeried).not.toBe(saved);
    });

    test("matches when the same columns come back at other column indices", () => {
        // Which index a column arrived at is not part of what the catalog holds.
        const reordered = [
            new CARTA.CatalogHeader({columnIndex: 2, dataType: CARTA.ColumnType.Double, name: "RA"}),
            new CARTA.CatalogHeader({columnIndex: 0, dataType: CARTA.ColumnType.Double, name: "DEC"}),
            new CARTA.CatalogHeader({columnIndex: 1, dataType: CARTA.ColumnType.String, name: "NAME"})
        ];
        const reorderedData = new Map<number, ProcessedColumnData>([
            [2, {dataType: CARTA.ColumnType.Double, data: [1, 2]}],
            [0, {dataType: CARTA.ColumnType.Double, data: [3, 4]}],
            [1, {dataType: CARTA.ColumnType.String, data: ["a", "b"]}]
        ]);

        const saved = hashCatalogContent(headers, catalogData([1, 2], [3, 4], ["a", "b"]));
        const requeried = hashCatalogContent(reordered, reorderedData);

        expect(requeried).toBe(saved);
    });

    test("tells a value apart from the next one being longer", () => {
        const first = hashCatalogContent(headers, catalogData([1, 2], [3, 4], ["ab", "c"]));
        const second = hashCatalogContent(headers, catalogData([1, 2], [3, 4], ["a", "bc"]));

        expect(first).not.toBe(second);
    });

    test("fingerprints the first rows of some columns, and tells other rows apart", () => {
        const data = catalogData([1, 2, 3], [4, 5, 6], ["a", "b"]);
        const fingerprint = hashCatalogRows(headers, data, ["RA", "DEC"], 2);

        expect(fingerprint).toBeDefined();
        expect(hashCatalogRows(headers, catalogData([1, 2, 9], [4, 5, 9], []), ["DEC", "RA"], 2)).toBe(fingerprint);
        expect(hashCatalogRows(headers, catalogData([2, 1, 3], [5, 4, 6], []), ["RA", "DEC"], 2)).not.toBe(fingerprint);
    });

    test("cannot fingerprint a column that is missing or holds fewer rows", () => {
        const data = catalogData([1, 2, 3], [4, 5, 6], ["a"]);

        expect(hashCatalogRows(headers, data, ["NAME"], 2)).toBeUndefined();
        expect(hashCatalogRows(headers, data, ["Missing"], 1)).toBeUndefined();
        expect(catalogColumnsHolding(headers, data, 2)).toEqual(["DEC", "RA"]);
    });

    test("fingerprints the same rows whether or not a column keeps exact values", () => {
        const ids = [3462352802052894084n, 3462352802052894085n];
        const rounded = catalogData(ids.map(Number), [3, 4], ["a", "b"]);
        const exact = new Map(rounded).set(0, {...rounded.get(0)!, exactData: ids});

        expect(hashCatalogRows(headers, exact, ["RA"], 2)).toBe(hashCatalogRows(headers, rounded, ["RA"], 2));
    });
});
