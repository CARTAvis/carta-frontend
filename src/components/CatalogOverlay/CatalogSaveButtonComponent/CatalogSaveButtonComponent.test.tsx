import {rs} from "@rstest/core";
import {fireEvent, render, screen} from "@testing-library/react";

const MOCKS = rs.hoisted(() => ({
    isSameComputer: false,
    appStore: {isReadOnly: false, fileBrowserStore: {showCatalogSave: rs.fn()}},
    profiles: new Map<number, unknown>(),
    download: rs.fn(),
    saveOnServer: rs.fn(async () => {}),
    take: rs.fn((_id: number, rows: string) => ({name: "My sources", numRows: rows === "all" ? 10 : 2, getContents: () => new Uint8Array()}))
}));

rs.mock("stores", () => ({
    AppStore: {Instance: MOCKS.appStore},
    CatalogStore: {Instance: {catalogProfileStores: MOCKS.profiles}},
    catalogFileNameOf: (name: string) => `${name.replace(" ", "_")}.vot`,
    downloadCatalog: MOCKS.download,
    saveCatalogOnServer: MOCKS.saveOnServer,
    takeCatalogToSave: MOCKS.take
}));
rs.mock("components/Shared", () => ({AppToaster: {show: rs.fn()}, ErrorToast: rs.fn(), SuccessToast: rs.fn()}));
rs.mock("utilities/connection/sameComputer", () => ({isServerOnSameComputer: () => MOCKS.isSameComputer}));

import {CatalogSaveButtonComponent} from "./CatalogSaveButtonComponent";

function open(profile: object = {}) {
    MOCKS.profiles.set(1, {isFileBasedCatalog: false, catalogInfo: {dataSize: 10}, selectedPointIndices: [1, 4], rows: {matchingRowCount: 7, activeQuery: {filters: {configs: [{}]}}}, ...profile});
    render(<CatalogSaveButtonComponent catalogFileId={1} />);
    fireEvent.click(screen.getByTestId("catalog-save-button"));
}

const ItemTexts = () => screen.queryAllByRole("menuitem").map(item => item.textContent);

describe("the Save button of a catalog", () => {
    afterEach(() => {
        MOCKS.isSameComputer = false;
        MOCKS.appStore.isReadOnly = false;
        rs.clearAllMocks();
    });

    test("offers the computer of the user and the server, with the number of rows", async () => {
        open();
        expect(await screen.findByText("This computer")).toBeInTheDocument();
        expect(screen.getByText("CARTA server")).toBeInTheDocument();
        expect(ItemTexts()).toEqual(["All rows10", "Filtered rows7", "Selected rows2", "All rows...10", "Filtered rows...7", "Selected rows...2"]);
        fireEvent.click(screen.getByTestId("catalog-save-computer-selected"));
        expect(MOCKS.take).toHaveBeenCalledWith(1, "selected");
        expect(MOCKS.download).toHaveBeenCalledTimes(1);
        expect(MOCKS.appStore.fileBrowserStore.showCatalogSave).not.toHaveBeenCalled();
    });

    test("opens the file browser for the server, and saves there with the chosen name", async () => {
        open();
        fireEvent.click(await screen.findByTestId("catalog-save-server-selected"));
        const [request] = MOCKS.appStore.fileBrowserStore.showCatalogSave.mock.calls[0];
        expect(request).toMatchObject({description: "2 selected rows of My sources", filename: "My_sources.vot"});
        MOCKS.take.mockReturnValueOnce({name: "My sources", numRows: 1, getContents: () => new Uint8Array()});
        fireEvent.click(screen.getByTestId("catalog-save-server-selected"));
        expect(MOCKS.appStore.fileBrowserStore.showCatalogSave.mock.calls[1][0].description).toBe("1 selected row of My sources");
        await request.save("folder", "x.vot", true);
        expect(MOCKS.saveOnServer).toHaveBeenCalledWith(expect.objectContaining({name: "My sources"}), "folder", "x.vot", true);
    });

    test("has one group, which opens the file browser, when the server is on the computer of the user", async () => {
        MOCKS.isSameComputer = true;
        open();
        expect(await screen.findByTestId("catalog-save-server-all")).toBeInTheDocument();
        expect(ItemTexts()).toEqual(["All rows...10", "Filtered rows...7", "Selected rows...2"]);
        expect(screen.queryByText("This computer")).toBeNull();
        expect(screen.queryByText("CARTA server")).toBeNull();
    });

    test("turns off what there is not, and the server in read-only mode", async () => {
        MOCKS.appStore.isReadOnly = true;
        open({selectedPointIndices: [], rows: {matchingRowCount: 10, activeQuery: {filters: {configs: []}}}});
        expect(await screen.findByText("CARTA server (read-only)")).toBeInTheDocument();
        const isOff = (id: string) => screen.getByTestId(`catalog-save-${id}`).getAttribute("aria-disabled") === "true";
        expect(["computer-all", "computer-filtered", "computer-selected", "server-all", "server-filtered"].map(isOff)).toEqual([false, true, true, true, true]);
    });

    test("is off for a catalog from a file", () => {
        open({isFileBasedCatalog: true});
        expect(screen.getByTestId("catalog-save-button")).toBeDisabled();
        expect(ItemTexts()).toEqual([]);
    });
});
