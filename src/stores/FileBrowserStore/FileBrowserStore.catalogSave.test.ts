import {rs} from "@rstest/core";

import {BrowserMode} from "enums";
import {BackendService} from "services";
import {AppStore} from "stores";

import {FileBrowserStore} from "./FileBrowserStore";

describe("FileBrowserStore.showCatalogSave", () => {
    const fileBrowserStore = FileBrowserStore.Instance;
    const request = {description: "2 rows of a", filename: "a.vot", save: rs.fn(async () => {})};
    const getCatalogList = rs.fn(async () => ({directory: "data", files: [], subdirectories: []}));

    let isReadOnly = false;
    const backend = {getCatalogList, getCatalogFileInfo: async () => ({headers: []}), serverHasFeature: () => isReadOnly, cancelRequestingFileList: () => {}};

    beforeEach(() => {
        isReadOnly = false;
        const backendService = backend as unknown as BackendService;
        rs.spyOn(BackendService, "Instance", "get").mockReturnValue(backendService);
        rs.spyOn(AppStore.Instance, "backendService", "get").mockReturnValue(backendService);
    });

    afterEach(() => {
        fileBrowserStore.hideFileBrowser();
        rs.restoreAllMocks();
        getCatalogList.mockClear();
    });

    test("lists the catalogs, and suggests the name", async () => {
        fileBrowserStore.showCatalogSave(request);
        await rs.waitFor(() => expect(fileBrowserStore.getfileListByMode?.directory).toBe("data"));
        expect(fileBrowserStore.browserMode).toBe(BrowserMode.CatalogSave);
        expect(fileBrowserStore.exportFilename).toBe("a.vot");
        expect(fileBrowserStore.catalogSave).toBe(request);
    });

    test("takes the name of a VOTable that is clicked, and not of another file, such as an image", () => {
        fileBrowserStore.showCatalogSave(request);
        fileBrowserStore.selectFile({fileInfo: {name: "image.fits"}});
        expect(fileBrowserStore.exportFilename).toBe("a.vot");
        fileBrowserStore.selectFile({fileInfo: {name: "old.XML"}});
        expect(fileBrowserStore.exportFilename).toBe("old.XML");
    });

    test("does not open in read-only mode", () => {
        isReadOnly = true;
        fileBrowserStore.showCatalogSave(request);
        expect(getCatalogList).not.toHaveBeenCalled();
    });
});
