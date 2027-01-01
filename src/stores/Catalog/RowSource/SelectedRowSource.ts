import {type CARTA} from "carta-protobuf";
import {action, computed, makeObservable, observable} from "mobx";

import {type ProcessedColumnData, ProtobufProcessing} from "utilities";

import {type RowRange} from "./PlotRowSource";
import {type StreamingRowSource} from "./StreamingRowSource";

/** The lines that are read when nobody knows how many are in view. */
const DEFAULT_LINES = 100;

/** The place of a selected row in the columns that were read with it. */
interface HeldRow {
    place: number;
    columns: Map<number, ProcessedColumnData>;
}

/**
 * The selected rows that the table shows alone, but has not read, because they were selected in a plot. Only those in view are
 * asked for.
 */
export class SelectedRowSource {
    @observable.ref private view = {first: 0, last: DEFAULT_LINES};
    @observable.ref private held: {key: string; rows: Map<number, HeldRow>} = {key: "", rows: new Map()};
    /** The rows of an answer that is not complete */
    private arrived = new Map<number, HeldRow>();

    constructor(
        private readonly table: StreamingRowSource,
        /** The rows that the table shows alone, in its order */
        private readonly getRows: () => readonly number[],
        private readonly getTableColumns: () => number[],
        /** Changes when a row number stands for another row. */
        private readonly getQueryKey: () => string
    ) {
        makeObservable(this);
    }

    /** Sets which lines of the table are in view. Without `last`, the table can show more lines than it has now. */
    @action setView(first: number, last: number = first + DEFAULT_LINES) {
        if (first !== this.view.first || last !== this.view.last) {
            this.view = {first, last};
        }
    }

    @computed private get key(): string {
        return `${this.getTableColumns().join()}\n${this.getQueryKey()}`;
    }

    /** The rows that are held, by their number. */
    @computed get rows(): ReadonlyMap<number, HeldRow> {
        return this.held.key === this.key ? this.held.rows : new Map();
    }

    /** The rows in view that are missing, in ascending order */
    @computed private get missing(): number[] {
        const {first, last} = this.view;
        return this.getRows()
            .slice(Math.max(0, first), last + 1)
            .filter(row => row >= this.table.loadedRowCount && !this.rows.has(row))
            .sort((a, b) => a - b);
    }

    @computed get nextRange(): RowRange | undefined {
        const {missing} = this;
        return missing.length ? {columns: this.getTableColumns(), start: 0, size: missing.length, rows: missing} : undefined;
    }

    /** Whether a request for these rows brings all that are missing. */
    isWanted(rows: readonly number[] = []): boolean {
        const requested = new Set(rows);
        return this.missing.every(row => requested.has(row));
    }

    /** Takes a part of the answer to a request for `requested`. The table gets the rows with the last part. */
    @action accept(response: CARTA.CatalogFilterResponse, requested: readonly number[], isLast: boolean) {
        const start = response.subsetEndIndex - response.subsetDataSize;
        if (start === 0) {
            this.arrived.clear();
        }
        const columns = ProtobufProcessing.processCatalogData(response.columns);
        requested.slice(start, response.subsetEndIndex).forEach((row, place) => this.arrived.set(row, {place, columns}));
        if (isLast) {
            this.held = {key: this.key, rows: new Map([...this.rows, ...this.arrived])};
            this.arrived.clear();
        }
    }

    @action clear() {
        this.arrived.clear();
        this.held = {key: "", rows: new Map()};
    }
}
