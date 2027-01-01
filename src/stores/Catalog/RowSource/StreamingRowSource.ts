import {CARTA} from "carta-protobuf";
import {isEqual} from "lodash";
import {action, computed, makeObservable, observable} from "mobx";

import {CatalogUpdateMode} from "enums";
import {clamp, joinWholeNumbers, type ProcessedColumnData, ProtobufProcessing} from "utilities";

import {type CatalogActiveQuery, type CatalogRowFilters, type CatalogRowRestore, type CatalogRowSource, NO_ACTIVE_QUERY, rowQueryOf} from "./CatalogRowSource";

/**
 * The rows of a catalog read from a file, which stay with the backend and stream in a chunk at a
 * time. Filtering and sorting are the backend's, so changing either drops the rows held and asks
 * for them again.
 */
export class StreamingRowSource implements CatalogRowSource {
    /** How many rows a catalog shows before any are asked for. A reset asks for this many again. */
    public static readonly INIT_TABLE_ROWS = 50;
    private static readonly DataChunkSize = 50;
    /** The rows that a scroll asks for. A table with many columns gets fewer, but not fewer than `DataChunkSize`. */
    private static readonly ScrollChunkSize = 1000;
    private static readonly ScrollChunkCells = 20_000;

    /**
     * Shallow so that replacing a column marks the data as changed. Rows stream in a chunk at a
     * time, and anything computed from a column has to see them; the column arrays themselves stay
     * plain, since they can hold millions of values.
     */
    @observable.shallow private rows: Map<number, ProcessedColumnData>;
    /** Changes when a column object is updated without changing the shallow map itself. */
    @observable private dataVersion = 0;
    @observable dataGeneration = 0;
    @observable visibleRowCount: number;
    /** How many rows of the Active Query's result have been loaded, which the next chunk starts from. */
    @observable loadedRowCount: number;
    /** How many rows pass the Active Query, once the backend has said. */
    @observable filteredRowCount: number | undefined = undefined;
    @observable progress: number | undefined = undefined;
    @observable rowLimit: number;
    @observable mode: CatalogUpdateMode = CatalogUpdateMode.TableUpdate;
    @observable isLoading = false;
    @observable isStreaming = false;
    @observable isFetchingColumns = false;
    @observable.ref activeQuery: CatalogActiveQuery = NO_ACTIVE_QUERY;
    /** The query that the rows held, and the count of them, belong to */
    @observable.ref private heldQuery: CatalogActiveQuery = NO_ACTIVE_QUERY;
    /** The columns a request asks for when it is not given its own. */
    private columnIndices: number[];

    constructor(
        private readonly fileId: number,
        private readonly dataSize: number,
        preview: Map<number, ProcessedColumnData>,
        columnIndices: number[]
    ) {
        this.rows = preview;
        this.columnIndices = columnIndices;
        this.rowLimit = dataSize;
        this.visibleRowCount = this.loadedRowCount = Math.min(dataSize, StreamingRowSource.INIT_TABLE_ROWS);
        makeObservable(this);
    }

    get data(): Map<number, ProcessedColumnData> {
        void this.dataVersion;
        return this.rows;
    }

    get originalData(): Map<number, ProcessedColumnData> {
        return this.data;
    }

    get matchingRowCount(): number {
        return this.filteredRowCount ?? this.dataSize;
    }

    @computed get canLoadMore(): boolean {
        const available = this.filteredRowCount !== undefined && isFinite(this.filteredRowCount) ? this.filteredRowCount : this.dataSize;
        return this.loadedRowCount < available && this.loadedRowCount < this.rowLimit;
    }

    get tableOrder(): number[] | undefined {
        return undefined;
    }

    getSortedIndices(tableRows: number[]): number[] {
        return tableRows;
    }

    getOriginIndices(dataRows: number[]): number[] {
        return dataRows;
    }

    /** Whether the rows held are those of the Active Query. Not so between a change of the query and the request for its rows. */
    @computed get hasRowsOfActiveQuery(): boolean {
        return isEqual(rowQueryOf(this.heldQuery), rowQueryOf(this.activeQuery));
    }

    @computed get isLoadingForOverlay(): boolean {
        return !this.isFetchingColumns && this.mode === CatalogUpdateMode.ViewUpdate;
    }

    @action setRowLimit(rowLimit: number) {
        this.rowLimit = rowLimit;
        this.visibleRowCount = Math.min(this.loadedRowCount, rowLimit);
    }

    @action setColumns(columnIndices: number[]) {
        this.columnIndices = columnIndices;
    }

    @action setActiveQuery(filters: CatalogRowFilters, sortColumn: string | null, sortingType: CARTA.SortingType | null, columnIndices: number[]) {
        this.activeQuery = {...this.activeQuery, filters, sortColumn, sortingType};
        this.columnIndices = columnIndices;
    }

    @action applyFilters(filters: CatalogRowFilters, columnIndices: number[]): CARTA.CatalogFilterRequest {
        this.activeQuery = {...this.activeQuery, filters};
        this.dropRows();
        this.columnIndices = columnIndices;
        return this.buildRequest(this.nextRange());
    }

    @action fetchColumns(filters: CatalogRowFilters, columnIndices: number[]): CARTA.CatalogFilterRequest {
        this.mode = CatalogUpdateMode.TableUpdate;
        // Without a row, such as just after a filter, these are the first rows, not more columns of those that are here.
        this.isFetchingColumns = this.loadedRowCount > 0;
        return this.applyFilters(filters, columnIndices);
    }

    @action sortBy(columnName: string | null, sortingType: CARTA.SortingType | null): CARTA.CatalogFilterRequest {
        this.activeQuery = {...this.activeQuery, sortColumn: columnName, sortingType};
        this.dropRows();
        return this.buildRequest(this.nextRange());
    }

    @action loadMore(columnIndices: number[]): CARTA.CatalogFilterRequest | undefined {
        if (this.isLoading || this.mode !== CatalogUpdateMode.TableUpdate || !this.canLoadMore) {
            return undefined;
        }
        const scrollSize = Math.floor(StreamingRowSource.ScrollChunkCells / Math.max(columnIndices.length, 1));
        // Without a row, this asks again for the first ones, which a lost connection interrupted.
        const range = this.nextRange(this.loadedRowCount > 0 ? clamp(scrollSize, StreamingRowSource.DataChunkSize, StreamingRowSource.ScrollChunkSize) : undefined);
        this.columnIndices = columnIndices;
        this.isLoading = true;
        return this.buildRequest(range);
    }

    @action loadForOverlay(shouldStartFromFirstRow = false): CARTA.CatalogFilterRequest | undefined {
        if (!this.canLoadMore) {
            this.mode = CatalogUpdateMode.ViewUpdate;
            return undefined;
        }
        if (shouldStartFromFirstRow) {
            this.dropRows();
        }
        this.mode = CatalogUpdateMode.ViewUpdate;
        this.isStreaming = true;
        return this.buildRequest(this.nextRange());
    }

    /**
     * Drop the rows held and ask again, with the Active Query, for the rows a saved catalog had. An
     * online catalog holds every row, so only a streaming source is restored this way.
     */
    @action restore({columnIndices, minRows, isForOverlay}: CatalogRowRestore): CARTA.CatalogFilterRequest {
        this.dropRows();
        this.mode = isForOverlay ? CatalogUpdateMode.ViewUpdate : CatalogUpdateMode.TableUpdate;
        const range = this.nextRange();
        this.columnIndices = columnIndices;
        this.isStreaming = true;
        return this.buildRequest({start: range.start, size: Math.max(range.size, minRows)});
    }

    @action reset(columnIndices: number[]): CARTA.CatalogFilterRequest {
        this.dropRows();
        this.filteredRowCount = undefined;
        this.isLoading = false;
        this.isStreaming = false;
        this.activeQuery = this.heldQuery = NO_ACTIVE_QUERY;
        this.columnIndices = columnIndices;
        // The first rows are sized by the row limit being reset, not the one it is reset to.
        const request = this.buildRequest({start: 0, size: Math.min(StreamingRowSource.INIT_TABLE_ROWS, this.rowLimit, this.dataSize)});
        this.rowLimit = this.dataSize;
        return request;
    }

    @action accept(response: CARTA.CatalogFilterResponse): Map<number, ProcessedColumnData> {
        const chunk = ProtobufProcessing.processCatalogData(response.columns);
        const chunkSize = response.subsetDataSize;
        const startIndex = response.subsetEndIndex - chunkSize;
        const allocationSize = response.requestEndIndex;
        this.filteredRowCount = response.filterDataSize;

        if (this.loadedRowCount <= this.filteredRowCount) {
            const visibleRowCount = this.isFetchingColumns ? this.visibleRowCount : Math.min(this.rowLimit, this.visibleRowCount + chunkSize);
            chunk.forEach((newColumn, key) => {
                const column = this.rows.get(key);
                if (!column) {
                    this.rows.set(key, newColumn);
                } else if (column.dataType !== CARTA.ColumnType.UnsupportedType) {
                    // Before `data`, which can be filled in place
                    const wholeNumbers = joinWholeNumbers(column, newColumn, startIndex, allocationSize);
                    this.rows.set(key, {
                        ...column,
                        ...(wholeNumbers && {wholeNumbers}),
                        data: StreamingRowSource.fillAllocatedArray(column.data as Array<unknown>, newColumn.data as Array<unknown>, startIndex, allocationSize) as ProcessedColumnData["data"]
                    });
                }
            });
            this.visibleRowCount = visibleRowCount;
            this.loadedRowCount = response.subsetEndIndex;
        }
        this.dataVersion++;

        // A column fetch lasts until its final response, whichever request that answers.
        if (this.isFetchingColumns && response.progress >= 1) {
            this.isFetchingColumns = false;
        }
        this.progress = response.progress;
        if (response.progress === 1) {
            this.isLoading = false;
            this.isStreaming = false;
        }
        return chunk;
    }

    @action abandon() {
        this.isLoading = false;
        this.isStreaming = false;
    }

    /** Clear the rows held for a new query, unless the rows on their way only add columns to rows of the same query. */
    private dropRows() {
        if (!this.isFetchingColumns || !this.hasRowsOfActiveQuery) {
            this.isFetchingColumns = false;
            this.heldQuery = this.activeQuery;
            this.mode = CatalogUpdateMode.TableUpdate;
            this.rows.clear();
            this.dataGeneration++;
            this.visibleRowCount = 0;
            this.loadedRowCount = 0;
        }
        this.isLoading = true;
    }

    /** Where the next request starts and how many rows it asks for, from the rows held and what they are wanted for. */
    private nextRange(chunkSize = StreamingRowSource.DataChunkSize): {start: number; size: number} {
        if (this.rowLimit <= this.visibleRowCount || this.isFetchingColumns) {
            return {start: 0, size: this.isFetchingColumns ? this.loadedRowCount : this.rowLimit};
        }
        const remaining = this.rowLimit - this.visibleRowCount;
        if (this.mode === CatalogUpdateMode.TableUpdate) {
            return {start: this.loadedRowCount, size: remaining < chunkSize && remaining > 0 ? remaining : chunkSize};
        }
        return {start: this.loadedRowCount, size: remaining};
    }

    private buildRequest({start, size}: {start: number; size: number}): CARTA.CatalogFilterRequest {
        const {filters, sortColumn, sortingType} = this.activeQuery;
        return new CARTA.CatalogFilterRequest({
            fileId: this.fileId,
            filterConfigs: filters.configs,
            columnIndices: this.columnIndices,
            subsetStartIndex: start,
            subsetDataSize: size,
            // Without a type, the backend would sort upward.
            sortColumn: sortingType === null ? undefined : sortColumn,
            sortingType
        });
    }

    private static fillAllocatedArray<T>(existingArray: Array<T>, newArray: Array<T>, insertionIndex: number, allocationSize: number): Array<T> {
        const newDataSize = newArray.length;
        let destArr: Array<T>;
        // fill in-place
        if (existingArray.length === allocationSize) {
            destArr = existingArray;
            for (let i = 0; i < newDataSize; i++) {
                destArr[i + insertionIndex] = newArray[i];
            }
        } else {
            // Create a new array and copy across up to the insertion index
            destArr = new Array<T>(allocationSize);
            for (let i = 0; i < insertionIndex; i++) {
                destArr[i] = existingArray[i];
            }

            for (let i = 0; i < newDataSize; i++) {
                destArr[i + insertionIndex] = newArray[i];
            }
        }
        return destArr;
    }
}
