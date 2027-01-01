import {type AppStore, CatalogStore, type ColorBlendingStore} from "stores";
import {type FrameStore, type RegionStore} from "stores/Frame";
import {isChangedByUser} from "stores/Frame/Region/regionOrigin";

import {removeCatalog} from "./CatalogJobs";
import {type ScriptActivity} from "./ScriptActivity";
import {ScriptingError} from "./ScriptingJob";
import {closeWidget, listWidgets} from "./WidgetTools";

const KINDS = ["widget", "region", "contours", "vectorOverlay", "catalog", "colorBlending", "image"] as const;

export type AddedKind = (typeof KINDS)[number];

/** Something that a script has added to the session. */
export interface AddedObject {
    kind: AddedKind;
    /** The ID of the region, the catalog, the color blending, the widget or the image. For an overlay, the ID of its image. */
    id: number | string;
    name: string;
    /** The image that has the region. */
    fileId?: number;
    /** Why `removeAdded` leaves it: the user has changed it, or something of the user needs it. Null when it can go. */
    keptBecause: string | null;
}

interface Removable extends AddedObject {
    remove: () => void;
}

/** The regions of an image that has its own. A matched image has those of its reference. */
function ownRegionsOf(frame: FrameStore): RegionStore[] {
    return frame.spatialReference ? [] : frame.regionSet.editableRegionsList;
}

/** Says what of the user would be lost with an image, or returns null. */
function needOfImage(appStore: AppStore, activity: ScriptActivity, frame: FrameStore): string | null {
    const isOfUser = (item: object) => !activity.isAdded(item);
    if (ownRegionsOf(frame).some(region => isOfUser(region) || isChangedByUser(region))) {
        return "it has regions of the user";
    }
    if (appStore.frames.some(other => other !== frame && isOfUser(other) && [other.spatialReference, other.spectralReference, other.rasterScalingReference].includes(frame))) {
        return "an image of the user is matched to it";
    }
    if (appStore.imageViewConfigStore.colorBlendingImages.some(blending => isOfUser(blending) && blending.frames.includes(frame))) {
        return "it is in a color blending of the user";
    }
    if (CatalogStore.Instance.catalogsOn(frame.frameInfo.fileId).some(catalogId => !activity.isCatalogAdded(catalogId))) {
        return "it has catalogs of the user";
    }
    return null;
}

function removablesOf(appStore: AppStore, activity: ScriptActivity): Removable[] {
    const {frames, imageViewConfigStore} = appStore;
    const isAdded = (item: object) => activity.isAdded(item);
    const nameOf = (frame: FrameStore) => frame.filename;
    const regions = frames.flatMap(frame =>
        ownRegionsOf(frame)
            .filter(isAdded)
            .map((region): [FrameStore, RegionStore] => [frame, region])
    );
    // Something on an image comes before the image.
    return [
        ...listWidgets(appStore)
            .filter(widget => activity.addedWidgets.has(widget.id))
            .map((widget): Removable => ({kind: "widget", id: widget.id, name: widget.title, keptBecause: null, remove: () => closeWidget(appStore, widget.id)})),
        ...regions.map(([frame, region]): Removable => ({
            kind: "region",
            id: region.regionId,
            name: region.name,
            fileId: frame.frameInfo.fileId,
            keptBecause: isChangedByUser(region) ? "the user has changed it, or it changed while a script was working" : null,
            remove: () => frame.regionSet.deleteRegion(region)
        })),
        ...frames
            .filter(frame => frame.contourConfig.isEnabled && activity.addedContours.has(frame))
            .map((frame): Removable => ({kind: "contours", id: frame.frameInfo.fileId, name: nameOf(frame), keptBecause: null, remove: () => frame.clearContours(true)})),
        ...frames
            .filter(frame => frame.vectorOverlayConfig.isEnabled && activity.addedVectorOverlays.has(frame))
            .map((frame): Removable => ({kind: "vectorOverlay", id: frame.frameInfo.fileId, name: nameOf(frame), keptBecause: null, remove: () => frame.clearVectorOverlay(true)})),
        ...Array.from(CatalogStore.Instance.catalogProfileStores)
            .filter(([catalogId]) => activity.isCatalogAdded(catalogId))
            .map(([catalogId, catalog]): Removable => ({kind: "catalog", id: catalogId, name: catalog.catalogInfo.fileInfo.name ?? "", keptBecause: null, remove: () => removeCatalog(catalogId)})),
        ...imageViewConfigStore.colorBlendingImages
            .filter(isAdded)
            .map((blending: ColorBlendingStore): Removable => ({kind: "colorBlending", id: blending.id, name: blending.filename, keptBecause: null, remove: () => imageViewConfigStore.removeColorBlending(blending)})),
        ...frames.filter(isAdded).map((frame): Removable => ({kind: "image", id: frame.frameInfo.fileId, name: nameOf(frame), keptBecause: needOfImage(appStore, activity, frame), remove: () => void appStore.closeFile(frame, false)}))
    ];
}

function describe({remove: _remove, ...object}: Removable): AddedObject {
    return object;
}

/** Lists what scripts have added to the session and is still there. */
export function listAdded(appStore: AppStore, activity: ScriptActivity): AddedObject[] {
    return removablesOf(appStore, activity).map(describe);
}

/**
 * Removes what scripts have added, but nothing that the user has changed since, and no image that something of the user needs. Settings that
 * a script has changed stay.
 *
 * @param kinds - removes only these kinds.
 * @returns what was removed, and what is left with the reason.
 * @throws A `ScriptingError` for a kind that does not exist.
 */
export function removeAdded(appStore: AppStore, activity: ScriptActivity, kinds?: AddedKind[] | null): {removed: AddedObject[]; kept: AddedObject[]} {
    const [removed, kept]: AddedObject[][] = [[], []];
    if (kinds && !(Array.isArray(kinds) && kinds.every(kind => KINDS.includes(kind)))) {
        throw new ScriptingError("invalid_settings", `Give the kinds as a list of: ${KINDS.join(", ")}`, "kinds");
    }
    for (const object of removablesOf(appStore, activity).filter(({kind}) => !kinds || kinds.includes(kind))) {
        if (object.keptBecause === null) {
            object.remove();
            removed.push(describe(object));
        } else {
            kept.push(describe(object));
        }
    }
    return {removed, kept};
}
