import {CARTA} from "carta-protobuf";
import {isEqual} from "lodash";
import {autorun, runInAction, when} from "mobx";

import {RegionId} from "enums";
import {FULL_POLARIZATIONS, type Point2D} from "models";
import {BackendService} from "services";
import {type FrameStore, type RegionStore} from "stores/Frame";
import {type SpectralProfileStore} from "stores/SpectralProfileStore/SpectralProfileStore";
import {round2D} from "utilities";

/** A calculation for a large image can take minutes before the first result. */
const NO_PROGRESS_TIMEOUT_MS = 5 * 60_000;

/** The backend calculates these together. They are added to each request, so that there are enough orders to tell answers apart. */
const ADDED_STATS_TYPES = [CARTA.StatsType.NumPixels, CARTA.StatsType.Sum, CARTA.StatsType.Mean, CARTA.StatsType.RMS, CARTA.StatsType.Sigma, CARTA.StatsType.SumSq, CARTA.StatsType.Min, CARTA.StatsType.Max];

type Requirements<T> = Map<number, Map<number, T>>;

interface DataRequest {
    fileId: number;
    regionId: number;
    coordinate: string;
    statsTypes: CARTA.StatsType[];
}

interface StatsRequest extends DataRequest {
    /** The statistics that the backend was asked for since the request, in their order. */
    sentTypes: Set<string>;
}

/** Whether the backend can measure the region. It never answers for an annotation, although a text annotation counts as closed. */
function hasArea(region: RegionStore | undefined): boolean {
    return !!region?.isClosedRegion && !region.isAnnotation;
}

/** Returns the items in another order for each index, up to the number of possible orders. */
function reorder<T>(items: T[], index: number): T[] {
    const rest = items.slice();
    return items.map(() => {
        const position = index % rest.length;
        index = Math.floor(index / rest.length);
        return rest.splice(position, 1)[0];
    });
}

/** What the requests need from the application. */
export interface RegionDataHost {
    isOpen: (frame: FrameStore) => boolean;
    /** Sends the channel of the image to the backend when that does not happen by itself. */
    updateChannel: (frame: FrameStore) => void;
    /** Sends the requirements that have changed to the backend, with those of a region again when it is given. */
    updateStatsRequirements: (fileId: number, repeatedRegionId?: number) => void;
    updateSpectralRequirements: () => void;
    spectralRequirementsOf: (fileId: number, regionId: number) => CARTA.SetSpectralRequirements | undefined;
    spectralProfilesOf: (fileId: number, regionId: number) => SpectralProfileStore | undefined;
    /** The last pixel that the backend has sent values of for the cursor. */
    cursorPixelOf: (fileId: number) => {x?: number | null; y?: number | null} | undefined;
}

/**
 * Requests for data of a region that no widget shows.
 *
 * The backend sends statistics and spectral profiles for as long as the requirements of a region ask for them, and new
 * requirements replace the earlier ones. So each request is added to the requirements of the widgets until it has its answer.
 */
export class RegionDataRequests {
    private readonly statsRequests = new Set<StatsRequest>();
    private statsRequestCount = 0;
    private readonly spectralRequests = new Set<DataRequest>();

    constructor(private readonly host: RegionDataHost) {}

    addStatsRequirements(requirements: Requirements<CARTA.SetStatsRequirements>): void {
        this.statsRequests.forEach(request => {
            const region = this.requirementsOf(requirements, request, () => new CARTA.SetStatsRequirements({fileId: request.fileId, regionId: request.regionId, statsConfigs: []}));
            region.statsConfigs = this.withRequest(region.statsConfigs, {...request, statsTypes: [...request.statsTypes, ...ADDED_STATS_TYPES]});
        });
        // The backend answers in the order of the requirements. So a different order for each request tells its answer from
        // earlier ones that are still on their way, such as those for a widget after a change of the region.
        this.statsRequests.forEach(({fileId, regionId, coordinate, sentTypes}) => {
            const config = requirements
                .get(fileId)
                ?.get(regionId)
                ?.statsConfigs.find(statsConfig => statsConfig.coordinate === coordinate);
            const orderedTypes = reorder(
                (config?.statsTypes ?? []).sort((a, b) => a - b),
                this.statsRequestCount
            );
            if (config) {
                config.statsTypes = orderedTypes;
            }
            sentTypes.add(orderedTypes.join());
        });
    }

    addSpectralRequirements(requirements: Requirements<CARTA.SetSpectralRequirements>): void {
        this.spectralRequests.forEach(request => {
            const region = this.requirementsOf(requirements, request, () => new CARTA.SetSpectralRequirements({fileId: request.fileId, regionId: request.regionId, spectralProfiles: []}));
            region.spectralProfiles = this.withRequest(region.spectralProfiles, request);
        });
    }

    /** @throws an error when the region has no statistics, or when it or the image is closed before the answer. */
    async requestStats(frame: FrameStore, requestedRegionId: number | undefined, statsTypes: CARTA.StatsType[]): Promise<Record<string, number>> {
        const fileId = frame.frameInfo.fileId;
        const regionId = requestedRegionId ?? RegionId.IMAGE;
        if (!statsTypes.length) {
            throw new Error("There are no statistics to calculate");
        }
        if (requestedRegionId !== undefined) {
            await this.untilRegionIsSet(frame, regionId);
        }
        if (regionId !== RegionId.IMAGE && !hasArea(frame.getRegion(regionId))) {
            throw new Error(`Region ${regionId} does not exist, or is an annotation or not a closed shape`);
        }
        this.host.updateChannel(frame);
        const request: StatsRequest = {fileId, regionId, coordinate: "z", statsTypes, sentTypes: new Set()};
        this.statsRequestCount++;
        this.statsRequests.add(request);
        try {
            return await this.untilClosed(frame, regionId, resolve => {
                const subscription = BackendService.Instance.statsStream.subscribe(({fileId: id, regionId: statsRegionId, channel, stokes, statistics}) => {
                    const isAnswer = id === fileId && statsRegionId === regionId && channel === frame.requiredChannel && stokes === frame.requiredStokes;
                    const values = statistics.filter(({statsType}) => statsTypes.includes(statsType as CARTA.StatsType));
                    if (isAnswer && request.sentTypes.has(statistics.map(({statsType}) => statsType).join())) {
                        resolve(Object.fromEntries(values.map(({statsType, value}) => [CARTA.StatsType[statsType as CARTA.StatsType], value ?? NaN])));
                    }
                });
                this.host.updateStatsRequirements(fileId, regionId);
                return () => subscription.unsubscribe();
            });
        } finally {
            this.statsRequests.delete(request);
            // Otherwise the backend also answers the next change of the region, and that can be taken for the answer to a later request.
            this.host.updateStatsRequirements(fileId);
        }
    }

    /** @throws an error when the region has no spectral profile, when it or the image is closed before the answer, or when the cursor is outside the image or its region moves to another pixel before it. */
    async requestSpectralProfile(frame: FrameStore, regionId: number, statsType: CARTA.StatsType, requestedCoordinate: string): Promise<Float32Array | Float64Array> {
        const fileId = frame.frameInfo.fileId;
        const cursor = regionId === RegionId.CURSOR ? this.sendCursor(frame) : undefined;
        await this.untilRegionIsSet(frame, regionId);
        const region = frame.getRegion(regionId);
        const isPoint = region?.regionType === CARTA.RegionType.POINT;
        if (!(frame.frameInfo.fileInfoExtended.depth > 1)) {
            throw new Error("The image has no spectral axis");
        }
        if (!isPoint && !hasArea(region)) {
            throw new Error(`Region ${regionId} does not exist, or is an annotation or not a point or a closed shape`);
        }
        if (requestedCoordinate !== "z" && !frame.coordinateOptionsZ.some(({value}) => value === requestedCoordinate)) {
            throw new Error(`The image has no profile ${requestedCoordinate}`);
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
            return await this.untilClosed(frame, regionId, (resolve, restartTimeout, reject) => {
                this.host.updateSpectralRequirements();
                return autorun(() => {
                    const profile = getProfile();
                    // A profile does not say which pixel it is of, but the backend sends the values of a new pixel before its profile
                    const answeredPixel = cursor && this.host.cursorPixelOf(fileId);
                    if (cursor && !isEqual(cursor.region.center, cursor.pixel)) {
                        reject(new Error("The cursor moved to another pixel"));
                    } else if (profile && profile.progress >= 1 && (!answeredPixel || (answeredPixel.x === cursor.pixel.x && answeredPixel.y === cursor.pixel.y))) {
                        resolve(profile.values?.slice() ?? new Float32Array());
                    } else {
                        restartTimeout();
                    }
                });
            });
        } finally {
            this.spectralRequests.delete(request);
        }
    }

    /** Sends the pixel under the cursor now, because that normally waits for earlier moves. Returns that pixel, with the region that follows the cursor. */
    private sendCursor(frame: FrameStore): {region: RegionStore; pixel: Point2D} | undefined {
        const region = frame.frameRegionSet.regions.find(({regionId}) => regionId === RegionId.CURSOR);
        const position = frame.cursorInfo?.posImageSpace;
        if (position && !frame.cursorInfo?.isInsideImage) {
            throw new Error("The cursor is outside the image");
        }
        if (region && position && !isEqual(region.center, round2D(position))) {
            frame.updateCursorRegion(position);
        }
        return region && {region, pixel: {...region.center}};
    }

    /** @throws an error when the backend does not know the region, or has refused its last change. */
    private async untilRegionIsSet(frame: FrameStore, regionId: number): Promise<void> {
        const region = frame.getRegion(regionId);
        // A region has a temporary ID below 0 until the backend accepts it, and the first one is also the ID of the whole image.
        if (region && regionId < 0) {
            throw new Error("The backend has not accepted the region. Use addRegionAsync to wait for it");
        }
        const lastUpdate = region?.lastUpdate;
        const isAccepted =
            !lastUpdate ||
            (await this.untilClosed<boolean>(frame, regionId, resolve => {
                lastUpdate.then(
                    () => resolve(true),
                    () => resolve(false)
                );
                return () => {};
            }));
        if (!isAccepted) {
            throw new Error("The backend refused the last change of the region");
        }
    }

    /** Waits for `start` to resolve. It returns how to stop waiting. */
    private untilClosed<T>(frame: FrameStore, regionId: number, start: (resolve: (value: T) => void, restartTimeout: () => void, reject: (reason: Error) => void) => () => void): Promise<T> {
        let stop = () => {};
        let stopWatching = () => {};
        let timer: ReturnType<typeof setTimeout> | undefined;
        const answer = new Promise<T>((resolve, reject) => {
            const restartTimeout = () => {
                clearTimeout(timer);
                timer = setTimeout(() => reject(new Error("The backend did not answer in time")), NO_PROGRESS_TIMEOUT_MS);
            };
            restartTimeout();
            stopWatching = when(
                () => !this.host.isOpen(frame) || (regionId !== RegionId.IMAGE && !frame.getRegion(regionId)),
                () => reject(new Error("The image or the region was closed"))
            );
            stop = start(resolve, restartTimeout, reject);
        });
        return answer.finally(() => {
            clearTimeout(timer);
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
