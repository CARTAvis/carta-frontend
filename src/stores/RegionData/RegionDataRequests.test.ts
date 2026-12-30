import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {observable, runInAction} from "mobx";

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
    const state = observable({isOpen: true, regions: createRegions()});
    const frame = {
        frameInfo: {fileId: FILE_ID, fileInfoExtended: {depth: 3}},
        requiredChannel: 1,
        requiredStokes: 0,
        getRegion: (id: number) => state.regions.find(region => region.regionId === id)
    } as unknown as FrameStore;

    const widgetStats = new CARTA.SetStatsRequirements({fileId: FILE_ID, regionId: REGION_ID, statsConfigs: [{coordinate: "z", statsTypes: [SUM]}]});
    let sentStats: CARTA.SetStatsRequirements | undefined;
    let sentSpectral: CARTA.SetSpectralRequirements | undefined;
    let profiles: SpectralProfileStore;
    let requests: RegionDataRequests;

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
        requests = new RegionDataRequests({
            isOpen: () => state.isOpen,
            updateStatsRequirements: (_, regionId) => (sentStats = getStats()?.get(regionId)),
            updateSpectralRequirements: () => (sentSpectral = [...(getSpectral()?.values() ?? [])][0]),
            spectralRequirementsOf: () => undefined,
            spectralProfilesOf: () => profiles
        });
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("statistics are asked for together with those of the widgets, and only until the answer", async () => {
        const stats = requests.requestStats(frame, REGION_ID, [MEAN, MAX]);
        expect(sentStats?.statsConfigs).toEqual([{coordinate: "z", statsTypes: [SUM, MEAN, MAX]}]);

        // The statistics of the channel before, and those that a widget asked for earlier, are not the answer.
        sendStats({channel: 0, statistics: [{statsType: MEAN, value: 1}]});
        sendStats({statistics: [{statsType: SUM, value: 2}]});
        sendStats({
            statistics: [
                {statsType: SUM, value: 2},
                {statsType: MEAN, value: 3},
                {statsType: MAX, value: 4}
            ]
        });

        await expect(stats).resolves.toEqual({Mean: 3, Max: 4});
        expect(getStats()?.get(REGION_ID)?.statsConfigs).toEqual(widgetStats.statsConfigs);
    });

    test("a spectral profile is given when it is complete, and not the one from before the request", async () => {
        setProfile(MEAN, [9, 9, 9], 1);
        setProfile(MAX, [9, 9, 9], 1);
        const profile = requests.requestSpectralProfile(frame, REGION_ID, MEAN, "z");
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
        expect(sentSpectral?.spectralProfiles).toEqual([{coordinate: "Qz", statsTypes: [MEAN]}]);
        setProfile(MEAN, [1, 2, 3], 1, "Qz");
        expect([...(await profile)]).toEqual([1, 2, 3]);
    });

    test("the profile of a point is its values", async () => {
        const profile = requests.requestSpectralProfile(frame, POINT_ID, MEAN, "z");
        expect(sentSpectral?.spectralProfiles).toEqual([{coordinate: "z", statsTypes: [SUM]}]);
        setProfile(SUM, [1, 2, 3], 1);
        await expect(profile).resolves.toHaveLength(3);
    });

    test.each([
        ["the image", () => (state.isOpen = false)],
        ["the region", () => (state.regions = observable([]))]
    ])("a request fails when %s is closed, and is not repeated", async (_, close) => {
        const answers = [requests.requestStats(frame, REGION_ID, [MEAN]), requests.requestSpectralProfile(frame, REGION_ID, MEAN, "z")];
        runInAction(() => void close());
        for (const answer of answers) {
            await expect(answer).rejects.toThrow("closed");
        }
        expect(getSpectral()).toBeUndefined();
    });

    test("a region that the backend would not answer for is refused", async () => {
        await expect(requests.requestStats(frame, POINT_ID, [MEAN])).rejects.toThrow();
        await expect(requests.requestStats(frame, 99, [MEAN])).rejects.toThrow();
        await expect(requests.requestSpectralProfile(frame, RegionId.IMAGE, MEAN, "z")).rejects.toThrow();
        const flatImage = {...frame, frameInfo: {fileId: FILE_ID, fileInfoExtended: {depth: 1}}} as unknown as FrameStore;
        await expect(requests.requestSpectralProfile(flatImage, REGION_ID, MEAN, "z")).rejects.toThrow();
    });
});
