import {type CARTA} from "carta-protobuf";
import {action, makeObservable, observable, ObservableMap} from "mobx";
import type {ProcessedSpectralProfile} from "utilities";

import type {Pixels} from "stores/Frame";

type Coordinate = string;

/** A profile with the pixels that it was calculated from */
export interface ShownSpectralProfile extends ProcessedSpectralProfile {
    pixels?: Pixels;
}

export class SpectralProfileStore {
    readonly fileId: number;
    readonly regionId: number;
    @observable profiles: Map<Coordinate, ObservableMap<CARTA.StatsType, ShownSpectralProfile>> = new Map<Coordinate, ObservableMap<CARTA.StatsType, ShownSpectralProfile>>();

    constructor(fileId: number = 0, regionId: number = 0) {
        makeObservable(this);
        this.fileId = fileId;
        this.regionId = regionId;
    }

    public getProfile = (coordinate: Coordinate, statsType: CARTA.StatsType): ShownSpectralProfile | null | undefined => {
        const coordinateMap = this.profiles.get(coordinate);
        if (coordinateMap) {
            return coordinateMap.get(statsType);
        }
        return null;
    };

    /** The profiles stay until the new ones come, but they say that they are not complete. */
    @action resetProgress = (coordinate: Coordinate, statsTypes: CARTA.StatsType[]) => {
        const profiles = this.profiles.get(coordinate);
        statsTypes.forEach(statsType => {
            const profile = profiles?.get(statsType);
            if (profile) {
                profile.progress = 0;
            }
        });
    };

    @action removeProfiles = (coordinate: Coordinate, statsTypes: CARTA.StatsType[]) => {
        statsTypes.forEach(statsType => this.profiles.get(coordinate)?.delete(statsType));
    };

    @action setProfile = (profile: ShownSpectralProfile) => {
        let coordinateMap = this.profiles.get(profile.coordinate ?? "");
        if (!coordinateMap) {
            coordinateMap = new ObservableMap<CARTA.StatsType, ShownSpectralProfile>();
            if (profile.coordinate) {
                this.profiles.set(profile.coordinate, coordinateMap);
            }
        }
        if (profile.statsType !== undefined && profile.statsType !== null) {
            coordinateMap.set(profile.statsType, profile);
        }
    };
}
