import {rs} from "@rstest/core";
import {observable, reaction, runInAction} from "mobx";

import * as imageView from "components/ImageView/ImageViewComponent";
import {AppToaster} from "components/Shared";
import {ImageType} from "enums/imageView";
import {AppStore} from "stores";
import {VectorOverlayStore} from "stores/Frame";
import * as svgExport from "utilities/export/imageViewSvgExport";
import * as svgDownload from "utilities/export/svgExport";

// Export tests exercise store actions without starting unrelated application reactions.
rs.mock("mobx", () => ({...rs.requireActual("mobx"), autorun: rs.fn(() => rs.fn()), reaction: rs.fn(() => rs.fn())}));

describe("AppStore image export lifecycle", () => {
    const store = AppStore.Instance;
    const originalRevoke = URL.revokeObjectURL;
    beforeAll(() => {
        if (!URL.revokeObjectURL) URL.revokeObjectURL = rs.fn();
    });
    afterAll(() => {
        if (!originalRevoke) delete (URL as any).revokeObjectURL;
    });
    let oldImage: typeof store.activeImage;
    beforeEach(() => {
        oldImage = store.activeImage;
        runInAction(() => {
            store.activeImage = {type: ImageType.FRAME, store: {overlayStore: {padding: {left: 0, right: 0, top: 0, bottom: 0}, viewWidth: 600, viewHeight: 400}}} as any;
        });
        rs.spyOn(store as any, "canExportActiveImage").mockReturnValue(true);
        rs.spyOn(store, "waitForImageData").mockResolvedValue();
        rs.spyOn(store as any, "getExportFilename").mockImplementation((extension: unknown) => `test.${extension}`);
        // A failed export shows a toast. The real toaster would render after the test ends.
        rs.spyOn(AppToaster, "show").mockReturnValue("toast");
    });
    afterEach(() => {
        rs.useRealTimers();
        runInAction(() => {
            store.activeImage = oldImage;
        });
        store.setIsExportingImage(false);
        store.setImageRatio(1);
        rs.restoreAllMocks();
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
        rs.spyOn(canvas, "toBlob").mockImplementation(callback => {
            encode = callback;
        });
        rs.spyOn(imageView, "getImageViewCanvas").mockReturnValue(canvas);
        const create = rs.spyOn(URL, "createObjectURL").mockReturnValue("blob:test");
        const revoke = rs.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
        const click = rs.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
        rs.useFakeTimers();
        const exportResult = store.exportImage(1);
        await Promise.resolve();
        expect(store.isExportingImage).toBe(true);
        encode?.(new Blob(["png"]));
        await exportResult;
        expect(create).toHaveBeenCalledTimes(1);
        expect(click).toHaveBeenCalledTimes(1);
        expect(revoke).not.toHaveBeenCalled();
        rs.advanceTimersByTime(1000);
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

    describe("with a vector overlay that is still streaming", () => {
        let source: {vectorOverlayConfig: object; contourConfig: object; vectorOverlayStore: VectorOverlayStore; contourProgress: number};
        const tile = {width: 2, height: 2, x: 0, y: 0, mip: 1, imageData: new Uint8Array(new Float32Array([1, 2, 3, 4]).buffer)};
        beforeEach(() => {
            rs.mocked(store.waitForImageData).mockRestore();
            // The wait watches the progress, so use MobX's own reaction here.
            rs.mocked(reaction).mockImplementation(rs.requireActual<{reaction: typeof reaction}>("mobx").reaction);
            rs.useFakeTimers();
            source = {
                vectorOverlayConfig: {isEnabled: true, isVisible: true},
                contourConfig: {isEnabled: false, isVisible: false},
                vectorOverlayStore: new VectorOverlayStore({} as never),
                contourProgress: -1
            };
            source.vectorOverlayStore.setData([tile], [tile], 0.5);
            rs.spyOn(store as any, "spatialGroup").mockReturnValue([source]);
            store.imageViewConfigStore.addFrame(store.activeFrame!);
        });
        afterEach(() => {
            store.imageViewConfigStore.removeFrame(store.activeFrame!.id);
            rs.mocked(reaction).mockImplementation(rs.fn(() => rs.fn()) as never);
        });

        test("waits for the overlay to complete", async () => {
            const ready = rs.fn();
            const pending = store.waitForImageData().then(ready);
            await rs.advanceTimersByTimeAsync(2000);
            expect(ready).not.toHaveBeenCalled();
            source.vectorOverlayStore.addData([tile], [tile], 1);
            await rs.advanceTimersByTimeAsync(2000);
            await pending;
            expect(ready).toHaveBeenCalledOnce();
        });

        test("keeps waiting while more of the overlay arrives", async () => {
            const ready = rs.fn();
            const pending = store.waitForImageData().then(ready);
            for (const progress of [0.6, 0.7, 0.8]) {
                await rs.advanceTimersByTimeAsync(20000);
                source.vectorOverlayStore.addData([tile], [tile], progress);
            }
            await rs.advanceTimersByTimeAsync(20000);
            expect(ready).not.toHaveBeenCalled();
            source.vectorOverlayStore.addData([tile], [tile], 1);
            await rs.advanceTimersByTimeAsync(2000);
            await pending;
            expect(ready).toHaveBeenCalledOnce();
        });

        test("fails the export when the rest of the overlay never arrives", async () => {
            rs.spyOn(svgExport, "getImageViewSvg").mockReturnValue(null);
            const result = store.exportSvgImage(2).catch((error: Error) => error);
            await rs.advanceTimersByTimeAsync(31000);
            const error = await result;
            expect(error).toBeInstanceOf(Error);
            expect((error as Error).message).toMatch(/no image data arrived for 30 s/);
            expect(svgExport.getImageViewSvg).not.toHaveBeenCalled();
            expect(AppToaster.show).toHaveBeenCalledWith(expect.objectContaining({intent: "danger", message: expect.stringMatching(/^Failed to export the image as SVG: no image data arrived/)}));
            expect(store.isExportingImage).toBe(false);
            expect(store.imageRatio).toBe(1);
        });
    });

    test.each(["canvas", "blob"])("reports a missing PNG %s and restores screen resolution", async missing => {
        const canvas = document.createElement("canvas");
        rs.spyOn(canvas, "toBlob").mockImplementation(callback => callback(null));
        rs.spyOn(imageView, "getImageViewCanvas").mockReturnValue(missing === "canvas" ? null : canvas);
        await expect(store.exportImage(4)).rejects.toThrow(missing === "canvas" ? "Could not create the PNG canvas." : "too large for the browser to encode");
        expect(AppToaster.show).toHaveBeenCalledOnce();
        expect(store.imageRatio).toBe(1);
        expect(store.isExportingImage).toBe(false);
    });

    // The export waits for the canvas to be still, which it never is while an animation plays.
    test.each([
        ["PNG", () => store.exportImage(2)],
        ["SVG", () => store.exportSvgImage(2)],
        ["PDF", () => store.exportPdfImage(2)]
    ])("refuses a %s export while an animation plays", async (format, exportImage) => {
        runInAction(() => {
            store.animatorStore.isAnimationActive = true;
        });
        try {
            expect(store.canExportImage).toBe(false);
            await expect(exportImage()).rejects.toThrow("Stop the animation");

            expect(AppToaster.show).toHaveBeenCalledWith(expect.objectContaining({message: `Failed to export the image as ${format}: Stop the animation to export the image.`}));
            expect(store.waitForImageData).not.toHaveBeenCalled();
            expect(store.isExportingImage).toBe(false);
            expect(store.imageRatio).toBe(1);
        } finally {
            runInAction(() => {
                store.animatorStore.isAnimationActive = false;
            });
        }
        expect(store.canExportImage).toBe(true);
    });

    test("resets export state after a rendering failure", async () => {
        rs.spyOn(imageView, "getImageViewCanvas").mockImplementation(() => {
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
        rs.spyOn(svgExport, "getImageViewSvg").mockReturnValue(svg);
        const download = rs.spyOn(svgDownload, "downloadSvg").mockImplementation(() => {});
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
        rs.mocked(store.waitForImageData).mockImplementation(
            () =>
                new Promise(resolve => {
                    release = resolve;
                })
        );
        const render = rs.spyOn(svgExport, "getImageViewSvg").mockReturnValue(null);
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
        rs.mocked(store.waitForImageData).mockResolvedValue();
        await store.exportSvgImage(1);
        expect(render).toHaveBeenCalledTimes(2);
    });
});
