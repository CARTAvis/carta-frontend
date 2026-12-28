import {runInAction} from "mobx";

import {FileBrowserStore} from "./FileBrowserStore";

describe("FileBrowserStore with the description of an image", () => {
    const store = FileBrowserStore.Instance;

    afterEach(() => {
        runInAction(() => (store.HDUfileInfoExtended = null));
    });

    test("shows the names of the extensions and offers the parts of complex pixels", () => {
        runInAction(() => {
            store.HDUfileInfoExtended = {"0": {description: {isComplex: true}}, "2": {description: {extensionName: "FLUX"}}};
            store.selectedHDU = "0";
        });

        expect(store.HDUList).toEqual([
            {label: "0", value: "0"},
            {label: "2: FLUX", value: "2"}
        ]);
        expect(store.isComplexImage).toBe(true);
        runInAction(() => (store.selectedHDU = "2"));
        expect(store.isComplexImage).toBe(false);
    });
});
