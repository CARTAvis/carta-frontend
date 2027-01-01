import {type CARTA} from "carta-protobuf";
import {action, computed, makeObservable, observable} from "mobx";

import {filterProcessedColumnData, type ProcessedColumnData, ProtobufProcessing} from "utilities";

import {type RowRange} from "./PlotRowSource";
import {type StreamingRowSource} from "./StreamingRowSource";

/** About as many values as the backend sends in the time that another request takes. So many that nobody needs are read between two rows. */
const MAX_GAP_VALUES = 200_000;
/** The lines that are read when nobody knows how many are in view. */
const DEFAULT_LINES = 100;

/** Returns what one request reads of `rows`, which are in ascending order, from the place `first` on. */
export function nextRangeOf(rows: readonly number[], first: number, columns: number[]): RowRange {
    const maxGap = MAX_GAP_VALUES / Math.max(1, columns.length);
    const start = rows[first];
    let end = start;
    for (let i = first + 1; i < rows.length && rows[i] - end <= maxGap; i++) {
        end = rows[i];
    }
    return {columns, start, size: end - start + 1};
}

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
        return this.missing.length ? nextRangeOf(this.missing, 0, this.getTableColumns()) : undefined;
    }

    @action accept(response: CARTA.CatalogFilterResponse) {
        const end = response.subsetEndIndex;
        const start = end - response.subsetDataSize;
        // The rows between them are not kept.
        const selected = this.getRows().filter(row => row >= start && row < end);
        const places = selected.map(row => row - start);
        const columns = new Map(Array.from(ProtobufProcessing.processCatalogData(response.columns), ([index, column]) => [index, filterProcessedColumnData(column, places)]));
        const rows = new Map(this.rows);
        selected.forEach((row, place) => rows.set(row, {place, columns}));
        this.held = {key: this.key, rows};
    }

    @action clear() {
        this.held = {key: "", rows: new Map()};
    }
}
