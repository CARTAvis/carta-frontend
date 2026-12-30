import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {observable, runInAction} from "mobx";
import {Subject} from "rxjs";

import {CatalogType, ConnectionStatus, PreferenceKeys} from "enums";
import {AppStore, CatalogOnlineQueryProfileStore, CatalogProfileStore, CatalogStore, PreferenceStore, ScriptingStore} from "stores";
import {type ProcessedColumnData} from "utilities";

const CATALOG_ID = 41_001;
const IMAGE_ID = 10;
const ROWS = 200;

const COLUMNS = [
    {name: "ID", dataType: CARTA.ColumnType.Int64, units: ""},
    {name: "FLUX", dataType: CARTA.ColumnType.Double, units: "Jy"},
    {name: "NAME", dataType: CARTA.ColumnType.String, units: ""},
    {name: "GOOD", dataType: CARTA.ColumnType.Bool, units: ""},
    {name: "SPECTRUM", dataType: CARTA.ColumnType.UnsupportedType, units: ""}
];
const HEADERS = COLUMNS.map((column, columnIndex) => new CARTA.CatalogHeader({...column, columnIndex}));

/** An ID that a number cannot hold exactly. */
const BIG_ID = 2n ** 53n + 1n;

/** Lets the promises settle, and returns what a script then reads about a job. */
async function settle(store: ScriptingStore, jobId: number) {
    await new Promise(resolve => setTimeout(resolve));
    return store.getJob(jobId);
}

type FilterRequest = CARTA.CatalogFilterRequest.$Properties;

describe("catalog data jobs", () => {
    const catalogStore = CatalogStore.Instance;
    let displayedColumnsOriginally: number;

    beforeAll(() => {
        displayedColumnsOriginally = PreferenceStore.Instance.catalogDisplayedColumnSize;
        // GOOD is hidden to begin with.
        PreferenceStore.Instance.setPreference(PreferenceKeys.CATALOG_DISPLAYED_COLUMN_SIZE, 3);
    });

    afterAll(() => {
        PreferenceStore.Instance.setPreference(PreferenceKeys.CATALOG_DISPLAYED_COLUMN_SIZE, displayedColumnsOriginally);
    });

    afterEach(() => {
        catalogStore.resetRequests("test cleanup");
        rs.restoreAllMocks();
        catalogStore.catalogProfileStores.clear();
        catalogStore.catalogDisplayStores.forEach(displayStore => displayStore.dispose());
        catalogStore.catalogDisplayStores.clear();
    });

    function createSession(profileStore: CatalogProfileStore | CatalogOnlineQueryProfileStore) {
        const frame = {frameInfo: {fileId: IMAGE_ID}, isValidWcs: false, wcsInfo: 0};
        const state = observable({frames: [frame] as unknown[], isLoadingWorkspace: false, connectionStatus: ConnectionStatus.ACTIVE}, {frames: observable.shallow});
        catalogStore.catalogProfileStores.set(CATALOG_ID, profileStore);
        catalogStore.getOrCreateCatalogDisplayStore(CATALOG_ID);
        rs.spyOn(catalogStore, "frameOf").mockImplementation(id => (id === CATALOG_ID ? frame : undefined) as never);

        const sent: {requestId: number; payload: FilterRequest}[] = [];
        const send = rs.spyOn(AppStore.Instance.backendService, "setCatalogFilterRequest").mockImplementation(filter => {
            sent.push({requestId: 100 + sent.length, payload: CARTA.CatalogFilterRequest.toObject(CARTA.CatalogFilterRequest.decode(CARTA.CatalogFilterRequest.encode(filter).finish()))});
            return sent[sent.length - 1].requestId;
        });
        const catalogStream = new Subject<{requestId: number; message: CARTA.CatalogFilterResponse}>();
        const subscription = catalogStream.subscribe(catalogStore.handleFilterStream);
        const appStore = {
            catalogStore,
            get frames() {
                return state.frames;
            },
            get isLoadingWorkspace() {
                return state.isLoadingWorkspace;
            },
            backendService: {
                catalogStream,
                setCatalogFilterRequest: (filter: CARTA.CatalogFilterRequest) => AppStore.Instance.backendService.setCatalogFilterRequest(filter),
                get connectionStatus() {
                    return state.connectionStatus;
                }
            }
        };

        /** Answers a request with its rows from `from` up to `to`, out of `matching` rows that pass the filter. */
        const respond = (
            request = sent[sent.length - 1],
            {matching = ROWS, from = request.payload.subsetStartIndex ?? 0, to = Math.min(matching, (request.payload.subsetStartIndex ?? 0) + (request.payload.subsetDataSize ?? 0)), progress = 1} = {}
        ) => {
            const rows = Array.from({length: Math.max(0, to - from)}, (_, i) => from + i);
            const columns: Record<number, CARTA.ColumnData.$Properties> = {};
            for (const index of request.payload.columnIndices ?? []) {
                const {dataType} = COLUMNS[index];
                if (dataType === CARTA.ColumnType.Int64) {
                    columns[index] = {dataType, binaryData: new Uint8Array(new BigInt64Array(rows.map(row => (row === 1 ? BIG_ID : BigInt(row)))).buffer)};
                } else if (dataType === CARTA.ColumnType.Double) {
                    columns[index] = {dataType, binaryData: new Uint8Array(new Float64Array(rows.map(row => (row === 2 ? NaN : row / 2))).buffer)};
                } else if (dataType === CARTA.ColumnType.String) {
                    columns[index] = {dataType, stringData: rows.map(row => `S${row}`)};
                } else {
                    columns[index] = {dataType, binaryData: new Uint8Array(rows.map(row => row % 2))};
                }
            }
            catalogStream.next({
                requestId: request.requestId,
                message: new CARTA.CatalogFilterResponse({fileId: CATALOG_ID, columns, filterDataSize: matching, requestEndIndex: to, subsetDataSize: rows.length, subsetEndIndex: to, progress})
            });
        };
        return {store: new ScriptingStore(appStore as unknown as AppStore), state, sent, send, respond, profileStore, subscription};
    }

    function openFileCatalog() {
        const preview = new Map<number, ProcessedColumnData>(COLUMNS.map(({dataType}, column) => [column, {dataType, data: Array.from({length: 50}, (_, row) => row)} as ProcessedColumnData]));
        return createSession(new CatalogProfileStore({dataSize: ROWS, directory: "", fileId: CATALOG_ID, fileInfo: new CARTA.CatalogFileInfo({name: "sources.vot"})}, HEADERS, preview, CatalogType.FILE));
    }

    function openOnlineCatalog() {
        const data = new Map<number, ProcessedColumnData>([
            [0, {dataType: CARTA.ColumnType.Int64, data: [10, 11, 12, 13, 14]}],
            [1, {dataType: CARTA.ColumnType.Double, data: [3, 1, 4, 2, 5]}],
            [2, {dataType: CARTA.ColumnType.String, data: ["a", "ab", "abc", "b", "c"]}],
            [3, {dataType: CARTA.ColumnType.Bool, data: [true, false, true, false, true]}]
        ]);
        return createSession(new CatalogOnlineQueryProfileStore({dataSize: 5, directory: "", fileId: CATALOG_ID, fileInfo: new CARTA.CatalogFileInfo({name: "vizier"})}, HEADERS, data, CatalogType.VIZIER));
    }

    describe("describeCatalog", () => {
        test("tell the columns and rows of a catalog without a widget", () => {
            const {store} = openFileCatalog();
            expect(store.describeCatalog(CATALOG_ID)).toEqual({
                catalogId: CATALOG_ID,
                fileId: IMAGE_ID,
                name: "sources.vot",
                rows: ROWS,
                filteredRows: ROWS,
                filters: {},
                columns: [
                    {name: "ID", type: "int64", unit: ""},
                    {name: "FLUX", type: "double", unit: "Jy"},
                    {name: "NAME", type: "string", unit: ""},
                    {name: "GOOD", type: "bool", unit: ""},
                    {name: "SPECTRUM", type: "unsupported", unit: ""}
                ]
            });
        });

        test("refuse a catalog that is not open", () => {
            const {store} = openFileCatalog();
            expect(() => store.describeCatalog(7)).toThrow(expect.objectContaining({code: "catalog_not_open"}));
        });
    });

    describe("startCatalogFilter", () => {
        test("filter a catalog from a file and tell how many rows pass", async () => {
            const {store, sent, respond, profileStore} = openFileCatalog();
            const {id: jobId} = await store.startCatalogFilter(CATALOG_ID, {FLUX: "> 1", NAME: "S"});
            expect(store.describeCatalog(CATALOG_ID).filteredRows).toBeNull();
            expect(sent).toHaveLength(1);
            expect(sent[0].payload.filterConfigs).toEqual([expect.objectContaining({columnName: "FLUX", comparisonOperator: CARTA.ComparisonOperator.Greater, value: 1}), expect.objectContaining({columnName: "NAME", subString: "S"})]);
            respond(undefined, {matching: 120});

            const state = await settle(store, jobId);
            expect(state).toMatchObject({status: "done", result: {catalogId: CATALOG_ID, rows: ROWS, filteredRows: 120}});
            expect(store.describeCatalog(CATALOG_ID)).toMatchObject({filteredRows: 120, filters: {FLUX: "> 1", NAME: "S"}});
            expect(profileStore.getColumnHeader("FLUX")).toBeDefined();
        });

        test("replace the earlier filters, and show every row for an empty object", async () => {
            const {store, sent, respond} = openFileCatalog();
            await store.startCatalogFilter(CATALOG_ID, {FLUX: "> 1"});
            respond(undefined, {matching: 120});
            await store.startCatalogFilter(CATALOG_ID, {NAME: "S"});
            respond(undefined, {matching: 20});
            expect(sent[1].payload.filterConfigs).toEqual([expect.objectContaining({columnName: "NAME"})]);
            const {id: jobId} = await store.startCatalogFilter(CATALOG_ID, {});
            expect(sent[2].payload.filterConfigs ?? []).toEqual([]);
            respond();
            expect(await settle(store, jobId)).toMatchObject({status: "done", result: {filteredRows: ROWS}});
        });

        test("show a hidden column that is filtered", async () => {
            const {store, sent, respond, profileStore} = openFileCatalog();
            expect(profileStore.catalogControlHeader.get("GOOD")?.display).toBe(false);
            await store.startCatalogFilter(CATALOG_ID, {GOOD: "true"});
            respond();
            expect(profileStore.catalogControlHeader.get("GOOD")?.display).toBe(true);
            expect(sent[0].payload.filterConfigs).toEqual([expect.objectContaining({columnName: "GOOD", value: 1})]);
        });

        test.each([
            ["an unknown column", {NOPE: "1"}],
            ["a column of an unsupported type", {SPECTRUM: "1"}],
            ["a number filter that is not one", {FLUX: "bright"}],
            ["a truth filter that is not one", {GOOD: "maybe"}],
            ["an empty text", {NAME: ""}],
            ["a text that is not a string", {FLUX: 5 as unknown as string}]
        ])("refuse %s and keep the filters", (_name, filters) => {
            const {store, sent, profileStore} = openFileCatalog();
            expect(() => store.startCatalogFilter(CATALOG_ID, {ID: "> 1", ...filters})).toThrow(expect.objectContaining({code: "invalid_settings"}));
            expect(sent).toHaveLength(0);
            expect(profileStore.hasFilter).toBe(false);
        });

        test("refuse a filter while rows load, and fail when another request takes over", async () => {
            const {store, respond} = openFileCatalog();
            const {id: jobId} = await store.startCatalogFilter(CATALOG_ID, {FLUX: "> 1"});
            expect(() => store.startCatalogFilter(CATALOG_ID, {})).toThrow(expect.objectContaining({code: "catalog_busy"}));
            expect(() => store.startCatalogRows(CATALOG_ID, {columns: ["ID"]})).toThrow(expect.objectContaining({code: "catalog_busy"}));
            catalogStore.requestSortedRows(CATALOG_ID, "FLUX", CARTA.SortingType.Descending);
            expect(await settle(store, jobId)).toMatchObject({status: "failed", code: "catalog_changed"});
            respond();
        });

        test("fail when the image closes", async () => {
            const {store, state} = openFileCatalog();
            const {id: jobId} = await store.startCatalogFilter(CATALOG_ID, {FLUX: "> 1"});
            runInAction(() => (state.frames = []));
            expect((await settle(store, jobId)).status).toBe("failed");
        });

        test("fail when the catalog closes", async () => {
            const {store} = openFileCatalog();
            const {id: jobId} = await store.startCatalogFilter(CATALOG_ID, {FLUX: "> 1"});
            runInAction(() => catalogStore.catalogProfileStores.delete(CATALOG_ID));
            expect(await settle(store, jobId)).toMatchObject({status: "failed", code: "catalog_closed"});
        });

        test("filter an online catalog at once, and loosen the filter again", async () => {
            const {store, sent, profileStore} = openOnlineCatalog();
            runInAction(() => profileStore.rows.sortBy("FLUX", CARTA.SortingType.Ascending));
            const first = await store.startCatalogFilter(CATALOG_ID, {NAME: "ab"});
            expect(await settle(store, first.id)).toMatchObject({status: "done", result: {rows: 5, filteredRows: 2}});
            const second = await store.startCatalogFilter(CATALOG_ID, {});
            expect(await settle(store, second.id)).toMatchObject({status: "done", result: {filteredRows: 5}});
            expect(profileStore.rows.tableOrder).toEqual([1, 3, 0, 2, 4]);
            expect(sent).toHaveLength(0);
        });
    });

    describe("startCatalogRows", () => {
        test("read rows from the backend without a change to the table", async () => {
            const {store, sent, respond, profileStore} = openFileCatalog();
            const before = {loaded: profileStore.rows.loadedRowCount, visible: profileStore.rows.visibleRowCount};
            const {id: jobId} = await store.startCatalogRows(CATALOG_ID, {columns: ["ID", "FLUX", "NAME", "GOOD"], count: 4});
            expect(sent[0].payload).toMatchObject({columnIndices: [0, 1, 2, 3], subsetDataSize: 4});
            // The rows come in two parts.
            respond(undefined, {from: 0, to: 2, progress: 0.5});
            expect(store.getJob(jobId).status).toBe("running");
            respond(undefined, {from: 2, to: 4});

            const state = await settle(store, jobId);
            expect(state).toMatchObject({
                status: "done",
                result: {
                    start: 0,
                    count: 4,
                    total: ROWS,
                    rowIndices: [0, 1, 2, 3],
                    columns: {ID: [0, "9007199254740993", 2, 3], FLUX: [0, 0.5, null, 1.5], NAME: ["S0", "S1", "S2", "S3"], GOOD: [false, true, false, true]}
                }
            });
            expect(JSON.parse(JSON.stringify(state))).toEqual(state);
            expect({loaded: profileStore.rows.loadedRowCount, visible: profileStore.rows.visibleRowCount}).toEqual(before);
        });

        test("read rows with the filter and the order of the table", async () => {
            const {store, sent, respond} = openFileCatalog();
            await store.startCatalogFilter(CATALOG_ID, {FLUX: "> 1"});
            respond(undefined, {matching: 120});
            catalogStore.requestSortedRows(CATALOG_ID, "FLUX", CARTA.SortingType.Descending);
            respond(undefined, {matching: 120});
            const {id: jobId} = await store.startCatalogRows(CATALOG_ID, {columns: ["NAME"], start: 115, count: 50});
            expect(sent[2].payload).toMatchObject({subsetStartIndex: 115, subsetDataSize: 5, sortColumn: "FLUX", sortingType: CARTA.SortingType.Descending, filterConfigs: [{columnName: "FLUX"}]});
            respond(undefined, {matching: 120});
            expect(await settle(store, jobId)).toMatchObject({result: {count: 5, total: 120, rowIndices: [115, 116, 117, 118, 119]}});
        });

        test("read only the selected rows", async () => {
            const {store, sent, respond, profileStore} = openFileCatalog();
            runInAction(() => (profileStore.selectedPointIndices = [9, 4, 6]));
            const {id: jobId} = await store.startCatalogRows(CATALOG_ID, {columns: ["NAME"], selectedOnly: true});
            expect(sent[0].payload).toMatchObject({subsetStartIndex: 4, subsetDataSize: 6});
            respond();
            expect(await settle(store, jobId)).toMatchObject({result: {count: 3, total: 3, rowIndices: [4, 6, 9], columns: {NAME: ["S4", "S6", "S9"]}}});
        });

        test("end at once without a request when there is no row to read", async () => {
            const {store, sent} = openFileCatalog();
            const past = await store.startCatalogRows(CATALOG_ID, {columns: ["NAME"], start: ROWS});
            expect(past).toMatchObject({status: "done", result: {count: 0, total: ROWS, columns: {NAME: []}}});
            const selected = await store.startCatalogRows(CATALOG_ID, {columns: ["NAME"], selectedOnly: true});
            expect(selected).toMatchObject({status: "done", result: {count: 0, total: 0}});
            expect(sent).toHaveLength(0);
        });

        test("read the rows of an online catalog in the order of the table", async () => {
            const {store, sent, profileStore} = openOnlineCatalog();
            await store.startCatalogFilter(CATALOG_ID, {FLUX: ">= 2"});
            runInAction(() => profileStore.rows.sortBy("FLUX", CARTA.SortingType.Descending));
            const state = await store.startCatalogRows(CATALOG_ID, {columns: ["NAME", "GOOD"], start: 1, count: 2});
            expect(state).toMatchObject({status: "done", result: {total: 4, rowIndices: [1, 2], columns: {NAME: ["abc", "a"], GOOD: [true, true]}}});
            expect(sent).toHaveLength(0);
        });

        test("drop the rows of a cancelled job", async () => {
            const {store, respond} = openFileCatalog();
            const {id: jobId} = await store.startCatalogRows(CATALOG_ID, {columns: ["NAME"]});
            store.cancelJob(jobId);
            respond();
            expect(store.getJob(jobId)).toMatchObject({status: "cancelled", result: null});
        });

        test("fail when the request cannot be sent or rows are missing", async () => {
            const {store, send, respond} = openFileCatalog();
            const {id: jobId} = await store.startCatalogRows(CATALOG_ID, {columns: ["NAME"], count: 10});
            respond(undefined, {to: 5});
            expect(await settle(store, jobId)).toMatchObject({status: "failed", error: "the backend did not send all rows"});
            send.mockReturnValue(false);
            expect(await store.startCatalogRows(CATALOG_ID, {columns: ["NAME"]})).toMatchObject({status: "failed"});
        });

        test.each([
            ["no columns", {columns: []}],
            ["an unknown column", {columns: ["NOPE"]}],
            ["a column of an unsupported type", {columns: ["SPECTRUM"]}],
            ["a negative start", {columns: ["ID"], start: -1}],
            ["a count of 0", {columns: ["ID"], count: 0}],
            ["too many rows", {columns: ["ID"], count: 10001}]
        ])("refuse %s", (_name, settings) => {
            const {store, sent} = openFileCatalog();
            expect(() => store.startCatalogRows(CATALOG_ID, settings)).toThrow(expect.objectContaining({code: "invalid_settings"}));
            expect(sent).toHaveLength(0);
        });
    });
});
