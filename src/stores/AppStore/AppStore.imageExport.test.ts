import {rs} from "@rstest/core";

rs.mock("axios", () => ({
    get: rs.fn(() => Promise.resolve({data: []})),
    post: rs.fn(() => Promise.resolve({data: {}}))
}));

rs.mock("mobx", () => {
    const actual = rs.requireActual("mobx");
    return {
        ...actual,
        autorun: rs.fn(() => rs.fn()),
        reaction: rs.fn(() => rs.fn())
    };
});

rs.mock("stores/Frame", () => ({
    CURSOR_REGION_ID: 0,
    FrameStore: rs.fn()
}));

rs.mock("components", () => ({
    PvGeneratorComponent: rs.fn(),
    getImageViewCanvas: rs.fn()
}));

rs.mock("components/Shared", () => ({
    AppToaster: {show: rs.fn()},
    ErrorToast: rs.fn((message: string) => ({intent: "danger", message})),
    SuccessToast: rs.fn(),
    WarningToast: rs.fn((message: string) => ({intent: "warning", message}))
}));

rs.mock("utilities/export/svgExport", () => ({
    downloadBlob: rs.fn(),
    downloadSvg: rs.fn()
}));

rs.mock("models", () => ({
    CARTA_INFO: {},
    COMPUTED_POLARIZATIONS: [],
    FloatingObjzIndexManager: rs.fn().mockImplementation(() => ({})),
    PresetLayout: {},
    Theme: {DARK: "dark", LIGHT: "light"},
    ToFileListFilterMode: rs.fn(),
    distinct: rs.fn((values: unknown[]) => Array.from(new Set(values))),
    getColorForTheme: rs.fn(() => "#000"),
    getTimestamp: rs.fn(() => "")
}));

rs.mock("services", () => ({
    ApiService: {
        Instance: {
            authenticated: false,
            setToken: rs.fn()
        }
    },
    BackendService: {
        Instance: {
            catalogStream: {subscribe: rs.fn()},
            connectionStatus: 0,
            contourStream: {subscribe: rs.fn()},
            errorStream: {subscribe: rs.fn()},
            fittingProgressStream: {subscribe: rs.fn()},
            histogramStream: {subscribe: rs.fn()},
            listProgressStream: {subscribe: rs.fn()},
            momentProgressStream: {subscribe: rs.fn()},
            pvPreviewStream: {subscribe: rs.fn()},
            pvProgressStream: {subscribe: rs.fn()},
            scriptingStream: {subscribe: rs.fn()},
            spatialProfileStream: {subscribe: rs.fn()},
            spectralProfileStream: {subscribe: rs.fn()},
            statsStream: {subscribe: rs.fn()},
            vectorTileStream: {subscribe: rs.fn()}
        }
    },
    ScriptingService: {
        Instance: {}
    },
    TelemetryService: {
        Instance: {}
    },
    TileService: {
        Instance: {
            tileStream: {subscribe: rs.fn()},
            zfpReady: false
        }
    }
}));

const MockMakeStore = rs.hoisted(() => (overrides = {}) => ({...overrides}));

rs.mock("stores", () => ({
    AlertStore: {Instance: MockMakeStore()},
    AnimatorStore: {Instance: MockMakeStore()},
    CatalogStore: {Instance: MockMakeStore()},
    ChannelMapStore: {Instance: MockMakeStore()},
    DialogStore: {Instance: MockMakeStore()},
    DynamicLayoutStore: {Instance: MockMakeStore()},
    FileBrowserStore: {Instance: MockMakeStore()},
    HelpStore: {Instance: MockMakeStore()},
    HipsQueryStore: {Instance: MockMakeStore()},
    ImageFittingStore: {Instance: MockMakeStore()},
    ImageViewConfigStore: {Instance: MockMakeStore({frames: [], visibleFrames: []})},
    LayoutStore: {Instance: MockMakeStore()},
    LogStore: {Instance: MockMakeStore({addDebug: rs.fn(), addInfo: rs.fn()})},
    OverlaySettings: {Instance: MockMakeStore({colorbar: {position: "right"}})},
    PreferenceStore: {Instance: MockMakeStore({autoLaunch: false})},
    SnippetStore: {Instance: MockMakeStore()},
    SpatialProfileStore: rs.fn(),
    SpectralProfileStore: rs.fn(),
    TimeSeriesStore: {Instance: MockMakeStore()},
    WidgetsStore: {Instance: MockMakeStore({removeRegionFromRegionWidgets: rs.fn(), updateRenderConfigSettingsVisibility: rs.fn()})}
}));

import {runInAction} from "mobx";

import {getImageViewCanvas} from "components";
import {AppToaster} from "components/Shared";
import {ImageType} from "enums";
import {downloadBlob} from "utilities/export/svgExport";

import {AppStore, RASTER_CANVAS_TOO_LARGE_MESSAGE} from "./AppStore";

const MakeCanvas = (width: number, height: number, dataUrl: string, blob: Blob | null) => ({
    height,
    toBlob: rs.fn((callback: (blob: Blob | null) => void) => callback(blob)),
    toDataURL: rs.fn(() => dataUrl),
    width
});

const ShownToasts = (intent: string) =>
    rs
        .mocked(AppToaster.show)
        .mock.calls.map(([toast]) => toast as unknown as {intent: string; message: string})
        .filter(toast => toast.intent === intent)
        .map(toast => toast.message);

describe("AppStore image export size limits", () => {
    const appStore = AppStore.Instance;
    const setRasterCanvasTooLarge = (isTooLarge: boolean) =>
        runInAction(() => {
            appStore.isRasterCanvasTooLarge = isTooLarge;
        });
    const frame = {
        filename: "image.fits",
        frameInfo: {fileId: 1},
        isAxisZoomable: false,
        overlayStore: {padding: {bottom: 0, left: 0, right: 0, top: 0}, viewHeight: 400, viewWidth: 600},
        secondarySpatialImages: [],
        setZoom: rs.fn(),
        zoomLevel: 1
    };

    const makeBlendedImage = (isRasterVisible: boolean) => ({type: ImageType.COLOR_BLENDING, store: {baseFrame: frame, isRasterVisible}});
    const setVisibleImages = (visibleImages: object[]) => Object.assign(appStore.imageViewConfigStore, {visibleImages});

    const waitForImageData = appStore.waitForImageData;
    const imageViewConfigStore = appStore.imageViewConfigStore;

    afterAll(() => {
        appStore.waitForImageData = waitForImageData;
        Object.defineProperty(appStore, "imageViewConfigStore", {configurable: true, writable: true, value: imageViewConfigStore});
        appStore.setActiveImage(null);
    });

    beforeEach(() => {
        Object.defineProperty(appStore, "imageViewConfigStore", {
            configurable: true,
            value: {
                frames: [frame],
                numImageColumns: 1,
                numImageRows: 1,
                visibleImages: [{type: ImageType.FRAME, store: frame}],
                // The active image keeps an observable copy of the frame
                get visibleFrames() {
                    return [appStore.activeFrame];
                }
            }
        });
        appStore.setActiveImage({type: ImageType.FRAME, store: frame} as any);
        appStore.setImageViewDimensions(600, 400);
        appStore.setImageRatio(1);
        appStore.setIsExportingImage(false);
        setRasterCanvasTooLarge(false);
        rs.mocked(AppToaster.show).mockClear();
        rs.mocked(getImageViewCanvas).mockReset();
        rs.mocked(downloadBlob).mockClear();
    });

    describe("getImageDataUrl", () => {
        test("returns the data URL of the image view", () => {
            rs.mocked(getImageViewCanvas).mockReturnValue(MakeCanvas(600, 400, "data:image/png;base64,AAAA", null) as any);

            expect(appStore.getImageDataUrl("white")).toBe("data:image/png;base64,AAAA");
        });

        test.each([
            [0, 400],
            [600, 0]
        ])("throws an error for an empty image view of %d by %d", (width, height) => {
            appStore.setImageViewDimensions(width, height);

            expect(() => appStore.getImageDataUrl("white")).toThrow(`The image view (${width} × ${height} pixels) is empty.`);
            expect(getImageViewCanvas).not.toHaveBeenCalled();
        });

        test("throws an error when each panel of a multi-panel view is empty", () => {
            // A view 1 pixel wide shared by two columns
            appStore.setImageViewDimensions(1, 400);
            Object.assign(appStore.imageViewConfigStore, {numImageColumns: 2});
            const setPanelWidth = (width: number) =>
                runInAction(() => {
                    (appStore.activeFrame as any).overlayStore.viewWidth = width;
                });
            setPanelWidth(0);

            try {
                expect(() => appStore.getImageDataUrl("white")).toThrow("Each image panel (0 × 400 pixels) is empty. Make the image view larger, or use fewer panels.");
                expect(getImageViewCanvas).not.toHaveBeenCalled();
            } finally {
                setPanelWidth(600);
            }
        });

        test("calls a single panel under 1 pixel an empty image view", () => {
            // A view of 1.5 pixels has a panel of 1 pixel, which the device pixel ratio cannot fill
            runInAction(() => {
                appStore.devicePixelRatio = 0.5;
            });
            appStore.setImageViewDimensions(3, 400);
            runInAction(() => {
                (appStore.activeFrame as any).overlayStore.viewWidth = 1;
            });

            try {
                expect(() => appStore.getImageDataUrl("white")).toThrow("The image view (0 × 200 pixels) is empty.");
            } finally {
                runInAction(() => {
                    appStore.devicePixelRatio = 1;
                    (appStore.activeFrame as any).overlayStore.viewWidth = 600;
                });
            }
        });

        test("throws an error when the browser cannot encode the canvas", () => {
            rs.mocked(getImageViewCanvas).mockReturnValue(MakeCanvas(70000, 600, "data:,", null) as any);

            expect(() => appStore.getImageDataUrl("white")).toThrow("The image view (70000 × 600 pixels) is too large for the browser to encode.");
        });

        test("throws an error when WebGL cannot draw the raster", () => {
            setRasterCanvasTooLarge(true);

            expect(() => appStore.getImageDataUrl("white")).toThrow(RASTER_CANVAS_TOO_LARGE_MESSAGE);
            expect(getImageViewCanvas).not.toHaveBeenCalled();
        });

        test("ignores an earlier raster that was too large when every visible raster is hidden", () => {
            // The raster was hidden while the view was too large, so no redraw cleared the state
            setRasterCanvasTooLarge(true);
            setVisibleImages([makeBlendedImage(false), makeBlendedImage(false)]);
            rs.mocked(getImageViewCanvas).mockReturnValue(MakeCanvas(600, 400, "data:image/png;base64,AAAA", null) as any);

            expect(appStore.getImageDataUrl("white")).toBe("data:image/png;base64,AAAA");
        });

        test.each([
            ["a color-blended image", () => makeBlendedImage(true)],
            ["an ordinary image", () => ({type: ImageType.FRAME, store: frame})]
        ])("throws an error when %s next to a hidden raster is too large", (_, makeImage) => {
            setRasterCanvasTooLarge(true);
            setVisibleImages([makeBlendedImage(false), makeImage()]);

            expect(() => appStore.getImageDataUrl("white")).toThrow(RASTER_CANVAS_TOO_LARGE_MESSAGE);
        });
    });

    describe("updateRasterCanvasFit", () => {
        test("warns once when WebGL cannot draw the raster, and clears the state when it can", () => {
            appStore.updateRasterCanvasFit(true, false);
            appStore.updateRasterCanvasFit(true, false);

            expect(appStore.isRasterCanvasTooLarge).toBe(true);
            expect(ShownToasts("warning")).toEqual([RASTER_CANVAS_TOO_LARGE_MESSAGE]);

            appStore.updateRasterCanvasFit(false, false);
            expect(appStore.isRasterCanvasTooLarge).toBe(false);
        });

        test("lowers the image ratio of an export before it marks the raster as too large", () => {
            appStore.setIsExportingImage(true);
            appStore.setImageRatio(2);

            appStore.updateRasterCanvasFit(true, false);
            expect(appStore.imageRatio).toBe(1);
            expect(appStore.isRasterCanvasTooLarge).toBe(false);

            appStore.updateRasterCanvasFit(true, false);
            expect(appStore.imageRatio).toBe(1);
            expect(appStore.isRasterCanvasTooLarge).toBe(true);
            // No resolution is announced until the browser produces a PNG.
            expect(ShownToasts("warning")).toEqual([]);
        });

        test("ignores the PV preview", () => {
            appStore.updateRasterCanvasFit(true, true);

            expect(appStore.isRasterCanvasTooLarge).toBe(false);
            expect(AppToaster.show).not.toHaveBeenCalled();
        });
    });

    describe("exportImage", () => {
        /** Exports the image, and returns the error that the export rejects with, if any. */
        const exportImageAndWait = async (imageRatio = 1, redraw = () => {}): Promise<Error | undefined> => {
            appStore.waitForImageData = rs.fn(() => {
                redraw();
                return Promise.resolve();
            });
            try {
                await appStore.exportImage(imageRatio);
                return undefined;
            } catch (error) {
                return error as Error;
            }
        };

        test("does not announce a lower resolution when encoding fails after a redraw", async () => {
            setRasterCanvasTooLarge(true);
            rs.mocked(getImageViewCanvas).mockReturnValue(MakeCanvas(600, 400, "data:,", null) as any);

            await exportImageAndWait(2, () => appStore.updateRasterCanvasFit(false, false));

            expect(ShownToasts("danger")).toHaveLength(1);
            expect(ShownToasts("warning")).toEqual([]);
        });

        test("reports only the final resolution after multiple redraws", async () => {
            const canvas = MakeCanvas(1200, 800, "data:image/png;base64,AAAA", new Blob(["png"]));
            rs.mocked(getImageViewCanvas).mockReturnValue(canvas as any);
            await exportImageAndWait(4, () => {
                appStore.updateRasterCanvasFit(true, false);
                appStore.updateRasterCanvasFit(true, false);
                appStore.updateRasterCanvasFit(false, false);
            });

            expect(downloadBlob).toHaveBeenCalled();
            expect(ShownToasts("warning")).toEqual(["Exceeded the maximum canvas size; exporting image with 200% resolution instead."]);
        });

        test("shows an error when the browser cannot encode the canvas", async () => {
            const canvas = MakeCanvas(70000, 600, "data:,", null);
            rs.mocked(getImageViewCanvas).mockReturnValue(canvas as any);

            const error = await exportImageAndWait();

            expect(canvas.toBlob).toHaveBeenCalled();
            // A script gets the error too
            expect(error?.message).toBe("The image view (70000 × 600 pixels) is too large for the browser to encode.");
            expect(ShownToasts("danger")).toEqual(["Failed to export the image as PNG: The image view (70000 × 600 pixels) is too large for the browser to encode."]);
            expect(downloadBlob).not.toHaveBeenCalled();
            expect(appStore.isExportingImage).toBe(false);
        });

        test("does not raise the resolution when WebGL cannot draw the raster", async () => {
            setRasterCanvasTooLarge(true);

            expect((await exportImageAndWait(2))?.message).toBe(RASTER_CANVAS_TOO_LARGE_MESSAGE);

            // The export still waits for the redraw, which reads the state again
            expect(appStore.waitForImageData).toHaveBeenCalled();
            expect(appStore.imageRatio).toBe(1);
            expect(getImageViewCanvas).not.toHaveBeenCalled();
            // The view is still too large after the redraw, so it gets the error alone
            expect(ShownToasts("danger")).toEqual([`Failed to export the image as PNG: ${RASTER_CANVAS_TOO_LARGE_MESSAGE}`]);
            expect(ShownToasts("warning")).toEqual([]);
            expect(appStore.isExportingImage).toBe(false);
        });

        test("keeps the requested resolution when every visible raster is hidden", async () => {
            setRasterCanvasTooLarge(true);
            setVisibleImages([makeBlendedImage(false)]);
            let exportRatio = 0;
            rs.mocked(getImageViewCanvas).mockImplementation(() => {
                exportRatio = appStore.imageRatio;
                return MakeCanvas(1200, 800, "data:image/png;base64,AAAA", new Blob(["png"])) as any;
            });

            expect(await exportImageAndWait(2)).toBeUndefined();

            expect(exportRatio).toBe(2);
            expect(downloadBlob).toHaveBeenCalled();
            expect(AppToaster.show).not.toHaveBeenCalled();
        });

        test("exports when the redraw finds that the view fits again", async () => {
            // The view was too large, and the script made it smaller just before the export
            setRasterCanvasTooLarge(true);
            const canvas = MakeCanvas(600, 400, "data:image/png;base64,AAAA", new Blob(["png"]));
            rs.mocked(getImageViewCanvas).mockReturnValue(canvas as any);
            expect(await exportImageAndWait(2, () => appStore.updateRasterCanvasFit(false, false))).toBeUndefined();

            expect(downloadBlob).toHaveBeenCalled();
            expect(appStore.imageRatio).toBe(1);
            expect(ShownToasts("danger")).toEqual([]);
            expect(ShownToasts("warning")).toEqual(["Exceeded the maximum canvas size; exporting image with 100% resolution instead."]);
        });

        test("fails an SVG export of a view too large to draw before it builds the SVG", async () => {
            setRasterCanvasTooLarge(true);
            appStore.waitForImageData = rs.fn(() => Promise.resolve());

            await expect(appStore.exportSvgImage(1)).rejects.toThrow(RASTER_CANVAS_TOO_LARGE_MESSAGE);

            expect(ShownToasts("danger")).toEqual([`Failed to export the image as SVG: ${RASTER_CANVAS_TOO_LARGE_MESSAGE}`]);
            expect(appStore.isExportingImage).toBe(false);
        });

        test("shows an error for an empty image view", async () => {
            appStore.setImageViewDimensions(0, 400);

            await exportImageAndWait();

            expect(ShownToasts("danger")).toEqual(["Failed to export the image as PNG: The image view (0 × 400 pixels) is empty."]);
        });
    });
});
