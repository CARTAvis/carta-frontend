import {Classes} from "@blueprintjs/core";
import {type Mock, rs} from "@rstest/core";
import html2canvas from "html2canvas-pro";

import {ExportBackgroundColor} from "enums";

import {downloadBlob, exportScreenshot, exportTsvFile, GetExportBackgroundColor, getExportFileName} from "./export";

rs.mock("html2canvas-pro", () => rs.fn());

describe("export file names", () => {
    beforeEach(() => {
        rs.useFakeTimers().setSystemTime(new Date(2026, 8, 23, 21, 40, 14));
    });

    afterEach(() => {
        rs.useRealTimers();
        rs.restoreAllMocks();
    });

    test("follow the {file name}-{content}-{timestamp} pattern", () => {
        expect(getExportFileName("dice_one.fits", "2D_Fitting_Result")).toBe("dice_one.fits-2D_Fitting_Result-2026-09-23-21-40-14");
        expect(getExportFileName("dice_one.fits", "X-profile")).toBe("dice_one.fits-X-profile-2026-09-23-21-40-14");
    });

    test("replace every space in the image name with __ and in the content with -", () => {
        expect(getExportFileName("image IQU v2.fits", "PI profile smoothed")).toBe("image__IQU__v2.fits-PI-profile-smoothed-2026-09-23-21-40-14");
    });

    test("trim the name before the timestamp to 200 characters", () => {
        const name = getExportFileName("a".repeat(300), "image");
        expect(name).toBe(`${"a".repeat(200)}-2026-09-23-21-40-14`);
    });

    test("are used for the TSV download", () => {
        let downloadName = "";
        rs.spyOn(HTMLAnchorElement.prototype, "dispatchEvent").mockImplementation(function (this: HTMLAnchorElement) {
            downloadName = this.download;
            return true;
        });
        exportTsvFile("image IQU.fits", "Q profile", "# x\ty\n");
        expect(downloadName).toBe("image__IQU.fits-Q-profile-2026-09-23-21-40-14.tsv");
    });
});

describe("downloadBlob", () => {
    afterEach(() => {
        rs.useRealTimers();
        rs.restoreAllMocks();
    });

    test("downloads in the given window, and frees the URL after the download starts", () => {
        rs.useFakeTimers();
        const revokeObjectURL = rs.fn();
        let downloaded: string[] = [];
        rs.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (this: HTMLAnchorElement) {
            downloaded = [this.download, this.href];
        });
        const ownerWindow = {document, URL: {createObjectURL: () => "blob:plot", revokeObjectURL}} as unknown as Window & typeof globalThis;

        downloadBlob(new Blob(["png"]), "plot.png", ownerWindow);
        expect(downloaded).toEqual(["plot.png", "blob:plot"]);
        expect(revokeObjectURL).not.toHaveBeenCalled();

        rs.advanceTimersByTime(59_000);
        expect(revokeObjectURL).not.toHaveBeenCalled();
        rs.runAllTimers();
        expect(revokeObjectURL.mock.calls).toEqual([["blob:plot"]]);
    });
});

describe("exportScreenshot", () => {
    const captured = document.createElement("canvas");
    captured.width = 1024;
    captured.height = 512;

    beforeEach(() => {
        document.body.innerHTML = '<div class="App"><div class="image-view-div"></div></div>';
        (html2canvas as unknown as Mock).mockResolvedValue(captured);
        rs.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({drawImage: rs.fn()} as never);
        rs.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockReturnValue("data:image/jpeg;base64,");
    });

    afterEach(() => {
        rs.restoreAllMocks();
        (html2canvas as unknown as Mock).mockReset();
    });

    test("captures only the image viewer by default", async () => {
        await exportScreenshot();

        expect(html2canvas).toHaveBeenCalledWith(document.querySelector(".image-view-div"), expect.objectContaining({ignoreElements: undefined}));
    });

    test("captures the whole app without its overlays, such as dialogs, toasts and popovers", async () => {
        await exportScreenshot(false);

        const [element, options] = (html2canvas as unknown as Mock).mock.calls[0];
        expect(element).toBe(document.querySelector(".App"));
        const ignores = (className: string) => {
            const node = document.createElement("div");
            node.classList.add(className);
            return options.ignoreElements(node);
        };
        expect([Classes.PORTAL, Classes.OVERLAY, Classes.TOAST_CONTAINER, Classes.POPOVER].map(ignores)).toEqual([true, true, true, true]);
        expect(ignores("floating-widget")).toBe(false);
    });

    test("keeps in a screenshot of the whole app the dialogs that a workspace keeps open, and leaves out the other dialogs", async () => {
        document.body.innerHTML = `<div class="App">
            <div class="draggable-dialog" data-dialog-id="contour-dialog"><div id="contour-overlay" class="${Classes.OVERLAY}"><div id="contour-popover" class="${Classes.POPOVER}"></div></div></div>
            <div class="draggable-dialog" data-dialog-id="workspace-dialog"></div>
            <div class="draggable-dialog" data-dialog-id="preference-dialog"></div>
        </div>`;
        await exportScreenshot(false);

        const [, options] = (html2canvas as unknown as Mock).mock.calls[0];
        const ignores = (selector: string) => options.ignoreElements(document.querySelector(selector));
        expect(ignores('[data-dialog-id="contour-dialog"]')).toBe(false);
        expect(ignores("#contour-overlay")).toBe(false);
        expect(ignores("#contour-popover")).toBe(true);
        expect(ignores('[data-dialog-id="workspace-dialog"]')).toBe(true);
        expect(ignores('[data-dialog-id="preference-dialog"]')).toBe(false);
    });

    test("draws the page at the width of the screenshot, and not larger than the pixel ratio of the screen", async () => {
        const app = document.querySelector(".App") as HTMLElement;
        rs.spyOn(app, "clientWidth", "get").mockReturnValue(3840);
        const pixelRatio = window.devicePixelRatio;
        window.devicePixelRatio = 2;
        await exportScreenshot(false, 1024);
        expect((html2canvas as unknown as Mock).mock.calls[0][1].scale).toBeCloseTo(1024 / 3840);

        rs.spyOn(app, "clientWidth", "get").mockReturnValue(400);
        await exportScreenshot(false, 1024);
        expect((html2canvas as unknown as Mock).mock.calls[1][1].scale).toBe(2);
        window.devicePixelRatio = pixelRatio;
    });

    test("scales the screenshot to the width asked for, keeping its aspect ratio", async () => {
        const thumbnail = await exportScreenshot(false, 512);

        expect(thumbnail).toBe("data:image/jpeg;base64,");
        expect((HTMLCanvasElement.prototype.toDataURL as Mock).mock.instances[0]).toMatchObject({width: 512, height: 256});
    });

    test("draws the dialogs and the toasts over a screenshot of the whole app that keeps the overlays", async () => {
        document.body.innerHTML = `<div class="App"><div class="image-view-div"></div></div>
            <div class="${Classes.PORTAL}"><div id="alert"></div></div>
            <div id="toasts" class="${Classes.TOAST_CONTAINER}"></div>`;
        rs.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({left: 0, top: 0, width: 100, height: 50} as DOMRect);

        await exportScreenshot(false, 512, "image/png", 1, true);

        const captures = (html2canvas as unknown as Mock).mock.calls.map(([element]) => element);
        expect(captures).toEqual([document.querySelector(".App"), document.querySelector("#alert"), document.querySelector("#toasts")]);
    });
});

describe("export background colour", () => {
    const transparent = "rgba(255, 255, 255, 0)";

    test("auto follows the theme", () => {
        expect(GetExportBackgroundColor(ExportBackgroundColor.AUTO, true)).toBe("rgba(0, 0, 0, 1)");
        expect(GetExportBackgroundColor(ExportBackgroundColor.AUTO, false)).toBe("#FFFFFF");
    });

    test("auto is transparent when NaN pixels are, so they stay transparent", () => {
        expect(GetExportBackgroundColor(ExportBackgroundColor.AUTO, true, true)).toBe(transparent);
        expect(GetExportBackgroundColor(ExportBackgroundColor.AUTO, false, true)).toBe(transparent);
    });

    test("a chosen colour holds whatever the NaN colour is", () => {
        expect(GetExportBackgroundColor(ExportBackgroundColor.BLACK, false, true)).toBe("rgba(0, 0, 0, 1)");
        expect(GetExportBackgroundColor(ExportBackgroundColor.WHITE, true, true)).toBe("#FFFFFF");
        expect(GetExportBackgroundColor(ExportBackgroundColor.TRANSPARENT, true, false)).toBe(transparent);
    });
});
