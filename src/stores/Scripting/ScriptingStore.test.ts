import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {observable, runInAction} from "mobx";
import {Subject} from "rxjs";

import {AnimationMode, ConnectionStatus, ImageType, Polarizations, RegionId, SpectralSystem, SpectralType} from "enums";
import {WorkspaceExistsError} from "models/Workspace";
import {ApiService, RequestError, SplatalogueService} from "services";
import {type AppStore, type HistogramResult, type ImageFittingResult, NoticeLog, type RegionStatisticsResult, ScriptingStore, type SpatialProfileResult, type SpectralProfileResult, WorkspaceRestorer} from "stores";
import {withPlanes} from "stores/Frame/ImagePixels/planes.fixture";
import {RegionAnalysisStore} from "stores/RegionAnalysis/RegionAnalysisStore";

import ErrorCode = CARTA.ErrorCode;
import RegionType = CARTA.RegionType;

const CLOSED_REGION = 5;
const LINE_REGION = 6;
const POINT_REGION = 7;
const TEXT_REGION = 8;
const RECTANGLE_POINTS = [
    {x: 10, y: 5},
    {x: 4, y: 4}
];
const LINE_POINTS = [
    {x: 1, y: 1},
    {x: 9, y: 9}
];
const STATISTICS = {validPixelCount: 2, regionPixelCount: 3, sum: 8, squares: 2, min: 3, max: 5, fluxFactor: 0.5};

/** An image with a time axis that it neither shows nor steps through */
const AXES = {
    axes: [
        {type: "RA", length: 100},
        {type: "DEC", length: 100},
        {type: "TIME", length: 3, kind: CARTA.AxisKind.AXIS_TIME}
    ],
    selectedAxes: {x: 0, y: 1}
};

/** Lets the pending promise callbacks run. */
function settle() {
    return new Promise(resolve => setTimeout(resolve));
}

function doubles(...values: number[]) {
    return new Uint8Array(new Float64Array(values).buffer);
}

function floats(...values: number[]) {
    return new Uint8Array(new Float32Array(values).buffer);
}

function createSession() {
    const makeRegion = (regionId: number, regionType: CARTA.RegionType, controlPoints: {x: number; y: number}[], settings: object = {}) => ({
        regionId,
        regionType,
        controlPoints,
        rotation: 0,
        modifiedTimestamp: 1,
        isClosedRegion: false,
        isAnnotation: false,
        lineRegionSampleWidth: 5,
        ...settings
    });
    const regions = new Map([
        [CLOSED_REGION, makeRegion(CLOSED_REGION, RegionType.RECTANGLE, RECTANGLE_POINTS, {isClosedRegion: true})],
        [LINE_REGION, makeRegion(LINE_REGION, RegionType.LINE, LINE_POINTS)],
        [POINT_REGION, makeRegion(POINT_REGION, RegionType.POINT, [{x: 3, y: 4}])],
        [TEXT_REGION, makeRegion(TEXT_REGION, RegionType.ANNTEXT, RECTANGLE_POINTS, {isClosedRegion: true, isAnnotation: true})]
    ]);
    const frame = withPlanes(
        observable(
            {
                frameInfo: {fileId: 1, fileInfoExtended: {stokes: 4, depth: 4, width: 100, height: 100, description: AXES}},
                stokesNumbers: [0, 1, 2, 3],
                restFreqStore: {restFreqInHz: 1.4e9},
                hasStokes: true,
                polarizations: [Polarizations.I, Polarizations.Q, Polarizations.U, Polarizations.V, Polarizations.Ptotal, Polarizations.Pangle],
                requiredPolarization: Polarizations.I,
                requiredUnit: "Jy/beam",
                numChannels: 4,
                headerUnit: "Jy/beam",
                unitOf: ({stokes}: {stokes: number}) => (stokes === Polarizations.Pangle ? "degree" : frame.headerUnit),
                isCoordChannel: false,
                channelValues: [100, 101, -1.7e308, 103],
                spectralUnitStr: "km/s",
                spectralType: SpectralType.VRAD,
                spectralSystem: SpectralSystem.LSRK,
                spatialReference: null,
                cursorRegion: regions.get(POINT_REGION),
                renderConfig: {},
                getRegion: (regionId: number) => regions.get(regionId)
            },
            {},
            {deep: false}
        ),
        {channel: 2, description: AXES}
    );
    const state = observable({frames: [frame] as unknown[], isLoadingWorkspace: false, connectionStatus: ConnectionStatus.ACTIVE}, {frames: observable.shallow});
    const progressStream = new Subject<{request: unknown; progress: {progress: number}}>();
    let requestCount = 0;
    const fits: {message: CARTA.FittingCalculation.$Properties; resolve: (ack: CARTA.FittingCalculationAck.$Properties) => void; reject: (err: unknown) => void}[] = [];
    const backendService = {
        get connectionStatus() {
            return state.connectionStatus;
        },
        connectionNumber: 1,
        progressStream,
        sendRegionAnalysis: rs.fn((message: CARTA.RegionAnalysis.$Properties) => {
            // The message must fit the protocol.
            CARTA.RegionAnalysis.encode(message).finish();
            return ++requestCount;
        }),
        cancelRequest: rs.fn(),
        cancelMessages: rs.fn((_isMeant: (message: object) => boolean) => {}),
        closeFile: rs.fn(),
        requestFitting: rs.fn((message: CARTA.FittingCalculation.$Properties) => new Promise<CARTA.FittingCalculationAck.$Properties>((resolve, reject) => fits.push({message, resolve, reject})))
    };
    let nextFileId = 20;
    const appStore = {
        get frames() {
            return state.frames;
        },
        get isLoadingWorkspace() {
            return state.isLoadingWorkspace;
        },
        activeFrame: frame,
        activeImage: {type: ImageType.FRAME, store: {id: 1}},
        setActiveImageById: rs.fn(),
        reserveFileId: () => nextFileId++,
        addFittingImages: rs.fn((_message: unknown, _input: unknown, _sent: unknown, ack: CARTA.FittingCalculationAck.$Properties) =>
            [ack.modelImage, ack.residualImage].filter(image => !!image).map(image => ({frameInfo: {fileId: image.fileId}}))
        ),
        imageFittingStore: {isFitting: false, effectiveFrame: null as unknown},
        isImageAvailable: () => true,
        backendService,
        widgetsStore: {},
        preferenceStore: {isLowBandwidthMode: false},
        animatorStore: {isServerAnimationActive: false, isAnimationActive: false, animationMode: AnimationMode.CHANNEL},
        logStore: {addError: rs.fn()},
        regionStats: new Map(),
        regionHistograms: new Map(),
        spectralProfiles: new Map(),
        spatialProfiles: new Map(),
        updateTaskProgress: rs.fn()
    } as unknown as AppStore & {imageFittingStore: {isFitting: boolean; effectiveFrame: unknown}; addFittingImages: ReturnType<typeof rs.fn>; setActiveImageById: ReturnType<typeof rs.fn>};
    const analyses = new RegionAnalysisStore(appStore);
    Object.assign(appStore, {regionAnalyses: analyses});
    const store = new ScriptingStore(appStore);
    const answer = (requestId: number, message: CARTA.RegionAnalysisData.$Properties) => {
        const plane = backendService.sendRegionAnalysis.mock.calls[requestId - 1][0].plane;
        const bytes = new Uint8Array(CARTA.RegionAnalysisData.encode({outcome: {}, progress: 1, plane, ...message}).finish());
        analyses.handleResult({requestId, message: CARTA.RegionAnalysisData.decode(bytes)});
    };
    const sent = () => backendService.sendRegionAnalysis.mock.calls.map(([message]) => message);
    return {store, appStore, state, frame, regions, backendService, progressStream, fits, answer, sent};
}

/** The error that `action` throws */
function errorOf(action: () => unknown): {message: string; code: CARTA.ErrorCode; reason: string; parameter?: string} {
    try {
        action();
    } catch (err) {
        return err as {message: string; code: CARTA.ErrorCode; reason: string; parameter?: string};
    }
    throw new Error("It did not throw");
}

describe("ScriptingStore", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("closes no tab of a browser", () => {
        const {store} = createSession();
        const close = rs.spyOn(window, "close").mockImplementation(() => {});
        expect(() => store.closeWindow()).toThrow("Only a window of the desktop app can be closed");
        expect(close).not.toHaveBeenCalled();
    });

    test("describes its version and methods", () => {
        const {store} = createSession();
        const description = store.describe();
        expect(description.apiVersion).toBe(2);
        expect(description.methods.startRegionStatistics).toEqual({params: ["fileId", "regionId", "settings", "options"], job: true});
        expect(description.methods.getJob).toEqual({params: ["jobId"], job: false});
        const functions = Object.entries(store).filter(([, value]) => typeof value === "function");
        expect(Object.keys(description.methods).sort()).toEqual(functions.map(([name]) => name).sort());
    });

    test("throws errors with a code beside the message", () => {
        const {store, state} = createSession();
        expect(errorOf(() => store.getJob(3))).toMatchObject({message: "There is no job with the ID 3", code: ErrorCode.ERROR_NOT_FOUND, reason: "unknown_job"});
        expect(errorOf(() => store.startRegionStatistics(9, RegionId.IMAGE))).toMatchObject({message: "No image with the file ID 9 is open", code: ErrorCode.ERROR_NOT_FOUND});
        expect(errorOf(() => store.startRegionStatistics(1, LINE_REGION))).toMatchObject({code: ErrorCode.ERROR_INVALID_REQUEST, reason: "unsupported_region"});
        expect(errorOf(() => store.startRegionStatistics(1, TEXT_REGION))).toMatchObject({reason: "unsupported_region"});
        expect(errorOf(() => store.startRegionStatistics(1, CLOSED_REGION, {channel: 4}))).toMatchObject({message: "The channel must be from 0 to 3", code: ErrorCode.ERROR_INVALID_REQUEST});
        expect(errorOf(() => store.startRegionStatistics(1, CLOSED_REGION, {stokes: "RR"}))).toMatchObject({message: "Image 1 has no Stokes RR"});
        runInAction(() => (state.connectionStatus = ConnectionStatus.CLOSED));
        expect(errorOf(() => store.startRegionStatistics(1, CLOSED_REGION))).toMatchObject({reason: "connection_lost"});
    });

    test("name the argument that is wrong, but none for a state or for a choice between arguments", () => {
        const {store, state} = createSession();
        const profile = {x: [1, 2, 3], y: [1, 2, 3]};
        const calls: [() => unknown, string | undefined][] = [
            [() => store.startRegionStatistics(1, LINE_REGION), "regionId"],
            [() => store.startRegionStatistics(1, 99), undefined],
            [() => store.startRegionStatistics(9, RegionId.IMAGE), undefined],
            [() => store.startRegionStatistics(1, CLOSED_REGION, {channel: 4}), "settings.channel"],
            [() => store.startRegionStatistics(1, CLOSED_REGION, {stokes: "RR"}), "settings.stokes"],
            [() => store.startSpectralProfile(1, CLOSED_REGION, {channels: {min: 0, max: 9}}), "settings.channels"],
            [() => store.startSpectralProfile(1, CLOSED_REGION, {channels: {min: 0, max: 1}, spectralRange: {min: 0, max: 1}}), undefined],
            [() => store.startSpectralProfile(1, CLOSED_REGION, {statistic: "Size"}), "settings.statistic"],
            [() => store.startHistogram(1, CLOSED_REGION, {bounds: [2, 1]}), "settings.bounds"],
            [() => store.startImageFitting(1, RegionId.IMAGE, {components: [{} as never]}), "settings.components[0]"],
            [() => store.startImageFitting(1, RegionId.IMAGE, {}), undefined],
            [() => store.startLineSearch({frequencyMin: 1, frequencyMax: 1e6}), "settings.frequencyMax"],
            [() => store.smoothProfile(profile, {method: "hanning", hanningSize: 4}), "settings.hanningSize"],
            [() => store.fitProfile({x: [1, NaN, 3], y: [1, 2, 3]}, {autoDetect: true}), "profile.x"],
            [() => store.fitProfile(profile, {components: [{center: 1, amplitude: 1, fwhm: "wide" as never}]}), "settings.components[0].fwhm"],
            [() => store.getJob(3), undefined]
        ];
        const {methods} = store.describe();
        const names = new Set(Object.values(methods).flatMap(({params}) => params));
        calls.forEach(([call, parameter]) => {
            const error = errorOf(call);
            expect([error.message, error.parameter]).toEqual([error.message, parameter]);
            if (parameter) {
                expect(names).toContain(parameter.split(/[.[]/)[0]);
            }
        });
        runInAction(() => (state.isLoadingWorkspace = true));
        expect(errorOf(() => store.startRegionStatistics(1, CLOSED_REGION, {channel: 4})).parameter).toBeUndefined();
    });

    describe("statistics jobs", () => {
        test("ask for one plane that the image does not show, and give the values with their units", async () => {
            const {store, appStore, frame, sent, answer} = createSession();
            const state = await store.startRegionStatistics(1, CLOSED_REGION, {channel: 1, stokes: "Q"});
            const shape = {regionType: RegionType.RECTANGLE, controlPoints: RECTANGLE_POINTS, rotation: 0, fileId: 1};
            expect(state).toMatchObject({kind: "regionStatistics", status: "running", progress: 0, result: null, settings: {fileId: 1, regionId: CLOSED_REGION, channel: 1, stokes: "Q", quantiles: false, shape}});
            expect(sent()).toEqual([{plane: {fileId: 1, channel: 1, stokes: {index: 1}}, region: {regionType: RegionType.RECTANGLE, controlPoints: RECTANGLE_POINTS, rotationDegrees: 0}, statistics: {}}]);

            answer(1, {statistics: STATISTICS});
            await settle();
            const done = store.getJob(state.id);
            expect(done).toMatchObject({status: "done", progress: 1, error: null, reason: null, code: null, notes: []});
            const result = done.result as RegionStatisticsResult;
            expect(result).toMatchObject({fileId: 1, regionId: CLOSED_REGION, channel: 1, stokes: "Q", values: {NumPixels: 2, NanCount: 1, Sum: 8, Mean: 4, FluxDensity: 4, Extrema: 5}});
            expect(result.units).toMatchObject({NumPixels: "pixel(s)", Mean: "Jy/beam", SumSq: "(Jy/beam)^2", FluxDensity: "Jy"});
            expect(result.values).not.toHaveProperty("Median");
            expect(JSON.parse(JSON.stringify(done))).toEqual(done);
            // The widgets and the image stay as they are.
            expect(appStore.regionStats.size).toBe(0);
            expect(frame.chosen.channel).toBe(2);
        });

        test("take the quantiles too when the script asks for them", async () => {
            const {store, sent, answer} = createSession();
            const {id} = await store.startRegionStatistics(1, RegionId.IMAGE, {quantiles: true});
            expect(sent()).toMatchObject([{statistics: {}}, {quantiles: {}}]);
            expect(sent()[0].region).toBeUndefined();
            answer(1, {statistics: STATISTICS});
            await settle();
            expect(store.getJob(id).status).toBe("running");
            answer(2, {quantiles: {median: 4, q1: 3, q3: 5, mad: 1}});
            await settle();
            expect(store.getJob(id).result).toMatchObject({values: {Mean: 4, Median: 4, Quartile: 2, MedAbsDevMed: 1}});
        });

        test("give the mean of the components for a computed polarization, and null for an area without values", async () => {
            const {store, sent, answer} = createSession();
            const {id} = await store.startRegionStatistics(1, CLOSED_REGION, {stokes: "Pangle"});
            expect(sent()[0].plane?.stokes).toEqual({computed: Polarizations.Pangle});
            answer(1, {statistics: {...STATISTICS, polarizationOfMeans: 30}});
            await settle();
            expect(store.getJob(id).result).toMatchObject({stokes: "Pangle", values: {Mean: 30, MeanOfComponents: 30}, units: {Mean: "degree"}});

            const empty = await store.startRegionStatistics(1, CLOSED_REGION);
            answer(2, {statistics: {validPixelCount: 0, regionPixelCount: 3}});
            await settle();
            expect(store.getJob(empty.id).result).toMatchObject({values: {NumPixels: 0, NanCount: 3, Mean: null, Max: null}});
        });

        test("use a shape without a region of the session", async () => {
            const {store, sent} = createSession();
            const shape = {regionType: RegionType.ELLIPSE, controlPoints: RECTANGLE_POINTS};
            const state = await store.startRegionStatistics(1, null, {shape});
            expect(sent()[0].region).toEqual({regionType: RegionType.ELLIPSE, controlPoints: RECTANGLE_POINTS, rotationDegrees: 0});
            expect(state.settings).toMatchObject({regionId: null, shape: {...shape, rotation: 0, fileId: 1}});
            const given = {code: ErrorCode.ERROR_INVALID_REQUEST, reason: "invalid_settings"};
            expect(errorOf(() => store.startRegionStatistics(1, CLOSED_REGION, {shape}))).toMatchObject(given);
            expect(errorOf(() => store.startRegionStatistics(1, null, {shape: {...shape, controlPoints: [{x: 1, y: 1}]}}))).toMatchObject(given);
            expect(errorOf(() => store.startRegionStatistics(1, null, {shape: {regionType: RegionType.LINE, controlPoints: LINE_POINTS}}))).toMatchObject(given);
            expect(errorOf(() => store.startRegionStatistics(1, null))).toMatchObject({reason: "unsupported_region"});
        });

        test("use the shape of an annulus, and refuse one whose axes do not fit", async () => {
            const {store, sent} = createSession();
            const shapeWith = (inner: object[]) => ({regionType: RegionType.ANNULUS, controlPoints: [{x: 5, y: 5}, {x: 2, y: 4}, ...inner] as {x: number; y: number}[]});
            const shape = shapeWith([{x: 1, y: 2}]);
            await store.startRegionStatistics(1, null, {shape});
            expect(sent()[0].region).toEqual({...shape, rotationDegrees: 0});
            for (const inner of [[], [{x: 2, y: 4}], [{x: 1, y: 1}]]) {
                expect(errorOf(() => store.startRegionStatistics(1, null, {shape: shapeWith(inner)}))).toMatchObject({reason: "invalid_settings", parameter: "settings.shape"});
            }
        });

        test("take a result that is known without a request, and return it within the wait", async () => {
            const {store, answer, sent} = createSession();
            const first = store.startRegionStatistics(1, CLOSED_REGION, {}, {waitMs: 1000});
            answer(1, {statistics: STATISTICS});
            expect(await first).toMatchObject({status: "done", result: {values: {Mean: 4}}});
            expect(await store.startRegionStatistics(1, CLOSED_REGION, {}, {waitMs: 1000})).toMatchObject({status: "done", result: {values: {Mean: 4}}});
            expect(sent()).toHaveLength(1);
        });

        test("wait for the pixels of a new time, and do not give the known value of the old one", async () => {
            const {store, appStore, frame, answer, sent} = createSession();
            const first = store.startRegionStatistics(1, CLOSED_REGION, {}, {waitMs: 1000});
            answer(1, {statistics: STATISTICS});
            expect(await first).toMatchObject({result: {axisIndices: {time: 0}}});

            rs.spyOn(appStore.regionAnalyses as never, "refresh").mockImplementation(() => {});
            let arrive = () => {};
            frame.pixelChanges.choose({axisPositions: new Map([[2, 2]])});
            const moved = frame.pixelChanges.send("axisPositions", {
                isAvailable: () => true,
                send: () => new Promise(resolve => (arrive = () => resolve({}))),
                // The widgets are not part of this test.
                show: () => appStore.regionAnalyses.changePixels(frame as never)
            });
            const second = store.startRegionStatistics(1, CLOSED_REGION, {}, {waitMs: 1000});
            await settle();
            expect(sent()).toHaveLength(1);
            arrive();
            await moved;
            await settle();
            expect(sent()).toHaveLength(2);
            answer(2, {statistics: {...STATISTICS, sum: 80}});
            expect(await second).toMatchObject({status: "done", result: {values: {Sum: 80}, axisIndices: {time: 2}}});
        });

        test("wait for a mask that is being set, and say which mask the image has", async () => {
            const {store, frame, answer, sent} = createSession();
            const pixels = {masks: [{stokes: 0, min: 5, isInsideHidden: false}]};
            frame.pixelChanges.choose(pixels);
            const job = store.startRegionStatistics(1, CLOSED_REGION, {}, {waitMs: 1000});
            await settle();
            expect(sent()).toHaveLength(0);
            frame.pixelChanges.confirm(pixels);
            await settle();
            answer(1, {statistics: STATISTICS});
            expect(await job).toMatchObject({status: "done", result: {masks: [{min: 5, max: null, hides: "outside"}], shape: {controlPoints: RECTANGLE_POINTS}}});
        });

        test("go on when the user changes the region or the channel", async () => {
            const {store, regions, frame, answer} = createSession();
            const {id} = await store.startRegionStatistics(1, CLOSED_REGION);
            regions.delete(CLOSED_REGION);
            runInAction(() => (frame.chosen = {...frame.chosen, channel: 0}));
            answer(1, {statistics: STATISTICS});
            await settle();
            expect(store.getJob(id)).toMatchObject({status: "done", result: {channel: 2}});
        });
    });

    describe("the end of a job", () => {
        test("has the code of the backend after a failure", async () => {
            const {store, answer} = createSession();
            const {id} = await store.startRegionStatistics(1, CLOSED_REGION);
            answer(1, {outcome: {code: ErrorCode.ERROR_OUT_OF_MEMORY, message: "There is not enough memory."}});
            await settle();
            expect(store.getJob(id)).toMatchObject({status: "failed", error: "There is not enough memory", reason: "request_failed", code: "ERROR_OUT_OF_MEMORY"});
        });

        test("tells a closed image, a workspace and a lost connection apart, and stops the request", async () => {
            const cases = [
                ["image_closed", (state: ReturnType<typeof createSession>["state"]) => state.frames.splice(0, 1)],
                ["workspace_loaded", (state: ReturnType<typeof createSession>["state"]) => (state.isLoadingWorkspace = true)],
                ["connection_lost", (state: ReturnType<typeof createSession>["state"]) => (state.connectionStatus = ConnectionStatus.CLOSED)]
            ] as const;
            for (const [code, change] of cases) {
                const {store, state} = createSession();
                const {id} = await store.startRegionStatistics(1, CLOSED_REGION);
                runInAction(() => change(state));
                expect(store.getJob(id)).toMatchObject({status: "failed", reason: code, code: "ERROR_CANCELLED", progress: 0});
            }
        });

        test("stops the request when the script cancels, and ignores a late answer", async () => {
            const {store, backendService, answer} = createSession();
            const {id} = await store.startRegionStatistics(1, CLOSED_REGION);
            expect(errorOf(() => store.deleteJob(id))).toMatchObject({reason: "job_running"});
            store.cancelJob(id);
            expect(backendService.cancelRequest).toHaveBeenCalledWith(1);
            answer(1, {statistics: STATISTICS});
            await settle();
            expect(store.getJob(id)).toMatchObject({status: "cancelled", code: "ERROR_CANCELLED", result: null});
            expect(store.listJobs()).toEqual([{id, kind: "regionStatistics", status: "cancelled", progress: 0}]);
            store.deleteJob(id);
            expect(store.listJobs()).toEqual([]);
        });

        test("keeps at most 100 ended jobs that were read, and says that the others are gone", async () => {
            const {store} = createSession();
            for (let i = 0; i < 103; i++) {
                const {id} = await store.startRegionStatistics(1, CLOSED_REGION);
                store.cancelJob(id);
            }
            await settle();
            // Nobody has read the end of them.
            expect(store.listJobs()).toHaveLength(103);
            for (let id = 1; id <= 103; id++) {
                expect(store.getJob(id).status).toBe("cancelled");
            }
            expect(store.listJobs()).toHaveLength(100);
            expect(store.listJobs()[0].id).toBe(4);
            expect(errorOf(() => store.getJob(3))).toMatchObject({reason: "job_expired"});
            expect(errorOf(() => store.getJob(999))).toMatchObject({reason: "unknown_job"});
        });

        test("keeps at most 1000 ended jobs that were not read, also when no other job starts", async () => {
            const {store} = createSession();
            const jobs = await Promise.all(Array.from({length: 1002}, () => store.startRegionStatistics(1, CLOSED_REGION)));
            jobs.forEach(({id}) => store.cancelJob(id));
            await settle();
            expect(store.listJobs()).toHaveLength(1000);
        });
    });

    describe("spectral profile jobs", () => {
        const spectrum = (sums: number[]) => ({
            regionPixelCount: 2,
            validPixelCountsFp64: doubles(...sums.map(() => 2)),
            sumsFp64: doubles(...sums),
            squaresFp64: doubles(...sums.map(() => 0)),
            minsFp32: floats(...sums),
            maxsFp32: floats(...sums)
        });

        test("ask for the channels that the script wants, and give their spectral values", async () => {
            const {store, sent, answer, frame} = createSession();
            const {id} = await store.startSpectralProfile(1, CLOSED_REGION, {channels: {min: 3, max: 1}});
            expect(sent()[0].spectrum?.channels).toEqual({min: 1, max: 3});
            // The user chooses other spectral settings before the answer comes.
            Object.assign(frame, {spectralUnitStr: "GHz", channelValues: [1, 2, 3, 4], headerUnit: "K"});
            answer(1, {progress: 0.4});
            expect(store.getJob(id).progress).toBeCloseTo(0.4);
            answer(1, {spectrum: spectrum([2, 4, 6])});
            await settle();
            const result = store.getJob(id).result as SpectralProfileResult;
            expect(result).toEqual({
                fileId: 1,
                regionId: CLOSED_REGION,
                statistic: "Mean",
                stokes: "I",
                channels: [1, 2, 3],
                x: [101, null, 103],
                xUnit: "km/s",
                xType: "VRAD",
                xSystem: "LSRK",
                y: [1, 2, 3],
                yUnit: "Jy/beam",
                axisIndices: {time: 0},
                masks: [],
                shape: {regionType: RegionType.RECTANGLE, controlPoints: RECTANGLE_POINTS, rotation: 0, fileId: 1},
                restFrequencyHz: 1.4e9
            });
        });

        test("take a part of a complete spectrum without a request, but not the reverse", async () => {
            const {store, sent, answer} = createSession();
            void store.startSpectralProfile(1, CLOSED_REGION, {channels: {min: 0, max: 1}});
            answer(1, {spectrum: spectrum([2, 4])});
            void store.startSpectralProfile(1, CLOSED_REGION);
            expect(sent()).toHaveLength(2);
            expect(sent()[1].spectrum).not.toHaveProperty("channels");
            answer(2, {spectrum: spectrum([2, 4, 6, 8])});
            const part = await store.startSpectralProfile(1, CLOSED_REGION, {statistic: "Sum", channels: {min: 2, max: 3}}, {waitMs: 1000});
            expect(sent()).toHaveLength(2);
            expect(part).toMatchObject({status: "done", result: {channels: [2, 3], y: [6, 8]}});
        });

        test("ask for quantiles apart from the other statistics", async () => {
            const {store, sent, answer} = createSession();
            const {id} = await store.startSpectralProfile(1, CLOSED_REGION, {statistic: "Median"});
            expect(sent()[0].quantileSpectrum).toBeDefined();
            const values = doubles(1, 2, 3, NaN);
            answer(1, {quantileSpectrum: {mediansFp64: values, q1Fp64: values, q3Fp64: values, madsFp64: values}});
            await settle();
            expect(store.getJob(id).result).toMatchObject({y: [1, 2, 3, null]});
        });

        test("give only the value for a point, and refuse an image with one channel", async () => {
            const {store, frame, answer} = createSession();
            const {id} = await store.startSpectralProfile(1, POINT_REGION);
            answer(1, {spectrum: {regionPixelCount: 1, valuesFp32: floats(1, NaN, 3, 4)}});
            await settle();
            expect(store.getJob(id).result).toMatchObject({statistic: "Sum", y: [1, null, 3, 4]});
            expect(errorOf(() => store.startSpectralProfile(1, POINT_REGION, {statistic: "Mean"}))).toMatchObject({reason: "invalid_settings"});
            expect(errorOf(() => store.startSpectralProfile(1, CLOSED_REGION, {statistic: "MeanOfComponents"}))).toMatchObject({reason: "invalid_settings"});
            runInAction(() => (frame.numChannels = 1));
            expect(errorOf(() => store.startSpectralProfile(1, POINT_REGION))).toMatchObject({code: ErrorCode.ERROR_UNSUPPORTED, reason: "not_a_cube"});
        });
    });

    test("spatial profile jobs give the values along a line, with the width of the region", async () => {
        const {store, sent, answer} = createSession();
        const {id} = await store.startSpatialProfile(1, LINE_REGION, {channel: 3});
        expect(sent()[0]).toMatchObject({plane: {channel: 3}, region: {regionType: RegionType.LINE}, point: {profiles: [{coordinate: "", mip: 1, width: 5}]}});
        const lineAxis = {axisType: CARTA.ProfileAxisType.Offset, crpix: 1, cdelt: 0.5, unit: "arcsec"};
        answer(1, {point: {value: NaN, profiles: [{start: 0, end: 3, rawValuesFp32: floats(1, NaN, 3), coordinate: "", lineAxis}]}});
        await settle();
        const result = store.getJob(id).result as SpatialProfileResult;
        expect(result).toEqual({
            fileId: 1,
            regionId: LINE_REGION,
            channel: 3,
            stokes: "I",
            x: [-0.5, 0, 0.5],
            xUnit: "arcsec",
            xType: "Offset",
            y: [1, null, 3],
            yUnit: "Jy/beam",
            width: 5,
            axisIndices: {time: 0},
            masks: [],
            shape: {regionType: RegionType.LINE, controlPoints: LINE_POINTS, rotation: 0, fileId: 1}
        });
        expect(errorOf(() => store.startSpatialProfile(1, CLOSED_REGION))).toMatchObject({reason: "unsupported_region"});
        expect(errorOf(() => store.startSpatialProfile(1, LINE_REGION, {width: 21}))).toMatchObject({reason: "invalid_settings"});
    });

    test("histogram jobs give the bins of a region in one channel", async () => {
        const {store, sent, answer} = createSession();
        const {id} = await store.startHistogram(1, CLOSED_REGION, {bins: 2, bounds: [0, 4]});
        expect(sent()[0].histogram).toEqual({numBins: 2, bounds: {min: 0, max: 4}});
        answer(1, {histogram: {binWidth: 2, firstBinCenter: 1, bins: [3, 4], statistics: STATISTICS}});
        await settle();
        const result = store.getJob(id).result as HistogramResult;
        expect(result).toEqual({
            fileId: 1,
            regionId: CLOSED_REGION,
            channel: 2,
            stokes: "I",
            binWidth: 2,
            firstBinCenter: 1,
            bins: [3, 4],
            mean: 4,
            stdDev: Math.SQRT2,
            unit: "Jy/beam",
            axisIndices: {time: 0},
            masks: [],
            shape: {regionType: RegionType.RECTANGLE, controlPoints: RECTANGLE_POINTS, rotation: 0, fileId: 1}
        });
        expect(errorOf(() => store.startHistogram(1, POINT_REGION))).toMatchObject({reason: "unsupported_region"});
        expect(errorOf(() => store.startHistogram(1, CLOSED_REGION, {bounds: [4, 0]}))).toMatchObject({reason: "invalid_settings"});
        expect(errorOf(() => store.startHistogram(1, CLOSED_REGION, {bins: 0}))).toMatchObject({reason: "invalid_settings"});
    });

    describe("image fitting jobs", () => {
        const component = {center: {x: 5, y: 6}, amp: 2, fwhm: {x: 3, y: 3}, pa: 0};
        const ack = {
            outcome: {notes: ["The beam is not known."]},
            initialValues: [component],
            resultValues: [component],
            resultErrors: [component],
            integratedFluxValues: [7],
            integratedFluxErrors: [1],
            integratedFluxUnit: "mJy",
            offsetValue: 0.5,
            log: "log"
        };

        test("give the initial values that were used, the unit of the flux, the notes and the plane", async () => {
            const {store, appStore, fits, progressStream} = createSession();
            const {id, settings} = await store.startImageFitting(1, CLOSED_REGION, {count: 2, channel: 1, stokes: "Q", createModelImage: true});
            expect(store.hasRunningImageJobs()).toBe(true);
            expect(settings).toMatchObject({channel: 1, stokes: "Q", shape: {regionType: RegionType.RECTANGLE}, solver: "Cholesky", offsetFixed: true, components: [{amplitude: null}, {amplitude: null}]});
            expect(fits[0].message).toMatchObject({plane: {fileId: 1, channel: 1, stokes: {index: 1}}, region: {regionType: RegionType.RECTANGLE}, modelFileId: 20});
            progressStream.next({request: {}, progress: {progress: 0.9}});
            expect(store.getJob(id).progress).toBe(0);
            progressStream.next({request: fits[0].message, progress: {progress: 0.3}});
            expect(store.getJob(id).progress).toBe(0.3);

            fits[0].resolve({...ack, modelImage: {fileId: 20}});
            await settle();
            const state = store.getJob(id);
            const notes = ["The beam is not known.", "The fit has 1 component(s) instead of 2."];
            expect(state).toMatchObject({status: "done", notes});
            const result = state.result as ImageFittingResult;
            expect(result).toMatchObject({
                channel: 1,
                stokes: "Q",
                initialValues: [{center: {x: 5, y: 6}, amplitude: 2, angle: 0}],
                integratedFlux: [{value: 7, error: 1, unit: "mJy"}],
                modelImage: 20,
                residualImage: null,
                message: notes.join(" "),
                log: "log"
            });
            expect(result.components[0].values).toMatchObject({amplitude: 2, angle: 0, centerWorld: null, fwhmArcsec: null, pa: null});
            expect(result).toMatchObject({masks: [], worldSystem: null});
            // The next fit of the dialog does not close the image, and the active image stays.
            expect(appStore.addFittingImages.mock.calls[0][4]).toBe(false);
            expect(appStore.setActiveImageById).toHaveBeenCalledWith(ImageType.FRAME, 1);
            expect(store.hasRunningImageJobs()).toBe(false);
        });

        test("cancel only their own request, and close images that still come", async () => {
            const {store, backendService, appStore, fits} = createSession();
            const {id} = await store.startImageFitting(1, RegionId.IMAGE, {count: 1, createResidualImage: true});
            store.cancelJob(id);
            const isMeant = backendService.cancelMessages.mock.calls[0][0];
            expect(isMeant(fits[0].message)).toBe(true);
            expect(isMeant({...fits[0].message})).toBe(false);
            fits[0].resolve({...ack, residualImage: {fileId: 20}});
            await settle();
            expect(backendService.closeFile).toHaveBeenCalledWith(20);
            expect(appStore.addFittingImages).not.toHaveBeenCalled();
            expect(store.getJob(id).status).toBe("cancelled");
        });

        test("report the error of the backend, and refuse settings that are not valid", async () => {
            const {store, appStore, frame, fits} = createSession();
            const {id} = await store.startImageFitting(1, CLOSED_REGION, {count: 1});
            expect(errorOf(() => store.startImageFitting(1, CLOSED_REGION, {count: 1}))).toMatchObject({reason: "image_busy"});
            fits[0].reject(new RequestError("The fit did not converge.", ErrorCode.ERROR_UNSUPPORTED));
            await settle();
            expect(store.getJob(id)).toMatchObject({status: "failed", error: "The fit did not converge", code: "ERROR_UNSUPPORTED"});
            expect(errorOf(() => store.startImageFitting(1, CLOSED_REGION, {}))).toMatchObject({reason: "invalid_settings"});
            expect(errorOf(() => store.startImageFitting(1, CLOSED_REGION, {count: 1, solver: "toString"}))).toMatchObject({reason: "invalid_settings"});
            expect(errorOf(() => store.startImageFitting(1, TEXT_REGION, {count: 1}))).toMatchObject({reason: "unsupported_region"});
            Object.assign(appStore.imageFittingStore, {isFitting: true, effectiveFrame: frame});
            expect(errorOf(() => store.startImageFitting(1, CLOSED_REGION, {count: 1}))).toMatchObject({reason: "image_busy"});
        });
    });

    test("an image that is closed cannot become the active one", () => {
        const setActiveImageById = rs.fn();
        const images = [{type: ImageType.FRAME, id: 4}];
        const imageViewConfigStore = {getImageListIndex: (type: ImageType, id: number) => images.findIndex(image => image.type === type && image.id === id), getImage: (index: number) => images[index] ?? null};
        const store = new ScriptingStore({imageViewConfigStore, setActiveImageById} as unknown as AppStore);
        store.makeActive(ImageType.FRAME, 4);
        expect(setActiveImageById).toHaveBeenCalledWith(ImageType.FRAME, 4);
        expect(() => store.makeActive(ImageType.FRAME, 5)).toThrow(expect.objectContaining({reason: "image_not_open"}));
        expect(() => store.makeActive(ImageType.COLOR_BLENDING, 4)).toThrow("No color blending with the ID 4 is open");
        expect(setActiveImageById).toHaveBeenCalledTimes(1);
    });

    describe("alerts and drawing", () => {
        test("return the alerts and toasts since the last call, and since a given ID", () => {
            const {store} = createSession();
            const log = NoticeLog.Instance;
            store.alerts();
            log.add("toast", "error", "Tile request failed");
            log.add("alert", "warning", "Region outside the image");
            const first = store.alerts();
            expect(first.notices.map(notice => notice.text)).toEqual(["Tile request failed", "Region outside the image"]);
            expect(store.alerts().notices).toEqual([]);
            expect(store.alerts({afterId: first.lastId - 1}).notices.map(notice => notice.text)).toEqual(["Region outside the image"]);
        });

        test("turn alert dialogs off and on", () => {
            const {store} = createSession();
            store.setAlertsShown(false);
            expect(NoticeLog.Instance.areAlertsShown).toBe(false);
            store.setAlertsShown(true);
            expect(NoticeLog.Instance.areAlertsShown).toBe(true);
        });

        test("are shown again when a script that hides them is gone, ends the hiding, or is stopped", () => {
            const {store} = createSession();
            const log = NoticeLog.Instance;
            const now = rs.spyOn(performance, "now").mockReturnValue(0);
            store.setAlertsShown(false, "a");
            store.setAlertsShown(false, "b");
            store.setAlertsShown(true, "a");
            expect(log.areAlertsShown).toBe(false);
            now.mockReturnValue(50000);
            store.keepAlertsHidden("b");
            now.mockReturnValue(100000);
            expect(log.areAlertsShown).toBe(false);
            // No sign of the script for a minute
            now.mockReturnValue(110001);
            expect(log.areAlertsShown).toBe(true);

            store.setAlertsShown(false, "b");
            store.connection.stop();
            expect(log.areAlertsShown).toBe(true);
        });

        test("end the wait for the drawing when the user stops the scripts", async () => {
            const {store, appStore} = createSession();
            Object.assign(appStore, {waitForImageData: (_timeoutMs: number, signal: AbortSignal) => new Promise(resolve => signal.addEventListener("abort", () => resolve([])))});
            const waiting = store.waitForDrawn();
            store.connection.stop();
            await expect(waiting).rejects.toMatchObject({reason: "stopped_by_user"});
            expect(store.connection.stopSignal.aborted).toBe(true);
            store.connection.allow();
            expect(store.connection.stopSignal.aborted).toBe(false);
        });

        test("report what the view still waits for when the wait times out", async () => {
            const {store, appStore} = createSession();
            const waitForImageData = rs.fn(async (_timeoutMs: number) => ["tiles"]);
            Object.assign(appStore, {waitForImageData});
            expect(await store.waitForDrawn({timeoutMs: 20})).toEqual({isComplete: false, pending: ["tiles"]});
            expect(waitForImageData).toHaveBeenCalledWith(20, expect.any(AbortSignal));
            waitForImageData.mockResolvedValue([]);
            expect(await store.waitForDrawn()).toEqual({isComplete: true, pending: []});
            expect(waitForImageData).toHaveBeenLastCalledWith(60000, expect.any(AbortSignal));
        });

        test("describe lists every method of the interface", () => {
            const {store} = createSession();
            const methods = Object.entries(store).filter(([, value]) => typeof value === "function");
            expect(Object.keys(store.describe().methods).sort()).toEqual(methods.map(([name]) => name).sort());
        });
    });

    describe("workspaces", () => {
        function createWorkspaceSession() {
            const session = createSession();
            const stored = new Map<string, unknown>([["figure", {name: "figure", files: []}]]);
            const loads: {resolve: (isLoaded: boolean) => void}[] = [];
            const workspaceState = {isReadOnly: false, blocker: undefined as string | undefined, isLoading: false, lastLoad: undefined as unknown};
            const apiService = {
                getWorkspaceList: rs.fn(async () => [{name: "figure", date: 5, extra: 1}]),
                getWorkspace: rs.fn(async (name: string) => stored.get(name)),
                setWorkspace: rs.fn(async (name: string, workspace: object) => ({...workspace, name})),
                clearWorkspace: rs.fn(async (name: string) => stored.delete(name))
            };
            // Define the properties, because the session already has getters for some of them.
            const workspaceProperties = {
                apiService,
                get isWorkspaceStorageReadOnly() {
                    return workspaceState.isReadOnly;
                },
                get workspaceCaptureBlocker() {
                    return workspaceState.blocker;
                },
                get isLoadingWorkspace() {
                    return workspaceState.isLoading;
                },
                get lastWorkspaceLoad() {
                    return workspaceState.lastLoad;
                },
                captureWorkspace: rs.fn(async () => ({workspace: {files: []}, issues: [{kind: "catalog", subject: "a.vot", message: "Catalog a.vot is left out.", hint: "Wait for it."}]})),
                setActiveWorkspace: rs.fn(),
                cancelLoadingWorkspace: rs.fn(),
                loadWorkspace: rs.fn(() => {
                    WorkspaceRestorer.claimGeneration();
                    workspaceState.isLoading = true;
                    return new Promise<boolean>(resolve => loads.push({resolve}));
                })
            };
            Object.defineProperties(session.appStore, Object.getOwnPropertyDescriptors(workspaceProperties));
            return {...session, apiService, workspaceState, loads};
        }

        test("are saved, listed and deleted, with the issues of the save", async () => {
            const {store, apiService, appStore} = createWorkspaceSession();
            expect(await store.listWorkspaces()).toEqual([{name: "figure", date: 5}]);
            expect(await store.saveWorkspace("  figure 2 ")).toEqual({
                name: "figure 2",
                issues: [{kind: "catalog", subject: "a.vot", message: "Catalog a.vot is left out.", hint: "Wait for it.", outcome: null, reason: null}]
            });
            expect(apiService.setWorkspace).toHaveBeenCalledWith("figure 2", {files: []}, false);
            // Another window saves the name after the list was read.
            apiService.setWorkspace.mockRejectedValueOnce(new WorkspaceExistsError("figure 3"));
            await expect(store.saveWorkspace("figure 3")).rejects.toMatchObject({reason: "workspace_exists", parameter: "name"});
            expect((appStore as unknown as {setActiveWorkspace: ReturnType<typeof rs.fn>}).setActiveWorkspace).toHaveBeenCalled();
            apiService.setWorkspace.mockClear();
            await expect(store.saveWorkspace("figure")).rejects.toMatchObject({reason: "workspace_exists", parameter: "name"});
            expect(apiService.setWorkspace).not.toHaveBeenCalled();
            await store.saveWorkspace("figure", {canOverwrite: true});
            expect(apiService.setWorkspace.mock.calls).toEqual([["figure", {files: []}, true]]);
            await store.deleteWorkspace("figure");
            apiService.getWorkspaceList.mockResolvedValue([]);
            await expect(store.deleteWorkspace("figure")).rejects.toMatchObject({reason: "workspace_not_found"});
            apiService.getWorkspaceList.mockResolvedValue([{name: "figure", date: 5, extra: 1}]);
            await expect(store.deleteWorkspace("figure")).rejects.toMatchObject({reason: "storage_failed"});
        });

        test("are shared only when a server keeps them, and the link opens them", async () => {
            const {store, apiService} = createWorkspaceSession();
            const getSharedWorkspaceKey = rs.fn(async (id: string): Promise<string | undefined> => `key-${id}`);
            Object.assign(apiService, {getSharedWorkspaceKey});
            const isOnServer = rs.spyOn(ApiService, "isUserDataOnServer", "get").mockReturnValue(false);
            await expect(store.shareWorkspace("figure")).rejects.toMatchObject({reason: "sharing_unavailable"});
            isOnServer.mockReturnValue(true);
            apiService.getWorkspaceList.mockResolvedValue([{name: "figure", id: "a1", date: 5}] as never);
            const {name, url} = await store.shareWorkspace(" figure ");
            expect(name).toBe("figure");
            expect(url).toBe(`${window.location.href.split("?")[0]}?key=key-a1`);
            await expect(store.shareWorkspace("x")).rejects.toMatchObject({reason: "workspace_not_found", parameter: "name"});
            getSharedWorkspaceKey.mockResolvedValue(undefined);
            await expect(store.shareWorkspace("figure")).rejects.toMatchObject({reason: "sharing_unavailable"});
            isOnServer.mockRestore();
        });

        test("refuse bad names, read-only storage and a session that the GUI would not save", async () => {
            const {store, workspaceState, apiService} = createWorkspaceSession();
            await expect(store.saveWorkspace(" ")).rejects.toMatchObject({reason: "invalid_name"});
            await expect(store.saveWorkspace("a/b")).rejects.toMatchObject({reason: "invalid_name"});
            workspaceState.blocker = "Cannot save workspace while an animation is playing. Please stop it first.";
            await expect(store.saveWorkspace("x")).rejects.toMatchObject({reason: "save_blocked"});
            await expect(store.exportWorkspace()).rejects.toMatchObject({reason: "save_blocked"});
            workspaceState.blocker = undefined;
            workspaceState.isReadOnly = true;
            await expect(store.saveWorkspace("x")).rejects.toMatchObject({reason: "read_only"});
            await expect(store.deleteWorkspace("x")).rejects.toMatchObject({reason: "read_only"});
            // An export stores nothing, so it works in read-only mode.
            expect((await store.exportWorkspace()).workspace).toEqual({files: []});
            expect(apiService.setWorkspace).not.toHaveBeenCalled();
        });

        test("are loaded as a job that reports the items left out, one load at a time", async () => {
            const {store, workspaceState, loads, appStore} = createWorkspaceSession();
            await expect(store.startLoadWorkspace("missing")).rejects.toMatchObject({reason: "workspace_not_found"});
            const state = await store.startLoadWorkspace("figure", {checkWindowSize: true});
            expect(state).toEqual(expect.objectContaining({kind: "workspaceLoad", status: "running", settings: {name: "figure", isImport: false, checkWindowSize: true}}));
            expect((appStore as unknown as {loadWorkspace: ReturnType<typeof rs.fn>}).loadWorkspace).toHaveBeenCalledWith("figure", false, {workspace: expect.anything()}, {checkWindowSize: true, isUnattended: true});
            await expect(store.startLoadWorkspace("figure")).rejects.toMatchObject({reason: "workspace_loading"});

            workspaceState.lastLoad = {report: {name: "figure", issues: [{kind: "image", subject: "cube.fits", message: "Skipped the image cube.fits.", outcome: "skipped", reason: "not found"}]}};
            workspaceState.isLoading = false;
            loads[0].resolve(true);
            await settle();
            expect(store.getJob(state.id)).toEqual(
                expect.objectContaining({
                    status: "done",
                    result: {name: "figure", issues: [{kind: "image", subject: "cube.fits", message: "Skipped the image cube.fits.", hint: null, outcome: "skipped", reason: "not found"}], newerVersion: null}
                })
            );
        });

        test("report a load that fails or that another load replaces, and cancel a load", async () => {
            const {store, workspaceState, loads, appStore} = createWorkspaceSession();
            const failed = await store.startLoadWorkspace("figure");
            workspaceState.lastLoad = {error: 'Could not load workspace "figure"'};
            workspaceState.isLoading = false;
            loads[0].resolve(false);
            await settle();
            expect(store.getJob(failed.id)).toEqual(expect.objectContaining({status: "failed", reason: "request_failed", error: 'Could not load workspace "figure"'}));

            const replaced = await store.startLoadWorkspace("figure");
            workspaceState.lastLoad = undefined;
            workspaceState.isLoading = false;
            loads[1].resolve(false);
            await settle();
            expect(store.getJob(replaced.id)).toEqual(expect.objectContaining({status: "failed", reason: "workspace_loaded"}));

            const cancelled = await store.startLoadWorkspace("figure");
            store.cancelJob(cancelled.id);
            expect(store.getJob(cancelled.id).status).toBe("cancelled");
            expect((appStore as unknown as {cancelLoadingWorkspace: ReturnType<typeof rs.fn>}).cancelLoadingWorkspace).toHaveBeenCalledTimes(1);
        });

        test("do not cancel a newer load, such as one that the user started", async () => {
            const {store, appStore} = createWorkspaceSession();
            const job = await store.startLoadWorkspace("figure");
            WorkspaceRestorer.claimGeneration();

            store.cancelJob(job.id);

            expect(store.getJob(job.id).status).toBe("cancelled");
            expect((appStore as unknown as {cancelLoadingWorkspace: ReturnType<typeof rs.fn>}).cancelLoadingWorkspace).not.toHaveBeenCalled();
        });

        test("do not report the error of a newer load", async () => {
            const {store, workspaceState, loads} = createWorkspaceSession();
            const job = await store.startLoadWorkspace("figure");
            // A newer load starts and fails before this load returns.
            WorkspaceRestorer.claimGeneration();
            workspaceState.lastLoad = {error: 'Could not load workspace "other"'};
            workspaceState.isLoading = false;

            loads[0].resolve(false);
            await settle();

            expect(store.getJob(job.id)).toEqual(expect.objectContaining({status: "failed", reason: "workspace_loaded"}));
        });

        test("are imported with the same checks as a stored workspace, without a stored name", async () => {
            const {store, appStore} = createWorkspaceSession();
            const readWorkspace = rs.spyOn(ApiService, "readWorkspace");
            readWorkspace.mockReturnValueOnce(undefined);
            await expect(store.startImportWorkspace({version: "bad"})).rejects.toMatchObject({reason: "invalid_workspace"});
            // Load the models after the stores, as the app does.
            const models = await import("models");
            readWorkspace.mockImplementationOnce(() => {
                throw new models.NewerWorkspaceError(9);
            });
            await expect(store.startImportWorkspace({})).rejects.toMatchObject({reason: "newer_workspace"});
            readWorkspace.mockReturnValueOnce({name: "shared figure", files: []} as never);
            const state = await store.startImportWorkspace({name: "shared figure"});
            expect(state.settings).toEqual({name: "shared figure", isImport: true, checkWindowSize: false});
            expect((appStore as unknown as {loadWorkspace: ReturnType<typeof rs.fn>}).loadWorkspace).toHaveBeenCalledWith("shared figure", true, expect.anything(), expect.objectContaining({isUnattended: true}));
        });

        test("fail when the connection is lost", async () => {
            const {store, state: session} = createWorkspaceSession();
            const {id} = await store.startLoadWorkspace("figure");
            runInAction(() => (session.connectionStatus = ConnectionStatus.CLOSED));
            expect(store.getJob(id)).toMatchObject({status: "failed", reason: "connection_lost", code: "ERROR_CANCELLED"});
        });
    });

    describe("save jobs", () => {
        function createSaveSession() {
            const session = createSession();
            const saveFile = rs.fn(async (..._args: unknown[]): Promise<CARTA.SaveFileAck.$Properties> => ({success: true}));
            Object.assign(session.backendService, {saveFile});
            return {...session, saveFile};
        }

        test("save the image with the settings filled in, and return the path", async () => {
            const {store, saveFile} = createSaveSession();
            const job = await store.startSaveFile(1, {directory: "out/", filename: " cube.fits ", channels: [1, 3, 2], overwrite: true}, {waitMs: 1000});
            expect(saveFile).toHaveBeenCalledWith(1, "out/", "cube.fits", CARTA.FileType.FITS, undefined, [1, 3, 2], [], true, NaN, true, false, [], expect.any(Function));
            expect(job).toMatchObject({kind: "saveFile", status: "done", result: {fileId: 1, directory: "out/", filename: "cube.fits", path: "out/cube.fits"}});
        });

        test("cut out a region or a shape", async () => {
            const {store, saveFile} = createSaveSession();
            await store.startSaveFile(1, {directory: "", filename: "a", regionId: CLOSED_REGION});
            const rectangle = {regionType: RegionType.RECTANGLE, controlPoints: RECTANGLE_POINTS};
            const {settings} = await store.startSaveFile(1, {directory: "", filename: "b", shape: rectangle});
            const message = {regionType: RegionType.RECTANGLE, controlPoints: RECTANGLE_POINTS, rotationDegrees: 0, referenceFileId: 1};
            expect(saveFile.mock.calls.map(call => call[4])).toEqual([message, message]);
            expect(settings).toMatchObject({regionId: null, shape: {...rectangle, rotation: 0, fileId: 1}});
        });

        test("report an existing file, and the message of another refusal", async () => {
            const {store, saveFile} = createSaveSession();
            saveFile.mockRejectedValueOnce(new RequestError("Overwrite the image?", ErrorCode.ERROR_FILE_EXISTS));
            saveFile.mockRejectedValueOnce(new RequestError("Cannot save image: forbidden path.", ErrorCode.ERROR_NO_PERMISSION));
            const exists = await store.startSaveFile(1, {directory: "", filename: "cube.image"}, {waitMs: 1000});
            const forbidden = await store.startSaveFile(1, {directory: "..", filename: "cube.image"}, {waitMs: 1000});
            expect(exists).toMatchObject({status: "failed", reason: "file_exists", code: "ERROR_FILE_EXISTS"});
            expect(forbidden).toMatchObject({status: "failed", reason: "request_failed", code: "ERROR_NO_PERMISSION", error: "Cannot save image: forbidden path"});
        });

        test("refuse settings that are not valid, a nonlinear spectral axis and read-only mode", () => {
            const {store, frame, appStore} = createSaveSession();
            const reasonOf = (settings: object) => (errorOf(() => store.startSaveFile(1, {directory: "", filename: "a", ...settings})) as {reason: string}).reason;
            expect(errorOf(() => store.startSaveFile(1, undefined as never))).toMatchObject({reason: "invalid_settings"});
            expect([{filename: "a/b"}, {fileType: "HDF5"}, {fileType: "toString"}, {channels: [2, 9]}, {restFreq: -1}].map(reasonOf)).toEqual(Array(5).fill("invalid_settings"));
            expect(reasonOf({regionId: POINT_REGION})).toBe("unsupported_region");
            Object.assign(frame, {isSpectralAxisNonlinear: true});
            expect(reasonOf({})).toBe("unsupported_image");
            Object.assign(appStore, {isReadOnly: true});
            expect(reasonOf({})).toBe("read_only");
        });

        test("fail when the connection is lost, and stop only their own request when cancelled", async () => {
            const {store, state, saveFile, backendService} = createSaveSession();
            const message = {outputFileName: "b"};
            saveFile.mockImplementation((...args) => {
                (args[12] as (sent: object) => void)(message);
                return new Promise(() => {});
            });
            const lost = await store.startSaveFile(1, {directory: "", filename: "a"});
            runInAction(() => (state.connectionStatus = ConnectionStatus.CLOSED));
            expect(store.getJob(lost.id)).toMatchObject({status: "failed", reason: "connection_lost"});

            runInAction(() => (state.connectionStatus = ConnectionStatus.ACTIVE));
            const cancelled = await store.startSaveFile(1, {directory: "out", filename: "b"});
            store.cancelJob(cancelled.id);
            expect(store.getJob(cancelled.id).status).toBe("cancelled");
            const isMeant = backendService.cancelMessages.mock.lastCall![0];
            // Another save of the same file goes on.
            expect([isMeant(message), isMeant({...message})]).toEqual([true, false]);
        });
    });

    describe("line search jobs", () => {
        const speciesColumn = 0;
        const restFrequencyColumn = 1;
        const intensityColumn = 2;
        const lineListColumn = 3;

        function responseOf(numRows: number) {
            const column = (values: (i: number) => string) => ({dataType: CARTA.ColumnType.String, stringData: Array.from({length: numRows}, (_, i) => values(i))});
            return {
                headers: [
                    {name: "Species", dataType: CARTA.ColumnType.String, columnIndex: speciesColumn},
                    {name: "Rest Frequency", dataType: CARTA.ColumnType.Double, columnIndex: restFrequencyColumn},
                    {name: "CDMS/JPL Intensity", dataType: CARTA.ColumnType.Double, columnIndex: intensityColumn},
                    {name: "Linelist", dataType: CARTA.ColumnType.String, columnIndex: lineListColumn},
                    {name: "Shifted Frequency", dataType: CARTA.ColumnType.Double, columnIndex: 9}
                ],
                spectralLineData: {
                    [speciesColumn]: column(i => `CO v=${i}`),
                    [restFrequencyColumn]: column(i => `${230538 + i}`),
                    [intensityColumn]: column(i => (i === 0 ? "" : "-4.5")),
                    [lineListColumn]: column(() => "CDMS")
                },
                dataSize: numRows
            };
        }

        test("return the lines as rows with stable keys, units and numbers", async () => {
            const {store} = createSession();
            const query = rs.spyOn(SplatalogueService.Instance, "query").mockResolvedValue(responseOf(2));

            const job = await store.startLineSearch({frequencyMin: 230000, frequencyMax: 231000, intensityLimit: -5}, {waitMs: 1000});

            expect(query).toHaveBeenCalledWith(230000, 231000, -5, expect.any(AbortSignal));
            expect(job).toEqual(expect.objectContaining({kind: "lineSearch", status: "done", settings: {frequencyMin: 230000, frequencyMax: 231000, intensityLimit: -5, maxRows: 10000}}));
            expect(job.result).toEqual({
                columns: [
                    {key: "species", name: "Species", unit: "", type: "string"},
                    {key: "restFrequency", name: "Rest Frequency", unit: "MHz", type: "number"},
                    {key: "intensityCdmsJpl", name: "CDMS/JPL Intensity", unit: "log10(nm^2 MHz)", type: "number"},
                    {key: "lineList", name: "Linelist", unit: "", type: "string"}
                ],
                rows: [
                    {species: "CO v=0", restFrequency: 230538, intensityCdmsJpl: null, lineList: "CDMS"},
                    {species: "CO v=1", restFrequency: 230539, intensityCdmsJpl: -4.5, lineList: "CDMS"}
                ],
                numRows: 2,
                truncated: false
            });
            expect(JSON.parse(JSON.stringify(job))).toEqual(job);
        });

        test("search every intensity by default, and cut the rows at maxRows", async () => {
            const {store} = createSession();
            const query = rs.spyOn(SplatalogueService.Instance, "query").mockResolvedValue(responseOf(5));

            const job = await store.startLineSearch({frequencyMin: 1, frequencyMax: 2, maxRows: 3}, {waitMs: 1000});

            expect(query).toHaveBeenCalledWith(1, 2, undefined, expect.any(AbortSignal));
            expect(job.result).toEqual(expect.objectContaining({numRows: 3, truncated: true}));
            expect((job.result as {rows: unknown[]}).rows).toHaveLength(3);
        });

        test("report the message of a failed request, and abort the request when cancelled", async () => {
            const {store} = createSession();
            const query = rs.spyOn(SplatalogueService.Instance, "query").mockRejectedValueOnce(new Error("Request failed with status code 502"));
            const failed = await store.startLineSearch({frequencyMin: 1, frequencyMax: 2}, {waitMs: 1000});
            expect(failed).toEqual(expect.objectContaining({status: "failed", reason: "request_failed", error: "Splatalogue: Request failed with status code 502"}));

            let signal: AbortSignal | undefined;
            query.mockImplementationOnce((_min, _max, _limit, abortSignal) => {
                signal = abortSignal;
                return new Promise((_resolve, reject) => abortSignal?.addEventListener("abort", () => reject(new Error("canceled"))));
            });
            const running = await store.startLineSearch({frequencyMin: 1, frequencyMax: 2});
            store.cancelJob(running.id);
            await settle();
            expect(signal?.aborted).toBe(true);
            expect(store.getJob(running.id)).toEqual(expect.objectContaining({status: "cancelled", reason: null, result: null}));
        });

        test("refuse settings that are not valid, and an offline browser", () => {
            const {store} = createSession();
            const query = rs.spyOn(SplatalogueService.Instance, "query");
            expect(errorOf(() => store.startLineSearch(undefined as never))).toMatchObject({reason: "invalid_settings"});
            expect(errorOf(() => store.startLineSearch({frequencyMin: 2, frequencyMax: 1}))).toMatchObject({reason: "invalid_settings"});
            expect(errorOf(() => store.startLineSearch({frequencyMin: -1, frequencyMax: 1}))).toMatchObject({reason: "invalid_settings"});
            expect(errorOf(() => store.startLineSearch({frequencyMin: 0, frequencyMax: 20001}))).toMatchObject({reason: "invalid_settings"});
            expect(errorOf(() => store.startLineSearch({frequencyMin: 1, frequencyMax: 2, intensityLimit: NaN}))).toMatchObject({reason: "invalid_settings"});
            expect(errorOf(() => store.startLineSearch({frequencyMin: 1, frequencyMax: 2, maxRows: 0}))).toMatchObject({reason: "invalid_settings"});
            rs.spyOn(navigator, "onLine", "get").mockReturnValue(false);
            expect(errorOf(() => store.startLineSearch({frequencyMin: 1, frequencyMax: 2}))).toMatchObject({reason: "offline"});
            expect(query).not.toHaveBeenCalled();
        });
    });
});

describe("getWindowSummary", () => {
    const makeStore = () => new ScriptingStore({frames: [{filename: "a.fits"}, {filename: "b.fits"}]} as unknown as AppStore);

    test("names the images, and does not count as a script that uses the window", () => {
        const store = makeStore();
        store.receive({target: "scripting", action: "getWindowSummary", parameters: "[]"});
        expect(store.getWindowSummary()).toEqual({images: ["a.fits", "b.fits"]});
        expect(store.connection.isShown).toBe(false);
        store.receive({target: "scripting", action: "describe", parameters: "[]"});
        expect(store.connection.isShown).toBe(true);
    });
});
