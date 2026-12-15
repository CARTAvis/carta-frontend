import {rs} from "@rstest/core";

import {CatalogDatabase, CatalogSystemType, RadiusUnits} from "enums";
import {type WorkspaceCatalogQuerySource} from "models";
import {CatalogApiService} from "services";

import {CatalogOnlineQueryConfigStore} from "./CatalogOnlineQueryConfigStore";
import {CatalogOnlineQueryStore} from "./CatalogOnlineQueryStore";

rs.mock("services", () => ({CatalogApiService: {captureQuery: rs.fn(), showQueryError: rs.fn(), Instance: {loadSimbadCatalog: rs.fn(), loadVizierCatalogs: rs.fn()}}}));
rs.mock("./CatalogOnlineQueryConfigStore", () => ({CatalogOnlineQueryConfigStore: {Instance: {catalogDB: "SIMBAD", selectedVizierSource: []}}}));

describe("CatalogOnlineQueryStore source-driven loading", () => {
    const source: WorkspaceCatalogQuerySource = {type: "simbad", center: {x: 12.5, y: -30.25}, system: CatalogSystemType.ICRS, radius: 2, radiusUnits: RadiusUnits.ARCMINUTES, maxObjects: 500};

    beforeEach(() => {
        rs.clearAllMocks();
        CatalogOnlineQueryConfigStore.Instance.catalogDB = CatalogDatabase.SIMBAD;
        (CatalogOnlineQueryConfigStore.Instance as any).selectedVizierSource = [];
        rs.mocked(CatalogApiService.captureQuery).mockReturnValue(source);
    });

    test("shows the result of the captured SIMBAD source", async () => {
        rs.mocked(CatalogApiService.Instance.loadSimbadCatalog).mockResolvedValue({dataSize: 3, fileId: 7});
        const store = new CatalogOnlineQueryStore();

        await store.queryCatalogs();

        expect(CatalogApiService.Instance.loadSimbadCatalog).toHaveBeenCalledWith(source);
        expect(store.resultSize).toBe(3);
        expect(store.isQuerying).toBe(false);
    });

    test("shows the error of a query that failed, and no result", async () => {
        const error = new Error("Request to mirror simbad.example failed");
        rs.mocked(CatalogApiService.Instance.loadSimbadCatalog).mockRejectedValue(error);
        const store = new CatalogOnlineQueryStore();

        await store.queryCatalogs();

        expect(CatalogApiService.showQueryError).toHaveBeenCalledWith(error);
        expect(store.resultSize).toBe(0);
        expect(store.isQuerying).toBe(false);
    });

    test("keeps the selected VizieR tables fixed while their shared query is in flight", async () => {
        const vizierSource: WorkspaceCatalogQuerySource = {...source, type: "vizier", keywords: "gaia"};
        rs.mocked(CatalogApiService.captureQuery).mockReturnValue(vizierSource);
        (CatalogOnlineQueryConfigStore.Instance as any).selectedVizierSource = [{table: {name: "I/355/gaiadr3"}}, {table: {name: "II/246/out"}}];
        let finish!: (fileIds: number[]) => void;
        rs.mocked(CatalogApiService.Instance.loadVizierCatalogs).mockReturnValue(new Promise(resolve => (finish = resolve)));
        const store = new CatalogOnlineQueryStore();

        const loading = store.loadSelectedVizierCatalogs();
        (CatalogOnlineQueryConfigStore.Instance as any).selectedVizierSource = [{table: {name: "other"}}];
        expect(store.isQuerying).toBe(true);
        finish([7, 8]);
        await loading;

        expect(CatalogApiService.Instance.loadVizierCatalogs).toHaveBeenCalledTimes(1);
        expect(CatalogApiService.Instance.loadVizierCatalogs).toHaveBeenCalledWith(vizierSource, ["I/355/gaiadr3", "II/246/out"]);
        expect(store.isQuerying).toBe(false);
    });
});
