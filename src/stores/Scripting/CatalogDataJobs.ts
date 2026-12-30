import {CARTA} from "carta-protobuf";
import {makeObservable, observable, runInAction, when} from "mobx";
import {type Subscription} from "rxjs";

import {type AppStore, InMemoryRowSource} from "stores";
import {type FrameStore} from "stores/Frame";
import {getDataTypeString, ProtobufProcessing} from "utilities";

import {checkRowsLoaded, openCatalogOf, type ProfileStore} from "./CatalogOverlayJob";
import {watchJobImage} from "./JobWatch";
import {reasonOf, ScriptingError, ScriptingJob} from "./ScriptingJob";

/** The most rows in the result of one job. */
export const MAX_CATALOG_ROWS = 10000;

/** What `describeCatalog` says about a catalog. */
export interface CatalogDescription {
    catalogId: number;
    /** The file ID of the image that the catalog was opened on. */
    fileId: number;
    name: string;
    /** How many rows the catalog has. */
    rows: number;
    /** How many rows pass the filters. It is null while the rows of a new filter load. */
    filteredRows: number | null;
    /** The filter text of each column that is filtered. */
    filters: Record<string, string>;
    columns: {name: string; type: string; unit: string}[];
}

/** What a filter job did. */
export interface CatalogFilterResult {
    catalogId: number;
    rows: number;
    filteredRows: number;
}

/** The settings of a job that reads the rows of a catalog. */
export interface CatalogRowsSettings {
    /** The names of the columns to read. */
    columns: string[];
    /** The first row to read, from 0, among the filtered rows or the selected rows. The default is 0. */
    start?: number;
    /** The most rows to read, up to 10000. The default is 10000. */
    count?: number;
    /** Whether to read only the rows that the user selected. The default is false. */
    selectedOnly?: boolean;
}

/** A value of a catalog. NaN, infinity and a missing value are null. An integer that a number cannot hold exactly is a string. */
export type CatalogValue = string | number | boolean | null;

/** The rows that a job read. */
export interface CatalogRowsResult {
    catalogId: number;
    start: number;
    /** How many rows this result has. */
    count: number;
    /** How many rows there are to read, with the filters, or with `selectedOnly` the selected rows. */
    total: number;
    /** The place of each row in the filtered and sorted table, from 0. */
    rowIndices: number[];
    /** The values of each column, in the order of `rowIndices`. */
    columns: Record<string, CatalogValue[]>;
}

function invalid(message: string): ScriptingError {
    return new ScriptingError("invalid_settings", message);
}

/** Returns how many rows pass the filters. The row limit of the table does not apply. */
function filteredRowsOf({rows}: ProfileStore): number {
    return rows instanceof InMemoryRowSource ? rows.filterIndexMap.length : rows.matchingRowCount;
}

export function descriptionOf(appStore: AppStore, catalogId: number): CatalogDescription {
    const {profileStore, frame} = openCatalogOf(appStore, catalogId);
    const {catalogInfo, catalogHeader, rows} = profileStore;
    // The backend tells how many rows pass a new filter with the first of them.
    const isCountUnknown = rows.isLoading && rows.visibleRowCount === 0;
    return {
        catalogId,
        fileId: frame.frameInfo.fileId,
        name: catalogInfo.fileInfo.name ?? "",
        rows: catalogInfo.dataSize,
        filteredRows: isCountUnknown ? null : filteredRowsOf(profileStore),
        filters: Object.fromEntries(rows.activeQuery.filters.texts),
        columns: catalogHeader.map(({name, dataType, units}) => ({name, type: getDataTypeString(dataType), unit: units ?? ""}))
    };
}

/** Returns the header of a column, or throws a `ScriptingError` when there is no such column or CARTA cannot read its type. */
function columnHeaderOf(profileStore: ProfileStore, name: string): CARTA.CatalogHeader {
    const header = typeof name === "string" ? profileStore.getColumnHeader(name) : undefined;
    if (!header) {
        throw invalid(`The catalog has no column "${name}". Its columns are: ${profileStore.catalogHeader.map(column => column.name).join(", ")}`);
    }
    if (header.dataType === CARTA.ColumnType.UnsupportedType) {
        throw invalid(`CARTA cannot read the type of the column "${name}"`);
    }
    return header;
}

/** A job on an open catalog. It fails when the catalog closes. */
abstract class CatalogJob<Result> extends ScriptingJob {
    @observable.ref protected resultValue: Result | null = null;
    protected readonly disposers: (() => void)[] = [];

    constructor(id: number, kind: "catalogFilter" | "catalogRows") {
        super(id, kind);
        makeObservable<CatalogJob<Result>, "resultValue">(this);
    }

    protected watch(appStore: AppStore, frame: FrameStore, profileStore: ProfileStore) {
        const {catalogProfileStores} = appStore.catalogStore;
        this.disposers.push(
            watchJobImage(this, appStore, frame),
            when(
                () => catalogProfileStores.get(profileStore.catalogFileId) !== profileStore,
                () => this.end("failed", "the catalog was closed", "catalog_closed")
            )
        );
        if (!this.isRunning) {
            // The job ended while the watches were made, so the clean-up did not see them all.
            this.onEnd();
        }
    }

    protected finish(result: Result) {
        if (this.isRunning) {
            runInAction(() => (this.resultValue = result));
            this.end("done");
        }
    }

    get progress(): number {
        return this.status === "done" ? 1 : 0;
    }

    get result(): Result | null {
        return this.resultValue;
    }

    protected onEnd() {
        this.disposers.splice(0).forEach(dispose => dispose());
    }
}

/** A job that filters a catalog. It ends when the first of the filtered rows have arrived. */
export class CatalogFilterJob extends CatalogJob<CatalogFilterResult> {
    private constructor(
        id: number,
        private readonly catalogId: number,
        private readonly filters: Record<string, string>
    ) {
        super(id, "catalogFilter");
    }

    /**
     * Starts a filter job.
     *
     * @throws A `ScriptingError` when the catalog is not open, when its rows are still loading, or
     *         when a filter is not valid. Then the filters have not changed.
     */
    static start(id: number, appStore: AppStore, catalogId: number, filters: Record<string, string>): CatalogFilterJob {
        const {profileStore, frame} = openCatalogOf(appStore, catalogId);
        if (!filters || typeof filters !== "object" || Array.isArray(filters)) {
            throw invalid("Give the filters as an object with a text for each column");
        }
        for (const [name, text] of Object.entries(filters)) {
            const {dataType} = columnHeaderOf(profileStore, name);
            if (typeof text !== "string" || !profileStore.getFilterConfig(name, text)) {
                const example = dataType === CARTA.ColumnType.String ? "a part of the text" : dataType === CARTA.ColumnType.Bool ? '"true" or "false"' : 'a comparison or a range, such as "> 5" or "1 .. 3"';
                throw invalid(`"${text}" is not a filter for the column "${name}". Give ${example}`);
            }
        }
        checkRowsLoaded(profileStore);

        const job = new CatalogFilterJob(id, catalogId, {...filters});
        job.watch(appStore, frame, profileStore);
        if (job.isRunning) {
            void job.run(appStore, profileStore);
        }
        return job;
    }

    private async run(appStore: AppStore, profileStore: ProfileStore) {
        const {catalogId, filters} = this;
        const {catalogStore} = appStore;
        const arrival = catalogStore.catalogRequests.start(catalogId);
        try {
            runInAction(() => {
                catalogStore.getOrCreateCatalogDisplayStore(catalogId);
                profileStore.resetUserFilters();
                for (const [name, text] of Object.entries(filters)) {
                    // Only the shown columns filter the rows.
                    profileStore.setHeaderDisplay(true, name);
                    profileStore.setColumnFilter(text, name);
                }
                catalogStore.applyTableFilters(catalogId);
            });
        } catch (err) {
            catalogStore.catalogRequests.finish(catalogId, false, reasonOf(err));
        }
        if (!profileStore.isFileBasedCatalog) {
            // The rows are held here and are filtered already.
            catalogStore.catalogRequests.finish(catalogId, true);
            this.finishWith(profileStore);
            return;
        }
        const outcome = await arrival;
        if (outcome.success) {
            this.finishWith(profileStore);
        } else if (profileStore.isLoadingOntoImage) {
            this.end("failed", "another request for the rows of the catalog took over, such as a new filter or sort order", "catalog_changed");
        } else {
            this.end("failed", reasonOf(outcome.message));
        }
    }

    private finishWith(profileStore: ProfileStore) {
        this.finish({catalogId: this.catalogId, rows: profileStore.catalogInfo.dataSize, filteredRows: filteredRowsOf(profileStore)});
    }

    get settings() {
        return {catalogId: this.catalogId, filters: {...this.filters}};
    }

    /** Ends the job. The new filters stay. */
    cancel() {
        this.end("cancelled");
    }
}

/** Returns a value of a column as plain JSON. */
function plainValueOf(value: unknown): CatalogValue {
    if (typeof value === "number") {
        return Number.isFinite(value) ? value : null;
    }
    if (typeof value === "bigint") {
        const number = Number(value);
        return Number.isSafeInteger(number) ? number : value.toString();
    }
    return typeof value === "string" || typeof value === "boolean" ? value : null;
}

/** Returns the values of a column as the backend sends them, with a bigint for each 64-bit integer. */
function valuesOf(column: CARTA.ColumnData.$Properties): ArrayLike<unknown> {
    const {dataType, binaryData} = column;
    if (dataType === CARTA.ColumnType.Int64 || dataType === CARTA.ColumnType.Uint64) {
        const buffer = new Uint8Array(binaryData ?? []).buffer;
        return dataType === CARTA.ColumnType.Int64 ? new BigInt64Array(buffer) : new BigUint64Array(buffer);
    }
    return (ProtobufProcessing.getProcessedData(column).data ?? []) as ArrayLike<unknown>;
}

/** The settings of a rows job after the defaults are filled in. */
type CatalogRowsRequest = Required<CatalogRowsSettings> & {catalogId: number};

/**
 * A job that reads the rows of a catalog. For a catalog from a file, it asks the backend for the rows
 * on its own, so that the rows that the table holds do not change.
 */
export class CatalogRowsJob extends CatalogJob<CatalogRowsResult> {
    private subscription: Subscription | undefined;

    private constructor(
        id: number,
        private readonly request: CatalogRowsRequest,
        private readonly rowIndices: number[],
        private readonly total: number,
        private readonly headers: CARTA.CatalogHeader[]
    ) {
        super(id, "catalogRows");
    }

    /**
     * Starts a job that reads rows.
     *
     * @throws A `ScriptingError` when the catalog is not open, when its rows are still loading, or
     *         when the settings are not valid.
     */
    static start(id: number, appStore: AppStore, catalogId: number, settings: CatalogRowsSettings): CatalogRowsJob {
        const {profileStore, frame} = openCatalogOf(appStore, catalogId);
        if (!Array.isArray(settings?.columns) || !settings.columns.length) {
            throw invalid("Give the names of the columns to read as a list");
        }
        const columns = [...new Set(settings.columns)];
        const headers = columns.map(name => columnHeaderOf(profileStore, name));
        const {start = 0, count = MAX_CATALOG_ROWS} = settings;
        const isSelectedOnly = !!settings.selectedOnly;
        if (!Number.isInteger(start) || start < 0) {
            throw invalid("The start must be a whole number from 0");
        }
        if (!Number.isInteger(count) || count < 1 || count > MAX_CATALOG_ROWS) {
            throw invalid(`The count must be a whole number from 1 to ${MAX_CATALOG_ROWS}`);
        }
        checkRowsLoaded(profileStore);

        const selectedRows = isSelectedOnly ? profileStore.selectedPointIndices.slice().sort((a, b) => a - b) : undefined;
        const total = selectedRows?.length ?? filteredRowsOf(profileStore);
        const rowIndices = selectedRows ? selectedRows.slice(start, start + count) : Array.from({length: Math.max(0, Math.min(count, total - start))}, (_, i) => start + i);
        const job = new CatalogRowsJob(id, {catalogId, columns, start, count, selectedOnly: isSelectedOnly}, rowIndices, total, headers);
        if (!rowIndices.length) {
            job.finishWith(columns.map(() => []));
        } else if (profileStore.rows instanceof InMemoryRowSource) {
            const {rows} = profileStore;
            const order = rows.getPassingRows();
            const data = rows.data;
            job.finishWith(headers.map(({columnIndex}) => rowIndices.map(row => plainValueOf(data.get(columnIndex)?.data?.[order[row]]))));
        } else {
            job.watch(appStore, frame, profileStore);
            if (job.isRunning) {
                job.requestRows(appStore, profileStore);
            }
        }
        return job;
    }

    /** Asks the backend for the rows from the first to the last one, and keeps those of the job. */
    private requestRows(appStore: AppStore, profileStore: ProfileStore) {
        const {backendService} = appStore;
        const {filters, sortColumn, sortingType, overlayAxes} = profileStore.rows.activeQuery;
        const firstRow = this.rowIndices[0];
        const lastRow = this.rowIndices[this.rowIndices.length - 1];
        const columnIndices = this.headers.map(({columnIndex}) => columnIndex);
        const values = columnIndices.map(() => new Array<CatalogValue>(this.rowIndices.length).fill(null));

        let requestId: number | false = false;
        this.subscription = backendService.catalogStream.subscribe(({requestId: answeredId, message}) => {
            if (requestId === false || answeredId !== requestId) {
                return;
            }
            const chunkStart = message.subsetEndIndex - message.subsetDataSize;
            columnIndices.forEach((columnIndex, i) => {
                const column = message.columns[columnIndex];
                const chunk = column ? valuesOf(column) : [];
                this.rowIndices.forEach((row, place) => {
                    if (row >= chunkStart && row < message.subsetEndIndex) {
                        values[i][place] = plainValueOf(chunk[row - chunkStart]);
                    }
                });
            });
            if (message.progress < 1) {
                return;
            }
            if (message.subsetEndIndex <= lastRow) {
                this.end("failed", "the backend did not send all rows");
            } else {
                this.finishWith(values);
            }
        });
        requestId = backendService.setCatalogFilterRequest(
            new CARTA.CatalogFilterRequest({
                fileId: this.request.catalogId,
                filterConfigs: filters.configs,
                columnIndices,
                subsetStartIndex: firstRow,
                subsetDataSize: lastRow - firstRow + 1,
                imageBounds: new CARTA.CatalogImageBounds(overlayAxes),
                sortColumn,
                sortingType
            })
        );
        if (requestId === false) {
            this.end("failed", "the request could not be sent");
        }
    }

    private finishWith(values: CatalogValue[][]) {
        const {catalogId, columns, start} = this.request;
        this.finish({
            catalogId,
            start,
            count: this.rowIndices.length,
            total: this.total,
            rowIndices: this.rowIndices,
            columns: Object.fromEntries(columns.map((name, i) => [name, values[i]]))
        });
    }

    get settings(): CatalogRowsRequest {
        return {...this.request, columns: [...this.request.columns]};
    }

    /** Ends the job. The rows that still arrive are dropped. */
    cancel() {
        this.end("cancelled");
    }

    protected onEnd() {
        super.onEnd();
        this.subscription?.unsubscribe();
        this.subscription = undefined;
    }
}
