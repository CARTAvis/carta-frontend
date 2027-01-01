import {rs} from "@rstest/core";
import * as CARTACompute from "carta_computation";
import {CARTA} from "carta-protobuf";

import {CatalogUpdateMode} from "enums";
import {type CatalogRowFilters, StreamingRowSource} from "stores";
import {type ProcessedColumnData} from "utilities";

const FILE_ID = 7;
const DATA_SIZE = 200;
const COLUMNS = [0, 1, 2];
const FLUX_ABOVE_ONE: CatalogRowFilters = {texts: new Map([["FLUX", "> 1"]]), configs: [new CARTA.FilterConfig({columnName: "FLUX", comparisonOperator: CARTA.ComparisonOperator.Greater, value: 1})]};
const NO_FILTERS: CatalogRowFilters = {texts: new Map(), configs: []};

/** The value row `row` of column `column` holds, so where a value lands says which row it came from. */
const ValueAt = (row: number, column: number) => row * 10 + column;

/** A file catalog's rows as it opens: the first 50 of each column. */
function openSource(dataSize = DATA_SIZE): StreamingRowSource {
    const preview = new Map<number, ProcessedColumnData>(COLUMNS.map(column => [column, {dataType: CARTA.ColumnType.Double, data: Array.from({length: Math.min(dataSize, 50)}, (_, row) => ValueAt(row, column))}]));
    return new StreamingRowSource(FILE_ID, dataSize, preview, COLUMNS);
}

/** A request as it goes over the wire. */
function wire(request: CARTA.CatalogFilterRequest | undefined) {
    return request && CARTA.CatalogFilterRequest.toObject(CARTA.CatalogFilterRequest.decode(CARTA.CatalogFilterRequest.encode(request).finish()));
}

/** Answer a request in one response, out of `filterDataSize` rows that pass its filter. */
function respond(source: StreamingRowSource, request: CARTA.CatalogFilterRequest | undefined, filterDataSize = DATA_SIZE) {
    const start = request?.subsetStartIndex ?? 0;
    const count = Math.max(0, Math.min(request?.subsetDataSize ?? 0, filterDataSize - start));
    const columns: {[column: number]: CARTA.ColumnData.$Properties} = {};
    for (const column of request?.columnIndices ?? []) {
        columns[column] = {dataType: CARTA.ColumnType.Double, binaryData: new Uint8Array(new Float64Array(Array.from({length: count}, (_, i) => ValueAt(start + i, column))).buffer)};
    }
    return source.accept(new CARTA.CatalogFilterResponse({fileId: FILE_ID, filterDataSize, requestEndIndex: start + count, subsetDataSize: count, subsetEndIndex: start + count, progress: 1, columns}));
}

/** The rows a column shows, first and last. */
function shownRows(source: StreamingRowSource, column: number) {
    const data = source.data.get(column)?.data as ArrayLike<number> | undefined;
    return source.visibleRowCount ? [data?.[0], data?.[source.visibleRowCount - 1]].map(value => (value === undefined ? undefined : (value - column) / 10)) : [];
}

describe("StreamingRowSource", () => {
    test("keeps the exact IDs when large ones come after small ones", () => {
        const source = new StreamingRowSource(FILE_ID, 4, new Map([[0, {dataType: CARTA.ColumnType.Int64, data: Float64Array.of(3, NaN)}]]), [0]);
        const largeId = BigInt("5853498713190525697");
        const chunk = (id: bigint, end: number) =>
            source.accept(
                new CARTA.CatalogFilterResponse({
                    fileId: FILE_ID,
                    filterDataSize: 4,
                    requestEndIndex: 4,
                    subsetDataSize: 1,
                    subsetEndIndex: end,
                    progress: 1,
                    columns: {0: {dataType: CARTA.ColumnType.Int64, binaryData: new Uint8Array(BigInt64Array.of(id).buffer)}}
                })
            );
        rs.spyOn(CARTACompute, "ConvertInt64Array").mockImplementation(bytes => Float64Array.from(new BigInt64Array(bytes.slice().buffer), Number));

        source.loadMore([0]);
        chunk(largeId, 3);
        chunk(BigInt("5"), 4);

        expect(Array.from(source.data.get(0)?.wholeNumbers ?? [])).toEqual([BigInt("3"), BigInt("0"), largeId, BigInt("5")]);
    });

    test("shows the preview it opened with, and asks for the next chunk from where it ends", () => {
        const source = openSource();
        expect(source.visibleRowCount).toBe(50);

        const request = source.loadMore(COLUMNS);

        expect(wire(request)).toEqual({fileId: FILE_ID, columnIndices: COLUMNS, subsetStartIndex: 50, subsetDataSize: 150});
        expect(source.isLoading).toBe(true);
        expect(source.loadMore(COLUMNS)).toBeUndefined();

        respond(source, request);

        expect(source.isLoading).toBe(false);
        expect(shownRows(source, 1)).toEqual([0, 199]);
    });

    test.each([
        [3, 1000],
        [40, 500],
        [1000, 50]
    ])("asks for fewer rows at once for a table with many columns (%i columns)", (numColumns, numRows) => {
        const source = openSource(100_000);
        const columns = Array.from({length: numColumns}, (_, i) => i);
        const request = source.loadMore(columns);
        expect(request).toMatchObject({subsetStartIndex: 50, subsetDataSize: numRows});
        // The first rows after a filter stay as few as when the catalog opens.
        expect(source.applyFilters(NO_FILTERS, columns).subsetDataSize).toBe(50);
    });

    test("asks for no more rows than the row limit leaves", () => {
        const source = openSource();
        source.setRowLimit(60);

        expect(source.loadMore(COLUMNS)?.subsetDataSize).toBe(10);
    });

    test("shows no more rows than the row limit, also those that it holds already", () => {
        const source = openSource();

        source.setRowLimit(20);
        expect(source.visibleRowCount).toBe(20);

        source.setRowLimit(60);
        expect(source.visibleRowCount).toBe(50);
        expect(source.loadMore(COLUMNS)).toMatchObject({subsetStartIndex: 50, subsetDataSize: 10});
    });

    test("asks for nothing once every row that passes the filter, or the row limit, is in", () => {
        const source = openSource();
        respond(source, source.applyFilters(FLUX_ABOVE_ONE, COLUMNS), 50);

        expect(source.canLoadMore).toBe(false);
        expect(source.loadMore(COLUMNS)).toBeUndefined();
        expect(source.loadForOverlay()).toBeUndefined();
    });

    test("drops its rows to apply filters, and keeps asking with them until they change", () => {
        const source = openSource();

        const applied = source.applyFilters(FLUX_ABOVE_ONE, COLUMNS);
        expect(source.visibleRowCount).toBe(0);
        expect(source.isLoading).toBe(true);
        respond(source, applied, 120);
        const sorted = source.sortBy("RA", CARTA.SortingType.Descending);
        respond(source, sorted, 120);
        const more = source.loadMore(COLUMNS);

        const withFilters = {fileId: FILE_ID, columnIndices: COLUMNS, subsetDataSize: 50, filterConfigs: [{columnName: "FLUX", comparisonOperator: CARTA.ComparisonOperator.Greater, value: 1}]};
        expect([applied, sorted, more].map(wire)).toEqual([
            withFilters,
            {...withFilters, sortColumn: "RA", sortingType: CARTA.SortingType.Descending},
            {...withFilters, sortColumn: "RA", sortingType: CARTA.SortingType.Descending, subsetStartIndex: 50, subsetDataSize: 150}
        ]);
        expect(source.activeQuery.filters.texts).toEqual(new Map([["FLUX", "> 1"]]));
    });

    test("fetches columns for every row loaded so far, keeping the rows shown", () => {
        const source = openSource();
        respond(source, source.loadMore(COLUMNS));

        const request = source.fetchColumns(NO_FILTERS, [0, 1, 2, 3]);
        expect(source.isFetchingColumns).toBe(true);
        expect(source.visibleRowCount).toBe(200);
        respond(source, request);

        expect(wire(request)).toMatchObject({columnIndices: [0, 1, 2, 3], subsetDataSize: 200});
        expect(wire(request)?.subsetStartIndex).toBeUndefined();
        expect(source.isFetchingColumns).toBe(false);
        expect(source.visibleRowCount).toBe(200);
        expect(shownRows(source, 3)).toEqual([0, 199]);
    });

    test("drops the rows when columns are fetched with another filter, or the filter changes meanwhile", () => {
        for (const change of [(source: StreamingRowSource) => source.fetchColumns(FLUX_ABOVE_ONE, COLUMNS), (source: StreamingRowSource) => (source.fetchColumns(NO_FILTERS, COLUMNS), source.applyFilters(FLUX_ABOVE_ONE, COLUMNS))]) {
            const source = openSource();
            const request = change(source);
            expect(source.visibleRowCount).toBe(0);
            expect(source.isFetchingColumns).toBe(false);
            respond(source, request, 10);
            expect(source.visibleRowCount).toBe(10);
            expect(source.data.get(0)?.data?.length).toBe(10);
        }
    });

    test("knows that rows belong to the query before, until they are asked for again", () => {
        const source = openSource();
        source.setActiveQuery(NO_FILTERS, null, null, COLUMNS);
        expect(source.hasRowsOfActiveQuery).toBe(true);
        source.setActiveQuery(FLUX_ABOVE_ONE, null, null, COLUMNS);
        expect(source.hasRowsOfActiveQuery).toBe(false);
        source.restore({columnIndices: COLUMNS, minRows: 0, isForOverlay: false});
        expect(source.hasRowsOfActiveQuery).toBe(true);
        source.reset(COLUMNS);
        expect(source.hasRowsOfActiveQuery).toBe(true);
    });

    test("keeps fetching columns after a send that failed, until a final response comes", () => {
        const source = openSource();
        source.fetchColumns(NO_FILTERS, COLUMNS);

        source.abandon();

        expect(source.isLoading).toBe(false);
        expect(source.isFetchingColumns).toBe(true);
    });

    test("asks for every row up to the row limit for an overlay, and no table chunk after it", () => {
        const source = openSource();

        const request = source.loadForOverlay();
        expect(source.isStreaming).toBe(true);
        expect(source.isLoading).toBe(false);
        respond(source, request);

        expect(wire(request)).toMatchObject({subsetStartIndex: 50, subsetDataSize: 150});
        expect(source.mode).toBe(CatalogUpdateMode.ViewUpdate);
        expect(source.isStreaming).toBe(false);
        expect(source.visibleRowCount).toBe(200);
    });

    test("asks again from the first row for an overlay when told to", () => {
        const source = openSource();

        const request = source.loadForOverlay(true);

        expect(request).toMatchObject({subsetStartIndex: 0, subsetDataSize: DATA_SIZE});
        expect(source.visibleRowCount).toBe(0);
        expect(source.mode).toBe(CatalogUpdateMode.ViewUpdate);
        expect(source.isLoading && source.isStreaming).toBe(true);
    });

    test("marks rows as wanted for an overlay even when it holds them all", () => {
        const source = openSource(30);

        expect(source.loadForOverlay()).toBeUndefined();
        expect(source.mode).toBe(CatalogUpdateMode.ViewUpdate);
        expect(source.isLoadingForOverlay).toBe(true);
    });

    test("restores from the first row, asking for at least as many rows as it is told", () => {
        const source = openSource();
        source.setActiveQuery(FLUX_ABOVE_ONE, "RA", CARTA.SortingType.Descending, COLUMNS);

        const request = source.restore({columnIndices: [0, 1, 2, 3], minRows: 120, isForOverlay: false});

        expect(wire(request)).toMatchObject({columnIndices: [0, 1, 2, 3], subsetDataSize: 120, sortColumn: "RA", filterConfigs: [{columnName: "FLUX"}]});
        expect(source.visibleRowCount).toBe(0);
        expect(source.isLoading && source.isStreaming).toBe(true);
        expect(source.isLoadingForOverlay).toBe(false);
        // Rows for an overlay are every row up to the row limit, which is more than that.
        expect(source.restore({columnIndices: COLUMNS, minRows: 120, isForOverlay: true})?.subsetDataSize).toBe(DATA_SIZE);
    });

    test("resets to the first rows with nothing applied, sized by the row limit it had", () => {
        const source = openSource();
        respond(source, source.applyFilters(FLUX_ABOVE_ONE, COLUMNS), 120);
        source.setRowLimit(30);

        const request = source.reset(COLUMNS);

        expect(wire(request)).toEqual({fileId: FILE_ID, columnIndices: COLUMNS, subsetDataSize: 30});
        expect(source.rowLimit).toBe(DATA_SIZE);
        expect(source.activeQuery).toEqual({filters: NO_FILTERS, sortColumn: null, sortingType: null});
        expect(source.filteredRowCount).toBeUndefined();
        expect(source.isLoading).toBe(false);
    });

    test("places each chunk at the rows it holds", () => {
        const source = openSource();
        source.applyFilters(FLUX_ABOVE_ONE, COLUMNS);

        respond(source, {subsetStartIndex: 0, subsetDataSize: 50, columnIndices: COLUMNS} as CARTA.CatalogFilterRequest, 120);
        respond(source, {subsetStartIndex: 50, subsetDataSize: 50, columnIndices: COLUMNS} as CARTA.CatalogFilterRequest, 120);

        expect(source.loadedRowCount).toBe(100);
        expect(source.filteredRowCount).toBe(120);
        expect(shownRows(source, 2)).toEqual([0, 99]);
    });

    test("keeps the missing values of integers and logical values in a part that starts at any row", () => {
        // No value of the first 50 rows is missing, so the integers of the preview are an Int32Array
        const source = new StreamingRowSource(
            FILE_ID,
            60,
            new Map<number, ProcessedColumnData>([
                [0, {dataType: CARTA.ColumnType.Int32, data: new Int32Array(50).fill(1)}],
                [1, {dataType: CARTA.ColumnType.Bool, data: new Array<boolean>(50).fill(true)}]
            ]),
            [0, 1]
        );
        source.loadMore([0, 1]);
        const respondWith = (start: number, count: number, progress: number, missingBits: Uint8Array) =>
            source.accept(
                new CARTA.CatalogFilterResponse({
                    fileId: FILE_ID,
                    filterDataSize: 60,
                    requestEndIndex: 60,
                    subsetDataSize: count,
                    subsetEndIndex: start + count,
                    progress,
                    columns: {
                        0: {dataType: CARTA.ColumnType.Int32, binaryData: new Uint8Array(new Int32Array(count).fill(2).buffer), missingBits},
                        1: {dataType: CARTA.ColumnType.Bool, binaryData: new Uint8Array(count), missingBits}
                    }
                })
            );
        respondWith(50, 3, 0.5, Uint8Array.of(0b001));
        respondWith(53, 7, 1, Uint8Array.of(0b100));

        const rowsOf = (column: number) => Array.from(source.data.get(column)?.data as ArrayLike<unknown>).slice(49);
        expect(rowsOf(0)).toEqual([1, NaN, 2, 2, 2, 2, NaN, 2, 2, 2, 2]);
        expect(rowsOf(1)).toEqual([true, undefined, false, false, false, false, undefined, false, false, false, false]);
    });

    test("asks for the order of the file after the sorting is turned off", () => {
        const source = openSource();
        respond(source, source.sortBy("RA", CARTA.SortingType.Ascending));
        expect(wire(source.sortBy("RA", null))).toEqual({fileId: FILE_ID, columnIndices: COLUMNS, subsetDataSize: 50});
    });
});
