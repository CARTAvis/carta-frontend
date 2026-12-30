// load the stores first: importing the widget store alone reaches ColormapComponent through a circular import before "utilities" is initialised
import "stores";

import {getHistogramConfigKey, HistogramWidgetStore} from "./HistogramWidgetStore";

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

describe("HistogramWidgetStore number of bins", () => {
    test("has a finite end of the slider before the first histogram arrives", () => {
        const store = new HistogramWidgetStore();
        expect(store.maxNumBins).toBeGreaterThan(HistogramWidgetStore.MIN_NUM_BINS);
        expect(Number.isFinite(store.maxNumBins)).toBe(true);
    });

    test("restores the saved number of bins with a slider that reaches it", () => {
        const store = new HistogramWidgetStore();
        store.applyWorkspaceLayoutConfig({autoBins: false, numBins: 15});
        expect(store.isCurrentAutoBins).toBe(false);
        expect(store.currentNumBins).toBe(15);
        expect(store.maxNumBins).toBe(30);
    });
});

describe("HistogramWidgetStore pixel bounds", () => {
    const frame = {frameInfo: {fileId: 0}, regionSet: {regions: []}};
    const widgetWith = (min: number, max: number) => {
        const store = new HistogramWidgetStore();
        store.setAutoBounds(false);
        store.setMinPix(min);
        store.setMaxPix(max);
        return store;
    };
    const requirementsOf = (...stores: HistogramWidgetStore[]) =>
        HistogramWidgetStore.calculateRequirementsMap(
            new Map(
                stores.map((store, index) => [
                    `histogram-${index}`,
                    {
                        effectiveFrame: frame,
                        effectiveRegionId: -1,
                        coordinate: "z",
                        isFixedNumBins: store.isFixedNumBins,
                        numBins: store.numBins,
                        isFixedBounds: store.isFixedBounds,
                        minPix: store.minPix,
                        maxPix: store.maxPix
                    } as unknown as HistogramWidgetStore
                ])
            )
        );

    // The pixel values of faint images are far below 1e-6
    test("asks for new bounds that differ by less than 1e-6", () => {
        const before = requirementsOf(widgetWith(-2.8e-7, 6.6e-7));
        const after = requirementsOf(widgetWith(0, 1e-7));
        const diff = HistogramWidgetStore.diffHistoRequirements(before, after);
        expect(diff).toHaveLength(1);
        expect(diff[0].histograms[0].bounds).toEqual({min: 0, max: 1e-7});
    });

    test("does not ask again for the same bounds", () => {
        expect(HistogramWidgetStore.diffHistoRequirements(requirementsOf(widgetWith(0, 1e-7)), requirementsOf(widgetWith(0, 1e-7)))).toEqual([]);
    });

    test("asks for one histogram for widgets with the same bounds, and for two with different ones", () => {
        expect(requirementsOf(widgetWith(0, 1e-7), widgetWith(0, 1e-7)).get(0)?.get(-1)?.histograms).toHaveLength(1);
        expect(requirementsOf(widgetWith(0, 1e-7), widgetWith(0, 2e-7)).get(0)?.get(-1)?.histograms).toHaveLength(2);
    });
});

describe("getHistogramConfigKey", () => {
    test("ignores the number of bins and the bounds that are automatic", () => {
        const auto = getHistogramConfigKey(null);
        expect(getHistogramConfigKey({fixedNumBins: false, numBins: -1, fixedBounds: false, bounds: {min: 0, max: 0}})).toBe(auto);
        expect(new HistogramWidgetStore().configKey).toBe(auto);
    });

    test("differs with each fixed setting", () => {
        const keys = [
            {},
            {fixedNumBins: true, numBins: 10},
            {fixedNumBins: true, numBins: 11},
            {fixedBounds: true, bounds: {min: 0, max: 1e-7}},
            {fixedBounds: true, bounds: {min: 0, max: 2e-7}},
            {fixedNumBins: true, numBins: 10, fixedBounds: true, bounds: {min: 0, max: 1e-7}}
        ].map(getHistogramConfigKey);
        expect(new Set(keys).size).toBe(keys.length);
    });
});
