import {type CARTA} from "carta-protobuf";
import {action, computed, makeObservable, observable} from "mobx";

import {type ProcessedColumnData, ProtobufProcessing} from "utilities";

import {type RowRange} from "./PlotRowSource";
import {type StreamingRowSource} from "./StreamingRowSource";

/** The most rows of one request. */
const MAX_ROWS = 1000;
/** Rows that are not selected are read too if they are so few between two selected ones. A request for each row takes longer. */
const MAX_GAP = 100;

/** Rows of the file, from `start` on. */
interface HeldRows {
    start: number;
    columns: Map<number, ProcessedColumnData>;
}

/**
 * The selected rows that the table shows alone, but has not read, because they were selected in a plot. Only those in view are
 * asked for.
 */
export class SelectedRowSource {
    @observable.ref private view = {first: 0, last: MAX_GAP};
    @observable.ref private held: {key: string; rows: Map<number, HeldRows>} = {key: "", rows: new Map()};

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

    /** Sets which lines of the table are in view. */
    @action setView(first: number, last: number) {
        if (first !== this.view.first || last !== this.view.last) {
            this.view = {first, last};
        }
    }

    @computed private get key(): string {
        return `${this.getTableColumns().join()}\n${this.getQueryKey()}`;
    }

    /** The rows that are held, by their number. */
    @computed get rows(): ReadonlyMap<number, HeldRows> {
        return this.held.key === this.key ? this.held.rows : new Map();
    }

    @computed get nextRange(): RowRange | undefined {
        const {first, last} = this.view;
        const missing = this.getRows()
            .slice(Math.max(0, first), last + 1)
            .filter(row => row >= this.table.loadedRowCount && !this.rows.has(row))
            .sort((a, b) => a - b);
        if (!missing.length) {
            return undefined;
        }
        const start = missing[0];
        let end = start;
        for (const row of missing) {
            if (row - end > MAX_GAP || row - start >= MAX_ROWS) {
                break;
            }
            end = row;
        }
        return {columns: this.getTableColumns(), start, size: end - start + 1};
    }

    @action accept(response: CARTA.CatalogFilterResponse) {
        const start = response.subsetEndIndex - response.subsetDataSize;
        const added: HeldRows = {start, columns: ProtobufProcessing.processCatalogData(response.columns)};
        const rows = new Map(this.rows);
        for (let row = start; row < response.subsetEndIndex; row++) {
            rows.set(row, added);
        }
        this.held = {key: this.key, rows};
    }

    @action clear() {
        this.held = {key: "", rows: new Map()};
    }
}
