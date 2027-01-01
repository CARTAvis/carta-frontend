import {type CatalogPlotRows, countRowsWithoutValue, describeCatalogPlotRows} from "./catalogPlotRows";

const ALL: CatalogPlotRows = {numLoaded: 3_000_000, numRows: 3_000_000, numMatching: 3_000_000, isFiltered: false, sortColumn: null, numSelected: 0};
const FIRST = {...ALL, numLoaded: 1000, numRows: 1000};
const FILTERED = {...ALL, numLoaded: 52_340, numRows: 52_340, numMatching: 52_340, isFiltered: true};

test.each<[string, CatalogPlotRows]>([
    ["3,000,000 rows", ALL],
    ["3,000,000 rows", {...ALL, sortColumn: "flux"}],
    ["First 1,000 of 3,000,000 rows", FIRST],
    ["First 1,000 of 3,000,000 rows, sorted by flux", {...FIRST, sortColumn: "flux"}],
    ["52,340 filtered rows", FILTERED],
    ["First 1,000 of 52,340 filtered rows", {...FILTERED, numLoaded: 1000, numRows: 1000}],
    ["Loading: 400,000 of 3,000,000 rows", {...ALL, numLoaded: 400_000, numSelected: 25}],
    ["Loading rows", {...FILTERED, numLoaded: 0, numRows: undefined, numMatching: undefined}],
    ["Not complete: 400,000 of 3,000,000 rows", {...ALL, numLoaded: 400_000, failure: "No memory"}],
    // A failure of other rows does not make this plot incomplete.
    ["3,000,000 rows", {...ALL, failure: "No memory"}],
    ["25 selected rows", {...ALL, numSelected: 25}],
    ["1 selected row", {...ALL, numSelected: 1}],
    ["1 filtered row", {...FILTERED, numLoaded: 1, numRows: 1, numMatching: 1}],
    ["0 filtered rows", {...FILTERED, numLoaded: 0, numRows: 0, numMatching: 0}]
])("says %s", (text, rows) => {
    expect(describeCatalogPlotRows(rows)).toBe(text);
});

test("counts the rows that have no value in any of the columns", () => {
    const x = [1, NaN, 3, Infinity, 5];
    const y = [NaN, NaN, 3, 4, 5];
    expect(countRowsWithoutValue([x])).toBe(2);
    expect(countRowsWithoutValue([x, y])).toBe(3);
    expect(countRowsWithoutValue([x, y], [0, 2, 4, 9])).toBe(1);
});
