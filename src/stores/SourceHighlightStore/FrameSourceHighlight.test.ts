import {observable, runInAction} from "mobx";

import {FrameScaling} from "enums";
import {AppStore, type FrameStore, type SourceHighlightStore} from "stores";
import type {DetectedSource} from "utilities/source_detection/source_detection";

import {FrameSourceHighlight} from "./FrameSourceHighlight";

function createSource(x: number, y: number, peak: number, snr: number = 10): DetectedSource {
    return {x, y, size: 2, snr, peak, background: 0};
}

function createHighlight(sources: DetectedSource[]) {
    const frame = observable({
        channel: 0,
        stokes: 0,
        zoomLevel: 1,
        spatialReference: null as unknown,
        spatialTransform: null as unknown,
        requiredFrameView: {xMin: 0, xMax: 1000, yMin: 0, yMax: 1000, mip: 1},
        renderConfig: {isVisible: true, scaleMinVal: 0, scaleMaxVal: 100, scaling: FrameScaling.LINEAR, alpha: 1000, gamma: 1, bias: 0, contrast: 1}
    });
    const settings = observable({minZoom: 0.25, maxContrast: 0.05, isShowingAllSources: false, isBoxLimitEnabled: true, maxBoxesPerArea: 3});
    const highlight = new FrameSourceHighlight(frame as unknown as FrameStore, settings as unknown as SourceHighlightStore);
    runInAction(() => (highlight.result = {channel: 0, stokes: 0, key: "", sources}));
    return {frame, settings, highlight};
}

describe("FrameSourceHighlight", () => {
    beforeEach(() => {
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({imageRatio: 1, devicePixelRatio: 1, imageViewConfigStore: {shouldUseSmoothedBiasContrast: true}} as unknown as AppStore);
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("highlights only the sources with a low contrast, and follows the render settings", () => {
        const faint = createSource(100, 100, 3);
        const bright = createSource(500, 500, 50);
        const {frame, settings, highlight} = createHighlight([bright, faint]);
        expect(highlight.visibleHighlights).toEqual([faint]);

        runInAction(() => (frame.renderConfig.scaleMaxVal = 10));
        expect(highlight.visibleHighlights).toEqual([]);

        // A log scaling makes the faint source visible with the original range
        runInAction(() => {
            frame.renderConfig.scaleMaxVal = 100;
            frame.renderConfig.scaling = FrameScaling.LOG;
        });
        expect(highlight.visibleHighlights).toEqual([]);

        runInAction(() => (settings.isShowingAllSources = true));
        expect(highlight.visibleHighlights).toEqual([bright, faint]);
    });

    test("highlights a source that is clipped together with its background", () => {
        const source = {...createSource(100, 100, 80), background: 60};
        const {frame, highlight} = createHighlight([source]);
        expect(highlight.visibleHighlights).toEqual([]);
        runInAction(() => (frame.renderConfig.scaleMaxVal = 50));
        expect(highlight.visibleHighlights).toEqual([source]);
    });

    test("limits the boxes in a crowded area to the strongest sources, and counts all of them", () => {
        const crowd = Array.from({length: 10}, (_, i) => createSource(10 + i, 10, 1, 20 - i));
        const single = createSource(900, 900, 1, 6);
        const {frame, highlight} = createHighlight([...crowd, single]);
        expect(highlight.visibleHighlights).toEqual([...crowd.slice(0, 3), single]);
        expect(highlight.selectedCount).toBe(11);

        // Panning keeps the same boxes
        runInAction(() => (frame.requiredFrameView = {xMin: 5, xMax: 505, yMin: 5, yMax: 505, mip: 1}));
        expect(highlight.visibleHighlights).toEqual(crowd.slice(0, 3));
        expect(highlight.selectedCount).toBe(10);
    });

    test("changes the number of boxes in a crowded area, and shows all of them without the limit", () => {
        const crowd = Array.from({length: 10}, (_, i) => createSource(10 + i, 10, 1, 20 - i));
        const {settings, highlight} = createHighlight(crowd);
        runInAction(() => (settings.maxBoxesPerArea = 5));
        expect(highlight.visibleHighlights).toEqual(crowd.slice(0, 5));
        runInAction(() => (settings.isBoxLimitEnabled = false));
        expect(highlight.visibleHighlights).toEqual(crowd);
    });

    test("includes a source that spans the whole colormap when all sources are shown", () => {
        const source = createSource(100, 100, 500);
        const {settings, highlight} = createHighlight([source]);
        runInAction(() => (settings.isShowingAllSources = true));
        expect(highlight.visibleHighlights).toEqual([source]);
    });

    test("shows no boxes below the minimum zoom", () => {
        const {frame, highlight} = createHighlight([createSource(100, 100, 1)]);
        runInAction(() => (frame.zoomLevel = 0.25));
        expect(highlight.visibleHighlights).toHaveLength(1);
        runInAction(() => (frame.zoomLevel = 0.2));
        expect(highlight.visibleHighlights).toHaveLength(0);
        // The zoom of a matched image is that of its reference image
        runInAction(() => {
            frame.spatialReference = {zoomLevel: 0.1};
            frame.spatialTransform = {scale: 4};
        });
        expect(highlight.zoom).toBeCloseTo(0.4);
        expect(highlight.visibleHighlights).toHaveLength(1);
    });

    test("drops the sources of another channel, and shows none for a hidden or unscaled raster image", () => {
        const {frame, highlight} = createHighlight([createSource(100, 100, 1)]);
        runInAction(() => (frame.channel = 1));
        expect(highlight.isDetected).toBe(false);
        expect(highlight.visibleHighlights).toEqual([]);

        runInAction(() => {
            frame.channel = 0;
            frame.renderConfig.isVisible = false;
        });
        expect(highlight.visibleHighlights).toEqual([]);

        runInAction(() => {
            frame.renderConfig.isVisible = true;
            frame.renderConfig.scaleMaxVal = NaN;
        });
        expect(highlight.visibleHighlights).toEqual([]);
    });
});
