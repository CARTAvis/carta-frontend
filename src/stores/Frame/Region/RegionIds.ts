/** The largest ID that a region of the session has or had */
let lastRegionId = 0;

/**
 * Returns the ID of a new region. No two regions of the session have the same one, also in different images.
 *
 * @param requestedId - a positive ID that no region has, such as the one that a region had when its workspace was saved.
 */
export function newRegionId(requestedId?: number): number {
    const id = requestedId !== undefined && requestedId > 0 ? requestedId : lastRegionId + 1;
    lastRegionId = Math.max(lastRegionId, id);
    return id;
}

/** Counts from 1 again, after all images are closed. */
export function resetRegionIds() {
    lastRegionId = 0;
}
