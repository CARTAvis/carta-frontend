import {CARTA} from "carta-protobuf";
import {when} from "mobx";

import {ConnectionStatus, RegionId} from "enums";
import {type Point2D} from "models";
import {type AppStore} from "stores";
import {type FrameStore, RegionStore} from "stores/Frame";
import {isAstBadPoint} from "utilities";

import {openFrameOf} from "./AnalysisJobs";
import {reasonOf, ScriptingError} from "./ScriptingJob";

interface NamedRegion {
    /** The name. When it is empty or left out, CARTA shows "Region" and the ID. */
    name?: string;
}

interface RotatedRegion extends NamedRegion {
    /** The center, in pixels. */
    center: Point2D;
    /** The counterclockwise rotation, in degrees. The default is 0. It must be 0 when the image has pixels that are not square. */
    rotation?: number;
}

export interface PointRegionSettings extends NamedRegion {
    type: "point";
    center: Point2D;
}

export interface RectangleRegionSettings extends RotatedRegion {
    type: "rectangle";
    /** The full width (x) and height (y) before the rotation, in pixels. */
    size: Point2D;
}

export interface EllipseRegionSettings extends RotatedRegion {
    type: "ellipse";
    /** Half of the width (x) and half of the height (y) before the rotation, in pixels. Either can be the longer one. */
    semiAxes: Point2D;
}

export interface PathRegionSettings extends NamedRegion {
    type: "line" | "polyline" | "polygon";
    /** The vertices in order, in pixels: 2 for a line, and at least 3 for a polyline or a polygon. A polygon closes itself. */
    points: Point2D[];
}

/** The shape and name of a region. Pixel positions start at 0, and a whole number is the center of a pixel. */
export type RegionSettings = PointRegionSettings | RectangleRegionSettings | EllipseRegionSettings | PathRegionSettings;

/** A region that the backend has. `addRegion` accepts it as settings, and makes a new region of the same shape and name. */
export type RegionInfo = RegionSettings & {
    /** The image that the region belongs to, whose pixels the positions are in. For a spatially matched image, it is the spatial reference. */
    fileId: number;
    regionId: number;
};

const REGION_TYPES = new Map<unknown, CARTA.RegionType>([
    ["point", CARTA.RegionType.POINT],
    ["line", CARTA.RegionType.LINE],
    ["polyline", CARTA.RegionType.POLYLINE],
    ["rectangle", CARTA.RegionType.RECTANGLE],
    ["ellipse", CARTA.RegionType.ELLIPSE],
    ["polygon", CARTA.RegionType.POLYGON]
]);

function invalid(message: string): ScriptingError {
    return new ScriptingError("invalid_settings", message);
}

/** Returns a copy of a point that a script gave, or throws a `ScriptingError`. */
function pointOf(point: Point2D | undefined, what: string): Point2D {
    if (!point || !Number.isFinite(point.x) || !Number.isFinite(point.y) || isAstBadPoint(point)) {
        throw invalid(`Give ${what} as {x, y}, with finite numbers`);
    }
    return {x: point.x, y: point.y};
}

function lengthsOf(lengths: Point2D | undefined, what: string): Point2D {
    const {x, y} = pointOf(lengths, what);
    if (x <= 0 || y <= 0) {
        throw invalid(`The x and y of ${what} must be larger than 0`);
    }
    return {x, y};
}

/** CARTA stores the semi-axes of an ellipse as the one along y and then the one along x. */
function swapped({x, y}: Point2D): Point2D {
    return {x: y, y: x};
}

/** Returns the control points of CARTA for a shape, or throws a `ScriptingError`. */
function controlPointsOf(settings: RegionSettings): Point2D[] {
    switch (settings.type) {
        case "point":
            return [pointOf(settings.center, "the center")];
        case "rectangle":
            return [pointOf(settings.center, "the center"), lengthsOf(settings.size, "the size")];
        case "ellipse":
            return [pointOf(settings.center, "the center"), swapped(lengthsOf(settings.semiAxes, "the semi-axes"))];
        default: {
            const {type, points} = settings;
            const count = Array.isArray(points) ? points.length : 0;
            if (type === "line" ? count !== 2 : count < 3) {
                throw invalid(type === "line" ? "Give a line exactly 2 points" : `Give a ${type} at least 3 points`);
            }
            return points.map(point => pointOf(point, "each point"));
        }
    }
}

function rotationOf(settings: RegionSettings, frame: FrameStore): number {
    const rotation = settings.type === "rectangle" || settings.type === "ellipse" ? (settings.rotation ?? 0) : 0;
    if (!Number.isFinite(rotation)) {
        throw invalid("The rotation must be a finite number of degrees");
    }
    if (rotation !== 0 && !frame.hasSquarePixels) {
        throw invalid("A region cannot be rotated on an image with pixels that are not square");
    }
    return rotation;
}

/** Returns whether scripts can see a region. The cursor, annotations, and regions that the backend does not have yet are left out. */
function isListed(region: RegionStore): boolean {
    return region.regionId > RegionId.CURSOR && RegionStore.isRegionTypeValid(region.regionType);
}

function infoOf(region: RegionStore): RegionInfo {
    const {fileId, regionId, name, rotation} = region;
    const points = region.controlPoints.map(({x, y}) => ({x, y}));
    const [center, size] = points;
    const common = {fileId, regionId, name};
    switch (region.regionType) {
        case CARTA.RegionType.POINT:
            return {...common, type: "point", center};
        case CARTA.RegionType.RECTANGLE:
            return {...common, type: "rectangle", center, size, rotation};
        case CARTA.RegionType.ELLIPSE:
            return {...common, type: "ellipse", center, semiAxes: swapped(size), rotation};
        case CARTA.RegionType.LINE:
            return {...common, type: "line", points};
        case CARTA.RegionType.POLYLINE:
            return {...common, type: "polyline", points};
        default:
            return {...common, type: "polygon", points};
    }
}

/** The regions of the images, as scripts create, list and remove them. */
export class ScriptingRegions {
    constructor(private readonly appStore: AppStore) {}

    add = async (fileId: number, settings: RegionSettings): Promise<RegionInfo> => {
        const frame = openFrameOf(this.appStore, fileId);
        // A matched image shows the regions of its spatial reference and has none of its own.
        const owner = frame.spatialReference ?? frame;
        const regionType = REGION_TYPES.get(settings?.type);
        if (regionType === undefined) {
            throw invalid(`Give the type of the region as one of: ${Array.from(REGION_TYPES.keys()).join(", ")}`);
        }
        const points = controlPointsOf(settings);
        const rotation = rotationOf(settings, owner);
        const name = settings.name ?? "";
        if (typeof name !== "string") {
            throw invalid("The name must be a string");
        }
        if (this.appStore.backendService.connectionStatus !== ConnectionStatus.ACTIVE) {
            throw new ScriptingError("connection_lost", "CARTA is not connected to the backend");
        }

        const regionSet = owner.regionSet;
        // Below every ID in RegionId, because -1 would be taken for the whole image.
        const temporaryId = Math.min(RegionId.NONE, ...regionSet.regions.map(({regionId}) => regionId)) - 1;
        const region = regionSet.addExistingRegion(points, rotation, regionType, temporaryId, name, undefined, undefined, undefined);
        let regionId = 0;
        let failure: ScriptingError | undefined;
        try {
            regionId = await this.requestRegionId(region);
        } catch (err) {
            failure = err instanceof ScriptingError ? err : new ScriptingError("request_failed", `The backend did not accept the region: ${reasonOf(err)}`);
        }
        const isInSet = regionSet.regions.includes(region);
        if (!this.appStore.frames.includes(owner)) {
            failure = new ScriptingError("image_closed", "The image was closed before the region was ready");
        } else if (!failure && !isInSet) {
            failure = new ScriptingError("region_deleted", "The region was deleted before it was ready");
        }
        if (failure) {
            if (isInSet) {
                regionSet.deleteRegion(region);
            }
            if (regionId > 0) {
                // The region still has its temporary ID, so nothing else removes it from the backend.
                this.appStore.backendService.removeRegion(regionId);
            }
            throw failure;
        }
        region.setRegionId(regionId);
        return infoOf(region);
    };

    list = (fileId: number): RegionInfo[] => openFrameOf(this.appStore, fileId).regionSet.regions.filter(isListed).map(infoOf);

    remove = (fileId: number, regionId: number) => {
        const frame = openFrameOf(this.appStore, fileId);
        const region = frame.getRegion(regionId);
        if (!region || !isListed(region)) {
            throw new ScriptingError("unsupported_region", `Image ${fileId} has no region with the ID ${regionId}, or it is an annotation`);
        }
        if (region.isLocked || frame.regionSet.isLocked) {
            throw new ScriptingError("region_locked", `Region ${regionId} is locked. Unlock it first`);
        }
        this.appStore.deleteRegion(region);
    };

    /** Asks the backend for a new region and returns its ID. The backend sends no answer after the connection is lost, so the wait ends then. */
    private async requestRegionId(region: RegionStore): Promise<number> {
        const {backendService} = this.appStore;
        let dispose: (() => void) | undefined;
        const lost = new Promise<never>((_, reject) => {
            dispose = when(
                () => backendService.connectionStatus !== ConnectionStatus.ACTIVE,
                () => reject(new ScriptingError("connection_lost", "The connection to the backend was lost"))
            );
        });
        try {
            const {regionId} = await Promise.race([backendService.setRegion(region.fileId, -1, region), lost]);
            if (!regionId) {
                throw new Error("it gave no ID");
            }
            return regionId;
        } finally {
            dispose?.();
        }
    }
}
