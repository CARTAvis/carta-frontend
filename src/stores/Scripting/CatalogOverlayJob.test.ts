import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {observable, runInAction} from "mobx";

import {CatalogOverlay, CatalogOverlayShape, CatalogPlotType, CatalogSystemType, CatalogType, ConnectionStatus, PreferenceKeys, WorkspaceItemKind} from "enums";
import {CatalogWebGLService} from "services";
import {AppStore, CatalogProfileStore, CatalogStore, PreferenceStore, ScriptingStore, WorkspaceIdRegistry} from "stores";
import {type ProcessedColumnData} from "utilities";

const CATALOG_ID = 1;
const IMAGE_ID = 10;

/** A column of doubles as the backend sends it. */
const DoubleColumn = (values: number[]): CARTA.ColumnData.$Properties => ({dataType: CARTA.ColumnType.Double, binaryData: new Uint8Array(new Float64Array(values).buffer)});

describe("catalog overlay jobs", () => {
    const catalogStore = CatalogStore.Instance;
    let shouldAutoSelectOriginally: boolean;

    beforeAll(() => {
        shouldAutoSelectOriginally = PreferenceStore.Instance.shouldAutoSelectImageOverlayCoordinateColumns;
        PreferenceStore.Instance.setPreference(PreferenceKeys.CATALOG_AUTO_SELECT_IMAGE_OVERLAY_COLUMNS, false);
    });

    afterAll(() => {
        PreferenceStore.Instance.setPreference(PreferenceKeys.CATALOG_AUTO_SELECT_IMAGE_OVERLAY_COLUMNS, shouldAutoSelectOriginally);
    });

    afterEach(() => {
        rs.restoreAllMocks();
        catalogStore.catalogProfileStores.clear();
        catalogStore.catalogGLData.clear();
        catalogStore.catalogCounts.clear();
        WorkspaceIdRegistry.Instance.clear(WorkspaceItemKind.Catalog);
        catalogStore.catalogDisplayStores.forEach(displayStore => displayStore.dispose());
        catalogStore.catalogDisplayStores.clear();
    });

    /** Opens a catalog of 4 rows, of which the first `loaded` rows have arrived. */
    function createSession(loaded: number) {
        const frame = {frameInfo: {fileId: IMAGE_ID}, isValidWcs: false, wcsInfo: 0};
        const state = observable({frames: [frame] as unknown[], isLoadingWorkspace: false, connectionStatus: ConnectionStatus.ACTIVE}, {frames: observable.shallow});
        const names = ["X", "Y", "NAME"];
        const headers = names.map((name, index) => new CARTA.CatalogHeader({columnIndex: index, dataType: name === "NAME" ? CARTA.ColumnType.Bool : CARTA.ColumnType.Double, name, units: ""}));
        const rows = new Map<number, ProcessedColumnData>([
            [0, {dataType: CARTA.ColumnType.Double, data: [1, 2, 3, 4].slice(0, loaded)}],
            [1, {dataType: CARTA.ColumnType.Double, data: [1, NaN, 3, 4].slice(0, loaded)}]
        ]);
        const profileStore = new CatalogProfileStore({dataSize: 4, directory: "", fileId: CATALOG_ID, fileInfo: new CARTA.CatalogFileInfo({name: "test"})}, headers, rows, CatalogType.FILE);
        profileStore.setCatalogCoordinateSystem(CatalogSystemType.Pixel0);
        // The store takes a small catalog as fully loaded when it opens.
        runInAction(() => (profileStore.rows.loadedRowCount = profileStore.rows.visibleRowCount = loaded));
        catalogStore.addCatalog(CATALOG_ID, 4);
        catalogStore.catalogProfileStores.set(CATALOG_ID, profileStore);
        rs.spyOn(catalogStore, "frameOf").mockReturnValue(frame as never);
        rs.spyOn(CatalogWebGLService.Instance, "updatePositionArray").mockImplementation(rs.fn());
        const request = rs.spyOn(AppStore.Instance.backendService, "setCatalogFilterRequest").mockReturnValue(5);
        const appStore = {
            catalogStore,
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
        const receive = (from: number, x: number[], y: number[], progress: number) =>
            catalogStore.handleFilterStream({
                requestId: 5,
                message: {
                    fileId: CATALOG_ID,
                    columns: {0: DoubleColumn(x), 1: DoubleColumn(y)},
                    subsetDataSize: x.length,
                    subsetEndIndex: from + x.length,
                    requestEndIndex: 4,
                    filterDataSize: 4,
                    progress
                } as unknown as CARTA.CatalogFilterResponse
            });
        return {store: new ScriptingStore(appStore as unknown as AppStore), state, profileStore, request, receive, displayStore: catalogStore.getOrCreateCatalogDisplayStore(CATALOG_ID)};
    }

    test("draw a catalog whose rows have all arrived", async () => {
        const {store, displayStore, request} = createSession(4);
        const state = await store.startCatalogOverlay(CATALOG_ID, {xColumn: "X", yColumn: "Y", color: "red", size: 12, shape: CatalogOverlayShape.BOX_LINED});
        expect(state).toEqual(
            expect.objectContaining({
                kind: "catalogOverlay",
                status: "done",
                progress: 1,
                settings: {catalogId: CATALOG_ID, fileId: IMAGE_ID, xColumn: "X", yColumn: "Y"},
                result: {catalogId: CATALOG_ID, fileId: IMAGE_ID, xColumn: "X", yColumn: "Y", rows: 4, sources: 3}
            })
        );
        expect(displayStore.hasPlottedImageOverlay).toBe(true);
        expect(displayStore.catalogColor).toBe("#ff0000");
        expect(displayStore.catalogSize).toBe(12);
        expect(displayStore.catalogShape).toBe(CatalogOverlayShape.BOX_LINED);
        expect(request).not.toHaveBeenCalled();
    });

    test("end when the last rows arrive", async () => {
        const {store, receive, request} = createSession(1);
        const {id, status} = await store.startCatalogOverlay(CATALOG_ID, {xColumn: "X", yColumn: "Y"});
        expect(status).toBe("running");
        expect(request).toHaveBeenCalledTimes(1);
        receive(1, [2], [NaN], 0.5);
        expect(store.getJob(id)).toEqual(expect.objectContaining({status: "running", progress: 0.5}));
        receive(2, [3, 4], [3, 4], 1);
        expect(store.getJob(id)).toEqual(expect.objectContaining({status: "done", result: expect.objectContaining({rows: 4, sources: 3})}));
    });

    test("use the columns that the catalog already has", async () => {
        const {store, displayStore} = createSession(4);
        displayStore.setCatalogPlotType(CatalogPlotType.ImageOverlay);
        displayStore.setxAxis("X");
        displayStore.setyAxis("Y");
        expect((await store.startCatalogOverlay(CATALOG_ID)).settings).toEqual(expect.objectContaining({xColumn: "X", yColumn: "Y"}));
    });

    test("refuse settings that are not valid, and change nothing", () => {
        const {store, displayStore} = createSession(4);
        const color = displayStore.catalogColor;
        const columns = {xColumn: "X", yColumn: "Y", color: "red"};
        expect(() => store.startCatalogOverlay(7)).toThrow("[catalog_not_open]");
        expect(() => store.startCatalogOverlay(CATALOG_ID)).toThrow("Give xColumn and yColumn, from: X, Y, NAME");
        expect(() => store.startCatalogOverlay(CATALOG_ID, {...columns, yColumn: "Z"})).toThrow('no column "Z"');
        expect(() => store.startCatalogOverlay(CATALOG_ID, {...columns, yColumn: "NAME"})).toThrow('"NAME" does not hold coordinates');
        expect(() => store.startCatalogOverlay(CATALOG_ID, {...columns, color: "no color"})).toThrow("not a color");
        expect(() => store.startCatalogOverlay(CATALOG_ID, {...columns, size: 1000})).toThrow("The size must be from");
        expect(() => store.startCatalogOverlay(CATALOG_ID, {...columns, shape: 99 as CatalogOverlayShape})).toThrow("no marker shape 99");
        expect(displayStore.xAxis).toBe(CatalogOverlay.NONE);
        expect(displayStore.catalogColor).toBe(color);
        expect(store.listJobs()).toEqual([]);
    });

    test("refuse a catalog whose rows are still loading", async () => {
        const {store} = createSession(1);
        const columns = {xColumn: "X", yColumn: "Y"};
        await store.startCatalogOverlay(CATALOG_ID, columns);
        expect(() => store.startCatalogOverlay(CATALOG_ID, columns)).toThrow("[catalog_busy]");
    });

    test.each<[string | null, (session: ReturnType<typeof createSession>) => void]>([
        ["catalog_closed", () => catalogStore.catalogProfileStores.delete(CATALOG_ID)],
        ["catalog_changed", ({displayStore}) => displayStore.clearPlottedImageOverlayState()],
        ["image_closed", ({state}) => state.frames.pop()],
        ["workspace_loaded", ({state}) => (state.isLoadingWorkspace = true)],
        ["connection_lost", ({state}) => (state.connectionStatus = ConnectionStatus.CLOSED)],
        // The backend stopped answering.
        ["request_failed", ({profileStore}) => profileStore.rows.abandon()]
    ])("fail with %s", async (code, change) => {
        const session = createSession(1);
        const {id} = await session.store.startCatalogOverlay(CATALOG_ID, {xColumn: "X", yColumn: "Y"});
        runInAction(() => change(session));
        expect(session.store.getJob(id)).toEqual(expect.objectContaining({status: "failed", code}));
    });
});
