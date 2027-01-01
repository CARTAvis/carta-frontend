import {rs} from "@rstest/core";
import {fireEvent, render} from "@testing-library/react";
import {CARTA} from "carta-protobuf";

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

describe("the metadata of a file such as ASDF", () => {
    const metadata = [
        {
            name: "exposure",
            entries: [
                {name: "start_time", value: "2026"},
                {name: "type", value: "WFI"}
            ]
        },
        {name: "telescope", value: "ROMAN"}
    ];
    const renderMetadata = (searchString?: string) =>
        render(
            <FileInfoComponent
                infoTypes={[FileInfoType.IMAGE_HEADER]}
                fileInfoExtended={{headerEntries: [{name: "SIMPLE", value: "T", comment: ""}], metadata} as any}
                regionFileInfo=""
                catalogFileInfo={null}
                selectedTab={FileInfoType.IMAGE_HEADER}
                handleTabChange={rs.fn()}
                isLoading={false}
                errorMessage=""
                searchString={searchString}
            />
        );
    const getLines = (container: HTMLElement) => [...container.querySelectorAll(".header-entry")].map(row => row.textContent?.trim());

    test("is a tree with groups that open and close", () => {
        const {container, getByTestId} = renderMetadata();
        expect(getLines(container)).toEqual(["exposure (2)", "telescope = ROMAN"]);

        fireEvent.click(getByTestId("header-group-exposure"));
        expect(getLines(container)).toEqual(["exposure (2)", "start_time = 2026", "type = WFI", "telescope = ROMAN"]);

        fireEvent.keyDown(getByTestId("header-group-exposure"), {key: "Enter"});
        expect(getLines(container)).toEqual(["exposure (2)", "telescope = ROMAN"]);
    });

    test("opens the groups that have the searched text", () => {
        const {container} = renderMetadata("wfi");
        expect(getLines(container)).toEqual(["exposure (2)", "start_time = 2026", "type = WFI", "telescope = ROMAN"]);
        expect(container.querySelector(".info-highlight-selected")).toHaveTextContent("WFI");
    });

    test("is copied with the full names of whole rows, and without the rows of groups", () => {
        const {container, getByTestId} = renderMetadata();
        fireEvent.click(getByTestId("header-group-exposure"));
        const copy = () => {
            const setData = rs.fn();
            fireEvent.copy(getByTestId("rows"), {clipboardData: {setData}});
            return setData.mock.calls[0]?.[1];
        };

        window.getSelection()!.selectAllChildren(container);
        expect(copy()).toBe("exposure.start_time = 2026\nexposure.type = WFI\ntelescope = ROMAN");

        const row = getByTestId("header-entry-1");
        window.getSelection()!.selectAllChildren(row);
        expect(copy()).toBe("exposure.start_time = 2026");
        window.getSelection()!.selectAllChildren(row.querySelector(".header-name")!);
        expect(copy()).toBe("start_time");
    });
});

describe("the images of a file that cannot be opened", () => {
    const info = (unreadableImages?: CARTA.UnreadableImage.$Properties[], errorMessage = "") => (
        <FileInfoComponent
            infoTypes={[FileInfoType.IMAGE_FILE]}
            unreadableImages={unreadableImages}
            fileInfoExtended={{headerEntries: [], computedEntries: []} as any}
            regionFileInfo=""
            catalogFileInfo={null}
            selectedTab={FileInfoType.IMAGE_FILE}
            handleTabChange={rs.fn()}
            isLoading={false}
            errorMessage={errorMessage}
        />
    );
    const kinds = CARTA.UnreadableKind;

    test("are folded, also again for another file", () => {
        const {getByRole, queryByText, rerender} = render(info([{name: "WEIGHT", kind: kinds.UNREADABLE_DAMAGED}]));
        const button = getByRole("button", {name: "1 image of the file cannot be opened"});
        expect(button).toHaveAttribute("aria-expanded", "false");
        expect(queryByText("WEIGHT")).toBeNull();
        fireEvent.click(button);
        expect(button).toHaveAttribute("aria-expanded", "true");
        expect(queryByText("WEIGHT")).not.toBeNull();
        rerender(info([{name: "WEIGHT"}, {name: "OTHER"}]));
        expect(getByRole("button", {name: "2 images of the file cannot be opened"})).toHaveAttribute("aria-expanded", "false");
        expect(queryByText("WEIGHT")).toBeNull();
    });

    test("are grouped by the general reason, with the exact one as a tooltip", async () => {
        const {container, getByRole, getByText, findByText} = render(
            info([
                {name: "a", kind: kinds.UNREADABLE_OTHER},
                {name: "b", kind: kinds.UNREADABLE_IN_OTHER_FILES},
                {name: "c", kind: kinds.UNREADABLE_DAMAGED, reason: "100 bytes are missing"},
                {name: "d", kind: kinds.UNREADABLE_NOT_SUPPORTED},
                {name: "e", kind: kinds.UNREADABLE_DAMAGED},
                {name: "f", kind: 99 as CARTA.UnreadableKind}
            ])
        );
        fireEvent.click(getByRole("button", {name: /^6 images/}));
        expect([...container.querySelectorAll(".unreadable-groups > div")].map(group => [...group.children].map(child => child.textContent))).toEqual([
            ["This kind of data is not supported", "d"],
            ["The data is incomplete or damaged", "c, e"],
            ["The data is in other files", "b"],
            ["The image cannot be read", "a, f"]
        ]);
        expect(getByText("c")).toHaveAttribute("tabindex", "0");
        fireEvent.focus(getByText("c"));
        expect(await findByText("100 bytes are missing")).toBeInTheDocument();
    });

    test.each([
        ["there are none", [], ""],
        ["the backend does not tell", undefined, ""],
        ["the file cannot be read", [{name: "3", reason: "no"}], "No such file."]
    ])("show nothing when %s", (_case, images, errorMessage) => {
        expect(render(info(images, errorMessage)).queryByTestId("unreadable-images")).toBeNull();
    });
});
