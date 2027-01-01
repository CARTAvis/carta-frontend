/** The rows that a plot of a catalog shows. */
export interface CatalogPlotRows {
    numLoaded: number;
    /** All rows that the plot is to have, or undefined while it is not known how many rows pass the filters. */
    numRows: number | undefined;
    /** The rows that pass the filters */
    numMatching: number | undefined;
    isFiltered: boolean;
    /** The column that the rows are sorted by */
    sortColumn: string | null;
    /** The selected rows, if only these are shown */
    numSelected: number;
    /** Why rows are missing, if they are not on their way */
    failure?: string;
}

const FormatCount = (n: number) => n.toLocaleString("en-US");

/** Says which rows a plot of a catalog shows, such as "First 1,000 of 3,000,000 rows". */
export function describeCatalogPlotRows({numLoaded, numRows, numMatching, isFiltered, sortColumn, numSelected, failure}: CatalogPlotRows): string {
    const isComplete = numRows !== undefined && numLoaded >= numRows;
    if (!isComplete) {
        const state = failure === undefined ? "Loading" : "Not complete";
        return numRows === undefined ? (failure === undefined ? "Loading rows" : "No rows loaded") : `${state}: ${FormatCount(numLoaded)} of ${FormatCount(numRows)} rows`;
    }
    const noun = (n: number, kind = "") => `${kind}${n === 1 ? "row" : "rows"}`;
    if (numSelected > 0) {
        return `${FormatCount(numSelected)} ${noun(numSelected, "selected ")}`;
    }
    const kind = isFiltered ? "filtered " : "";
    if (numMatching !== undefined && numRows < numMatching) {
        return `First ${FormatCount(numRows)} of ${FormatCount(numMatching)} ${noun(numMatching, kind)}${sortColumn ? `, sorted by ${sortColumn}` : ""}`;
    }
    return `${FormatCount(numRows)} ${noun(numRows, kind)}`;
}

/**
 * Counts the rows without a value in one of the columns, which a plot cannot draw.
 *
 * @param rows - the rows to look at. The default is all of them.
 */
export function countRowsWithoutValue(columns: ArrayLike<number>[], rows?: readonly number[]): number {
    const numRows = Math.min(...columns.map(({length}) => length));
    let count = 0;
    for (let i = 0; i < (rows?.length ?? numRows); i++) {
        const row = rows ? rows[i] : i;
        if (row < numRows && !columns.every(column => Number.isFinite(column[row]))) {
            count++;
        }
    }
    return count;
}
