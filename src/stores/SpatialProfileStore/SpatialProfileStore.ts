import {type CARTA} from "carta-protobuf";
import {action, makeObservable, observable} from "mobx";

import {type ProcessedSpatialProfile, ProtobufProcessing} from "utilities";

type Coordinate = string | null | undefined; // combination of I/Q/U/V stokes & x/y spatial axis, e.g. "Ix", "Qy"

export class SpatialProfileStore {
    readonly regionId: number;
    readonly fileId: number;
    @observable channel: number | null | undefined = undefined;
    /** The pixel value at the point, for each coordinate. The polarizations have different values. */
    @observable values: Map<Coordinate, number | null | undefined> = new Map();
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

    public getValue = (coordinate: Coordinate): number | null | undefined => {
        return this.values.get(coordinate);
    };

    @action updateFromStream(spatialProfileData: CARTA.SpatialProfileData.$Properties) {
        if (spatialProfileData) {
            this.channel = spatialProfileData.channel;
            this.x = spatialProfileData.x;
            this.y = spatialProfileData.y;
            // All profiles of a message have the same polarization, and the value is of that polarization
            spatialProfileData.profiles?.forEach(profile => {
                this.profiles.set(profile.coordinate, ProtobufProcessing.processSpatialProfile(profile));
                this.values.set(profile.coordinate, spatialProfileData.value);
            });
        }
    }

    @action setProfile(coordinate: Coordinate, profile: ProcessedSpatialProfile) {
        this.profiles.set(coordinate, profile);
    }

    @action setProfiles(profiles: Map<Coordinate, ProcessedSpatialProfile>) {
        this.profiles = profiles;
    }
}
