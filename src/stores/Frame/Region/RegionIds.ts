/**
 * The number that the user sees for each region, such as in "Region 3", by the ID of the region. An ID belongs to one region as long as the page is
 * open, so that a script never finds another region with an ID that it knows. The numbers start from 1 again after all images are closed.
 */
const NUMBERS = new Map<number, number>();
/** The largest ID that a region of the page has or had */
let lastRegionId = 0;
/** The largest number of a region since all images were closed */
let lastRegionNumber = 0;

/**
 * Returns the ID of a new region. No two regions of the page have the same one, also when the other one is gone.
 *
 * @param requestedId - a positive ID, such as the one that a region had when its workspace was saved. The region has it as its number. It has it as its ID too, when no region of the page had it.
 */
export function newRegionId(requestedId?: number): number {
    const isRequested = requestedId !== undefined && requestedId > 0;
    const id = isRequested && !NUMBERS.has(requestedId) ? requestedId : lastRegionId + 1;
    const number = isRequested ? requestedId : lastRegionNumber + 1;
    NUMBERS.set(id, number);
    lastRegionId = Math.max(lastRegionId, id);
    lastRegionNumber = Math.max(lastRegionNumber, number);
    return id;
}

/** Returns the number that the user sees for a region. */
export function regionNumberOf(regionId: number | null | undefined): number | null | undefined {
    return NUMBERS.get(regionId ?? NaN) ?? regionId;
}

/** Counts the numbers from 1 again, after all images are closed. */
export function restartRegionNumbers() {
    lastRegionNumber = 0;
}

/** Forgets all IDs, as loading the page again does. Only tests use it. */
export function forgetRegionIds() {
    NUMBERS.clear();
    lastRegionId = 0;
    lastRegionNumber = 0;
}
