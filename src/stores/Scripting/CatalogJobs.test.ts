import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {observable, runInAction} from "mobx";

import {CatalogOverlayShape, CatalogSystemType, ConnectionStatus, PreferenceKeys, RadiusUnits, WorkspaceItemKind} from "enums";
import {BackendService, CatalogApiService, CatalogWebGLService, RequestError} from "services";
import {AppStore, CatalogStore, PreferenceStore, ScriptingStore, takeCatalogToSave, WidgetsStore, WorkspaceIdRegistry} from "stores";

/** A column of doubles as the backend sends it. */
function doubleColumn(values: number[]): CARTA.ColumnData.$Properties {
    return {dataType: CARTA.ColumnType.Double, binaryData: new Uint8Array(new Float64Array(values).buffer)};
}

const HEADERS = [
    new CARTA.CatalogHeader({name: "RA", dataType: CARTA.ColumnType.Double, units: "deg", columnIndex: 0, description: "Right ascension"}),
    new CARTA.CatalogHeader({name: "DEC", dataType: CARTA.ColumnType.Double, units: "deg", columnIndex: 1}),
    new CARTA.CatalogHeader({name: "FLUX", dataType: CARTA.ColumnType.Double, units: "mJy", columnIndex: 2})
];

/** Returns the error that a call throws. */
function errorOf(call: () => unknown): unknown {
    try {
        call();
    } catch (err) {
        return err;
    }
    return undefined;
}

function createSession() {
    const frame = {frameInfo: {fileId: 3}, isValidWcs: false, wcsInfo: 0};
    const state = observable({connectionStatus: ConnectionStatus.ACTIVE});
    const backendService = {
        get connectionStatus() {
            return state.connectionStatus;
        },
        loadCatalogFile: rs.fn().mockResolvedValue({
            dataSize: 4,
            fileInfo: {name: "stars.xml", coosys: [{system: "ICRS"}]},
            headers: HEADERS,
            previewData: {0: doubleColumn([1, 2, 3, 4]), 1: doubleColumn([5, 6, 7, 8]), 2: doubleColumn([9, 10, 11, 12])}
        }),
        closeCatalogFile: rs.fn().mockReturnValue(true)
    };
    const appStore = {frames: [frame], isLoadingWorkspace: false, isImageAvailable: () => true, backendService, catalogStore: CatalogStore.Instance, layoutStore: {}, widgetsStore: WidgetsStore.Instance} as unknown as AppStore;
    rs.spyOn(AppStore.Instance, "getFrame").mockImplementation(((fileId: number) => (fileId === 3 ? frame : undefined)) as never);
    // The tests have no WebGL context for the overlay textures.
    rs.spyOn(CatalogWebGLService.Instance, "clearTexture").mockImplementation(() => {});
    rs.spyOn(AppStore.Instance, "backendService", "get").mockReturnValue(backendService as never);
    return {store: new ScriptingStore(appStore), backendService, state, frame};
}

describe("catalog scripting", () => {
    const catalogStore = CatalogStore.Instance;
    let shouldAutoSelectOriginally: boolean;

    beforeAll(() => {
        shouldAutoSelectOriginally = PreferenceStore.Instance.shouldAutoSelectImageOverlayCoordinateColumns;
        PreferenceStore.Instance.setPreference(PreferenceKeys.CATALOG_AUTO_SELECT_IMAGE_OVERLAY_COLUMNS, false);
    });

    afterAll(() => {
        PreferenceStore.Instance.setPreference(PreferenceKeys.CATALOG_AUTO_SELECT_IMAGE_OVERLAY_COLUMNS, shouldAutoSelectOriginally);
    });

    beforeEach(() => {
        rs.restoreAllMocks();
        catalogStore.catalogProfileStores.clear();
        catalogStore.catalogGLData.clear();
        catalogStore.catalogCounts.clear();
        WorkspaceIdRegistry.Instance.clear(WorkspaceItemKind.Catalog);
        catalogStore.catalogDisplayStores.forEach(displayStore => displayStore.dispose());
        catalogStore.catalogDisplayStores.clear();
    });

    async function loadCatalog(store: ScriptingStore) {
        const job = await store.startLoadCatalog(3, {directory: "cat", filename: " stars.xml "}, {waitMs: 1000});
        expect(job.status).toBe("done");
        return (job.result as {catalogId: number}).catalogId;
    }

    test("load a catalog without a catalog widget, and describe its columns", async () => {
        const {store, backendService} = createSession();
        const createWidget = rs.spyOn(WidgetsStore.Instance, "createFloatingCatalogWidget");

        const job = await store.startLoadCatalog(3, {directory: "cat", filename: " stars.xml "}, {waitMs: 1000});

        expect(backendService.loadCatalogFile).toHaveBeenCalledWith("cat", "stars.xml", 1, 50);
        expect(createWidget).not.toHaveBeenCalled();
        expect(job).toEqual(expect.objectContaining({kind: "catalogLoad", status: "done", settings: {fileId: 3, directory: "cat", filename: "stars.xml"}}));
        expect(job.result).toEqual(
            expect.objectContaining({
                catalogId: 1,
                imageFileId: 3,
                type: "file",
                name: "stars.xml",
                directory: "cat",
                numRows: 4,
                columns: [
                    {name: "RA", type: "Double", unit: "deg", description: "Right ascension"},
                    {name: "DEC", type: "Double", unit: "deg", description: ""},
                    {name: "FLUX", type: "Double", unit: "mJy", description: ""}
                ],
                coordinateSystem: "ICRS",
                overlay: null,
                filters: {}
            })
        );
        expect(JSON.parse(JSON.stringify(job))).toEqual(job);
        expect(store.listCatalogs(3).map(catalog => catalog.catalogId)).toEqual([1]);
        expect(store.listCatalogs(4)).toEqual([]);
    });

    describe("tables of scripts", () => {
        const table = {
            name: " My sources ",
            system: "FK5",
            columns: [
                {name: "ID", type: "integer" as const, values: ["4295806720038400001", 2, 3, 4]},
                {name: "FLUX", type: "number" as const, unit: "mJy", values: [4, 1, null, 3]}
            ]
        };

        test("add a table without a file or a widget, and read its rows", async () => {
            const {store, backendService} = createSession();
            const createWidget = rs.spyOn(WidgetsStore.Instance, "createFloatingCatalogWidget");
            const catalog = await store.addCatalogTable(3, table);
            expect(catalog).toMatchObject({imageFileId: 3, type: "table", name: "My sources", numRows: 4, coordinateSystem: "FK5"});
            expect(backendService.loadCatalogFile).not.toHaveBeenCalled();
            expect(createWidget).not.toHaveBeenCalled();
            expect(await store.getCatalogRows(catalog.catalogId)).toEqual({
                rows: [0, 1, 2, 3],
                numRows: 4,
                columns: [
                    {name: "ID", type: "Int64", values: ["4295806720038400001", 2, 3, 4]},
                    {name: "FLUX", type: "Double", values: [4, 1, null, 3]}
                ]
            });
            expect(await store.getCatalogRows(catalog.catalogId, {columns: ["FLUX"], start: 1, maxRows: 2})).toEqual({rows: [1, 2], numRows: 4, columns: [{name: "FLUX", type: "Double", values: [1, null]}]});
        });

        test("select rows by their first number, also when the table is filtered and sorted", async () => {
            const {store} = createSession();
            const {catalogId} = await store.addCatalogTable(3, table);
            const profileStore = catalogStore.catalogProfileStores.get(catalogId)!;
            profileStore.setColumnFilter(">=3", "FLUX");
            profileStore.rows.applyFilters(profileStore.getTableFilters(), profileStore.columnIndices);
            profileStore.rows.sortBy("FLUX", CARTA.SortingType.Ascending);
            expect(await store.getCatalogRows(catalogId, {columns: ["FLUX"]})).toMatchObject({rows: [3, 0], columns: [{values: [3, 4]}]});

            store.selectCatalogRows(catalogId, [0]);
            expect(profileStore.selectedPointIndices).toEqual([1]);
            expect(await store.getCatalogRows(catalogId, {isSelectedOnly: true})).toMatchObject({rows: [0], numRows: 1, columns: [{values: ["4295806720038400001"]}, {values: [4]}]});
            expect(errorOf(() => store.selectCatalogRows(catalogId, [0, 1]))).toMatchObject({reason: "invalid_settings", parameter: "rows[1]"});
            expect(profileStore.selectedPointIndices).toEqual([1]);
            store.selectCatalogRows(catalogId, []);
            expect((await store.getCatalogRows(catalogId, {isSelectedOnly: true})).rows).toEqual([]);
        });

        test("are saved on the server with the chosen rows, also when the table is filtered and sorted", async () => {
            const {store, backendService} = createSession();
            const saveCatalogFile = rs.spyOn(BackendService.Instance, "saveCatalogFile").mockResolvedValue({});
            const {catalogId} = await store.addCatalogTable(3, table);
            const profileStore = catalogStore.catalogProfileStores.get(catalogId)!;
            const savedIds = () => {
                const contents = new TextDecoder().decode(saveCatalogFile.mock.calls.at(-1)![3]);
                return Array.from(contents.matchAll(/<TR><TD>(\d+)</g), match => match[1]);
            };
            profileStore.setColumnFilter(">=3", "FLUX");
            profileStore.rows.applyFilters(profileStore.getTableFilters(), profileStore.columnIndices);
            profileStore.rows.sortBy("FLUX", CARTA.SortingType.Ascending);
            store.selectCatalogRows(catalogId, [3]);

            expect(await store.saveCatalog(catalogId, {directory: "a", filename: "b.vot"})).toEqual({numRows: 4});
            expect(saveCatalogFile).toHaveBeenCalledWith("a", "b.vot", CARTA.CatalogFileType.VOTable, expect.anything(), false);
            expect(savedIds()).toEqual(["4295806720038400001", "2", "3", "4"]);
            await store.saveCatalog(catalogId, {filename: "b.XML", rows: "filtered", canOverwrite: true});
            expect(saveCatalogFile.mock.calls.at(-1)![4]).toBe(true);
            expect(savedIds()).toEqual(["4295806720038400001", "4"]);
            await store.saveCatalog(catalogId, {filename: "b.vot", rows: "selected"});
            expect(savedIds()).toEqual(["4"]);
            await store.saveCatalog(catalogId, {filename: "b.vot", rows: [2, 1, 2]});
            expect(savedIds()).toEqual(["2", "3"]);

            // The rows do not change after they are taken.
            const taken = takeCatalogToSave(catalogId, "selected")!;
            store.selectCatalogRows(catalogId, []);
            expect(taken.numRows).toBe(1);

            saveCatalogFile.mockRejectedValueOnce(new RequestError("It exists.", CARTA.ErrorCode.ERROR_FILE_EXISTS));
            await expect(store.saveCatalog(catalogId, {filename: "b.vot"})).rejects.toMatchObject({reason: "file_exists", parameter: "settings.filename"});
            await expect(store.saveCatalog(catalogId, {filename: "b.fits"})).rejects.toMatchObject({reason: "invalid_settings", parameter: "settings.filename"});
            await expect(store.saveCatalog(catalogId, {filename: "a/b.vot"})).rejects.toMatchObject({parameter: "settings.filename"});
            await expect(store.saveCatalog(catalogId, {filename: "b.vot", rows: [4]})).rejects.toMatchObject({parameter: "settings.rows"});
            await expect(store.saveCatalog(catalogId, {filename: "b.vot", rows: "selected"})).rejects.toMatchObject({parameter: "settings.rows"});

            backendService.loadCatalogFile.mockClear();
            const fromFile = await loadCatalog(store);
            await expect(store.saveCatalog(fromFile, {filename: "b.vot"})).rejects.toMatchObject({reason: "unsupported_catalog"});
        });

        test("refuse a table, rows and plots that are not valid", async () => {
            const {store} = createSession();
            await expect(store.addCatalogTable(9, table)).rejects.toMatchObject({reason: "image_not_open"});
            await expect(store.addCatalogTable(3, {...table, name: ""})).rejects.toMatchObject({parameter: "settings.name"});
            await expect(store.addCatalogTable(3, {...table, system: "x"})).rejects.toMatchObject({parameter: "settings.system"});
            await expect(store.addCatalogTable(3, {...table, columns: []})).rejects.toMatchObject({reason: "invalid_settings", parameter: "settings.columns"});
            expect(catalogStore.catalogProfileStores.size).toBe(0);
            const {catalogId} = await store.addCatalogTable(3, {...table, columns: [...table.columns, {name: "Name", type: "string", values: ["a", "b", "c", "d"]}]});
            await expect(store.getCatalogRows(catalogId, {columns: ["x"]})).rejects.toMatchObject({parameter: "options.columns[0]"});
            await expect(store.getCatalogRows(catalogId, {start: -1})).rejects.toMatchObject({parameter: "options.start"});
            expect(errorOf(() => store.showCatalogPlot(catalogId, {type: "scatter", xColumn: "FLUX"}))).toMatchObject({parameter: "settings.yColumn"});
            expect(errorOf(() => store.showCatalogPlot(catalogId, {type: "histogram", xColumn: "Name"}))).toMatchObject({parameter: "settings.xColumn"});
            expect(errorOf(() => store.showCatalogPlot(catalogId, {type: "histogram", xColumn: "FLUX", numBins: 0}))).toMatchObject({parameter: "settings.numBins"});
        });
    });

    test("report a refused load, a lost connection, and close a catalog that a cancelled job opened", async () => {
        const {store, backendService, state} = createSession();
        backendService.loadCatalogFile.mockRejectedValueOnce(new RequestError("Cannot read file.", CARTA.ErrorCode.ERROR_READ_FAILED));
        const refused = await store.startLoadCatalog(3, {directory: "", filename: "bad.xml"}, {waitMs: 1000});
        expect(refused).toEqual(expect.objectContaining({status: "failed", reason: "request_failed", code: "ERROR_READ_FAILED", error: "Cannot read file"}));

        let finish: (value: unknown) => void = () => {};
        const ack = await backendService.loadCatalogFile();
        backendService.loadCatalogFile.mockReturnValueOnce(new Promise(resolve => (finish = resolve)));
        const cancelled = await store.startLoadCatalog(3, {directory: "", filename: "stars.xml"});
        store.cancelJob(cancelled.id);
        finish(ack);
        await new Promise(resolve => setTimeout(resolve));
        expect(backendService.closeCatalogFile).toHaveBeenCalled();
        expect(catalogStore.catalogProfileStores.size).toBe(0);

        backendService.loadCatalogFile.mockReturnValueOnce(new Promise(() => {}));
        const lost = await store.startLoadCatalog(3, {directory: "", filename: "stars.xml"});
        runInAction(() => (state.connectionStatus = ConnectionStatus.CLOSED));
        expect(store.getJob(lost.id).reason).toBe("connection_lost");
    });

    test("plot a catalog with the filters and the row limit, as a workspace restore does", async () => {
        const {store} = createSession();
        const catalogId = await loadCatalog(store);
        const restore = rs.spyOn(catalogStore, "restoreCatalogFromWorkspace").mockResolvedValue({success: true, didStart: true});
        const profileStore = catalogStore.catalogProfileStores.get(catalogId);

        const job = await store.startCatalogOverlay(catalogId, {xColumn: "RA", yColumn: "DEC", system: "FK5", maxRows: 3, filters: {FLUX: ">9"}}, {waitMs: 1000});

        expect(restore).toHaveBeenCalledWith(catalogId, {overlay: {xAxis: "RA", yAxis: "DEC", system: CatalogSystemType.FK5, maxRows: 3}});
        expect(job).toMatchObject({kind: "catalogOverlay", status: "done", result: {catalogId, fileId: 3, xColumn: "RA", yColumn: "DEC", rows: 0, sources: 0}});
        expect(profileStore?.rows.rowLimit).toBe(3);
        expect(profileStore?.catalogCoordinateSystem.system).toBe(CatalogSystemType.FK5);
        expect(profileStore?.rows.activeQuery.filters.texts.get("FLUX")).toBe(">9");
        expect(profileStore?.catalogControlHeader.get("FLUX")?.display).toBe(true);
        expect(store.getCatalog(catalogId).filters).toEqual({FLUX: ">9"});
    });

    test("draw with the columns that CARTA chose, count the sources, and list the columns when there is no choice", async () => {
        const {store} = createSession();
        const catalogId = await loadCatalog(store);
        const problem = errorOf(() => store.startCatalogOverlay(catalogId));
        expect(problem).toMatchObject({reason: "invalid_settings", message: expect.stringContaining("one of: RA, DEC, FLUX")});

        const displayStore = catalogStore.getOrCreateCatalogDisplayStore(catalogId);
        displayStore.setxAxis("RA");
        displayStore.setyAxis("DEC");
        rs.spyOn(catalogStore, "restoreCatalogFromWorkspace").mockImplementation(async () => {
            catalogStore.catalogGLData.set(catalogId, {x: new Float32Array([1, NaN, 3]), y: new Float32Array([1, 2, 3])} as never);
            catalogStore.catalogCounts.set(catalogId, 3);
            return {success: true, didStart: true};
        });
        const job = await store.startCatalogOverlay(catalogId, {color: "#00ff00", size: 7, shape: CatalogOverlayShape.BOX_LINED}, {waitMs: 1000});
        expect(job).toMatchObject({status: "done", result: {xColumn: "RA", yColumn: "DEC", rows: 3, sources: 2}});
        expect(store.getCatalog(catalogId).style).toMatchObject({color: "#00ff00", size: 7, shape: CatalogOverlayShape.BOX_LINED});
        expect(errorOf(() => store.startCatalogOverlay(catalogId, {shape: 99 as never}))).toMatchObject({reason: "invalid_settings"});
    });

    test("report a plot that the backend did not finish, and refuse a plot that is not valid", async () => {
        const {store} = createSession();
        const catalogId = await loadCatalog(store);
        rs.spyOn(catalogStore, "restoreCatalogFromWorkspace").mockResolvedValue({success: false, message: "The catalog request could not be sent", didStart: false});

        const failed = await store.startCatalogOverlay(catalogId, {xColumn: "RA", yColumn: "DEC"}, {waitMs: 1000});

        expect(failed).toEqual(expect.objectContaining({status: "failed", reason: "request_failed", error: "The catalog request could not be sent"}));
        expect(errorOf(() => store.startCatalogOverlay(9, {xColumn: "RA", yColumn: "DEC"}))).toMatchObject({reason: "unknown_catalog"});
        expect(errorOf(() => store.startCatalogOverlay(catalogId, {xColumn: "RA", yColumn: "NONE"}))).toMatchObject({reason: "invalid_settings"});
        expect(errorOf(() => store.startCatalogOverlay(catalogId, {xColumn: "RA", yColumn: "DEC", system: "B1950"}))).toMatchObject({reason: "invalid_settings"});
        expect(errorOf(() => store.startCatalogOverlay(catalogId, {xColumn: "RA", yColumn: "DEC", maxRows: 0}))).toMatchObject({reason: "invalid_settings"});
        expect(errorOf(() => store.startCatalogOverlay(catalogId, {xColumn: "RA", yColumn: "DEC", filters: {MAG: "<3"}}))).toMatchObject({reason: "invalid_settings"});
        rs.spyOn(catalogStore.catalogRequests, "isPending").mockReturnValue(true);
        expect(errorOf(() => store.startCatalogOverlay(catalogId, {xColumn: "RA", yColumn: "DEC"}))).toMatchObject({reason: "catalog_busy"});
    });

    test("fail a plot when the connection is lost or the catalog closes before the rows come", async () => {
        const {store, state} = createSession();
        const catalogId = await loadCatalog(store);
        rs.spyOn(catalogStore, "restoreCatalogFromWorkspace").mockReturnValue(new Promise(() => {}));

        const lost = await store.startCatalogOverlay(catalogId, {xColumn: "RA", yColumn: "DEC"});
        runInAction(() => (state.connectionStatus = ConnectionStatus.CLOSED));
        expect(store.getJob(lost.id)).toEqual(expect.objectContaining({status: "failed", reason: "connection_lost"}));

        runInAction(() => (state.connectionStatus = ConnectionStatus.ACTIVE));
        const closed = await store.startCatalogOverlay(catalogId, {xColumn: "RA", yColumn: "DEC"});
        runInAction(() => catalogStore.catalogProfileStores.delete(catalogId));
        expect(store.getJob(closed.id)).toEqual(expect.objectContaining({status: "failed", reason: "catalog_closed"}));
    });

    test("change only the given style keys, and refuse a column that the catalog does not have", async () => {
        const {store} = createSession();
        const catalogId = await loadCatalog(store);
        const before = store.getCatalog(catalogId).style;

        const after = store.setCatalogStyle(catalogId, {color: "#ff0000", shape: CatalogOverlayShape.BOX_LINED, thickness: 3, colorAxis: {mapColumn: "FLUX"}}).style;

        expect(after).toEqual(expect.objectContaining({color: "#ff0000", shape: CatalogOverlayShape.BOX_LINED, thickness: 3, size: before.size, highlightColor: before.highlightColor}));
        expect(after.colorAxis).toEqual(expect.objectContaining({mapColumn: "FLUX", colorMap: before.colorAxis?.colorMap}));
        expect(errorOf(() => store.setCatalogStyle(catalogId, {sizeAxis: {mapColumn: "MAG"}}))).toMatchObject({reason: "invalid_settings"});
        expect(errorOf(() => store.setCatalogStyle(catalogId, null as never))).toMatchObject({reason: "invalid_settings"});
        expect(errorOf(() => store.setCatalogStyle(catalogId, {shape: CatalogOverlayShape.CROSS_LINED}))).toMatchObject({reason: "invalid_settings"});
        expect(errorOf(() => store.setCatalogStyle(catalogId, {displayMode: "Huge" as never}))).toMatchObject({reason: "invalid_settings"});
        expect(store.getCatalog(catalogId).style.shape).toBe(CatalogOverlayShape.BOX_LINED);
    });

    test("remove a catalog, and report a backend that does not close it", async () => {
        const {store, backendService} = createSession();
        const catalogId = await loadCatalog(store);
        backendService.closeCatalogFile.mockReturnValueOnce(false);
        expect(errorOf(() => store.removeCatalog(catalogId))).toMatchObject({reason: "request_failed"});

        store.removeCatalog(catalogId);

        expect(catalogStore.catalogProfileStores.has(catalogId)).toBe(false);
        expect(errorOf(() => store.getCatalog(catalogId))).toMatchObject({reason: "unknown_catalog"});
    });
    describe("online queries", () => {
        test("resolve an object name, query SIMBAD without widgets or the dialog, and describe the catalog", async () => {
            const {store} = createSession();
            const service = CatalogApiService.Instance;
            rs.spyOn(service, "resolveSimbadObject").mockResolvedValue({ra: 10.5, dec: -20});
            const load = rs.spyOn(service, "loadSimbadCatalog").mockResolvedValue({dataSize: 0});

            const job = await store.startQueryCatalog(3, {database: "simbad", objectName: " M 31 ", radius: 2, radiusUnit: "arcmin", maxObjects: 50}, {waitMs: 1000});

            expect(service.resolveSimbadObject).toHaveBeenCalledWith("M 31", expect.any(AbortSignal));
            expect(load).toHaveBeenCalledWith({type: "simbad", center: {x: 10.5, y: -20}, system: CatalogSystemType.ICRS, radius: 2, radiusUnits: RadiusUnits.ARCMINUTES, maxObjects: 50}, 3, {
                isFromScript: true,
                signal: expect.any(AbortSignal)
            });
            expect(job).toEqual(expect.objectContaining({kind: "catalogQuery", status: "done", result: {center: {ra: 10.5, dec: -20}, catalogs: []}}));
        });

        test("query VizieR tables, and abort a cancelled query and close its catalogs", async () => {
            const {store} = createSession();
            const service = CatalogApiService.Instance;
            const close = rs.spyOn(catalogStore, "close").mockReturnValue(true);
            let finish: (ids: number[]) => void = () => {};
            const load = rs.spyOn(service, "loadVizierCatalogs").mockReturnValue(new Promise(resolve => (finish = resolve)));

            const job = await store.startQueryCatalog(3, {database: "vizier", center: {ra: 1, dec: 2}, radius: 0.1, tables: [" I/239/hip_main "]});
            store.cancelJob(job.id);
            finish([4, 5]);
            await new Promise(resolve => setTimeout(resolve));

            expect(load).toHaveBeenCalledWith(expect.objectContaining({type: "vizier", center: {x: 1, y: 2}, radiusUnits: RadiusUnits.DEGREES, maxObjects: 1000}), ["I/239/hip_main"], 3, {
                isFromScript: true,
                signal: expect.any(AbortSignal)
            });
            expect(load.mock.calls[0][3]?.signal?.aborted).toBe(true);
            expect(close.mock.calls).toEqual([[4], [5]]);
            expect(store.getJob(job.id).status).toBe("cancelled");
        });

        test("report an unknown object, a failed request and an offline browser", async () => {
            const {store} = createSession();
            const service = CatalogApiService.Instance;
            rs.spyOn(service, "resolveSimbadObject").mockResolvedValue(undefined);
            const unknown = await store.startQueryCatalog(3, {database: "simbad", objectName: "nowhere", radius: 1}, {waitMs: 1000});
            expect(unknown).toEqual(expect.objectContaining({status: "failed", reason: "not_found", parameter: "settings.objectName", error: 'SIMBAD does not know the object "nowhere"'}));

            rs.spyOn(service, "searchVizierTables").mockRejectedValue(new Error("Request failed with status code 500"));
            const failed = await store.startSearchVizierTables({center: {ra: 1, dec: 2}, radius: 1}, {waitMs: 1000});
            expect(failed).toEqual(expect.objectContaining({kind: "vizierTableSearch", status: "failed", reason: "request_failed", error: "VizieR: Request failed with status code 500"}));

            rs.spyOn(navigator, "onLine", "get").mockReturnValue(false);
            expect(errorOf(() => store.startSearchVizierTables({center: {ra: 1, dec: 2}, radius: 1}))).toMatchObject({reason: "offline"});
        });

        test("list VizieR tables by keywords and area", async () => {
            const {store} = createSession();
            const search = rs
                .spyOn(CatalogApiService.Instance, "searchVizierTables")
                .mockResolvedValue(
                    new Map([["II/246", {id: "II/246", name: "II/246", description: "2MASS", coosys: {system: "ICRS", equinox: ""}, table: {name: "II/246/out", description: "The catalog", tableElement: undefined as never}}]])
                );

            const job = await store.startSearchVizierTables({center: {ra: 1, dec: 2}, radius: 5, radiusUnit: "arcsec", keywords: " 2MASS "}, {waitMs: 1000});

            expect(search).toHaveBeenCalledWith({x: "1", y: "2"}, 5, RadiusUnits.ARCSECONDS, "2MASS", expect.any(AbortSignal));
            expect(job.result).toEqual({center: {ra: 1, dec: 2}, tables: [{name: "II/246/out", id: "II/246", description: "2MASS", coordinateSystem: "ICRS"}]});
        });

        test("refuse query settings that are not valid", () => {
            const {store} = createSession();
            const area = {center: {ra: 1, dec: 2}, radius: 1};
            expect(errorOf(() => store.startQueryCatalog(3, {...area, database: "ned"}))).toMatchObject({reason: "invalid_settings"});
            expect(errorOf(() => store.startQueryCatalog(3, {...area, database: "vizier"}))).toMatchObject({reason: "invalid_settings"});
            expect(errorOf(() => store.startQueryCatalog(3, {...area, database: "simbad", tables: ["x"]}))).toMatchObject({reason: "invalid_settings"});
            expect(errorOf(() => store.startQueryCatalog(3, {database: "simbad", radius: 1}))).toMatchObject({reason: "invalid_settings"});
            expect(errorOf(() => store.startQueryCatalog(3, {...area, database: "simbad", objectName: "M31"}))).toMatchObject({reason: "invalid_settings"});
            expect(errorOf(() => store.startQueryCatalog(3, {database: "simbad", center: {ra: 1, dec: 100}, radius: 1}))).toMatchObject({reason: "invalid_settings"});
            expect(errorOf(() => store.startQueryCatalog(3, {...area, database: "simbad", radiusUnit: "pc"}))).toMatchObject({reason: "invalid_settings"});
            expect(errorOf(() => store.startQueryCatalog(3, {...area, database: "simbad", radius: 0}))).toMatchObject({reason: "invalid_settings"});
            expect(errorOf(() => store.startQueryCatalog(3, {...area, database: "simbad", maxObjects: 0}))).toMatchObject({reason: "invalid_settings"});
            expect(errorOf(() => store.startQueryCatalog(8, {...area, database: "simbad"}))).toMatchObject({reason: "image_not_open"});
        });
    });
});
