import {CARTA} from "carta-protobuf";
import {action, makeObservable, observable} from "mobx";

import {CatalogUpdateMode} from "enums";
import {type ControlHeader} from "stores";
import {filterProcessedColumnData, getComparisonOperatorAndExactValue, getInitIndexMap, getSortedIndexMap, type ProcessedColumnData} from "utilities";

import {type CatalogActiveQuery, type CatalogRowFilters, type CatalogRowSource, NO_ACTIVE_QUERY} from "./CatalogRowSource";

/** What an in-memory source reads from the catalog's table to filter and sort its rows. */
export interface InMemoryRowTable {
    readonly catalogControlHeader: Map<string, ControlHeader>;
    /** Whether any filter text in the table would filter rows. */
    readonly hasFilter: boolean;
}

/** A numeric filter: how to compare the values of a column, and what with. */
interface NumericComparison {
    comparisonOperator: CARTA.ComparisonOperator;
    value: number | bigint;
    secondaryValue: number | bigint;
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
        this.filterRows(filters);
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
    private filterRows({configs, texts}: CatalogRowFilters) {
        this.filterIndexMap = getInitIndexMap(this.dataSize);
        configs.forEach(filterConfig => {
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
            } else if (column?.exactData) {
                this.filterIndexMap = this.filterNumbers(column.exactData, InMemoryRowSource.getExactComparison(filterConfig, texts.get(filterConfig.columnName)));
            } else {
                this.filterIndexMap = this.filterNumbers(column?.data as (number | null)[], filterConfig);
            }
        });
        this.visibleRowCount = this.filterIndexMap.length;
        if (this.activeQuery.sortColumn !== null && this.activeQuery.sortingType !== null) {
            this.sortRows();
        }
    }

    private sortRows() {
        const {sortColumn, sortingType} = this.activeQuery;
        this.sortedIndexMap = getSortedIndexMap(this.table.catalogControlHeader, {columnName: sortColumn, sortingType}, this.sortedIndexMap, this.table.hasFilter, this.visibleRowCount, this.data);
    }

    /** A filter config holds its values as numbers, which rounds large integers. Read them from the filter text instead. */
    private static getExactComparison(filterConfig: CARTA.FilterConfig, text: string | undefined): NumericComparison {
        const {operator, values} = getComparisonOperatorAndExactValue(text ?? "");
        if (operator !== filterConfig.comparisonOperator || !values.length) {
            return filterConfig;
        }
        const [first, second = first] = values;
        return {comparisonOperator: operator, value: first < second ? first : second, secondaryValue: first < second ? second : first};
    }

    private filterNumbers(values: (number | bigint | null)[], {comparisonOperator, value, secondaryValue}: NumericComparison): number[] {
        // A comparison reads null as 0. A missing value passes no filter.
        const passes = (test: (rowValue: number | bigint) => boolean) =>
            this.filterIndexMap.filter(i => {
                const rowValue = values[i];
                return rowValue !== null && rowValue !== undefined && !Number.isNaN(rowValue) && test(rowValue);
            });
        // `===` is never true between a number and a bigint.
        const isEqual = (rowValue: number | bigint) => rowValue >= value && rowValue <= value;
        switch (comparisonOperator) {
            case CARTA.ComparisonOperator.Equal:
                return passes(isEqual);
            case CARTA.ComparisonOperator.NotEqual:
                return passes(rowValue => !isEqual(rowValue));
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
