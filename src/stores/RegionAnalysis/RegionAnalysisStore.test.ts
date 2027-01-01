import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {observable, type ObservableMap, runInAction} from "mobx";

import {AnimationMode, ConnectionStatus, Polarizations, RegionId} from "enums";
import {TelemetryService} from "services";
import {type AppStore, type SpatialProfileStore, type SpectralProfileStore} from "stores";
import {withPlanes} from "stores/Frame/ImagePixels/planes.fixture";
import {planeToSend} from "stores/ImageGeneration/CalculationInput";
import {HistogramWidgetStore, SpatialProfileWidgetStore, SpectralProfileWidgetStore, StatsWidgetStore, StokesAnalysisWidgetStore} from "stores/Widgets";

import {histogramKey, RegionAnalysisStore} from "./RegionAnalysisStore";
import {type HistogramConfig, type RequirementsMap, type SpatialConfig, type StatsConfig} from "./RegionRequirements";

import StatsType = CARTA.StatsType;

const CANCELLED = {outcome: {code: CARTA.ErrorCode.ERROR_CANCELLED}, progress: 1};

function makeRegion(regionId: number, x: number, settings: object = {}) {
    return {
        regionId,
        regionType: CARTA.RegionType.RECTANGLE,
        controlPoints: [
            {x, y: 5},
            {x: 4, y: 4}
        ],
        rotation: 30,
        size: {x: 4, y: 4},
        modifiedTimestamp: x,
        isValid: true,
        isEditing: false,
        isCreating: false,
        ...settings
    };
}

function makeFrame(fileId: number, regions: ReturnType<typeof makeRegion>[], settings: object = {}) {
    const cursorRegion = makeRegion(RegionId.CURSOR, 1, {regionType: CARTA.RegionType.POINT, controlPoints: [{x: 1, y: 2}], rotation: 0});
    const frame = {
        id: fileId,
        frameInfo: {fileId, fileInfoExtended: {stokes: 4, depth: 3}},
        filename: `image${fileId}.fits`,
        polarizations: [Polarizations.I, Polarizations.Q, Polarizations.U, Polarizations.V, Polarizations.Pangle],
        polarizationInfo: ["Stokes I", "Stokes Q", "Stokes U", "Stokes V", "Pangle"],
        hasStokes: true,
        spatialReference: null as unknown,
        cursorRegion,
        getRegion: (regionId: number) => regions.find(region => region.regionId === regionId),
        setCursorValue: rs.fn(),
        renderConfig: {isUsingCubeHistogram: true, isUsingCubeHistogramContours: false, updateCubeHistogram: rs.fn(), setCubeHistogramProgress: rs.fn(), failCubeHistogram: rs.fn()},
        ...settings
    };
    return withPlanes(frame);
}

/** The numbers of a float64 or float32 list as a message has them */
function doubles(...values: number[]) {
    return new Uint8Array(new Float64Array(values).buffer);
}
function floats(...values: number[]) {
    return new Uint8Array(new Float32Array(values).buffer);
}

/** The message as the browser reads it. Without the copy, the numbers would be views of a shared buffer of Node. */
function decoded(message: CARTA.RegionAnalysisData.$Properties) {
    return CARTA.RegionAnalysisData.decode(new Uint8Array(CARTA.RegionAnalysisData.encode(message).finish()));
}

const STATISTICS = {validPixelCount: 2, regionPixelCount: 3, sum: 8, squares: 2, min: 3, max: 5, fluxFactor: 0.5};
/** Channel 1 has the same statistics. */
const SPECTRUM = {
    regionPixelCount: 3,
    validPixelCountsFp64: doubles(1, 2, 0),
    sumsFp64: doubles(1, 8, 0),
    squaresFp64: doubles(0, 2, 0),
    minsFp32: floats(1, 3, 0),
    maxsFp32: floats(1, 5, 0)
};

describe("RegionAnalysisStore", () => {
    let store: RegionAnalysisStore;
    /** The images that the backend does not have. */
    let missing: Set<unknown>;
    let region: ReturnType<typeof makeRegion>;
    let frame: ReturnType<typeof makeFrame>;
    let appStore: ReturnType<typeof makeAppStore>;
    let stats: RequirementsMap<StatsConfig[]>;
    let spectra: RequirementsMap<StatsConfig[]>;
    let histograms: RequirementsMap<HistogramConfig[]>;
    let profiles: RequirementsMap<SpatialConfig[]>;

    function makeAppStore() {
        let requestCount = 0;
        const frames = [frame];
        missing = new Set();
        return {
            activeFrame: frame,
            frames,
            getFrame: (fileId: number) => frames.find(({frameInfo}) => frameInfo.fileId === fileId),
            isImageAvailable: (image: unknown) => !missing.has(image),
            backendService: {
                connectionStatus: ConnectionStatus.ACTIVE,
                connectionNumber: 1,
                sendRegionAnalysis: rs.fn((message: CARTA.RegionAnalysis.$Properties) => {
                    // The message must fit the protocol.
                    CARTA.RegionAnalysis.encode(message).finish();
                    return ++requestCount;
                }),
                cancelRequest: rs.fn()
            },
            widgetsStore: {renderConfigWidgets: new Map<string, {isLogScaleX: boolean}>(), histogramWidgets: new Map<string, unknown>()},
            preferenceStore: {isLowBandwidthMode: false},
            animatorStore: {isServerAnimationActive: false, isAnimationActive: false, animationMode: AnimationMode.CHANNEL},
            logStore: {addError: rs.fn()},
            regionStats: new Map(),
            regionHistograms: new Map(),
            spectralProfiles: new Map<number, ObservableMap<number, SpectralProfileStore>>(),
            spatialProfiles: new Map<string, SpatialProfileStore>(),
            updateTaskProgress: rs.fn()
        };
    }

    const want = <T>(regionId: number, ...configs: T[]): RequirementsMap<T[]> => new Map([[1, new Map([[regionId, configs]])]]);
    const sent = () => appStore.backendService.sendRegionAnalysis.mock.calls.map(([message]) => message);
    const cancelled = () => appStore.backendService.cancelRequest.mock.calls.map(([requestId]) => requestId);
    /** Gives the store an answer as it comes from the backend. */
    const answer = (requestId: number, message: CARTA.RegionAnalysisData.$Properties, channel: number = 0, stokes: CARTA.StokesSelection.$Properties = {index: 0}) =>
        store.handleResult({requestId, message: decoded({outcome: {}, progress: 1, plane: {fileId: 1, channel, stokes}, ...message})});
    const shown = (type: CARTA.StatsType, regionId = 5, stokes = 0) =>
        appStore.regionStats
            .get(1)
            ?.get(regionId)
            ?.get(stokes)
            ?.statistics.find(({statsType}) => statsType === type)?.value;
    /** The backend has another mask of the image now. */
    const mask = (min?: number) => {
        frame.pixelChanges.choose({masks: min === undefined ? [] : [{stokes: 0, min, isInsideHidden: false}]});
        frame.pixelChanges.confirm(frame.chosen.pixels);
        store.changePixels(frame as never);
    };
    const shownProfile = (coordinate: string, type: CARTA.StatsType) => appStore.spectralProfiles.get(1)?.get(5)?.getProfile(coordinate, type);

    beforeEach(() => {
        region = makeRegion(5, 10);
        frame = makeFrame(1, [region]);
        appStore = makeAppStore();
        store = new RegionAnalysisStore(appStore as unknown as AppStore);
        [stats, spectra, histograms, profiles] = [new Map(), new Map(), new Map(), new Map()];
        rs.spyOn(StatsWidgetStore, "calculateRequirementsMap").mockImplementation(() => stats);
        rs.spyOn(SpectralProfileWidgetStore, "calculateRequirementsMap").mockImplementation(() => spectra);
        rs.spyOn(StokesAnalysisWidgetStore, "addToRequirementsMap").mockImplementation(requirements => requirements);
        rs.spyOn(HistogramWidgetStore, "calculateRequirementsMap").mockImplementation(() => histograms);
        rs.spyOn(SpatialProfileWidgetStore, "calculateRequirementsMap").mockImplementation(() => new Map(profiles));
        rs.spyOn(TelemetryService.Instance, "addSpectralProfileEntry").mockImplementation(() => {});
    });

    afterEach(() => {
        rs.useRealTimers();
        rs.restoreAllMocks();
    });

    describe("requests", () => {
        test("have the whole shape of the region, and one calculation each", () => {
            stats = want(5, {coordinate: "z", statsTypes: [StatsType.Mean, StatsType.Median]});
            spectra = want(5, {coordinate: "Panglez", statsTypes: [StatsType.Mean, StatsType.Q1]});
            store.refresh();
            store.refresh();

            const shape = {regionType: CARTA.RegionType.RECTANGLE, controlPoints: region.controlPoints, rotationDegrees: 30};
            const [statistics, quantiles, spectrum, quantileSpectrum] = sent();
            expect(sent()).toHaveLength(4);
            expect(statistics).toEqual({analysisId: 1, plane: {fileId: 1, channel: 0, stokes: {index: 0}}, region: shape, isLive: true, isFollowingStokes: true, isDraft: false, statistics: {}});
            expect(quantiles).toMatchObject({analysisId: 2, quantiles: {}});
            expect(spectrum).toMatchObject({plane: {stokes: {computed: CARTA.PolarizationType.Pangle}}, isFollowingStokes: false, spectrum: {shownTypes: [StatsType.Mean]}});
            expect(quantileSpectrum).toMatchObject({quantileSpectrum: {shownTypes: [StatsType.Q1]}});
        });

        test("name the image that the region belongs to, if it is another one", () => {
            const reference = makeFrame(9, [region]);
            frame.spatialReference = reference;
            stats = want(5, {coordinate: "z", statsTypes: []});
            store.refresh();
            expect(sent()[0].region?.referenceFileId).toBe(9);
        });

        test("have no region for the whole image, and none for the usual histogram, which comes with the tiles", () => {
            const usual = {coordinate: "z", isFixedNumBins: false, numBins: -1, isFixedBounds: false, minPix: 0, maxPix: 0};
            stats = want(RegionId.IMAGE, {coordinate: "z", statsTypes: []});
            histograms = want(RegionId.IMAGE, usual, {...usual, isFixedNumBins: true, numBins: 50}, {...usual, coordinate: "Qz", isFixedBounds: true, minPix: 1, maxPix: 2});
            store.refresh();
            expect(sent().map(({region: shape, histogram}) => [shape, histogram])).toEqual([
                [undefined, undefined],
                [undefined, {numBins: 50}],
                [undefined, {bounds: {min: 1, max: 2}}]
            ]);
        });

        test("are sent again with the same analysis when the region changes, and cancelled when no widget needs them", () => {
            stats = want(5, {coordinate: "z", statsTypes: []});
            store.refresh();
            region.controlPoints = [{x: 11, y: 5}, region.controlPoints[1]];
            store.refresh();
            expect(sent().map(({analysisId}) => analysisId)).toEqual([1, 1]);
            expect(cancelled()).toEqual([]);

            stats = new Map();
            store.refresh();
            expect(cancelled()).toEqual([2]);
            answer(2, {statistics: STATISTICS});
            expect(shown(StatsType.Sum)).toBeUndefined();
        });

        test("are not sent again for another channel, or for the same statistics in another order", () => {
            spectra = want(5, {coordinate: "z", statsTypes: [StatsType.Mean, StatsType.Max]});
            stats = want(5, {coordinate: "z", statsTypes: []});
            store.refresh();
            frame.chosen = {...frame.chosen, channel: 2};
            spectra = want(5, {coordinate: "z", statsTypes: [StatsType.Max, StatsType.Mean]});
            store.refresh();
            expect(sent()).toHaveLength(2);
        });

        test("wait for a region that is not finished or not valid", () => {
            stats = want(5, {coordinate: "z", statsTypes: []});
            region.isCreating = true;
            store.refresh();
            region.isCreating = false;
            region.isValid = false;
            store.refresh();
            expect(sent()).toEqual([]);
            region.isValid = true;
            store.refresh();
            expect(sent()).toHaveLength(1);
        });

        test("wait for each image that is being restored, also for the one that the region belongs to", () => {
            stats = want(5, {coordinate: "z", statsTypes: []});
            store.refresh();
            const reference = makeFrame(2, [region]);
            frame.spatialReference = reference;
            missing.add(frame).add(reference);
            store.reset();
            expect(sent()).toHaveLength(1);
            missing.delete(frame);
            store.resume();
            expect(sent()).toHaveLength(1);
            missing.delete(reference);
            store.resume();
            expect(sent()).toHaveLength(2);
        });

        test("wait after a lost connection until the session is resumed", () => {
            stats = want(5, {coordinate: "z", statsTypes: []});
            store.refresh();
            appStore.backendService.connectionNumber = 2;
            store.refresh();
            expect(sent()).toHaveLength(1);
            store.reset();
            store.refresh();
            expect(sent()).toHaveLength(2);
        });

        test("is not used after another mask. The backend calculates the live results again by itself", async () => {
            stats = want(5, {coordinate: "z", statsTypes: []});
            store.refresh();
            answer(1, {statistics: STATISTICS});
            const {result} = store.calculate({kind: "quantiles", plane: planeToSend(frame as never)});
            mask(0.5);
            expect([cancelled(), sent().length]).toEqual([[], 2]);

            answer(1, {statistics: {...STATISTICS, sum: 3}});
            expect(shown(StatsType.Sum)).toBe(3);
            // This one began before the mask.
            answer(2, {quantiles: {median: 7}});
            await result;
            const quantiles = () => ({kind: "quantiles", plane: planeToSend(frame as never)}) as const;
            void store.calculate(quantiles());
            expect(sent()).toHaveLength(3);

            // Without the mask, both are right again.
            mask();
            expect(shown(StatsType.Sum)).toBe(8);
            expect((await store.calculate(quantiles()).result).result).toMatchObject({median: 7});
            expect(sent()).toHaveLength(3);
        });

        test("is not kept for a mask that the backend refused after the request", async () => {
            let refuse = (_error: Error) => {};
            const masks = [{stokes: 0, min: 1, isInsideHidden: false}];
            const send = () => {
                frame.pixelChanges.choose({masks});
                return frame.pixelChanges.send("masks", {isAvailable: () => true, send: () => new Promise((_resolve, reject) => (refuse = reject)), show: () => {}});
            };
            const masked = send();
            const quantiles = () => ({kind: "quantiles", plane: planeToSend(frame as never)}) as const;
            const {result} = store.calculate(quantiles());
            refuse(new Error("no memory"));
            await expect(masked).rejects.toThrow("no memory");
            answer(1, {quantiles: {median: 7}});
            await result;
            void send();
            void store.calculate(quantiles());
            expect(sent()).toHaveLength(2);
        });
    });

    test("a result is shown once, and again after another channel", () => {
        profiles = want(RegionId.CURSOR, {coordinate: "x", axis: "x", isFollowingStokes: true, mip: 1});
        store.refresh();
        answer(1, {point: {x: 1, y: 2, value: 4}});
        store.refresh();
        expect(frame.setCursorValue).toHaveBeenCalledTimes(1);

        frame.chosen = {...frame.chosen, channel: 1};
        answer(1, {point: {x: 1, y: 2, value: 6}}, 1);
        store.refresh();
        frame.chosen = {...frame.chosen, channel: 0};
        store.refresh();
        expect(frame.setCursorValue.mock.calls.map(([, {channel}, value]) => [channel, value])).toEqual([
            [0, 4],
            [1, 6],
            [0, 4]
        ]);
    });

    describe("while the user drags a region", () => {
        beforeEach(() => {
            rs.useFakeTimers({toFake: ["performance"]});
            stats = want(5, {coordinate: "z", statsTypes: []});
        });

        const dragTo = (x: number) => {
            region.isEditing = true;
            region.controlPoints = [{x, y: 5}, region.controlPoints[1]];
            store.refresh();
        };

        test("sends drafts, not too often, and the last shape at the end", () => {
            store.refresh();
            rs.advanceTimersByTime(1000);
            dragTo(11);
            dragTo(12);
            rs.advanceTimersByTime(100);
            dragTo(13);
            dragTo(14);
            region.isEditing = false;
            store.refresh();
            expect(sent().map(message => [message.region?.controlPoints?.[0].x, message.isDraft])).toEqual([
                [10, false],
                [11, true],
                [13, true],
                [14, false]
            ]);
        });

        test("sends large polygons less often over a slow connection", () => {
            appStore.preferenceStore.isLowBandwidthMode = true;
            const drag = (x: number) => {
                region.isEditing = true;
                region.controlPoints = Array.from({length: 10_000}, (_, y) => ({x, y}));
                store.refresh();
            };
            drag(1);
            rs.advanceTimersByTime(900);
            drag(2);
            expect(sent()).toHaveLength(1);
            rs.advanceTimersByTime(100);
            drag(3);
            expect(sent()).toHaveLength(2);
        });

        test("shows a result of an older shape if it is newer than the shown one", () => {
            [10, 11, 12].forEach(x => {
                dragTo(x);
                rs.advanceTimersByTime(100);
            });
            answer(2, {statistics: {...STATISTICS, sum: 2}});
            expect(shown(StatsType.Sum)).toBe(2);
            answer(1, {statistics: {...STATISTICS, sum: 1}});
            expect(shown(StatsType.Sum)).toBe(2);
            answer(3, {statistics: {...STATISTICS, sum: 3}});
            expect(shown(StatsType.Sum)).toBe(3);
        });

        test("shows only the result of the last shape after the drag", () => {
            dragTo(11);
            region.isEditing = false;
            region.controlPoints = [{x: 12, y: 5}, region.controlPoints[1]];
            store.refresh();
            answer(1, {statistics: {...STATISTICS, sum: 1}});
            expect(shown(StatsType.Sum)).toBeUndefined();
            answer(2, {statistics: {...STATISTICS, sum: 2}});
            expect(shown(StatsType.Sum)).toBe(2);
        });

        test("does not keep an unfinished spectrum", () => {
            stats = new Map();
            spectra = want(5, {coordinate: "z", statsTypes: [StatsType.Mean]});
            dragTo(11);
            answer(1, {progress: 0.5, shownSpectra: {profiles: [{statsType: StatsType.Mean, rawValuesFp64: doubles(1, NaN, NaN)}]}});
            expect(shownProfile("z", StatsType.Mean)).toMatchObject({progress: 0.5, values: Float64Array.of(1, NaN, NaN)});
            expect(store.cache.size).toBe(0);
        });
    });

    describe("results", () => {
        test("give the statistics that the widget shows, with the quantiles of the same plane", () => {
            stats = want(5, {coordinate: "z", statsTypes: [StatsType.Median]});
            store.refresh();
            answer(1, {statistics: STATISTICS});
            expect([StatsType.NumPixels, StatsType.Mean, StatsType.FluxDensity, StatsType.Extrema].map(type => shown(type))).toEqual([2, 4, 4, 5]);
            expect(shown(StatsType.Median)).toBeUndefined();
            answer(2, {quantiles: {median: 4, q1: 3, q3: 5, mad: 1}});
            expect([shown(StatsType.Quartile), shown(StatsType.Mean)]).toEqual([2, 4]);

            // The quantiles of the last channel do not stand next to the statistics of the next one.
            frame.chosen = {...frame.chosen, channel: 1};
            answer(1, {statistics: {...STATISTICS, fluxFactor: undefined}}, 1);
            expect([shown(StatsType.Mean), shown(StatsType.Median), shown(StatsType.FluxDensity)]).toEqual([4, undefined, undefined]);
        });

        test("of a channel that the image has left are kept, but not shown", () => {
            stats = want(5, {coordinate: "z", statsTypes: []});
            store.refresh();
            frame.chosen = {...frame.chosen, channel: 1};
            answer(1, {statistics: STATISTICS}, 0);
            expect(shown(StatsType.Sum)).toBeUndefined();

            frame.chosen = {...frame.chosen, channel: 0};
            store.refresh();
            expect(shown(StatsType.Sum)).toBe(8);
            expect(sent()).toHaveLength(1);
        });

        test("are shown with their channel during playback, also if they are late", () => {
            stats = want(5, {coordinate: "z", statsTypes: []});
            store.refresh();
            appStore.animatorStore.isServerAnimationActive = true;
            frame.chosen = {...frame.chosen, channel: 2};
            answer(1, {statistics: STATISTICS}, 1);
            expect(appStore.regionStats.get(1)?.get(5)?.get(0)).toMatchObject({channel: 1});
        });

        test("of another polarization than the shown one are not mixed", () => {
            stats = want(5, {coordinate: "z", statsTypes: []});
            store.refresh();
            answer(1, {statistics: STATISTICS}, 0, {computed: CARTA.PolarizationType.Pangle});
            expect(shown(StatsType.Sum, 5, 0)).toBeUndefined();
            frame.chosen = {...frame.chosen, stokes: Polarizations.Pangle};
            store.refresh();
            expect(shown(StatsType.Sum, 5, Polarizations.Pangle)).toBe(8);
        });

        test("of a failed analysis are removed, and the log says why", () => {
            stats = want(5, {coordinate: "z", statsTypes: []});
            store.refresh();
            answer(1, {statistics: STATISTICS});
            frame.chosen = {...frame.chosen, channel: 1};
            answer(1, {outcome: {code: CARTA.ErrorCode.ERROR_READ_FAILED, message: "The file is damaged"}}, 1);
            expect(shown(StatsType.Sum)).toBeUndefined();
            expect(appStore.logStore.addError).toHaveBeenCalledWith("The statistics of image1.fits: The file is damaged", ["analysis"]);
            // The same request is not sent again and again.
            store.refresh();
            expect(sent()).toHaveLength(1);
        });

        test("of the quantiles go alone when they fail", () => {
            stats = want(5, {coordinate: "z", statsTypes: [StatsType.Median]});
            store.refresh();
            answer(1, {statistics: STATISTICS});
            answer(2, {quantiles: {median: 4}});
            expect([shown(StatsType.Sum), shown(StatsType.Median)]).toEqual([8, 4]);
            answer(2, {outcome: {code: CARTA.ErrorCode.ERROR_OUT_OF_MEMORY}});
            expect([shown(StatsType.Sum), shown(StatsType.Median)]).toEqual([8, undefined]);
        });

        test("of the quantiles are not shown next to the statistics of other pixels", () => {
            stats = want(5, {coordinate: "z", statsTypes: [StatsType.Median]});
            store.refresh();
            answer(1, {statistics: {...STATISTICS, validPixelCount: 2, sum: 20}});
            answer(2, {quantiles: {median: 10}});
            expect([shown(StatsType.Mean), shown(StatsType.Median)]).toEqual([10, 10]);
            // Another mask or another time
            mask(0.5);
            answer(1, {statistics: {...STATISTICS, validPixelCount: 1, sum: 1}});
            expect([shown(StatsType.Mean), shown(StatsType.Median)]).toEqual([1, undefined]);
            answer(2, {quantiles: {median: 1}});
            expect([shown(StatsType.Mean), shown(StatsType.Median)]).toEqual([1, 1]);
        });

        test("of another polarization mark the shown spectrum as unfinished until they come", () => {
            spectra = want(5, {coordinate: "z", statsTypes: [StatsType.Sum]});
            store.refresh();
            answer(1, {spectrum: SPECTRUM});
            expect(shownProfile("z", StatsType.Sum)?.progress).toBe(1);
            frame.chosen = {...frame.chosen, stokes: 1};
            store.refresh();
            expect(sent()).toHaveLength(1);
            expect(shownProfile("z", StatsType.Sum)?.progress).toBe(0);
            // Back at the first one, the cache has its spectrum.
            frame.chosen = {...frame.chosen, stokes: 0};
            store.refresh();
            expect(shownProfile("z", StatsType.Sum)?.progress).toBe(1);
        });

        test("of a cancelled analysis change nothing", () => {
            stats = want(5, {coordinate: "z", statsTypes: []});
            store.refresh();
            answer(1, {statistics: STATISTICS});
            answer(1, CANCELLED);
            expect(shown(StatsType.Sum)).toBe(8);
            expect(appStore.logStore.addError).not.toHaveBeenCalled();
        });

        test("of a computed polarization have the mean of the components, and others do not", () => {
            stats = want(5, {coordinate: "z", statsTypes: []});
            store.refresh();
            answer(1, {statistics: STATISTICS});
            expect(shown(StatsType.MeanOfComponents)).toBeUndefined();
            frame.chosen = {...frame.chosen, stokes: Polarizations.Pangle};
            answer(1, {statistics: {...STATISTICS, polarizationOfMeans: 5}}, 0, {computed: CARTA.PolarizationType.Pangle});
            expect([StatsType.Mean, StatsType.MeanOfComponents].map(type => shown(type, 5, Polarizations.Pangle))).toEqual([5, 5]);
        });

        test("of a failed histogram leave an empty plot", () => {
            histograms = want(5, {coordinate: "z", isFixedNumBins: false, numBins: -1, isFixedBounds: false, minPix: 0, maxPix: 0});
            store.refresh();
            answer(1, {outcome: {code: CARTA.ErrorCode.ERROR_READ_FAILED, message: "The file is damaged"}});
            expect(appStore.regionHistograms.get(1)?.get(5)?.get(histogramKey(0))?.histogram.bins).toEqual([]);
        });

        test("of a failed histogram are shown when the image is back at the channel that failed", () => {
            const bins = () => appStore.regionHistograms.get(1)?.get(5)?.get(histogramKey(0));
            histograms = want(5, {coordinate: "z", isFixedNumBins: false, numBins: -1, isFixedBounds: false, minPix: 0, maxPix: 0});
            store.refresh();
            answer(1, {histogram: {bins: [1, 2], binWidth: 1, statistics: STATISTICS}}, 0);
            // The user has chosen channel 0 again, but the backend is still at channel 1.
            answer(1, {outcome: {code: CARTA.ErrorCode.ERROR_READ_FAILED, message: "The file is damaged"}}, 1);
            expect(bins()).toMatchObject({channel: 0, histogram: {bins: [1, 2]}});
            // The backend has not seen the short visit, so it does not calculate channel 1 again.
            frame.chosen = {...frame.chosen, channel: 1};
            store.refresh();
            expect(bins()).toMatchObject({channel: 1, histogram: {bins: []}});
            expect(sent()).toHaveLength(1);
        });

        test("without an outcome are errors of the protocol", () => {
            stats = want(5, {coordinate: "z", statsTypes: []});
            store.refresh();
            answer(1, {statistics: STATISTICS, outcome: undefined});
            expect(shown(StatsType.Sum)).toBeUndefined();
            expect(appStore.logStore.addError).toHaveBeenCalledTimes(1);
        });

        test("of a histogram go when no widget has its settings any more", () => {
            const settings = (numBins: number) => ({coordinate: "z", isFixedNumBins: true, numBins, isFixedBounds: false, minPix: 0, maxPix: 0});
            histograms = want(5, settings(10));
            store.refresh();
            answer(1, {histogram: {bins: [1]}});
            histograms = want(5, settings(20));
            store.refresh();
            expect(Array.from(appStore.regionHistograms.get(1).get(5).keys())).toEqual([]);
            histograms = want(5, settings(10));
            store.refresh();
            expect(Array.from(appStore.regionHistograms.get(1).get(5).keys())).toEqual([histogramKey(0, settings(10))]);
        });

        test("give the histograms with other settings apart", () => {
            const usual = {coordinate: "z", isFixedNumBins: false, numBins: -1, isFixedBounds: false, minPix: 0, maxPix: 0};
            const fixed = {...usual, isFixedNumBins: true, numBins: 2};
            histograms = want(5, usual, fixed);
            store.refresh();
            answer(1, {histogram: {bins: [1, 2, 3], binWidth: 1, firstBinCenter: 0.5, statistics: STATISTICS}});
            answer(2, {histogram: {bins: [1, 5], binWidth: 2, firstBinCenter: 1, statistics: STATISTICS}});
            const ofRegion = appStore.regionHistograms.get(1)?.get(5);
            expect([ofRegion?.get(histogramKey(0, usual))?.histogram.bins, ofRegion?.get(histogramKey(0, fixed))?.histogram.bins]).toEqual([
                [1, 2, 3],
                [1, 5]
            ]);
        });
    });

    describe("cache", () => {
        test("gives another statistic of a spectrum without a request, and the statistics of each channel", () => {
            spectra = want(5, {coordinate: "z", statsTypes: [StatsType.Mean]});
            store.refresh();
            answer(1, {spectrum: SPECTRUM});
            expect(shownProfile("z", StatsType.Mean)).toMatchObject({progress: 1, values: Float64Array.of(1, 4, NaN)});

            spectra = want(5, {coordinate: "z", statsTypes: [StatsType.Mean, StatsType.Max]});
            stats = want(5, {coordinate: "z", statsTypes: []});
            store.refresh();
            expect(shownProfile("z", StatsType.Max)?.values).toEqual(Float64Array.of(1, 5, NaN));
            expect([shown(StatsType.NumPixels), shown(StatsType.Mean)]).toEqual([1, 1]);
            frame.chosen = {...frame.chosen, channel: 1};
            store.refresh();
            expect([shown(StatsType.NumPixels), shown(StatsType.NanCount), shown(StatsType.Mean)]).toEqual([2, 1, 4]);
            frame.chosen = {...frame.chosen, channel: 2};
            store.refresh();
            expect([shown(StatsType.NumPixels), shown(StatsType.Mean)]).toEqual([0, NaN]);
            expect(sent()).toHaveLength(1);
        });

        test("stops the statistics of single channels when the spectrum is complete", () => {
            stats = want(5, {coordinate: "z", statsTypes: []});
            spectra = want(5, {coordinate: "z", statsTypes: [StatsType.Mean]});
            store.refresh();
            answer(2, {spectrum: SPECTRUM});
            store.refresh();
            expect(cancelled()).toEqual([1]);
            expect(shown(StatsType.Mean)).toBe(1);
        });

        test("gives the results of a region that is moved back, and asks for the next channel again", () => {
            stats = want(5, {coordinate: "z", statsTypes: []});
            store.refresh();
            answer(1, {statistics: STATISTICS});
            const original = region.controlPoints;
            region.controlPoints = [{x: 11, y: 5}, original[1]];
            store.refresh();
            answer(2, {statistics: {...STATISTICS, sum: 1}});
            region.controlPoints = original;
            store.refresh();
            expect(shown(StatsType.Sum)).toBe(8);
            // The live request has the other shape.
            expect(cancelled()).toEqual([2]);
            expect(sent()).toHaveLength(2);

            frame.chosen = {...frame.chosen, channel: 1};
            store.refresh();
            expect(sent()).toHaveLength(3);
            expect(sent()[2]).toMatchObject({plane: {channel: 1}, region: {controlPoints: original}});
        });

        test("names the pixels that it was calculated from, also while the backend has others", () => {
            stats = want(5, {coordinate: "z", statsTypes: []});
            spectra = want(5, {coordinate: "z", statsTypes: [StatsType.Sum]});
            profiles = want(5, {coordinate: "Ix", axis: "x", mip: 1, isFollowingStokes: false});
            store.refresh();
            const kindOf = (kind: "statistics" | "spectrum" | "point") => sent().findIndex(message => kind in message) + 1;
            expect([kindOf("statistics"), kindOf("spectrum"), kindOf("point")]).not.toContain(0);
            answer(kindOf("statistics"), {statistics: STATISTICS});
            answer(kindOf("spectrum"), {spectrum: SPECTRUM});
            answer(kindOf("point"), {point: {x: 1, y: 2, value: 3, profiles: [{start: 0, end: 1, rawValuesFp32: floats(1, 2)}]}});
            const {pixels} = frame.chosen;
            mask(0.5);
            const spatial = appStore.spatialProfiles.get("1-5");
            expect([appStore.regionStats.get(1).get(5).get(0).pixels, shownProfile("z", StatsType.Sum)?.pixels, spatial?.getPoint("Ix")?.pixels]).toEqual([pixels, pixels, pixels]);
            answer(kindOf("statistics"), {statistics: STATISTICS});
            expect(appStore.regionStats.get(1).get(5).get(0).pixels).toBe(frame.chosen.pixels);
        });

        test("shares a result between the shown polarization and the same one chosen by name", () => {
            stats = want(5, {coordinate: "z", statsTypes: []});
            store.refresh();
            answer(1, {statistics: STATISTICS});
            stats = want(5, {coordinate: "Iz", statsTypes: []});
            store.refresh();
            expect(sent()).toHaveLength(1);
        });

        test("is not used after the file has changed, and the results are asked for again", () => {
            stats = want(5, {coordinate: "z", statsTypes: []});
            store.refresh();
            answer(1, {statistics: STATISTICS});
            store.forgetResults(1);
            expect(store.cache.size).toBe(0);
            expect([cancelled(), sent().length]).toEqual([[1], 2]);
            // What is shown stays until the new results come.
            expect(shown(StatsType.Sum)).toBe(8);
            answer(2, {statistics: {...STATISTICS, sum: 9}});
            expect(shown(StatsType.Sum)).toBe(9);
            store.refresh();
            expect(sent()).toHaveLength(2);
        });

        test("is not used after the file of the image that the region belongs to has changed", () => {
            const reference = makeFrame(9, [region]);
            frame.spatialReference = reference;
            stats = want(5, {coordinate: "z", statsTypes: []});
            store.refresh();
            answer(1, {statistics: STATISTICS});
            appStore.frames.push(reference);
            store.forgetResults(9);
            expect(sent()).toHaveLength(2);
        });
    });

    test("follows the images: another channel gets its results at once, and a closed image leaves none", () => {
        const followed = observable(frame, undefined, {deep: false});
        const frames = observable.array([followed], {deep: false});
        Object.assign(appStore, {activeFrame: followed, frames, getFrame: () => frames[0]});
        stats = want(5, {coordinate: "z", statsTypes: []});
        store.followImages();
        store.refresh();
        answer(1, {statistics: STATISTICS});
        answer(1, {statistics: {...STATISTICS, sum: 9}}, 1);
        expect(shown(StatsType.Sum)).toBe(8);
        runInAction(() => (followed.chosen = {...followed.chosen, channel: 1}));
        expect(shown(StatsType.Sum)).toBe(9);

        runInAction(() => (followed.spatialReference = {}));
        expect(store.cache.size).toBe(0);
        answer(1, {statistics: STATISTICS}, 1);
        runInAction(() => frames.clear());
        expect([store.cache.size, appStore.regionStats.size]).toEqual([0, 0]);
    });

    describe("points and lines", () => {
        const profile = (coordinate: string, settings: Partial<SpatialConfig> = {}): SpatialConfig => ({coordinate, axis: coordinate.slice(-1), isFollowingStokes: false, mip: 1, ...settings});

        test("the cursor has its value without a widget", () => {
            store.moveCursor(frame as never);
            expect(sent()).toEqual([
                {
                    analysisId: 1,
                    plane: {fileId: 1, channel: 0, stokes: {index: 0}},
                    region: {regionType: CARTA.RegionType.POINT, controlPoints: [{x: 1, y: 2}], rotationDegrees: 0},
                    isLive: true,
                    isFollowingStokes: true,
                    isDraft: false,
                    point: {profiles: []}
                }
            ]);
            answer(1, {point: {x: 1, y: 2, value: 1.5}});
            expect(frame.setCursorValue).toHaveBeenCalledWith({x: 1, y: 2}, {channel: 0, stokes: 0}, 1.5);
        });

        test("the cursor keeps a value of the shown channel when no widget shows its profile any more", () => {
            profiles = want(RegionId.CURSOR, profile("x"));
            store.refresh();
            answer(1, {point: {x: 1, y: 2, value: 4}});
            profiles = new Map();
            frame.chosen = {...frame.chosen, channel: 1};
            store.refresh();
            expect(sent().at(-1)).toMatchObject({plane: {channel: 1}, point: {profiles: []}});
        });

        test("profiles of one polarization come together, and the value is that of the shown polarization", () => {
            profiles = want(RegionId.CURSOR, profile("Qx"), profile("Qy", {mip: 4, start: 100, end: 601}));
            store.refresh();
            expect(sent()).toHaveLength(2);
            expect(sent()[0]).toMatchObject({
                plane: {stokes: {index: 1}},
                point: {
                    profiles: [
                        {coordinate: "x", mip: 1},
                        {coordinate: "y", mip: 4, range: {min: 100, max: 600}}
                    ]
                }
            });
            expect(sent()[1]).toMatchObject({isFollowingStokes: true, point: {profiles: []}});

            answer(
                1,
                {
                    point: {
                        x: 1,
                        y: 2,
                        value: 7,
                        profiles: [
                            {coordinate: "x", rawValuesFp32: floats(1, 2)},
                            {coordinate: "y", rawValuesFp32: floats(3)}
                        ]
                    }
                },
                0,
                {index: 1}
            );
            expect(frame.setCursorValue).not.toHaveBeenCalled();
            const shownProfiles = appStore.spatialProfiles.get("1-0");
            expect([shownProfiles?.getProfile("Qx")?.values, shownProfiles?.getProfile("Qy")?.values, shownProfiles?.getPoint("Qx")?.x]).toEqual([Float32Array.of(1, 2), Float32Array.of(3), 1]);
        });

        test("the image takes the value from a profile that is shown already when it goes to that polarization", () => {
            profiles = want(RegionId.CURSOR, profile("Qx"));
            store.refresh();
            answer(1, {point: {x: 1, y: 2, value: 7, profiles: [{rawValuesFp32: floats(7)}]}}, 0, {index: 1});
            answer(2, {point: {x: 1, y: 2, value: 12}});
            store.refresh();
            expect(frame.setCursorValue.mock.lastCall).toEqual([{x: 1, y: 2}, {channel: 0, stokes: 0}, 12]);
            frame.chosen = {...frame.chosen, stokes: 1};
            store.refresh();
            expect(frame.setCursorValue.mock.lastCall).toEqual([{x: 1, y: 2}, {channel: 0, stokes: 1}, 7]);
        });

        test("each polarization has its own value, and a point outside the image has no profile", () => {
            profiles = want(5, profile("Ix"), profile("Qx"));
            store.refresh();
            const point = (value: number) => ({point: {x: 1, y: 2, value, profiles: [{rawValuesFp32: floats(value)}]}});
            answer(1, point(1));
            answer(2, point(9), 0, {index: 1});
            const shownProfiles = appStore.spatialProfiles.get("1-5")!;
            expect([shownProfiles.getPoint("Ix")?.value, shownProfiles.getPoint("Qx")?.value]).toEqual([1, 9]);

            answer(1, {point: {x: -5, y: 2}});
            expect([shownProfiles.getProfile("Ix"), shownProfiles.getPoint("Ix"), shownProfiles.getPoint("Qx")?.value]).toEqual([undefined, undefined, 9]);
            answer(2, {outcome: {code: CARTA.ErrorCode.ERROR_OUT_OF_MEMORY}}, 0, {index: 1});
            expect(shownProfiles.getProfile("Qx")).toBeUndefined();
        });

        test("a profile that follows the image has the name of the polarization in the answer", () => {
            profiles = want(5, profile("I", {axis: "", isFollowingStokes: true, width: 3}));
            store.refresh();
            expect(sent()[0]).toMatchObject({isFollowingStokes: true, point: {profiles: [{coordinate: "", width: 3}]}});
            frame.chosen = {...frame.chosen, stokes: 2};
            answer(1, {point: {profiles: [{rawValuesFp32: floats(4)}]}}, 0, {index: 2});
            expect(appStore.spatialProfiles.get("1-5")?.getProfile("U")?.values).toEqual(Float32Array.of(4));
        });

        test("a matched image uses its own cursor", () => {
            frame.spatialReference = makeFrame(9, []);
            store.moveCursor(frame as never);
            expect(sent()[0].region).not.toHaveProperty("referenceFileId");
        });
    });

    describe("the histogram of the cube", () => {
        const histogram = {bins: [1, 2], binWidth: 1, firstBinCenter: 0.5, statistics: STATISTICS};

        test("shows its progress, and is calculated only once", () => {
            store.requestCubeHistogram(frame as never, 0);
            expect(sent()).toEqual([{plane: {fileId: 1, stokes: {index: 0}}, histogram: {isCube: true}}]);
            answer(1, {progress: 0.25});
            expect(frame.renderConfig.setCubeHistogramProgress).toHaveBeenCalledWith(0.25);
            answer(1, {histogram});
            expect(frame.renderConfig.updateCubeHistogram).toHaveBeenLastCalledWith(expect.objectContaining({bins: [1, 2]}), 1);

            store.requestCubeHistogram(frame as never, 0);
            expect(frame.renderConfig.updateCubeHistogram).toHaveBeenCalledTimes(2);
            expect(sent()).toHaveLength(1);
        });

        test("of a polarization that the image has left is kept for later", () => {
            store.requestCubeHistogram(frame as never, 1);
            answer(1, {histogram}, 0, {index: 1});
            expect(frame.renderConfig.updateCubeHistogram).not.toHaveBeenCalled();
            expect(store.cache.size).toBe(1);
        });

        test("is asked for again after a reconnect, if it was not complete", () => {
            store.requestCubeHistogram(frame as never, 1);
            store.reset();
            expect(sent()).toHaveLength(2);
            answer(2, {histogram}, 0, {index: 1});
            store.reset();
            expect(sent()).toHaveLength(2);
        });

        test("can be cancelled, and says when it fails", () => {
            store.requestCubeHistogram(frame as never, 0);
            store.cancelCubeHistogram(frame as never);
            expect(cancelled()).toEqual([1]);
            answer(1, CANCELLED);
            expect(frame.renderConfig.failCubeHistogram).not.toHaveBeenCalled();

            store.requestCubeHistogram(frame as never, 0);
            answer(2, {outcome: {code: CARTA.ErrorCode.ERROR_OUT_OF_MEMORY, message: "Not enough memory"}});
            expect(frame.renderConfig.failCubeHistogram).toHaveBeenCalledTimes(1);
            expect(appStore.logStore.addError).toHaveBeenCalledWith("The histogram of the cube of image1.fits: Not enough memory", ["analysis"]);
        });
    });

    describe("a logarithmic axis", () => {
        const settle = () => new Promise(resolve => setTimeout(resolve));
        const answerQuantiles = async () => {
            answer(1, {quantiles: {median: 2, q1: 2 - 0.5 * 0.6745, q3: 2, mad: 1}}, 1);
            await settle();
            answer(2, {statistics: STATISTICS}, 1);
            await settle();
        };

        beforeEach(() => {
            appStore.widgetsStore.renderConfigWidgets.set("a", {isLogScaleX: true});
        });

        test("is found once for all channels, and then the histogram of each channel comes with it", async () => {
            frame.renderConfig.isUsingCubeHistogram = false;
            store.refresh();
            store.refresh();
            // The noise is that of the middle channel.
            expect(sent()).toHaveLength(1);
            expect(sent()[0]).toMatchObject({plane: {channel: 1}, quantiles: {}});
            await answerQuantiles();
            const axis = store.histogramAxes.find(frame as never, 0);
            expect(axis?.settings.center).toBe(2);
            expect(axis?.settings.width).toBeCloseTo(0.5);
            expect(sent()).toHaveLength(3);
            expect(sent()[2]).toMatchObject({plane: {channel: 0}, isLive: true, histogram: {asinh: axis?.settings}});

            frame.chosen = {...frame.chosen, channel: 2};
            store.refresh();
            expect(store.histogramAxes.find(frame as never, 0)).toBe(axis);
            appStore.widgetsStore.renderConfigWidgets.clear();
            store.refresh();
            expect(cancelled()).toEqual([3]);
        });

        test("leaves the histogram of a cube to the user, who can stop it", async () => {
            store.refresh();
            await answerQuantiles();
            expect(sent()).toHaveLength(2);
            const axes = store.histogramAxes;
            axes.startCube(frame as never, 0);
            axes.startCube(frame as never, 0);
            expect(sent()).toHaveLength(3);
            expect(sent()[2].histogram).toMatchObject({isCube: true, asinh: {center: 2}});
            answer(3, {progress: 0.5});
            expect(axes.findCube(frame as never, 0)).toEqual({progress: 0.5});
            axes.cancelCube(frame as never, 0);
            expect(axes.findCube(frame as never, 0)).toBeUndefined();
            expect(cancelled()).toEqual([3]);

            axes.startCube(frame as never, 0);
            answer(4, {histogram: {binWidth: 1, firstBinCenter: -1, bins: [1, 2], statistics: STATISTICS}});
            await settle();
            expect(axes.findCube(frame as never, 0)).toMatchObject({progress: 1, histogram: {bins: [1, 2]}});
        });

        test("is found again after the file has changed, and after a reconnect", async () => {
            store.refresh();
            await answerQuantiles();
            store.forgetResults(1);
            expect(store.histogramAxes.find(frame as never, 0)).toBeUndefined();
            expect(sent()).toHaveLength(3);
            store.reset();
            expect(sent()).toHaveLength(4);
        });

        test("belongs to the pixels that the backend was told last, also before it has confirmed them", async () => {
            const image = frame as never;
            frame.pixelChanges.choose({masks: [{stokes: 0, min: 0.5, isInsideHidden: false}]});
            frame.requested = frame.chosen;
            store.refresh();
            await answerQuantiles();
            const axis = store.histogramAxes.find(image, 0);
            expect(axis).toBeDefined();
            frame.pixelChanges.confirm(frame.chosen.pixels);
            expect(store.histogramAxes.find(image, 0)).toBe(axis);
            mask();
            expect(store.histogramAxes.find(image, 0)).toBeUndefined();
        });

        test("is calculated again if the pixels change between its two requests", async () => {
            store.refresh();
            frame.pixelChanges.choose({masks: [{stokes: 0, min: 0.5, isInsideHidden: false}]});
            frame.requested = frame.chosen;
            answer(1, {quantiles: {median: 2, q1: 1, q3: 2, mad: 1}}, 1);
            await settle();
            expect(store.histogramAxes.find(frame as never, 0)).toBeUndefined();
            // The quantiles of the new pixels, and not the statistics
            expect(sent().slice(1)).toEqual([expect.objectContaining({plane: expect.objectContaining({channel: 1}), quantiles: {}})]);
        });

        test("and the histogram of a cube are there again with an earlier mask. What is not complete stops", async () => {
            store.refresh();
            await answerQuantiles();
            const axes = store.histogramAxes;
            const image = frame as never;
            const axis = axes.find(image, 0);
            axes.startCube(image, 0);
            answer(3, {histogram: {binWidth: 1, firstBinCenter: -1, bins: [1, 2], statistics: STATISTICS}});
            await settle();
            mask(0.5);
            expect([axes.find(image, 0), axes.findCube(image, 0), sent().length]).toEqual([undefined, undefined, 4]);
            mask();
            expect([axes.find(image, 0), axes.findCube(image, 0)?.progress, cancelled()]).toEqual([axis, 1, [4]]);
        });

        test("does not exist for an image that cannot be read, or that is not in the backend", async () => {
            const error = rs.spyOn(console, "error").mockImplementation(() => {});
            store.refresh();
            answer(1, {outcome: {code: CARTA.ErrorCode.ERROR_READ_FAILED, message: "The file is damaged"}});
            await settle();
            store.refresh();
            expect(sent()).toHaveLength(1);
            expect(error).toHaveBeenCalledTimes(1);
            expect(store.histogramAxes.find(frame as never, 0)).toBeUndefined();
            appStore.activeFrame = makeFrame(8, []);
            store.refresh();
            expect(sent()).toHaveLength(1);
        });
    });

    describe("a single calculation", () => {
        const settle = () => new Promise(resolve => setTimeout(resolve));
        const owned = () => ({shape: {regionType: region.regionType, controlPoints: region.controlPoints, rotation: region.rotation}, owner: frame}) as never;

        test("answers once, changes nothing on the screen, and shares its result with the widgets", async () => {
            const {result} = store.calculate({kind: "statistics", plane: planeToSend(frame as never), region: owned()});
            expect(sent()).toHaveLength(1);
            expect(sent()[0]).not.toHaveProperty("isLive");
            answer(1, {statistics: STATISTICS});
            expect(await result).toMatchObject({result: {sum: 8}, firstChannel: 0});
            expect(shown(StatsType.Sum)).toBeUndefined();

            stats = want(5, {coordinate: "z", statsTypes: [StatsType.Sum]});
            store.refresh();
            expect(shown(StatsType.Sum)).toBe(8);
        });

        test("gives its progress, and the code of a failure", async () => {
            const progress = rs.fn();
            const {result} = store.calculate({kind: "spectrum", plane: planeToSend(frame as never), channels: {min: 1, max: 2}}, progress);
            expect(sent()[0].spectrum?.channels).toEqual({min: 1, max: 2});
            answer(1, {progress: 0.5});
            expect(progress).toHaveBeenCalledWith(0.5);
            answer(1, {outcome: {code: CARTA.ErrorCode.ERROR_READ_FAILED, message: "The file is damaged"}});
            await expect(result).rejects.toMatchObject({code: CARTA.ErrorCode.ERROR_READ_FAILED, message: "The file is damaged"});
            expect(appStore.logStore.addError).not.toHaveBeenCalled();
        });

        test("can be stopped, and does nothing after its end", async () => {
            const stopped = store.calculate({kind: "statistics", plane: planeToSend(frame as never)});
            stopped.cancel();
            expect(cancelled()).toEqual([1]);
            const done = store.calculate({kind: "statistics", plane: planeToSend(frame as never)});
            answer(2, {statistics: STATISTICS});
            await settle();
            done.cancel();
            expect(cancelled()).toEqual([1]);
        });
    });
});
