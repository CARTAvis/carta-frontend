import {CARTA} from "carta-protobuf";
import {comparer, reaction} from "mobx";

import {
    COMPUTED_POLARIZATIONS,
    MOMENT_TEXT,
    NONLINEAR_SPECTRAL_AXIS_MESSAGE,
    NONLINEAR_SPECTRAL_AXIS_UNSUPPORTED_MOMENTS,
    type Point2D,
    type WorkspaceImagePlane,
    type WorkspaceMomentRequest,
    type WorkspacePvRequest,
    type WorkspaceRegionShape
} from "models";
import {BackendService} from "services";
import {type FrameStore, type RegionStore} from "stores/Frame";
import {transformPoint} from "utilities/wcs/wcs";

/**
 * The settings of a moment request, as a workspace saves them. The image and the region are not
 * part of these settings.
 */
export type MomentSettings = Omit<WorkspaceMomentRequest, "type" | "sourceImageId" | "regionId">;

/**
 * The settings of a PV request, as a workspace saves them. The image and the region are not part of
 * these settings.
 */
export type PvSettings = Omit<WorkspacePvRequest, "type" | "sourceImageId" | "regionId">;

/** How many pixels wide a PV cut is averaged over, when no width is given. */
export const PV_DEFAULT_WIDTH = 3;

function isNumber(value: unknown): value is number {
    return typeof value === "number" && isFinite(value);
}

/**
 * Returns whether a line region crosses the image. Only the first two control points are used, so
 * a polyline is checked by its first segment.
 *
 * The line crosses the image when the four image corners are not all on one side of the line, and
 * when both ends are not beyond the same edge of the image.
 */
export function isLineOnImage(region: Pick<RegionStore, "controlPoints"> | null | undefined, frame: Pick<FrameStore, "frameInfo"> | null | undefined): boolean {
    if (region && frame?.frameInfo?.fileInfoExtended) {
        const startPoint = region.controlPoints[0];
        const endPoint = region.controlPoints[1];
        const width = frame.frameInfo.fileInfoExtended.width;
        const height = frame.frameInfo.fileInfoExtended.height;
        const imageCorners: Point2D[] = [
            {x: -0.5, y: -0.5},
            {x: width - 0.5, y: -0.5},
            {x: -0.5, y: height - 0.5},
            {x: width - 0.5, y: height - 0.5}
        ];

        // Count on which side of the line each image corner is. See https://stackoverflow.com/a/1560510.
        let sideValue = 0;
        for (const corner of imageCorners) {
            sideValue = sideValue + Math.sign((endPoint.x - startPoint.x) * (corner.y - startPoint.y) - (endPoint.y - startPoint.y) * (corner.x - startPoint.x));
        }

        if (sideValue <= 2 && sideValue >= -2) {
            // Both ends can still be beyond the same edge of the image.
            if ((startPoint.x < -0.5 && endPoint.x < -0.5) || (startPoint.y < -0.5 && endPoint.y < -0.5) || (startPoint.x > width - 0.5 && endPoint.x > width - 0.5) || (startPoint.y > height - 0.5 && endPoint.y > height - 0.5)) {
                return false;
            }

            return true;
        }
    }
    return false;
}

/** Returns whether the first two control points of a line region round to the same pixel. */
export function isLineInOnePixel(region: Pick<RegionStore, "controlPoints"> | null | undefined): boolean {
    if (region) {
        const startPoint = region.controlPoints[0];
        const endPoint = region.controlPoints[1];
        if (Math.round(startPoint.x) === Math.round(endPoint.x) && Math.round(startPoint.y) === Math.round(endPoint.y)) {
            return true;
        }
    }
    return false;
}

/**
 * Returns why moment images of `source` cannot be made, or nothing when they can. The GUI, the
 * scripting API and the workspace restore use the same rules.
 */
export function momentProblemOf(source: FrameStore, moments: CARTA.Moment[] | null | undefined): string | undefined {
    if (source.isSpectralAxisNonlinear && moments?.some(moment => NONLINEAR_SPECTRAL_AXIS_UNSUPPORTED_MOMENTS.includes(moment))) {
        return NONLINEAR_SPECTRAL_AXIS_MESSAGE;
    }
    if (source.numChannels <= 1) {
        return "The image has only one channel";
    }
    return undefined;
}

/**
 * Returns the points of a region of `owner` in the pixels of `source`. A region of a matched image
 * belongs to its spatial reference, so the points are in the pixels of that image. Each point is
 * converted on its own, as the compass of a matched image is.
 *
 * @returns nothing when the points cannot be converted: `owner` and `source` have different spatial
 * references, or a point has no position in `source`.
 */
export function pointsInImage(points: Point2D[], owner: FrameStore, source: FrameStore): Point2D[] | undefined {
    if (owner === source) {
        return points;
    }
    if ((owner.spatialReference ?? owner) !== (source.spatialReference ?? source)) {
        return undefined;
    }
    if ((owner.spatialReference && !owner.spatialTransformAST) || (source.spatialReference && !source.spatialTransformAST)) {
        return undefined;
    }
    const converted = points.map(point => {
        // The forward transform goes from the pixels of an image to the pixels of its spatial reference.
        const inReference = owner.spatialReference ? transformPoint(owner.spatialTransformAST!, point, true) : point;
        return source.spatialReference ? transformPoint(source.spatialTransformAST!, inReference, false) : inReference;
    });
    return converted.every(point => isNumber(point?.x) && isNumber(point?.y)) ? converted : undefined;
}

/**
 * Returns why a PV image of `source` along the region `regionId` cannot be made, or nothing when it
 * can. The GUI, the scripting API and the workspace restore use the same rules.
 *
 * The line is checked in the pixels of `source`. When its points cannot be converted to them, the
 * line is not checked here, and the backend checks it.
 *
 * @param channelRange - the first and last channel, as channel indices. Leave it out to use all
 *                       channels.
 * @param regionShape - the shape of the cut, when the session does not know the region.
 * @param regionShapeOwner - the image whose pixels `regionShape` is in. The spatial reference of
 *                           `source` by default, or `source` when it has none.
 */
export function pvProblemOf(source: FrameStore, regionId: number, channelRange?: {min: number; max: number}, regionShape?: Pick<RegionStore, "regionType" | "controlPoints">, regionShapeOwner?: FrameStore): string | undefined {
    if (source.isSpectralAxisNonlinear) {
        return NONLINEAR_SPECTRAL_AXIS_MESSAGE;
    }
    if (source.numChannels <= 1) {
        return "The image has only one channel";
    }
    const region = regionShape ?? source.getRegion(regionId);
    if (!region) {
        return `The image has no region ${regionId}`;
    }
    if (region.regionType !== CARTA.RegionType.LINE && region.regionType !== CARTA.RegionType.POLYLINE) {
        return `Region ${regionId} is not a line or polyline`;
    }
    // A region that the session knows belongs to the spatial reference, as `getRegion` reads it.
    const owner = (regionShape && regionShapeOwner) || source.spatialReference || source;
    const controlPoints = pointsInImage(region.controlPoints, owner, source);
    if (controlPoints) {
        if (!isLineOnImage({controlPoints}, source)) {
            return "The line does not cross the image";
        }
        if (isLineInOnePixel({controlPoints})) {
            return "The line starts and ends in the same pixel";
        }
    }
    if (channelRange && channelRange.min >= channelRange.max) {
        return "The channel range has fewer than two channels";
    }
    return undefined;
}

/**
 * Returns the backend request that makes moment images of `source` over the region `regionId`.
 * Returns nothing when the settings are not valid, for example when they name an unknown moment.
 *
 * @param shouldKeep - whether the new images keep the moment images made before them.
 */
export function momentMessageOf(settings: MomentSettings, source: FrameStore, regionId: number, shouldKeep: boolean): CARTA.MomentRequest.$Properties | undefined {
    const {moments, channelRange, mask, pixelRange} = settings;
    if (
        !Array.isArray(moments) ||
        !moments.length ||
        !moments.every(moment => MOMENT_TEXT.has(moment)) ||
        !Number.isInteger(channelRange?.min) ||
        !Number.isInteger(channelRange?.max) ||
        !Object.values(CARTA.MomentMask).includes(mask) ||
        !isNumber(pixelRange?.min) ||
        !isNumber(pixelRange?.max)
    ) {
        return undefined;
    }
    return {
        fileId: source.frameInfo.fileId,
        moments,
        axis: CARTA.MomentAxis.SPECTRAL,
        regionId,
        spectralRange: {min: channelRange.min, max: channelRange.max},
        mask,
        pixelRange: new CARTA.FloatBounds({min: pixelRange.min, max: pixelRange.max}),
        keep: shouldKeep,
        restFreq: source.restFreqStore?.restFreqInHz
    };
}

/**
 * Returns the backend request that makes a PV image of `source` along the line or polyline region
 * `regionId`. Returns nothing when the settings are not valid.
 *
 * @param shouldKeep - whether the new image keeps the PV images made before it.
 */
export function pvMessageOf(settings: PvSettings, source: FrameStore, regionId: number, shouldKeep: boolean): CARTA.PvRequest.$Properties | undefined {
    const {width, channelRange} = settings;
    if (!Number.isInteger(width) || width < 1 || (channelRange !== undefined && (!Number.isInteger(channelRange?.min) || !Number.isInteger(channelRange?.max)))) {
        return undefined;
    }
    return {
        fileId: source.frameInfo.fileId,
        regionId,
        width,
        spectralRange: channelRange ? {min: channelRange.min, max: channelRange.max} : null,
        reverse: settings.reverse === true,
        keep: shouldKeep
    };
}

/** A wait for the backend to keep the data of a region. */
export interface RegionDataWait<T extends string> {
    /**
     * Resolves with "ready" when the backend keeps the data, with "closed" when the image is closed
     * first, or with the outcome that `stop` was called with.
     */
    ready: Promise<"ready" | "closed" | T>;
    /** Ends the wait with `outcome`. Does nothing when the wait has already ended. */
    stop: (outcome: T) => void;
}

/**
 * Makes the backend keep the data of a region of an image, and waits until it does.
 *
 * The backend makes moments over a region only when it already keeps the region data of the
 * image. The backend starts to keep this data when a widget first asks for statistics, a
 * histogram or a profile of the region. When no widget has asked yet, for example during a
 * workspace restore or in a script, the moment request fails. This function asks for one statistic
 * of the region, waits for the answer, and then cancels that request. Sending the request without
 * waiting is not enough. The backend handles requests out of order, so the moment request could
 * arrive first.
 *
 * The wait has no time limit. It ends when the backend answers, when the image is closed, or when
 * `stop` is called.
 *
 * When a statistics widget already asks for statistics of the region, the function sends the
 * request of the widget again, and waits for the answer. The backend answers the same request
 * again. A widget that has just asked may not have its answer yet, so the function does not skip
 * the wait. At the end of the wait, the function sends what the widgets ask for at that time, or
 * no statistics when no widget asks. It sends nothing when this is what it sent first.
 *
 * @param isOpen - returns whether the image is still open.
 * @param widgetStatsOf - returns the statistics that the widgets ask for of the region, as last sent
 *                        to the backend.
 */
export function waitForRegionData<T extends string>(frame: FrameStore, regionId: number, isOpen: () => boolean, widgetStatsOf: () => CARTA.SetStatsRequirements.$Properties | undefined): RegionDataWait<T> {
    const backendService = BackendService.Instance;
    const fileId = frame.frameInfo.fileId;
    const widgetConfigs = widgetStatsOf()?.statsConfigs;
    const sentConfigs = widgetConfigs?.length ? widgetConfigs : [{coordinate: "z", statsTypes: [CARTA.StatsType.NumPixels]}];
    let finish: (outcome: "ready" | "closed" | T) => void = () => {};
    const ready = new Promise<"ready" | "closed" | T>(resolve => {
        let isSettled = false;
        finish = outcome => {
            if (isSettled) {
                return;
            }
            isSettled = true;
            subscription.unsubscribe();
            disposeReaction();
            const configs = widgetStatsOf()?.statsConfigs ?? [];
            if (outcome !== "closed" && !comparer.structural(configs, sentConfigs)) {
                backendService.setStatsRequirements({fileId, regionId, statsConfigs: configs});
            }
            resolve(outcome);
        };
        const subscription = backendService.statsStream.subscribe(stats => {
            if (stats?.fileId === fileId && stats.regionId === regionId) {
                finish("ready");
            }
        });
        const disposeReaction = reaction(
            () => isOpen(),
            open => {
                if (!open) {
                    finish("closed");
                }
            },
            {equals: comparer.structural}
        );
        backendService.setStatsRequirements({fileId, regionId, statsConfigs: sentConfigs});
    });
    return {ready, stop: outcome => finish(outcome)};
}

/** Options of a request that makes moment images or a PV image. */
export interface ImageRequestOptions {
    /**
     * Called when the images are made. When it returns false, the images are closed on the backend
     * and not added to the session.
     */
    isStillWanted?: () => boolean;
    /**
     * Whether the request throws the error of the backend, and throws an `ImageRequestCancelledError`
     * when the request is cancelled. Otherwise the request returns no images. When this option is
     * left out, the request throws the error of the backend only during a workspace restore, and
     * never throws an `ImageRequestCancelledError`.
     */
    shouldThrow?: boolean;
    /**
     * The shape of the region of the request, when the session does not know the region. A workspace
     * restore makes an image over the shape that its region had when the image was made, with a
     * region that only the backend knows.
     */
    regionShape?: WorkspaceRegionShape;
    /** The image that the region of `regionShape` belongs to, in whose pixels the shape is. */
    regionShapeOwner?: FrameStore;
    /**
     * The plane of the source that the images are made from. When it is left out, this is the plane
     * that the source shows when the request is sent. A workspace restore passes the saved plane, or
     * null when the saved request has none. Then the backend uses the first plane.
     */
    plane?: WorkspaceImagePlane | null;
}

/** The error of a request that makes images, when the request is cancelled. */
export class ImageRequestCancelledError extends Error {
    constructor() {
        super("The request was cancelled");
        this.name = "ImageRequestCancelledError";
    }
}

/**
 * Returns the plane that a request asks for: the given plane, none for null, or the plane that the
 * source shows now when it is left out.
 */
export function requestPlaneOf(frame: FrameStore | null | undefined, plane?: WorkspaceImagePlane | null): WorkspaceImagePlane | undefined {
    if (plane !== undefined) {
        return plane ?? undefined;
    }
    return frame ? {channel: frame.requiredChannel, stokes: frame.requiredStokes} : undefined;
}

/**
 * Returns why a restore cannot make images of `source` again from the plane that they were first
 * made from, or nothing when it can. An image with only one plane to choose from needs no saved
 * plane.
 *
 * @param type - the type of the request. Only an image fitting uses the channel of the plane.
 * @param plane - the saved plane, or null when the workspace has none.
 */
export function planeProblemOf(source: FrameStore, type: "moment" | "pv" | "fitting", plane: WorkspaceImagePlane | null | undefined): string | undefined {
    const numStokes = source.frameInfo.fileInfoExtended?.stokes || 1;
    if (plane) {
        // The file can be another one than when the workspace was saved.
        if (COMPUTED_POLARIZATIONS.has(plane.stokes) ? !source.polarizations.includes(plane.stokes) : plane.stokes < 0 || plane.stokes >= numStokes) {
            return "the image does not have the polarization it was made from";
        }
        return type === "fitting" && plane.channel >= source.numChannels ? "the image does not have the channel it was made from" : undefined;
    }
    const hasOtherStokes = numStokes > 1;
    const hasOtherChannels = type === "fitting" && source.numChannels > 1;
    if (!hasOtherStokes && !hasOtherChannels) {
        return undefined;
    }
    const planeText = hasOtherStokes && hasOtherChannels ? "channel and polarization" : hasOtherStokes ? "polarization" : "channel";
    return `the workspace does not say which ${planeText} it was made from`;
}

/**
 * Returns the shape of a region of an image, to record with an image made over the region. Returns
 * nothing for an ID that is not a region of its own, such as the whole image or the field of view.
 */
export function regionShapeOf(frame: FrameStore | null | undefined, regionId: number): WorkspaceRegionShape | undefined {
    const region = regionId > 0 ? frame?.getRegion(regionId) : undefined;
    return region ? {regionType: region.regionType, controlPoints: region.controlPoints.map(({x, y}) => ({x, y})), rotation: region.rotation} : undefined;
}

/** Returns whether a value is a region shape as a workspace saves it, with finite numbers. */
export function isRegionShape(value: unknown): value is WorkspaceRegionShape {
    const shape = value as WorkspaceRegionShape | undefined;
    const isFiniteNumber = (n: unknown): n is number => typeof n === "number" && isFinite(n);
    return (
        !!shape &&
        typeof shape === "object" &&
        Number.isInteger(shape.regionType) &&
        isFiniteNumber(shape.rotation) &&
        Array.isArray(shape.controlPoints) &&
        shape.controlPoints.length > 0 &&
        shape.controlPoints.every(point => isFiniteNumber(point?.x) && isFiniteNumber(point?.y)) &&
        (shape.imageId === undefined || (Number.isInteger(shape.imageId) && shape.imageId >= 0))
    );
}

/** The largest difference, in pixels or degrees, that still counts as the same region shape. */
const SAME_SHAPE_TOLERANCE = 1e-6;

/** Returns whether a region has this shape. */
export function isSameRegionShape(region: Pick<RegionStore, "regionType" | "controlPoints" | "rotation"> | undefined, shape: WorkspaceRegionShape): boolean {
    const isClose = (a: number, b: number) => Math.abs(a - b) <= SAME_SHAPE_TOLERANCE * Math.max(1, Math.abs(a), Math.abs(b));
    return (
        !!region &&
        region.regionType === shape.regionType &&
        isClose(region.rotation, shape.rotation) &&
        region.controlPoints.length === shape.controlPoints.length &&
        region.controlPoints.every((point, index) => isClose(point.x, shape.controlPoints[index].x) && isClose(point.y, shape.controlPoints[index].y))
    );
}
