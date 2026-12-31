import {rs} from "@rstest/core";
import {observable, runInAction} from "mobx";

// load the stores first: importing the widget store alone reaches ColormapComponent through a circular import before "utilities" is initialised
import {AppStore} from "stores";

import {HistogramWidgetStore} from "./HistogramWidgetStore";

describe("HistogramWidgetStore mean/RMS setting", () => {
    test("is off by default and persists in the widget config", () => {
        const store = new HistogramWidgetStore();
        expect(store.isMeanRmsVisible).toBe(false);
        expect(store.toConfig().meanRmsVisible).toBe(false);

        store.setMeanRmsVisible(true);
        expect(store.toConfig().meanRmsVisible).toBe(true);
    });

    test("is restored from the widget config", () => {
        const store = new HistogramWidgetStore();
        store.applyConfig({meanRmsVisible: true});
        expect(store.isMeanRmsVisible).toBe(true);

        store.applyConfig({meanRmsVisible: "yes"});
        expect(store.isMeanRmsVisible).toBe(true);
    });
});

test("HistogramWidgetStore clears the range of one axis, and not that of the other one", () => {
    const store = new HistogramWidgetStore();
    store.setXYBounds(1, 2, 3, 4);
    store.clearYBounds();
    expect([store.minX, store.maxX, store.minY, store.maxY]).toEqual([1, 2, undefined, undefined]);
});

describe("HistogramWidgetStore maximum number of bins", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("follows a histogram that comes after the widget, until the settings choose one", () => {
        const renderConfig = observable({histogram: undefined as {numBins: number} | undefined});
        const frame = {frameInfo: {fileId: 0}, renderConfig, regionSet: {regions: []}};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({activeFrame: frame, frames: [frame], getFrame: () => frame} as unknown as AppStore);
        const store = new HistogramWidgetStore();
        expect(store.maxNumBins).toBeNaN();

        runInAction(() => (renderConfig.histogram = {numBins: 16}));
        expect(store.maxNumBins).toBe(32);

        store.setMaxNumBins(100);
        expect(store.maxNumBins).toBe(100);
    });
});
