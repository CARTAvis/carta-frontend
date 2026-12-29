import {Classes, HotkeysProvider} from "@blueprintjs/core";
import {rs} from "@rstest/core";
import {render, screen, waitFor} from "@testing-library/react";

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

test("shows every digit of an integer that a number cannot hold", async () => {
    const ids = ["3462352802052894084", "3462352802052894085"];
    const dataset = new Map([[0, {dataType: null, data: ids.map(Number), exactData: ids.map(BigInt)}]]);
    render(<FilterableTableComponent columnHeaders={[{name: "Source", columnIndex: 0}]} dataset={dataset} numVisibleRows={2} />, {wrapper: HotkeysProvider});

    await waitFor(() => expect(screen.getByTestId("filterable-table-0-0")).toHaveTextContent(ids[0]));
    expect(screen.getByTestId("filterable-table-1-0")).toHaveTextContent(ids[1]);
});
