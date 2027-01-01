import {rs} from "@rstest/core";

rs.mock("stores", () => ({
    AppStore: {Instance: {zIndexManager: {assignIndex: rs.fn(), updateIndexOnRemove: rs.fn(), updateIndexOnSelect: rs.fn()}}},
    SnippetStore: {Instance: {}}
}));

import {AppToaster} from "components/Shared";
import {DialogId, FileInfoType} from "enums";

import {DialogStore} from "./DialogStore";

describe("DialogStore", () => {
    test("forgets where a dialog was when it closes, so that it opens in the middle of the window again", () => {
        const dialogStore = new DialogStore();
        dialogStore.showDialog(DialogId.Contour);
        dialogStore.setDialogGeometry(DialogId.Contour, {x: 10, y: 20, width: 600, height: 700});

        expect(dialogStore.dialogGeometries.get(DialogId.Contour)).toEqual({x: 10, y: 20, width: 600, height: 700});

        dialogStore.hideDialog(DialogId.Contour);

        expect(dialogStore.dialogGeometries.has(DialogId.Contour)).toBe(false);
    });

    test("gives the Image Fitting dialog a restored height of the fitting settings, and forgets the height when the dialog closes", () => {
        const dialogStore = new DialogStore();
        const count = dialogStore.fittingSettingsRestoreCount;

        dialogStore.restoreFittingSettingsHeight(30);

        expect(dialogStore.fittingSettingsHeight).toBe(30);
        expect(dialogStore.fittingSettingsRestoreCount).toBe(count + 1);

        dialogStore.hideDialog(DialogId.Fitting);

        expect(dialogStore.fittingSettingsHeight).toBeUndefined();
    });

    test("forgets the tab of the Contour dialog when it closes, as before, and keeps the tab of the Region dialog", () => {
        const dialogStore = new DialogStore();
        dialogStore.selectTab(DialogId.Contour, 2);
        dialogStore.selectTab(DialogId.Region, 1);

        dialogStore.hideDialog(DialogId.Contour);
        dialogStore.hideDialog(DialogId.Region);

        expect(dialogStore.selectedTabOf(DialogId.Contour)).toBeUndefined();
        expect(dialogStore.selectedTabOf(DialogId.Region)).toBe(1);
    });

    test("puts a dialog back in the middle and on its first tab before a restore applies what the workspace saved", () => {
        const dialogStore = new DialogStore();
        dialogStore.setDialogGeometry(DialogId.Region, {x: 10, y: 20, width: 600, height: 700});
        dialogStore.selectTab(DialogId.Region, 1);
        dialogStore.selectTab(DialogId.FileInfo, FileInfoType.IMAGE_FILE);

        dialogStore.resetPlaceAndTab(DialogId.Region);
        dialogStore.resetPlaceAndTab(DialogId.FileInfo);

        expect(dialogStore.dialogGeometries.has(DialogId.Region)).toBe(false);
        expect(dialogStore.selectedTabOf(DialogId.Region)).toBeUndefined();
        expect(dialogStore.selectedTabOf(DialogId.FileInfo)).toBe(FileInfoType.IMAGE_HEADER);
    });

    test("keeps the tab of each dialog, and the tab of the File Info dialog where that dialog reads it", () => {
        const dialogStore = new DialogStore();

        expect(dialogStore.selectedTabOf(DialogId.Contour)).toBeUndefined();

        dialogStore.selectTab(DialogId.Contour, 2);
        dialogStore.selectTab(DialogId.FileInfo, FileInfoType.IMAGE_FILE);

        expect(dialogStore.selectedTabOf(DialogId.Contour)).toBe(2);
        expect(dialogStore.selectedTabOf(DialogId.FileInfo)).toBe(FileInfoType.IMAGE_FILE);
        expect(dialogStore.selectedFileInfoDialogTab).toBe(FileInfoType.IMAGE_FILE);
    });

    describe("in its own window", () => {
        /** Makes `window.open` give a window that loads when `load` is called. */
        const mockWindow = () => {
            const popoutWindow = Object.assign(new EventTarget(), {document: document.implementation.createHTMLDocument(), closed: false, focus: rs.fn(), close: rs.fn()});
            const open = rs.spyOn(window, "open").mockReturnValue(popoutWindow as unknown as Window);
            const load = async () => {
                // The dialog is measured first, and the window opens after that.
                await new Promise(resolve => setTimeout(resolve));
                popoutWindow.dispatchEvent(new Event("load"));
                await new Promise(resolve => setTimeout(resolve));
            };
            return {popoutWindow, open, load};
        };

        beforeEach(() => {
            // The dialog that is drawn in the main window
            document.body.innerHTML = '<div data-dialog-id="contour-dialog"><div></div></div>';
            const element = document.querySelector("[data-dialog-id] > div") as HTMLElement;
            rs.spyOn(element, "getBoundingClientRect").mockReturnValue({left: 10, top: 20} as DOMRect);
            Object.defineProperty(element, "offsetWidth", {value: 600});
            Object.defineProperty(element, "offsetHeight", {value: 700});
            Object.assign(window, {screenX: 100, screenY: 50, outerHeight: 900, innerHeight: 800});
        });

        afterEach(() => {
            document.body.innerHTML = "";
            rs.restoreAllMocks();
        });

        test("moves a dialog to a window and back, and keeps it open", async () => {
            rs.spyOn(window, "screen", "get").mockReturnValue({availWidth: 1920, availHeight: 1080} as Screen);
            const {popoutWindow, open, load} = mockWindow();
            const dialogStore = new DialogStore();
            dialogStore.showDialog(DialogId.Contour);
            dialogStore.popOutDialog(DialogId.Contour);
            expect(dialogStore.popoutWindows.has(DialogId.Contour)).toBe(false);
            await load();
            expect(open).toHaveBeenCalledWith("popout.html", "_blank", "popup,left=110,top=170,width=600,height=700");
            expect(dialogStore.popoutWindows.get(DialogId.Contour)).toBe(popoutWindow);

            dialogStore.showDialog(DialogId.Contour);
            expect(popoutWindow.focus).toHaveBeenCalledTimes(1);

            dialogStore.putBackDialog(DialogId.Contour);
            popoutWindow.dispatchEvent(new Event("pagehide"));
            expect(popoutWindow.close).toHaveBeenCalledTimes(1);
            expect(dialogStore.popoutWindows.size).toBe(0);
            expect(dialogStore.dialogVisible.get(DialogId.Contour)).toBe(true);
        });

        test("closes a dialog with its window, and the window with its dialog", async () => {
            const {popoutWindow, load} = mockWindow();
            const dialogStore = new DialogStore();
            dialogStore.showDialog(DialogId.Contour);
            dialogStore.popOutDialog(DialogId.Contour);
            await load();
            popoutWindow.dispatchEvent(new Event("pagehide"));
            expect(dialogStore.dialogVisible.get(DialogId.Contour)).toBe(false);
            expect(dialogStore.popoutWindows.size).toBe(0);

            const second = mockWindow();
            dialogStore.showDialog(DialogId.Contour);
            dialogStore.popOutDialog(DialogId.Contour);
            await second.load();
            dialogStore.hideDialog(DialogId.Contour);
            expect(second.popoutWindow.close).toHaveBeenCalledTimes(1);
        });

        test("keeps one window when it is called twice", async () => {
            const dialogStore = new DialogStore();
            dialogStore.showDialog(DialogId.Contour);
            const first = mockWindow();
            dialogStore.popOutDialog(DialogId.Contour);
            await Promise.resolve();
            await Promise.resolve();
            const second = mockWindow();
            dialogStore.popOutDialog(DialogId.Contour);
            await first.load();
            await second.load();
            expect(dialogStore.popoutWindows.get(DialogId.Contour)).toBe(first.popoutWindow);
            expect(second.popoutWindow.close).toHaveBeenCalledTimes(1);
            second.popoutWindow.dispatchEvent(new Event("pagehide"));
            expect(dialogStore.dialogVisible.get(DialogId.Contour)).toBe(true);
        });

        test("tells whether it worked: not for a closed dialog or a blocked window", async () => {
            const dialogStore = new DialogStore();
            const open = rs.spyOn(window, "open").mockReturnValue(null);
            const show = rs.spyOn(AppToaster, "show").mockReturnValue("");
            expect(await dialogStore.popOutDialog(DialogId.Contour)).toBe(false);
            expect(open).not.toHaveBeenCalled();

            dialogStore.showDialog(DialogId.Contour);
            expect(await dialogStore.popOutDialog(DialogId.Contour)).toBe(false);
            expect(show).toHaveBeenCalledTimes(1);

            const {load} = mockWindow();
            const result = dialogStore.popOutDialog(DialogId.Contour);
            await load();
            expect(await result).toBe(true);
        });

        test("keeps a reopened dialog in the main window when an earlier pop-out finishes", async () => {
            const {popoutWindow, load} = mockWindow();
            const dialogStore = new DialogStore();
            dialogStore.showDialog(DialogId.Contour);
            const result = dialogStore.popOutDialog(DialogId.Contour);
            dialogStore.hideDialog(DialogId.Contour);
            dialogStore.showDialog(DialogId.Contour);
            await load();
            expect(await result).toBe(false);
            expect(popoutWindow.close).toHaveBeenCalledTimes(1);
            expect(dialogStore.popoutWindows.size).toBe(0);
            expect(dialogStore.dialogVisible.get(DialogId.Contour)).toBe(true);
        });

        test("closes the window when the dialog closed while the window loaded", async () => {
            const {popoutWindow, load} = mockWindow();
            const dialogStore = new DialogStore();
            dialogStore.showDialog(DialogId.Contour);
            dialogStore.popOutDialog(DialogId.Contour);
            dialogStore.hideDialog(DialogId.Contour);
            await load();
            expect(popoutWindow.close).toHaveBeenCalledTimes(1);
            expect(dialogStore.popoutWindows.size).toBe(0);
        });
    });
});
