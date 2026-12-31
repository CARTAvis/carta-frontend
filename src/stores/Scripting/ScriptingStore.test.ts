import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {observable, runInAction} from "mobx";
import {Subject} from "rxjs";

import {ConnectionStatus, ImageType, Polarizations, RegionId, SpectralSystem, SpectralType} from "enums";
import {ApiService, SplatalogueService} from "services";
import {type AppStore, NoticeLog, SCRIPTING_STATS_TYPES, ScriptingJob, ScriptingStore, SpectralProfileStore, SpectralProfileWidgetStore, StatsWidgetStore, WorkspaceRestorer} from "stores";
import {ProtobufProcessing} from "utilities";

const CLOSED_REGION = 5;
const POINT_REGION = 7;
const TEXT_REGION = 8;
const LINE_REGION = 9;

/** Lets the pending promise callbacks run. */
function settle() {
    return new Promise(resolve => setTimeout(resolve));
}

function createSession({hasStokes = true, polarizations = hasStokes ? [Polarizations.I, Polarizations.Q, Polarizations.U, Polarizations.V, Polarizations.Ptotal] : []} = {}) {
    const regions = observable.map<number, {regionType: CARTA.RegionType; isClosedRegion: boolean; isAnnotation?: boolean; isTemporary?: boolean; lineRegionSampleWidth?: number; controlPoints?: {x: number; y: number}[]; rotation?: number}>(
        [
            [
                CLOSED_REGION,
                {
                    regionType: CARTA.RegionType.RECTANGLE,
                    isClosedRegion: true,
                    controlPoints: [
                        {x: 5, y: 5},
                        {x: 4, y: 4}
                    ],
                    rotation: 0
                }
            ],
            [POINT_REGION, {regionType: CARTA.RegionType.POINT, isClosedRegion: false}],
            [TEXT_REGION, {regionType: CARTA.RegionType.ANNTEXT, isClosedRegion: true, isAnnotation: true}],
            [LINE_REGION, {regionType: CARTA.RegionType.LINE, isClosedRegion: false, lineRegionSampleWidth: 3}]
        ],
        {deep: false}
    );
    const frame = observable(
        {
            frameInfo: {fileId: 1, fileInfoExtended: {width: 10, height: 8}},
            hasStokes,
            polarizations,
            requiredPolarization: Polarizations.I,
            requiredChannel: 2,
            numChannels: 4,
            headerUnit: "Jy/beam",
            requiredUnit: "Jy/beam",
            requiredStokes: 0,
            wcsInfoForTransformation: undefined,
            pixelUnitSizeArcsec: undefined,
            isCoordChannel: false,
            channelValues: [100, 101, 102, 103],
            spectralUnitStr: "km/s",
            spectralType: SpectralType.VRAD,
            spectralSystem: SpectralSystem.LSRK,
            spectralAxis: undefined,
            getRegion: (regionId: number) => regions.get(regionId)
        },
        {getRegion: false, polarizations: false, channelValues: false}
    );
    const state = observable({frames: [frame] as unknown[], isLoadingWorkspace: false, connectionStatus: ConnectionStatus.ACTIVE}, {frames: observable.shallow});
    const statsStream = new Subject<CARTA.RegionStatsData>();
    const spectralProfileStream = new Subject<CARTA.SpectralProfileData>();
    const spatialProfileStream = new Subject<CARTA.SpatialProfileData>();
    const histogramStream = new Subject<CARTA.RegionHistogramData>();
    const requirements = {
        stats: new Map<number, Map<number, CARTA.SetStatsRequirements>>(),
        spectral: new Map<number, Map<number, CARTA.SetSpectralRequirements>>(),
        spatial: new Map<number, Map<number, CARTA.SetSpatialRequirements>>(),
        histogram: new Map<number, Map<number, CARTA.SetHistogramRequirements>>()
    };
    const backendService = {
        statsStream,
        spectralProfileStream,
        spatialProfileStream,
        histogramStream,
        setRegion: rs.fn(async (): Promise<CARTA.SetRegionAck.$Properties> => ({success: true, regionId: 20})),
        removeRegion: rs.fn(),
        setStatsRequirements: rs.fn(),
        setSpectralRequirements: rs.fn(),
        setSpatialRequirements: rs.fn(),
        setHistogramRequirements: rs.fn(),
        saveFile: rs.fn(async (): Promise<unknown> => ({fileId: 1, success: true})),
        fittingProgressStream: new Subject<CARTA.FittingProgress>(),
        requestFitting: rs.fn((): Promise<unknown> => new Promise(() => {})),
        cancelRequestingFitting: rs.fn(),
        closeFile: rs.fn(),
        get connectionStatus() {
            return state.connectionStatus;
        }
    };
    // Widgets that already ask for data. The scripting store adds its needs to them.
    const widgetStats = new Map<number, Map<number, CARTA.SetStatsRequirements>>();
    const widgetSpectral = new Map<number, Map<number, CARTA.SetSpectralRequirements>>();
    const appStore = {
        get frames() {
            return state.frames;
        },
        get isLoadingWorkspace() {
            return state.isLoadingWorkspace;
        },
        animatorStore: {isAnimationActive: false},
        isReadOnly: false,
        previewFrames: new Map(),
        imageFittingStore: {isFitting: false, effectiveFrame: null as unknown},
        activeImage: {type: ImageType.FRAME, store: {id: 1}},
        setActiveImageById: rs.fn(),
        addFittingImages: rs.fn((_frame: unknown, _message: unknown, ack: CARTA.FittingResponse.$Properties) => [ack.modelImage, ack.residualImage].filter(image => !!image).map(image => ({frameInfo: {fileId: image!.fileId}}))),
        backendService,
        spectralProfiles: new Map<number, Map<number, SpectralProfileStore>>(),
        sendChannelOfHiddenImage: rs.fn(),
        removeSpatialProfile: rs.fn(),
        devicePixelRatio: 2,
        statsRequirementsOf: (fileId: number, regionId: number) => requirements.stats.get(fileId)?.get(regionId),
        spectralRequirementsOf: (fileId: number, regionId: number) => requirements.spectral.get(fileId)?.get(regionId),
        spatialRequirementsOf: (fileId: number, regionId: number) => requirements.spatial.get(fileId)?.get(regionId),
        histogramRequirementsOf: (fileId: number, regionId: number) => requirements.histogram.get(fileId)?.get(regionId),
        recalculateRequirements: rs.fn(() => {
            const stats = new Map(Array.from(widgetStats, ([fileId, map]) => [fileId, new Map(Array.from(map, ([regionId, item]) => [regionId, {...item} as typeof item]))]));
            store.addStatsNeedsTo(stats);
            const statsDiff = StatsWidgetStore.diffStatsRequirements(requirements.stats, stats);
            requirements.stats = stats;
            statsDiff.forEach(item => backendService.setStatsRequirements(item));
            const spectral = new Map(Array.from(widgetSpectral, ([fileId, map]) => [fileId, new Map(Array.from(map, ([regionId, item]) => [regionId, {...item} as typeof item]))]));
            store.addSpectralNeedsTo(spectral);
            const spectralDiff = SpectralProfileWidgetStore.diffSpectralRequirements(requirements.spectral, spectral);
            requirements.spectral = spectral;
            spectralDiff.forEach(item => backendService.setSpectralRequirements(item));
            const spatial = new Map<number, Map<number, CARTA.SetSpatialRequirements>>();
            store.addSpatialNeedsTo(spatial);
            requirements.spatial = spatial;
            const histogram = new Map<number, Map<number, CARTA.SetHistogramRequirements>>();
            store.addHistogramNeedsTo(histogram);
            requirements.histogram = histogram;
        })
    };
    const store = new ScriptingStore(appStore as unknown as AppStore);
    const statsData = (overrides: Partial<CARTA.RegionStatsData.$Properties> = {}, value = (type: CARTA.StatsType) => type + 0.5) =>
        ({fileId: 1, regionId: CLOSED_REGION, channel: 2, stokes: 0, statistics: SCRIPTING_STATS_TYPES.map(statsType => ({statsType, value: value(statsType)})), ...overrides}) as CARTA.RegionStatsData;
    const profileData = (values: number[], overrides: Partial<CARTA.SpectralProfileData.$Properties> = {}, profile: Partial<CARTA.SpectralProfile.$Properties> = {}) =>
        ({
            fileId: 1,
            regionId: CLOSED_REGION,
            stokes: 0,
            progress: 1,
            profiles: [{coordinate: "Iz", statsType: CARTA.StatsType.Mean, rawValuesFp64: new Uint8Array(new Float64Array(values).buffer), ...profile}],
            ...overrides
        }) as CARTA.SpectralProfileData;
    return {store, appStore, state, frame, regions, backendService, requirements, widgetStats, widgetSpectral, statsData, profileData};
}

describe("ScriptingStore", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("describes its version and methods", () => {
        const {store} = createSession();
        const description = store.describe();
        expect(description.apiVersion).toBe(store.apiVersion);
        expect(description.methods.startRegionStatistics).toEqual({params: ["fileId", "regionId", "settings", "options"], job: true});
        expect(description.methods.getJob).toEqual({params: ["jobId"], job: false});
        expect(JSON.parse(JSON.stringify(description))).toEqual(description);
    });

    test("throws errors whose message starts with a code", async () => {
        const {store} = createSession();
        expect(() => store.getJob(3)).toThrow("[unknown_job] There is no job with the ID 3");
        expect(() => store.startRegionStatistics(9, RegionId.IMAGE)).toThrow("[image_not_open] No image with the file ID 9 is open");
        expect(() => store.startRegionStatistics(1, POINT_REGION)).toThrow("[unsupported_region]");
        expect(() => store.startRegionStatistics(1, CLOSED_REGION, {channel: 1})).toThrow("[channel_not_shown]");
        expect(() => store.startRegionStatistics(1, CLOSED_REGION, {stokes: "RR"})).toThrow("[invalid_settings] Image 1 has no Stokes RR");
    });

    describe("statistics jobs", () => {
        test("ask the backend for the statistics, return them by name with units, and remove their requirements", async () => {
            const {store, appStore, backendService, requirements, statsData} = createSession();
            const state = await store.startRegionStatistics(1, CLOSED_REGION);
            expect(state).toEqual(expect.objectContaining({kind: "regionStatistics", status: "running", progress: 0, result: null, settings: {fileId: 1, regionId: CLOSED_REGION, channel: 2, stokes: "I"}}));
            expect(requirements.stats.get(1)?.get(CLOSED_REGION)?.statsConfigs).toEqual([{coordinate: "Iz", statsTypes: SCRIPTING_STATS_TYPES}]);

            // Data of another channel, of another Stokes and of another region are not the answer.
            backendService.statsStream.next(statsData({channel: 1}));
            backendService.statsStream.next(statsData({stokes: 1}));
            backendService.statsStream.next(statsData({regionId: 3}));
            expect(store.getJob(state.id).status).toBe("running");

            backendService.statsStream.next(statsData({}, type => (type === CARTA.StatsType.Min ? NaN : type + 0.5)));
            const done = store.getJob(state.id);
            expect(done).toEqual(expect.objectContaining({status: "done", progress: 1, error: null, code: null}));
            const result = done.result as {values: Record<string, number | null>; units: Record<string, string>; stokes: string};
            expect(result.values).toEqual(expect.objectContaining({Mean: CARTA.StatsType.Mean + 0.5, Sigma: CARTA.StatsType.Sigma + 0.5, Min: null}));
            expect(result.units).toEqual(expect.objectContaining({NumPixels: "pixel(s)", Mean: "Jy/beam", SumSq: "(Jy/beam)^2", FluxDensity: "Jy"}));
            expect(result.stokes).toBe("I");
            expect(JSON.parse(JSON.stringify(done))).toEqual(done);
            expect(requirements.stats.get(1)?.get(CLOSED_REGION)?.statsConfigs).toEqual([]);
            expect(appStore.recalculateRequirements).toHaveBeenCalledTimes(2);
        });

        test("return the result at once when it comes within the wait", async () => {
            const {store, backendService, statsData} = createSession();
            const started = store.startRegionStatistics(1, RegionId.IMAGE, {}, {waitMs: 1000});
            backendService.statsStream.next(statsData({regionId: RegionId.IMAGE}));
            expect(await started).toEqual(expect.objectContaining({status: "done", result: expect.objectContaining({regionId: RegionId.IMAGE})}));
        });

        test("add their statistics to what a widget asks for, without changing the widget's array, and ask again when the widget already asks for them", async () => {
            const {store, appStore, backendService, requirements, widgetStats} = createSession();
            const widgetTypes = [CARTA.StatsType.Mean];
            widgetStats.set(1, new Map([[CLOSED_REGION, {fileId: 1, regionId: CLOSED_REGION, statsConfigs: [{coordinate: "Iz", statsTypes: widgetTypes}]} as unknown as CARTA.SetStatsRequirements]]));
            appStore.recalculateRequirements();
            backendService.setStatsRequirements.mockClear();
            await store.startRegionStatistics(1, CLOSED_REGION);
            const merged = requirements.stats.get(1)?.get(CLOSED_REGION)?.statsConfigs?.[0].statsTypes;
            expect(merged).toEqual(expect.arrayContaining(SCRIPTING_STATS_TYPES));
            expect(merged).toHaveLength(SCRIPTING_STATS_TYPES.length);
            expect(widgetTypes).toEqual([CARTA.StatsType.Mean]);
            // The backend must get the statistics that the widget does not ask for.
            expect(backendService.setStatsRequirements).toHaveBeenCalledTimes(1);

            backendService.setStatsRequirements.mockClear();

            // A second job needs nothing new, so the requirements are sent again for it.
            await store.startRegionStatistics(1, CLOSED_REGION);
            expect(backendService.setStatsRequirements).toHaveBeenCalledWith(requirements.stats.get(1)?.get(CLOSED_REGION));
        });

        test("are cancelled, and fail when the image closes or the channel changes", async () => {
            const session = createSession();
            const cancelled = await session.store.startRegionStatistics(1, CLOSED_REGION);
            session.store.cancelJob(cancelled.id);
            expect(session.store.getJob(cancelled.id)).toEqual(expect.objectContaining({status: "cancelled", code: null}));
            expect(session.requirements.stats.get(1)?.get(CLOSED_REGION)?.statsConfigs).toEqual([]);

            const channelJob = await session.store.startRegionStatistics(1, CLOSED_REGION);
            runInAction(() => (session.frame.requiredChannel = 3));
            expect(session.store.getJob(channelJob.id)).toEqual(expect.objectContaining({status: "failed", code: "channel_changed", error: "the channel of the image changed"}));

            const closedJob = await session.store.startRegionStatistics(1, CLOSED_REGION);
            runInAction(() => session.state.frames.splice(0, 1));
            expect(session.store.getJob(closedJob.id)).toEqual(expect.objectContaining({status: "failed", code: "image_closed"}));
        });

        test("fail at once when the backend is not connected, and leave no requirements", async () => {
            const session = createSession();
            runInAction(() => (session.state.connectionStatus = ConnectionStatus.CLOSED));

            const job = await session.store.startRegionStatistics(1, CLOSED_REGION);

            expect(job).toEqual(expect.objectContaining({status: "failed", code: "connection_lost"}));
            expect(session.requirements.stats.get(1)?.get(CLOSED_REGION)).toBeUndefined();
            expect(session.appStore.recalculateRequirements).not.toHaveBeenCalled();
        });

        test("use coordinate z and no Stokes for an image without a Stokes axis", async () => {
            const {store, requirements, backendService, statsData} = createSession({hasStokes: false});
            expect(() => store.startRegionStatistics(1, CLOSED_REGION, {stokes: "I"})).toThrow("[invalid_settings] Image 1 has no Stokes axis");
            const state = await store.startRegionStatistics(1, CLOSED_REGION);
            expect(requirements.stats.get(1)?.get(CLOSED_REGION)?.statsConfigs?.[0].coordinate).toBe("z");
            backendService.statsStream.next(statsData({stokes: 3}));
            expect(store.getJob(state.id)).toEqual(expect.objectContaining({status: "done", result: expect.objectContaining({stokes: null})}));
        });

        test("ask for a computed polarization by name, and expect its code from the backend", async () => {
            const {store, requirements, backendService, statsData} = createSession();
            const state = await store.startRegionStatistics(1, CLOSED_REGION, {stokes: "Ptotal"});
            expect(requirements.stats.get(1)?.get(CLOSED_REGION)?.statsConfigs?.[0].coordinate).toBe("Ptotalz");
            backendService.statsStream.next(statsData({stokes: 0}));
            expect(store.getJob(state.id).status).toBe("running");
            backendService.statsStream.next(statsData({stokes: Polarizations.Ptotal}));
            expect(store.getJob(state.id).status).toBe("done");
        });
    });

    describe("spectral profile jobs", () => {
        test("return the profile with the spectral values that the image shows, and the channels", async () => {
            const {store, backendService, requirements, profileData} = createSession();
            const state = await store.startSpectralProfile(1, CLOSED_REGION);
            expect(state.settings).toEqual({fileId: 1, regionId: CLOSED_REGION, statistic: "Mean", stokes: "I"});
            expect(requirements.spectral.get(1)?.get(CLOSED_REGION)?.spectralProfiles).toEqual([{coordinate: "Iz", statsTypes: [CARTA.StatsType.Mean]}]);

            backendService.spectralProfileStream.next(profileData([1, 2, 3, 4], {progress: 0.5}));
            expect(store.getJob(state.id)).toEqual(expect.objectContaining({status: "running", progress: 0.5}));
            // A profile of another statistic is not the answer.
            backendService.spectralProfileStream.next(profileData([9, 9, 9, 9], {}, {statsType: CARTA.StatsType.Max}));
            expect(store.getJob(state.id).status).toBe("running");

            backendService.spectralProfileStream.next(profileData([1, NaN, 3, 4]));
            expect(store.getJob(state.id)).toEqual(
                expect.objectContaining({
                    status: "done",
                    result: {fileId: 1, regionId: CLOSED_REGION, statistic: "Mean", stokes: "I", channels: [0, 1, 2, 3], x: [100, 101, 102, 103], xUnit: "km/s", xType: "VRAD", xSystem: "LSRK", y: [1, null, 3, 4], yUnit: "Jy/beam"}
                })
            );
            expect(requirements.spectral.get(1)?.get(CLOSED_REGION)?.spectralProfiles).toEqual([]);
        });

        test("give null for a channel that AST cannot convert", async () => {
            const {store, frame, backendService, profileData} = createSession();
            runInAction(() => (frame.channelValues = [100, -Number.MAX_VALUE, NaN, 103]));
            const state = await store.startSpectralProfile(1, CLOSED_REGION);
            backendService.spectralProfileStream.next(profileData([1, 2, 3, 4]));
            expect((store.getJob(state.id).result as {x: unknown[]}).x).toEqual([100, null, null, 103]);
        });

        test("take the profile that the backend sent to a widget before, because it is not sent again", async () => {
            const {store, appStore, backendService, widgetSpectral, profileData} = createSession();
            widgetSpectral.set(1, new Map([[CLOSED_REGION, {fileId: 1, regionId: CLOSED_REGION, spectralProfiles: [{coordinate: "Iz", statsTypes: [CARTA.StatsType.Mean]}]} as unknown as CARTA.SetSpectralRequirements]]));
            appStore.recalculateRequirements();
            backendService.setSpectralRequirements.mockClear();
            const profiles = new SpectralProfileStore(1, CLOSED_REGION);
            appStore.spectralProfiles.set(1, new Map([[CLOSED_REGION, profiles]]));
            const keep = (values: number[], progress: number) => profiles.setProfile(ProtobufProcessing.processSpectralProfile(profileData(values).profiles[0], progress));

            keep([1, 2, 3, 4], 1);
            const done = await store.startSpectralProfile(1, CLOSED_REGION);
            expect(done).toEqual(expect.objectContaining({status: "done", result: expect.objectContaining({y: [1, 2, 3, 4]})}));

            // An incomplete or outdated profile is not the answer. The backend still sends the rest.
            keep([1, 2, NaN, NaN], 0.5);
            const running = await store.startSpectralProfile(1, CLOSED_REGION);
            expect(running).toEqual(expect.objectContaining({status: "running", progress: 0.5}));
            backendService.spectralProfileStream.next(profileData([5, 6, 7, 8]));
            expect(store.getJob(running.id)).toEqual(expect.objectContaining({status: "done", result: expect.objectContaining({y: [5, 6, 7, 8]})}));
            expect(backendService.setSpectralRequirements).not.toHaveBeenCalled();
        });

        test("do not use an old profile that nothing asks for now", async () => {
            const {store, appStore, backendService, profileData} = createSession();
            const profiles = new SpectralProfileStore(1, CLOSED_REGION);
            profiles.setProfile(ProtobufProcessing.processSpectralProfile(profileData([1, 2, 3, 4]).profiles[0], 1));
            appStore.spectralProfiles.set(1, new Map([[CLOSED_REGION, profiles]]));
            expect((await store.startSpectralProfile(1, CLOSED_REGION)).status).toBe("running");
            expect(backendService.setSpectralRequirements).toHaveBeenCalledTimes(1);
        });

        test("give only the sum for points, and refuse the cursor, the whole image and a 2D image", () => {
            const {store, frame} = createSession();
            expect(() => store.startSpectralProfile(1, POINT_REGION, {statistic: "Mean"})).toThrow("[invalid_settings] The statistic Mean cannot be used here. Use one of: Sum");
            expect(() => store.startSpectralProfile(1, RegionId.CURSOR)).toThrow("[unsupported_region] Image 1 has no point or closed region with the ID 0");
            expect(() => store.startSpectralProfile(1, RegionId.IMAGE)).toThrow("[unsupported_region]");
            expect(() => store.startSpectralProfile(1, CLOSED_REGION, {statistic: "Average"})).toThrow("[invalid_settings] The statistic Average cannot be used here");
            runInAction(() => (frame.numChannels = 1));
            expect(() => store.startSpectralProfile(1, POINT_REGION)).toThrow("[not_a_cube]");
        });

        test("start for a point region with the sum by default", async () => {
            const {store} = createSession();
            const state = await store.startSpectralProfile(1, POINT_REGION);
            expect(state.settings).toEqual(expect.objectContaining({statistic: "Sum"}));
        });
    });

    test("refuse moment and PV jobs without settings with a code", () => {
        const {store} = createSession();
        expect(() => store.startMoments(1, undefined as never)).toThrow("[invalid_settings] Give the moment settings as an object");
        expect(() => store.startPv(1, undefined as never)).toThrow("[invalid_settings] Give the PV settings as an object");
    });

    test("ends the wait for a job whose clean-up fails", async () => {
        class FailingJob extends ScriptingJob {
            get progress() {
                return 0;
            }
            get result(): unknown {
                return null;
            }
            get settings(): unknown {
                return null;
            }
            cancel() {}
            protected onEnd() {
                throw new Error("the clean-up failed");
            }
        }
        const job = new FailingJob(1, "moment");

        expect(() => job.end("done")).toThrow("the clean-up failed");

        await job.ended;
        expect(job.status).toBe("done");
    });

    test("refuses annotations, which the backend cannot analyze", () => {
        const {store} = createSession();
        expect(() => store.startRegionStatistics(1, TEXT_REGION)).toThrow("[unsupported_region]");
        expect(() => store.startSpectralProfile(1, TEXT_REGION)).toThrow("[unsupported_region]");
        expect(() => store.startMoments(1, {moments: [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM], regionId: TEXT_REGION})).toThrow("[unsupported_region]");
    });

    describe("spatial profile jobs", () => {
        test("return the profile along a line with its offsets, and remove their requirements", async () => {
            const session = createSession();
            const job = await session.store.startSpatialProfile(1, LINE_REGION);
            expect(session.requirements.spatial.get(1)?.get(LINE_REGION)?.spatialProfiles).toEqual([{coordinate: "Ix", mip: 1, width: 3}]);

            const values = new Uint8Array(new Float32Array([1, NaN, 3]).buffer);
            const lineAxis = {axisType: CARTA.ProfileAxisType.Offset, crpix: 2, cdelt: 0.5, unit: "arcsec"};
            session.backendService.spatialProfileStream.next({fileId: 1, regionId: LINE_REGION, channel: 2, stokes: 0, profiles: [{coordinate: "Ix", rawValuesFp32: values, lineAxis}]} as unknown as CARTA.SpatialProfileData);

            expect(session.store.getJob(job.id)).toEqual(
                expect.objectContaining({
                    kind: "spatialProfile",
                    status: "done",
                    result: {fileId: 1, regionId: LINE_REGION, channel: 2, stokes: "I", x: [-1, -0.5, 0], xUnit: "arcsec", xType: "Offset", y: [1, null, 3], yUnit: "Jy/beam", width: 3}
                })
            );
            expect(session.requirements.spatial.get(1)?.get(LINE_REGION)).toBeUndefined();
        });

        test("refuse a region that is not a line, and a channel that the image does not show", () => {
            const {store} = createSession();
            expect(() => store.startSpatialProfile(1, CLOSED_REGION)).toThrow("[unsupported_region]");
            expect(() => store.startSpatialProfile(1, LINE_REGION, {channel: 0})).toThrow("[channel_not_shown]");
        });
    });

    describe("pixel values", () => {
        const pixelData = (overrides: object = {}) => ({fileId: 1, regionId: 20, x: 3, y: 4, channel: 2, stokes: 0, value: 1.5, profiles: [], ...overrides}) as unknown as CARTA.SpatialProfileData;

        test("come from a point that only the backend knows, which is removed", async () => {
            const {store, appStore, backendService} = createSession();
            const read = store.getPixelValue(1, 3, 4);
            await settle();
            expect(backendService.setRegion).toHaveBeenCalledWith(1, -1, expect.objectContaining({regionType: CARTA.RegionType.POINT, controlPoints: [{x: 3, y: 4}]}));
            expect(backendService.setSpatialRequirements).toHaveBeenCalledWith({fileId: 1, regionId: 20, spatialProfiles: [{coordinate: "Ix", start: 3, end: 4, mip: 1}]});
            expect(backendService.removeRegion).not.toHaveBeenCalled();
            // The cursor, another channel and another Stokes parameter have other values.
            backendService.spatialProfileStream.next(pixelData({regionId: 0, value: 9}));
            backendService.spatialProfileStream.next(pixelData({channel: 1, value: 9}));
            backendService.spatialProfileStream.next(pixelData({stokes: 1, value: 9}));
            backendService.spatialProfileStream.next(pixelData());

            await expect(read).resolves.toEqual({fileId: 1, x: 3, y: 4, channel: 2, stokes: "I", value: 1.5, unit: "Jy/beam"});
            expect(backendService.removeRegion).toHaveBeenCalledWith(20);
            expect(appStore.removeSpatialProfile).toHaveBeenCalledWith(1, 20);
        });

        test("can be of another Stokes parameter, and are null for NaN", async () => {
            const {store, backendService} = createSession();
            const read = store.getPixelValue(1, 3, 4, {stokes: "Q"});
            await settle();
            backendService.spatialProfileStream.next(pixelData({value: 9}));
            backendService.spatialProfileStream.next(pixelData({stokes: 1, value: NaN}));
            await expect(read).resolves.toMatchObject({stokes: "Q", value: null});
        });

        test("are refused outside the image and during an animation", async () => {
            const {store, appStore, backendService} = createSession();
            for (const [x, y] of [
                [10, 0],
                [0, 8],
                [-1, 0],
                [1.5, 0]
            ]) {
                await expect(store.getPixelValue(1, x, y)).rejects.toThrow("[invalid_settings]");
            }
            appStore.animatorStore.isAnimationActive = true;
            await expect(store.getPixelValue(1, 0, 0)).rejects.toThrow("[animation_running]");
            expect(backendService.setRegion).not.toHaveBeenCalled();
        });

        test("fail when the channel changes, the image closes or the backend refuses the point, and leave no point", async () => {
            const {store, state, frame, backendService} = createSession();
            const changed = store.getPixelValue(1, 3, 4);
            const isRejected = expect(changed).rejects.toThrow("[channel_changed]");
            await settle();
            runInAction(() => (frame.requiredChannel = 0));
            await isRejected;

            const closed = store.getPixelValue(1, 3, 4);
            const isClosed = expect(closed).rejects.toThrow("[image_closed]");
            await settle();
            runInAction(() => (state.frames = []));
            await isClosed;
            expect(backendService.removeRegion).toHaveBeenCalledTimes(2);

            runInAction(() => (state.frames = [frame]));
            backendService.setRegion.mockResolvedValueOnce({success: false, message: "no"});
            await expect(store.getPixelValue(1, 3, 4)).rejects.toThrow("[request_failed] The pixel value could not be read: no");
            expect(backendService.removeRegion).toHaveBeenCalledTimes(2);
        });
    });

    test("returns the device pixel ratio", () => {
        expect(createSession().store.devicePixelRatio()).toBe(2);
    });

    describe("histogram jobs", () => {
        test("return the histogram with the bins that the script asked for, after the last partial result", async () => {
            const session = createSession();
            const job = await session.store.startHistogram(1, RegionId.IMAGE, {bins: 4});
            const config = {coordinate: "Iz", channel: -1, fixedNumBins: true, numBins: 4, fixedBounds: false, bounds: {min: 0, max: 0}};
            expect(session.requirements.histogram.get(1)?.get(RegionId.IMAGE)?.histograms).toEqual([config]);

            const data = (progress: number, numBins = 4) =>
                ({
                    fileId: 1,
                    regionId: RegionId.IMAGE,
                    channel: 2,
                    stokes: 0,
                    progress,
                    // The backend sends the coordinate back without the axis, and the channel that it used.
                    config: {...config, coordinate: "I", channel: 2, numBins},
                    histograms: {numBins, binWidth: 0.5, firstBinCenter: 1.25, bins: [1, 0, 2, 5], mean: 2, stdDev: NaN}
                }) as unknown as CARTA.RegionHistogramData;
            // The histogram of the render configuration has other bins.
            session.backendService.histogramStream.next(data(1, 100));
            session.backendService.histogramStream.next(data(0.5));
            expect(session.store.getJob(job.id)).toEqual(expect.objectContaining({status: "running", progress: 0.5}));

            session.backendService.histogramStream.next(data(1));
            expect(session.store.getJob(job.id)).toEqual(
                expect.objectContaining({
                    kind: "histogram",
                    status: "done",
                    result: {fileId: 1, regionId: RegionId.IMAGE, channel: 2, stokes: "I", binWidth: 0.5, firstBinCenter: 1.25, bins: [1, 0, 2, 5], mean: 2, stdDev: null, unit: "Jy/beam"}
                })
            );
            expect(session.requirements.histogram.get(1)?.get(RegionId.IMAGE)).toBeUndefined();
        });

        test("refuse a region that is not closed, and bins or bounds that are not valid", () => {
            const {store} = createSession();
            expect(() => store.startHistogram(1, POINT_REGION)).toThrow("[unsupported_region]");
            expect(() => store.startHistogram(1, CLOSED_REGION, {bins: 0})).toThrow("[invalid_settings]");
            expect(() => store.startHistogram(1, CLOSED_REGION, {bounds: [2, 1]})).toThrow("[invalid_settings]");
            expect(() => store.startHistogram(1, CLOSED_REGION, {channel: 3})).toThrow("[channel_not_shown]");
            expect(() => store.startHistogram(1, TEXT_REGION)).toThrow("[unsupported_region]");
        });

        test("ask again for a histogram that another job already asks for, so that both get it", async () => {
            const session = createSession();
            await session.store.startHistogram(1, RegionId.IMAGE, {bins: 4});
            expect(session.backendService.setHistogramRequirements).not.toHaveBeenCalled();
            await session.store.startHistogram(1, RegionId.IMAGE, {bins: 4});
            expect(session.backendService.setHistogramRequirements).toHaveBeenCalledTimes(1);
            expect(session.requirements.histogram.get(1)?.get(RegionId.IMAGE)?.histograms).toHaveLength(1);
        });

        test("send the channel of the image first", async () => {
            const {store, appStore, frame} = createSession();
            await store.startHistogram(1, RegionId.IMAGE);
            await store.startSpatialProfile(1, LINE_REGION);
            expect(appStore.sendChannelOfHiddenImage).toHaveBeenCalledTimes(2);
            expect(appStore.sendChannelOfHiddenImage).toHaveBeenCalledWith(frame);
        });
    });

    test("refuses a region with a temporary ID, which the backend does not know", () => {
        const {store, regions} = createSession();
        runInAction(() => regions.set(-2, {regionType: CARTA.RegionType.RECTANGLE, isClosedRegion: true, isTemporary: true}));
        expect(() => store.startRegionStatistics(1, -2)).toThrow("[unsupported_region]");
    });

    test("names the Stokes parameter of an image that has only one", async () => {
        const {store, backendService, statsData} = createSession({hasStokes: false, polarizations: [Polarizations.Q]});
        const state = await store.startRegionStatistics(1, CLOSED_REGION, {stokes: "Q"});
        backendService.statsStream.next(statsData());
        expect(store.getJob(state.id)).toEqual(expect.objectContaining({status: "done", result: expect.objectContaining({stokes: "Q"})}));
        expect(() => store.startRegionStatistics(1, CLOSED_REGION, {stokes: "I"})).toThrow("[invalid_settings] Image 1 has no Stokes I");
    });

    test("sends the channel of the image before it asks for the statistics of that channel", async () => {
        const {store, appStore, frame, backendService} = createSession();
        await store.startRegionStatistics(1, CLOSED_REGION);
        const send = appStore.sendChannelOfHiddenImage as unknown as Mock;
        expect(send).toHaveBeenCalledWith(frame);
        expect(send.mock.invocationCallOrder[0]).toBeLessThan(backendService.setStatsRequirements.mock.invocationCallOrder[0]);
    });

    test("uses the Stokes parameter that the image shows when the headers do not tell it", async () => {
        const {store, frame, backendService, requirements, statsData} = createSession();
        runInAction(() => (frame.requiredPolarization = undefined as never));
        const state = await store.startRegionStatistics(1, CLOSED_REGION);
        expect(requirements.stats.get(1)?.get(CLOSED_REGION)?.statsConfigs?.[0].coordinate).toBe("z");
        backendService.statsStream.next(statsData());
        expect(store.getJob(state.id)).toEqual(expect.objectContaining({status: "done", result: expect.objectContaining({stokes: null})}));
    });

    test("lists running and ended jobs in order, without their results", async () => {
        const {store, backendService, statsData} = createSession();
        expect(store.listJobs()).toEqual([]);
        const statistics = await store.startRegionStatistics(1, CLOSED_REGION);
        const profile = await store.startSpectralProfile(1, CLOSED_REGION);
        backendService.statsStream.next(statsData());

        expect(store.listJobs()).toEqual([
            {id: statistics.id, kind: "regionStatistics", status: "done", progress: 1},
            {id: profile.id, kind: "spectralProfile", status: "running", progress: 0}
        ]);

        store.deleteJob(statistics.id);
        expect(store.listJobs().map(job => job.id)).toEqual([profile.id]);
    });

    describe("save jobs", () => {
        test("save the image with the settings filled in, without the active image, and return the path", async () => {
            const {store, backendService} = createSession();

            const job = await store.startSaveFile(1, {directory: "out/", filename: " cube.fits ", channels: [1, 2], overwrite: true}, {waitMs: 1000});

            expect(backendService.saveFile).toHaveBeenCalledWith(1, "out/", "cube.fits", CARTA.FileType.FITS, undefined, [1, 2, 1], [], true, NaN, true);
            expect(job).toEqual(expect.objectContaining({kind: "saveFile", status: "done", result: {fileId: 1, directory: "out/", filename: "cube.fits", path: "out/cube.fits"}}));
            expect(store.describe().methods.startSaveFile).toEqual({params: ["fileId", "settings", "options"], job: true, cancellable: false});
        });

        test("report an existing file, and the message of another refusal", async () => {
            const {store, backendService} = createSession();
            backendService.saveFile.mockRejectedValueOnce({success: false, message: "Cannot overwrite existing image.", overwriteConfirmationRequired: true});
            backendService.saveFile.mockRejectedValueOnce({success: false, message: "Cannot save image: forbidden path."});

            const exists = await store.startSaveFile(1, {directory: "", filename: "cube.image"}, {waitMs: 1000});
            const forbidden = await store.startSaveFile(1, {directory: "..", filename: "cube.image"}, {waitMs: 1000});

            expect(exists).toEqual(expect.objectContaining({status: "failed", code: "file_exists", error: "Cannot overwrite existing image"}));
            expect(forbidden).toEqual(expect.objectContaining({status: "failed", code: "request_failed", error: "Cannot save image: forbidden path"}));
        });

        test("refuse settings that are not valid, a nonlinear spectral axis and read-only mode", () => {
            const session = createSession();
            const {store} = session;
            expect(() => store.startSaveFile(1, undefined as never)).toThrow("[invalid_settings]");
            expect(() => store.startSaveFile(1, {directory: "", filename: "a/b"})).toThrow("[invalid_settings]");
            expect(() => store.startSaveFile(1, {directory: "", filename: "a", fileType: "HDF5"})).toThrow("[invalid_settings] The file type must be CASA or FITS");
            expect(() => store.startSaveFile(1, {directory: "", filename: "a", channels: [2, 9]})).toThrow("[invalid_settings] The channels must be from 0 to 3");
            expect(() => store.startSaveFile(1, {directory: "", filename: "a", channels: [0, 3, 2]})).toThrow("[invalid_settings] The backend saves every channel in the range, so the channel stride must be 1");
            expect(() => store.startSaveFile(1, {directory: "", filename: "a", regionId: POINT_REGION})).toThrow("[unsupported_region]");
            runInAction(() => (session.frame.isSpectralAxisNonlinear = true));
            expect(() => store.startSaveFile(1, {directory: "", filename: "a"})).toThrow("[unsupported_image]");
            (session.appStore as {isReadOnly: boolean}).isReadOnly = true;
            expect(() => store.startSaveFile(1, {directory: "", filename: "a"})).toThrow("[read_only]");
        });

        test("fail when the connection is lost, and stop waiting when cancelled", async () => {
            const session = createSession();
            session.backendService.saveFile.mockImplementation(() => new Promise(() => {}));

            const lost = await session.store.startSaveFile(1, {directory: "", filename: "a"});
            runInAction(() => (session.state.connectionStatus = ConnectionStatus.CLOSED));
            expect(session.store.getJob(lost.id)).toEqual(expect.objectContaining({status: "failed", code: "connection_lost"}));

            runInAction(() => (session.state.connectionStatus = ConnectionStatus.ACTIVE));
            const cancelled = await session.store.startSaveFile(1, {directory: "", filename: "b"});
            session.store.cancelJob(cancelled.id);
            expect(session.store.getJob(cancelled.id).status).toBe("cancelled");
        });
    });

    describe("image fitting jobs", () => {
        const fitAck = (overrides: Partial<CARTA.FittingResponse.$Properties> = {}): CARTA.FittingResponse.$Properties => ({
            success: true,
            message: "",
            resultValues: [{center: {x: 10, y: 12}, amp: 2, fwhm: {x: 4, y: 3}, pa: 30}],
            resultErrors: [{center: {x: 0.1, y: 0.2}, amp: 0.01, fwhm: {x: 0.3, y: 0.2}, pa: NaN}],
            offsetValue: 0,
            offsetError: 0,
            integratedFluxValues: [5],
            integratedFluxErrors: [0.5],
            log: "fit log",
            ...overrides
        });

        test("send the request without the dialog, report the progress, and return the numbers and the new images", async () => {
            const session = createSession();
            let resolve: (ack: CARTA.FittingResponse.$Properties) => void = () => {};
            session.backendService.requestFitting.mockImplementation(() => new Promise(done => (resolve = done)));
            const component = {center: {x: 9, y: 11}, amplitude: 1, fwhm: {x: 3, y: 3}, pa: 0, fixed: [false, false, false, false, false, true]};

            const job = await session.store.startImageFitting(1, CLOSED_REGION, {components: [component], solver: "QR", createModelImage: true});

            expect(session.backendService.requestFitting).toHaveBeenCalledWith({
                fileId: 1,
                initialValues: [{center: {x: 9, y: 11}, amp: 1, fwhm: {x: 3, y: 3}, pa: 0}],
                fixedParams: [false, false, false, false, false, true, true],
                regionId: CLOSED_REGION,
                fovInfo: null,
                createModelImage: true,
                createResidualImage: false,
                offset: 0,
                solver: CARTA.FittingSolverType.Qr
            });
            expect(session.store.isFittingFromScript(1)).toBe(true);
            session.backendService.fittingProgressStream.next({fileId: 1, progress: 0.4} as CARTA.FittingProgress);
            expect(session.store.getJob(job.id).progress).toBe(0.4);

            resolve(fitAck({modelImage: {fileId: 5} as CARTA.OpenFileAck.$Properties, message: "fewer components"}));
            await settle();

            expect(session.store.getJob(job.id)).toEqual(
                expect.objectContaining({
                    kind: "imageFitting",
                    status: "done",
                    result: {
                        fileId: 1,
                        regionId: CLOSED_REGION,
                        channel: 2,
                        stokes: "I",
                        components: [
                            {
                                values: {center: {x: 10, y: 12}, centerWorld: null, amplitude: 2, fwhm: {x: 4, y: 3}, fwhmArcsec: null, pa: 30},
                                errors: {center: {x: 0.1, y: 0.2}, amplitude: 0.01, fwhm: {x: 0.3, y: 0.2}, fwhmArcsec: null, pa: null}
                            }
                        ],
                        integratedFlux: [{value: 5, error: 0.5, unit: "Jy"}],
                        offset: {value: 0, error: 0},
                        units: {amplitude: "Jy/beam", offset: "Jy/beam", center: "px", fwhm: "px", pa: "deg"},
                        modelImage: 5,
                        residualImage: null,
                        log: "fit log",
                        message: "fewer components"
                    }
                })
            );
            expect(session.appStore.addFittingImages).toHaveBeenCalledWith(session.frame, expect.anything(), expect.anything(), {
                regionShape: expect.objectContaining({regionType: CARTA.RegionType.RECTANGLE}),
                plane: {channel: 2, stokes: 0},
                shouldLinkToSource: false,
                shouldMatchSource: true
            });
            // The image that was active stays active.
            expect(session.appStore.setActiveImageById).toHaveBeenCalledWith(ImageType.FRAME, 1);
            expect(session.store.isFittingFromScript(1)).toBe(false);
        });

        test("ask the backend to choose the initial values for a count, and report a failed fit", async () => {
            const session = createSession();
            session.backendService.requestFitting.mockResolvedValueOnce(fitAck({success: false, message: "fit did not converge."}));

            const job = await session.store.startImageFitting(1, RegionId.IMAGE, {count: 2}, {waitMs: 1000});

            const [message] = session.backendService.requestFitting.mock.calls[0] as unknown as [CARTA.FittingRequest.$Properties];
            expect(message.initialValues).toHaveLength(2);
            expect(message.initialValues?.[0].amp).toBeNaN();
            expect(message.fixedParams).toEqual([...Array(12).fill(false), true]);
            expect(job).toEqual(expect.objectContaining({status: "failed", code: "request_failed", error: "fit did not converge"}));
        });

        test("cancel the fit on the backend, and close the images of a fit that ends after the cancel", async () => {
            const session = createSession();
            let resolve: (ack: CARTA.FittingResponse.$Properties) => void = () => {};
            session.backendService.requestFitting.mockImplementation(() => new Promise(done => (resolve = done)));
            const job = await session.store.startImageFitting(1, RegionId.IMAGE, {count: 1, createResidualImage: true});

            session.store.cancelJob(job.id);
            expect(session.backendService.cancelRequestingFitting).toHaveBeenCalledWith(1);
            resolve(fitAck({residualImage: {fileId: 6} as CARTA.OpenFileAck.$Properties}));
            await settle();

            expect(session.store.getJob(job.id).status).toBe("cancelled");
            expect(session.backendService.closeFile).toHaveBeenCalledWith(6);
            expect(session.appStore.addFittingImages).not.toHaveBeenCalled();
        });

        test("refuse settings that are not valid, a region that is not closed, and an image that is already fitted", async () => {
            const session = createSession();
            const {store} = session;
            expect(() => store.startImageFitting(1, RegionId.IMAGE, {})).toThrow("[invalid_settings] Give either the components or their count");
            expect(() => store.startImageFitting(1, RegionId.IMAGE, {count: 1, components: []})).toThrow("[invalid_settings]");
            expect(() => store.startImageFitting(1, RegionId.IMAGE, {components: [{center: {x: 1, y: 1}, amplitude: 1, fwhm: {x: 0, y: 1}, pa: 0}]})).toThrow("[invalid_settings] Component 0");
            expect(() => store.startImageFitting(1, RegionId.IMAGE, {count: 1, solver: "LU"})).toThrow("[invalid_settings] The solver must be one of: Cholesky, QR, SVD");
            expect(() => store.startImageFitting(1, POINT_REGION, {count: 1})).toThrow("[unsupported_region]");
            expect(() => store.startImageFitting(1, TEXT_REGION, {count: 1})).toThrow("[unsupported_region]");
            const running = await store.startImageFitting(1, RegionId.IMAGE, {count: 1});
            expect(() => store.startImageFitting(1, RegionId.IMAGE, {count: 1})).toThrow("[image_busy]");
            runInAction(() => (session.state.connectionStatus = ConnectionStatus.CLOSED));
            expect(store.getJob(running.id).code).toBe("connection_lost");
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
            expect(failed).toEqual(expect.objectContaining({status: "failed", code: "request_failed", error: "Splatalogue: Request failed with status code 502"}));

            let signal: AbortSignal | undefined;
            query.mockImplementationOnce((_min, _max, _limit, abortSignal) => {
                signal = abortSignal;
                return new Promise((_resolve, reject) => abortSignal?.addEventListener("abort", () => reject(new Error("canceled"))));
            });
            const running = await store.startLineSearch({frequencyMin: 1, frequencyMax: 2});
            store.cancelJob(running.id);
            await settle();
            expect(signal?.aborted).toBe(true);
            expect(store.getJob(running.id)).toEqual(expect.objectContaining({status: "cancelled", code: null, result: null}));
        });

        test("refuse settings that are not valid, and an offline browser", () => {
            const {store} = createSession();
            const query = rs.spyOn(SplatalogueService.Instance, "query");
            expect(() => store.startLineSearch(undefined as never)).toThrow("[invalid_settings]");
            expect(() => store.startLineSearch({frequencyMin: 2, frequencyMax: 1})).toThrow("[invalid_settings]");
            expect(() => store.startLineSearch({frequencyMin: -1, frequencyMax: 1})).toThrow("[invalid_settings]");
            expect(() => store.startLineSearch({frequencyMin: 0, frequencyMax: 20001})).toThrow("[invalid_settings] The frequency range must be at most 20000 MHz wide");
            expect(() => store.startLineSearch({frequencyMin: 1, frequencyMax: 2, intensityLimit: NaN})).toThrow("[invalid_settings]");
            expect(() => store.startLineSearch({frequencyMin: 1, frequencyMax: 2, maxRows: 0})).toThrow("[invalid_settings]");
            rs.spyOn(navigator, "onLine", "get").mockReturnValue(false);
            expect(() => store.startLineSearch({frequencyMin: 1, frequencyMax: 2})).toThrow("[offline]");
            expect(query).not.toHaveBeenCalled();
        });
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

        test("look at the notices without a change to what the next call returns", () => {
            const {store} = createSession();
            const log = NoticeLog.Instance;
            const {lastId} = store.alerts();
            log.add("alert", "error", "first");
            log.add("alert", "error", "second");
            expect(store.alerts({peek: true}).notices.map(notice => notice.text)).toEqual(["first", "second"]);
            expect(store.alerts({peek: true, afterId: lastId + 1}).notices.map(notice => notice.text)).toEqual(["second"]);
            expect(store.alerts().notices.map(notice => notice.text)).toEqual(["first", "second"]);
            expect(store.alerts({peek: true}).notices).toEqual([]);
        });

        test("turn alert dialogs off and on", () => {
            const {store} = createSession();
            store.setAlertsShown(false);
            expect(NoticeLog.Instance.areAlertsShown).toBe(false);
            expect(store.getAlertsShown()).toBe(false);
            store.setAlertsShown(true);
            expect(NoticeLog.Instance.areAlertsShown).toBe(true);
            expect(store.getAlertsShown()).toBe(true);
        });

        test("report what the view still waits for when the wait times out", async () => {
            const {store, appStore} = createSession();
            const waitForImageData = rs.fn(async (_timeoutMs: number) => ["tiles"]);
            Object.assign(appStore, {waitForImageData});
            expect(await store.waitForDrawn({timeoutMs: 20})).toEqual({isComplete: false, pending: ["tiles"]});
            expect(waitForImageData).toHaveBeenCalledWith(20);
            waitForImageData.mockResolvedValue([]);
            expect(await store.waitForDrawn()).toEqual({isComplete: true, pending: []});
            expect(waitForImageData).toHaveBeenLastCalledWith(60000);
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
            expect(apiService.setWorkspace).toHaveBeenCalledWith("figure 2", {files: []});
            expect((appStore as unknown as {setActiveWorkspace: ReturnType<typeof rs.fn>}).setActiveWorkspace).toHaveBeenCalled();
            await store.deleteWorkspace("figure");
            apiService.getWorkspaceList.mockResolvedValue([]);
            await expect(store.deleteWorkspace("figure")).rejects.toThrow('[workspace_not_found] There is no workspace with the name "figure"');
            apiService.getWorkspaceList.mockResolvedValue([{name: "figure", date: 5, extra: 1}]);
            await expect(store.deleteWorkspace("figure")).rejects.toThrow('[storage_failed] Workspace "figure" could not be deleted');
        });

        test("refuse bad names, read-only storage and a session that the GUI would not save", async () => {
            const {store, workspaceState, apiService} = createWorkspaceSession();
            await expect(store.saveWorkspace(" ")).rejects.toThrow("[invalid_name]");
            await expect(store.saveWorkspace("a/b")).rejects.toThrow("[invalid_name]");
            workspaceState.blocker = "Cannot save workspace while an animation is playing. Please stop it first.";
            await expect(store.saveWorkspace("x")).rejects.toThrow("[save_blocked] Cannot save workspace while an animation is playing");
            await expect(store.exportWorkspace()).rejects.toThrow("[save_blocked]");
            workspaceState.blocker = undefined;
            workspaceState.isReadOnly = true;
            await expect(store.saveWorkspace("x")).rejects.toThrow("[read_only]");
            await expect(store.deleteWorkspace("x")).rejects.toThrow("[read_only]");
            // An export stores nothing, so it works in read-only mode.
            expect((await store.exportWorkspace()).workspace).toEqual({files: []});
            expect(apiService.setWorkspace).not.toHaveBeenCalled();
        });

        test("are loaded as a job that reports the items left out, one load at a time", async () => {
            const {store, workspaceState, loads, appStore} = createWorkspaceSession();
            await expect(store.startLoadWorkspace("missing")).rejects.toThrow('[workspace_not_found] There is no valid workspace with the name "missing"');
            const state = await store.startLoadWorkspace("figure", {checkWindowSize: true});
            expect(state).toEqual(expect.objectContaining({kind: "workspaceLoad", status: "running", settings: {name: "figure", isImport: false, checkWindowSize: true}}));
            expect((appStore as unknown as {loadWorkspace: ReturnType<typeof rs.fn>}).loadWorkspace).toHaveBeenCalledWith("figure", false, {workspace: expect.anything()}, {checkWindowSize: true, isUnattended: true});
            await expect(store.startLoadWorkspace("figure")).rejects.toThrow("[workspace_loading]");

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
            expect(store.getJob(failed.id)).toEqual(expect.objectContaining({status: "failed", code: "request_failed", error: 'Could not load workspace "figure"'}));

            const replaced = await store.startLoadWorkspace("figure");
            workspaceState.lastLoad = undefined;
            workspaceState.isLoading = false;
            loads[1].resolve(false);
            await settle();
            expect(store.getJob(replaced.id)).toEqual(expect.objectContaining({status: "failed", code: "workspace_loaded"}));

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

            expect(store.getJob(job.id)).toEqual(expect.objectContaining({status: "failed", code: "workspace_loaded"}));
        });

        test("are imported with the same checks as a stored workspace, without a stored name", async () => {
            const {store, appStore} = createWorkspaceSession();
            const readWorkspace = rs.spyOn(ApiService, "readWorkspace");
            readWorkspace.mockReturnValueOnce(undefined);
            await expect(store.startImportWorkspace({version: "bad"})).rejects.toThrow("[invalid_workspace]");
            // Load the models after the stores, as the app does.
            const models = await import("models");
            readWorkspace.mockImplementationOnce(() => {
                throw new models.NewerWorkspaceError(9);
            });
            await expect(store.startImportWorkspace({})).rejects.toThrow("[newer_workspace]");
            readWorkspace.mockReturnValueOnce({name: "shared figure", files: []} as never);
            const state = await store.startImportWorkspace({name: "shared figure"});
            expect(state.settings).toEqual({name: "shared figure", isImport: true, checkWindowSize: false});
            expect((appStore as unknown as {loadWorkspace: ReturnType<typeof rs.fn>}).loadWorkspace).toHaveBeenCalledWith("shared figure", true, expect.anything(), expect.objectContaining({isUnattended: true}));
        });
    });

    describe("ended jobs", () => {
        test("do not keep the image", async () => {
            const {store, frame} = createSession();
            const jobs = (store as unknown as {jobs: Map<number, {frame: unknown}>}).jobs;
            for (const start of [store.startRegionStatistics, store.startSpectralProfile]) {
                const state = await start(1, CLOSED_REGION);
                expect(jobs.get(state.id)?.frame).toBe(frame);
                store.cancelJob(state.id);
                expect(jobs.get(state.id)?.frame).toBeUndefined();
                expect(store.getJob(state.id).settings).toEqual(expect.objectContaining({fileId: 1, regionId: CLOSED_REGION}));
            }
        });

        test("are deleted by the script, but a running job is not", async () => {
            const {store, statsData, backendService} = createSession();
            const state = await store.startRegionStatistics(1, CLOSED_REGION);
            expect(() => store.deleteJob(state.id)).toThrow("[job_running] Job 1 is running. Cancel it first");
            backendService.statsStream.next(statsData());
            store.deleteJob(state.id);
            expect(() => store.getJob(state.id)).toThrow("[unknown_job]");
        });

        test("are removed when too many have ended, the oldest first", async () => {
            const {store} = createSession();
            const ids: number[] = [];
            for (let i = 0; i < 102; i++) {
                const state = await store.startRegionStatistics(1, CLOSED_REGION);
                store.cancelJob(state.id);
                ids.push(state.id);
            }
            await store.startRegionStatistics(1, CLOSED_REGION);
            await settle();
            expect(() => store.getJob(ids[0])).toThrow("[unknown_job]");
            expect(() => store.getJob(ids[1])).toThrow("[unknown_job]");
            expect(store.getJob(ids[2]).status).toBe("cancelled");
        });
    });
});
