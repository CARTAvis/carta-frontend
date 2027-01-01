import {type CARTA} from "carta-protobuf";
import {action, computed, makeObservable, observable} from "mobx";

import {type ProcessedColumnData, ProtobufProcessing, type TypedArray} from "utilities";

import {type RowQuery, rowQueryOf} from "./CatalogRowSource";
import {type StreamingRowSource} from "./StreamingRowSource";

/** What a plot draws. Columns are given by their index in the file. */
export interface PlotDemand {
    columns: number[];
    /** Whether the plot needs the row numbers of the table, and not only the values, such as to show selected rows. */
    shouldHaveRowNumbers: boolean;
}

/** The rows that a plot has. */
export interface PlotRowsState {
    numLoaded: number;
    /** All rows that the plot is to have, or undefined before the backend says how many rows pass the filters. */
    numRows: number | undefined;
    isComplete: boolean;
}

/** Rows to ask for. */
export interface RowRange {
    columns: number[];
    start: number;
    size: number;
    /** Only these rows, in ascending order. Then `start` counts in this list. */
    rows?: readonly number[];
}

/** The values of a column, in the order and with the filters that they were asked for with. */
class PlotColumn {
    @observable.ref data: TypedArray = new Float64Array(0);
    @observable numLoaded = 0;
    /** The rows that the plots draw. It follows `numLoaded` in a few large steps, because drawing millions of rows takes long. */
    @observable private numDrawn = 0;

    constructor(
        readonly index: number,
        readonly query: RowQuery,
        /** How many rows the plots are to have */
        private readonly getNumRows: () => number
    ) {
        makeObservable(this);
    }

    /** The values to draw. They stay the same object until there is more to draw. */
    @computed get values(): TypedArray {
        return this.data.subarray(0, this.numShown);
    }

    /** Apart from `values`, which would be another object after each part otherwise. */
    @computed private get numShown(): number {
        const numRows = this.getNumRows();
        return this.numLoaded >= numRows ? numRows : this.numDrawn;
    }

    hold(data: ProcessedColumnData["data"], numRows: number) {
        this.data = toNumbers(data);
        this.numLoaded = this.numDrawn = numRows;
    }

    add(values: TypedArray, start: number, numRows: number) {
        // Whole numbers come as floats in the parts where a value is missing.
        const isOtherType = this.numLoaded > 0 && values.constructor !== this.data.constructor && !(this.data instanceof Float64Array);
        if (this.data.length < numRows || isOtherType) {
            const arrayType = this.numLoaded > 0 && values.constructor !== this.data.constructor ? Float64Array : (values.constructor as new (length: number) => TypedArray);
            const data = new arrayType(Math.max(numRows, this.numLoaded));
            data.set(this.data.subarray(0, this.numLoaded));
            this.data = data;
        }
        if (start >= this.data.length) {
            return;
        }
        this.data.set(values.subarray(0, this.data.length - start), start);
        this.numLoaded = Math.max(this.numLoaded, Math.min(this.data.length, start + values.length));
        if (this.numLoaded >= numRows || this.numLoaded >= 2 * this.numDrawn) {
            this.drawAll();
        }
    }

    drawAll() {
        this.numDrawn = this.numLoaded;
    }
}

function toNumbers(data: ProcessedColumnData["data"]): TypedArray {
    return ArrayBuffer.isView(data) ? data : Float64Array.from((data ?? []) as number[]);
}

const NO_VALUES = new Float64Array(0);

/**
 * The columns that the plots of a file catalog draw, apart from the rows of the table. A plot gets every row that passes the
 * filters, up to the row limit. Two plots of a column share its values, and a column that no plot draws is dropped.
 */
export class PlotRowSource {
    private readonly demands = observable.map<string, PlotDemand>({}, {deep: false});
    private readonly columns = observable.map<string, PlotColumn>({}, {deep: false});
    @observable.ref private counted: {filters: string; numRows: number} | undefined = undefined;

    constructor(
        private readonly table: StreamingRowSource,
        private readonly dataSize: number,
        private readonly getTableColumns: () => number[]
    ) {
        makeObservable(this);
    }

    @computed.struct get query(): RowQuery {
        return rowQueryOf(this.table.activeQuery);
    }

    /** The rows that pass the filters. Undefined before the backend says how many. */
    @computed get numMatching(): number | undefined {
        const {filters} = this.query;
        return filters ? (this.counted?.filters === filters ? this.counted.numRows : undefined) : this.dataSize;
    }

    /** The rows that a plot is to have. */
    @computed get numRows(): number | undefined {
        return this.numMatching === undefined ? undefined : Math.min(this.numMatching, this.table.rowLimit);
    }

    @action setDemand(plot: string, demand: PlotDemand | undefined) {
        if (demand) {
            this.demands.set(plot, {...demand, columns: [...new Set(demand.columns)]});
        } else {
            this.demands.delete(plot);
        }
    }

    /** The values of a column to draw. See `hasTableOrder` for the order of the rows. */
    getValues(plot: string, column: number): TypedArray {
        const demand = this.demands.get(plot);
        return (demand && this.columns.get(keyOf(column, this.queryOf(demand)))?.values) ?? NO_VALUES;
    }

    getState(plot: string): PlotRowsState {
        const demand = this.demands.get(plot);
        const {numRows} = this;
        const query = demand && this.queryOf(demand);
        const numLoaded = query ? Math.min(numRows ?? Infinity, ...demand.columns.map(column => this.columns.get(keyOf(column, query))?.numLoaded ?? 0)) : 0;
        return {numLoaded, numRows, isComplete: demand !== undefined && numRows !== undefined && numLoaded >= numRows};
    }

    /** Whether row `n` of the plot is row `n` of the table. Not so after a sort, if the plot has all rows and did not need them again. */
    hasTableOrder(plot: string): boolean {
        const demand = this.demands.get(plot);
        return !demand || this.queryOf(demand).order === this.query.order;
    }

    /** Draws all rows that are here. */
    @action drawLoadedRows() {
        this.columns.forEach(column => column.drawAll());
    }

    /** What the plots still need. All columns of a request start at the same row. */
    @computed get nextRange(): RowRange | undefined {
        const {missing} = this;
        if (!missing.size) {
            return undefined;
        }
        const numLoaded = [...missing.values()];
        const start = Math.min(...numLoaded);
        const end = Math.min(this.dataSize, this.table.rowLimit, ...numLoaded.filter(num => num > start));
        return {columns: [...missing.keys()].filter(column => missing.get(column) === start), start, size: end - start};
    }

    /** Whether a request that goes on with these columns at row `next` brings what the plots need next, and nothing that they do not need. */
    isWanted(columns: number[], next: number): boolean {
        const range = this.nextRange;
        return range?.start === next && range.columns.every(column => columns.includes(column)) && columns.every(column => this.missing.has(column));
    }

    /** Whether `settle` would change something. */
    canSettle(isTableIdle: boolean): boolean {
        return this.unused.length > 0 || (isTableIdle && (this.isCountKnownByTable || this.heldByTable.length > 0));
    }

    /** Drops the columns that no plot draws, and takes those that the table has whole. */
    @action settle(isTableIdle: boolean) {
        this.unused.forEach(key => this.columns.delete(key));
        if (!isTableIdle) {
            return;
        }
        if (this.isCountKnownByTable) {
            this.counted = {filters: this.query.filters, numRows: this.table.filteredRowCount!};
        }
        for (const index of this.heldByTable) {
            this.columnOf(index).hold(this.table.data.get(index)?.data, this.numRows!);
        }
    }

    /** Takes an answer to a request for `columns`. */
    @action accept(response: CARTA.CatalogFilterResponse, columns: number[]) {
        this.counted = {filters: this.query.filters, numRows: response.filterDataSize};
        const numRows = this.numRows ?? 0;
        const chunk = ProtobufProcessing.processCatalogData(response.columns);
        const start = response.subsetEndIndex - response.subsetDataSize;
        if (response.subsetDataSize > 0) {
            for (const index of columns) {
                this.columnOf(index).add(toNumbers(chunk.get(index)?.data), start, numRows);
            }
        }
    }

    @action clear() {
        this.columns.clear();
        this.counted = undefined;
    }

    /** The columns that the plots need in the order of the table and that have not all rows, with the number of their rows. */
    @computed private get missing(): Map<number, number> {
        const missing = new Map<number, number>();
        this.demands.forEach(demand => {
            const query = this.queryOf(demand);
            demand.columns.forEach(index => {
                const numLoaded = this.columns.get(keyOf(index, query))?.numLoaded ?? 0;
                if (numLoaded < (this.numRows ?? Infinity)) {
                    missing.set(index, numLoaded);
                }
            });
        });
        return missing;
    }

    /** The filters and the order of the values that a plot draws. All columns of a plot have the same. */
    private queryOf({columns, shouldHaveRowNumbers}: PlotDemand): RowQuery {
        const {query, numRows} = this;
        if (!shouldHaveRowNumbers && numRows && numRows === this.numMatching) {
            // All rows are there, so another order gives the same plot.
            const isWhole = (candidate: RowQuery) => columns.every(column => (this.columns.get(keyOf(column, candidate))?.numLoaded ?? 0) >= numRows);
            const held = [...this.columns.values()].map(column => column.query).filter(({filters}) => filters === query.filters);
            return [query, ...held].find(isWhole) ?? query;
        }
        return query;
    }

    @computed private get unused(): string[] {
        const used = new Set<string>();
        this.demands.forEach(demand => demand.columns.forEach(column => used.add(keyOf(column, this.queryOf(demand)))));
        return [...this.columns.keys()].filter(key => !used.has(key));
    }

    @computed private get isCountKnownByTable(): boolean {
        const {loadedRowCount, filteredRowCount, isFetchingColumns, hasRowsOfActiveQuery} = this.table;
        return hasRowsOfActiveQuery && this.demands.size > 0 && this.numMatching === undefined && loadedRowCount > 0 && filteredRowCount !== undefined && !isFetchingColumns;
    }

    /** The missing columns that the table has whole */
    @computed private get heldByTable(): number[] {
        const {table, numRows} = this;
        if (!numRows || table.loadedRowCount < numRows || table.isFetchingColumns || !table.hasRowsOfActiveQuery || !this.missing.size) {
            return [];
        }
        const tableColumns = this.getTableColumns();
        return [...this.missing.keys()].filter(index => tableColumns.includes(index) && (table.data.get(index)?.data?.length ?? 0) >= numRows);
    }

    private columnOf(index: number): PlotColumn {
        const key = keyOf(index, this.query);
        let column = this.columns.get(key);
        if (!column) {
            column = new PlotColumn(index, this.query, () => this.numRows ?? Infinity);
            this.columns.set(key, column);
        }
        return column;
    }
}

function keyOf(column: number, {filters, order}: RowQuery): string {
    return `${column}\n${order}\n${filters}`;
}
