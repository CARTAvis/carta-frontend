import {type RegionStore} from "./RegionStore";

const ADDED_BY_SCRIPT = new WeakSet<RegionStore>();
const CHANGED_BY_USER = new WeakSet<RegionStore>();

export function markAddedByScript(region: RegionStore) {
    ADDED_BY_SCRIPT.add(region);
}

/** Whether a script has added the region. */
export function isAddedByScript(region: RegionStore): boolean {
    return ADDED_BY_SCRIPT.has(region);
}

export function markChangedByUser(region: RegionStore) {
    CHANGED_BY_USER.add(region);
}

/** Whether the user has changed the region since a script uses the session. */
export function isChangedByUser(region: RegionStore): boolean {
    return CHANGED_BY_USER.has(region);
}

/** Copies who made the region, for a copy on an image that is matched. */
export function copyRegionOrigin(from: RegionStore, to: RegionStore) {
    for (const regions of [ADDED_BY_SCRIPT, CHANGED_BY_USER]) {
        if (regions.has(from)) {
            regions.add(to);
        }
    }
}
