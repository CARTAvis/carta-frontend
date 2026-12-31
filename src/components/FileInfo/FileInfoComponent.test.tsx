import {rs} from "@rstest/core";
import {fireEvent, render} from "@testing-library/react";

import {FileInfoType} from "enums";

import {FileInfoComponent} from "./FileInfoComponent";

rs.mock("react-window", () => ({
    List: ({rowComponent: Row, rowCount, onCopy}: {rowComponent: React.FunctionComponent<any>; rowCount: number; onCopy: React.ClipboardEventHandler}) => (
        <div data-testid="rows" onCopy={onCopy}>
            {Array.from({length: rowCount}, (_, index) => (
                <Row key={index} index={index} />
            ))}
        </div>
    )
}));
rs.mock("components/Dialogs", () => ({ImageSaveComponent: () => null, RegionSelectComponent: () => null}));

const HeaderOf = (names: string[]) => ({headerEntries: names.map(name => ({name, value: "1", comment: ""}))}) as any;

test("searches the new header when the image changes during a search", () => {
    const viewOf = (names: string[]) => (
        <FileInfoComponent
            infoTypes={[FileInfoType.IMAGE_HEADER]}
            fileInfoExtended={HeaderOf(names)}
            regionFileInfo=""
            catalogFileInfo={null}
            selectedTab={FileInfoType.IMAGE_HEADER}
            handleTabChange={rs.fn()}
            isLoading={false}
            errorMessage=""
            searchString="NAXIS"
        />
    );
    const {container, rerender} = render(viewOf(["SIMPLE", "NAXIS"]));
    const getMatches = () => [...container.querySelectorAll(".info-highlight, .info-highlight-selected")].map(element => element.textContent).filter(Boolean);
    expect(getMatches()).toEqual(["NAXIS"]);

    rerender(viewOf(["NAXIS", "BITPIX", "NAXIS1", "NAXIS2"]));

    expect(getMatches()).toEqual(["NAXIS", "NAXIS", "NAXIS"]);
    expect(container.querySelectorAll(".header-entry")[1]).toHaveTextContent("BITPIX = 1");
});

test("copies the selected part of the header with a line break after each row", () => {
    const entries = [
        {name: "NAXIS", value: "2", comment: "number of axes"},
        {name: "BITPIX", value: "-32", comment: ""},
        {name: "END", value: "", comment: ""}
    ];
    const {container, getByTestId} = render(
        <FileInfoComponent
            infoTypes={[FileInfoType.IMAGE_HEADER]}
            fileInfoExtended={{headerEntries: entries} as any}
            regionFileInfo=""
            catalogFileInfo={null}
            selectedTab={FileInfoType.IMAGE_HEADER}
            handleTabChange={rs.fn()}
            isLoading={false}
            errorMessage=""
        />
    );
    const copy = () => {
        const setData = rs.fn();
        fireEvent.copy(getByTestId("rows"), {clipboardData: {setData}});
        return setData.mock.calls[0]?.[1];
    };
    const names = container.querySelectorAll(".header-name");

    window.getSelection()!.selectAllChildren(container);
    expect(copy()).toBe("NAXIS = 2 / number of axes\nBITPIX = -32\nEND");

    // From the middle of the first name to the middle of the second one
    window.getSelection()!.setBaseAndExtent(names[0].firstChild!, 2, names[1].firstChild!, 3);
    expect(copy()).toBe("XIS = 2 / number of axes\nBIT");

    window.getSelection()!.setBaseAndExtent(names[1].firstChild!, 0, names[1].firstChild!, 6);
    expect(copy()).toBe("BITPIX");

    window.getSelection()!.removeAllRanges();
    expect(copy()).toBeUndefined();
});
