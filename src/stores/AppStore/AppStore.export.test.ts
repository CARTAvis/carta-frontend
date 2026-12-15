import {rs} from "@rstest/core";
import {observable, runInAction} from "mobx";

import * as imageView from "components/ImageView/ImageViewComponent";
import {AppToaster} from "components/Shared";
import {ImageType} from "enums/imageView";
import {AppStore} from "stores";
import * as svgExport from "utilities/export/imageViewSvgExport";
import * as svgDownload from "utilities/export/svgExport";

// Export tests exercise store actions without starting unrelated application reactions.
jest.mock("mobx", () => ({...jest.requireActual("mobx"), autorun: jest.fn(() => jest.fn()), reaction: jest.fn(() => jest.fn())}));

describe("AppStore image export lifecycle", () => {
    const store = AppStore.Instance;
    const originalRevoke = URL.revokeObjectURL;
    beforeAll(() => {
        if (!URL.revokeObjectURL) URL.revokeObjectURL = jest.fn();
    });
    afterAll(() => {
        if (!originalRevoke) delete (URL as any).revokeObjectURL;
    });
    let oldImage: typeof store.activeImage;
    beforeEach(() => {
        oldImage = store.activeImage;
        runInAction(() => {
            store.activeImage = {type: ImageType.FRAME, store: {overlayStore: {padding: {left: 0, right: 0, top: 0, bottom: 0}}}} as any;
        });
        rs.spyOn(store as any, "canExportActiveImage").mockReturnValue(true);
        rs.spyOn(store, "waitForImageData").mockResolvedValue();
        rs.spyOn(store as any, "getExportFilename").mockImplementation((extension: unknown) => `test.${extension}`);
        // A failed export shows a toast. The real toaster would render after the test ends.
        rs.spyOn(AppToaster, "show").mockReturnValue("toast");
    });
    afterEach(() => {
        jest.useRealTimers();
        runInAction(() => {
            store.activeImage = oldImage;
        });
        store.setIsExportingImage(false);
        store.setImageRatio(1);
        jest.restoreAllMocks();
    });

    test("redraws a layer whose pixel ratio changes, as resizing its canvas clears it", () => {
        const canvas = {pixelRatio: 2, setPixelRatio: rs.fn()};
        const layer = {getCanvas: () => canvas, batchDraw: rs.fn()};
        store.updateLayerPixelRatio({current: layer});
        expect(canvas.setPixelRatio).toHaveBeenCalledWith(store.pixelRatio);
        expect(layer.batchDraw).toHaveBeenCalledTimes(1);

        canvas.pixelRatio = store.pixelRatio;
        store.updateLayerPixelRatio({current: layer});
        expect(layer.batchDraw).toHaveBeenCalledTimes(1);
    });

    test.each([
        ["transparent", "rgba(19, 124, 189, 0)", true],
        ["opaque", "#137CBD", false]
    ])("an auto background with a %s NaN colour", async (_name, nanColorHex, isTransparent) => {
        const preferences = store.preferenceStore.preferences;
        const saved = ["exportBackgroundColor", "nanColorHex"].map(key => [key, preferences.get(key)] as const);
        runInAction(() => {
            preferences.set("exportBackgroundColor", "auto");
            preferences.set("nanColorHex", nanColorHex);
        });
        try {
            const getCanvas = rs.spyOn(imageView, "getImageViewCanvas").mockReturnValue(null);
            await expect(store.exportImage(1)).rejects.toThrow();
            const themeColor = store.isDarkTheme ? "rgba(0, 0, 0, 1)" : "#FFFFFF";
            expect(getCanvas).toHaveBeenCalledWith(isTransparent ? "rgba(255, 255, 255, 0)" : themeColor);
        } finally {
            runInAction(() => saved.forEach(([key, value]) => (value === undefined ? preferences.delete(key) : preferences.set(key, value))));
        }
    });

    test("keeps PNG export active through encoding and delays blob URL cleanup", async () => {
        let encode: BlobCallback | undefined;
        const canvas = document.createElement("canvas");
        jest.spyOn(canvas, "toBlob").mockImplementation(callback => {
            encode = callback;
        });
        jest.spyOn(imageView, "getImageViewCanvas").mockReturnValue(canvas);
        const create = jest.spyOn(URL, "createObjectURL").mockReturnValue("blob:test");
        const revoke = jest.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
        const click = jest.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
        jest.useFakeTimers();
        const exportResult = store.exportImage(1);
        await Promise.resolve();
        expect(store.isExportingImage).toBe(true);
        encode?.(new Blob(["png"]));
        await exportResult;
        expect(create).toHaveBeenCalledTimes(1);
        expect(click).toHaveBeenCalledTimes(1);
        expect(revoke).not.toHaveBeenCalled();
        jest.advanceTimersByTime(1000);
        expect(revoke).toHaveBeenCalledWith("blob:test");
        expect(store.isExportingImage).toBe(false);
    });

    test.each(["vector", "contour"])("waits for a matched %s source outside the current page", async layer => {
        rs.mocked(store.waitForImageData).mockRestore();
        rs.useFakeTimers();
        const source = observable({
            vectorOverlayConfig: {isEnabled: true, isVisible: true},
            contourConfig: {isEnabled: true, isVisible: true},
            vectorOverlayStore: {isComplete: layer !== "vector"},
            contourProgress: layer === "contour" ? 0.5 : 1
        });
        rs.spyOn(store as any, "spatialGroup").mockReturnValue([
            source,
            {
                vectorOverlayConfig: {isEnabled: true, isVisible: false},
                contourConfig: {isEnabled: true, isVisible: false},
                vectorOverlayStore: {isComplete: false},
                contourProgress: 0
            }
        ]);
        store.imageViewConfigStore.addFrame(store.activeFrame!);
        try {
            const ready = rs.fn();
            const pending = store.waitForImageData().then(ready);
            await rs.advanceTimersByTimeAsync(2000);
            expect(ready).not.toHaveBeenCalled();
            runInAction(() => {
                source.vectorOverlayStore.isComplete = true;
                source.contourProgress = 1;
            });
            await rs.advanceTimersByTimeAsync(2000);
            await pending;
            expect(ready).toHaveBeenCalledOnce();
        } finally {
            store.imageViewConfigStore.removeFrame(store.activeFrame!.id);
        }
    });

    test.each(["canvas", "blob"])("reports a missing PNG %s and restores screen resolution", async missing => {
        const canvas = document.createElement("canvas");
        rs.spyOn(canvas, "toBlob").mockImplementation(callback => callback(null));
        rs.spyOn(imageView, "getImageViewCanvas").mockReturnValue(missing === "canvas" ? null : canvas);
        await expect(store.exportImage(4)).rejects.toThrow(/PNG/);
        expect(AppToaster.show).toHaveBeenCalledOnce();
        expect(store.imageRatio).toBe(1);
        expect(store.isExportingImage).toBe(false);
    });

    test("resets export state after a rendering failure", async () => {
        jest.spyOn(imageView, "getImageViewCanvas").mockImplementation(() => {
            throw new Error("render failed");
        });
        await expect(store.exportImage(1)).rejects.toThrow("render failed");
        expect(store.isExportingImage).toBe(false);
    });

    test.each([
        ["SVG", () => store.exportSvgImage(1)],
        ["PDF", () => store.exportPdfImage(1)]
    ])("tells the user when the %s export fails", async (format, exportImage) => {
        rs.spyOn(svgExport, "getImageViewSvg").mockImplementation(() => {
            throw new Error("out of memory");
        });
        await expect(exportImage()).rejects.toThrow("out of memory");

        expect(AppToaster.show).toHaveBeenCalledWith(expect.objectContaining({intent: "danger", message: `Failed to export the image as ${format}: out of memory`}));
        expect(store.isExportingImage).toBe(false);
    });

    test("runs SVG export through the same lifecycle", async () => {
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        jest.spyOn(svgExport, "getImageViewSvg").mockReturnValue(svg);
        const download = jest.spyOn(svgDownload, "downloadSvg").mockImplementation(() => {});
        await store.exportSvgImage(1);
        expect(download).toHaveBeenCalledWith(svg, "test.svg");
        expect(store.isExportingImage).toBe(false);
    });

    test.each([
        ["PNG", () => store.exportImage(4)],
        ["SVG", () => store.exportSvgImage(4)],
        ["PDF", () => store.exportPdfImage(4)]
    ])("returns the view to the screen resolution after a %s export", async (_format, exportImage) => {
        const canvas = document.createElement("canvas");
        rs.spyOn(canvas, "toBlob").mockImplementation(callback => callback(new Blob(["png"])));
        rs.spyOn(imageView, "getImageViewCanvas").mockReturnValue(canvas);
        rs.spyOn(svgExport, "getImageViewSvg").mockReturnValue(null);
        rs.spyOn(svgDownload, "downloadBlob").mockImplementation(() => {});
        const ratios: number[] = [];
        rs.mocked(store.waitForImageData).mockImplementation(async () => {
            ratios.push(store.imageRatio);
        });
        await exportImage();
        expect(ratios).toEqual([4]);
        expect(store.imageRatio).toBe(1);
    });

    test("returns the view to the screen resolution after a failed export", async () => {
        rs.spyOn(imageView, "getImageViewCanvas").mockImplementation(() => {
            throw new Error("render failed");
        });
        await expect(store.exportImage(2)).rejects.toThrow("render failed");
        expect(store.imageRatio).toBe(1);
    });

    test("ignores overlapping exports without changing the pending request's resolution or state", async () => {
        let release!: () => void;
        jest.mocked(store.waitForImageData).mockImplementation(
            () =>
                new Promise(resolve => {
                    release = resolve;
                })
        );
        const render = jest.spyOn(svgExport, "getImageViewSvg").mockReturnValue(null);
        const first = store.exportSvgImage(4);
        await store.exportImage(1);
        await store.exportPdfImage(2);
        expect(store.imageRatio).toBe(4);
        expect(store.isExportingImage).toBe(true);
        expect(store.waitForImageData).toHaveBeenCalledTimes(1);
        release();
        await first;
        expect(render).toHaveBeenCalledTimes(1);
        expect(store.isExportingImage).toBe(false);
        jest.mocked(store.waitForImageData).mockResolvedValue();
        await store.exportSvgImage(1);
        expect(render).toHaveBeenCalledTimes(2);
    });
});
