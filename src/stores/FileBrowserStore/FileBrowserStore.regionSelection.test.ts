import {rs} from "@rstest/core";

import {BrowserMode, SelectionMode} from "enums";

const APP_STORE_MOCK = rs.hoisted(() => ({
    activeFrame: null as any,
    appendFileDisabled: false,
    isReadOnly: false,
    backendService: {
        getFileList: rs.fn(() => Promise.resolve({directory: "$BASE", files: [], subdirectories: []})),
        getRegionList: rs.fn(() => Promise.resolve({directory: "$BASE", files: [], subdirectories: []}))
    },
    openFileDisabled: false,
    preferenceStore: {
        fileFilterMode: 0
    },
    restartTaskProgress: rs.fn()
}));

rs.mock("stores", () => ({
    AppStore: {
        Instance: APP_STORE_MOCK
    },
    DialogStore: {
        Instance: {
            showDialog: rs.fn()
        }
    },
    PreferenceStore: {
        Instance: {}
    }
}));

rs.mock("services", () => ({
    BackendService: {
        Instance: {
            getFileList: rs.fn(),
            getRegionList: rs.fn()
        }
    }
}));

import {FileBrowserStore} from "./FileBrowserStore";

describe("FileBrowserStore.showExportSelectedRegions", () => {
    let fileBrowserStore: FileBrowserStore;

    beforeEach(() => {
        rs.restoreAllMocks();
        APP_STORE_MOCK.activeFrame = null;
        APP_STORE_MOCK.isReadOnly = false;
        fileBrowserStore = new FileBrowserStore();
        fileBrowserStore.updateExportRegionIndexes([]);
        fileBrowserStore.browserMode = BrowserMode.File;
    });

    const setActiveRegionFrame = (regions: any[], selectedRegionsList: any[]) => {
        APP_STORE_MOCK.activeFrame = {
            frameInfo: {fileId: 1},
            regionSet: {
                regions,
                selectedRegionsList
            }
        };
    };

    test("opens region export with only selected region indexes preselected", () => {
        const cursor = {regionId: 0};
        const first = {regionId: 1};
        const second = {regionId: 2};
        const third = {regionId: 3};
        setActiveRegionFrame([cursor, first, second, third], [second, third]);
        fileBrowserStore.showExportSelectedRegions();

        expect(fileBrowserStore.browserMode).toBe(BrowserMode.RegionExport);
        expect(fileBrowserStore.exportRegionIndexes).toEqual([2, 3]);
    });

    test("keeps export selection empty when no selected regions exist", () => {
        setActiveRegionFrame([{regionId: 0}, {regionId: 1}], []);

        fileBrowserStore.showExportSelectedRegions();

        expect(fileBrowserStore.browserMode).toBe(BrowserMode.RegionExport);
        expect(fileBrowserStore.exportRegionIndexes).toEqual([]);
    });

    test("does not open region export in read-only mode", () => {
        setActiveRegionFrame([{regionId: 0}, {regionId: 1}], [{regionId: 1}]);
        APP_STORE_MOCK.isReadOnly = true;

        fileBrowserStore.showExportSelectedRegions();
        fileBrowserStore.showExportRegions(1);
        fileBrowserStore.showFileBrowser(BrowserMode.RegionExport);

        expect(fileBrowserStore.browserMode).toBe(BrowserMode.File);
        expect(fileBrowserStore.exportRegionIndexes).toEqual([]);
    });
});

describe("FileBrowserStore.resetExportRegionIndexes", () => {
    // the cursor, an annotation, a region, an annotation and a region
    const regions = [false, true, false, true, false].map((isAnnotation, regionId) => ({regionId, isAnnotation}));
    let fileBrowserStore: FileBrowserStore;

    beforeEach(() => {
        APP_STORE_MOCK.activeFrame = null;
        fileBrowserStore = new FileBrowserStore();
        APP_STORE_MOCK.activeFrame = {regionSet: {regions}};
    });

    test.each([SelectionMode.Annotation, SelectionMode.Region])("keeps the other kind selected when kind %s is deselected and selected again", mode => {
        fileBrowserStore.resetExportRegionIndexes(SelectionMode.All);
        fileBrowserStore.clearExportRegionIndexes(mode);
        expect(fileBrowserStore.exportRegionIndexes).toHaveLength(2);

        fileBrowserStore.resetExportRegionIndexes(mode);

        expect(fileBrowserStore.exportRegionIndexes).toEqual([1, 2, 3, 4]);
    });

    test.each([
        [[1], SelectionMode.Region, [1, 2, 4]],
        [[2], SelectionMode.Annotation, [1, 2, 3]]
    ])("keeps a partial selection %j when selecting all of kind %s", (initial, mode, expected) => {
        fileBrowserStore.updateExportRegionIndexes(initial);
        fileBrowserStore.resetExportRegionIndexes(mode);
        expect(fileBrowserStore.exportRegionIndexes).toEqual(expected);
    });

    test("selects only the kind that is asked for, without the cursor", () => {
        fileBrowserStore.updateExportRegionIndexes([]);
        fileBrowserStore.resetExportRegionIndexes(SelectionMode.Region);
        expect(fileBrowserStore.exportRegionIndexes).toEqual([2, 4]);
    });
});
