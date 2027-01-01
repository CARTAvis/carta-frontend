import {type Mock, rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";

import {AppToaster} from "components/Shared";
import {BrowserMode, FrequencyUnit} from "enums";
import {AppStore, FileBrowserStore, type ISelectedFile, StreamingRowSource} from "stores";
import {type FrameStore} from "stores/Frame";

import {FileBrowserDialogComponent} from "./FileBrowserDialogComponent";

interface TestableFileBrowserDialogComponent {
    imageArithmeticString: string;
    debouncedFilterString: string;
    handleFilterStringInputChanged: (ev: React.ChangeEvent<HTMLInputElement>) => void;
    handleFolderClicked: (folderName: string) => void;
    refreshBreadcrumbs: () => void;
    loadSelectedFiles: Mock<() => Promise<FrameStore[]>>;
    loadAsTimeSeries: () => Promise<void>;
    loadFile: (file: ISelectedFile) => Promise<FrameStore | undefined>;
    loadExpression: () => Promise<FrameStore>;
    loadComplexImage: (filename: string, expression: string) => Promise<FrameStore>;
    overwrite: {filename: string} | undefined;
    handleSaveFileClicked: () => Promise<void>;
    handleSaveCatalog: () => Promise<void>;
    handleExportRegionsClicked: () => Promise<void>;
    handleOverwriteAlertConfirmed: () => Promise<void>;
}

describe("FileBrowserDialogComponent", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    describe("top-level directory", () => {
        let fileBrowserStore: FileBrowserStore;
        let appStore: AppStore;
        let component: TestableFileBrowserDialogComponent;

        beforeEach(() => {
            fileBrowserStore = {
                browserMode: BrowserMode.File,
                fileList: {directory: ""},
                catalogFileList: {directory: ""},
                saveStartingDirectory: rs.fn(),
                setImportingRegions: rs.fn(),
                showLoadingDialog: rs.fn(),
                resetLoadingStates: rs.fn(),
                saveFilename: "image.fits",
                saveFileType: CARTA.FileType.FITS,
                isSaveMaskIgnored: false,
                saveRegionId: 0,
                saveStokesRange: [],
                shouldDropDegenerateAxes: false,
                saveRestFreqInHz: 1,
                exportFilename: "regions.crtf",
                exportCoordinateType: CARTA.CoordinateType.WORLD,
                exportFileType: CARTA.FileType.CRTF,
                exportRegionIndexes: [1]
            } as unknown as FileBrowserStore;
            appStore = {
                fileBrowserStore,
                frames: [{}],
                activeFrame: {numChannels: 1, headerRestFreq: 2},
                openFile: rs.fn(),
                appendFile: rs.fn(),
                appendCatalog: rs.fn(),
                importRegion: rs.fn(),
                saveFile: rs.fn(),
                exportRegions: rs.fn()
            } as unknown as AppStore;
            rs.spyOn(AppStore, "Instance", "get").mockReturnValue(appStore);
            rs.spyOn(FileBrowserStore, "Instance", "get").mockReturnValue(fileBrowserStore);
            component = new FileBrowserDialogComponent({}) as unknown as TestableFileBrowserDialogComponent;
        });

        test.each([false, true])("loads an image with append=%s", async isAppendingFrame => {
            fileBrowserStore.isAppendingFrame = isAppendingFrame;
            await component.loadFile({fileInfo: {name: "image.fits"}, hdu: "0"});

            expect(isAppendingFrame ? appStore.appendFile : appStore.openFile).toHaveBeenCalledWith("", "image.fits", "0");
        });

        test("keeps the filter and the list, with its selection, when the dialog has opened", () => {
            const {fileList} = fileBrowserStore;
            rs.useFakeTimers();
            component.handleFilterStringInputChanged({target: {value: "stokes."}} as React.ChangeEvent<HTMLInputElement>);
            component.refreshBreadcrumbs();
            rs.advanceTimersByTime(1000);
            rs.useRealTimers();

            expect(component.debouncedFilterString).toBe("stokes.");
            expect(fileBrowserStore.fileList).toBe(fileList);
        });

        test("loads a catalog", async () => {
            fileBrowserStore.browserMode = BrowserMode.Catalog;
            await component.loadFile({fileInfo: {name: "catalog.fits"}});

            expect(appStore.appendCatalog).toHaveBeenCalledWith("", "catalog.fits", StreamingRowSource.INIT_TABLE_ROWS);
        });

        test("imports regions", async () => {
            fileBrowserStore.browserMode = BrowserMode.RegionImport;
            await component.loadFile({fileInfo: {name: "regions.crtf", type: CARTA.FileType.CRTF}});

            expect(appStore.importRegion).toHaveBeenCalledWith("", "regions.crtf", CARTA.FileType.CRTF);
        });

        test("loads an image arithmetic expression", async () => {
            component.imageArithmeticString = '"image.fits" * 2';
            await component.loadExpression();

            expect(appStore.openFile).toHaveBeenCalledWith("", '"image.fits" * 2', "", true);
        });

        test.each(["", "   "])("keeps the open images when the expression is '%s'", async expression => {
            component.imageArithmeticString = expression;
            await component.loadExpression();

            expect(appStore.openFile).not.toHaveBeenCalled();
            expect(fileBrowserStore.saveStartingDirectory).not.toHaveBeenCalled();
        });

        test("loads a complex image", async () => {
            await component.loadComplexImage("image.fits", "AMPLITUDE");

            expect(appStore.openFile).toHaveBeenCalledWith("", 'AMPLITUDE("image.fits")', "", true);
        });

        test("saves an image", async () => {
            const ranges = [{axis: 3, bounds: {min: 1, max: 2}, stride: 1}];
            Object.assign(fileBrowserStore, {saveAxisRangeMessages: ranges});
            await component.handleSaveFileClicked();

            expect(appStore.saveFile).toHaveBeenCalledWith("", "image.fits", CARTA.FileType.FITS, 0, [], [], false, 1, false, false, ranges, appStore.activeFrame);
        });

        test.each<[string, "saveFile" | "exportRegions" | "save", () => Promise<void>, string, number]>([
            ["an image", "saveFile", () => component.handleSaveFileClicked(), "image.fits", 8],
            ["regions", "exportRegions", () => component.handleExportRegionsClicked(), "regions.crtf", 5],
            ["a catalog", "save", () => component.handleSaveCatalog(), "regions.crtf.vot", 2]
        ])("overwrites the file that the question was about, with the same request, for %s", async (_name, method, click, filename, overwriteIndex) => {
            const save = rs.fn();
            Object.assign(fileBrowserStore, {catalogSave: {save}, hideFileBrowser: rs.fn()});
            const send = (method === "save" ? save : appStore[method]) as Mock;
            send.mockRejectedValueOnce(Object.assign(new Error("exists"), {code: CARTA.ErrorCode.ERROR_FILE_EXISTS}));
            await click();
            expect(component.overwrite?.filename).toBe(filename);

            // The dialog and the session change while the question is open.
            Object.assign(fileBrowserStore, {saveFilename: "other.fits", exportFilename: "other.crtf", fileList: {directory: "other"}, catalogFileList: {directory: "other"}, saveRegionId: 5, exportRegionIndexes: [2]});
            appStore.activeFrame = {numChannels: 1, headerRestFreq: 3} as unknown as FrameStore;
            await component.handleOverwriteAlertConfirmed();
            const [first, second] = send.mock.calls;
            expect(first[overwriteIndex]).toBe(false);
            expect(second).toEqual(first.map((value, index) => (index === overwriteIndex ? true : value)));
            expect(send).toHaveBeenCalledTimes(2);
            expect(component.overwrite).toBeUndefined();
        });

        test.each([
            {name: "zero velocity alone", start: 0, end: 0, isSpectralChannel: true, expected: [2, 2, 1]},
            {name: "a range from zero", start: 0, end: 10, isSpectralChannel: true, expected: [2, 4, 1]},
            {name: "a range up to zero", start: -10, end: 0, isSpectralChannel: true, expected: [0, 2, 1]},
            {name: "all channels without a spectral axis", start: 0, end: 0, isSpectralChannel: false, expected: [0, 4, 1]}
        ])("saves $name", async ({start, end, isSpectralChannel, expected}) => {
            // Five channels from -10 to 10 km/s
            appStore.activeFrame = {numChannels: 5, headerRestFreq: 2, isSpectralChannel, findChannelIndexByValue: (value: number) => value / 5 + 2} as unknown as FrameStore;
            Object.assign(fileBrowserStore, {saveSpectralStart: start, saveSpectralEnd: end, saveSpectralStride: 1});
            await component.handleSaveFileClicked();

            expect(appStore.saveFile).toHaveBeenCalledWith("", "image.fits", CARTA.FileType.FITS, 0, expected, [], false, 1, false, false, undefined, appStore.activeFrame);
        });

        test("exports regions", async () => {
            await component.handleExportRegionsClicked();

            expect(appStore.exportRegions).toHaveBeenCalledWith("", "regions.crtf", CARTA.CoordinateType.WORLD, CARTA.FileType.CRTF, [1], false, appStore.activeFrame);
        });

        test.each<string | null | undefined>([null, undefined])("rejects a missing image directory (%s)", async directory => {
            fileBrowserStore.fileList = {directory};

            await expect(component.loadFile({fileInfo: {name: "image.fits"}})).rejects.toThrow("No directory selected");
            expect(appStore.openFile).not.toHaveBeenCalled();
        });

        test.each<string | null | undefined>([null, undefined])("rejects a missing catalog directory (%s)", async directory => {
            fileBrowserStore.browserMode = BrowserMode.Catalog;
            fileBrowserStore.catalogFileList = {directory, parent: null, files: [], subdirectories: []};

            await expect(component.loadFile({fileInfo: {name: "catalog.fits"}})).rejects.toThrow("No catalog directory selected");
            expect(appStore.appendCatalog).not.toHaveBeenCalled();
        });
    });

    test("refuses to save a cube with a nonlinear spectral axis", async () => {
        const saveFile = rs.fn();
        const activeFrame = {isSpectralAxisNonlinear: true, restFreqStore: {customRestFreq: {value: NaN, unit: FrequencyUnit.HZ}}};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({activeFrame, saveFile} as unknown as AppStore);

        const component = new FileBrowserDialogComponent({}) as unknown as TestableFileBrowserDialogComponent;
        const show = rs.spyOn(AppToaster, "show").mockReturnValue("");
        await component.handleSaveFileClicked();
        expect(show).toHaveBeenCalledWith(expect.objectContaining({message: "Not available for nonlinear spectral axes"}));
        expect(saveFile).not.toHaveBeenCalled();
    });

    test("opens a folder without the filter that was typed just before", () => {
        rs.useFakeTimers();
        try {
            const selectFolder = rs.fn();
            rs.spyOn(AppStore, "Instance", "get").mockReturnValue({fileBrowserStore: {selectFolder}} as unknown as AppStore);
            const component = new FileBrowserDialogComponent({}) as unknown as TestableFileBrowserDialogComponent;

            component.handleFilterStringInputChanged({target: {value: "sub"}} as React.ChangeEvent<HTMLInputElement>);
            component.handleFolderClicked("subfolder");
            rs.runAllTimers();

            expect(selectFolder).toHaveBeenCalledWith("subfolder");
            expect(component.debouncedFilterString).toBe("");
        } finally {
            rs.useRealTimers();
        }
    });

    test("loadAsTimeSeries spatially matches only the newly loaded frames in append mode", async () => {
        const spatialReference = {filename: "reference.fits"} as FrameStore;
        const existingFrame = {filename: "existing.fits"} as FrameStore;
        const loadedFrameA = {filename: "loaded-a.fits"} as FrameStore;
        const loadedFrameB = {filename: "loaded-b.fits"} as FrameStore;
        const loadedFrames = [loadedFrameA, loadedFrameB];
        const setSpatialMatchingEnabled = rs.fn(async (frame: FrameStore) => {
            frame.spatialReference = spatialReference;
        });
        const setTimeSeriesMember = rs.fn();

        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            frames: [spatialReference, existingFrame, ...loadedFrames],
            spatialReference,
            setSpatialMatchingEnabled,
            setTimeSeriesMember,
            timeSeriesStore: {
                seriesElements: [{frame: loadedFrameA}, {frame: loadedFrameB}],
                ensureActiveElement: rs.fn(),
                first: rs.fn()
            },
            animatorStore: {setAnimationMode: rs.fn()},
            widgetsStore: {selectDockedWidgetTab: rs.fn()}
        } as unknown as AppStore);

        const component = new FileBrowserDialogComponent({}) as unknown as TestableFileBrowserDialogComponent;
        component.loadSelectedFiles = rs.fn().mockResolvedValue(loadedFrames);

        await component.loadAsTimeSeries();

        expect(setSpatialMatchingEnabled.mock.calls.map(([frame]) => frame)).toEqual(loadedFrames);
        expect(setSpatialMatchingEnabled).not.toHaveBeenCalledWith(spatialReference, true);
        expect(setSpatialMatchingEnabled).not.toHaveBeenCalledWith(existingFrame, true);
        expect(setTimeSeriesMember.mock.calls.map(([frame]) => frame)).toEqual(loadedFrames);
    });

    describe("several images", () => {
        const names = ["a.fits", "b.fits", "c.fits"];

        const makeDialog = (numFrames: number, isAppendingFrame: boolean) => {
            const fileBrowserStore = {
                browserMode: BrowserMode.File,
                fileList: {directory: "data"},
                selectedFiles: names.map((name, i) => ({fileInfo: {name}, hdu: `${i}`})),
                isAppendingFrame,
                saveStartingDirectory: rs.fn()
            };
            const calls: string[] = [];
            const appStore = {
                fileBrowserStore,
                dynamicLayoutStore: {applyMatchedLayout: rs.fn()},
                frames: Array(numFrames).fill({}),
                overlaySettings: {global: {setSystem: rs.fn()}},
                animatorStore: {stopAnimation: () => calls.push("stop")},
                removeAllFrames: () => calls.push("close"),
                setLoadingMultipleFiles: rs.fn(),
                openFile: async (_directory: string, filename: string) => calls.push(`open ${filename} alone`),
                appendFile: async (_directory: string, filename: string) => calls.push(`append ${filename} alone`),
                loadFiles: async (files: {directory: string; filename: string; hdu: string}[]) => {
                    calls.push(...files.map(({directory, filename, hdu}) => `${directory}/${filename}[${hdu}]`));
                    return files;
                }
            };
            rs.spyOn(AppStore, "Instance", "get").mockReturnValue(appStore as unknown as AppStore);
            return {component: new FileBrowserDialogComponent({}) as unknown as TestableFileBrowserDialogComponent, calls};
        };

        test.each([
            {action: "Load", numFrames: 1, isAppendingFrame: false, first: "close"},
            {action: "Append", numFrames: 1, isAppendingFrame: true, first: "stop"},
            {action: "Append without an open image", numFrames: 0, isAppendingFrame: true, first: "close"}
        ])("are asked for together, and the old ones are closed once before ($action)", async ({numFrames, isAppendingFrame, first}) => {
            const {component, calls} = makeDialog(numFrames, isAppendingFrame);
            expect(await component.loadSelectedFiles()).toHaveLength(3);
            expect(calls).toEqual([first, "data/a.fits[0]", "data/b.fits[1]", "data/c.fits[2]"]);
        });
    });
});
