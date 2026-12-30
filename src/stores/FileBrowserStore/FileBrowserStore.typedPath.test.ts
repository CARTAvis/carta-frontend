import {rs} from "@rstest/core";
import {flowResult, runInAction} from "mobx";

import {BrowserMode, FileFilterMode, PreferenceKeys} from "enums";
import {AppStore} from "stores";

import {FileBrowserStore} from "./FileBrowserStore";

describe("FileBrowserStore with a typed path, when all files are shown", () => {
    const fileBrowserStore = FileBrowserStore.Instance;
    const oldList = {directory: "D:/old", files: [], subdirectories: [{name: "m17.image"}]};

    beforeEach(() => {
        runInAction(() => {
            AppStore.Instance.preferenceStore.preferences.set(PreferenceKeys.GLOBAL_FILE_FILTER_MODE, FileFilterMode.All);
            fileBrowserStore.browserMode = BrowserMode.File;
            fileBrowserStore.fileList = oldList as any;
        });
    });

    afterEach(() => rs.restoreAllMocks());

    test.each([
        {typed: "C:\\data\\", asked: "C:/data", directory: "C:/data"},
        {typed: "C:\\top\\data", asked: "C:/top/data", directory: "data"},
        {typed: "a/../b", asked: "a/../b", directory: "b"}
    ])("shows what is in $typed", async ({typed, asked, directory}) => {
        const list = {directory, files: [{name: "a.fits"}], subdirectories: []};
        const getFileList = rs.spyOn(AppStore.Instance.backendService, "getFileList").mockResolvedValue(list as any);
        fileBrowserStore.selectFolder(typed, true);
        await rs.waitFor(() => expect(fileBrowserStore.fileList).toMatchObject(list));
        expect(getFileList.mock.calls[0][0]).toBe(asked);
    });

    test("keeps the list when the folder is an image", async () => {
        rs.spyOn(AppStore.Instance.backendService, "getFileList").mockResolvedValue({directory: "D:/old", files: [{name: "m17.image"}], subdirectories: []} as any);
        await flowResult(fileBrowserStore.getFileList("D:/old/m17.image"));
        expect(fileBrowserStore.fileList).toMatchObject({directory: "D:/old"});
    });
});
