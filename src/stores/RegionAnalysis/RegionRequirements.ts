import {type CARTA} from "carta-protobuf";

import {type AsinhSettings} from "utilities/histogram/asinhAxis";

/** What the widgets show of each region: the image, then the region, then what is shown of it. */
export type RequirementsMap<T> = Map<number, Map<number, T>>;

/** The statistics of a polarization. The coordinate is "z" for the one that the image shows, or it begins with a name, such as "Iz". */
export interface StatsConfig {
    coordinate: string;
    statsTypes: CARTA.StatsType[];
}

export interface HistogramConfig {
    coordinate: string;
    isFixedNumBins: boolean;
    numBins: number;
    isFixedBounds: boolean;
    minPix: number;
    maxPix: number;
    /** For bins of a logarithmic axis. Left out for bins of the same width in the unit of the image */
    asinh?: AsinhSettings;
    /** For all channels of the image */
    isCube?: boolean;
}

/** The usual histogram, which comes with the tiles of the shown plane */
export const DEFAULT_HISTOGRAM: HistogramConfig = {coordinate: "z", isFixedNumBins: false, numBins: -1, isFixedBounds: false, minPix: 0, maxPix: 0};

/** A profile through a point along x or y, or a profile along a line, whose axis is empty. */
export interface SpatialConfig {
    /** The polarization and the axis, such as "Ix" */
    coordinate: string;
    axis: string;
    /** The profile is of the polarization that the image shows, also after another one is chosen. */
    isFollowingStokes: boolean;
    mip: number;
    /** The first pixel. The whole axis is needed if it is left out. */
    start?: number;
    /** The pixel after the last one */
    end?: number;
    /** Of a line, in pixels */
    width?: number;
}

/** Returns the list of a region in the map. It is made when it is not there yet. */
export function requirementsOfRegion<T>(requirements: RequirementsMap<T[]>, fileId: number, regionId: number): T[] {
    let ofFile = requirements.get(fileId);
    if (!ofFile) {
        ofFile = new Map<number, T[]>();
        requirements.set(fileId, ofFile);
    }
    let ofRegion = ofFile.get(regionId);
    if (!ofRegion) {
        ofRegion = [];
        ofFile.set(regionId, ofRegion);
    }
    return ofRegion;
}

/** Adds statistics of a polarization to those that are there already. */
export function addStatsTypes(configs: StatsConfig[], coordinate: string, statsTypes: CARTA.StatsType[]) {
    const config = configs.find(existing => existing.coordinate === coordinate);
    if (config) {
        config.statsTypes.push(...statsTypes.filter(type => !config.statsTypes.includes(type)));
    } else {
        configs.push({coordinate, statsTypes: [...statsTypes]});
    }
}
