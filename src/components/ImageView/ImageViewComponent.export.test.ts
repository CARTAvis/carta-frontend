import {rs} from "@rstest/core";

import {AppStore} from "stores";

import {getImageViewCanvas, getPanelCanvas} from "./ImageViewComponent";

describe("PNG panel export", () => {
    const padding = {left: 5, right: 0, top: 7, bottom: 0};
    const frame = {overlayStore: {padding}};
    let raster: HTMLCanvasElement;
    let contour: HTMLCanvasElement;
    let vector: HTMLCanvasElement;
    let overlay: HTMLCanvasElement;

    beforeEach(() => {
        document.body.innerHTML = "";
        const panel = document.createElement("div");
        panel.id = "image-panel-0-0";
        document.body.appendChild(panel);
        const addCanvas = (className: string) => {
            const canvas = document.createElement("canvas");
            canvas.className = className;
            canvas.width = 200;
            canvas.height = 160;
            panel.appendChild(canvas);
            return canvas;
        };
        raster = addCanvas("raster-canvas");
        contour = addCanvas("contour-canvas");
        vector = addCanvas("vector-overlay-canvas");
        overlay = addCanvas("overlay-canvas");
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({pixelRatio: 2, channelMapStore: {isChannelMapEnabled: false}} as any);
    });

    afterEach(() => rs.restoreAllMocks());

    test.each([true, false])("composites color-blending layers with raster visibility %s", isRasterVisible => {
        if (!isRasterVisible) raster.remove();

        const canvas = getPanelCanvas(0, 0, 240, 200, frame as any, "white", true);
        expect(canvas?.width).toBe(240);
        expect(canvas?.height).toBe(200);
        const ctx = canvas?.getContext("2d");
        expect(ctx?.drawImage).toHaveBeenCalledWith(contour, 10, 14);
        expect(ctx?.drawImage).toHaveBeenCalledWith(vector, 10, 14);
        expect(ctx?.drawImage).toHaveBeenCalledWith(overlay, 0, 0);
        expect(ctx?.drawImage).toHaveBeenCalledTimes(isRasterVisible ? 4 : 3);
        if (isRasterVisible) expect(ctx?.drawImage).toHaveBeenCalledWith(raster, 10, 14);
    });

    test("stacks the layers in the screen's order", () => {
        const panel = document.getElementById("image-panel-0-0")!;
        const addStage = (className: string) => {
            const stage = document.createElement("div");
            stage.className = className;
            const canvas = document.createElement("canvas");
            stage.appendChild(canvas);
            panel.appendChild(stage);
            return canvas;
        };
        const catalog = document.createElement("canvas");
        catalog.className = "catalog-canvas";
        panel.appendChild(catalog);
        const beam = addStage("beam-profile-stage");
        const colorbar = addStage("colorbar-stage");
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            pixelRatio: 2,
            channelMapStore: {isChannelMapEnabled: false},
            overlaySettings: {colorbar: {position: "right", stageWidth: 60}, colorbarHoverInfoHeight: 0, title: {isShown: false}}
        } as any);

        const canvas = getPanelCanvas(0, 0, 240, 200, {overlayStore: {padding, renderWidth: 100}} as any, "white");
        const drawn = rs.mocked(canvas!.getContext("2d")!.drawImage).mock.calls.map(([source]) => source);

        // Bottom to top, as on the screen and in the SVG and PDF exports.
        expect(drawn).toEqual([raster, overlay, beam, contour, vector, catalog, colorbar]);
    });

    test("exports the other layers of a panel whose coordinate overlay is hidden", () => {
        // A script can hide the whole overlay with overlaySettings.setVisible(false)
        overlay.remove();

        const canvas = getPanelCanvas(0, 0, 240, 200, frame as any, "white");
        const drawn = rs.mocked(canvas.getContext("2d")!.drawImage).mock.calls.map(([source]) => source);
        expect(drawn).toEqual([raster, contour, vector]);
    });

    test("rejects an ordinary image panel that has no raster canvas yet", () => {
        raster.remove();
        expect(() => getPanelCanvas(0, 0, 240, 200, frame as any)).toThrow("The image panel is not ready to export.");
    });

    test("rejects a missing panel instead of leaving a blank area", () => {
        document.body.innerHTML = "";
        expect(() => getPanelCanvas(0, 0, 240, 200, frame as any)).toThrow("The image panel is not ready to export.");
    });

    test("rejects a panel canvas without a drawing context", () => {
        rs.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
        expect(() => getPanelCanvas(0, 0, 240, 200, frame as any)).toThrow("The browser could not create the image panel canvas.");
    });
});

describe("PNG image view export", () => {
    afterEach(() => rs.restoreAllMocks());

    test("rejects an image canvas without a drawing context", () => {
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({fullViewWidth: 600, fullViewHeight: 400, pixelRatio: 1, imageViewConfigStore: {visibleImages: []}} as any);
        rs.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
        expect(() => getImageViewCanvas()).toThrow("The browser could not create the image canvas.");
    });
});
