import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {type IObservableValue, observable, runInAction} from "mobx";

import {Polarizations, RegionId} from "enums";
import {BackendService} from "services";
import {type FrameStore} from "stores/Frame";
import {SpectralProfileStore} from "stores/SpectralProfileStore/SpectralProfileStore";

import {RegionDataRequests} from "./RegionDataRequests";

const {Mean: MEAN, Sum: SUM, Max: MAX} = CARTA.StatsType;
const FILE_ID = 2;
const REGION_ID = 4;
const POINT_ID = 5;

describe("RegionDataRequests", () => {
    const createRegions = () => [
        {regionId: REGION_ID, isClosedRegion: true, regionType: CARTA.RegionType.RECTANGLE},
        {regionId: POINT_ID, isClosedRegion: false, regionType: CARTA.RegionType.POINT}
    ];
    const state = observable({isOpen: true, regions: createRegions() as {regionId: number; isClosedRegion: boolean; regionType: CARTA.RegionType; lastUpdate?: Promise<unknown>}[]});
    const flush = () => new Promise(resolve => setTimeout(resolve));
    const frame = {
        frameInfo: {fileId: FILE_ID, fileInfoExtended: {depth: 3}},
        requiredChannel: 1,
        requiredStokes: 0,
        coordinateOptionsZ: [{value: "Iz", label: "Stokes I"}],
        getRegion: (id: number) => state.regions.find(region => region.regionId === id)
    } as unknown as FrameStore;

    const widgetStats = new CARTA.SetStatsRequirements({fileId: FILE_ID, regionId: REGION_ID, statsConfigs: [{coordinate: "z", statsTypes: [SUM]}]});
    let sentStats: CARTA.SetStatsRequirements | undefined;
    let sentSpectral: CARTA.SetSpectralRequirements | undefined;
    let profiles: SpectralProfileStore;
    let requests: RegionDataRequests;
    let cursorPixel: IObservableValue<{x: number; y: number} | undefined>;

    const getStats = () => {
        const requirements = new Map([[FILE_ID, new Map([[REGION_ID, new CARTA.SetStatsRequirements(widgetStats)]])]]);
        requests.addStatsRequirements(requirements);
        return requirements.get(FILE_ID);
    };
    const getSpectral = () => {
        const requirements = new Map<number, Map<number, CARTA.SetSpectralRequirements>>();
        requests.addSpectralRequirements(requirements);
        return requirements.get(FILE_ID);
    };
    const sendStats = (values: CARTA.RegionStatsData.$Properties) => BackendService.Instance.statsStream.next(new CARTA.RegionStatsData({fileId: FILE_ID, regionId: REGION_ID, channel: 1, stokes: 0, ...values}));
    /** Answers a requirement as the backend does, with the statistics in the same order */
    const answer = (requirements: CARTA.SetStatsRequirements | undefined, values: Partial<Record<CARTA.StatsType, number>>) =>
        sendStats({regionId: requirements?.regionId, statistics: requirements?.statsConfigs[0].statsTypes?.map(statsType => ({statsType, value: values[statsType] ?? 0}))});
    const setProfile = (statsType: CARTA.StatsType, values: number[], progress: number, coordinate = "z") =>
        runInAction(() => profiles.setProfile({coordinate, statsType, values: new Float32Array(values), progress} as Parameters<SpectralProfileStore["setProfile"]>[0]));

    beforeEach(() => {
        runInAction(() => {
            state.isOpen = true;
            state.regions = observable(createRegions());
        });
        sentStats = undefined;
        sentSpectral = undefined;
        profiles = new SpectralProfileStore(FILE_ID, REGION_ID);
        cursorPixel = observable.box({x: 10, y: 10});
        requests = new RegionDataRequests({
            isOpen: () => state.isOpen,
            updateChannel: () => {},
            updateStatsRequirements: (_fileId, regionId = REGION_ID) => (sentStats = getStats()?.get(regionId)),
            updateSpectralRequirements: () => (sentSpectral = [...(getSpectral()?.values() ?? [])][0]),
            spectralRequirementsOf: () => undefined,
            spectralProfilesOf: () => profiles,
            cursorPixelOf: () => cursorPixel.get()
        });
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("statistics are asked for together with those of the widgets, and only until the answer", async () => {
        const stats = requests.requestStats(frame, REGION_ID, [MEAN, MAX]);
        await flush();
        const requirements = sentStats;
        expect(requirements?.statsConfigs).toHaveLength(1);
        expect(requirements?.statsConfigs[0].statsTypes).toEqual(expect.arrayContaining([SUM, MEAN, MAX]));

        // The statistics of the channel before, and those that a widget asked for earlier, are not the answer.
        sendStats({channel: 0, statistics: [{statsType: MEAN, value: 1}]});
        sendStats({
            statistics: [
                {statsType: SUM, value: 2},
                {statsType: MEAN, value: 1}
            ]
        });
        answer(requirements, {[SUM]: 2, [MEAN]: 3, [MAX]: 4});

        await expect(stats).resolves.toEqual({Mean: 3, Max: 4});
        // The backend has to know at once, or it also answers the next change of the region.
        expect(sentStats?.statsConfigs).toEqual(widgetStats.statsConfigs);
    });

    test("statistics from before a change of the region are not the answer", async () => {
        let acknowledge = () => {};
        state.regions[0].lastUpdate = new Promise<void>(resolve => (acknowledge = resolve));
        const stats = requests.requestStats(frame, REGION_ID, [MEAN]);
        await flush();
        expect(sentStats).toBeUndefined();
        acknowledge();
        await flush();
        const earlierRequirements = sentStats;
        answer(earlierRequirements, {[MEAN]: 1});
        await expect(stats).resolves.toEqual({Mean: 1});

        // With a widget on the region the backend answers twice after a change, so one answer is still on its way.
        const nextStats = requests.requestStats(frame, REGION_ID, [MEAN]);
        await flush();
        answer(earlierRequirements, {[MEAN]: 1});
        answer(sentStats, {[MEAN]: 2});
        await expect(nextStats).resolves.toEqual({Mean: 2});
    });

    test("overlapping requests for one statistic each get the value from after their own change", async () => {
        const answers: Promise<Record<string, number>>[] = [];
        const requirements: (CARTA.SetStatsRequirements | undefined)[] = [];
        for (let i = 0; i < 20; i++) {
            answers.push(requests.requestStats(frame, REGION_ID, [MEAN]));
            await flush();
            requirements.push(sentStats);
        }
        requirements.forEach((sent, i) => answer(sent, {[MEAN]: i}));
        await expect(Promise.all(answers)).resolves.toEqual(answers.map((_, i) => ({Mean: i})));
    });

    test("a region change that is never answered does not hold up a request forever", async () => {
        state.regions[0].lastUpdate = new Promise(() => {});
        rs.useFakeTimers();
        try {
            const stats = requests.requestStats(frame, REGION_ID, [MEAN]).catch((err: Error) => err.message);
            await rs.advanceTimersByTimeAsync(5 * 60_000);
            expect(await stats).toMatch("in time");
        } finally {
            rs.useRealTimers();
        }
        const stats = requests.requestStats(frame, REGION_ID, [MEAN]);
        runInAction(() => (state.isOpen = false));
        await expect(stats).rejects.toThrow("closed");
    });

    test("requests at the same time for one region are all answered", async () => {
        const all = Promise.all([requests.requestStats(frame, REGION_ID, [MEAN]), requests.requestStats(frame, REGION_ID, [MAX])]);
        await flush();
        // The backend can answer only the last requirements
        answer(sentStats, {[MEAN]: 1, [MAX]: 2});
        await expect(all).resolves.toEqual([{Mean: 1}, {Max: 2}]);
    });

    test("a region that the backend has not accepted does not give the statistics of the whole image", async () => {
        const image = requests.requestStats(frame, undefined, [MEAN]);
        runInAction(() => state.regions.push({regionId: RegionId.IMAGE, isClosedRegion: true, regionType: CARTA.RegionType.RECTANGLE}));
        await expect(requests.requestStats(frame, RegionId.IMAGE, [MEAN])).rejects.toThrow("not accepted");
        await expect(requests.requestSpectralProfile(frame, RegionId.IMAGE, MEAN, "z")).rejects.toThrow("not accepted");
        await flush();
        answer(sentStats, {[MEAN]: 5});
        await expect(image).resolves.toEqual({Mean: 5});
    });

    test("a request without an answer fails, but not while a profile makes progress", async () => {
        rs.useFakeTimers();
        try {
            const stats = requests.requestStats(frame, REGION_ID, [MEAN]).catch((err: Error) => err.message);
            const profile = requests.requestSpectralProfile(frame, REGION_ID, MEAN, "z");
            await rs.advanceTimersByTimeAsync(4 * 60_000);
            setProfile(MEAN, [1, NaN, NaN], 0.3);
            await rs.advanceTimersByTimeAsync(4 * 60_000);
            expect(await stats).toMatch("in time");
            setProfile(MEAN, [1, 2, 3], 1);
            expect([...(await profile)]).toEqual([1, 2, 3]);
        } finally {
            rs.useRealTimers();
        }
    });

    test("a spectral profile is given when it is complete, and not the one from before the request", async () => {
        setProfile(MEAN, [9, 9, 9], 1);
        setProfile(MAX, [9, 9, 9], 1);
        const profile = requests.requestSpectralProfile(frame, REGION_ID, MEAN, "z");
        await flush();
        expect(sentSpectral?.spectralProfiles).toEqual([{coordinate: "z", statsTypes: [MEAN]}]);

        // A widget can show the other profile, and the backend does not send that again.
        expect(profiles.getProfile("z", MAX)?.progress).toBe(1);

        setProfile(MEAN, [1, NaN, NaN], 0.3);
        setProfile(MEAN, [1, 2, 3], 1);

        expect([...(await profile)]).toEqual([1, 2, 3]);
        expect(getSpectral()).toBeUndefined();
    });

    test("a profile of the polarization before is not given for the current one", async () => {
        // A widget still has the complete profile of "z" from before the change
        setProfile(MEAN, [9, 9, 9], 1);
        const frameOfQ = {...frame, requiredPolarization: Polarizations.Q} as unknown as FrameStore;
        const profile = requests.requestSpectralProfile(frameOfQ, REGION_ID, MEAN, "z");
        await flush();
        expect(sentSpectral?.spectralProfiles).toEqual([{coordinate: "Qz", statsTypes: [MEAN]}]);
        setProfile(MEAN, [1, 2, 3], 1, "Qz");
        expect([...(await profile)]).toEqual([1, 2, 3]);
    });

    test("the profile of a point is its values", async () => {
        const profile = requests.requestSpectralProfile(frame, POINT_ID, MEAN, "z");
        await flush();
        expect(sentSpectral?.spectralProfiles).toEqual([{coordinate: "z", statsTypes: [SUM]}]);
        setProfile(SUM, [1, 2, 3], 1);
        await expect(profile).resolves.toHaveLength(3);
    });

    describe("for the cursor", () => {
        const createCursor = () => {
            const region = observable({regionId: RegionId.CURSOR, isClosedRegion: false, regionType: CARTA.RegionType.POINT, center: {x: 10, y: 10}});
            const updateCursorRegion = rs.fn(({x, y}: {x: number; y: number}) => runInAction(() => (region.center = {x: Math.round(x), y: Math.round(y)})));
            const cursorFrame = {...frame, cursorInfo: {posImageSpace: {x: 10.2, y: 20}, isInsideImage: true}, frameRegionSet: {regions: [region]}, getRegion: () => region, updateCursorRegion} as unknown as FrameStore;
            return {cursorFrame, updateCursorRegion};
        };

        test("the profile is of the pixel under the cursor, and not of the one that the backend still has", async () => {
            const {cursorFrame, updateCursorRegion} = createCursor();
            const profile = requests.requestSpectralProfile(cursorFrame, RegionId.CURSOR, MEAN, "z");
            expect(updateCursorRegion).toHaveBeenCalledTimes(1);
            await flush();

            // The answer for the last pixel was still on its way
            setProfile(SUM, [1, 1, 1], 1);
            runInAction(() => {
                profiles.resetProfilesProgress();
                cursorPixel.set({x: 10, y: 20});
            });
            setProfile(SUM, [2, 2, 2], 1);
            expect([...(await profile)]).toEqual([2, 2, 2]);
        });

        test("there is no profile when the cursor is outside the image, where the region stays at the last pixel inside it", async () => {
            const {cursorFrame} = createCursor();
            Object.assign(cursorFrame, {cursorInfo: {posImageSpace: {x: -10, y: -10}, isInsideImage: false}});
            setProfile(SUM, [1, 1, 1], 1);
            await expect(requests.requestSpectralProfile(cursorFrame, RegionId.CURSOR, MEAN, "z")).rejects.toThrow("outside");
        });

        test("the profile fails when the cursor moves to another pixel first", async () => {
            const {cursorFrame, updateCursorRegion} = createCursor();
            const profile = requests.requestSpectralProfile(cursorFrame, RegionId.CURSOR, MEAN, "z");
            await flush();
            updateCursorRegion({x: 10, y: 21});
            await expect(profile).rejects.toThrow("moved");
            expect(getSpectral()).toBeUndefined();
        });
    });

    test.each([
        ["the image", () => (state.isOpen = false)],
        ["the region", () => (state.regions = observable([]))]
    ])("a request fails when %s is closed, and is not repeated", async (_, close) => {
        const answers = [requests.requestStats(frame, REGION_ID, [MEAN]), requests.requestSpectralProfile(frame, REGION_ID, MEAN, "z")];
        answers.forEach(answer => answer.catch(() => {}));
        await flush();
        runInAction(() => void close());
        for (const answer of answers) {
            await expect(answer).rejects.toThrow("closed");
        }
        expect(getSpectral()).toBeUndefined();
    });

    test("a region that the backend would not answer for is refused", async () => {
        await expect(requests.requestStats(frame, POINT_ID, [MEAN])).rejects.toThrow();
        await expect(requests.requestStats(frame, 99, [MEAN])).rejects.toThrow();
        const text = {regionId: 6, isClosedRegion: true, isAnnotation: true, regionType: CARTA.RegionType.ANNTEXT};
        runInAction(() => state.regions.push(text));
        await expect(requests.requestStats(frame, 6, [MEAN])).rejects.toThrow("annotation");
        await expect(requests.requestSpectralProfile(frame, 6, MEAN, "z")).rejects.toThrow("annotation");
        await expect(requests.requestStats(frame, REGION_ID, [])).rejects.toThrow();
        await expect(requests.requestSpectralProfile(frame, REGION_ID, MEAN, "Qz")).rejects.toThrow("Qz");
        await expect(requests.requestSpectralProfile(frame, RegionId.IMAGE, MEAN, "z")).rejects.toThrow();
        const flatImage = {...frame, frameInfo: {fileId: FILE_ID, fileInfoExtended: {depth: 1}}} as unknown as FrameStore;
        await expect(requests.requestSpectralProfile(flatImage, REGION_ID, MEAN, "z")).rejects.toThrow();
    });
});
