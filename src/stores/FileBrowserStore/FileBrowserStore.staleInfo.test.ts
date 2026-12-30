import {rs} from "@rstest/core";
import {flowResult, runInAction} from "mobx";

import {BrowserMode} from "enums";
import {BackendService} from "services";
import {AppStore} from "stores";

import {FileBrowserStore} from "./FileBrowserStore";

describe("FileBrowserStore late replies about a file", () => {
    const fileBrowserStore = FileBrowserStore.Instance;
    const replies = new Map<string, {resolve: (reply: unknown) => void; reject: (err: unknown) => void}>();

    beforeEach(() => {
        rs.spyOn(console, "error").mockImplementation(() => {});
        const request = (_directory: string, name: string) => new Promise((resolve, reject) => replies.set(name, {resolve, reject}));
        rs.spyOn(BackendService, "Instance", "get").mockReturnValue({getFileInfo: request, getRegionFileInfo: request, getCatalogFileInfo: request} as unknown as BackendService);
    });

    afterEach(() => {
        rs.restoreAllMocks();
        replies.clear();
    });

    test.each([
        {type: "an image", request: fileBrowserStore.getFileInfo, reply: {fileInfoExtended: {"0": {}}}, getInfo: () => fileBrowserStore.HDUfileInfoExtended},
        {type: "a region file", request: fileBrowserStore.getRegionFileInfo, reply: {contents: ["#CRTFv0"]}, getInfo: () => fileBrowserStore.regionFileInfo},
        {type: "a catalog", request: fileBrowserStore.getCatalogFileInfo, reply: {headers: []}, getInfo: () => fileBrowserStore.catalogFileInfo}
    ])("a late error of another file keeps the information of $type", async ({request, reply, getInfo}) => {
        const first = flowResult(request("", "absent", ""));
        runInAction(() => (fileBrowserStore.selectedFile = {name: "present"}));
        const second = flowResult(request("", "present", ""));
        replies.get("present")?.resolve({fileInfo: {name: "present"}, ...reply});
        await second;
        const info = getInfo();
        expect(info).toBeTruthy();

        replies.get("absent")?.reject("File does not exist");
        await first;

        expect(getInfo()).toBe(info);
        expect(fileBrowserStore.isFileInfoResp).toBe(true);
        expect(fileBrowserStore.responseErrorMessage).toBe("");
    });

    test("a new file does not keep the HDU of the previous file while its information is on the way", async () => {
        runInAction(() => (fileBrowserStore.browserMode = BrowserMode.File));
        fileBrowserStore.selectFile({fileInfo: {name: "two_hdus.fits"}, hdu: "1"});
        expect(fileBrowserStore.selectedHDU).toBe("1");

        fileBrowserStore.selectFile({fileInfo: {name: "image.fits"}});

        expect(fileBrowserStore.selectedFile?.name).toBe("image.fits");
        expect(fileBrowserStore.selectedHDU).toBeNull();
    });

    test("an error of a file in the previous folder is not shown in the next one", async () => {
        rs.spyOn(AppStore.Instance.backendService, "getFileList").mockResolvedValue({directory: "next", files: [], subdirectories: []} as any);
        const info = flowResult(fileBrowserStore.getFileInfo("", "absent", ""));
        const list = flowResult(fileBrowserStore.getFileList("next"));
        expect(fileBrowserStore.isLoadingInfo).toBe(false);

        replies.get("absent")?.reject("File does not exist");
        await Promise.all([info, list]);

        expect(fileBrowserStore.responseErrorMessage).toBe("");
    });

    test("an error that already arrived in the previous folder is cleared in the next one", async () => {
        rs.spyOn(AppStore.Instance.backendService, "getFileList").mockResolvedValue({directory: "next", files: [], subdirectories: []} as any);
        const info = flowResult(fileBrowserStore.getFileInfo("", "absent", ""));
        replies.get("absent")?.reject("File does not exist");
        await info;
        expect(fileBrowserStore.responseErrorMessage).toBe("File does not exist");

        await flowResult(fileBrowserStore.getFileList("next"));

        expect(fileBrowserStore.responseErrorMessage).toBe("");
        expect(fileBrowserStore.isFileInfoResp).toBe(false);
        expect(fileBrowserStore.catalogHeaders).toEqual([]);
    });
});
