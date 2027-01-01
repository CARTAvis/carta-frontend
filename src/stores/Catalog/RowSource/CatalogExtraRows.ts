import {CARTA} from "carta-protobuf";
import {action, computed, makeObservable, observable} from "mobx";

import {type ProcessedColumnData, ProtobufProcessing} from "utilities";

import {type PlotDemand, PlotRowSource, type RowRange} from "./PlotRowSource";
import {SelectedRowSource} from "./SelectedRowSource";
import {type StreamingRowSource} from "./StreamingRowSource";

/** The rows that one request for a reading asks for. It takes little time to send, so the table can go in between. */
const READING_ROWS = 100_000;

interface ExtraRequest {
    source: "plots" | "selected" | "reading" | "stop";
    /** What a request for a reading is for */
    reading?: RowReading;
    key: string;
    range: RowRange;
    /** The first row that has not come yet */
    next: number;
    requestId: number;
}

/** Takes the values of a row. `place` is where the row is in `columns`. */
type TakeRow = (row: number, columns: Map<number, ProcessedColumnData>, place: number) => void;

/** Rows that somebody waits for. */
interface RowReading {
    key: string;
    /** In ascending order */
    rows: readonly number[];
    columns: number[];
    take: TakeRow;
    resolve: () => void;
    reject: (error: Error) => void;
}

/**
 * The rows of a file catalog that are asked for beside those of the table: for plots, for selected rows that the table has
 * not read, and for scripts.
 *
 * The backend answers one request of a catalog at a time, and a new one stops the one before. A request of the table goes first.
 * It stops a request from here, which goes on after it where it was. The backend keeps the result of the last filters and
 * sorting, so this is cheap.
 */
export class CatalogExtraRows {
    readonly plots: PlotRowSource;
    readonly selected: SelectedRowSource;
    @observable.ref private request: ExtraRequest | undefined = undefined;
    @observable.ref private readings: readonly RowReading[] = [];
    /** How many rows of the first reading have come */
    @observable private numRead = 0;
    @observable.ref private failed: {key: string; message: string} | undefined = undefined;
    /** Whether the connection is lost, or the backend has not opened the catalog again. */
    @observable isInterrupted = false;

    constructor(
        private readonly fileId: number,
        dataSize: number,
        private readonly table: StreamingRowSource,
        getTableColumns: () => number[],
        getSelectedRows: () => readonly number[],
        /** Whether no request of the table is under way */
        private readonly isTableIdle: () => boolean
    ) {
        this.plots = new PlotRowSource(table, dataSize, getTableColumns);
        this.selected = new SelectedRowSource(table, getSelectedRows, getTableColumns, () => this.key);
        makeObservable(this);
    }

    /**
     * Reads rows of the filtered and sorted catalog, and gives each of them to `take`.
     *
     * @param rows - in ascending order
     * @returns a promise that is rejected when the rows cannot be read, or when the filters or the order change before they are here
     */
    @action read(rows: readonly number[], columns: number[], take: TakeRow): Promise<void> {
        if (!rows.length) {
            return Promise.resolve();
        }
        if (this.isInterrupted) {
            return Promise.reject(new Error("The connection to the server is interrupted"));
        }
        this.retry();
        return new Promise((resolve, reject) => (this.readings = [...this.readings, {key: this.key, rows, columns, take, resolve, reject}]));
    }

    private endReadings(message: string) {
        const {readings} = this;
        this.readings = [];
        this.numRead = 0;
        readings.forEach(({reject}) => reject(new Error(message)));
    }

    /** Whether a reading waits for rows that have other numbers now. */
    @computed private get isReadingOutdated(): boolean {
        return this.readings.some(({key}) => key !== this.key);
    }

    /** Sets what a plot draws, or undefined when it is closed. */
    @action setPlot(plot: string, demand: PlotDemand | undefined) {
        this.plots.setDemand(plot, demand);
        if (demand) {
            this.retry();
        }
    }

    @computed private get key(): string {
        const {filters, order} = this.plots.query;
        return `${order}\n${filters}`;
    }

    /** Why rows are missing, if nobody is asking for them. */
    @computed get failure(): string | undefined {
        return this.failed?.key === this.key ? this.failed.message : undefined;
    }

    @computed private get wanted(): Pick<ExtraRequest, "source" | "reading" | "range"> | undefined {
        if (this.selected.nextRange) {
            return {source: "selected", range: this.selected.nextRange};
        }
        if (this.readings.length) {
            const [reading] = this.readings;
            const rows = reading.rows.slice(this.numRead, this.numRead + READING_ROWS);
            return {source: "reading", reading, range: {columns: reading.columns, start: 0, size: rows.length, rows}};
        }
        return this.plots.nextRange && {source: "plots", range: this.plots.nextRange};
    }

    /** Whether a request that is under way brings what its source still needs. */
    private isWanted({source, range, next}: ExtraRequest): boolean {
        if (source === "plots") {
            return this.plots.isWanted(range.columns, next);
        }
        return source !== "selected" || this.selected.isWanted(range.rows);
    }

    /** Whether there is a request to send. */
    @computed private get shouldSend(): boolean {
        const {wanted, request} = this;
        if (this.failure !== undefined || !this.isTableIdle()) {
            return false;
        }
        if (!wanted) {
            return request !== undefined && request.source !== "stop";
        }
        return !(request?.key === this.key && request.source === wanted.source && request.reading === wanted.reading && this.isWanted(request));
    }

    /** Whether `next` has something to do. */
    @computed get hasWork(): boolean {
        return this.isReadingOutdated || (!this.isInterrupted && (this.plots.canSettle(this.isTableIdle()) || this.shouldSend));
    }

    /** Uses the rows that the table has, and calls `send` with a request for the others. `send` returns the ID of the request, or false. */
    @action next(send: (request: CARTA.CatalogFilterRequest) => number | false) {
        if (this.isReadingOutdated) {
            this.endReadings("The filters or the order changed");
        }
        this.plots.settle(this.isTableIdle());
        if (!this.shouldSend) {
            return;
        }
        // Nobody needs the rest any more, such as after a plot was closed. A request without rows stops the backend.
        const {source, reading, range} = this.wanted ?? {source: "stop" as const, reading: undefined, range: {columns: [], start: 0, size: 0} as RowRange};
        const {filters, sortColumn, sortingType} = this.table.activeQuery;
        const requestId = send(
            new CARTA.CatalogFilterRequest({
                fileId: this.fileId,
                filterConfigs: filters.configs,
                columnIndices: range.columns,
                subsetStartIndex: range.start,
                subsetDataSize: range.size,
                rows: range.rows?.slice(),
                sortColumn: sortingType === null ? undefined : sortColumn,
                sortingType
            })
        );
        if (requestId === false) {
            this.fail("The request could not be sent");
        } else {
            this.request = {source, reading, range, requestId, next: range.start, key: this.key};
        }
    }

    /** Takes an answer. Returns false if it does not belong to a request from here. */
    @action accept(response: CARTA.CatalogFilterResponse, requestId: number | undefined): boolean {
        const {request} = this;
        if (!request || request.requestId !== requestId) {
            return false;
        }
        const isLast = response.progress >= 1;
        this.request = isLast ? undefined : {...request, next: response.subsetEndIndex};
        if (request.key !== this.key || request.source === "stop") {
            return true;
        }
        if (response.outcome?.code) {
            this.fail(response.outcome.message || "The server did not send the rows");
            return true;
        }
        const {columns, size, rows} = request.range;
        const startBefore = this.plots.nextRange?.start;
        if (request.source === "plots") {
            this.plots.accept(response, columns);
        } else if (request.source === "selected") {
            this.selected.accept(response, rows ?? [], isLast);
        } else if (request.reading === this.readings[0]) {
            this.acceptReading(response, rows ?? []);
        }
        const isShort = rows ? response.subsetEndIndex < size : !response.subsetDataSize && startBefore !== undefined && this.plots.nextRange?.start === startBefore;
        if (isLast && isShort) {
            // The same request again would bring nothing either.
            this.fail("The server sent fewer rows than the catalog has");
        }
        return true;
    }

    private acceptReading(response: CARTA.CatalogFilterResponse, requested: readonly number[]) {
        const [{rows, take, resolve}] = this.readings;
        const columns = ProtobufProcessing.processCatalogData(response.columns);
        requested.slice(response.subsetEndIndex - response.subsetDataSize, response.subsetEndIndex).forEach((row, place) => take(row, columns, place));
        this.numRead += response.subsetDataSize;
        if (this.numRead >= rows.length) {
            this.readings = this.readings.slice(1);
            this.numRead = 0;
            resolve();
        }
    }

    @action private fail(message: string) {
        this.endReadings(message);
        this.plots.drawLoadedRows();
        this.request = undefined;
        this.failed = {key: this.key, message};
    }

    /** A request of the table has stopped the one from here. */
    @action stopped() {
        this.request = undefined;
    }

    /** The connection is lost. */
    @action interrupt() {
        this.request = undefined;
        this.isInterrupted = true;
        this.plots.drawLoadedRows();
        this.endReadings("The connection to the server was lost");
    }

    /** The backend has the catalog again. */
    @action resume() {
        this.isInterrupted = false;
        this.retry();
    }

    /** Tries again after a failure. */
    @action retry() {
        this.failed = undefined;
    }

    /** Drops all rows, because the file is another one now, or closed. */
    @action clear() {
        this.endReadings("The catalog was closed or replaced");
        this.request = undefined;
        this.plots.clear();
        this.selected.clear();
    }
}
