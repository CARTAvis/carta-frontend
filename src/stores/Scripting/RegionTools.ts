import {CARTA} from "carta-protobuf";
import {flowResult, runInAction} from "mobx";

import {type Point2D} from "models";
import {type AppStore} from "stores";
import {CURSOR_REGION_ID, type FrameStore, type RegionStore, TextAnnotationStore} from "stores/Frame";
import {ellipseInReference, type ImageEllipse} from "stores/Frame/Region/ellipseInReference";
import {isAddedByScript} from "stores/Frame/Region/regionOrigin";
import {isAnnulusRegionType, refuseAnnulusAxes} from "utilities/region/region";
import {errorCodeOf, messageOf} from "utilities/scripting/errors";

import {openFrameOf} from "./AnalysisJobs";
import {type AnimationState, animationStateOf} from "./AnimationJob";
import {type DrawnScaleBar, drawnScaleBarOf} from "./ImageOverlays";
import {imageOf} from "./ImageSettings";
import {ScriptingError} from "./ScriptingJob";
import {type TextBox, textBoxOf} from "./TextBox";
import {listWidgets, type ScriptingWidget} from "./WidgetTools";

/** The most regions of one image that a state lists. An imported file can have thousands. */
const MAX_LISTED_REGIONS = 100;

/** A region or an annotation as a script reads it. The coordinates are pixels of the image that has the regions. */
export interface ScriptingRegion {
    regionId: number;
    name: string;
    regionType: CARTA.RegionType;
    center: Point2D;
    size: Point2D;
    /** Only for an annulus: its inner semi-axes, where `size` has the outer ones. */
    innerSize?: Point2D;
    rotation: number;
    color: string;
    isLocked: boolean;
    isVisible: boolean;
    isSelected: boolean;
    isAddedByScript: boolean;
    /** Only for a text annotation. */
    text?: string;
}

/** The regions of an image. Images that are spatially matched have the same ones. */
export interface ScriptingRegions {
    fileId: number;
    /** The image that has the regions: this one, or its spatial reference. */
    ownerId: number;
    /** The other open images with the same regions. */
    sharedWith: number[];
    /** The number of regions, without the cursor. */
    /** The scale bar that the image shows, or null. */
    scaleBar: DrawnScaleBar | null;
    count: number;
    /** The regions that the user has selected, in the order of the selection. */
    selectedRegionIds: number[];
    /** The first regions, at most 100, with the selected ones first. */
    regions?: ScriptingRegion[];
}

export interface ScriptingState {
    images: ScriptingRegions[];
    widgets: ScriptingWidget[];
    animation: AnimationState;
}

function descriptionOf(region: RegionStore, isSelected: boolean): ScriptingRegion {
    return {
        regionId: region.regionId,
        name: region.name,
        regionType: region.regionType,
        center: {x: region.center.x, y: region.center.y},
        size: {x: region.size.x, y: region.size.y},
        ...(isAnnulusRegionType(region.regionType) ? {innerSize: {...region.innerSize}} : {}),
        rotation: region.rotation,
        color: region.color,
        isLocked: region.isLocked,
        isVisible: region.isVisible,
        isSelected,
        isAddedByScript: isAddedByScript(region),
        ...(region instanceof TextAnnotationStore ? {text: region.text} : {})
    };
}

function sharedWith({frames}: AppStore, frame: FrameStore): number[] {
    return frames.filter(other => other !== frame && other.regionSet === frame.regionSet).map(other => other.frameInfo.fileId);
}

function regionsOf(appStore: AppStore, frame: FrameStore, isDetailed: boolean): ScriptingRegions {
    const {regionSet} = frame;
    const {editableRegionsList: regions, selectedRegionIds} = regionSet;
    const isSelected = (region: RegionStore) => selectedRegionIds.has(region.regionId);
    return {
        fileId: frame.frameInfo.fileId,
        ownerId: (frame.spatialReference ?? frame).frameInfo.fileId,
        sharedWith: sharedWith(appStore, frame),
        count: regions.length,
        scaleBar: drawnScaleBarOf(frame),
        selectedRegionIds: Array.from(selectedRegionIds),
        ...(isDetailed ? {regions: [...regions.filter(isSelected), ...regions.filter(region => !isSelected(region))].slice(0, MAX_LISTED_REGIONS).map(region => descriptionOf(region, isSelected(region)))} : {})
    };
}

/**
 * Returns what a script needs to know beside the settings of the images: the regions and the selection, the widgets and the animator.
 *
 * @param isDetailed - lists each region. Otherwise only the number of regions and the selection.
 */
export function stateOf(appStore: AppStore, isDetailed: boolean = false): ScriptingState {
    return {images: appStore.frames.map(frame => regionsOf(appStore, frame, isDetailed)), widgets: listWidgets(appStore), animation: animationStateOf(appStore)};
}

/** @throws A `ScriptingError` when the image has no such region. */
function regionOf(frame: FrameStore, regionId: unknown, parameter: string): RegionStore {
    const region = typeof regionId === "number" && regionId !== CURSOR_REGION_ID ? frame.getRegion(regionId) : undefined;
    if (!region) {
        throw new ScriptingError("unknown_region", `Image ${frame.frameInfo.fileId} has no region with the ID ${String(regionId)}`, parameter);
    }
    return region;
}

/** @throws A `ScriptingError` when the value is not a list of IDs of regions of the image. */
function regionsWithIds(frame: FrameStore, regionIds: unknown, parameter: string): RegionStore[] {
    if (!Array.isArray(regionIds)) {
        throw new ScriptingError("invalid_settings", "Give the IDs of the regions as a list", parameter);
    }
    return regionIds.map((regionId, i) => regionOf(frame, regionId, `${parameter}[${i}]`));
}

/**
 * Selects regions of an image, as a click in the region list does. An empty list selects none.
 *
 * @throws A `ScriptingError` when the image is not open, or has no such region.
 */
export function selectRegions(appStore: AppStore, fileId: number, regionIds: number[]): void {
    const frame = imageOf(appStore, fileId);
    const regions = regionsWithIds(frame, regionIds, "regionIds");
    frame.regionSet.setSelectionByIds(regions.map(region => region.regionId));
}

/** The methods of a region that take numbers in the pixels of the image that has the regions. */
const PIXEL_METHODS = ["setCenter", "setControlPoint", "setControlPoints", "setLength", "setSize"];

/**
 * Checks that the regions still belong to the image that a script converted its coordinates with. A user can match or unmatch the image in between.
 *
 * @throws A `ScriptingError` when they belong to another image now.
 */
function checkRegionOwner(frame: FrameStore, ownerId: number) {
    const {fileId} = (frame.spatialReference ?? frame).frameInfo;
    if (fileId !== ownerId) {
        throw new ScriptingError("region_owner_changed", `The regions are in the pixels of image ${fileId} now, and not of image ${ownerId}, because the matching was changed at the same time`);
    }
}

/**
 * Adds a region whose numbers are in the pixels of the image `ownerId`, and returns its ID.
 *
 * @throws A `ScriptingError` when the image is not open, or when its regions belong to another image now. Then nothing has changed.
 */
export async function addRegion(appStore: AppStore, fileId: number, ownerId: number, type: CARTA.RegionType, points: Point2D[], rotation: number, name: string): Promise<number> {
    const frame = imageOf(appStore, fileId);
    checkRegionOwner(frame, ownerId);
    return (await frame.regionSet.addRegionAsync(type, points, rotation, name)).regionId;
}

/**
 * Changes the place or the size of a region, with numbers in the pixels of the image `ownerId`.
 *
 * @param method - one of `PIXEL_METHODS`.
 * @throws A `ScriptingError` when there is no such region or method, or when the regions belong to another image now. Then nothing has changed.
 */
export function changeRegion(appStore: AppStore, fileId: number, ownerId: number, regionId: number, method: string, args: unknown[]): void {
    const frame = imageOf(appStore, fileId);
    checkRegionOwner(frame, ownerId);
    const region = regionOf(frame, regionId, "regionId");
    const change = PIXEL_METHODS.includes(method) ? (region as unknown as Record<string, unknown>)[method] : undefined;
    if (typeof change !== "function") {
        throw new ScriptingError("unsupported_region", `Region ${regionId} has no method ${method}`, "method");
    }
    change.apply(region, args);
}

/**
 * Draws ellipses of an image, such as the components of a fit, as annotations. Their numbers are in the pixels of this image, also if it is
 * matched and another image has the regions.
 *
 * @throws A `ScriptingError` when the image is not open, or when the spatial reference has no place for one of them. Nothing is drawn then.
 */
export async function addEllipses(appStore: AppStore, fileId: number, ellipses: (ImageEllipse & {name?: string})[]): Promise<{regionId: number; regionType: CARTA.RegionType}[]> {
    const frame = imageOf(appStore, fileId);
    const isPoint = (value: Point2D | undefined) => Number.isFinite(value?.x) && Number.isFinite(value?.y);
    if (!Array.isArray(ellipses) || !ellipses.every(ellipse => isPoint(ellipse?.center) && isPoint(ellipse.radii) && Number.isFinite(ellipse.rotation))) {
        throw new ScriptingError("invalid_settings", "Each ellipse needs a center, two radii and a rotation", "ellipses");
    }
    const drawn = ellipses.map(ellipse => {
        const converted = ellipseInReference(frame, ellipse);
        if (!converted) {
            throw new ScriptingError("unsupported_region", `An ellipse of image ${fileId} has no place on image ${frame.spatialReference?.frameInfo.fileId}, to which it is matched`);
        }
        return {...converted, name: ellipse.name ?? ""};
    });
    const regions = await Promise.all(drawn.map(({isPolygon, points, rotation, name}) => frame.regionSet.addRegionAsync(isPolygon ? CARTA.RegionType.ANNPOLYGON : CARTA.RegionType.ANNELLIPSE, points, rotation, name)));
    return regions.map(({regionId, regionType}) => ({regionId, regionType}));
}

/**
 * Changes the outer and the inner semi-axes of an annulus. The center and the rotation stay.
 *
 * @throws A `ScriptingError` when the image has no such annulus, or when the axes cannot form one. Then nothing has changed.
 */
export function setAnnulusAxes(appStore: AppStore, fileId: number, regionId: number, outerSize: Point2D, innerSize: Point2D, ownerId?: number): void {
    if (ownerId !== undefined) {
        checkRegionOwner(imageOf(appStore, fileId), ownerId);
    }
    const region = regionOf(imageOf(appStore, fileId), regionId, "regionId");
    if (!isAnnulusRegionType(region.regionType)) {
        throw new ScriptingError("unsupported_region", `Region ${regionId} of image ${fileId} is not an annulus`, "regionId");
    }
    refuseAnnulusAxes([region.center, outerSize, innerSize], ["outerSize", "innerSize"]);
    region.setControlPoints([{...region.center}, {x: outerSize.x, y: outerSize.y}, {x: innerSize.x, y: innerSize.y}]);
}

export interface ClearRegionsOptions {
    /** Also deletes them when other open images have the same regions, because the images are spatially matched. */
    canDeleteShared?: boolean;
}

/**
 * Deletes all regions and annotations of an image.
 *
 * @returns the number of deleted regions.
 * @throws A `ScriptingError` when the image is not open, or when other images have the same regions and `canDeleteShared` is not set.
 */
export function clearRegions(appStore: AppStore, fileId: number, {canDeleteShared = false}: ClearRegionsOptions = {}): number {
    const frame = imageOf(appStore, fileId);
    const regions = [...frame.regionSet.editableRegionsList];
    const others = sharedWith(appStore, frame);
    if (regions.length && others.length && !canDeleteShared) {
        throw new ScriptingError("regions_shared", `Image ${fileId} is spatially matched, so its ${regions.length} regions are also those of image ${others.join(", ")}`);
    }
    runInAction(() => regions.forEach(region => frame.regionSet.deleteRegion(region)));
    return regions.length;
}

const REGION_FILE_TYPES = {CRTF: CARTA.FileType.CRTF, DS9: CARTA.FileType.DS9_REG} as const;
const COORDINATE_TYPES = {pixel: CARTA.CoordinateType.PIXEL, world: CARTA.CoordinateType.WORLD} as const;

export interface ExportRegionsSettings {
    directory: string;
    filename: string;
    /** The default is "CRTF". */
    fileType?: keyof typeof REGION_FILE_TYPES;
    /** The default is "world". */
    coordinateType?: keyof typeof COORDINATE_TYPES;
    /** The default is all regions and annotations. */
    regionIds?: number[] | null;
    /** Replaces an existing file. The default is false. */
    canOverwrite?: boolean;
}

/** @throws A `ScriptingError` when the name is not one of the choices. */
function choiceOf<T>(choices: Record<string, T>, name: unknown, parameter: string): T {
    if (typeof name !== "string" || !Object.hasOwn(choices, name)) {
        throw new ScriptingError("invalid_settings", `The ${parameter} must be one of: ${Object.keys(choices).join(", ")}`, `settings.${parameter}`);
    }
    return choices[name];
}

/**
 * Writes regions of an image to a file on the backend.
 *
 * @throws A `ScriptingError` when the image is not open, when it has no such region or none at all, when the settings are not valid, or
 *         when the file exists and `canOverwrite` is not set.
 */
export async function exportRegions(appStore: AppStore, fileId: number, settings: ExportRegionsSettings): Promise<void> {
    const frame = openFrameOf(appStore, fileId);
    if (!settings || typeof settings !== "object") {
        throw new ScriptingError("invalid_settings", "Give the settings as an object", "settings");
    }
    const {directory = "", filename, regionIds = null, canOverwrite = false} = settings;
    if (typeof filename !== "string" || !filename.trim() || filename.includes("/")) {
        throw new ScriptingError("invalid_settings", `The file name "${String(filename ?? "")}" is empty or has a "/"`, "settings.filename");
    }
    const fileType = choiceOf(REGION_FILE_TYPES, settings.fileType ?? "CRTF", "fileType");
    const coordinateType = choiceOf(COORDINATE_TYPES, settings.coordinateType ?? "world", "coordinateType");
    const regions = regionIds === null ? frame.regionSet.editableRegionsList : regionsWithIds(frame, regionIds, "settings.regionIds");
    if (!regions.length) {
        throw new ScriptingError("invalid_settings", `Image ${fileId} has no regions to export`, regionIds === null ? undefined : "settings.regionIds");
    }
    // `exportRegions` takes the places in the list, not the IDs.
    const indices = regions.map(region => frame.regionSet.regions.indexOf(region));
    try {
        await flowResult(appStore.exportRegions(directory, filename, coordinateType, fileType, indices, canOverwrite === true, frame));
    } catch (err) {
        if (errorCodeOf(err) === CARTA.ErrorCode.ERROR_FILE_EXISTS) {
            throw new ScriptingError("file_exists", `The file "${filename}" already exists`, "settings.filename");
        }
        throw new ScriptingError("request_failed", messageOf(err));
    }
}

export interface TextBoxOptions {
    /** Makes the box as large as the text. The default is false. */
    shouldFit?: boolean;
}

/**
 * Returns the box of a text annotation, and whether it cuts off a part of the text.
 *
 * @throws A `ScriptingError` when the image is not open, or when it has no text annotation with the ID.
 */
export async function measureText(appStore: AppStore, fileId: number, regionId: number, {shouldFit = false}: TextBoxOptions = {}, run?: <T>(change: () => T) => T): Promise<TextBox> {
    const frame = imageOf(appStore, fileId);
    const region = regionOf(frame, regionId, "regionId");
    if (!(region instanceof TextAnnotationStore)) {
        throw new ScriptingError("unsupported_region", `Region ${regionId} is not a text annotation`, "regionId");
    }
    return textBoxOf(region, (frame.spatialReference ?? frame).aspectRatio, shouldFit, run);
}
