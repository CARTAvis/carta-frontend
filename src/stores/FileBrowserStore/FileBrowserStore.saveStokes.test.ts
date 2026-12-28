import {rs} from "@rstest/core";
import {observable, runInAction} from "mobx";

import {BrowserMode, ImageType} from "enums";

const ACTIVE_FRAME = observable.box<any>(null, {deep: false});

rs.mock("stores", () => ({
    AppStore: {
        Instance: {
            get activeFrame() {
                return ACTIVE_FRAME.get();
            },
            activeImage: {type: ImageType.FRAME},
            isAppendFileDisabled: false,
            isReadOnly: false,
            backendService: {getFileList: () => Promise.resolve({directory: "$BASE", files: [], subdirectories: []})},
            preferenceStore: {fileFilterMode: 0},
            restartTaskProgress: () => {}
        }
    },
    DialogStore: {Instance: {dialogVisible: new Map(), showDialog: rs.fn(), hideDialog: rs.fn()}},
    PreferenceStore: {Instance: {}}
}));

rs.mock("services", () => ({BackendService: {Instance: {}}}));

import {FileBrowserStore} from "./FileBrowserStore";

function makeFrame(name: string) {
    return {frameInfo: {fileInfo: {name}}, numChannels: 1, regionSet: {regions: []}, restFreqStore: {customRestFreq: {value: 1, unit: "GHz"}}};
}

describe("FileBrowserStore polarizations of a saved image", () => {
    let fileBrowserStore: FileBrowserStore;

    beforeEach(() => {
        runInAction(() => ACTIVE_FRAME.set(makeFrame("iquv.fits")));
        fileBrowserStore = new FileBrowserStore();
        rs.spyOn(FileBrowserStore, "Instance", "get").mockReturnValue(fileBrowserStore);
        runInAction(() => (fileBrowserStore.saveStokesOption = 4));
        expect(fileBrowserStore.saveStokesRange).toEqual([3, 3, 1]);
    });

    test("saves all polarizations of the next image", () => {
        runInAction(() => ACTIVE_FRAME.set(makeFrame("iq.fits")));

        expect(fileBrowserStore.saveStokesRange).toEqual([]);
    });

    test("saves all polarizations when the dialog opens again", () => {
        fileBrowserStore.showFileBrowser(BrowserMode.SaveFile);

        expect(fileBrowserStore.saveStokesRange).toEqual([]);
    });
});
