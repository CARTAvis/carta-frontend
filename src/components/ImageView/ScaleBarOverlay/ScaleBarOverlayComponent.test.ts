import {OverlayCorner, ScaleBarLengthMode, ScaleBarUnit} from "enums";
import {AppStore} from "stores";
import {type FrameStore, getScaleBarGeometry, OverlayScaleBarStore} from "stores/Frame";

import {getScaleBarLayout} from "./ScaleBarOverlayComponent";

function mockFrame(options: {pixelArcsec?: number; zoom: number; renderWidth: number; reference?: {zoom: number}; transformScale?: number}): FrameStore {
    const settings = new OverlayScaleBarStore();
    return {
        hasScaleBarSupport: options.pixelArcsec !== undefined,
        pixelUnitSizeArcsec: options.pixelArcsec !== undefined ? {x: options.pixelArcsec, y: options.pixelArcsec} : null,
        effectiveZoomLevel: {x: options.zoom, y: options.zoom},
        spatialReference: options.reference ? {effectiveZoomLevel: {x: options.reference.zoom, y: options.reference.zoom}} : null,
        spatialTransform: options.transformScale !== undefined ? {scale: options.transformScale} : undefined,
        renderWidth: options.renderWidth,
        renderHeight: 300,
        overlayScaleBarSettings: settings
    } as unknown as FrameStore;
}

describe("getScaleBarGeometry", () => {
    test("picks an automatic length of at most 20% of the panel width", () => {
        // 4.4 screen pixels per image pixel and 0.05 arcsec per image pixel give 88 pixels per arcsec.
        // 20% of the 500 pixels inside the padding is 100 pixels, or 1.14 arcsec, so the bar is 1 arcsec.
        const geometry = getScaleBarGeometry(mockFrame({pixelArcsec: 0.05, zoom: 4.4, renderWidth: 520}), 10);
        expect(geometry?.length).toEqual({length: 1, unit: ScaleBarUnit.Arcsec, arcsec: 1});
        expect(geometry?.barWidth).toBeCloseTo(88);
        expect(geometry?.isFitting).toBe(true);
    });

    test("does not fit a fixed length that is longer than the panel", () => {
        const frame = mockFrame({pixelArcsec: 0.05, zoom: 4.4, renderWidth: 520});
        frame.overlayScaleBarSettings.setLengthMode(ScaleBarLengthMode.Fixed);
        frame.overlayScaleBarSettings.setLength(10);
        const geometry = getScaleBarGeometry(frame, 10);
        expect(geometry?.barWidth).toBeCloseTo(880);
        expect(geometry?.isFitting).toBe(false);
    });

    test("uses the zoom of the spatial reference and the scale of the spatial transform", () => {
        // The reference shows 10 screen pixels per own pixel. A matched image with half the pixel size has a transform scale of 0.5.
        const frame = mockFrame({pixelArcsec: 1, zoom: 1, renderWidth: 1000, reference: {zoom: 10}, transformScale: 0.5});
        frame.overlayScaleBarSettings.setLengthMode(ScaleBarLengthMode.Fixed);
        frame.overlayScaleBarSettings.setLength(20);
        expect(getScaleBarGeometry(frame)?.barWidth).toBeCloseTo(100);
    });

    test("keeps the screen length during an export at a higher image ratio", () => {
        // During an export at 200%, the zoom is doubled and the layer is drawn at twice the pixel ratio
        AppStore.Instance.setImageRatio(2);
        try {
            const geometry = getScaleBarGeometry(mockFrame({pixelArcsec: 0.05, zoom: 8.8, renderWidth: 520}), 10);
            expect(geometry?.barWidth).toBeCloseTo(88);
        } finally {
            AppStore.Instance.setImageRatio(1);
        }
    });

    test("returns undefined for an image without a celestial pixel scale", () => {
        expect(getScaleBarGeometry(mockFrame({zoom: 1, renderWidth: 520}))).toBeUndefined();
    });
});

describe("getScaleBarLayout", () => {
    test("places the label and the bar at the corner", () => {
        const frame = mockFrame({pixelArcsec: 0.05, zoom: 4.4, renderWidth: 520});
        const settings = frame.overlayScaleBarSettings;
        settings.setVisible(true);
        settings.setCorner(OverlayCorner.TopLeft);
        settings.setShiftX(20);
        const layout = getScaleBarLayout(frame, 10);
        // The label is 12 pixels high with a gap of 2, and the end caps are 6 pixels high
        expect(layout?.label).toBe('1"');
        expect(layout?.box.left).toBeCloseTo(30);
        expect(layout?.box.top).toBeCloseTo(10);
        expect(layout?.box.width).toBeCloseTo(88);
        expect(layout?.box.height).toBeCloseTo(20);
    });

    test("returns undefined for a hidden scale bar", () => {
        expect(getScaleBarLayout(mockFrame({pixelArcsec: 0.05, zoom: 4.4, renderWidth: 520}), 10)).toBeUndefined();
    });

    test("makes room for each line of a label", () => {
        const frame = mockFrame({pixelArcsec: 0.05, zoom: 4.4, renderWidth: 520});
        const settings = frame.overlayScaleBarSettings;
        settings.setVisible(true);
        settings.setFontSize(12);
        settings.setCustomLabel("a");
        const oneLine = getScaleBarLayout(frame, 10)!;
        settings.setCustomLabel("a\nb");
        const twoLines = getScaleBarLayout(frame, 10)!;

        expect(twoLines.labelHeight - oneLine.labelHeight).toBe(12);
        // The bar stays at its place, and the label grows away from the edge of the panel.
        expect(twoLines.box.top + twoLines.box.height).toBeCloseTo(oneLine.box.top + oneLine.box.height);
    });
});
