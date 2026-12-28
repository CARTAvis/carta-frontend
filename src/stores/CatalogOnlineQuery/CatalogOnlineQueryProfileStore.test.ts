import {CARTA} from "carta-protobuf";

import {CatalogExportRows, CatalogSystemType, CatalogType, RadiusUnits} from "enums";
import {CatalogOnlineQueryProfileStore} from "stores";
import {type ProcessedColumnData} from "utilities";

const RA = [3, 1, 4, 2];
const NAMES = ["A", "B", "C", "D"];

function createStore() {
    const headers = [
        new CARTA.CatalogHeader({name: "ra", dataType: CARTA.ColumnType.Double, columnIndex: 0, units: "deg"}),
        new CARTA.CatalogHeader({name: "main_id", dataType: CARTA.ColumnType.String, columnIndex: 1}),
        new CARTA.CatalogHeader({name: "hidden", dataType: CARTA.ColumnType.String, columnIndex: 2})
    ];
    const data = new Map<number, ProcessedColumnData>([
        [0, {dataType: CARTA.ColumnType.Double, data: RA}],
        [1, {dataType: CARTA.ColumnType.String, data: NAMES}],
        [2, {dataType: CARTA.ColumnType.String, data: ["w", "x", "y", "z"]}]
    ]);
    return new CatalogOnlineQueryProfileStore(
        {
            dataSize: 4,
            directory: "",
            fileId: 1,
            fileInfo: new CARTA.CatalogFileInfo({name: "simbad", coosys: [{system: CatalogSystemType.ICRS}]}),
            query: {type: "simbad", center: {x: 180, y: -30}, system: CatalogSystemType.ICRS, radius: 5, radiusUnits: RadiusUnits.ARCMINUTES, maxObjects: 100}
        },
        headers,
        data,
        CatalogType.SIMBAD
    );
}

function exportCatalog(store: CatalogOnlineQueryProfileStore, exportRows: CatalogExportRows, isDisplayedColumnsOnly = false) {
    const dom = new DOMParser().parseFromString(store.toVotable(exportRows, isDisplayedColumnsOnly).content.join(""), "application/xml");
    return {
        fields: Array.from(dom.getElementsByTagName("FIELD"), field => field.getAttribute("name")),
        names: Array.from(dom.getElementsByTagName("TR"), row => row.getElementsByTagName("TD")[1].textContent),
        params: Object.fromEntries(Array.from(dom.getElementsByTagName("PARAM"), param => [param.getAttribute("name"), param.getAttribute("value")])),
        radiusUnits: dom.querySelector('PARAM[name="query_radius"]')?.getAttribute("unit")
    };
}

describe("exporting an online catalog", () => {
    test("writes all rows and columns in query order, whatever the table shows", () => {
        const store = createStore();
        store.setColumnFilter(">1", "ra");
        store.rows.setActiveQuery(store.getTableFilters(), "ra", CARTA.SortingType.Ascending);
        const {fields, names} = exportCatalog(store, CatalogExportRows.All);
        expect(fields).toEqual(["ra", "main_id", "hidden"]);
        expect(names).toEqual(NAMES);
    });

    test("writes only the rows that pass the applied filter", () => {
        const store = createStore();
        expect(store.hasFilteredRows).toBe(false);
        store.setColumnFilter(">1", "ra");
        expect(store.hasFilteredRows).toBe(false);
        store.rows.applyFilters(store.getTableFilters());
        expect(store.hasFilteredRows).toBe(true);
        expect(store.getExportRowCount(CatalogExportRows.Filtered)).toBe(3);
        expect(exportCatalog(store, CatalogExportRows.Filtered).names).toEqual(["A", "C", "D"]);
    });

    test("writes the rows selected in a filtered and sorted table", () => {
        const store = createStore();
        store.setColumnFilter(">1", "ra");
        store.rows.setActiveQuery(store.getTableFilters(), "ra", CARTA.SortingType.Ascending);
        // The table shows D (2), A (3), C (4).
        store.setSelectedPointIndices([0, 2], false);
        expect(store.getExportRowCount(CatalogExportRows.Selected)).toBe(2);
        expect(exportCatalog(store, CatalogExportRows.Selected).names).toEqual(["C", "D"]);
    });

    test("writes only the displayed columns", () => {
        expect(exportCatalog(createStore(), CatalogExportRows.All, true).fields).toEqual(["ra", "main_id"]);
    });

    test("records the query and which rows were written", () => {
        const {params, radiusUnits} = exportCatalog(createStore(), CatalogExportRows.All);
        expect(params).toEqual({
            query_database: "SIMBAD",
            query_ra: "180",
            query_dec: "-30",
            query_radius: "5",
            query_max_objects: "100",
            query_date: expect.stringMatching(/^\d{4}-\d\d-\d\dT.*Z$/),
            exported_rows: "all"
        });
        expect(radiusUnits).toBe("arcmin");
    });
});
