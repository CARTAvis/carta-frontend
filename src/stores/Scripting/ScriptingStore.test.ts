import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {observable, runInAction} from "mobx";
import {Subject} from "rxjs";

import {ConnectionStatus, Polarizations, RegionId, SpectralSystem, SpectralType} from "enums";
import {type AppStore, NoticeLog, SCRIPTING_STATS_TYPES, ScriptingStore} from "stores";

const CLOSED_REGION = 5;
const POINT_REGION = 7;

/** Lets the pending promise callbacks run. */
function settle() {
    return new Promise(resolve => setTimeout(resolve));
}

function createSession({hasStokes = true} = {}) {
    const regions = observable.map<number, {regionType: CARTA.RegionType; isClosedRegion: boolean}>(
        [
            [CLOSED_REGION, {regionType: CARTA.RegionType.RECTANGLE, isClosedRegion: true}],
            [POINT_REGION, {regionType: CARTA.RegionType.POINT, isClosedRegion: false}]
        ],
        {deep: false}
    );
    const frame = observable(
        {
            frameInfo: {fileId: 1},
            hasStokes,
            polarizations: [Polarizations.I, Polarizations.Q, Polarizations.U, Polarizations.V, Polarizations.Ptotal],
            requiredPolarization: Polarizations.I,
            requiredChannel: 2,
            numChannels: 4,
            headerUnit: "Jy/beam",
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
    const requirements = {
        stats: new Map<number, Map<number, CARTA.SetStatsRequirements>>(),
        spectral: new Map<number, Map<number, CARTA.SetSpectralRequirements>>()
    };
    const backendService = {
        statsStream,
        spectralProfileStream,
        setStatsRequirements: rs.fn(),
        setSpectralRequirements: rs.fn(),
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
        backendService,
        statsRequirementsOf: (fileId: number, regionId: number) => requirements.stats.get(fileId)?.get(regionId),
        spectralRequirementsOf: (fileId: number, regionId: number) => requirements.spectral.get(fileId)?.get(regionId),
        recalculateRequirements: rs.fn(() => {
            const stats = new Map(Array.from(widgetStats, ([fileId, map]) => [fileId, new Map(map)]));
            store.addStatsNeedsTo(stats);
            requirements.stats = stats;
            const spectral = new Map(Array.from(widgetSpectral, ([fileId, map]) => [fileId, new Map(map)]));
            store.addSpectralNeedsTo(spectral);
            requirements.spectral = spectral;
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
    return {store, appStore, state, frame, regions, backendService, requirements, widgetStats, statsData, profileData};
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
            expect(requirements.stats.get(1)?.get(CLOSED_REGION)).toBeUndefined();
            expect(appStore.recalculateRequirements).toHaveBeenCalledTimes(2);
        });

        test("return the result at once when it comes within the wait", async () => {
            const {store, backendService, statsData} = createSession();
            const started = store.startRegionStatistics(1, RegionId.IMAGE, {}, {waitMs: 1000});
            backendService.statsStream.next(statsData({regionId: RegionId.IMAGE}));
            expect(await started).toEqual(expect.objectContaining({status: "done", result: expect.objectContaining({regionId: RegionId.IMAGE})}));
        });

        test("add their statistics to what a widget asks for, without changing the widget's array, and ask again when the widget already asks for them", async () => {
            const {store, backendService, requirements, widgetStats} = createSession();
            const widgetTypes = [CARTA.StatsType.Mean];
            widgetStats.set(1, new Map([[CLOSED_REGION, {fileId: 1, regionId: CLOSED_REGION, statsConfigs: [{coordinate: "Iz", statsTypes: widgetTypes}]} as unknown as CARTA.SetStatsRequirements]]));
            await store.startRegionStatistics(1, CLOSED_REGION);
            const merged = requirements.stats.get(1)?.get(CLOSED_REGION)?.statsConfigs?.[0].statsTypes;
            expect(merged).toEqual(expect.arrayContaining(SCRIPTING_STATS_TYPES));
            expect(merged).toHaveLength(SCRIPTING_STATS_TYPES.length);
            expect(widgetTypes).toEqual([CARTA.StatsType.Mean]);
            expect(backendService.setStatsRequirements).not.toHaveBeenCalled();

            // A second job needs nothing new, so the requirements are sent again for it.
            await store.startRegionStatistics(1, CLOSED_REGION);
            expect(backendService.setStatsRequirements).toHaveBeenCalledWith(requirements.stats.get(1)?.get(CLOSED_REGION));
        });

        test("are cancelled, and fail when the image closes or the channel changes", async () => {
            const session = createSession();
            const cancelled = await session.store.startRegionStatistics(1, CLOSED_REGION);
            session.store.cancelJob(cancelled.id);
            expect(session.store.getJob(cancelled.id)).toEqual(expect.objectContaining({status: "cancelled", code: null}));
            expect(session.requirements.stats.get(1)?.get(CLOSED_REGION)).toBeUndefined();

            const channelJob = await session.store.startRegionStatistics(1, CLOSED_REGION);
            runInAction(() => (session.frame.requiredChannel = 3));
            expect(session.store.getJob(channelJob.id)).toEqual(expect.objectContaining({status: "failed", code: "channel_changed", error: "the channel of the image changed"}));

            const closedJob = await session.store.startRegionStatistics(1, CLOSED_REGION);
            runInAction(() => session.state.frames.splice(0, 1));
            expect(session.store.getJob(closedJob.id)).toEqual(expect.objectContaining({status: "failed", code: "image_closed"}));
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
            expect(requirements.spectral.get(1)?.get(CLOSED_REGION)).toBeUndefined();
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

    describe("ended jobs", () => {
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
});
