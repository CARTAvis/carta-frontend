import {CARTA} from "carta-protobuf";

// load the stores first: importing the widget store alone reaches ColormapComponent through a circular import before "utilities" is initialised
import "stores";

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

describe("HistogramWidgetStore requirements for auto scaling", () => {
    const request = {channel: 3, numBins: 100, min: -1e-7, max: 1e-7};

    function requirementsWith(noiseRequest: typeof request | null) {
        const requirements = HistogramWidgetStore.calculateRequirementsMap(new Map());
        HistogramWidgetStore.addNoiseHistogramRequest(requirements, 1, noiseRequest);
        return requirements;
    }

    test("keeps the requirements of the widgets", () => {
        const widgetConfig = {coordinate: "z", channel: -1, fixedNumBins: false, numBins: -1, fixedBounds: false, bounds: {min: 0, max: 0}};
        const requirements = new Map([[1, new Map([[-1, new CARTA.SetHistogramRequirements({fileId: 1, regionId: -1, histograms: [widgetConfig]})]])]]);
        HistogramWidgetStore.addNoiseHistogramRequest(requirements, 1, request);
        expect(requirements.get(1)!.get(-1)!.histograms).toEqual([widgetConfig, {coordinate: "z", channel: 3, fixedNumBins: true, numBins: 100, fixedBounds: true, bounds: {min: -1e-7, max: 1e-7}}]);
    });

    test("sends a request whose range differs by less than 1e-6, and clears it when it is done", () => {
        const first = requirementsWith(request);
        expect(HistogramWidgetStore.diffHistoRequirements(new Map(), first)).toHaveLength(1);
        expect(HistogramWidgetStore.diffHistoRequirements(first, requirementsWith(request))).toHaveLength(0);
        expect(HistogramWidgetStore.diffHistoRequirements(first, requirementsWith({...request, min: -1e-8}))).toHaveLength(1);

        const cleared = HistogramWidgetStore.diffHistoRequirements(first, requirementsWith(null));
        expect(cleared).toHaveLength(1);
        expect(cleared[0].histograms).toHaveLength(0);
    });
});
