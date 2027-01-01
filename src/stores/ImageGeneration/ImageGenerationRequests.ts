import {CARTA} from "carta-protobuf";

import {GetIntensityConversion, MOMENT_TEXT, NONLINEAR_SPECTRAL_AXIS_MESSAGE, NONLINEAR_SPECTRAL_AXIS_UNSUPPORTED_MOMENTS, type Point2D, type WorkspaceMomentRequest, type WorkspacePvRequest, type WorkspaceRegionShape} from "models";
import type {FrameStore, Plane, RegionStore} from "stores/Frame";
import {type CalculationInput, type ChannelRange, type OwnedRegionShape, planeToSend} from "stores/ImageGeneration/CalculationInput";
import {regionShapeMessageOf, type ShapeInPixels, stokesSelectionOf} from "stores/ImageGeneration/ImageSelections";
import {isAstBadPoint, transformPoint} from "utilities/wcs/wcs";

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

/** What moment images to make, with the region by its ID in this session. */
export interface MomentImageRequest {
    fileId: number;
    moments: CARTA.Moment[];
    /** 0 or a negative ID stands for the whole image. */
    regionId: number;
    /** The first and the last channel. */
    spectralRange: ChannelRange;
    mask: CARTA.MomentMask;
    /** The pixel values of the mask */
    pixelRange: {min: number; max: number};
    /** The unit of `pixelRange`. Left out for the unit of the image. */
    pixelRangeUnit?: string;
    keep: boolean;
    /** In Hz. Left out if the image has none, such as a cube of velocities. */
    restFreq?: number;
}

/** What PV image to make, with the line by its ID in this session. */
export interface PvImageRequest {
    fileId: number;
    regionId: number;
    width: number;
    /** The first and the last channel, or null for all channels. */
    spectralRange?: ChannelRange | null;
    reverse: boolean;
    keep: boolean;
}

/** What to fit, with the region by its ID in this session. */
export interface FittingImageRequest {
    fileId: number;
    /** 0 is the field of view in `fovInfo`, and -1 is the whole image. */
    regionId: number;
    /** The field of view, in the pixels of the image itself. */
    fovInfo?: ShapeInPixels | null;
    /** A value that the backend has to find is NaN. */
    initialValues: CARTA.GaussianComponent.$Properties[];
    fixedParams: boolean[];
    offset: number;
    solver: CARTA.FittingSolverType;
    createModelImage: boolean;
    createResidualImage: boolean;
}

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
    return !!region?.controlPoints.slice(1).some((endPoint, i) => isSegmentOnImage(region.controlPoints[i], endPoint, frame));
}

function isSegmentOnImage(startPoint: Point2D, endPoint: Point2D, frame: Pick<FrameStore, "frameInfo"> | null | undefined): boolean {
    if (frame?.frameInfo?.fileInfoExtended) {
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

/** Returns whether all control points of a line or polyline region round to the same pixel. */
export function isLineInOnePixel(region: Pick<RegionStore, "controlPoints"> | null | undefined): boolean {
    const [first, ...others] = region?.controlPoints ?? [];
    return others.length > 0 && others.every(point => Math.round(point.x) === Math.round(first.x) && Math.round(point.y) === Math.round(first.y));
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
        if (isAstBadPoint(inReference)) {
            return inReference;
        }
        return source.spatialReference ? transformPoint(source.spatialTransformAST!, inReference, false) : inReference;
    });
    return converted.every(point => !isAstBadPoint(point)) ? converted : undefined;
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
export function pvProblemOf(source: FrameStore, regionId: number, channelRange?: ChannelRange, regionShape?: Pick<RegionStore, "regionType" | "controlPoints">, regionShapeOwner?: FrameStore): string | undefined {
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
 * Returns the request that makes moment images of `source` over the region `regionId`.
 * Returns nothing when the settings are not valid, for example when they name an unknown moment.
 *
 * @param shouldKeep - whether the new images keep the moment images made before them.
 */
export function momentMessageOf(settings: MomentSettings, source: FrameStore, regionId: number, shouldKeep: boolean): MomentImageRequest | undefined {
    const {moments, channelRange, mask, pixelRange, pixelRangeUnit} = settings;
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
        regionId,
        spectralRange: {min: channelRange.min, max: channelRange.max},
        mask,
        pixelRange: {min: pixelRange.min, max: pixelRange.max},
        ...(pixelRangeUnit ? {pixelRangeUnit} : {}),
        keep: shouldKeep,
        restFreq: source.restFreqStore?.restFreqInHz
    };
}

/**
 * Returns the request that makes a PV image of `source` along the line or polyline region
 * `regionId`. Returns nothing when the settings are not valid.
 *
 * @param shouldKeep - whether the new image keeps the PV images made before it.
 */
export function pvMessageOf(settings: PvSettings, source: FrameStore, regionId: number, shouldKeep: boolean): PvImageRequest | undefined {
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

/**
 * Returns the shape that a request of `frame` over the region `regionId` is made over now.
 * Returns nothing for an ID that is not a region of its own, such as the whole image.
 *
 * @throws When the session has no such region.
 */
export function requestShapeOf(frame: FrameStore, regionId: number): OwnedRegionShape | undefined {
    const shape = regionShapeOf(frame, regionId);
    if (!shape) {
        if (regionId > 0) {
            throw new Error(`The image has no region ${regionId}`);
        }
        return undefined;
    }
    return {shape, owner: frame.spatialReference ?? frame};
}

/** Returns what a request reads that is sent now. What is not given is that of the image and the region as they are now. */
export function calculationInputOf(frame: FrameStore, regionId: number, {plane, channels, region}: Partial<CalculationInput> = {}): CalculationInput {
    return {plane: plane ?? planeToSend(frame), channels, region: region ?? requestShapeOf(frame, regionId)};
}

/**
 * Returns the ranges of the mask of a moment request in the unit of the image: one for all channels, or one for each channel when the factor
 * of the units depends on the channel, such as that from K to Jy/beam.
 */
function maskRangesOf({mask, pixelRange: {min, max}, pixelRangeUnit, spectralRange}: MomentImageRequest, {stokes, pixels: {frame}}: Plane): CARTA.DoubleBounds.$Properties[] {
    if (mask === CARTA.MomentMask.None) {
        return [];
    }
    const conversion = pixelRangeUnit ? GetIntensityConversion(frame.intensityConfigOf(stokes), pixelRangeUnit) : undefined;
    if (!conversion) {
        return [{min, max}];
    }
    const factors = conversion(new Float64Array(spectralRange.max + 1).fill(1)).subarray(spectralRange.min);
    const ranges = Array.from(factors, factor => (factor > 0 && isFinite(factor) ? {min: min / factor, max: max / factor} : {min, max}));
    return ranges.every(range => range.min === ranges[0].min && range.max === ranges[0].max) ? ranges.slice(0, 1) : ranges;
}

function selectionOf({plane, channels, region}: CalculationInput): CARTA.ImageSelection.$Properties {
    const {frame} = plane.pixels;
    return {
        fileId: frame.frameInfo.fileId,
        ...(channels ? {channels: {min: channels.min, max: channels.max}} : {}),
        stokes: stokesSelectionOf(frame, plane.stokes),
        ...(region ? {region: regionShapeMessageOf(region.shape, region.owner)} : {})
    };
}

/** Returns the message for a moment request. `newFileId` reserves the file ID of a new image. */
export function momentCalculationOf(request: MomentImageRequest, input: CalculationInput, newFileId: () => number): CARTA.MomentCalculation.$Properties {
    return {
        selection: selectionOf(input),
        outputs: request.moments.map(moment => ({moment, fileId: newFileId()})),
        axis: CARTA.MomentAxis.SPECTRAL,
        mask: request.mask,
        pixelRanges: maskRangesOf(request, input.plane),
        ...(request.restFreq !== undefined && isFinite(request.restFreq) ? {restFreq: request.restFreq} : {}),
        keep: request.keep
    };
}

/** Returns the message for a PV request. `newFileId` reserves the file ID of the new image. */
export function pvCalculationOf(request: PvImageRequest, input: CalculationInput, newFileId: () => number): CARTA.PvCalculation.$Properties {
    return {
        selection: selectionOf(input),
        width: request.width,
        reverse: request.reverse,
        keep: request.keep,
        outputFileId: newFileId()
    };
}

/** What PV preview to show, with the regions by their IDs in this session. */
export interface PvPreviewSettings {
    regionId: number;
    width: number;
    /** The first and the last channel, or null for all channels. */
    spectralRange: ChannelRange | null;
    reverse: boolean;
    /** The rectangle that the small cube covers. A negative ID is the whole image. */
    previewRegionId: number;
    xyRebin: number;
    zRebin: number;
    plane: Plane;
}

/**
 * Returns the message for the first image of a PV preview.
 *
 * @throws When the session has no such line or rectangle.
 */
export function pvPreviewRequestOf(settings: PvPreviewSettings, previewId: number, compressionQuality: number): CARTA.PvPreviewRequest.$Properties {
    const {plane} = settings;
    const {frame} = plane.pixels;
    const line = requestShapeOf(frame, settings.regionId);
    if (!line) {
        throw new Error("The PV preview has no line");
    }
    return {
        previewId,
        cube: selectionOf({plane, channels: settings.spectralRange ?? undefined, region: requestShapeOf(frame, settings.previewRegionId)}),
        rebinXy: settings.xyRebin,
        rebinZ: settings.zRebin,
        line: regionShapeMessageOf(line.shape, line.owner),
        width: settings.width,
        reverse: settings.reverse,
        isDraft: false,
        compressionType: CARTA.CompressionType.ZFP,
        compressionQuality
    };
}

/** Returns the message for an image fitting. `newFileId` reserves the file ID of a new image. */
export function fittingCalculationOf(request: FittingImageRequest, {plane, region}: CalculationInput, newFileId: () => number): CARTA.FittingCalculation.$Properties {
    const {fovInfo} = request;
    const {frame} = plane.pixels;
    // The field of view is in the pixels of the image itself, also when the image is matched to another one.
    const fov = request.regionId === 0 && fovInfo ? regionShapeMessageOf(fovInfo) : undefined;
    const shape = fov ?? (region && regionShapeMessageOf(region.shape, region.owner));
    return {
        plane: {fileId: frame.frameInfo.fileId, channel: plane.channel, stokes: stokesSelectionOf(frame, plane.stokes)},
        ...(shape ? {region: shape} : {}),
        initialValues: request.initialValues,
        fixedParams: request.fixedParams,
        offset: request.offset,
        solver: request.solver,
        ...(request.createModelImage ? {modelFileId: newFileId()} : {}),
        ...(request.createResidualImage ? {residualFileId: newFileId()} : {})
    };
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
     * What to make the images from, in place of what the image and the region are now. A workspace restore makes an image with the plane, the
     * masks and the shape of the region that it was made with before.
     */
    input?: Partial<CalculationInput>;
    /** Called with the answer of the backend, also when the images are not wanted any more. */
    onAnswer?: (answer: CARTA.MomentCalculationAck.$Properties | CARTA.PvCalculationAck.$Properties) => void;
}

/** The error of a request that makes images, when the request is cancelled. */
export class ImageRequestCancelledError extends Error {
    constructor() {
        super("The request was cancelled");
        this.name = "ImageRequestCancelledError";
    }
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
