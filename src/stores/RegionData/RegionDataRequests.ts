import {CARTA} from "carta-protobuf";
import {runInAction, when} from "mobx";

import {RegionId} from "enums";
import {FULL_POLARIZATIONS} from "models";
import {BackendService} from "services";
import {type FrameStore} from "stores/Frame";
import {type SpectralProfileStore} from "stores/SpectralProfileStore/SpectralProfileStore";

type Requirements<T> = Map<number, Map<number, T>>;

interface DataRequest {
    fileId: number;
    regionId: number;
    coordinate: string;
    statsTypes: CARTA.StatsType[];
}

/** What the requests need from the application. */
export interface RegionDataHost {
    isOpen: (frame: FrameStore) => boolean;
    /** Sends the requirements that have changed to the backend, with those of a region again when it is given. */
    updateStatsRequirements: (fileId: number, regionId: number) => void;
    updateSpectralRequirements: () => void;
    spectralRequirementsOf: (fileId: number, regionId: number) => CARTA.SetSpectralRequirements | undefined;
    spectralProfilesOf: (fileId: number, regionId: number) => SpectralProfileStore | undefined;
}

/**
 * Requests for data of a region that no widget shows.
 *
 * The backend sends statistics and spectral profiles for as long as the requirements of a region ask for them, and new
 * requirements replace the earlier ones. So each request is added to the requirements of the widgets until it has its answer.
 */
export class RegionDataRequests {
    private readonly statsRequests = new Set<DataRequest>();
    private readonly spectralRequests = new Set<DataRequest>();

    constructor(private readonly host: RegionDataHost) {}

    addStatsRequirements(requirements: Requirements<CARTA.SetStatsRequirements>): void {
        this.statsRequests.forEach(request => {
            const region = this.requirementsOf(requirements, request, () => new CARTA.SetStatsRequirements({fileId: request.fileId, regionId: request.regionId, statsConfigs: []}));
            region.statsConfigs = this.withRequest(region.statsConfigs, request);
        });
    }

    addSpectralRequirements(requirements: Requirements<CARTA.SetSpectralRequirements>): void {
        this.spectralRequests.forEach(request => {
            const region = this.requirementsOf(requirements, request, () => new CARTA.SetSpectralRequirements({fileId: request.fileId, regionId: request.regionId, spectralProfiles: []}));
            region.spectralProfiles = this.withRequest(region.spectralProfiles, request);
        });
    }

    /** @throws an error when the region has no statistics, or when it or the image is closed before the answer. */
    async requestStats(frame: FrameStore, regionId: number, statsTypes: CARTA.StatsType[]): Promise<Record<string, number>> {
        const fileId = frame.frameInfo.fileId;
        if (regionId !== RegionId.IMAGE && !frame.getRegion(regionId)?.isClosedRegion) {
            throw new Error(`Region ${regionId} does not exist, or is not a closed shape`);
        }
        const request: DataRequest = {fileId, regionId, coordinate: "z", statsTypes};
        this.statsRequests.add(request);
        try {
            return await this.untilClosed(frame, regionId, resolve => {
                const subscription = BackendService.Instance.statsStream.subscribe(({fileId: id, regionId: statsRegionId, channel, stokes, statistics}) => {
                    const isAnswer = id === fileId && statsRegionId === regionId && channel === frame.requiredChannel && stokes === frame.requiredStokes;
                    const values = statistics.filter(({statsType}) => statsTypes.includes(statsType as CARTA.StatsType));
                    if (isAnswer && values.length) {
                        resolve(Object.fromEntries(values.map(({statsType, value}) => [CARTA.StatsType[statsType as CARTA.StatsType], value ?? NaN])));
                    }
                });
                this.host.updateStatsRequirements(fileId, regionId);
                return () => subscription.unsubscribe();
            });
        } finally {
            this.statsRequests.delete(request);
        }
    }

    /** @throws an error when the region has no spectral profile, or when it or the image is closed before the answer. */
    async requestSpectralProfile(frame: FrameStore, regionId: number, statsType: CARTA.StatsType, requestedCoordinate: string): Promise<Float32Array | Float64Array> {
        const fileId = frame.frameInfo.fileId;
        const region = frame.getRegion(regionId);
        const isPoint = region?.regionType === CARTA.RegionType.POINT;
        if (!(frame.frameInfo.fileInfoExtended.depth > 1)) {
            throw new Error("The image has no spectral axis");
        }
        if (!isPoint && !region?.isClosedRegion) {
            throw new Error(`Region ${regionId} does not exist, or is not a point or a closed shape`);
        }
        // Profiles of "z" stay marked as complete when the polarization changes, so ask for the polarization by name.
        const polarization = FULL_POLARIZATIONS.get(frame.requiredPolarization);
        const coordinate = requestedCoordinate === "z" && polarization ? `${polarization}z` : requestedCoordinate;
        // The backend gives the values at a point as their sum.
        const type = isPoint ? CARTA.StatsType.Sum : statsType;
        const getProfile = () => this.host.spectralProfilesOf(fileId, regionId)?.getProfile(coordinate, type);
        const isRequired = this.host.spectralRequirementsOf(fileId, regionId)?.spectralProfiles.some(config => config.coordinate === coordinate && config.statsTypes?.includes(type));
        const earlierProfile = getProfile();
        if (!isRequired && earlierProfile) {
            // It can be out of date, and the backend sends a new one. The profiles that widgets show stay as they are.
            runInAction(() => (earlierProfile.progress = 0));
        }
        const request: DataRequest = {fileId, regionId, coordinate, statsTypes: [type]};
        this.spectralRequests.add(request);
        try {
            return await this.untilClosed(frame, regionId, resolve => {
                this.host.updateSpectralRequirements();
                return when(
                    () => (getProfile()?.progress ?? 0) >= 1,
                    () => resolve(getProfile()?.values?.slice() ?? new Float32Array())
                );
            });
        } finally {
            this.spectralRequests.delete(request);
        }
    }

    /** Waits for `start` to resolve. It returns how to stop waiting. */
    private untilClosed<T>(frame: FrameStore, regionId: number, start: (resolve: (value: T) => void) => () => void): Promise<T> {
        let stop = () => {};
        let stopWatching = () => {};
        const answer = new Promise<T>((resolve, reject) => {
            stopWatching = when(
                () => !this.host.isOpen(frame) || (regionId !== RegionId.IMAGE && !frame.getRegion(regionId)),
                () => reject(new Error("The image or the region was closed"))
            );
            stop = start(resolve);
        });
        return answer.finally(() => {
            stop();
            stopWatching();
        });
    }

    private requirementsOf<T>(requirements: Requirements<T>, {fileId, regionId}: DataRequest, create: () => T): T {
        const image = requirements.get(fileId) ?? new Map<number, T>();
        const region = image.get(regionId) ?? create();
        requirements.set(fileId, image.set(regionId, region));
        return region;
    }

    private withRequest<T extends {coordinate?: string | null; statsTypes?: CARTA.StatsType[] | null}>(configs: T[], {coordinate, statsTypes}: DataRequest) {
        const others = configs.filter(config => config.coordinate !== coordinate);
        const current = configs.filter(config => config.coordinate === coordinate).flatMap(config => config.statsTypes ?? []);
        return [...others, {coordinate, statsTypes: [...new Set([...current, ...statsTypes])]}];
    }
}
