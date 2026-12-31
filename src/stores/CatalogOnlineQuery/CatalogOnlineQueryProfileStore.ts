import {type CARTA} from "carta-protobuf";
import {computed, makeObservable, observable} from "mobx";

import {CatalogDatabase, CatalogExportRows, CatalogType} from "enums";
import {AbstractCatalogProfileStore, type CatalogInfo} from "models";
import {type ControlHeader, InMemoryRowSource, PreferenceStore} from "stores";
import {createVotable, type ProcessedColumnData, type Votable, type VotableParam} from "utilities";

export class CatalogOnlineQueryProfileStore extends AbstractCatalogProfileStore {
    private static readonly SimbadInitialedColumnsKeyWords = ["ra", "dec", "main_id", "coo_bibcode", "dist", "otype_txt"];
    private static readonly VizierInitialedColumnsKeyWords = ["_r", "_RAJ2000", "_DEJ2000"];

    @observable catalogInfo: CatalogInfo;
    @observable catalogHeader: Array<CARTA.CatalogHeader>;
    @observable catalogControlHeader: Map<string, ControlHeader>;
    readonly rows: InMemoryRowSource;
    /** When the query returned these rows. */
    private readonly queryDate = new Date();

    constructor(catalogInfo: CatalogInfo, catalogHeader: Array<CARTA.CatalogHeader>, catalogData: Map<number, ProcessedColumnData>, catalogType: CatalogType) {
        super(catalogType);
        this.catalogInfo = catalogInfo;
        this.catalogHeader = catalogHeader.sort((a, b) => a.columnIndex - b.columnIndex);
        this.catalogControlHeader = this.initCatalogControlHeader;
        this.rows = new InMemoryRowSource(catalogInfo.dataSize, catalogData, this);

        const coordinateSystem = catalogInfo.fileInfo.coosys?.[0];
        const system = AbstractCatalogProfileStore.getCatalogSystem(coordinateSystem?.system);
        const defaults = AbstractCatalogProfileStore.getCatalogCoordinateDefaults(coordinateSystem?.system);
        this.catalogCoordinateSystem = {
            system: system,
            equinox: coordinateSystem?.equinox || defaults.equinox,
            epoch: coordinateSystem?.epoch || defaults.epoch
        };
        makeObservable(this);
    }

    @computed get initCatalogControlHeader() {
        const controlHeaders = new Map<string, ControlHeader>();
        const catalogHeader = this.catalogHeader;

        if (catalogHeader.length) {
            for (let index = 0; index < catalogHeader.length; index++) {
                const header = catalogHeader[index];
                let isDisplayed = false;
                if (this.catalogType === CatalogType.SIMBAD && CatalogOnlineQueryProfileStore.SimbadInitialedColumnsKeyWords.includes(header.name)) {
                    isDisplayed = true;
                } else if (this.catalogType === CatalogType.VIZIER && (CatalogOnlineQueryProfileStore.VizierInitialedColumnsKeyWords.includes(header.name) || index < PreferenceStore.Instance.catalogDisplayedColumnSize)) {
                    isDisplayed = true;
                }
                const controlHeader: ControlHeader = {columnIndex: header.columnIndex, dataIndex: index, display: isDisplayed, filter: "", columnWidth: null};
                controlHeaders.set(header.name, controlHeader);
            }
        }
        return controlHeaders;
    }

    /** Every row is held, so the table only changes how many it shows. */
    setMaxRows(maxRows: number) {
        this.rows.setRowLimit(maxRows);
    }

    /** Whether a filter hides some rows of the query result. */
    @computed get hasFilteredRows(): boolean {
        return this.rows.filterIndexMap.length !== this.catalogInfo.dataSize;
    }

    /** Returns how many rows an export of the given kind writes. */
    getExportRowCount(exportRows: CatalogExportRows): number {
        switch (exportRows) {
            case CatalogExportRows.Selected:
                return this.regionSelected;
            case CatalogExportRows.Filtered:
                return this.rows.filterIndexMap.length;
            default:
                return this.catalogInfo.dataSize;
        }
    }

    /**
     * Writes the catalog as a VOTable. The rows keep the order of the query result, whatever order
     * the table shows them in.
     */
    toVotable(exportRows: CatalogExportRows, isDisplayedColumnsOnly: boolean): Votable {
        const {fileInfo} = this.catalogInfo;
        return createVotable({
            name: fileInfo.name ?? "",
            description: fileInfo.description ?? undefined,
            coosys: fileInfo.coosys?.[0],
            params: this.getExportParams(exportRows),
            headers: isDisplayedColumnsOnly ? this.displayedColumnHeaders : this.catalogHeader,
            columns: this.rows.originalData,
            rowIndices: this.getExportRows(exportRows)
        });
    }

    private getExportRows(exportRows: CatalogExportRows): number[] {
        switch (exportRows) {
            case CatalogExportRows.Selected:
                return this.rows.getQueryRows(this.selectedPointIndices);
            case CatalogExportRows.Filtered:
                return this.rows.filterIndexMap;
            default:
                return Array.from({length: this.catalogInfo.dataSize}, (_, i) => i);
        }
    }

    private getExportParams(exportRows: CatalogExportRows): VotableParam[] {
        const params: VotableParam[] = [{name: "query_database", value: this.catalogType === CatalogType.SIMBAD ? CatalogDatabase.SIMBAD : CatalogDatabase.VIZIER, description: "Online database that was queried"}];
        const query = this.catalogInfo.query;
        if (query) {
            // CatalogApiService.captureQuery converts the center to the system that the database is queried in.
            const system = query.type === "simbad" ? "ICRS" : "FK5 J2000";
            if (query.table) {
                params.push({name: "query_table", value: query.table, description: "Table that was queried"});
            }
            if (query.keywords) {
                params.push({name: "query_keywords", value: query.keywords, description: "Keywords of the table search"});
            }
            params.push(
                {name: "query_ra", value: query.center.x, units: "deg", description: `Right ascension of the search center (${system})`},
                {name: "query_dec", value: query.center.y, units: "deg", description: `Declination of the search center (${system})`},
                {name: "query_radius", value: query.radius, units: query.radiusUnits, description: "Search radius"},
                {name: "query_max_objects", value: query.maxObjects, description: "Maximum number of objects that the query could return"}
            );
        }
        params.push(
            {name: "query_date", value: this.queryDate.toISOString(), description: "Date of the query (UTC)"},
            {name: "exported_rows", value: exportRows, description: "Rows of the query result in this file: all, filtered or selected"}
        );
        return params;
    }
}
