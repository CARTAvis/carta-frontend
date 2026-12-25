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
