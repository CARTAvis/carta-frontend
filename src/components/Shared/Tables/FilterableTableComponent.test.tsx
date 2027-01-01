import {Classes, HotkeysProvider} from "@blueprintjs/core";
import {rs} from "@rstest/core";
import {render, screen, waitFor} from "@testing-library/react";
import {CARTA} from "carta-protobuf";

import {CatalogType} from "enums";

import {FilterableTableComponent} from "./FilterableTableComponent";

rs.mock("stores", () => ({AppStore: {Instance: {isDarkTheme: false}}}));
rs.mock("services", () => ({}));

test.each([
    {change: "clearing the selection", next: {selectedDataIndex: []}},
    {change: "showing selected rows only", next: {shouldShowSelectedData: true}}
])("removes the highlight when $change without changing the row count", async ({next}) => {
    const props = {
        columnHeaders: [{name: "Name", columnIndex: 0}],
        dataset: new Map([[0, {dataType: null, data: ["Alpha"]}]]),
        numVisibleRows: 1,
        selectedDataIndex: [0],
        shouldShowSelectedData: false
    };
    const {rerender} = render(<FilterableTableComponent {...props} />, {wrapper: HotkeysProvider});
    const highlight = () => screen.getByTestId("filterable-table-0-0").closest(`.${Classes.INTENT_DANGER}`);
    await waitFor(() => expect(highlight()).not.toBeNull());

    rerender(<FilterableTableComponent {...props} {...next} />);
    await waitFor(() => expect(highlight()).toBeNull());
});

test("leaves the cell of a missing integer or logical value empty, and shows NaN for floats", async () => {
    render(
        <FilterableTableComponent
            catalogType={CatalogType.FILE}
            columnHeaders={[CARTA.ColumnType.Int32, CARTA.ColumnType.Bool, CARTA.ColumnType.Double].map((dataType, columnIndex) => ({name: `Column ${columnIndex}`, columnIndex, dataType}))}
            dataset={
                new Map([
                    [0, {dataType: CARTA.ColumnType.Int32, data: Float64Array.of(3, NaN)}],
                    [1, {dataType: CARTA.ColumnType.Bool, data: [false, undefined]}],
                    [2, {dataType: CARTA.ColumnType.Double, data: Float64Array.of(1.5, NaN)}]
                ])
            }
            numVisibleRows={2}
        />,
        {wrapper: HotkeysProvider}
    );
    await waitFor(() => expect(screen.getByTestId("filterable-table-1-2")).toHaveTextContent("NaN"));
    const textsOf = (row: number) => [0, 1, 2].map(column => screen.getByTestId(`filterable-table-${row}-${column}`).textContent);
    expect(textsOf(0)).toEqual(["3", "false", "1.5"]);
    expect(textsOf(1)).toEqual(["", "", "NaN"]);
});

test.each([
    {where: "at the top, with rows below", view: [0, 30], isLoading: false, isAsked: false},
    {where: "at the top, at the last row", view: [0, 49], numRows: 50, isLoading: false, isAsked: true},
    {where: "far from the end", view: [300, 330], isLoading: false, isAsked: false},
    {where: "near the end", view: [780, 810], isLoading: false, isAsked: true},
    {where: "near the end, while rows are on their way", view: [780, 810], isLoading: true, isAsked: false}
])("asks for more rows only when it has to: $where", ({view: [rowIndexStart, rowIndexEnd], numRows = 1000, isLoading, isAsked}) => {
    const updateByInfiniteScroll = rs.fn();
    const component = new FilterableTableComponent({columnHeaders: [], dataset: new Map(), numVisibleRows: numRows, isLoadingCell: isLoading, updateByInfiniteScroll});
    component["infiniteScroll"]({rowIndexStart, rowIndexEnd});
    expect(updateByInfiniteScroll).toHaveBeenCalledTimes(isAsked ? 1 : 0);
});
