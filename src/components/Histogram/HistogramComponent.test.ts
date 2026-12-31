import {rs} from "@rstest/core";
import {type CARTA} from "carta-protobuf";
import {runInAction} from "mobx";

import {RegionId} from "enums";
import {AppStore} from "stores";
import {HistogramWidgetStore} from "stores/Widgets";

import {HistogramComponent} from "./HistogramComponent";

describe("HistogramComponent export headers", () => {
    const exportHeadersGetter = Object.getOwnPropertyDescriptor(HistogramComponent.prototype, "exportHeaders")!.get!;
    const getExportHeaders = (widgetStore: unknown): string[] => exportHeadersGetter.call({widgetStore});

    test("includes both the image and the world definition of the region", () => {
        const pixel = "ellipse[[320.000000pix, 400.000000pix], [100.000000pix, 50.000000pix], 30.000000deg]";
        const world = 'ellipse(wcs:ICRS)[[18:20:21.0000000240, -16:12:10.0000000440], [40.0000000000", 20.0000000000"], 30.000000deg]';
        const getRegionProperties = rs.fn().mockReturnValue([pixel, world]);

        expect(getExportHeaders({effectiveFrame: {getRegionProperties}, effectiveRegionId: 1})).toEqual([pixel, world]);
        expect(getRegionProperties).toHaveBeenCalledWith(1);
    });

    test("has no region lines without a frame or a region", () => {
        const getRegionProperties = rs.fn().mockReturnValue([]);
        expect(getExportHeaders({effectiveFrame: null, effectiveRegionId: 1})).toEqual([]);
        expect(getExportHeaders({effectiveFrame: {getRegionProperties}, effectiveRegionId: null})).toEqual([]);
        expect(getExportHeaders({effectiveFrame: {getRegionProperties}, effectiveRegionId: RegionId.IMAGE})).toEqual([]);
    });
});

describe("HistogramComponent automatic pixel bounds", () => {
    test("keeps the range of the whole histogram while the widget is zoomed", () => {
        const plotDataGetter = Object.getOwnPropertyDescriptor(HistogramComponent.prototype, "plotData")!.get!;
        const histogramData = {numBins: 5, bins: [1, 2, 3, 2, 1], firstBinCenter: -2, binWidth: 1};
        const widgetStore = new HistogramWidgetStore();
        widgetStore.setXBounds(0, 1);

        expect(plotDataGetter.call({widgetStore, histogramData})).toMatchObject({xMin: 0, xMax: 1});

        widgetStore.setAutoBounds(false);
        expect([widgetStore.currentMinPix, widgetStore.currentMaxPix]).toEqual([-2, 2]);
    });
});

describe("HistogramComponent with two configurations of one region", () => {
    const appStore = AppStore.Instance;
    const fileId = 7;
    const frame = {frameInfo: {fileId, fileInfoExtended: {stokes: 1}}, polarizationInfo: [], polarizations: [], requiredStokes: 0};
    const autoConfig = {fixedNumBins: false, numBins: -1, fixedBounds: false, bounds: {min: 0, max: 0}};
    const manualConfig = {...autoConfig, fixedNumBins: true, numBins: 3};
    const receive = (config: CARTA.HistogramConfig.$Properties, channel: number) =>
        appStore.handleRegionHistogramStream({fileId, regionId: 1, stokes: 0, channel, config, histograms: {numBins: 1, bins: [channel], firstBinCenter: 0, binWidth: 1}} as unknown as CARTA.RegionHistogramData);
    const makeComponent = (widgetId: string) => {
        const component = new HistogramComponent({id: widgetId, docked: true} as any);
        // Stop the reactions, which keep values of the widget before the next lines
        component.componentWillUnmount();
        // The widget shows region 1 of the image, which is not open in this test
        const shown = {effectiveFrame: frame, effectiveRegionId: 1};
        (component as any).cachedWidgetStore = new Proxy(component.widgetStore, {get: (store, key) => (key in shown ? shown[key as keyof typeof shown] : Reflect.get(store, key))});
        return component;
    };

    afterEach(() => {
        runInAction(() => {
            appStore.regionHistograms.delete(fileId);
            appStore.widgetsStore.histogramWidgets.forEach(store => store.dispose());
            appStore.widgetsStore.histogramWidgets.clear();
        });
        rs.restoreAllMocks();
    });

    test("shows the new channel in both widgets, whichever histogram arrives last", () => {
        const autoComponent = makeComponent("histogram-0");
        const manualComponent = makeComponent("histogram-1");
        manualComponent.widgetStore.setAutoBins(false);
        manualComponent.widgetStore.setNumBins(3);

        for (const [channel, configs] of [
            [1, [autoConfig, manualConfig]],
            [2, [manualConfig, autoConfig]]
        ] as const) {
            configs.forEach(config => receive(config, channel));
            for (const component of [autoComponent, manualComponent]) {
                expect(component.isTargetData).toBe(true);
                expect(component.histogramData?.bins).toEqual([channel]);
            }
        }
    });

    test("does not show a histogram that is not updated any more", () => {
        const component = makeComponent("histogram-0");
        receive(manualConfig, 1);
        (appStore as any).removeUnrequiredHistograms({fileId, regionId: 1, histograms: [autoConfig]});
        receive(autoConfig, 2);
        component.widgetStore.setAutoBins(false);
        component.widgetStore.setNumBins(3);
        expect(component.isTargetData).toBe(false);
    });

    test("prunes unrequired histograms per polarization", () => {
        const stokesFrame = {frameInfo: {fileId, fileInfoExtended: {stokes: 2}}, polarizationInfo: ["Stokes I", "Stokes Q"], polarizations: [0, 1], requiredStokes: 0};
        rs.spyOn(appStore, "getFrame").mockReturnValue(stokesFrame as any);
        const receiveStokes = (stokes: number, config: CARTA.HistogramConfig.$Properties, channel: number) =>
            appStore.handleRegionHistogramStream({fileId, regionId: 1, stokes, channel, config, histograms: {numBins: 1, bins: [channel], firstBinCenter: 0, binWidth: 1}} as unknown as CARTA.RegionHistogramData);

        receiveStokes(0, manualConfig, 1);
        receiveStokes(1, manualConfig, 1);

        // Keep manualConfig only on Stokes Q ("Qz")
        (appStore as any).removeUnrequiredHistograms({fileId, regionId: 1, histograms: [{...manualConfig, coordinate: "Qz"}]});

        expect(appStore.regionHistograms.get(fileId)?.get(1)?.get(0)?.size).toBe(0);
        expect(appStore.regionHistograms.get(fileId)?.get(1)?.get(1)?.size).toBe(1);
    });

    test("keeps the automatic image histogram only for the required polarization", () => {
        const stokesFrame = {frameInfo: {fileId, fileInfoExtended: {stokes: 2}}, polarizationInfo: ["Stokes I", "Stokes Q"], polarizations: [0, 1], requiredStokes: 0};
        rs.spyOn(appStore, "getFrame").mockReturnValue(stokesFrame as any);
        const receiveImage = (stokes: number, config: CARTA.HistogramConfig.$Properties, channel: number) =>
            appStore.handleRegionHistogramStream({fileId, regionId: RegionId.IMAGE, stokes, channel, config, histograms: {numBins: 1, bins: [channel], firstBinCenter: 0, binWidth: 1}} as unknown as CARTA.RegionHistogramData);

        receiveImage(0, autoConfig, 1);
        receiveImage(0, manualConfig, 1);
        receiveImage(1, autoConfig, 1);

        (appStore as any).removeUnrequiredHistograms({fileId, regionId: RegionId.IMAGE, histograms: []});

        expect([...(appStore.regionHistograms.get(fileId)?.get(RegionId.IMAGE)?.get(0)?.keys() ?? [])]).toEqual(["bins:auto;bounds:auto"]);
        expect(appStore.regionHistograms.get(fileId)?.get(RegionId.IMAGE)?.get(1)?.size).toBe(0);
    });
});
