import {rs} from "@rstest/core";
import {observable, reaction, runInAction} from "mobx";

import * as imageView from "components/ImageView/ImageViewComponent";
import {AppToaster} from "components/Shared";
import {ImageType} from "enums/imageView";
import {AppStore} from "stores";
import {AxisPlaces} from "stores/Frame";
import * as exportUtilities from "utilities/export/export";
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
            store.activeImage = {
                type: ImageType.FRAME,
                store: {frameInfo: {fileId: 1}, axisPlaces: new AxisPlaces(() => undefined), chosen: {channel: 0, stokes: 0}, isChosenPlaneShown: true, overlayStore: {padding: {left: 0, right: 0, top: 0, bottom: 0}}, vectorOverlayStore: {}}
            } as any;
        });
        rs.spyOn(store as any, "canExportActiveImage").mockReturnValue(true);
        rs.spyOn(store, "waitForExportData").mockResolvedValue();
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
        rs.advanceTimersByTime(60000);
        expect(revoke).toHaveBeenCalledWith("blob:test");
        expect(store.isExportingImage).toBe(false);
    });

    test.each(["vectorOverlay", "contours"])("waits for the %s of a matched image outside the current page", layer => {
        const source = {
            chosen: {channel: 0, stokes: 0},
            contourConfig: {isEnabled: true, isVisible: true},
            vectorOverlayConfig: {isEnabled: true, isVisible: true},
            // Nothing has come yet of what was asked for.
            isWaitingForContours: layer === "contours",
            isWaitingForVectorOverlay: layer === "vectorOverlay",
            contourProgress: 1,
            vectorOverlayStore: {progress: -1}
        };
        rs.spyOn(store as any, "spatialGroup").mockReturnValue([source]);
        store.imageViewConfigStore.addFrame(store.activeFrame!);
        try {
            expect(store.pendingDrawing).toEqual([layer]);
        } finally {
            store.imageViewConfigStore.removeFrame(store.activeFrame!.id);
        }
    });

    describe("while data arrives", () => {
        const frame = observable({
            frameInfo: {fileId: 1},
            overlayStore: {},
            axisPlaces: new AxisPlaces(() => undefined),
            chosen: {channel: 0, stokes: 0},
            isChosenPlaneShown: true,
            isWaitingForVectorOverlay: true,
            contourProgress: -1,
            vectorOverlayStore: {progress: 0.5}
        });
        beforeEach(() => {
            runInAction(() => {
                frame.isWaitingForVectorOverlay = true;
                frame.vectorOverlayStore.progress = 0.5;
                store.activeImage = {type: ImageType.FRAME, store: frame} as any;
            });
            rs.spyOn(store as any, "spatialGroup").mockReturnValue([]);
            store.imageViewConfigStore.addFrame(store.activeFrame!);
            rs.mocked(store.waitForExportData).mockRestore();
            // The wait watches the progress, so use MobX's own reaction here.
            rs.mocked(reaction).mockImplementation(rs.requireActual<{reaction: typeof reaction}>("mobx").reaction);
            rs.useFakeTimers();
        });
        afterEach(() => {
            store.imageViewConfigStore.removeFrame(store.activeFrame!.id);
            rs.mocked(reaction).mockImplementation(rs.fn(() => rs.fn()) as never);
        });

        test("waits as long as more of it arrives", async () => {
            const ready = rs.fn();
            const wait = store.waitForExportData().then(ready);
            for (const progress of [0.6, 0.7, 0.8]) {
                await rs.advanceTimersByTimeAsync(20000);
                runInAction(() => (frame.vectorOverlayStore.progress = progress));
            }
            await rs.advanceTimersByTimeAsync(20000);
            expect(ready).not.toHaveBeenCalled();
            runInAction(() => (frame.isWaitingForVectorOverlay = false));
            await rs.advanceTimersByTimeAsync(2000);
            await wait;
            expect(ready).toHaveBeenCalledOnce();
        });

        test("waits as long as more of the vectors of a matched image outside the current page arrives", async () => {
            const source = observable({
                chosen: {channel: 0, stokes: 0},
                contourConfig: {isEnabled: false},
                vectorOverlayConfig: {isEnabled: true, isVisible: true},
                isWaitingForContours: false,
                isWaitingForVectorOverlay: true,
                contourProgress: -1,
                vectorOverlayStore: {progress: 0.1}
            });
            rs.mocked(store["spatialGroup"]).mockReturnValue([source] as never);
            runInAction(() => (frame.isWaitingForVectorOverlay = false));
            const failed = rs.fn();
            const wait = store.waitForExportData().catch(failed);
            for (const progress of [0.2, 0.3]) {
                await rs.advanceTimersByTimeAsync(20000);
                runInAction(() => (source.vectorOverlayStore.progress = progress));
            }
            runInAction(() => (source.isWaitingForVectorOverlay = false));
            await rs.advanceTimersByTimeAsync(2000);
            await wait;
            expect(failed).not.toHaveBeenCalled();
        });

        test("fails the export when the rest never arrives, and says what is missing", async () => {
            rs.spyOn(svgExport, "getImageViewSvg").mockReturnValue(null);
            const result = store.exportSvgImage(2).catch((error: Error) => error);
            await rs.advanceTimersByTimeAsync(31000);
            expect(((await result) as Error).message).toBe("no image data arrived for 30 s. Still missing: vector overlays.");
            expect(svgExport.getImageViewSvg).not.toHaveBeenCalled();
            expect(AppToaster.show).toHaveBeenCalledWith(expect.objectContaining({intent: "danger", message: expect.stringMatching(/^Failed to export the image as SVG: no image data arrived/)}));
            expect([store.isExportingImage, store.imageRatio]).toEqual([false, 1]);
        });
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
            expect(store.waitForExportData).not.toHaveBeenCalled();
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
        rs.spyOn(exportUtilities, "downloadBlob").mockImplementation(() => {});
        const ratios: number[] = [];
        rs.mocked(store.waitForExportData).mockImplementation(async () => {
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
        rs.mocked(store.waitForExportData).mockImplementation(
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
        expect(store.waitForExportData).toHaveBeenCalledTimes(1);
        release();
        await first;
        expect(render).toHaveBeenCalledTimes(1);
        expect(store.isExportingImage).toBe(false);
        rs.mocked(store.waitForExportData).mockResolvedValue();
        await store.exportSvgImage(1);
        expect(render).toHaveBeenCalledTimes(2);
    });
});
