import {rs} from "@rstest/core";
import {render} from "@testing-library/react";

import {FileInfoType} from "enums";

import {FileInfoComponent} from "./FileInfoComponent";

rs.mock("react-window", () => ({
    List: ({rowComponent: Row, rowCount}: {rowComponent: React.FunctionComponent<any>; rowCount: number}) => (
        <div data-testid="rows">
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
