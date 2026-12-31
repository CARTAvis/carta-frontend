import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {observable, runInAction} from "mobx";

import {BrowserMode, DialogId} from "enums";
import {AppStore, PreferenceStore} from "stores";

import {StokesDialogComponent} from "./StokesDialogComponent";

describe("StokesDialogComponent", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    test.each([false, true])("submits polarization files from an empty directory (append: %s)", async isAppendingFrame => {
        const stokes = {directory: "", file: "image.fits", hdu: "0", polarizationType: CARTA.PolarizationType.I};
        const openConcatFile = rs.fn().mockResolvedValue(undefined);
        const appendConcatFile = rs.fn().mockResolvedValue(undefined);
        const saveStartingDirectory = rs.fn();
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            dialogStore: {dialogVisible: observable.map<DialogId, boolean>()},
            frames: [{}],
            openConcatFile,
            appendConcatFile,
            fileBrowserStore: {
                browserMode: BrowserMode.File,
                fileList: {directory: ""},
                isAppendingFrame,
                saveStartingDirectory
            }
        } as unknown as AppStore);
        rs.spyOn(PreferenceStore, "Instance", "get").mockReturnValue({isDynamicLayoutEnabled: false} as PreferenceStore);

        const component = new StokesDialogComponent({});
        try {
            component.setStokes(stokes);
            await component["loadSelectedFiles"]();

            expect(isAppendingFrame ? appendConcatFile : openConcatFile).toHaveBeenCalledWith([stokes], "", "0");
            expect(isAppendingFrame ? openConcatFile : appendConcatFile).not.toHaveBeenCalled();
            // The image opened from them is given its polarization files as it is added, not by the dialog.
            expect(saveStartingDirectory).toHaveBeenCalled();
        } finally {
            component.componentWillUnmount();
        }
    });

    test.each(["", "images"])("loads polarization file metadata from directory '%s'", async directory => {
        const stokes = {directory, file: "image.fits", hdu: "0", polarizationType: CARTA.PolarizationType.I};
        const getStokesFile = rs.fn().mockResolvedValue(stokes);
        const dialogVisible = observable.map<DialogId, boolean>();
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            dialogStore: {dialogVisible},
            fileBrowserStore: {
                fileList: {directory},
                selectedFiles: [{fileInfo: {name: "image.fits"}, hdu: "0"}],
                getStokesFile
            }
        } as unknown as AppStore);

        const component = new StokesDialogComponent({});
        try {
            runInAction(() => dialogVisible.set(DialogId.Stokes, true));
            await Promise.resolve();

            expect(getStokesFile).toHaveBeenCalledWith(directory, "image.fits", "0");
            expect(Array.from(component.stokes.values())).toEqual([stokes]);
        } finally {
            component.componentWillUnmount();
        }
    });

    test("keeps a row for each HDU of the same file", async () => {
        const dialogVisible = observable.map<DialogId, boolean>();
        const getStokesFile = (directory: string, file: string, hdu: string) => Promise.resolve({directory, file, hdu, polarizationType: hdu === "1" ? CARTA.PolarizationType.I : CARTA.PolarizationType.POLARIZATION_TYPE_NONE});
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            dialogStore: {dialogVisible},
            fileBrowserStore: {
                fileList: {directory: ""},
                selectedFiles: [
                    {fileInfo: {name: "multi.fits"}, hdu: "1"},
                    {fileInfo: {name: "multi.fits"}, hdu: "2"},
                    {fileInfo: {name: "single.fits"}, hdu: "0"}
                ],
                getStokesFile
            }
        } as unknown as AppStore);

        const component = new StokesDialogComponent({});
        try {
            runInAction(() => dialogVisible.set(DialogId.Stokes, true));
            await Promise.resolve();

            expect(component.fileNames).toEqual(["multi.fits: HDU 1", "multi.fits: HDU 2", "single.fits"]);

            const [firstKey, secondKey, thirdKey] = Array.from(component.stokes.keys());
            component.updateStokesType(secondKey, CARTA.PolarizationType.Q);
            component.updateStokesType(thirdKey, CARTA.PolarizationType.U);
            expect(component.stokes.get(firstKey)?.polarizationType).toBe(CARTA.PolarizationType.I);
            expect(component.stokes.get(secondKey)?.polarizationType).toBe(CARTA.PolarizationType.Q);
        } finally {
            component.componentWillUnmount();
        }
    });

    describe("with delayed file information", () => {
        const replies = new Map<string, (stokes?: CARTA.StokesFile.$Properties) => void>();
        const dialogVisible = observable.map<DialogId, boolean>();
        const fileBrowserStore = {
            fileList: {directory: ""},
            selectedFiles: [] as {fileInfo: {name: string}; hdu: string}[],
            getStokesFile: (_directory: string, file: string) => new Promise<CARTA.StokesFile.$Properties | undefined>(resolve => replies.set(file, resolve))
        };
        let component: StokesDialogComponent;

        const openDialog = (files: string[]) => {
            fileBrowserStore.selectedFiles = files.map(name => ({fileInfo: {name}, hdu: "0"}));
            runInAction(() => dialogVisible.set(DialogId.Stokes, true));
        };
        const reply = async (file: string, polarizationType: CARTA.PolarizationType) => {
            replies.get(file)?.({directory: "", file, hdu: "0", polarizationType});
            await Promise.resolve();
        };

        beforeEach(() => {
            replies.clear();
            dialogVisible.clear();
            rs.spyOn(AppStore, "Instance", "get").mockReturnValue({dialogStore: {dialogVisible}, fileBrowserStore} as unknown as AppStore);
            component = new StokesDialogComponent({});
        });

        afterEach(() => {
            component.componentWillUnmount();
        });

        test("waits for all the files before loading", async () => {
            openDialog(["I.fits", "Q.fits", "U.fits"]);
            await reply("U.fits", CARTA.PolarizationType.U);
            await reply("I.fits", CARTA.PolarizationType.I);
            expect(component.canLoad).toBe(false);

            await reply("Q.fits", CARTA.PolarizationType.Q);
            expect(component.canLoad).toBe(true);
            // The files keep the order of the selection
            expect(component.fileNames).toEqual(["I.fits", "Q.fits", "U.fits"]);
        });

        test("ignores a reply for an earlier selection", async () => {
            openDialog(["I.fits", "Q.fits", "U.fits"]);
            const replyLateU = replies.get("U.fits");
            runInAction(() => dialogVisible.set(DialogId.Stokes, false));
            openDialog(["I.fits", "V.fits"]);
            await reply("I.fits", CARTA.PolarizationType.I);
            replyLateU?.({directory: "", file: "U.fits", hdu: "0", polarizationType: CARTA.PolarizationType.U});
            await Promise.resolve();
            expect(component.canLoad).toBe(false);

            await reply("V.fits", CARTA.PolarizationType.V);
            expect(component.fileNames).toEqual(["I.fits", "V.fits"]);
            expect(component.canLoad).toBe(true);
        });

        test("names a file that cannot be read and does not load the others", async () => {
            openDialog(["I.fits", "Q.fits"]);
            await reply("I.fits", CARTA.PolarizationType.I);
            replies.get("Q.fits")?.(undefined);
            await Promise.resolve();
            expect(component.failedFileNames).toEqual(["Q.fits"]);
            expect(component.canLoad).toBe(false);
        });
    });

    test("loads only files that all have a polarization", () => {
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({dialogStore: {dialogVisible: observable.map<DialogId, boolean>()}} as unknown as AppStore);
        const component = new StokesDialogComponent({});
        try {
            expect(component.canLoad).toBe(false);
            component.setStokes({directory: "", file: "a.fits", hdu: "0", polarizationType: CARTA.PolarizationType.I});
            expect(component.canLoad).toBe(true);
            component.setStokes({directory: "", file: "b.fits", hdu: "0", polarizationType: CARTA.PolarizationType.POLARIZATION_TYPE_NONE});
            expect(component.canLoad).toBe(false);
        } finally {
            component.componentWillUnmount();
        }
    });
});
