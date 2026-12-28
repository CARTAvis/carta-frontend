import {type CARTA} from "carta-protobuf";
import {action, makeObservable, observable} from "mobx";

import {type ProcessedSpatialProfile, ProtobufProcessing} from "utilities";

type Coordinate = string | null | undefined; // combination of I/Q/U/V stokes & x/y spatial axis, e.g. "Ix", "Qy"

export class SpatialProfileStore {
    readonly regionId: number;
    readonly fileId: number;
    @observable channel: number | null | undefined = undefined;
    @observable value: number | null | undefined = undefined;
    @observable x: number | null | undefined = undefined;
    @observable y: number | null | undefined = undefined;
    @observable profiles: Map<Coordinate, ProcessedSpatialProfile> = new Map<Coordinate, ProcessedSpatialProfile>();

    constructor(fileId: number = 0, regionId: number = 0) {
        makeObservable(this);
        this.fileId = fileId;
        this.regionId = regionId;
    }

    public getProfile = (coordinate: Coordinate): ProcessedSpatialProfile | undefined => {
        return this.profiles?.get(coordinate);
    };

    /** Takes the value of the point and its profiles. `coordinates` has a name for each profile. */
    @action update(channel: number, {x, y, value, profiles}: CARTA.PointProfiles.$Properties, coordinates: string[]) {
        this.channel = channel;
        this.value = value;
        this.x = x;
        this.y = y;
        profiles?.forEach((profile, index) => {
            const coordinate = coordinates[index];
            this.profiles.set(coordinate, ProtobufProcessing.processSpatialProfile({...profile, coordinate}));
        });
    }

    @action setProfile(coordinate: Coordinate, profile: ProcessedSpatialProfile) {
        this.profiles.set(coordinate, profile);
    }

    @action setProfiles(profiles: Map<Coordinate, ProcessedSpatialProfile>) {
        this.profiles = profiles;
    }
}
