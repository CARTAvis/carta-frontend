import {type CARTA} from "carta-protobuf";
import {action, makeObservable, observable} from "mobx";

import type {Plane} from "stores/Frame";
import {type ProcessedSpatialProfile, ProtobufProcessing} from "utilities";

type Coordinate = string | null | undefined; // combination of I/Q/U/V stokes & x/y spatial axis, e.g. "Ix", "Qy"

/** The pixel that a profile goes through. Each polarization has its own value. */
interface ProfilePoint extends Pick<Plane, "channel" | "pixels"> {
    value: number | null | undefined;
    x: number | null | undefined;
    y: number | null | undefined;
}

export class SpatialProfileStore {
    readonly regionId: number;
    readonly fileId: number;
    @observable private readonly points = new Map<Coordinate, ProfilePoint>();
    @observable profiles: Map<Coordinate, ProcessedSpatialProfile> = new Map<Coordinate, ProcessedSpatialProfile>();

    constructor(fileId: number = 0, regionId: number = 0) {
        makeObservable(this);
        this.fileId = fileId;
        this.regionId = regionId;
    }

    public getProfile = (coordinate: Coordinate): ProcessedSpatialProfile | undefined => {
        return this.profiles?.get(coordinate);
    };

    public getPoint = (coordinate: Coordinate): ProfilePoint | undefined => {
        return this.points.get(coordinate);
    };

    /**
     * Takes the value of the point and its profiles. `coordinates` has a name for each profile that was asked for. A point outside
     * the image has none.
     */
    @action update(plane: Pick<Plane, "channel" | "pixels">, {x, y, value, profiles}: CARTA.PointProfiles.$Properties, coordinates: string[]) {
        coordinates.forEach((coordinate, index) => {
            const profile = profiles?.[index];
            if (profile) {
                this.points.set(coordinate, {...plane, value, x, y});
                this.setProfile(coordinate, ProtobufProcessing.processSpatialProfile({...profile, coordinate}));
            } else {
                this.remove([coordinate]);
            }
        });
    }

    @action remove(coordinates: string[]) {
        coordinates.forEach(coordinate => {
            this.points.delete(coordinate);
            this.profiles.delete(coordinate);
        });
    }

    @action setProfile(coordinate: Coordinate, profile: ProcessedSpatialProfile) {
        this.profiles.set(coordinate, profile);
    }
}
