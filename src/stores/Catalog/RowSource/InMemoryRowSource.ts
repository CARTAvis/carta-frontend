import {CARTA} from "carta-protobuf";
import {action, makeObservable, observable} from "mobx";

import {CatalogUpdateMode} from "enums";
import {type ControlHeader} from "stores";
import {filterProcessedColumnData, getInitIndexMap, getSortedIndexMap, type ProcessedColumnData} from "utilities";

import {type CatalogActiveQuery, type CatalogRowFilters, type CatalogRowSource, NO_ACTIVE_QUERY} from "./CatalogRowSource";

/** What an in-memory source reads from the catalog's table to filter and sort its rows. */
export interface InMemoryRowTable {
    readonly catalogControlHeader: Map<string, ControlHeader>;
    /** Whether any filter text in the table would filter rows. */
    readonly hasFilter: boolean;
}

/**
 * The rows of a catalog from an online query, all held here since the query returned them.
 * Filtering and sorting happen here too, so nothing is asked of the backend.
 */
export class InMemoryRowSource implements CatalogRowSource {
    @observable.shallow private rows: Map<number, ProcessedColumnData>;
    @observable visibleRowCount: number;
    /** The rows that pass the Active Query's filters, as indices into every row held. */
    @observable filterIndexMap: number[];
    /** The order the table shows the rows that pass in, as indices into them. */
    @observable sortedIndexMap: number[];
    @observable mode: CatalogUpdateMode = CatalogUpdateMode.TableUpdate;
    @observable.ref activeQuery: CatalogActiveQuery = NO_ACTIVE_QUERY;

    /** Every row is held from the start and never cleared. */
    readonly dataGeneration = 0;
    readonly filteredRowCount: number | undefined = undefined;
    readonly progress: number | undefined = undefined;
    readonly isLoading = false;
    readonly isStreaming = false;
    readonly isFetchingColumns = false;
    readonly canLoadMore = false;

    constructor(
        private readonly dataSize: number,
        data: Map<number, ProcessedColumnData>,
        private readonly table: InMemoryRowTable
    ) {
        this.rows = data;
        this.visibleRowCount = dataSize;
        this.sortedIndexMap = getInitIndexMap(this.visibleRowCount);
        this.filterIndexMap = getInitIndexMap(dataSize);
        makeObservable(this);
    }

    /** The rows that pass the Active Query's filters. */
    get data(): Map<number, ProcessedColumnData> {
        if (this.filterIndexMap.length !== this.dataSize) {
            const filteredData = new Map<number, ProcessedColumnData>();
            this.rows.forEach((columnData, i) => {
                filteredData.set(i, filterProcessedColumnData(columnData, this.filterIndexMap));
            });
            return filteredData;
        }
        return this.rows;
    }

    get originalData(): Map<number, ProcessedColumnData> {
        return this.rows;
    }

    /** Every row is held, so the table can show as many as it is told to. */
    get rowLimit(): number {
        return this.visibleRowCount;
    }

    get matchingRowCount(): number {
        return this.visibleRowCount;
    }

    get isLoadingForOverlay(): boolean {
        return this.mode === CatalogUpdateMode.ViewUpdate;
    }

    get tableOrder(): number[] {
        return this.sortedIndexMap;
    }

    getSortedIndices(tableRows: number[]): number[] {
        if (!this.sortedIndexMap.length || !tableRows.length) {
            return tableRows;
        }
        return tableRows.map(i => this.sortedIndexMap[i]);
    }

    getOriginIndices(dataRows: number[]): number[] {
        if (!this.sortedIndexMap.length || !dataRows.length) {
            return dataRows;
        }
        // Find each row's place in one pass, instead of searching the map for each row.
        const places = new Map<number, number>();
        this.sortedIndexMap.forEach((dataRow, place) => {
            if (!places.has(dataRow)) {
                places.set(dataRow, place);
            }
        });
        const indices = new Array<number>(dataRows.length);
        dataRows.forEach((i, index) => {
            const j = places.get(i);
            if (j !== undefined) {
                indices[index] = j;
            }
        });
        return indices;
    }

    /** Every row that passes the Active Query, in table order, as indices into {@link data}. The row limit does not apply. */
    getPassingRows(): number[] {
        const count = this.filterIndexMap.length;
        if (this.sortedIndexMap.length === count) {
            return this.sortedIndexMap;
        }
        const {sortColumn, sortingType} = this.activeQuery;
        return getSortedIndexMap(this.table.catalogControlHeader, {columnName: sortColumn, sortingType}, getInitIndexMap(count), true, count, this.data);
    }

    @action setRowLimit(rowLimit: number) {
        this.visibleRowCount = rowLimit;
    }

    setColumns() {
        // Every column is held already.
    }

    @action setActiveQuery(filters: CatalogRowFilters, sortColumn: string | null, sortingType: CARTA.SortingType | null) {
        this.sortBy(sortColumn, sortingType);
        this.applyFilters(filters);
    }

    @action applyFilters(filters: CatalogRowFilters): undefined {
        this.activeQuery = {...this.activeQuery, filters};
        this.filterRows(filters.configs);
        return undefined;
    }

    fetchColumns(): undefined {
        // Every column is held already.
        return undefined;
    }

    @action sortBy(columnName: string | null, sortingType: CARTA.SortingType | null): undefined {
        this.activeQuery = {...this.activeQuery, sortColumn: columnName, sortingType};
        this.sortRows();
        return undefined;
    }

    loadMore(): undefined {
        return undefined;
    }

    loadForPlot(): undefined {
        return undefined;
    }

    @action loadForOverlay(): undefined {
        this.mode = CatalogUpdateMode.ViewUpdate;
        return undefined;
    }

    @action reset(): undefined {
        this.visibleRowCount = this.dataSize;
        this.sortedIndexMap = getInitIndexMap(this.visibleRowCount);
        this.filterIndexMap = getInitIndexMap(this.dataSize);
        this.activeQuery = NO_ACTIVE_QUERY;
        return undefined;
    }

    accept(): Map<number, ProcessedColumnData> {
        return new Map();
    }

    abandon() {
        // Nothing is ever on its way.
    }

    /** Keep the rows that pass every filter on a shown column. Sort them again when a sort order is set. */
    private filterRows(filterConfigs: CARTA.FilterConfig[]) {
        this.filterIndexMap = getInitIndexMap(this.dataSize);
        filterConfigs.forEach(filterConfig => {
            const header = this.table.catalogControlHeader.get(filterConfig.columnName);
            const dataIndex = header?.dataIndex;
            if (dataIndex === undefined || dataIndex <= -1 || !header?.display) {
                return;
            }
            const column = this.rows.get(dataIndex);
            if (column?.dataType === CARTA.ColumnType.String) {
                const values = column.data as string[];
                if (filterConfig.subString !== "") {
                    this.filterIndexMap = this.filterIndexMap.filter(i => values[i]?.includes(filterConfig.subString));
                }
            } else {
                this.filterIndexMap = this.filterNumbers(column?.data as (number | null)[], filterConfig);
            }
        });
        this.visibleRowCount = this.filterIndexMap.length;
        // The earlier order has as many places as the rows that passed the earlier filters.
        this.sortedIndexMap = getInitIndexMap(this.visibleRowCount);
        if (this.activeQuery.sortColumn !== null && this.activeQuery.sortingType !== null) {
            this.sortRows();
        }
    }

    private sortRows() {
        const {sortColumn, sortingType} = this.activeQuery;
        this.sortedIndexMap = getSortedIndexMap(this.table.catalogControlHeader, {columnName: sortColumn, sortingType}, this.sortedIndexMap, this.table.hasFilter, this.visibleRowCount, this.data);
    }

    private filterNumbers(values: (number | null)[], filterConfig: CARTA.FilterConfig): number[] {
        const {value, secondaryValue} = filterConfig;
        // A comparison reads null as 0. A missing value passes no filter.
        const passes = (test: (rowValue: number) => boolean) =>
            this.filterIndexMap.filter(i => {
                const rowValue = values[i];
                return rowValue !== null && rowValue !== undefined && !Number.isNaN(rowValue) && test(rowValue);
            });
        switch (filterConfig.comparisonOperator) {
            case CARTA.ComparisonOperator.Equal:
                return passes(rowValue => rowValue === value);
            case CARTA.ComparisonOperator.NotEqual:
                return passes(rowValue => rowValue !== value);
            case CARTA.ComparisonOperator.Lesser:
                return passes(rowValue => rowValue < value);
            case CARTA.ComparisonOperator.LessorOrEqual:
                return passes(rowValue => rowValue <= value);
            case CARTA.ComparisonOperator.Greater:
                return passes(rowValue => rowValue > value);
            case CARTA.ComparisonOperator.GreaterOrEqual:
                return passes(rowValue => rowValue >= value);
            case CARTA.ComparisonOperator.RangeOpen:
                return passes(rowValue => rowValue > value && rowValue < secondaryValue);
            case CARTA.ComparisonOperator.RangeClosed:
                return passes(rowValue => rowValue >= value && rowValue <= secondaryValue);
            default:
                return [];
        }
    }
}
