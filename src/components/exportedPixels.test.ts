import {CARTA} from "carta-protobuf";

import {AppStore} from "stores";
import type {FrameStore} from "stores/Frame";
import {withPlanes} from "stores/Frame/ImagePixels/planes.fixture";

import {HistogramComponent} from "./Histogram/HistogramComponent";
import {SpatialProfilerComponent} from "./SpatialProfiler/SpatialProfilerComponent";
import {SpectralProfilerComponent} from "./SpectralProfiler/SpectralProfilerComponent";
import {StokesAnalysisComponent} from "./StokesAnalysis/StokesAnalysisComponent";

describe("the lines above exported values name the pixels that the values were made of", () => {
    /** The image has got another mask, and its new results have not come. */
    const makeFrame = () => {
        const frame = withPlanes({stokesNumbers: [0], unitOf: () => "Jy", placeAxes: [], getRegionProperties: () => ["circle"], getRegion: () => ({isClosedRegion: true})}) as unknown as FrameStore;
        const pixelsWith = (min: number) => frame.pixelChanges.of({masks: [{stokes: 0, min, isInsideHidden: false}], axisPositions: new Map()});
        const [first, second] = [pixelsWith(1), pixelsWith(2)];
        frame.pixelChanges.choose(second);
        frame.pixelChanges.confirm(frame.chosen.pixels);
        return {frame, first, second};
    };
    const line = (min: number) => `masked pixels: below ${min} Jy`;
    /** Reads a member of a component that is not shown. */
    const read = (component: {prototype: object}, name: string, values: object) => {
        const instance = Object.create(component.prototype);
        Object.entries(values).forEach(([key, value]) => Object.defineProperty(instance, key, {value}));
        return instance[name];
    };

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("for a histogram and a spatial profile", () => {
        const {frame, first} = makeFrame();
        const widgetStore = {effectiveFrame: frame, effectiveRegionId: 1, effectiveRegion: {}};
        expect(read(HistogramComponent, "exportHeaders", {widgetStore, shownHistogram: {pixels: first}})).toEqual(["circle", line(1)]);
        expect(read(SpatialProfilerComponent, "exportHeader", {widgetStore, profilePoint: {pixels: first}})).toEqual(["circle", line(1)]);
    });

    test("for each line of a spectral profiler", () => {
        const {frame, first, second} = makeFrame();
        const profiles = [first, second].map(pixels => ({fileId: 0, regionId: 1, data: {pixels}}));
        const widgetStore = {profileSelectionStore: {profiles}, restFrameCorrectionExportComments: []};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({getFrame: () => frame, widgetsStore: {spectralProfileWidgets: new Map([["a", widgetStore]]), setWidgetTitle: () => {}}} as unknown as AppStore);
        const component = new SpectralProfilerComponent({id: "a", docked: true}) as unknown as {getExportComments: (key: string) => string[]};
        const comments = ["profile0", "profile1"].map(key => component.getExportComments(key));
        expect(comments).toEqual([
            ["circle", line(1)],
            ["circle", line(2)]
        ]);
    });

    test("for the polarizations of a Stokes analysis, which can be of different pixels", () => {
        const {frame, first, second} = makeFrame();
        const headers = (pixels: Record<string, unknown>, isFractionalPolVisible = false) => {
            const profileStore = {getProfile: (coordinate: string, type: CARTA.StatsType) => (type === CARTA.StatsType.Mean ? {pixels: pixels[coordinate]} : undefined)};
            return read(StokesAnalysisComponent, "exportHeaders", {widgetStore: {effectiveFrame: frame, effectiveRegionId: 1, statsType: CARTA.StatsType.Mean, isFractionalPolVisible}, profileStore});
        };
        expect(headers({Qz: first, Uz: first, Iz: second})).toEqual(["circle", line(1)]);
        expect(headers({Qz: first, Uz: second})).toEqual(["circle", `Stokes Q: ${line(1)}`, `Stokes U: ${line(2)}`]);
        expect(headers({Qz: first, Uz: first, Iz: second}, true)).toEqual(["circle", `Stokes Q: ${line(1)}`, `Stokes U: ${line(1)}`, `Stokes I: ${line(2)}`]);
    });
});
