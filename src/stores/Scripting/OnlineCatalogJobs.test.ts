import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {observable, runInAction} from "mobx";

import {CatalogSystemType, ConnectionStatus, RadiusUnits} from "enums";
import {CatalogApiService} from "services";
import {type AppStore, type ConeSearch, ScriptingStore} from "stores";

const IMAGE_ID = 10;
const M31 = {status: 200, data: {metadata: [{name: "main_id"}, {name: "ra"}, {name: "dec"}], data: [["M 31", 10.68, 41.27]]}};

/** Lets the promises settle, and returns what a script then reads about a job. */
async function settle(store: ScriptingStore, jobId: number) {
    await new Promise(resolve => setTimeout(resolve));
    return store.getJob(jobId);
}

describe("online catalog jobs", () => {
    const service = CatalogApiService.Instance;

    afterEach(() => {
        rs.restoreAllMocks();
    });

    function createSession() {
        const frame = {frameInfo: {fileId: IMAGE_ID}};
        const state = observable({frames: [frame] as unknown[], isLoadingWorkspace: false, connectionStatus: ConnectionStatus.ACTIVE}, {frames: observable.shallow});
        const rows = {isLoading: false, visibleRowCount: 2, matchingRowCount: 2, activeQuery: {filters: {texts: new Map()}}};
        const catalogOf = (id: number, table?: string) => ({
            rows,
            catalogInfo: {fileId: id, dataSize: 2, fileInfo: {name: `catalog ${id}`}, query: {table}},
            catalogHeader: [{name: "ra", dataType: CARTA.ColumnType.Double, units: "deg"}]
        });
        const appStore = {
            catalogStore: {
                catalogProfileStores: new Map([
                    [5, catalogOf(5)],
                    [6, catalogOf(6, "I/355/gaiadr3")]
                ]),
                frameOf: () => frame
            },
            get frames() {
                return state.frames;
            },
            get isLoadingWorkspace() {
                return state.isLoadingWorkspace;
            },
            backendService: {
                get connectionStatus() {
                    return state.connectionStatus;
                }
            }
        };
        return {store: new ScriptingStore(appStore as unknown as AppStore), state};
    }

    test("load the objects of SIMBAD around a center", async () => {
        const {store} = createSession();
        const load = rs.spyOn(service, "loadSimbadCatalog").mockResolvedValue({dataSize: 2, fileId: 5});
        const {id, status} = await store.startSimbadQuery(IMAGE_ID, {center: {ra: -10, dec: 41}, radius: 5, radiusUnit: RadiusUnits.ARCMINUTES});
        expect(status).toBe("running");

        expect(await settle(store, id)).toMatchObject({
            status: "done",
            progress: 1,
            settings: {fileId: IMAGE_ID, center: {ra: 350, dec: 41}, object: null, radius: 5, radiusUnit: "arcmin", maxObjects: 1000},
            result: {center: {ra: 350, dec: 41}, catalogs: [{catalogId: 5, name: "catalog 5", rows: 2, table: null, columns: [{name: "ra", type: "double", unit: "deg"}]}]}
        });
        expect(load).toHaveBeenCalledWith({type: "simbad", center: {x: 350, y: 41}, system: CatalogSystemType.ICRS, radius: 5, radiusUnits: "arcmin", maxObjects: 1000}, IMAGE_ID, expect.any(AbortSignal));
    });

    test("find the position of an object first", async () => {
        const {store} = createSession();
        const lookup = rs.spyOn(service, "getSimbadCatalog").mockResolvedValue(M31 as never);
        const load = rs.spyOn(service, "loadSimbadCatalog").mockResolvedValue({dataSize: 2, fileId: 5});
        const {id} = await store.startSimbadQuery(IMAGE_ID, {object: " M31 ", radius: 1});
        expect(await settle(store, id)).toMatchObject({status: "done", result: {center: {ra: 10.68, dec: 41.27}}});
        expect(lookup.mock.calls[0][0]).toContain("id = 'M31'");
        expect(load.mock.calls[0][0].center).toEqual({x: 10.68, y: 41.27});
    });

    test("fail when SIMBAD does not know the object or its position", async () => {
        const {store} = createSession();
        const load = rs.spyOn(service, "loadSimbadCatalog");
        const lookup = rs.spyOn(service, "getSimbadCatalog").mockResolvedValue({status: 200, data: {metadata: M31.data.metadata, data: []}} as never);
        const first = await store.startSimbadQuery(IMAGE_ID, {object: "nothing", radius: 1});
        expect(await settle(store, first.id)).toMatchObject({status: "failed", code: "object_not_found"});
        lookup.mockResolvedValue({status: 200, data: {metadata: M31.data.metadata, data: [["GRB", null, null]]}} as never);
        const second = await store.startSimbadQuery(IMAGE_ID, {object: "GRB", radius: 1});
        expect(await settle(store, second.id)).toMatchObject({status: "failed", code: "object_not_found"});
        expect(load).not.toHaveBeenCalled();
    });

    test("tell an empty result from a failed query", async () => {
        const {store} = createSession();
        const load = rs.spyOn(service, "loadSimbadCatalog").mockResolvedValue({dataSize: 0});
        const empty = await store.startSimbadQuery(IMAGE_ID, {center: {ra: 1, dec: 1}, radius: 1});
        expect(await settle(store, empty.id)).toMatchObject({status: "done", result: {catalogs: []}});
        load.mockRejectedValue(new Error("Request to mirror simbad.example failed."));
        const failed = await store.startSimbadQuery(IMAGE_ID, {center: {ra: 1, dec: 1}, radius: 1});
        expect(await settle(store, failed.id)).toMatchObject({status: "failed", code: "request_failed", error: "Request to mirror simbad.example failed", result: null});
    });

    test("list the VizieR tables without an image", async () => {
        const {store, state} = createSession();
        runInAction(() => (state.frames = []));
        const resource = {id: "I_355", name: "I/355", description: "Gaia DR3", coosys: {system: "FK5", equinox: "J2000"}, table: {name: "I/355/gaiadr3", description: "Main source\n", tableElement: {} as Element}};
        const search = rs.spyOn(service, "searchVizierTables").mockResolvedValue(new Map([["I/355/gaiadr3", resource]]));
        const {id} = await store.startVizierSearch({center: {ra: 1, dec: 2}, radius: 1, keywords: "gaia"});
        expect(await settle(store, id)).toMatchObject({status: "done", result: {tables: [{name: "I/355/gaiadr3", description: "Main source", catalog: "I/355", catalogDescription: "Gaia DR3"}]}});
        expect(search).toHaveBeenCalledWith({x: "1", y: "2"}, 1, "deg", "gaia", expect.any(AbortSignal));

        search.mockRejectedValue(new Error("Network Error"));
        const failed = await store.startVizierSearch({center: {ra: 1, dec: 2}, radius: 1});
        expect(await settle(store, failed.id)).toMatchObject({status: "failed", code: "request_failed"});
    });

    test("load VizieR tables", async () => {
        const {store} = createSession();
        const load = rs.spyOn(service, "loadVizierCatalogs").mockResolvedValue([6]);
        const {id} = await store.startVizierQuery(IMAGE_ID, {center: {ra: 1, dec: 2}, radius: 1, tables: ["I/355/gaiadr3", "J/A+A/1/t"], maxObjects: 20});
        expect(await settle(store, id)).toMatchObject({status: "done", result: {catalogs: [{catalogId: 6, table: "I/355/gaiadr3"}]}});
        expect(load).toHaveBeenCalledWith(expect.objectContaining({type: "vizier", maxObjects: 20}), ["I/355/gaiadr3", "J/A+A/1/t"], IMAGE_ID, expect.any(AbortSignal));
    });

    test("cancel the request with the job, and when the image closes", async () => {
        const {store, state} = createSession();
        const load = rs.spyOn(service, "loadSimbadCatalog").mockReturnValue(new Promise(() => {}));
        const first = await store.startSimbadQuery(IMAGE_ID, {center: {ra: 1, dec: 1}, radius: 1});
        store.cancelJob(first.id);
        expect(store.getJob(first.id).status).toBe("cancelled");
        expect(load.mock.calls[0][2]?.aborted).toBe(true);

        const second = await store.startSimbadQuery(IMAGE_ID, {center: {ra: 1, dec: 1}, radius: 1});
        runInAction(() => (state.frames = []));
        expect(store.getJob(second.id)).toMatchObject({status: "failed", code: "image_closed"});
        expect(load.mock.calls[1][2]?.aborted).toBe(true);
    });

    test.each<[string, Partial<ConeSearch>]>([
        ["no center", {radius: 1}],
        ["a center and an object", {center: {ra: 1, dec: 1}, object: "M31", radius: 1}],
        ["a declination over the pole", {center: {ra: 1, dec: 91}, radius: 1}],
        ["no radius", {object: "M31"}],
        ["a radius over the limit", {object: "M31", radius: 91}],
        ["an unknown unit", {object: "M31", radius: 1, radiusUnit: "rad" as RadiusUnits}]
    ])("refuse %s", (_name, query) => {
        const {store} = createSession();
        expect(() => store.startSimbadQuery(IMAGE_ID, query as ConeSearch)).toThrow(expect.objectContaining({code: "invalid_settings"}));
        expect(() => store.startVizierSearch(query as ConeSearch)).toThrow(expect.objectContaining({code: "invalid_settings"}));
    });

    test("refuse a bad number of objects, bad tables and an image that is not open", () => {
        const {store} = createSession();
        const cone = {object: "M31", radius: 1};
        const isInvalid = expect.objectContaining({code: "invalid_settings"});
        expect(() => store.startSimbadQuery(IMAGE_ID, {...cone, maxObjects: 0})).toThrow(isInvalid);
        expect(() => store.startVizierQuery(IMAGE_ID, {...cone, tables: []})).toThrow(isInvalid);
        expect(() => store.startVizierQuery(IMAGE_ID, {...cone, tables: ["a&-out.max=9"]})).toThrow(isInvalid);
        expect(() => store.startSimbadQuery(3, cone)).toThrow(expect.objectContaining({code: "image_not_open"}));
    });
});
