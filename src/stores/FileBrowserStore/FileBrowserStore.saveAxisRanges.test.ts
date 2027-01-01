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
    const axes = new Map([
        [3, {length: 5}],
        [4, {length: 3}]
    ]);
    return {frameInfo: {fileInfo: {name}}, numChannels: 1, regionSet: {regions: []}, restFreqStore: {customRestFreq: {value: 1, unit: "GHz"}}, axesWithPlaces: axes};
}

describe("FileBrowserStore places of a saved image", () => {
    let store: FileBrowserStore;

    beforeEach(() => {
        runInAction(() => ACTIVE_FRAME.set(makeFrame("times.fits")));
        store = new FileBrowserStore();
        rs.spyOn(FileBrowserStore, "Instance", "get").mockReturnValue(store);
        store.setSaveAxisRange(3, {first: 1, last: 2});
    });

    test("are all places of an axis until the user chooses them", () => {
        expect([3, 4].map(axis => store.getSaveAxisRange(axis))).toEqual([
            {first: 1, last: 2},
            {first: 0, last: 2}
        ]);
        expect(store.saveAxisRangeMessages).toEqual([{axis: 3, bounds: {min: 1, max: 2}, stride: 1}]);
    });

    test("cannot end before they start", () => {
        expect(store.hasValidSaveAxisRanges).toBe(true);
        store.setSaveAxisRange(4, {first: 2, last: 1});
        expect(store.hasValidSaveAxisRanges).toBe(false);
    });

    test("are all again for another image, and when the dialog opens again", () => {
        runInAction(() => ACTIVE_FRAME.set(makeFrame("other.fits")));
        expect(store.saveAxisRangeMessages).toEqual([]);
        store.setSaveAxisRange(3, {first: 1, last: 2});
        store.showFileBrowser(BrowserMode.SaveFile);
        expect(store.saveAxisRangeMessages).toEqual([]);
    });
});
