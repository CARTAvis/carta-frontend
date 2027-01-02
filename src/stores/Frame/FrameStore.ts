import type {NumberRange} from "@blueprintjs/core";
import * as AST from "ast_wrapper";
import {CARTA} from "carta-protobuf";
import * as _ from "lodash";
import {action, autorun, comparer, computed, type IReactionDisposer, makeObservable, observable, reaction, untracked, when} from "mobx";

import {AppToaster, WarningToast} from "components/Shared";
import {NumberFormatType, Polarizations, RegionId, RestFrameShiftMode, SkyRefIs, SpectralSystem, SpectralType, SpectralUnit, SystemType, VelocityConvention} from "enums";
import {
    CatalogControlMap,
    type ChannelInfo,
    COMPUTED_POLARIZATIONS,
    ControlMap,
    type CursorInfo,
    FileCtypeInfo,
    type FrameView,
    FULL_POLARIZATIONS,
    GenCoordinateLabel,
    GetFreqInGHz,
    GetInitialSpectralUnit,
    GetSpectralTypeCode,
    HasNonlinearSpectralAlgorithm,
    type IntensityConfig,
    IsSpectralSystemSupported,
    IsSpectralTypeSupported,
    IsSpectralUnitSupported,
    type Point2D,
    POLARIZATION_LABELS,
    SPECTRAL_COORDS_SUPPORTED,
    SPECTRAL_DEFAULT_UNIT,
    SPECTRAL_TYPE_STRING,
    type SpectralInfo,
    type SpectralTypeSet,
    STANDARD_POLARIZATIONS,
    STANDARD_SPECTRAL_TYPE_SETS,
    type TileCoordinate,
    Transform2D,
    type WCSPoint2D,
    type WorkspaceImagePlane,
    type WorkspaceRegionShape,
    ZoomPoint
} from "models";
import {BackendService, CatalogWebGLService, ContourWebGLService, TILE_SIZE, TileService} from "services";
import {AnimatorStore, AppStore, ChannelMapInnerOverlayStore, ChannelMapOuterOverlayStore, HookStore, ImageViewOverlayStore, INITIAL_LAYOUT_ITEM, LogStore, type OverlayStore, PreferenceStore, PvPreviewOverlayStore} from "stores";
import {ColorbarStore, ContourConfigStore, ContourStore, type RegionStore, RenderConfigStore, RestFreqStore, VectorOverlayConfigStore, VectorOverlayStore} from "stores/Frame";
import {type PvGeneratorWidgetStore} from "stores/Widgets";
import {
    ASTSettingsString,
    buildSwappedZWcsSettings,
    clamp,
    convertFreqMHzToSettingWCS as convertFreqMHzToSettingWCSUtility,
    convertFreqMHzToSettingWCSArray as convertFreqMHzToSettingWCSArrayUtility,
    convertMjdToUtc,
    convertRestFrameSpectralValue,
    convertSettingWCSToFreqMHz as convertSettingWCSToFreqMHzUtility,
    convertSettingWCSToFreqMHzArray as convertSettingWCSToFreqMHzArrayUtility,
    convertToNativeWCS as convertToNativeWCSUtility,
    displayVelocityFromRedshift,
    FLOAT32_MAX,
    formattedArcsec,
    formattedFrequency,
    formattedSpectralValue,
    frequencyFromVelocity,
    getAngleInRad,
    getDefaultWcsFormats,
    getFormattedWCSPoint,
    getHeaderNumericValue,
    getPixelSizes,
    getPixelValueFromWCS,
    getRegionPixelProperties,
    getRegionWcsProperties,
    GetRequiredTiles,
    getRestFrameSpectralTransform as getRestFrameSpectralTransformUtility,
    getSwappedDirAxisInfo,
    GetTileCompressionQuality,
    getTransformedChannel,
    getTransformedRegionProperties,
    getUnformattedWCSPoint,
    getValueFromArcsecString,
    isAstBad,
    isAstBadPoint,
    isRestFrameSpectralType,
    isUniformlySpaced,
    isValidRedshift,
    isWCSStringFormatValid,
    LayerToMip,
    minMax2D,
    multiply2D,
    parseObsDateToMjdUtc,
    ProtobufProcessing,
    redshiftFromRestFrameShift,
    restFrequencyFactorFromRedshift,
    rotate2D,
    round2D,
    setAstStringSystem,
    setAstSystem,
    subtract2D,
    toFixed,
    transformPoint,
    trimFitsComment
} from "utilities";

import {OverlayBeamStore} from "./OverlayBeamStore/OverlayBeamStore";
import {RegionSetStore} from "./Region/RegionSetStore";

/** The most pixels that can be read at once, which take 64 MB. */
const MAX_READ_PIXELS = 2 ** 24;
const IMAGE_CHANGE_TIMEOUT_MS = 60_000;

/** A part of an image. */
export interface ImagePixels {
    /** The values by row, from the bottom up. Blank pixels are NaN. */
    data: Float32Array;
    width: number;
    height: number;
    /** The position in the image of the centre of the first pixel. Each next one is `mip` further. */
    x: number;
    y: number;
    mip: number;
    channel: number;
    stokes: number;
}

export interface FrameInfo {
    fileId: number;
    /**
     * The file name that opened the image. The backend opens a complex image as an expression of its
     * amplitude, and `fileInfo` then has the expression. Undefined for an image that no file opened.
     */
    openedFilename?: string;
    /** The folder of the image file. It is empty for a generated image, which only the backend holds. */
    directory: string;
    lelExpr: boolean;
    hdu: string;
    fileInfo: CARTA.FileInfo;
    fileInfoExtended: CARTA.FileInfoExtended;
    fileFeatureFlags: number;
    renderMode: CARTA.RenderMode;
    beamTable: CARTA.Beam.$Properties[];
    generated: boolean;
    preview?: boolean;
    previewSourceFileId?: number;
}

/**
 * How a generated image was made, in terms of this session. All images from one request share one
 * record. This lets a workspace save the request once.
 */
export type ImageGenerationRequest =
    | {
          type: "moment";
          source: FrameStore;
          regionId: number;
          moments: CARTA.Moment[];
          channelRange: {min: number; max: number};
          mask: CARTA.MomentMask;
          pixelRange: {min: number; max: number};
          /** The shape of the region when the images were made. Left out for the whole image. */
          regionShape?: WorkspaceRegionShape;
          /** The image that the region belonged to then, in whose pixels `regionShape` is. */
          regionShapeOwner?: FrameStore;
          /** The plane of the source when the request was sent. Left out for a restored request that has none. */
          plane?: WorkspaceImagePlane;
      }
    | {
          type: "pv";
          source: FrameStore;
          regionId: number;
          width: number;
          channelRange?: {min: number; max: number};
          reverse: boolean;
          regionShape?: WorkspaceRegionShape;
          regionShapeOwner?: FrameStore;
          plane?: WorkspaceImagePlane;
      }
    | {type: "hips"; query: CARTA.RemoteFileRequest.$Properties}
    | {
          type: "fitting";
          source: FrameStore;
          /** The region of the fit. 0 is the field of view in `fovInfo`, and -1 is the whole image. */
          regionId: number;
          fovInfo?: CARTA.RegionInfo.$Properties;
          /** The initial values of each component. A value that the backend generates is NaN. */
          initialValues: CARTA.GaussianComponent.$Properties[];
          fixedParams: boolean[];
          offset: number;
          solver: CARTA.FittingSolverType;
          /** The shape of the region when it was fitted. Left out for the field of view and the whole image. */
          regionShape?: WorkspaceRegionShape;
          /** The image that the region belonged to then, in whose pixels `regionShape` is. */
          regionShapeOwner?: FrameStore;
          plane?: WorkspaceImagePlane;
      };

/**
 * The request that a generated image came from. For a moment image, also the moment that the image
 * shows. For an image of an image fitting, also whether it is the model or the residual.
 */
export interface ImageGeneration {
    request: ImageGenerationRequest;
    moment?: CARTA.Moment;
    fittingImage?: FittingImageKind;
}

/** The two images that an image fitting can make. */
export type FittingImageKind = "model" | "residual";

export const WCS_PRECISION = 10;
const SPECTRAL_CTYPE_PATTERN = /freq|vrad|vopt|wave|awav|velo/i;

export type ZoomAxis = "x" | "y";
type BeamProperties = {x: number; y: number; majorAxis: number; minorAxis: number; angle: number; beamAreaPixels: number; beamArea: number; overlayBeamSettings: OverlayBeamStore};

export class FrameStore {
    private static readonly CursorInfoMaxPrecision = 25;
    private static readonly ZoomInertiaDuration = 250;
    private static readonly CursorMovementDuration = 250;

    private spectralFrame: AST.SpecFrame | null = null;
    private readonly controlMaps: Map<FrameStore, ControlMap> = new Map<FrameStore, ControlMap>();
    private readonly catalogControlMaps: Map<FrameStore, CatalogControlMap> = new Map<FrameStore, CatalogControlMap>();
    private readonly framePixelRatio: number = 1.0;
    private readonly backendService: BackendService;
    private readonly logStore: LogStore;
    private readonly initialCenter: Point2D;
    public readonly pixelUnitSizeArcsec: Point2D | null;

    private spectralTransformAST: AST.FrameSet | null = null;
    private cachedTransformedWcsInfo: AST.FrameSet = -1;
    /** The image that the zoom was last fitted to, which can be a matched image, and the zoom of that fit. */
    private lastFit: {frame: FrameStore; zoom: number} | undefined;
    private zoomTimeoutHandler: ReturnType<typeof setTimeout> | undefined;

    private dirAxis: number = -1;
    private dirAxisSize: number = -1;
    private dirAxisFormat: string = "";
    private depthAxisFormat: string = "";

    public requiredFrameViewForRegionRender: FrameView;

    public wcsInfo: AST.FrameSet;
    public readonly wcsInfoForTransformation: AST.FrameSet;
    @observable public wcsInfoOffset: AST.FrameSet | undefined = undefined;
    public readonly wcsInfo3D: AST.FrameSet;
    public readonly isValidWcs: boolean = false;
    public readonly defaultWcsSystem: SystemType;
    public readonly defaultWcsEquinox: string;
    public readonly defaultWcsEpoch: string;
    @observable public frameInfo: FrameInfo;
    public readonly overlayStore: OverlayStore;
    public readonly channelMapOuterOverlayStore: ChannelMapOuterOverlayStore;
    public readonly channelMapInnerOverlayStore: ChannelMapInnerOverlayStore;
    public readonly colorbarStore: ColorbarStore;

    public spectralCoordsSupported: Map<string | undefined, {type: SpectralType | null; unit: SpectralUnit | null}> | null = null;
    public spectralSystemsSupported: Array<SpectralSystem> | null = null;
    public spatialTransformAST: AST.Mapping | null = null;
    private cursorMovementHandle: ReturnType<typeof setTimeout> | undefined = undefined;
    private readonly disposers: IReactionDisposer[] = [];
    /** The contour levels of the latest plane that are complete */
    private loadedContours: {plane: string; levels: Set<number>} = {plane: "", levels: new Set()};
    private sentContourParameters: CARTA.SetContourParameters.$Properties | undefined;
    @observable public isDisposed = false;

    public restFreqStore: RestFreqStore;

    public readonly renderConfig: RenderConfigStore;
    public readonly contourConfig: ContourConfigStore;
    public readonly vectorOverlayConfig: VectorOverlayConfigStore;
    public readonly vectorOverlayStore: VectorOverlayStore;

    public pointShapeCache: CARTA.PointAnnotationShape;

    // Region set for the current frame. Accessed via regionSet, to take into account region sharing
    /** Regions owned by this image, including those hidden while spatially matched. */
    @observable readonly frameRegionSet: RegionSetStore;

    @observable spectralType: SpectralType | null = null;
    @observable spectralUnit: SpectralUnit | null = null;
    @observable spectralTypeSecondary: SpectralType | null = null;
    @observable spectralUnitSecondary: SpectralUnit | null = null;
    @observable spectralSystem: SpectralSystem | null = null;
    @observable isRestFrameEnabled: boolean = false;
    @observable restFrameRedshift: number = 0;
    @observable restFrameShiftMode: RestFrameShiftMode = PreferenceStore.Instance.imageViewRestFrameShiftMode;
    @observable restFrameVelocityConvention: VelocityConvention = PreferenceStore.Instance.imageViewRestFrameVelocityConvention;
    @observable isRestFrameShiftInputValid: boolean = true;
    @observable channelValues: Array<number> = [];
    @observable channelSecondaryValues: Array<number> = [];
    /**
     * View center in pixel coordinates
     */
    @observable center: Point2D = {x: 0, y: 0};
    /**
     * View center for the relative coordinate in pixel coordinates
     */
    @observable offsetCenter: Point2D | undefined = undefined;
    @observable cursorInfo: CursorInfo | undefined = undefined;
    @observable cursorValue: {position: Point2D; channel: number; value: number} | undefined = undefined;
    @observable isCursorMoving: boolean = false;
    @observable zoomLevel: number = 1;
    @observable axisZoomLevel: Point2D = {x: 1, y: 1};
    @observable zoomAxis: ZoomAxis = "x";
    @observable stokes: number = 0;
    @observable channel: number = 0;
    @observable requiredStokes: number = 0;
    @observable requiredChannel: number = 0;
    @observable animationChannelRange: NumberRange;
    @observable currentFrameView: FrameView | null = null;
    @observable currentCompressionQuality: number = 100;
    @observable contourStores: Map<number, ContourStore> = new Map();
    @observable isMoving: boolean = false;
    @observable isZooming: boolean = false;

    @observable colorbarLabelCustomText: string = "arbitrary units";
    @observable titleCustomText: string = "";
    /** The colorbar label text that the image starts with. */
    readonly defaultColorbarLabelText: string;
    /** The title text that the image starts with. */
    readonly defaultTitleText: string;
    @observable overlayBeamSettings: OverlayBeamStore = new OverlayBeamStore();
    @observable spatialReference: FrameStore | null = null;
    @observable spectralReference: FrameStore | null = null;
    @observable rasterScalingReference: FrameStore | null = null;
    @observable secondarySpatialImages: FrameStore[] = [];
    @observable secondarySpectralImages: FrameStore[] = [];
    @observable secondaryRasterScalingImages: FrameStore[] = [];
    @observable momentImages: FrameStore[] = [];
    @observable pvImages: FrameStore[] = [];
    /** How a moment, PV, HiPS or image fitting image was made, so that a workspace can make it again. */
    generation: ImageGeneration | undefined = undefined;
    /** Whether the backend opened the image with AIPS beam support. It is undefined for an image that is not opened from a file. */
    hasAipsBeamSupport: boolean | undefined = undefined;
    @observable generatedPVRegionId: number = 0;
    @observable fittingResult: string = "";
    @observable fittingResultRegionParams: {points: Point2D[]; rotation: number}[] = [];
    @observable fittingLog: string = "";
    @observable fittingModelImage: FrameStore | null = null;
    @observable fittingResidualImage: FrameStore | null = null;

    @observable isRequestingMoments: boolean = false;
    @observable requestingMomentsProgress: number = 0;
    @observable isRequestingPV: boolean = false;
    @observable requestingPVProgress: number = 0;
    @observable isRequestPVCancelling: boolean = false;

    @observable stokesFiles: CARTA.StokesFile[] = [];

    @observable previewPVRasterData: Float32Array = new Float32Array();
    @observable intensityUnit: string | undefined = undefined;

    @observable isOffsetCoord: boolean = false;
    @observable skyRefIs: SkyRefIs = SkyRefIs.Origin;

    /** Identity token used to invalidate delayed channel input after a later selection. */
    channelSelectionToken: object = {};

    @computed get filename(): string {
        // hdu extension name is in field 3 of fileInfoExtended computed entries
        const extName =
            this.frameInfo?.fileInfoExtended?.computedEntries?.length >= 3 && this.frameInfo?.fileInfoExtended?.computedEntries[2]?.name === "Extension name" ? `_${this.frameInfo.fileInfoExtended.computedEntries[2]?.value}` : "";
        return this.frameInfo.hdu && this.frameInfo.hdu !== "" && this.frameInfo.hdu !== "0" ? `${this.frameInfo.fileInfo.name}.HDU_${this.frameInfo.hdu}${extName}` : this.frameInfo.fileInfo.name;
    }

    /** The unique identifier of the frame. */
    @computed get id(): number {
        return this.frameInfo?.fileId;
    }

    @computed get centerMovement(): Point2D {
        return subtract2D(this.initialCenter, this.center);
    }

    @computed get isAxisZoomable(): boolean {
        return this.isPVImage || this.isSwappedZ || this.isPreview;
    }

    @computed get effectiveZoomLevel(): Point2D {
        return this.isAxisZoomable ? this.axisZoomLevel : {x: this.zoomLevel, y: this.zoomLevel};
    }

    @computed get regionSet(): RegionSetStore {
        if (this.spatialReference) {
            return this.spatialReference.regionSet;
        } else {
            return this.frameRegionSet;
        }
    }

    @computed get hasSharedRegions(): boolean {
        return !!this.spatialReference;
    }

    @computed get maxMip(): number {
        if (this.frameInfo.fileInfoExtended.width < TILE_SIZE) {
            return 1;
        } else {
            return Math.pow(2, Math.ceil(Math.log2(this.frameInfo.fileInfoExtended.width / TILE_SIZE)));
        }
    }

    @computed get aspectRatio(): number {
        if (this.isStretchedToView) {
            return this.renderWidth / this.frameInfo.fileInfoExtended.width / (this.renderHeight / this.frameInfo.fileInfoExtended.height);
        }
        return isFinite(this.framePixelRatio) ? this.framePixelRatio : 1.0;
    }

    /**
     * Whether the image is stretched to the shape of the image view, for example a PV image, whose
     * axes have different units. The height of the view then sets how much of the image shows on
     * both axes.
     */
    @computed get isStretchedToView(): boolean {
        return !isFinite(this.framePixelRatio) && !(this.isNormalImage && !this.isValidWcs);
    }

    @computed get isNormalImage(): boolean {
        return !this.isPVImage && !this.isUVImage && !this.isSwappedZ;
    }

    get hasSquarePixels(): boolean {
        if (isFinite(this.framePixelRatio)) {
            return this.framePixelRatio === 1.0;
        }
        return false;
    }

    // Frame view of center = initial center && zoom = 1
    @computed get unitFrameView(): FrameView {
        // Required image dimensions
        const appStore = AppStore.Instance;
        const imageWidth = (appStore.pixelRatio * this.renderWidth) / this.aspectRatio;
        const imageHeight = appStore.pixelRatio * this.renderHeight;

        const mipAdjustment = PreferenceStore.Instance.isLowBandwidthMode ? 2.0 : 1.0;
        const mipExact = Math.max(1.0, mipAdjustment);
        const mipLog2 = Math.log2(mipExact);
        const mipLog2Rounded = Math.round(mipLog2);
        const mipRoundedPow2 = Math.pow(2, mipLog2Rounded);
        return {
            xMin: this.initialCenter.x - imageWidth / 2.0,
            xMax: this.initialCenter.x + imageWidth / 2.0,
            yMin: this.initialCenter.y - imageHeight / 2.0,
            yMax: this.initialCenter.y + imageHeight / 2.0,
            mip: mipRoundedPow2
        };
    }

    @computed get requiredFrameView(): FrameView {
        // use spatial reference frame to calculate frame view, if it exists
        if (this.spatialReference && this.spatialTransform) {
            // Required view of reference frame
            const refView = this.spatialReference.requiredFrameView;
            // Get the position of the ref frame's view in the secondary frame's pixel space
            const corners = [
                this.spatialTransform.transformCoordinate({x: refView.xMin, y: refView.yMin}, false),
                this.spatialTransform.transformCoordinate({x: refView.xMin, y: refView.yMax}, false),
                this.spatialTransform.transformCoordinate({x: refView.xMax, y: refView.yMax}, false),
                this.spatialTransform.transformCoordinate({x: refView.xMax, y: refView.yMin}, false)
            ];

            const {minPoint, maxPoint} = minMax2D(corners);
            // Manually get adjusted zoom level and round to a power of 2
            const mipAdjustment = (PreferenceStore.Instance.isLowBandwidthMode ? 2.0 : 1.0) / this.spatialTransform.scale;
            const mipExact = Math.max(1.0, mipAdjustment / this.spatialReference.zoomLevel);
            const mipLog2 = Math.log2(mipExact);
            const mipLog2Rounded = Math.round(mipLog2);

            return {
                xMin: minPoint.x,
                xMax: maxPoint.x,
                yMin: minPoint.y,
                yMax: maxPoint.y,
                mip: Math.pow(2, mipLog2Rounded)
            };
        } else {
            // If there isn't a valid zoom, return a dummy view
            if (this.effectiveZoomLevel.x <= 0 || this.effectiveZoomLevel.y <= 0 || !this.isRenderable) {
                return {
                    xMin: 0,
                    xMax: 1,
                    yMin: 0,
                    yMax: 1,
                    mip: 1
                };
            }

            // Required image dimensions
            const imageWidth = (AppStore.Instance.pixelRatio * this.renderWidth) / this.effectiveZoomLevel.x / this.aspectRatio;
            const imageHeight = (AppStore.Instance.pixelRatio * this.renderHeight) / this.effectiveZoomLevel.y;

            const mipAdjustment = PreferenceStore.Instance.isLowBandwidthMode ? 2.0 : 1.0;
            const mipExact = Math.max(1.0, mipAdjustment / Math.max(this.effectiveZoomLevel.x, this.effectiveZoomLevel.y));
            const mipLog2 = Math.log2(mipExact);
            const mipLog2Rounded = Math.round(mipLog2);
            const mipRoundedPow2 = Math.pow(2, mipLog2Rounded);
            return {
                xMin: this.center.x - imageWidth / 2.0,
                xMax: this.center.x + imageWidth / 2.0,
                yMin: this.center.y - imageHeight / 2.0,
                yMax: this.center.y + imageHeight / 2.0,
                mip: mipRoundedPow2
            };
        }
    }

    @computed get requiredTiles(): [TileCoordinate[], Point2D] {
        // Calculate new required frame view (cropped to file size)
        const reqView = this.requiredFrameView;

        const croppedReq: FrameView = {
            xMin: Math.max(-0.5, reqView.xMin),
            xMax: Math.min(this.frameInfo.fileInfoExtended.width - 0.5, reqView.xMax),
            yMin: Math.max(-0.5, reqView.yMin),
            yMax: Math.min(this.frameInfo.fileInfoExtended.height - 0.5, reqView.yMax),
            mip: reqView.mip
        };
        const imageSize: Point2D = {x: this.frameInfo.fileInfoExtended.width, y: this.frameInfo.fileInfoExtended.height};
        const tiles = GetRequiredTiles(croppedReq, imageSize, {x: 256, y: 256});
        const midPointImageCoords = {x: (reqView.xMax + reqView.xMin) / 2.0, y: (reqView.yMin + reqView.yMax) / 2.0};
        // TODO: dynamic tile size
        const tileSizeFullRes = reqView.mip * TILE_SIZE;
        const midPointTileCoords = {x: midPointImageCoords.x / tileSizeFullRes - 0.5, y: midPointImageCoords.y / tileSizeFullRes - 0.5};

        return [tiles, midPointTileCoords];
    }

    @computed get fovSize(): Point2D {
        return {x: this.requiredFrameView?.xMax - this.requiredFrameView?.xMin, y: this.requiredFrameView?.yMax - this.requiredFrameView?.yMin};
    }

    @computed get fovSizeWCS(): WCSPoint2D {
        const wcsSize = this.getWcsSizeInArcsec(this.fovSize);
        if (!isNaN(wcsSize.x) && !isNaN(wcsSize.y) && isFinite(wcsSize.x) && isFinite(wcsSize.y)) {
            const formatX = formattedArcsec(wcsSize.x, WCS_PRECISION);
            const formatY = formattedArcsec(wcsSize.y, WCS_PRECISION);
            if (formatX && formatY) {
                return {x: formatX, y: formatY};
            }
        }
        return {x: "NaN", y: "NaN"};
    }

    /** The last valid result of `spatialTransform` for the current spatial reference. */
    private lastSpatialTransform: Transform2D | null = null;

    /**
     * The local transform to the spatial reference, or null when there is no valid one. Images that are more than 90 degrees
     * apart can have no center in common.
     */
    @computed get spatialTransform() {
        if (this.spatialReference && this.spatialTransformAST) {
            const center = transformPoint(this.spatialTransformAST, this.spatialReference.center, false);
            // Try use center of the screen as a reference point
            let transform = isAstBadPoint(center) ? null : new Transform2D(this.spatialTransformAST, center);
            if (!transform?.isValid) {
                // Otherwise use the center of the image
                transform = new Transform2D(this.spatialTransformAST, {x: this.frameInfo.fileInfoExtended.width / 2.0 + 0.5, y: this.frameInfo.fileInfoExtended.height / 2.0 + 0.5});
            }
            // The view can move to a part of the sky that this image cannot show. The image then keeps its last place.
            if (transform.isValid) {
                this.lastSpatialTransform = transform;
            }
            return this.lastSpatialTransform;
        }
        return null;
    }

    @computed get transformedWcsInfo() {
        if (this.spatialReference && this.spatialTransform) {
            let adjTranslation: Point2D = {
                x: -this.spatialTransform.translation.x / this.spatialTransform.scale,
                y: -this.spatialTransform.translation.y / this.spatialTransform.scale
            };
            adjTranslation = rotate2D(adjTranslation, -this.spatialTransform.rotation);
            if ((this.cachedTransformedWcsInfo as number) > 0) {
                AST.deleteObject(this.cachedTransformedWcsInfo);
                this.cachedTransformedWcsInfo = -1;
            }

            if (this.spatialReference.isOffsetCoord && !this.wcsInfoOffset) {
                this.createWcsInfoOffset();
            }
            const wcsInfo = (this.isOffsetCoord ? this.wcsInfoOffset : this.wcsInfo) ?? this.wcsInfo;

            this.cachedTransformedWcsInfo = AST.createTransformedFrameset(
                wcsInfo,
                adjTranslation.x,
                adjTranslation.y,
                -this.spatialTransform.rotation,
                this.spatialTransform.origin.x,
                this.spatialTransform.origin.y,
                1.0 / this.spatialTransform.scale,
                1.0 / this.spatialTransform.scale
            );
            return this.cachedTransformedWcsInfo;
        }
        return null;
    }

    @computed get renderWidth() {
        return AppStore.Instance.channelMapStore.isChannelMapEnabled && !this.isPreview ? this.channelMapInnerOverlayStore.renderWidth : this.overlayStore.renderWidth;
    }

    @computed get renderHeight() {
        return AppStore.Instance.channelMapStore.isChannelMapEnabled && !this.isPreview ? this.channelMapInnerOverlayStore.renderHeight : this.overlayStore.renderHeight;
    }

    @computed get isRenderable() {
        return this.renderWidth > 0 && this.renderHeight > 0;
    }

    get headerUnit() {
        if (!this.frameInfo || !this.frameInfo.fileInfoExtended || !this.frameInfo.fileInfoExtended.headerEntries) {
            return undefined;
        } else {
            const unitHeader = this.frameInfo.fileInfoExtended.headerEntries.filter(entry => entry.name === "BUNIT");
            if (unitHeader.length) {
                // Trim leading/tailing quotation marks
                return trimFitsComment(unitHeader[0].value)?.replace(/^"+|"+$/g, "");
            } else {
                return undefined;
            }
        }
    }

    @computed get requiredUnit() {
        if (this.headerUnit) {
            if (this.requiredPolarization === Polarizations.Pangle) {
                return "degree";
            } else if (this.requiredPolarization === Polarizations.PFtotal || this.requiredPolarization === Polarizations.PFlinear) {
                return "%";
            } else {
                return this.headerUnit;
            }
        }
        return undefined;
    }

    @computed get shouldShowBeamForAllChannels(): boolean {
        return !this.isSwappedZ && this.frameInfo.fileInfoExtended.depth > 1 && this.frameInfo.beamTable.length > 1 && this.frameInfo.beamTable.some(beam => beam.channel != null && beam.channel > 0);
    }

    @computed get beamProperties(): BeamProperties | null {
        return this.getBeamProperties();
    }

    /**
     * Returns the pixels of the image on the channel and polarization that it is set to, as CARTA shows them: averaged over
     * `mip` by `mip` pixels, and with the precision of the compression quality in the preferences. Blank pixels are NaN.
     *
     * @param options - the part of the image to read, in image pixels, and the averaging, which is a power of 2. Both are by
     *                  default those of the current view. Averaging stops when the image fits in one tile.
     * @throws an error when there are too many pixels, or when the image changes or is closed before they have all arrived.
     */
    getPixels = async (options: Partial<FrameView> = {}): Promise<ImagePixels> => {
        if (this.isPreview) {
            throw new Error("The pixels of a preview cannot be read");
        }
        if (AppStore.Instance.channelMapStore.isChannelMapEnabled) {
            throw new Error("The pixels cannot be read while the channel map is shown");
        }
        const isShown = () => this.channel === this.requiredChannel && this.stokes === this.requiredStokes;
        AppStore.Instance.updateChannelOfHiddenFrame(this);
        await when(() => this.isDisposed || isShown(), {timeout: IMAGE_CHANGE_TIMEOUT_MS});
        if (this.isDisposed) {
            throw new Error("The image is closed");
        }

        const {width: imageWidth, height: imageHeight} = this.frameInfo.fileInfoExtended;
        const tileSize = {x: TILE_SIZE, y: TILE_SIZE};
        const view = {...this.requiredFrameView, ...options};
        const mip = Math.min(view.mip, LayerToMip(0, {x: imageWidth, y: imageHeight}, tileSize));
        if (!Number.isInteger(Math.log2(mip)) || mip < 1) {
            throw new Error(`The averaging must be a power of 2, and not ${view.mip}`);
        }
        const [left, bottom] = [view.xMin, view.yMin].map(min => Math.max(0, Math.floor((min + 0.5) / mip)));
        const right = Math.min(Math.ceil(imageWidth / mip), Math.ceil((view.xMax + 0.5) / mip));
        const top = Math.min(Math.ceil(imageHeight / mip), Math.ceil((view.yMax + 0.5) / mip));
        const [width, height] = [right - left, top - bottom];
        if (!(width > 0 && height > 0)) {
            throw new Error("The bounds are outside the image");
        }
        if (width * height > MAX_READ_PIXELS) {
            throw new Error(`Cannot read ${width} x ${height} pixels at once. Use smaller bounds, or a mip above ${mip}`);
        }

        const bounds = {xMin: left * mip - 0.5, xMax: right * mip - 0.5, yMin: bottom * mip - 0.5, yMax: top * mip - 0.5, mip};
        const tiles = GetRequiredTiles(bounds, {x: imageWidth, y: imageHeight}, tileSize);
        const {channel, stokes} = this;
        const quality = GetTileCompressionQuality(this.headerUnit, PreferenceStore.Instance.imageCompressionQuality);
        const data = new Float32Array(width * height).fill(NaN);
        const loadedTiles = await TileService.Instance.readTiles(tiles, this.frameInfo.fileId, channel, stokes, quality);
        // The image can also change while the tiles are decompressed
        if (this.isDisposed) {
            throw new Error("The image is closed");
        } else if (this.requiredChannel !== channel || this.requiredStokes !== stokes) {
            throw new Error("The image changed to another channel or polarization before its pixels were loaded");
        }
        for (const tile of loadedTiles) {
            const [tileLeft, tileBottom] = [tile.coordinate.x * TILE_SIZE - left, tile.coordinate.y * TILE_SIZE - bottom];
            for (let y = Math.max(0, -tileBottom); y < Math.min(tile.height, height - tileBottom); y++) {
                for (let x = Math.max(0, -tileLeft); x < Math.min(tile.width, width - tileLeft); x++) {
                    const value = tile.data[y * tile.width + x];
                    // The tiles have -FLT_MAX for a blank pixel
                    data[(tileBottom + y) * width + tileLeft + x] = value < -3.4e38 ? NaN : value;
                }
            }
        }
        return {data, width, height, x: (left + 0.5) * mip - 0.5, y: (bottom + 0.5) * mip - 0.5, mip, channel, stokes};
    };

    /**
     * Returns the statistics of a region on the current channel and polarization, by name, such as `Mean`. It does not need a
     * Statistics widget.
     *
     * @param regionId - the ID of a closed region. Leave it out for the whole image.
     * @param statsTypes - the `CARTA.StatsType` of each statistic, by default those of the Statistics widget.
     */
    getRegionStats = (regionId?: number, statsTypes: CARTA.StatsType[] = PreferenceStore.Instance.statistics.filter(type => typeof type === "number")): Promise<Record<string, number>> => {
        return AppStore.Instance.regionDataRequests.requestStats(this, regionId, statsTypes);
    };

    /**
     * Returns the spectral profile of a region, with one value for each channel. It does not need a Spectral Profiler widget.
     * `channelValues` has the spectral coordinate of each channel.
     *
     * @param regionId - the ID of a point or a closed region, or 0 for the pixel that the cursor is on when you call this. That
     *                   fails when the cursor is outside the image, or when CARTA moves on to another pixel before the profile arrives.
     * @param statsType - what to calculate over the region. It is not used for a point.
     * @param coordinate - "z" for the current polarization, or with a polarization before it, such as "Qz".
     */
    getSpectralProfile = (regionId: number, statsType: CARTA.StatsType = CARTA.StatsType.Mean, coordinate: string = "z"): Promise<Float32Array | Float64Array> => {
        return AppStore.Instance.regionDataRequests.requestSpectralProfile(this, regionId, statsType, coordinate);
    };

    getBeamProperties = (options: {stokes?: number; channel?: number} = {}): BeamProperties | null => {
        const {stokes = this.requiredStokes, channel = this.requiredChannel} = options;
        const pixelUnitSizeArcsec = this.pixelUnitSizeArcsec;
        if (
            !this.isSwappedZ &&
            pixelUnitSizeArcsec &&
            isFinite(pixelUnitSizeArcsec.x) &&
            pixelUnitSizeArcsec.x > 0 &&
            isFinite(pixelUnitSizeArcsec.y) &&
            pixelUnitSizeArcsec.y > 0 &&
            this.frameInfo.beamTable &&
            this.frameInfo.beamTable.length > 0
        ) {
            const beam = this.getBeam(channel, stokes);
            if (beam && beam.majorAxis != null && isFinite(beam.majorAxis) && beam.majorAxis > 0 && beam.minorAxis != null && isFinite(beam.minorAxis) && beam.minorAxis > 0 && beam.pa != null && isFinite(beam.pa)) {
                const x = beam.majorAxis / pixelUnitSizeArcsec.x;
                const y = beam.minorAxis / pixelUnitSizeArcsec.y;
                return {
                    x,
                    y,
                    majorAxis: beam.majorAxis,
                    minorAxis: beam.minorAxis,
                    angle: beam.pa,
                    beamAreaPixels: (Math.PI / (4 * Math.LN2)) * x * y,
                    beamArea: (Math.PI / (4 * Math.LN2)) * getAngleInRad(beam.majorAxis) * getAngleInRad(beam.minorAxis),
                    overlayBeamSettings: this.overlayBeamSettings
                };
            }
        }
        return null;
    };

    @computed get beamAllChannels(): CARTA.Beam.$Properties[] {
        return this.getBeamsForStokes(this.requiredStokes);
    }

    private getBeamsForStokes = (stokes: number): CARTA.Beam.$Properties[] => {
        const channelNum = this.channelInfo?.indexes?.length;
        if (!channelNum) {
            return [];
        }

        const globalBeam = this.frameInfo.beamTable[0];
        if (this.frameInfo.beamTable.length === 1) {
            return this.channelInfo.indexes.map(() => globalBeam);
        }

        const hasChannels = this.shouldShowBeamForAllChannels;
        const hasStokes = this.frameInfo.fileInfoExtended.stokes > 1;
        const beamLookup = this.beamLookup;
        const beams = this.channelInfo.indexes.map(channelIndex => beamLookup.get(this.getBeamKey(channelIndex, stokes, hasChannels, hasStokes)));
        return beams.filter(beam => beam !== undefined);
    };

    private getBeamKey = (channel: number, stokes: number, hasChannels: boolean, hasStokes: boolean): string => {
        return `${hasChannels ? channel : -1}_${hasStokes ? stokes : -1}`;
    };

    @computed private get beamLookup(): Map<string, CARTA.Beam.$Properties> {
        const hasChannels = this.shouldShowBeamForAllChannels;
        const hasStokes = this.frameInfo.fileInfoExtended.stokes > 1;
        const beamLookup = new Map<string, CARTA.Beam.$Properties>();
        for (const beam of this.frameInfo.beamTable) {
            const key = this.getBeamKey(beam.channel ?? -1, beam.stokes ?? -1, hasChannels, hasStokes);
            if (!beamLookup.has(key)) {
                beamLookup.set(key, beam);
            }
        }
        return beamLookup;
    }

    private getBeam = (channel: number, stokes: number): CARTA.Beam.$Properties | undefined => {
        if (this.frameInfo.beamTable.length === 1) {
            return this.frameInfo.beamTable[0];
        }
        if (this.frameInfo.fileInfoExtended.depth <= 1 && this.frameInfo.fileInfoExtended.stokes <= 1) {
            return undefined;
        }
        return this.beamLookup.get(this.getBeamKey(channel, stokes, this.shouldShowBeamForAllChannels, this.frameInfo.fileInfoExtended.stokes > 1));
    };

    @computed get hasVisibleBeam(): boolean {
        return this.beamProperties ? this.beamProperties.overlayBeamSettings.isVisible : false;
    }

    @computed get channelInfo(): ChannelInfo | undefined {
        if (!this.frameInfo || !this.frameInfo.fileInfoExtended || this.frameInfo.fileInfoExtended.depth <= 1 || !this.frameInfo.fileInfoExtended.headerEntries) {
            return undefined;
        }
        const N = this.frameInfo.fileInfoExtended.depth;
        const indexes = Array.from({length: N}, (x, i) => i);

        const getChannelIndexSimple = (value: number): number => {
            if (!value && value !== 0) {
                return 0;
            }

            if (value < 0) {
                return 0;
            } else if (value > N - 1) {
                return N - 1;
            }

            const ceil = Math.ceil(value);
            const floor = Math.floor(value);
            return ceil - value < value - floor ? ceil : floor;
        };

        if (this.spectralAxis && this.wcsInfo3D) {
            const values = this.getSpectralValuesInNativeWcs(indexes);

            if (values) {
                return {
                    fromWCS: true,
                    indexes,
                    values,
                    getChannelIndexWCS: (value: number): number => {
                        if (!isFinite(value)) {
                            return 0;
                        }

                        const index = this.getSpectralIndexFromNativeWcs(value);
                        if (index < 0) {
                            return 0;
                        } else if (index > values.length - 1) {
                            return values.length - 1;
                        }

                        const ceil = Math.ceil(index);
                        const floor = Math.floor(index);
                        return Math.abs(values[ceil] - value) < Math.abs(value - values[floor]) ? ceil : floor;
                    },
                    getChannelIndexSimple: getChannelIndexSimple
                };
            }
        }

        // return channels
        const values = indexes.slice(0);

        return {
            fromWCS: false,
            indexes,
            values,
            getChannelIndexWCS: () => {
                return 0;
            },
            getChannelIndexSimple: getChannelIndexSimple
        };
    }

    @computed get spectralInfo(): SpectralInfo {
        const spectralInfo: SpectralInfo = {
            channel: this.channel, // default spectral channel index is along z-axis
            spectralString: ""
        };

        if (this.isSwappedZ) {
            // re-assign spectral channel index along x- or y-axis
            spectralInfo.channel = this.spectral === 1 ? (this.cursorValue?.position.x ?? this.channel) : (this.cursorValue?.position.y ?? this.channel);
        }

        if (this.frameInfo.fileInfoExtended.depth > 1) {
            // dummy variable to update velocity when the rest freq for spectral transform is changed
            /* eslint-disable @typescript-eslint/no-unused-vars */
            const spectralType = this.spectralAxis?.type;
            const channelInfo = this.channelInfo;
            const restFreq = this.restFreqStore.restFreqInHz;

            const {spectralString, velocityString, freqString} = this.getFreqWithChannel(spectralInfo.channel);
            spectralInfo.spectralString = spectralString;
            spectralInfo.velocityString = velocityString;
            spectralInfo.freqString = freqString;
        }

        return spectralInfo;
    }

    @computed get isPVImage(): boolean {
        if (this.frameInfo?.fileInfoExtended?.headerEntries) {
            const entries = this.frameInfo.fileInfoExtended.headerEntries;
            const [axis1Number, axis2Number] = this.renderedAxesNumbers;
            const axis1 = entries.find(entry => entry.name?.includes(`CTYPE${axis1Number}`));
            const axis2 = entries.find(entry => entry.name?.includes(`CTYPE${axis2Number}`));
            const isAxis1Offset = !!axis1?.value?.match(/offset|position|offset position|distance/i);
            const isAxis2Offset = !!axis2?.value?.match(/offset|position|offset position|distance/i);
            const isAxis1Spectral = this.isSpectralAxis(axis1Number);
            const isAxis2Spectral = this.isSpectralAxis(axis2Number);
            return (isAxis1Offset && isAxis2Spectral) || (isAxis2Offset && isAxis1Spectral);
        }
        return false;
    }

    get defaultZoomAxis(): ZoomAxis {
        const [xAxisNumber, yAxisNumber] = this.renderedAxesNumbers;
        const spectralAxisNumber = [xAxisNumber, yAxisNumber].find(axisNumber => this.isSpectralAxis(axisNumber));
        if (spectralAxisNumber === xAxisNumber) {
            return "x";
        }
        if (spectralAxisNumber === yAxisNumber) {
            return "y";
        }
        if (this.spectralNumber === xAxisNumber) {
            return "x";
        }
        if (this.spectralNumber === yAxisNumber) {
            return "y";
        }
        return "x";
    }

    private isSpectralAxis(axisNumber: number): boolean {
        const ctype = this.frameInfo.fileInfoExtended.headerEntries.find(entry => entry.name?.includes(`CTYPE${axisNumber}`))?.value;
        return SPECTRAL_CTYPE_PATTERN.test(ctype ?? "");
    }

    @computed get intensityConfig(): IntensityConfig {
        return this.getIntensityConfig();
    }

    getIntensityConfig = (polarization?: Polarizations): IntensityConfig => {
        const config: IntensityConfig = {nativeIntensityUnit: this.headerUnit ?? ""};
        const stokes = polarization === undefined ? -1 : this.stokesOptions.findIndex(option => option.value === polarization);
        const beams = stokes < 0 ? this.beamAllChannels : this.getBeamsForStokes(stokes);
        if (beams?.length) {
            config["bmaj"] = beams.map(b => b.majorAxis ?? 0);
            config["bmin"] = beams.map(b => b.minorAxis ?? 0);
            if (this.spectralAxis?.type?.code === "FREQ") {
                config["freqGHz"] = this.channelInfo?.values.map(x => GetFreqInGHz(this.spectralAxis?.type.unit, x));
            } else if (this.spectralAxis?.type?.code === "VRAD") {
                const unit = this.spectralAxis?.type.unit;
                const velocityScale = unit === SpectralUnit.KMS ? 1e3 : unit === SpectralUnit.MS ? 1 : NaN;
                config["freqGHz"] = this.channelInfo?.values.map(x => {
                    const frequency = frequencyFromVelocity(x * velocityScale, this.restFreqStore?.customRestFreq?.value);
                    return GetFreqInGHz(this.restFreqStore?.customRestFreq?.unit, frequency);
                });
            }
        }

        if (this.pixelUnitSizeArcsec && isFinite(this.pixelUnitSizeArcsec.x) && isFinite(this.pixelUnitSizeArcsec.y)) {
            config["cdelta1"] = getAngleInRad(this.pixelUnitSizeArcsec.x);
            config["cdelta2"] = getAngleInRad(this.pixelUnitSizeArcsec.y);
        }
        return config;
    };

    getFreqWithChannel(channel: number) {
        const result: {spectralString: string; velocityString: string; freqString: string} = {spectralString: "", velocityString: "", freqString: ""};
        const spectralType = this.spectralAxis?.type;
        if (!spectralType || !this.channelInfo || !isFinite(channel)) {
            return {spectralString: "", velocityString: "", freqString: ""};
        }
        // On a swapped cube the channel is a pixel along the rendered spectral axis, not an index into the planes
        const spectralValue = this.isSwappedZ ? (this.channelInfo.fromWCS ? this.getSpectralValuesInNativeWcs([channel])[0] : channel) : this.channelInfo.values[channel];
        // AST converts between frequency and velocity with a made-up rest frequency when the image has none
        const hasRestFreq = this.restFreqStore?.restFreqInHz !== undefined;
        const specsys = this.spectralAxis?.specsys;
        const spectralSystemSuffix = this.spectralSystem ? ` (${this.spectralSystem})` : "";
        const values = this.channelInfo.values;
        const axisScale = this.isSwappedZ || !values.length ? undefined : Math.max(...[values[0], values[Math.floor(values.length / 2)], values[values.length - 1]].filter(isFinite).map(Math.abs));
        result.spectralString = `${spectralType.name}${specsys ? ` (${specsys})` : ""}: ${formattedSpectralValue(spectralValue, axisScale)} ${spectralType.unit ?? ""}`;
        if (spectralType.code === "FREQ") {
            const freqVal = spectralValue;
            // convert frequency value to unit in GHz
            if (this.isSpectralCoordinateConvertible && this.spectralAxis?.type.unit !== SPECTRAL_DEFAULT_UNIT.get(SpectralType.FREQ)) {
                const freqGHz = this.astSpectralTransform(SpectralType.FREQ, SpectralUnit.GHZ, this.spectralSystem, freqVal);
                if (freqGHz !== undefined && isFinite(freqGHz)) {
                    result.spectralString = `Frequency${spectralSystemSuffix}: ${formattedFrequency(freqGHz)}`;
                }
            }
            // convert frequency to velocity
            const velocityVal = hasRestFreq ? this.astSpectralTransform(SpectralType.VRAD, SpectralUnit.KMS, this.spectralSystem, freqVal) : undefined;
            if (velocityVal !== undefined && isFinite(velocityVal)) {
                result.velocityString = `Velocity: ${toFixed(velocityVal, 4)} km/s`;
            }
        } else if (spectralType.code === "VRAD") {
            const velocityVal = spectralValue;
            // convert velocity value to unit in km/s
            if (this.isSpectralCoordinateConvertible && this.spectralAxis?.type.unit !== SPECTRAL_DEFAULT_UNIT.get(SpectralType.VRAD)) {
                const velocityKMS = this.astSpectralTransform(SpectralType.VRAD, SpectralUnit.KMS, this.spectralSystem, velocityVal);
                if (velocityKMS !== undefined && isFinite(velocityKMS)) {
                    result.spectralString = `Velocity${spectralSystemSuffix}: ${toFixed(velocityKMS, 4)} km/s`;
                }
            }
            // convert velocity to frequency
            const freqGHz = hasRestFreq ? this.astSpectralTransform(SpectralType.FREQ, SpectralUnit.GHZ, this.spectralSystem, velocityVal) : undefined;
            if (freqGHz !== undefined && isFinite(freqGHz)) {
                result.freqString = `Frequency: ${formattedFrequency(freqGHz)}`;
            }
        }

        return result;
    }

    // Dir X axis number from the header
    get dirXNumber(): number {
        return this.frameInfo.fileInfoExtended.axesNumbers?.spatialX ?? 0;
    }

    // Dir Y axis number from the header
    get dirYNumber(): number {
        return this.frameInfo.fileInfoExtended.axesNumbers?.spatialY ?? 0;
    }

    // Spectral axis number from the header
    get spectralNumber(): number {
        return this.frameInfo.fileInfoExtended.axesNumbers?.spectral ?? 0;
    }

    // Stokes axis number from the header
    get stokesNumber(): number {
        return this.frameInfo.fileInfoExtended.axesNumbers?.stokes ?? 0;
    }

    // Depth axis number from the header
    get depthNumber(): number {
        return this.frameInfo.fileInfoExtended.axesNumbers?.depth ?? 0;
    }

    // Image dimension without stokes axis
    get dimension(): string {
        return this.frameInfo.fileInfoExtended.depth > 1 ? "3" : "2";
    }

    // Get rendered axes numbers from the header
    get renderedAxesNumbers(): [number, number] {
        let axes = [this.dirXNumber, this.dirYNumber, this.spectralNumber];
        axes = axes.filter(num => num > 0);
        axes.sort();
        if (axes.length > 1) {
            return [axes[0], axes[1]];
        }
        console.log(`Undefined rendered axes! Using default axes [1, 2]`);
        return [1, 2];
    }

    // X direction axis number in the AST frame set
    get dirX(): number {
        return this.stokesNumber > 0 && this.stokesNumber < this.dirXNumber ? this.dirXNumber - 1 : this.dirXNumber;
    }

    // Y direction axis number in the AST frame set
    get dirY(): number {
        return this.stokesNumber > 0 && this.stokesNumber < this.dirYNumber ? this.dirYNumber - 1 : this.dirYNumber;
    }

    // Spectral axis number in the AST frame set
    get spectral(): number {
        return this.stokesNumber > 0 && this.stokesNumber < this.spectralNumber ? this.spectralNumber - 1 : this.spectralNumber;
    }

    get isXY(): boolean {
        return this.dirX === 1 && this.dirY === 2;
    }

    get isYX(): boolean {
        return this.dirX === 2 && this.dirY === 1;
    }

    get isSwappedZ(): boolean {
        return (this.spectral === 1 && (this.dirX === 2 || this.dirY === 2)) || (this.spectral === 2 && (this.dirX === 1 || this.dirY === 1));
    }

    get isSpectralChannel(): boolean {
        return this.spectral === 3;
    }

    get channelType(): string {
        if (this.isSwappedZ) {
            const entries = this.frameInfo.fileInfoExtended.headerEntries;
            const depthAxis = entries.find(entry => entry.name?.includes(`CTYPE${this.depthNumber}`));
            let dirName = depthAxis?.value ?? "Unknown";

            if (dirName.match(/^RA/)) {
                dirName = "RA";
            } else if (dirName.match(/^GLON/)) {
                dirName = "GLON";
            } else if (dirName.match(/^DEC/)) {
                dirName = "DEC";
            } else if (dirName.match(/^GLAT/)) {
                dirName = "GLAT";
            }
            return dirName;
        }
        return "Channel";
    }

    private getStringHeaderValue(name: string): string | undefined {
        const header = this.frameInfo?.fileInfoExtended?.headerEntries?.find(entry => entry.name === name);
        if (!header?.value) {
            return undefined;
        }
        const value = trimFitsComment(header.value)
            ?.replace(/^'+|'+$/g, "")
            .trim();
        return value || undefined;
    }

    // Time scale of DATE-OBS/MJD-OBS, default UTC per the FITS standard
    @computed private get timeSys(): string {
        return this.getStringHeaderValue("TIMESYS") ?? "UTC";
    }

    // Observation time as MJD in UTC, from MJD-OBS or DATE-OBS. Undefined when absent or unparsable.
    @computed get obsTimeMjdUtc(): number | undefined {
        const entries = this.frameInfo?.fileInfoExtended?.headerEntries;
        if (!entries) {
            return undefined;
        }

        const mjdObsHeader = entries.find(entry => entry.name === "MJD-OBS");
        if (mjdObsHeader) {
            const mjdUtc = convertMjdToUtc(getHeaderNumericValue(mjdObsHeader), this.timeSys);
            if (isFinite(mjdUtc)) {
                return mjdUtc;
            }
        }

        const dateObs = this.getStringHeaderValue("DATE-OBS");
        if (dateObs) {
            const mjdUtc = parseObsDateToMjdUtc(dateObs, this.timeSys);
            if (isFinite(mjdUtc)) {
                return mjdUtc;
            }
        }
        return undefined;
    }

    get dirXLabel(): string {
        return this.getDirAxisLabel(this.dirXNumber);
    }

    get dirYLabel(): string {
        return this.getDirAxisLabel(this.dirYNumber);
    }

    @computed
    private get isProjDistort(): boolean {
        const checkPoints = [1, 2, Math.floor(this.dirAxisSize / 2), this.dirAxisSize];
        const wcsValues = [0, 0, 0, 0];
        const coord = [0, 0];
        for (let i = 0; i < checkPoints.length; i++) {
            coord[this.dirAxis - 1] = checkPoints[i];
            const value = AST.transform3DPoint(this.wcsInfo3D, coord[0], coord[1], this.requiredChannel, true);
            wcsValues[i] = value.z;
        }

        const minTolerance = 1e-6;
        let tolerance = Math.abs(wcsValues[0] - wcsValues[1]);
        tolerance = tolerance > minTolerance ? tolerance : minTolerance;
        for (let i = 1; i < checkPoints.length; i++) {
            for (let j = i + 1; j < checkPoints.length; j++) {
                const delta = Math.abs(wcsValues[i] - wcsValues[j]);
                if (delta > tolerance) {
                    return true;
                }
            }
        }
        return false;
    }

    @computed get depthAxisInfo(): string {
        // For the case depth axis is spectral axis
        if (!this.isSwappedZ) {
            const infoString = this.spectralInfo.freqString ? this.spectralInfo.freqString : this.spectralInfo.velocityString;
            return `${this.spectralInfo.spectralString?.replace(/\w+\s\(/, "")?.replace(/\):\s/, "\u000A")}${infoString?.replace(/\w+:\s/, "\u000A")}`;
        }

        // For the case depth axis is direction axis

        // Check if the direction axis is projection distortion
        if (this.isProjDistort) {
            return "WCS: non-linear";
        }

        // Calculate the start of world coordinate
        AST.set(this.wcsInfo3D, `Format(3)=${this.depthAxisFormat}`);

        // Lambda function for WCS transformation
        const wcs = (channel: number): string => {
            const wcs = AST.transform3DPoint(this.wcsInfo3D, 0, 0, channel, true);
            // The range of depth axis is 0 ~ 360 for RA/longitude, or -90 ~ +90 for DEC/latitude
            const wcsVal = this.dirX > this.dirY && wcs.z < 0 ? wcs.z + 2 * Math.PI : wcs.z;
            return AST.format(this.wcsInfo3D, 3, wcsVal);
        };

        const wcs1 = wcs(this.requiredChannel);
        const wcs2 = wcs(this.requiredChannel + 1);

        // Only show effective digit number
        let endPos = wcs1.length;
        const len = wcs1.length;
        for (let i = len - WCS_PRECISION - 1; i < len; i++) {
            if (wcs1.charAt(i) !== wcs2.charAt(i)) {
                endPos = i + 2 < len ? i + 2 : len;
                break;
            }
        }
        return `WCS:\n${wcs1.substring(0, endPos)}`;
    }

    @computed get isUVImage(): boolean {
        return this.uvAxis !== undefined;
    }

    @computed get uvAxis(): number | undefined {
        if (this.frameInfo?.fileInfoExtended?.headerEntries) {
            const entries = this.frameInfo.fileInfoExtended.headerEntries;
            const axis1 = entries.find(entry => entry.name?.includes(`CTYPE${this.renderedAxesNumbers[0]}`));
            const axis2 = entries.find(entry => entry.name?.includes(`CTYPE${this.renderedAxesNumbers[1]}`));
            if (axis1?.value?.match(/uu/i)) {
                return 1;
            } else if (axis2?.value?.match(/uu/i)) {
                return 2;
            }
        }
        return undefined;
    }

    @computed get spectralAxis(): {valid: boolean; type: SpectralTypeSet; ctype: string; specsys: string; value: number} | undefined {
        if (this.frameInfo?.fileInfoExtended?.headerEntries) {
            const entries = this.frameInfo.fileInfoExtended.headerEntries;

            // Fill up spectral dimension & type/unit/system
            if (this.spectralNumber > 0) {
                const spectralHeader = entries.find(entry => entry.name?.includes(`CTYPE${this.spectralNumber}`));
                const spectralValue = spectralHeader?.value?.trim().toUpperCase();
                const spectralTypeCode = GetSpectralTypeCode(spectralValue);
                const spectralType = STANDARD_SPECTRAL_TYPE_SETS.find(type => spectralTypeCode === type.code);
                const valueHeader = entries.find(entry => entry.name?.includes(`CRVAL${this.spectralNumber}`));
                const unitHeader = entries.find(entry => entry.name?.includes(`CUNIT${this.spectralNumber}`));
                const specSysHeader = entries.find(entry => entry.name?.includes("SPECSYS"));
                const specsys = specSysHeader?.value ? trimFitsComment(specSysHeader.value)?.toUpperCase() : "";
                if (spectralType) {
                    return {
                        valid: true,
                        type: {name: spectralType.name, code: spectralType.code, unit: unitHeader?.value?.trim() ?? spectralType.unit},
                        ctype: spectralValue ?? "",
                        specsys: specsys,
                        value: getHeaderNumericValue(valueHeader)
                    };
                } else {
                    return {
                        valid: false,
                        type: {name: spectralValue ?? "", code: spectralValue ?? "", unit: unitHeader?.value?.trim() ?? ""},
                        ctype: spectralValue ?? "",
                        specsys: specsys,
                        value: getHeaderNumericValue(valueHeader)
                    };
                }
            }
        }
        return undefined;
    }

    @computed get isSpectralCoordinateConvertible(): boolean {
        if (!this.spectralAxis || (this.spectralAxis && !this.spectralAxis.valid) || !this.spectralFrame) {
            return false;
        }
        return IsSpectralTypeSupported(this.spectralAxis.type.code as string) && IsSpectralUnitSupported(this.spectralAxis.type.unit as string);
    }

    @computed get isSpectralSystemConvertible(): boolean {
        if (!this.spectralAxis || !this.spectralFrame) {
            return false;
        }
        return IsSpectralSystemSupported(this.spectralAxis.specsys as string);
    }

    @computed get isSpectralAxisNonlinear(): boolean {
        if (!this.spectralAxis) {
            return false;
        }
        if (HasNonlinearSpectralAlgorithm(this.spectralAxis.ctype)) {
            return true;
        }
        const channelInfo = this.channelInfo;
        return !!channelInfo?.fromWCS && !isUniformlySpaced(channelInfo.values);
    }

    @computed get isRestFrameSupported(): boolean {
        return this.isPVImage && isRestFrameSpectralType(this.spectralType);
    }

    @computed get isRestFrameActive(): boolean {
        return this.isRestFrameEnabled && this.isRestFrameSupported && this.isRestFrameShiftInputValid && isValidRedshift(this.restFrameRedshift);
    }

    @computed get effectiveRestFrameRedshift(): number {
        return this.isRestFrameShiftInputValid && isValidRedshift(this.restFrameRedshift) ? this.restFrameRedshift : 0;
    }

    @computed get restFrameFactor(): number {
        return this.isRestFrameEnabled ? restFrequencyFactorFromRedshift(this.effectiveRestFrameRedshift) : 1;
    }

    @computed get restFrameRadialVelocity(): number {
        return displayVelocityFromRedshift(this.restFrameRedshift, this.restFrameVelocityConvention);
    }

    @computed get isSpectralPropsEqual(): boolean {
        let isEqual = false;
        if (this.spectralAxis?.type && this.spectralAxis?.specsys) {
            const isTypeEqual = this.spectralAxis.type.code === (this.spectralType as string);
            const isUnitEqual = this.spectralAxis.type.unit === (this.spectralUnit as string);
            const isSpecsysEqual = this.spectralAxis.specsys === (this.spectralSystem as string);
            isEqual = isTypeEqual && isUnitEqual && isSpecsysEqual;
        }
        return isEqual;
    }

    @computed get isSecondarySpectralPropsEqual(): boolean {
        let isEqual = false;
        if (this.spectralAxis?.type && this.spectralAxis?.specsys) {
            const isTypeEqual = this.spectralAxis.type.code === (this.spectralTypeSecondary as string);
            const isUnitEqual = this.spectralAxis.type.unit === (this.spectralUnitSecondary as string);
            const isSpecsysEqual = this.spectralAxis.specsys === (this.spectralSystem as string);
            isEqual = isTypeEqual && isUnitEqual && isSpecsysEqual;
        }
        return isEqual;
    }

    @computed get isRestFreqEditable(): boolean {
        return (
            (this.frameInfo?.fileInfoExtended?.depth > 1 || this.isPVImage) &&
            (this.spectralAxis?.type?.code === SpectralType.FREQ || this.spectralAxis?.type?.code === SpectralType.WAVE || this.spectralAxis?.type?.code === SpectralType.AWAV)
        );
    }

    @computed get isCoordChannel(): boolean {
        return this.isSpectralChannel && this.spectralType === SpectralType.CHANNEL;
    }

    @computed get isCoordChannelSecondary(): boolean {
        return this.isSpectralChannel && this.spectralTypeSecondary === SpectralType.CHANNEL;
    }

    @computed get isCoordVelocity(): boolean {
        return this.spectralType === SpectralType.VRAD || this.spectralType === SpectralType.VOPT;
    }

    @computed get nativeSpectralCoordinate(): string | undefined {
        return this.spectralAxis ? `${this.spectralAxis.type.name}${this.spectralAxis.type.unit ? ` (${this.spectralAxis.type.unit})` : ""}` : undefined;
    }

    @computed get spectralCoordinate(): string {
        return !this.spectralType && !this.spectralUnit && this.nativeSpectralCoordinate ? this.nativeSpectralCoordinate : GenCoordinateLabel(this.spectralType, this.spectralUnit);
    }

    @computed get spectralCoordinateSecondary(): string {
        return !this.spectralTypeSecondary && !this.spectralUnitSecondary && this.nativeSpectralCoordinate ? this.nativeSpectralCoordinate : GenCoordinateLabel(this.spectralTypeSecondary, this.spectralUnitSecondary);
    }

    @computed get spectralLabel(): string | undefined {
        let label: string | undefined = undefined;
        if (this.spectralAxis) {
            const spectralSystem = this.isSpectralSystemConvertible ? this.spectralSystem : this.spectralAxis.specsys;
            label = `${spectralSystem ? `[${spectralSystem}] ` : ""}${this.spectralCoordinate ?? ""}`;
        }
        return label;
    }

    @computed get spectralUnitStr(): string {
        if (this.spectralAxis && !this.spectralType && !this.spectralUnit) {
            return this.spectralAxis.type.unit;
        }
        const spectralTypeString = SPECTRAL_TYPE_STRING.get(SpectralType.CHANNEL);
        return this.isCoordChannel && spectralTypeString ? spectralTypeString : (this.spectralUnit as string);
    }

    @computed get hasStokes(): boolean {
        return this.frameInfo && this.frameInfo.fileInfoExtended && this.frameInfo.fileInfoExtended.stokes > 1;
    }

    @computed get numChannels(): number {
        return this.frameInfo.fileInfoExtended.depth;
    }

    @computed get channelValueBounds(): CARTA.FloatBounds | null {
        if (this.numChannels > 1 && this.channelValues) {
            const head = this.channelValues[0];
            const tail = this.channelValues[this.numChannels - 1];
            return new CARTA.FloatBounds(head <= tail ? {min: head, max: tail} : {min: tail, max: head});
        }
        return null;
    }

    @computed get spectralSiblings(): FrameStore[] {
        if (this.spectralReference) {
            const siblings: FrameStore[] = [];
            siblings.push(this.spectralReference);
            siblings.push(...this.spectralReference.secondarySpectralImages.slice().filter(f => f !== this));
            return siblings;
        } else {
            return this.secondarySpectralImages.slice();
        }
    }

    @computed get spatialSiblings(): FrameStore[] {
        if (this.spatialReference) {
            const siblings: FrameStore[] = [];
            siblings.push(this.spatialReference);
            siblings.push(...this.spatialReference.secondarySpatialImages.slice().filter(f => f !== this));
            return siblings;
        } else {
            return this.secondarySpatialImages.slice();
        }
    }

    @computed get renderConfigSiblings(): FrameStore[] {
        if (this.rasterScalingReference) {
            const siblings: FrameStore[] = [];
            siblings.push(this.rasterScalingReference);
            siblings.push(...this.rasterScalingReference.secondaryRasterScalingImages.slice().filter(f => f !== this));
            return siblings;
        } else {
            return this.secondaryRasterScalingImages?.slice();
        }
    }

    @computed get isCursorValueCurrent(): boolean {
        if (!this.cursorValue || !this.cursorInfo) {
            return false;
        }

        const roundedPosInfo = round2D(this.cursorInfo.posImageSpace);
        const roundedPosValue = round2D(this.isPreview && this.previewCursorValue ? this.previewCursorValue?.position : this.cursorValue.position);
        return this.cursorValue.channel === this.channel && roundedPosInfo.x === roundedPosValue.x && roundedPosInfo.y === roundedPosValue.y;
    }

    @computed
    private get zoomLevelForFit() {
        return Math.min(this.calculateZoomX, this.calculateZoomY);
    }

    @computed
    private get calculateZoomX() {
        const imageWidth = this.frameInfo.fileInfoExtended.width;
        if (imageWidth <= 0) {
            return 1.0;
        }
        return (this.renderWidth * AppStore.Instance.pixelRatio) / this.aspectRatio / imageWidth;
    }

    @computed
    private get calculateZoomY() {
        const imageHeight = this.frameInfo.fileInfoExtended.height;
        if (imageHeight <= 0) {
            return 1.0;
        }
        return (this.renderHeight * AppStore.Instance.pixelRatio) / imageHeight;
    }

    @computed get contourProgress(): number {
        // Use -1 when there are no contours required
        if (!this.contourConfig.levels || !this.contourConfig.levels.length || !this.contourConfig.isEnabled) {
            return -1;
        }

        // Progress is zero if we haven't received any contours yet
        if (!this.contourStores || !this.contourStores.size) {
            return 0;
        }

        let totalProgress = 0;
        this.contourStores.forEach((contourStore, level) => {
            if (this.contourConfig.levels.indexOf(level) !== -1) {
                totalProgress += contourStore.progress; // need to be updated
            }
        });

        return totalProgress / (this.contourConfig.levels ? this.contourConfig.levels.length : 1);
    }

    @computed get stokesOptions(): {value: number; label: string}[] {
        const stokesOptions: {value: number; label: string}[] = [];
        if (this.frameInfo && this.frameInfo.fileInfoExtended && this.frameInfo.fileInfoExtended.headerEntries) {
            const ctype = this.frameInfo.fileInfoExtended.headerEntries.find(entry => entry.value?.toUpperCase() === "STOKES");
            if (ctype && ctype.name?.indexOf("CTYPE") !== -1) {
                const index = ctype.name?.substring(5);
                const naxisHeader = this.frameInfo.fileInfoExtended.headerEntries.find(entry => entry.name?.indexOf(`NAXIS${index}`) !== -1);
                const crpixHeader = this.frameInfo.fileInfoExtended.headerEntries.find(entry => entry.name?.indexOf(`CRPIX${index}`) !== -1);
                const crvalHeader = this.frameInfo.fileInfoExtended.headerEntries.find(entry => entry.name?.indexOf(`CRVAL${index}`) !== -1);
                const cdeltHeader = this.frameInfo.fileInfoExtended.headerEntries.find(entry => entry.name?.indexOf(`CDELT${index}`) !== -1);

                // Skip if any headers are missing
                if (!naxisHeader || !crpixHeader || !crvalHeader || !cdeltHeader) {
                    return [];
                }

                for (let i = 0; i < parseInt(naxisHeader.value ?? ""); i++) {
                    const stokesVal = getHeaderNumericValue(crvalHeader) + (i + 1 - getHeaderNumericValue(crpixHeader)) * getHeaderNumericValue(cdeltHeader);
                    if (STANDARD_POLARIZATIONS.has(stokesVal)) {
                        stokesOptions.push({value: stokesVal, label: POLARIZATION_LABELS.get(STANDARD_POLARIZATIONS.get(stokesVal) ?? "") ?? ""});
                    }
                }
            }
        }
        return stokesOptions;
    }

    @computed get hasLinearStokes(): boolean {
        const options = this.stokesOptions;
        const labelQ = POLARIZATION_LABELS.get("Q");
        const labelU = POLARIZATION_LABELS.get("U");
        return !!options.find(o => o.label === labelQ) && !!options.find(o => o.label === labelU);
    }

    @computed get stokesInfo(): string[] {
        return this.stokesOptions?.map(option => {
            return option?.label;
        });
    }

    // including standard and computed polarizations eg.[1, 2, 3, 4, 13, 14, 15, 16, 17]
    @computed get polarizations(): Polarizations[] {
        const polarizations = this.stokesOptions?.map(option => {
            return option.value;
        });
        const hasI: boolean = polarizations.includes(Polarizations.I);
        const hasQ: boolean = polarizations.includes(Polarizations.Q);
        const hasU: boolean = polarizations.includes(Polarizations.U);
        const hasV: boolean = polarizations.includes(Polarizations.V);

        if (hasQ && hasU) {
            if (hasV) {
                polarizations.push(Polarizations.Ptotal);
            }
            polarizations.push(Polarizations.Plinear);
            if (hasI && hasV) {
                polarizations.push(Polarizations.PFtotal);
            }
            if (hasI) {
                polarizations.push(Polarizations.PFlinear);
            }
            polarizations.push(Polarizations.Pangle);
        }

        return polarizations;
    }

    @computed get polarizationInfo(): string[] {
        return this.polarizations?.map(polarization => {
            return POLARIZATION_LABELS.get(FULL_POLARIZATIONS.get(polarization) ?? "") ?? "";
        });
    }

    @computed get coordinateOptions(): {value: string; label: string}[] {
        return this.polarizations?.map(polarization => {
            return {value: FULL_POLARIZATIONS.get(polarization) ?? "", label: POLARIZATION_LABELS.get(FULL_POLARIZATIONS.get(polarization) ?? "") ?? ""};
        });
    }

    @computed get coordinateOptionsZ(): {value: string; label: string}[] {
        return this.polarizations?.map(polarization => {
            return {value: FULL_POLARIZATIONS.get(polarization) + "z", label: POLARIZATION_LABELS.get(FULL_POLARIZATIONS.get(polarization) ?? "") ?? ""};
        });
    }

    @computed get requiredPolarization(): number {
        return this.polarizations?.[this.requiredPolarizationIndex];
    }

    @computed get requiredPolarizationInfo(): string {
        return this.polarizationInfo?.[this.requiredPolarizationIndex];
    }

    @computed get requiredPolarizationIndex(): number {
        if (COMPUTED_POLARIZATIONS.has(this.requiredStokes) && this.polarizations.includes(this.requiredStokes)) {
            return this.polarizations.indexOf(this.requiredStokes);
        } else {
            return this.requiredStokes;
        }
    }

    get headerRestFreq(): number {
        return this.frameInfo?.fileInfoExtended?.headerEntries?.find(entry => entry.name === "RESTFRQ")?.numericValue ?? NaN;
    }

    @computed get centerWCS(): WCSPoint2D | null {
        // re-calculate with different wcs system and format
        /* eslint-disable @typescript-eslint/no-unused-vars */
        const system = AppStore.Instance.overlaySettings.global.explicitSystem;
        const formatX = AppStore.Instance.overlaySettings.numbers.formatTypeX;
        const formatY = AppStore.Instance.overlaySettings.numbers.formatTypeY;
        /* eslint-enable @typescript-eslint/no-unused-vars */
        if (!this.wcsInfoForTransformation) {
            return null;
        }
        return getFormattedWCSPoint(this.wcsInfoForTransformation, this.center);
    }

    @computed get isPreview(): boolean {
        return this.frameInfo.preview ?? false;
    }

    @computed get previewCursorValue(): {position: Point2D; channel: number; value: number} | null {
        if (!this.isPreview) {
            return null;
        }

        if (!this.cursorInfo) {
            return null;
        }
        const cursorPosImage = this.cursorInfo.posImageSpace;
        const value = this.previewPVRasterData ? this.previewPVRasterData[Math.round(cursorPosImage.y) * this.frameInfo.fileInfoExtended.width + Math.round(cursorPosImage.x)] : NaN;
        // The ZFP decoder writes -FLT_MAX for blank pixels, because some shader compilers have trouble with NaN.
        return {position: cursorPosImage, channel: 0, value: value <= -FLOAT32_MAX ? NaN : value};
    }

    @computed get dynamicLayout(): {ctype: string; layoutName: string} {
        const dyLayoutStore = AppStore.Instance.dynamicLayoutStore;
        const preferenceStore = AppStore.Instance.preferenceStore;

        const info = FileCtypeInfo(this.frameInfo.fileInfoExtended.headerEntries);
        const layoutName = dyLayoutStore.isMappingExisted ? (preferenceStore.existLayoutMapping[info.ctype] ?? INITIAL_LAYOUT_ITEM) : INITIAL_LAYOUT_ITEM;

        return {ctype: info.ctype, layoutName: layoutName};
    }

    constructor(frameInfo: FrameInfo, pvGeneratorWidget?: PvGeneratorWidgetStore) {
        this.logStore = LogStore.Instance;
        this.backendService = BackendService.Instance;
        const preferenceStore = PreferenceStore.Instance;

        this.frameInfo = frameInfo;
        if (this.isAxisZoomable) {
            this.zoomAxis = this.defaultZoomAxis;
        }
        this.initialCenter = {x: (this.frameInfo.fileInfoExtended.width - 1) / 2.0, y: (this.frameInfo.fileInfoExtended.height - 1) / 2.0};
        this.renderConfig = new RenderConfigStore(preferenceStore, this);
        this.overlayStore = frameInfo.preview && pvGeneratorWidget ? new PvPreviewOverlayStore(pvGeneratorWidget) : new ImageViewOverlayStore();
        this.channelMapOuterOverlayStore = new ChannelMapOuterOverlayStore();
        this.channelMapInnerOverlayStore = new ChannelMapInnerOverlayStore();
        this.colorbarStore = new ColorbarStore(this);
        this.contourConfig = new ContourConfigStore(preferenceStore);
        this.contourStores = new Map<number, ContourStore>();
        this.vectorOverlayConfig = new VectorOverlayConfigStore(preferenceStore, this);
        this.vectorOverlayStore = new VectorOverlayStore(this);
        this.defaultColorbarLabelText = this.requiredUnit === undefined || !this.requiredUnit.length ? "arbitrary units" : this.requiredUnit;
        this.defaultTitleText = frameInfo?.fileInfo?.name;
        this.colorbarLabelCustomText = this.defaultColorbarLabelText;
        this.titleCustomText = this.defaultTitleText;
        this.intensityUnit = this.headerUnit;

        // let the shared overlay settings take the preferences that changed since the last image opened
        const overlaySettings = AppStore.Instance.overlaySettings;
        overlaySettings.followPreferencesForNewImage();

        this.frameRegionSet = new RegionSetStore(this, PreferenceStore.Instance, BackendService.Instance);
        this.currentFrameView = {
            xMin: 0,
            xMax: 0,
            yMin: 0,
            yMax: 0,
            mip: 999
        };
        this.animationChannelRange = [0, frameInfo.fileInfoExtended.depth - 1];

        if (this.isPVImage) {
            const astFrameSet = this.initPVFrame();
            if (astFrameSet) {
                this.spectralFrame = AST.getSpectralFrame(astFrameSet);
                this.wcsInfo = AST.copy(astFrameSet);
                AST.deleteObject(astFrameSet);
            }
        } else if (this.isSwappedZ) {
            const astFrameSet = this.initSpectralVsDirectionFrame();
            if (astFrameSet) {
                // update default system from the header
                const entries = this.frameInfo.fileInfoExtended.headerEntries;
                const skySystem = entries.find(entry => entry.name?.includes("RADESYS"))?.value;
                if (Object.values(SystemType).includes(skySystem as SystemType)) {
                    const equinox = AST.getString(this.wcsInfo, "Equinox");
                    const epoch = AST.getString(this.wcsInfo, "Epoch");
                    overlaySettings.global.setDefaultSystem(skySystem as SystemType);
                    overlaySettings.global.setDefaultEquinox(equinox);
                    overlaySettings.global.setDefaultEpoch(epoch);
                    overlaySettings.global.setValidWcs(true);
                    overlaySettings.defaultsFrame = this;
                }

                this.spectralFrame = AST.getSpectralFrame(astFrameSet);
                this.wcsInfo3D = AST.copy(astFrameSet);
                this.updateDirAxisInfo();
                this.updateSpectralVsDirectionWcs();
                AST.deleteObject(astFrameSet);
            }
        } else if (this.isUVImage) {
            // TODO: Refactor the code to avoid redundancy between astFrameSet and astFrameSet2D
            const astFrameSet = this.initFrame(false);
            const astFrameSet2D = this.initFrame2D();
            if (astFrameSet && astFrameSet2D) {
                this.spectralFrame = AST.getSpectralFrame(astFrameSet);
                if (frameInfo.fileInfoExtended.depth > 1) {
                    // 3D frame
                    this.wcsInfo3D = AST.copy(astFrameSet);
                    this.wcsInfo = AST.copy(astFrameSet2D);
                } else {
                    // 2D frame
                    this.wcsInfo = AST.copy(astFrameSet);
                }
            }
            AST.deleteObject(astFrameSet);
            AST.deleteObject(astFrameSet2D);
        } else {
            // init WCS
            const astFrameSet = this.initFrame();
            if (astFrameSet) {
                this.spectralFrame = AST.getSpectralFrame(astFrameSet);
                if (frameInfo.fileInfoExtended.depth > 1) {
                    // 3D frame
                    this.wcsInfo3D = AST.copy(astFrameSet);
                    if (this.isYX) {
                        this.wcsInfo = this.initFrame2D();
                    } else {
                        this.wcsInfo = AST.getSkyFrameSet(this.wcsInfo3D);
                    }
                } else {
                    // 2D frame
                    this.wcsInfo = AST.copy(astFrameSet);
                }
                AST.deleteObject(astFrameSet);

                if (this.wcsInfo) {
                    // init 2D(Sky) wcs copy for the precision of region coordinate transformation
                    this.wcsInfoForTransformation = AST.copy(this.wcsInfo);
                    AST.set(this.wcsInfoForTransformation, `Format(${this.dirX})=${overlaySettings.numbers.formatTypeX}.${WCS_PRECISION}`);
                    AST.set(this.wcsInfoForTransformation, `Format(${this.dirY})=${overlaySettings.numbers.formatTypeY}.${WCS_PRECISION}`);
                    this.isValidWcs = true;
                    this.defaultWcsSystem = AST.getString(this.wcsInfo, "System") as SystemType;
                    this.defaultWcsEquinox = AST.getString(this.wcsInfo, "Equinox");
                    this.defaultWcsEpoch = AST.getString(this.wcsInfo, "Epoch");
                    overlaySettings.setDefaultsFromFrame(this);
                }
            }
        }

        this.updateWcsSystem(overlaySettings.numbers.formatStringX, overlaySettings.numbers.formatStringY, overlaySettings.global.explicitSystem); // for image coordinates selected

        if (!this.wcsInfo) {
            this.logStore.addWarning(`Problem processing headers in file ${this.filename} for AST`, ["ast"]);
            this.wcsInfo = AST.initDummyFrame();
        }

        const cUnit1 = this.frameInfo.fileInfoExtended.headerEntries.find(entry => entry.name === `CUNIT${this.renderedAxesNumbers[0]}`);
        const cUnit2 = this.frameInfo.fileInfoExtended.headerEntries.find(entry => entry.name === `CUNIT${this.renderedAxesNumbers[1]}`);
        const hasUnits = cUnit1 && cUnit2;
        const hasSameUnits = hasUnits && trimFitsComment(cUnit1.value) === trimFitsComment(cUnit2.value);

        // If the two units are different, there's no fixed aspect ratio
        if (hasUnits && !hasSameUnits) {
            this.framePixelRatio = NaN;
        } else {
            const pixelSize = getPixelSizes(this);
            this.framePixelRatio = Math.abs(pixelSize.x / pixelSize.y);
            // Correct for numerical errors in CDELT values if they're within 0.1% of each other
            if (Math.abs(this.framePixelRatio - 1.0) < 0.001) {
                this.framePixelRatio = 1.0;
            }
        }

        const headerRestFreq = this.headerRestFreq;
        this.restFreqStore = new RestFreqStore(headerRestFreq);
        this.initSupportedSpectralConversion();
        this.initCenter();
        const initialZoom = preferenceStore.isZoomRAWMode ? 1.0 : this.zoomLevelForFit;
        this.zoomLevel = initialZoom;
        this.axisZoomLevel = {x: initialZoom, y: initialZoom};
        this.lastFit = preferenceStore.isZoomRAWMode ? undefined : {frame: this, zoom: initialZoom};
        const pixelSizesArcsec = getPixelSizes(this, 6);
        this.pixelUnitSizeArcsec = this.isNormalImage && isFinite(pixelSizesArcsec.x) && isFinite(pixelSizesArcsec.y) ? pixelSizesArcsec : null;

        // init spectral settings
        if (this.spectralAxis && IsSpectralTypeSupported(this.spectralAxis.type.code as string) && IsSpectralUnitSupported(this.spectralAxis.type.unit as string)) {
            if (this.isPVImage) {
                this.spectralType = SpectralType.VRAD;
                this.spectralTypeSecondary = SpectralType.VRAD;
                this.spectralUnit = SPECTRAL_DEFAULT_UNIT.get(this.spectralType) ?? null;
            } else {
                this.spectralType = this.spectralAxis.type.code as SpectralType;
                this.spectralTypeSecondary = this.spectralAxis.type.code as SpectralType;
                this.spectralUnit = GetInitialSpectralUnit(this.spectralType, this.spectralAxis.type.unit);
            }
            this.spectralUnitSecondary = this.spectralUnit;
        } else if (this.spectralAxis && !this.spectralAxis.ctype && this.isSpectralChannel) {
            // a depth axis without a CTYPE is shown as channel (the channel coordinate is only defined for the depth axis)
            this.spectralType = SpectralType.CHANNEL;
            this.spectralTypeSecondary = SpectralType.CHANNEL;
        }
        if (this.isSpectralSystemConvertible) {
            this.spectralSystem = this.spectralAxis?.specsys as SpectralSystem;
        }
        this.applySwappedZWcsSettings();
        this.applyPVWcsSettings();

        // need initialized wcs to get correct cursor info
        this.cursorInfo = this.getCursorInfo(this.center);
        this.cursorValue = {position: {x: NaN, y: NaN}, channel: 0, value: NaN};
        this.isCursorMoving = false;

        this.disposers.push(
            reaction(
                () => this.restFreqStore.restFreqInHz,
                restFreq => {
                    if (this.restFreqStore.isInvalidInput || !restFreq || !isFinite(restFreq)) {
                        return;
                    }

                    if (this.wcsInfo3D) {
                        AST.set(this.wcsInfo3D, `RestFreq=${restFreq} Hz`);
                    }
                    if (this.spectralFrame) {
                        AST.set(this.spectralFrame, `RestFreq=${restFreq} Hz`);
                    }
                    this.applySwappedZWcsSettings();
                    this.applyPVWcsSettings();

                    if (this.spectralReference) {
                        const spectralReference = this.spectralReference;
                        this.clearSpectralReference();
                        this.setSpectralReference(spectralReference);
                    } else if (this.secondarySpectralImages.length > 0) {
                        for (const frame of this.secondarySpectralImages) {
                            frame.clearSpectralReference();
                            frame.setSpectralReference(this);
                        }
                    }
                }
            )
        );

        this.disposers.push(
            autorun(() => {
                const overlaySettings = AppStore.Instance.overlaySettings;
                const formatStringX = overlaySettings?.numbers?.formatStringX;
                const formatStyingY = overlaySettings?.numbers?.formatStringY;
                const explicitSystem = overlaySettings?.global?.explicitSystem;
                this.updateWcsSystem(formatStringX, formatStyingY, explicitSystem);
                // Show the cursor in the new system and format without waiting for the cursor to move.
                untracked(() => this.refreshCursorInfo());
            })
        );

        // requiredFrameViewForRegionRender is a copy of requiredFrameView in non-observable version,
        // to avoid triggering wasted render() in PointRegionComponent/SimpleShapeRegionComponent/LineSegmentRegionComponent
        this.disposers.push(
            autorun(() => {
                if (this.requiredFrameView) {
                    this.requiredFrameViewForRegionRender = this.requiredFrameView;
                }
            })
        );

        this.disposers.push(
            autorun(() => {
                // update zoomLevel when image viewer is available for drawing
                if (this.isRenderable && (this.zoomLevel <= 0 || this.effectiveZoomLevel.x <= 0 || this.effectiveZoomLevel.y <= 0)) {
                    this.setZoom(this.zoomLevelForFit);
                }
            })
        );

        this.disposers.push(
            autorun(() => {
                const type = this.spectralType;
                const unit = this.spectralUnit;
                /* eslint-disable @typescript-eslint/no-unused-vars */
                const specsys = this.spectralSystem;
                const restFreq = this.restFreqStore.restFreqInHz;
                /* eslint-enable @typescript-eslint/no-unused-vars */
                if (this.channelInfo) {
                    if (!type && !unit) {
                        this.setChannelValues(this.channelInfo.values);
                    } else if (this.isCoordChannel) {
                        this.setChannelValues(this.channelInfo.indexes);
                    } else {
                        this.setChannelValues(this.isSpectralPropsEqual ? this.channelInfo.values : this.convertSpectral(this.channelInfo.values));
                    }
                }
            })
        );

        this.disposers.push(
            autorun(() => {
                const typeSecondary = this.spectralTypeSecondary;
                const unitSecondary = this.spectralUnitSecondary;
                /* eslint-disable @typescript-eslint/no-unused-vars */
                const specsys = this.spectralSystem;
                const restFreq = this.restFreqStore.restFreqInHz;
                /* eslint-enable @typescript-eslint/no-unused-vars */
                if (this.channelInfo) {
                    if (!typeSecondary && !unitSecondary) {
                        this.setChannelSecondaryValues(this.channelInfo.values);
                    } else if (this.isCoordChannelSecondary) {
                        this.setChannelSecondaryValues(this.channelInfo.indexes);
                    } else {
                        this.setChannelSecondaryValues(this.isSecondarySpectralPropsEqual ? this.channelInfo.values : this.convertSpectralSecondary(this.channelInfo.values));
                    }
                }
            })
        );

        // Update the image view raster tiles in channel map mode
        this.disposers.push(
            reaction(
                () => this.stokes,
                () => {
                    const channelMapStore = AppStore.Instance.channelMapStore;
                    if (this.requiredFrameView && channelMapStore.isChannelMapEnabled) {
                        channelMapStore.handlePolarizationChanged(this);
                    }
                }
            )
        );

        makeObservable(this);

        // Triggers only on a change, or a hook that links the views of images would call itself forever.
        // A matched image follows its reference, which reports for all of them.
        this.disposers.push(
            reaction(
                () => {
                    // An image export scales the zoom together with the image ratio
                    const {imageRatio} = AppStore.Instance;
                    return [this.zoomLevel, this.axisZoomLevel.x, this.axisZoomLevel.y].map(zoom => zoom / imageRatio);
                },
                () => {
                    if (!this.spatialReference) {
                        HookStore.Instance.trigger("zoomChanged", {fileId: this.frameInfo.fileId, zoom: this.zoomLevel});
                    }
                },
                {equals: (zooms, nextZooms) => zooms.every((zoom, i) => Object.is(zoom, nextZooms[i]) || Math.abs(zoom - nextZooms[i]) <= 1e-9 * Math.abs(zoom))}
            ),
            reaction(
                () => ({x: this.center.x, y: this.center.y}),
                center => {
                    if (!this.spatialReference) {
                        HookStore.Instance.trigger("panChanged", {fileId: this.frameInfo.fileId, center});
                    }
                },
                {equals: comparer.structural}
            )
        );

        // The backend sends the value after the cursor has moved, or when the channel or polarization changes
        this.disposers.push(
            reaction(
                () => {
                    if (!this.cursorInfo?.isInsideImage || !(this.isPreview || this.isCursorValueCurrent)) {
                        return undefined;
                    }
                    return {pixel: round2D(this.cursorInfo.posImageSpace), channel: this.channel, value: (this.previewCursorValue ?? this.cursorValue)?.value};
                },
                current => {
                    if (current) {
                        HookStore.Instance.trigger("cursorValueChanged", {fileId: this.frameInfo.fileId, posImage: this.cursorInfo?.posImageSpace, posWCS: this.cursorInfo?.infoWCS, value: current.value});
                    }
                },
                {equals: comparer.structural}
            )
        );

        // An animation sets the channel and polarization without setChannels
        this.disposers.push(
            reaction(
                () => this.requiredChannel,
                channel => HookStore.Instance.trigger("channelChanged", {fileId: this.frameInfo.fileId, channel, stokes: this.requiredStokes})
            ),
            reaction(
                () => this.requiredStokes,
                stokes => HookStore.Instance.trigger("stokesChanged", {fileId: this.frameInfo.fileId, stokes})
            ),
            reaction(
                () => {
                    const {color, thickness, dashMode, isVisible, isColormapEnabled, colormap, isColormapInverted, colormapBias, colormapContrast} = this.contourConfig;
                    return {color, thickness, dashMode, isVisible, isColormapEnabled, colormap, isColormapInverted, colormapBias, colormapContrast};
                },
                style => HookStore.Instance.trigger("contourStyleChanged", {fileId: this.frameInfo.fileId, ...style}),
                {equals: comparer.structural}
            ),
            reaction(
                () => [this.spectralCoordinate, this.spectralSystem, this.isRestFrameEnabled ? this.restFrameRedshift : null],
                ([coordinate, system, restFrameRedshift]) => HookStore.Instance.trigger("spectralAxisChanged", {fileId: this.frameInfo.fileId, coordinate, system, restFrameRedshift}),
                {equals: comparer.shallow}
            )
        );
    }

    @action public dispose = () => {
        if (this.isDisposed) {
            return;
        }
        this.isDisposed = true;

        this.disposers.forEach(disposer => disposer());
        this.disposers.length = 0;
        clearTimeout(this.zoomTimeoutHandler);
        this.zoomTimeoutHandler = undefined;
        clearTimeout(this.cursorMovementHandle);
        this.cursorMovementHandle = undefined;

        // Release AST handles owned by this frame to avoid leaking objects in the WASM heap.
        const astHandles = [this.spectralFrame, this.wcsInfo, this.wcsInfo3D, this.wcsInfoForTransformation, this.wcsInfoOffset, this.spatialTransformAST, this.spectralTransformAST, this.cachedTransformedWcsInfo] as unknown[];
        const deletedHandles = new Set<number>();
        astHandles.forEach(handle => {
            if (typeof handle === "number" && handle > 0 && !deletedHandles.has(handle)) {
                AST.deleteObject(handle as unknown as AST.AstObject);
                deletedHandles.add(handle);
            }
        });
    };

    updateWcsSystem = (formatStringX: string | undefined, formatStyingY: string | undefined, explicitSystem: SystemType | undefined) => {
        if (formatStringX !== undefined && formatStyingY !== undefined && explicitSystem !== undefined) {
            if (!(this.isPVImage && this.spectralAxis?.valid) && !(this.isSwappedZ && this.spectralAxis?.valid) && this.isValidWcs && this.wcsInfo) {
                if (explicitSystem === SystemType.Image) {
                    // Use base frame for image coordinates
                    AST.setI(this.wcsInfo, "Current", 1);
                    if (this.wcsInfoOffset) {
                        // Use third frame for offset image coordinates
                        AST.setI(this.wcsInfoOffset, "Current", 3);
                    }
                } else {
                    const global = AppStore.Instance.overlaySettings.global;
                    AST.setI(this.wcsInfo, "Current", 2);
                    AST.set(this.wcsInfo, `Format(${this.dirX})=${formatStringX}, Format(${this.dirY})=${formatStyingY}`);
                    setAstSystem(this.wcsInfo, explicitSystem, global);

                    if (this.wcsInfoOffset) {
                        AST.setI(this.wcsInfoOffset, "Current", 2);
                        AST.set(this.wcsInfoOffset, `Format(${this.dirX})=${formatStringX}, Format(${this.dirY})=${formatStyingY}`);
                        setAstSystem(this.wcsInfoOffset, explicitSystem, global);
                    }
                }
            }
        }
    };

    // This function shifts the pixel axis by 1, so that it starts at 0, rather than 1
    // For entries that are not related to the reference pixel location, the current value is returned
    private static shiftASTCoords = (entry: CARTA.HeaderEntry.$Properties, currentValue: string) => {
        if (entry.name?.match(/CRPIX\d+/)) {
            const numericValue = parseFloat(entry.value ?? "");
            if (isFinite(numericValue)) {
                return (numericValue - 1).toString();
            }
        }
        return currentValue;
    };

    private getDirAxisLabel = (axisNumber: number) => {
        const entries = this.frameInfo.fileInfoExtended.headerEntries;
        const dirXAxis = entries.find(entry => entry.name?.includes(`CTYPE${axisNumber}`));
        let name = dirXAxis?.value ?? "";
        if (name.match(/^RA/) && this.isSwappedZ) {
            name = "Right ascension"; // Customize the axis label
        } else {
            name = ""; // Use the default axis label in AST
        }
        return name;
    };

    private getSpectralValuesInNativeWcs = (indexes: number[]): number[] => {
        const refPix = this.getSpatialRefPix();

        const N = indexes.length;
        const xIndexes = this.spectral === 1 ? new Float64Array(indexes) : new Float64Array(N).fill(this.dirX === 1 ? refPix?.x : refPix?.y);
        const yIndexes = this.spectral === 2 ? new Float64Array(indexes) : new Float64Array(N).fill(this.dirX === 2 ? refPix?.x : refPix?.y);
        const zIndexes = this.spectral === 3 ? new Float64Array(indexes) : new Float64Array(N).fill(this.dirX === 3 ? refPix?.x : refPix?.y);

        const values = AST.transform3DPointArrays(this.wcsInfo3D, xIndexes, yIndexes, zIndexes);
        // AST's bad value is a finite number, which every use of the values would take for a real one
        return Array.from(this.spectral === 1 ? values?.x : this.spectral === 2 ? values?.y : values?.z, value => (isAstBad(value) ? NaN : value));
    };

    private getSpectralIndexFromNativeWcs = (value: number): number => {
        const refPix = this.getSpatialRefPix();
        const xIndex = this.spectral === 1 ? 0 : this.dirX === 1 ? refPix?.x : refPix?.y;
        const yIndex = this.spectral === 2 ? 0 : this.dirX === 2 ? refPix?.x : refPix?.y;
        const zIndex = this.spectral === 3 ? 0 : this.dirX === 3 ? refPix?.x : refPix?.y;
        const refValue = AST.transform3DPoint(this.wcsInfo3D, xIndex, yIndex, zIndex);

        const xValue = this.spectral === 1 ? value : this.dirX === 1 ? refValue?.x : refValue?.y;
        const yValue = this.spectral === 2 ? value : this.dirX === 2 ? refValue?.x : refValue?.y;
        const zValue = this.spectral === 3 ? value : this.dirX === 3 ? refValue?.x : refValue?.y;
        const index = AST.transform3DPoint(this.wcsInfo3D, xValue, yValue, zValue, false);
        const valueIndex = this.spectral === 1 ? index?.x : this.spectral === 2 ? index?.y : index?.z;
        return isAstBad(valueIndex) ? NaN : valueIndex;
    };

    private getSpatialRefPix = (): Point2D => {
        const refXPixHeader = this.frameInfo?.fileInfoExtended?.headerEntries.find(entry => entry.name?.indexOf(`CRPIX${this.dirX}`) !== -1);
        const refYPixHeader = this.frameInfo?.fileInfoExtended?.headerEntries.find(entry => entry.name?.indexOf(`CRPIX${this.dirY}`) !== -1);

        if (refXPixHeader && refYPixHeader) {
            // Shift pixel coordinates by -1 to start at zero instead of 1
            const refXPix = getHeaderNumericValue(refXPixHeader) - 1;
            const refYPix = getHeaderNumericValue(refYPixHeader) - 1;
            return {x: refXPix, y: refYPix};
        } else {
            return {x: 0, y: 0};
        }
    };

    private convertSpectral = (values: Array<number>): Array<number> => {
        const N = values?.length;
        if (!N || !this.spectralFrame) {
            return [];
        }

        const convertedArray = AST.transformSpectralPointArray(this.spectralFrame, this.spectralType, this.spectralUnit, this.spectralSystem, values);
        return Array.from(convertedArray);
    };

    private convertSpectralSecondary = (values: Array<number>): Array<number> => {
        const N = values?.length;
        if (!N || !this.spectralFrame || !this.spectralTypeSecondary || !this.spectralUnitSecondary) {
            return [];
        }

        const convertedArray = AST.transformSpectralPointArray(this.spectralFrame, this.spectralTypeSecondary, this.spectralUnitSecondary, this.spectralSystem, values);
        return Array.from(convertedArray);
    };

    public convertObservedSpectralValueToRestFrame = (observedValue: number): number => {
        if (!isFinite(observedValue)) {
            return NaN;
        }
        if (!this.isRestFrameActive) {
            return observedValue;
        }

        if (this.spectralType === SpectralType.AWAV) {
            const observedFrequencyMHz = this.convertSettingWCSToFreqMHz(observedValue, SpectralType.AWAV, this.spectralUnit);
            if (observedFrequencyMHz === undefined || !isFinite(observedFrequencyMHz)) {
                return NaN;
            }
            return this.convertFreqMHzToSettingWCS(observedFrequencyMHz * this.restFrameFactor, SpectralType.AWAV, this.spectralUnit) ?? NaN;
        }

        return convertRestFrameSpectralValue(observedValue, this.spectralType, this.spectralUnit, this.effectiveRestFrameRedshift, "observed-to-rest");
    };

    public convertNativeSpectralValueToRestFrame = (value: number): number => {
        const observedValue = AST.transformSpectralPoint(this.spectralFrame, this.spectralType, this.spectralUnit, this.spectralSystem, value);
        if (!isFinite(observedValue)) {
            return NaN;
        }
        return this.convertObservedSpectralValueToRestFrame(observedValue);
    };

    private getRestFrameSpectralTransform = (): {scale: number; shift: number} => {
        return getRestFrameSpectralTransformUtility(this.spectralType, this.spectralUnit, this.effectiveRestFrameRedshift) ?? {scale: 1, shift: 0};
    };

    private addRestFrameWcsFrames = (astFrameSet: AST.FrameSet): void => {
        const getFrameSetIndex = (attribute: "Current" | "Nframe"): number | undefined => {
            const index = Number.parseInt(AST.getString(astFrameSet, attribute), 10);
            return Number.isInteger(index) && index > 0 ? index : undefined;
        };
        const currentFrameIndex = getFrameSetIndex("Current");
        if (currentFrameIndex === undefined) {
            return;
        }

        const label1 = AST.getString(astFrameSet, "Label(1)");
        const label2 = AST.getString(astFrameSet, "Label(2)");
        const unit1 = AST.getString(astFrameSet, "Unit(1)");
        const unit2 = AST.getString(astFrameSet, "Unit(2)");
        const restLabel1 = this.spectral === 1 ? `${label1}${unit1 ? ` (${unit1})` : ""} (rest frame)` : label1;
        const restLabel2 = this.spectral === 2 ? `${label2}${unit2 ? ` (${unit2})` : ""} (rest frame)` : label2;
        const restUnit1 = this.spectral === 1 ? '""' : unit1;
        const restUnit2 = this.spectral === 2 ? '""' : unit2;

        let scaleMap: AST.Mapping | null = null;
        let shiftMap: AST.Mapping | null = null;
        let restFrameMapping: AST.Mapping | null = null;
        let displaySpectralFrame: AST.SpecFrame | null = null;
        const scaledFrame = AST.frame(2, "Domain=SCALED");
        const restFrame = AST.frame(2, "Domain=REST_FRAME");
        try {
            AST.set(restFrame, `Label(1)=${restLabel1}`);
            AST.set(restFrame, `Label(2)=${restLabel2}`);
            AST.set(restFrame, `Unit(1)=${restUnit1}`);
            AST.set(restFrame, `Unit(2)=${restUnit2}`);

            if (this.spectralType === SpectralType.AWAV) {
                displaySpectralFrame = AST.getSpectralFrame(astFrameSet);
                if (!displaySpectralFrame) {
                    return;
                }
                restFrameMapping = AST.createRestFrameMapping2D(displaySpectralFrame, this.spectral, this.restFrameFactor);
                if (!restFrameMapping) {
                    return;
                }
                AST.addFrame(astFrameSet, currentFrameIndex, restFrameMapping, restFrame);
                const restFrameIndex = getFrameSetIndex("Nframe");
                if (restFrameIndex !== undefined) {
                    AST.setI(astFrameSet, "Current", restFrameIndex);
                }
                return;
            }

            const {scale, shift} = this.getRestFrameSpectralTransform();
            const scaleX = this.spectral === 1 ? scale : 1;
            const scaleY = this.spectral === 2 ? scale : 1;
            const shiftX = this.spectral === 1 ? shift : 0;
            const shiftY = this.spectral === 2 ? shift : 0;
            scaleMap = AST.scaleMap2D(scaleX, scaleY);
            shiftMap = AST.shiftMap2D(shiftX, shiftY);
            AST.addFrame(astFrameSet, currentFrameIndex, scaleMap, scaledFrame);
            const scaledFrameIndex = getFrameSetIndex("Nframe");
            if (scaledFrameIndex === undefined) {
                return;
            }
            AST.addFrame(astFrameSet, scaledFrameIndex, shiftMap, restFrame);
            const restFrameIndex = getFrameSetIndex("Nframe");
            if (restFrameIndex !== undefined) {
                AST.setI(astFrameSet, "Current", restFrameIndex);
            }
        } finally {
            AST.deleteObject(restFrame);
            AST.deleteObject(scaledFrame);
            if (restFrameMapping) {
                AST.deleteObject(restFrameMapping);
            }
            if (displaySpectralFrame) {
                AST.deleteObject(displaySpectralFrame);
            }
            if (shiftMap) {
                AST.deleteObject(shiftMap);
            }
            if (scaleMap) {
                AST.deleteObject(scaleMap);
            }
        }
    };

    public applyPVWcsSettings = () => {
        if (!this.isPVImage || !this.spectralAxis?.valid) {
            return;
        }

        const astFrameSet = this.initPVFrame();
        if (!astFrameSet) {
            return;
        }

        // Apply spectral settings.
        const settings: string[] = [];
        if (this.spectralType) {
            settings.push(`System(${this.spectral})=${this.spectralType}`);
        }
        if (this.spectralUnit) {
            settings.push(`Unit(${this.spectral})=${this.spectralUnit}`);
        }
        if (this.spectralSystem) {
            settings.push(`StdOfRest=${this.spectralSystem}`);
        }
        if (this.restFreqStore?.restFreqInHz) {
            settings.push(`RestFreq=${this.restFreqStore.restFreqInHz} Hz`);
        }
        const spectralLabel = this.spectralType ? SPECTRAL_TYPE_STRING.get(this.spectralType) : undefined;
        if (spectralLabel && this.spectralSystem) {
            settings.push(`Label(${this.spectral})=[${this.spectralSystem}] ${spectralLabel}`);
        } else if (spectralLabel) {
            settings.push(`Label(${this.spectral})=${spectralLabel}`);
        }

        if (settings.length > 0) {
            AST.set(astFrameSet, settings.join(","));
        }

        // Extract the spectral frame only after all user-selected WCS settings,
        // including RestFreq, have been applied to the new FrameSet.
        const spectralFrame = AST.getSpectralFrame(astFrameSet);
        if (!spectralFrame) {
            AST.deleteObject(astFrameSet);
            return;
        }

        if (this.isRestFrameActive) {
            this.addRestFrameWcsFrames(astFrameSet);
        }

        if (this.spectralFrame && this.spectralFrame !== spectralFrame) {
            AST.deleteObject(this.spectralFrame);
        }
        this.spectralFrame = spectralFrame;

        if (this.wcsInfo && this.wcsInfo !== this.wcsInfo3D) {
            AST.deleteObject(this.wcsInfo);
        }
        this.wcsInfo = astFrameSet;

        this.refreshCursorInfo();
    };

    private astSpectralTransform = (type: SpectralType, unit: SpectralUnit, system: SpectralSystem | null, value: number): number | undefined => {
        if (!this.spectralFrame || !isFinite(value)) {
            return undefined;
        }
        return AST.transformSpectralPoint(this.spectralFrame, type, unit, system, value);
    };

    private initPVFrame = (): AST.FrameSet | undefined => {
        if (!this.isPVImage) {
            return undefined;
        }

        const regOtherAxes = new RegExp(`(CTYPE|CDELT|CRPIX|CRVAL|CUNIT|NAXIS|CROTA)[4-9]`);
        const regDirXNumber = new RegExp(`(CTYPE|CDELT|CRPIX|CRVAL|CUNIT|NAXIS|CROTA)${this.dirXNumber}`);
        const regDirYNumber = new RegExp(`(CTYPE|CDELT|CRPIX|CRVAL|CUNIT|NAXIS|CROTA)${this.dirYNumber}`);
        const regSpectralNumber = new RegExp(`(CTYPE|CDELT|CRPIX|CRVAL|CUNIT|NAXIS|CROTA)${this.spectralNumber}`);
        const regStokesNumber = new RegExp(`(CTYPE|CDELT|CRPIX|CRVAL|CUNIT|NAXIS|CROTA)${this.stokesNumber}`);

        const fitsChan = AST.emptyFitsChan();
        try {
            let system = "";
            let epoch = "";

            for (const entry of this.frameInfo.fileInfoExtended.headerEntries) {
                let name = entry.name;
                if (!name?.trim() || name.match(regOtherAxes) || name?.match(regStokesNumber) || name === "HISTORY") {
                    continue;
                }

                if (name?.match(regSpectralNumber) && this.spectralNumber !== this.spectral) {
                    name = entry.name?.replace(`${this.spectralNumber}`, `${this.spectral}`);
                } else if (name?.match(regDirXNumber) && this.dirXNumber !== this.dirX) {
                    name = entry.name?.replace(`${this.dirXNumber}`, `${this.dirX}`);
                } else if (name?.match(regDirYNumber) && this.dirYNumber !== this.dirY) {
                    name = entry.name?.replace(`${this.dirYNumber}`, `${this.dirY}`);
                }

                let value = trimFitsComment(entry.value);
                if (entry.name?.toUpperCase() === "NAXIS" || entry.name?.toUpperCase() === "WCSAXES") {
                    value = "2";
                }
                if (entry.entryType === CARTA.EntryType.STRING) {
                    value = `'${value}'`;
                } else {
                    value = FrameStore.shiftASTCoords(entry, value);
                }

                while (name && name.length < 8) {
                    name += " ";
                }

                const entryString = `${name}=  ${value}`;

                const nameKey = name?.trim().toUpperCase() ?? "";
                const valueKey = value.replace(/^'+|'+$/g, "").toUpperCase();
                if (nameKey === "RADESYS" && valueKey === "FK4") {
                    system = SystemType.FK4;
                }
                if (nameKey === "DATE-OBS") {
                    epoch = entryString;
                    continue;
                }

                AST.putFits(fitsChan, entryString);
            }

            if (system === SystemType.FK4 && epoch) {
                // Only add epoch if the native system is FK4.
                // Otherwise, coordinate conversion will be incorrect.
                AST.putFits(fitsChan, epoch);
            }
            return this.readFrameSet(fitsChan, false);
        } finally {
            AST.deleteObject(fitsChan);
        }
    };

    /**
     * Reads the frame set of the header cards. DATE-OBS is left out of the cards, because the sky
     * coordinates do not use it. The spectral axis needs it to convert between topocentric and
     * other velocity frames, so the observation time is set on that axis only.
     */
    private readFrameSet(fitsChan: AST.FitsChan, shouldCheckSkyDomain: boolean): AST.FrameSet {
        const frameSet = AST.getFrameFromFitsChan(fitsChan, shouldCheckSkyDomain);
        const obsTimeMjdUtc = this.obsTimeMjdUtc;
        if (frameSet && obsTimeMjdUtc !== undefined) {
            AST.setSpectralEpoch(frameSet, obsTimeMjdUtc);
        }
        return frameSet;
    }

    private initFrame2D = (): AST.FrameSet => {
        // Define regular expressions
        let regOtherAxes;
        if (this.dimension === "2") {
            regOtherAxes = new RegExp(`(CTYPE|CDELT|CRPIX|CRVAL|CUNIT|NAXIS|CROTA)[3-9]`);
        } else {
            regOtherAxes = new RegExp(`(CTYPE|CDELT|CRPIX|CRVAL|CUNIT|NAXIS|CROTA)[5-9]`);
        }
        const regDirXNumber = new RegExp(`(CTYPE|CDELT|CRPIX|CRVAL|CUNIT|NAXIS|CROTA)${this.dirXNumber}`);
        const regDirYNumber = new RegExp(`(CTYPE|CDELT|CRPIX|CRVAL|CUNIT|NAXIS|CROTA)${this.dirYNumber}`);
        const regSpectralNumber = new RegExp(`(CTYPE|CDELT|CRPIX|CRVAL|CUNIT|NAXIS|CROTA)${this.spectralNumber}`);
        const regStokesNumber = new RegExp(`(CTYPE|CDELT|CRPIX|CRVAL|CUNIT|NAXIS|CROTA)${this.stokesNumber}`);

        const fitsChan = AST.emptyFitsChan();

        try {
            let system = "";
            let epoch = "";

            for (const entry of this.frameInfo.fileInfoExtended.headerEntries) {
                let name = entry.name;

                if (!name?.trim() || name.match(regOtherAxes) || name?.match(regStokesNumber) || name?.match(regSpectralNumber) || name === "HISTORY") {
                    continue;
                }

                // Remove the stokes axis (if any), and reset axis numbers for x or y
                if (name?.match(regDirXNumber) && this.dirXNumber !== this.dirX) {
                    name = entry.name?.replace(`${this.dirXNumber}`, `${this.dirX}`);
                } else if (name?.match(regDirYNumber) && this.dirYNumber !== this.dirY) {
                    name = entry.name?.replace(`${this.dirYNumber}`, `${this.dirY}`);
                }

                let value = trimFitsComment(entry.value);
                if (entry.name?.toUpperCase() === "NAXIS" || entry.name?.toUpperCase() === "WCSAXES") {
                    value = "2";
                }
                if (entry.entryType === CARTA.EntryType.STRING) {
                    value = `'${value}'`;
                } else {
                    value = FrameStore.shiftASTCoords(entry, value);
                }

                while (name && name.length < 8) {
                    name += " ";
                }

                const entryString = `${name}=  ${value}`;

                const nameKey = name?.trim().toUpperCase() ?? "";
                const valueKey = value.replace(/^'+|'+$/g, "").toUpperCase();
                if (nameKey === "RADESYS" && valueKey === "FK4") {
                    system = SystemType.FK4;
                }
                if (nameKey === "DATE-OBS") {
                    epoch = entryString;
                    continue;
                }

                AST.putFits(fitsChan, entryString);
            }

            if (system === SystemType.FK4 && epoch) {
                // Only add epoch if the native system is FK4.
                // Otherwise, coordinate conversion will be incorrect.
                AST.putFits(fitsChan, epoch);
            }
            return AST.getFrameFromFitsChan(fitsChan, false);
        } finally {
            AST.deleteObject(fitsChan);
        }
    };

    private initFrame = (shouldCheckSkyDomain: boolean = true): AST.FrameSet => {
        const fitsChan = AST.emptyFitsChan();

        // Define regular expressions
        let regOtherAxes;
        if (this.dimension === "2") {
            regOtherAxes = new RegExp(`(CTYPE|CDELT|CRPIX|CRVAL|CUNIT|NAXIS|CROTA)[3-9]`);
        } else {
            regOtherAxes = new RegExp(`(CTYPE|CDELT|CRPIX|CRVAL|CUNIT|NAXIS|CROTA)[5-9]`);
        }
        const regDirXNumber = new RegExp(`(CTYPE|CDELT|CRPIX|CRVAL|CUNIT|NAXIS|CROTA)${this.dirXNumber}`);
        const regDirYNumber = new RegExp(`(CTYPE|CDELT|CRPIX|CRVAL|CUNIT|NAXIS|CROTA)${this.dirYNumber}`);
        const regSpectralNumber = new RegExp(`(CTYPE|CDELT|CRPIX|CRVAL|CUNIT|NAXIS|CROTA)${this.spectralNumber}`);
        const regStokesNumber = new RegExp(`(CTYPE|CDELT|CRPIX|CRVAL|CUNIT|NAXIS|CROTA)${this.stokesNumber}`);

        try {
            let system = "";
            let epoch = "";

            for (const entry of this.frameInfo.fileInfoExtended.headerEntries) {
                let name = entry.name;

                if (!name?.trim() || name.match(regOtherAxes) || name?.match(regStokesNumber) || name === "HISTORY") {
                    continue;
                }

                // Remove the stokes axis (if any), and reset axis numbers for x, y, or spectral
                if (name?.match(regDirXNumber) && this.dirXNumber !== this.dirX) {
                    name = entry.name?.replace(`${this.dirXNumber}`, `${this.dirX}`);
                } else if (name?.match(regDirYNumber) && this.dirYNumber !== this.dirY) {
                    name = entry.name?.replace(`${this.dirYNumber}`, `${this.dirY}`);
                } else if (name?.match(regSpectralNumber) && this.spectralNumber !== this.spectral) {
                    name = entry.name?.replace(`${this.spectralNumber}`, `${this.spectral}`);
                }

                // Skip empty header entries
                if (!entry.value?.length) {
                    continue;
                }

                let value = trimFitsComment(entry.value);
                if (entry.name?.toUpperCase() === "NAXIS" || entry.name?.toUpperCase() === "WCSAXES") {
                    value = this.dimension;
                }
                if (entry.entryType === CARTA.EntryType.STRING) {
                    value = `'${value}'`;
                } else {
                    value = FrameStore.shiftASTCoords(entry, value);
                }

                while (name && name.length < 8) {
                    name += " ";
                }

                const entryString = `${name}=  ${value}`;

                const nameKey = name?.trim().toUpperCase() ?? "";
                const valueKey = value.replace(/^'+|'+$/g, "").toUpperCase();
                if (nameKey === "RADESYS" && valueKey === "FK4") {
                    system = SystemType.FK4;
                }
                if (nameKey === "DATE-OBS") {
                    epoch = entryString;
                    continue;
                }

                AST.putFits(fitsChan, entryString);
            }

            if (system === SystemType.FK4 && epoch) {
                // Only add epoch if the native system is FK4.
                // Otherwise, coordinate conversion will be incorrect.
                AST.putFits(fitsChan, epoch);
            }
            return this.readFrameSet(fitsChan, shouldCheckSkyDomain);
        } finally {
            AST.deleteObject(fitsChan);
        }
    };

    private initSpectralVsDirectionFrame = (): AST.FrameSet => {
        const fitsChan = AST.emptyFitsChan();
        const regOtherAxes = new RegExp(`(CTYPE|CDELT|CRPIX|CRVAL|CUNIT|NAXIS|CROTA)[5-9]`);
        const regDirXNumber = new RegExp(`(CTYPE|CDELT|CRPIX|CRVAL|CUNIT|NAXIS|CROTA)${this.dirXNumber}`);
        const regDirYNumber = new RegExp(`(CTYPE|CDELT|CRPIX|CRVAL|CUNIT|NAXIS|CROTA)${this.dirYNumber}`);
        const regSpectralNumber = new RegExp(`(CTYPE|CDELT|CRPIX|CRVAL|CUNIT|NAXIS|CROTA)${this.spectralNumber}`);
        const regStokesNumber = new RegExp(`(CTYPE|CDELT|CRPIX|CRVAL|CUNIT|NAXIS|CROTA)${this.stokesNumber}`);

        try {
            let system = "";
            let epoch = "";

            for (const entry of this.frameInfo.fileInfoExtended.headerEntries) {
                let name = entry.name;

                if (!name?.trim() || name.match(regOtherAxes) || name?.match(regStokesNumber) || name === "HISTORY") {
                    continue;
                }

                // Remove the stokes axis (if any), and reset axis numbers for x, y, and spectral.
                if (name?.match(regDirXNumber) && this.dirXNumber !== this.dirX) {
                    name = entry.name?.replace(`${this.dirXNumber}`, `${this.dirX}`);
                } else if (name?.match(regDirYNumber) && this.dirYNumber !== this.dirY) {
                    name = entry.name?.replace(`${this.dirYNumber}`, `${this.dirY}`);
                } else if (name?.match(regSpectralNumber) && this.spectralNumber !== this.spectral) {
                    name = entry.name?.replace(`${this.spectralNumber}`, `${this.spectral}`);
                }

                if (!entry.value?.length) {
                    continue;
                }

                let value = trimFitsComment(entry.value);
                if (name?.toUpperCase() === "NAXIS" || name?.toUpperCase() === "WCSAXES") {
                    value = "3";
                }

                if (entry.entryType === CARTA.EntryType.STRING) {
                    value = `'${value}'`;
                } else {
                    value = FrameStore.shiftASTCoords(entry, value);
                }

                while (name && name.length < 8) {
                    name += " ";
                }

                const entryString = `${name}=  ${value}`;

                const nameKey = name?.trim().toUpperCase() ?? "";
                const valueKey = value.replace(/^'+|'+$/g, "").toUpperCase();
                if (nameKey === "RADESYS" && valueKey === "FK4") {
                    system = SystemType.FK4;
                }
                if (nameKey === "DATE-OBS") {
                    epoch = entryString;
                    continue;
                }

                AST.putFits(fitsChan, entryString);
            }

            if (system === SystemType.FK4 && epoch) {
                // Only add epoch if the native system is FK4.
                // Otherwise, coordinate conversion will be incorrect.
                AST.putFits(fitsChan, epoch);
            }
            return this.readFrameSet(fitsChan, false);
        } finally {
            AST.deleteObject(fitsChan);
        }
    };

    private updateSpectralVsDirectionWcs = () => {
        if (this.wcsInfo3D) {
            if (this.wcsInfo && this.wcsInfo !== this.wcsInfo3D) {
                AST.deleteObject(this.wcsInfo);
            }
            this.wcsInfo = AST.makeSwappedFrameSet(this.wcsInfo3D, this.dirAxis, this.spectral, this.requiredChannel, this.dirAxisSize);
            this.applySwappedZWcsSettings();
        }
    };

    private applySwappedZWcsSettings = () => {
        if (!this.isSwappedZ || !this.spectralAxis?.valid || !this.wcsInfo) {
            return;
        }

        const settings = buildSwappedZWcsSettings({
            dirAxis: this.dirAxis,
            dirAxisFormat: this.dirAxisFormat,
            spectralAxis: this.spectral,
            spectralType: this.spectralType,
            spectralUnit: this.spectralUnit,
            spectralSystem: this.spectralSystem,
            restFreqInHz: this.restFreqStore?.restFreqInHz,
            dirX: this.dirX,
            dirXLabel: this.dirXLabel,
            dirY: this.dirY,
            dirYLabel: this.dirYLabel
        });

        AST.set(this.wcsInfo, settings);
    };

    private updateDirAxisInfo = () => {
        const {dirAxis, dirAxisSize, dirAxisFormat, depthAxisFormat} = getSwappedDirAxisInfo(
            this.dirX,
            this.dirY,
            this.frameInfo.fileInfoExtended.width,
            this.frameInfo.fileInfoExtended.height,
            this.frameInfo.fileInfoExtended.headerEntries,
            WCS_PRECISION
        );

        this.dirAxis = dirAxis;
        this.dirAxisSize = dirAxisSize;
        this.dirAxisFormat = dirAxisFormat;
        this.depthAxisFormat = depthAxisFormat;
    };

    private sanitizeChannelNumber(channel: number) {
        if (!isFinite(channel)) {
            return this.requiredChannel;
        }

        return Math.round(clamp(channel, 0, this.frameInfo.fileInfoExtended.depth - 1));
    }

    private replaceZoomTimeoutHandler = () => {
        clearTimeout(this.zoomTimeoutHandler);
        this.zoomTimeoutHandler = undefined;
        this.zoomTimeoutHandler = setTimeout(this.endZoom, FrameStore.ZoomInertiaDuration);
    };

    @action private endZoom = () => {
        this.isZooming = false;
    };

    /**
     * Converts positions from WCS coordinates to image coordinates.
     * Note: This function is used by carta-python and must not be removed.
     *
     * @param wcsList - An array of positions in WCS coordinates.
     * @returns An array of corresponding positions in image coordinates, one for each position. A position that cannot
     * be converted, such as one outside the projection, has NaN for x and y.
     */
    getImagePosFromWCS = (wcsList: WCSPoint2D[]): Point2D[] => {
        return wcsList.map(wcs => getPixelValueFromWCS(this.wcsInfoForTransformation, wcs) ?? {x: NaN, y: NaN});
    };

    /**
     * Converts positions from image coordinates to WCS coordinates.
     * Note: This function is used by carta-python and must not be removed.
     *
     * @param posList - An array of positions in image coordinates.
     * @returns An array of corresponding positions in WCS coordinates, one for each position. A position that cannot
     * be converted, such as a pixel outside the sky of an all-sky image, a pixel that is not finite, or a pixel whose
     * world coordinate overflows, has null for x and y.
     */
    getWCSFromImagePos = (posList: Point2D[]): (WCSPoint2D | {x: null; y: null})[] => {
        return posList.map(p => getFormattedWCSPoint(this.wcsInfoForTransformation, p) ?? {x: null, y: null});
    };

    public getRegion = (regionId: number): RegionStore | undefined => {
        return this.regionSet?.regions?.find(r => r.regionId === regionId);
    };

    public convertToNativeWCS = (value: number): number | undefined => {
        return convertToNativeWCSUtility(this.spectralFrame, this.spectralType, this.spectralUnit, this.spectralSystem, value);
    };

    public convertFreqMHzToSettingWCS = (value: number, spectralType: SpectralType | null = this.spectralType, spectralUnit: SpectralUnit | null = this.spectralUnit): number | undefined => {
        return convertFreqMHzToSettingWCSUtility(this.spectralFrame, spectralType, spectralUnit, this.spectralSystem, value);
    };

    public convertFreqMHzToSettingWCSArray = (values: number[], spectralType: SpectralType | null = this.spectralType, spectralUnit: SpectralUnit | null = this.spectralUnit): number[] | undefined => {
        return convertFreqMHzToSettingWCSArrayUtility(this.spectralFrame, spectralType, spectralUnit, this.spectralSystem, values);
    };

    public convertSettingWCSToFreqMHz = (value: number, spectralType: SpectralType | null = this.spectralType, spectralUnit: SpectralUnit | null = this.spectralUnit): number | undefined => {
        return convertSettingWCSToFreqMHzUtility(this.spectralFrame, spectralType, spectralUnit, this.spectralSystem, value);
    };

    public convertSettingWCSToFreqMHzArray = (values: number[], spectralType: SpectralType | null = this.spectralType, spectralUnit: SpectralUnit | null = this.spectralUnit): number[] | undefined => {
        return convertSettingWCSToFreqMHzArrayUtility(this.spectralFrame, spectralType, spectralUnit, this.spectralSystem, values);
    };

    public getCursorInfo(cursorPosImageSpace: Point2D) {
        let cursorPosWCS, cursorPosFormatted;
        let precisionX = 0;
        let precisionY = 0;
        if (((this.isValidWcs || this.isYX) && AppStore.Instance.overlaySettings.isWcsCoordinates) || !this.isNormalImage) {
            // We need to compare X and Y coordinates in both directions
            // to avoid a confusing drop in precision at rounding threshold
            const offsetBlock = [
                [0, 0],
                [1, 1],
                [-1, -1]
            ];

            // Shift image space coordinates to 1-indexed when passing to AST
            const cursorNeighbourhood = offsetBlock.map(offset => transformPoint(this.wcsInfo, {x: cursorPosImageSpace.x + offset[0], y: cursorPosImageSpace.y + offset[1]}));

            cursorPosWCS = cursorNeighbourhood[0];

            const normalizedNeighbourhood = cursorNeighbourhood.map(pos => AST.normalizeCoordinates(this.wcsInfo, pos.x, pos.y));

            while (precisionX < FrameStore.CursorInfoMaxPrecision && precisionY < FrameStore.CursorInfoMaxPrecision) {
                const astString = new ASTSettingsString();
                const overlaySettings = AppStore.Instance.overlaySettings;
                const system = this.isNormalImage ? (overlaySettings.global.explicitSystem ?? SystemType.Image) : SystemType.Image;
                astString.add(`Format(${this.dirX})`, this.isNormalImage ? overlaySettings.numbers.cursorFormatStringX(precisionX) : undefined);
                astString.add(`Format(${this.dirY})`, this.isNormalImage ? overlaySettings.numbers.cursorFormatStringY(precisionY) : undefined);
                setAstStringSystem(astString, system, overlaySettings.global);

                const formattedNeighbourhood = normalizedNeighbourhood.map(pos => AST.getFormattedCoordinates(this.wcsInfo, pos.x, pos.y, astString.toString(), true));
                const [p, n1, n2] = formattedNeighbourhood;
                if (!p.x || !p.y || p.x === "<bad>" || p.y === "<bad>") {
                    cursorPosFormatted = null;
                    break;
                }

                if (p.x !== n1.x && p.x !== n2.x && p.y !== n1.y && p.y !== n2.y) {
                    cursorPosFormatted = {x: p.x, y: p.y};
                    break;
                }

                if (p.x === n1.x || p.x === n2.x) {
                    precisionX += 1;
                }

                if (p.y === n1.y || p.y === n2.y) {
                    precisionY += 1;
                }
            }
        }

        const imageX = Math.round(cursorPosImageSpace.x);
        const imageY = Math.round(cursorPosImageSpace.y);
        const isInsideImage = imageX >= 0 && imageX < this.frameInfo.fileInfoExtended.width && imageY >= 0 && imageY < this.frameInfo.fileInfoExtended.height;

        return {
            posImageSpace: cursorPosImageSpace,
            isInsideImage: isInsideImage,
            posWCS: cursorPosWCS,
            infoWCS: cursorPosFormatted,
            precision: {x: precisionX, y: precisionY}
        };
    }

    /** Formats the cursor position again, in the current system and number format. */
    @action refreshCursorInfo = () => {
        if (this.cursorInfo?.posImageSpace) {
            this.cursorInfo = this.getCursorInfo(this.cursorInfo.posImageSpace);
        }
    };

    @action setColorbarLabelCustomText = (text: string) => {
        this.colorbarLabelCustomText = text;
    };

    @action setTitleCustomText = (text: string) => {
        this.titleCustomText = text;
    };

    public getControlMap(frame: FrameStore) {
        const preferenceStore = PreferenceStore.Instance;
        let controlMap = this.controlMaps.get(frame);
        if (!controlMap) {
            const tStart = performance.now();
            controlMap = new ControlMap(this, frame, -1, preferenceStore.contourControlMapWidth, preferenceStore.contourControlMapWidth);
            this.controlMaps.set(frame, controlMap);
            const tEnd = performance.now();
            const dt = tEnd - tStart;
            console.log(`Created ${preferenceStore.contourControlMapWidth}x${preferenceStore.contourControlMapWidth} transform grid for ${this.frameInfo.fileId} -> ${frame.frameInfo.fileId} in ${dt} ms`);
        }

        return controlMap;
    }

    public removeControlMap(frame: FrameStore) {
        const gl = ContourWebGLService.Instance.gl;
        const controlMap = this.controlMaps.get(frame);
        if (controlMap && gl && controlMap.hasTextureForContext(gl)) {
            const texture = controlMap.getTextureX(gl);
            gl.deleteTexture(texture);
        }
        this.controlMaps.delete(frame);
    }

    public getCatalogControlMap(frame: FrameStore) {
        const preferenceStore = PreferenceStore.Instance;
        let controlMap = this.catalogControlMaps.get(frame);
        if (!controlMap) {
            const tStart = performance.now();
            controlMap = new CatalogControlMap(this, frame, -1, preferenceStore.contourControlMapWidth, preferenceStore.contourControlMapWidth);
            this.catalogControlMaps.set(frame, controlMap);
            const tEnd = performance.now();
            const dt = tEnd - tStart;
            console.log(`Created ${preferenceStore.contourControlMapWidth}x${preferenceStore.contourControlMapWidth} transform grid for ${this.frameInfo.fileId} -> ${frame.frameInfo.fileId} in ${dt} ms`);
        }

        return controlMap;
    }

    public removeCatalogControlMap(frame: FrameStore) {
        const gl2 = CatalogWebGLService.Instance.gl;
        const controlMap = this.catalogControlMaps.get(frame);
        if (controlMap && gl2 && controlMap.hasTextureForContext(gl2)) {
            const texture = controlMap.getTextureX(gl2);
            gl2.deleteTexture(texture);
        }
        this.catalogControlMaps.delete(frame);
    }

    public getWcsSizeInArcsec(size: Point2D): Point2D {
        if (size && this.pixelUnitSizeArcsec) {
            return multiply2D(size, this.pixelUnitSizeArcsec);
        }
        return {x: NaN, y: NaN};
    }

    public getImageXValueFromArcsec(arcsecValue: number): number {
        if (isFinite(arcsecValue) && this.pixelUnitSizeArcsec && isFinite(this.pixelUnitSizeArcsec.x)) {
            return arcsecValue / this.pixelUnitSizeArcsec.x;
        }
        return NaN;
    }

    public getImageYValueFromArcsec(arcsecValue: number): number {
        if (isFinite(arcsecValue) && this.pixelUnitSizeArcsec && isFinite(this.pixelUnitSizeArcsec.y)) {
            return arcsecValue / this.pixelUnitSizeArcsec.y;
        }
        return NaN;
    }

    public findChannelIndexByValue = (x: number | null | undefined): number | undefined => {
        return this.findChannelIndexInCoordinate(x, this.spectralType, this.spectralUnit, this.spectralSystem);
    };

    /**
     * Returns the index of the channel nearest to a spectral value in the given spectral type, unit
     * and system. A value outside the channels gives the first or last channel. Returns nothing
     * when the value is not a number or the image has no channel information. The spectral
     * coordinate that the image shows does not change.
     */
    public findChannelIndexInCoordinate = (x: number | null | undefined, type: SpectralType | null, unit: SpectralUnit | null, system: SpectralSystem | null): number | undefined => {
        if (x === null || x === undefined || !isFinite(x)) {
            return undefined;
        }

        if (this.channelInfo) {
            if (this.isSpectralChannel && type === SpectralType.CHANNEL) {
                return this.channelInfo.getChannelIndexSimple(x);
            }
            if (this.isNativeSpectralValue(type, unit, system)) {
                return this.channelInfo.getChannelIndexWCS(x);
            }
            // Convert the value to the native spectral coordinate of the image.
            const tx = AST.transformSpectralPoint(this.spectralFrame, type, unit, system, x, false);
            return this.channelInfo.getChannelIndexWCS(tx);
        }
        return undefined;
    };

    /**
     * Returns the channel position of a spectral value in the given spectral type, unit and system,
     * such as 2.5 between channels 2 and 3. A value outside the channels gives a position below 0
     * or above the last channel. Returns nothing when the value cannot be converted to a channel.
     * For example, a script can give a velocity range for an image that shows frequencies.
     */
    public findChannelPositionInCoordinate = (x: number | null | undefined, type: SpectralType | null, unit: SpectralUnit | null, system: SpectralSystem | null): number | undefined => {
        if (x === null || x === undefined || !isFinite(x) || !this.channelInfo) {
            return undefined;
        }
        if (this.isSpectralChannel && type === SpectralType.CHANNEL) {
            return x;
        }
        if (!this.channelInfo.fromWCS) {
            return undefined;
        }
        const native = this.isNativeSpectralValue(type, unit, system) ? x : AST.transformSpectralPoint(this.spectralFrame, type, unit, system, x, false);
        const position = isAstBad(native) ? NaN : this.getSpectralIndexFromNativeWcs(native);
        return isAstBad(position) ? undefined : position;
    };

    /** Returns whether a spectral value in the given type, unit and system needs no conversion to the native coordinate of the image. */
    private isNativeSpectralValue(type: SpectralType | null, unit: SpectralUnit | null, system: SpectralSystem | null): boolean {
        const axis = this.spectralAxis;
        if (axis && !axis.valid) {
            return true;
        }
        return !!axis?.type && !!axis?.specsys && axis.type.code === (type as string) && axis.type.unit === (unit as string) && axis.specsys === (system as string);
    }

    public getRegionProperties(regionId: number): string[] {
        const propertyString: string[] = [];
        const region = this.getRegion(regionId);
        if (region) {
            const regionFrameProperties = this.getRegionFrameProperties(region);
            const controlPoints = regionFrameProperties.controlPoints;
            const rotation = regionFrameProperties.rotation;

            propertyString.push(getRegionPixelProperties(region.regionType, controlPoints, rotation));
            if (this.isValidWcs) {
                const wcsProperties = this.genRegionWcsProperties(region.regionType, controlPoints, rotation, region.regionId);
                if (wcsProperties !== undefined) {
                    propertyString.push(wcsProperties);
                }
            }
        }
        return propertyString;
    }

    private getRegionFrameProperties(region: RegionStore): {controlPoints: Point2D[]; rotation: number} {
        const spatialTransformAST = this.spatialTransformAST;
        if (!this.spatialReference || !spatialTransformAST) {
            return {controlPoints: region.controlPoints, rotation: region.rotation};
        }

        return getTransformedRegionProperties(region, spatialTransformAST);
    }

    public genRegionWcsProperties = (regionType: CARTA.RegionType, controlPoints: Point2D[], rotation: number, regionId: number = -1): string | undefined => {
        const overlay = AppStore.Instance.overlaySettings;
        if (!this.isValidWcs || !this.wcsInfoForTransformation) {
            return undefined;
        }

        if (overlay.isImgCoordinates) {
            return this.genRegionWcsPropertiesInDefaultSystem(regionType, controlPoints, rotation);
        }

        return getRegionWcsProperties(regionType, controlPoints, rotation, {
            wcsInfo: this.wcsInfoForTransformation,
            system: `${overlay.global.explicitSystem}`,
            isDegreesX: overlay.numbers.formatTypeX === NumberFormatType.Degrees,
            isDegreesY: overlay.numbers.formatTypeY === NumberFormatType.Degrees,
            pixelUnitSizeArcsec: this.pixelUnitSizeArcsec,
            precision: WCS_PRECISION,
            centerOverride: regionId === RegionId.CURSOR ? (this.cursorInfo?.infoWCS ?? {}) : undefined
        });
    };

    // In IMG display mode the shared WCS frameset keeps whichever world system was last applied, so
    // format a temporary copy in the image's own default system and preference-derived format instead.
    private genRegionWcsPropertiesInDefaultSystem = (regionType: CARTA.RegionType, controlPoints: Point2D[], rotation: number): string | undefined => {
        if (!this.defaultWcsSystem) {
            return undefined;
        }
        const wcsCopy = AST.copy(this.wcsInfoForTransformation);
        if (!wcsCopy) {
            return undefined;
        }

        try {
            const formats = getDefaultWcsFormats(PreferenceStore.Instance.wcsType, this.defaultWcsSystem);
            const astString = new ASTSettingsString();
            astString.add("System", this.defaultWcsSystem);
            astString.add("Equinox", this.defaultWcsEquinox || undefined);
            astString.add("Epoch", this.defaultWcsEpoch || undefined);
            astString.add(`Format(${this.dirX})`, `${formats.x}.${WCS_PRECISION}`);
            astString.add(`Format(${this.dirY})`, `${formats.y}.${WCS_PRECISION}`);
            AST.setI(wcsCopy, "Current", 2);
            AST.set(wcsCopy, astString.toString());

            return getRegionWcsProperties(regionType, controlPoints, rotation, {
                wcsInfo: wcsCopy,
                system: this.defaultWcsSystem,
                isDegreesX: formats.x === NumberFormatType.Degrees,
                isDegreesY: formats.y === NumberFormatType.Degrees,
                pixelUnitSizeArcsec: this.pixelUnitSizeArcsec,
                precision: WCS_PRECISION
            });
        } finally {
            AST.deleteObject(wcsCopy);
        }
    };

    @action private setChannelValues(values: number[]) {
        this.channelValues = values;
    }

    @action private setChannelSecondaryValues(values: number[]) {
        this.channelSecondaryValues = values;
    }

    @action private setIsOffsetCoord(isOffset: boolean) {
        if (this.spatialReference) {
            this.spatialReference.setIsOffsetCoord(isOffset);
        } else {
            this.isOffsetCoord = isOffset;
            for (const frame of this.secondarySpatialImages) {
                frame.isOffsetCoord = isOffset;
            }
            if (isOffset) {
                this.createWcsInfoOffset();
            }
        }
    }

    /**
     * Toggle of the offset coordinates. This function initially sets the current view center (instead of the image center) as the offset center.
     * The offset coordinates stay off when that center is outside the sky.
     */
    @action toggleOffsetCoord = () => {
        const center = this.offsetCenter ?? this.center;
        if (!this.setOffsetCenter(center.x, center.y) && !this.isOffsetCoord) {
            AppToaster.show(WarningToast("The center of the view is outside the sky. Move it onto the sky to show offset coordinates."));
            return;
        }
        this.setIsOffsetCoord(!this.isOffsetCoord);
    };

    /**
     * Set the SkyRefIs mode (Origin or Pole) and re-create the offset frameset.
     */
    @action setSkyRefIs = (value: SkyRefIs) => {
        if (this.spatialReference) {
            this.spatialReference.setSkyRefIs(value);
            return;
        }

        this.skyRefIs = value;
        for (const frame of this.secondarySpatialImages) {
            frame.skyRefIs = value;
        }

        if (this.isOffsetCoord) {
            this.createWcsInfoOffset();
        }
    };

    @action private createWcsInfoOffset = () => {
        if (this.spatialReference) {
            this.spatialReference.createWcsInfoOffset();
            return;
        }

        if (!this.wcsInfo || !this.offsetCenter) {
            return;
        }

        const centerInRad = getUnformattedWCSPoint(this.wcsInfo, this.offsetCenter);
        if (!centerInRad) {
            return;
        }

        if (this.wcsInfoOffset) {
            AST.deleteObject(this.wcsInfoOffset);
            this.wcsInfoOffset = undefined;
        }

        this.wcsInfoOffset = AST.createOffsetFrameset(this.wcsInfo, centerInRad.x, centerInRad.y, this.offsetCenter.x, this.offsetCenter.y, this.skyRefIs);
        for (const frame of this.secondarySpatialImages) {
            const frameCenterInRad = frame.offsetCenter ? getUnformattedWCSPoint(frame.wcsInfo, frame.offsetCenter) : undefined;
            if (frame.isOffsetCoord && frameCenterInRad && frame.spatialTransform) {
                if (frame.wcsInfoOffset) {
                    AST.deleteObject(frame.wcsInfoOffset);
                }
                frame.wcsInfoOffset = AST.createOffsetFrameset(
                    frame.wcsInfo,
                    frameCenterInRad.x,
                    frameCenterInRad.y,
                    this.offsetCenter.x - frame.spatialTransform.translation.x,
                    this.offsetCenter.y - frame.spatialTransform.translation.y,
                    this.skyRefIs
                );
            }
        }
    };

    @action updateOffsetCenter = () => {
        if (this.isNormalImage && !this.isPreview) {
            this.setOffsetCenter(this.center.x, this.center.y);
        }
    };

    @computed get offsetCenterWCS(): WCSPoint2D {
        // re-calculate with different wcs system
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const system = AppStore.Instance.overlaySettings.global.explicitSystem;
        if (!this.wcsInfoOffset) {
            return {x: "NaN", y: "NaN"};
        }
        if (!this.offsetCenter) {
            return {x: "NaN", y: "NaN"};
        }
        return getFormattedWCSPoint(this.wcsInfoForTransformation, this.offsetCenter) ?? {x: "NaN", y: "NaN"};
    }

    /**
     * Set the offset center and update the displayed coordinates.
     *
     * @param x - x-axis value in the pixel coordinates.
     * @param y - y-axis value in the pixel coordinates.
     * @param shouldEnableSpatialTransform - enable spatial coordinates transform.
     * @returns - true if offset center is setted succesfully
     */
    @action setOffsetCenter = (x: number, y: number, shouldEnableSpatialTransform: boolean = true): boolean => {
        // isFinite accepts null, which a script sends for a point that could not be converted
        if (isAstBad(x) || isAstBad(y)) {
            return false;
        }

        if (this.spatialReference && this.spatialTransform) {
            let centerPointRefImage = {x, y};
            if (shouldEnableSpatialTransform) {
                centerPointRefImage = this.spatialTransform.transformCoordinate({x, y}, true);
            }
            if (!this.spatialReference.setOffsetCenter(centerPointRefImage.x, centerPointRefImage.y)) {
                return false;
            }
        } else {
            if (this.wcsInfo && !getUnformattedWCSPoint(this.wcsInfo, {x, y})) {
                return false;
            }
            this.offsetCenter = {x, y};
            for (const frame of this.secondarySpatialImages) {
                if (frame.spatialTransform) {
                    const centerPointSecondaryImage = frame.spatialTransform.transformCoordinate(this.offsetCenter, false);
                    frame.offsetCenter = centerPointSecondaryImage;
                }
            }
        }

        this.createWcsInfoOffset();

        return true;
    };

    /**
     * Set the offset center in WCS coordinates.
     *
     * @param wcsX - x-axis value in the WCS coordinates.
     * @param wcsY - y-axis value in the WCS coordinates.
     * @returns - false
     */
    @action setOffsetCenterWcs = (wcsX: string | null, wcsY: string | null): boolean => {
        if (!isWCSStringFormatValid(wcsX, AppStore.Instance.overlaySettings.numbers.formatTypeX) || !isWCSStringFormatValid(wcsY, AppStore.Instance.overlaySettings.numbers.formatTypeY)) {
            return false;
        }
        if (wcsX && wcsY) {
            const center = getPixelValueFromWCS(this.wcsInfoForTransformation, {x: wcsX, y: wcsY});
            if (center && isFinite(center.x) && isFinite(center.y)) {
                return this.setOffsetCenter(center.x, center.y);
            }
        }
        return false;
    };

    @action private initSupportedSpectralConversion = () => {
        if (this.channelInfo && this.spectralAxis && !this.spectralAxis.valid) {
            // an unknown spectral type is shown as it is; an empty CTYPE is shown as channel only when the spectral axis is the depth axis
            const isChannelOnly = !this.spectralAxis.ctype && this.isSpectralChannel;
            const coords: [string | undefined, {type: SpectralType | null; unit: SpectralUnit | null}][] = [[SPECTRAL_TYPE_STRING.get(SpectralType.CHANNEL), {type: SpectralType.CHANNEL, unit: null}]];
            if (!isChannelOnly) {
                coords.unshift([this.nativeSpectralCoordinate, {type: null, unit: null}]);
            }
            this.setChannelValues(isChannelOnly ? this.channelInfo.indexes : this.channelInfo.values);
            this.spectralCoordsSupported = new Map(coords);
            this.spectralSystemsSupported = [];
            return;
        } else if (!this.spectralAxis || !this.spectralFrame) {
            this.spectralCoordsSupported = null;
            this.spectralSystemsSupported = null;
            return;
        }

        // generate spectral coordinate options
        const entries = this.frameInfo.fileInfoExtended.headerEntries;
        const spectralType = this.spectralAxis.type.code;
        if (IsSpectralTypeSupported(spectralType)) {
            // check RESTFRQ
            if (isFinite(this.headerRestFreq)) {
                this.spectralCoordsSupported = SPECTRAL_COORDS_SUPPORTED;
            } else {
                this.spectralCoordsSupported = new Map<string, {type: SpectralType; unit: SpectralUnit}>();
                Array.from(SPECTRAL_COORDS_SUPPORTED.keys()).forEach((key: string) => {
                    const value = SPECTRAL_COORDS_SUPPORTED.get(key);
                    const isVolecity = spectralType === SpectralType.VRAD || spectralType === SpectralType.VOPT;
                    const isValueVolecity = value?.type === SpectralType.VRAD || value?.type === SpectralType.VOPT;
                    if (isVolecity && isValueVolecity) {
                        // VRAD, VOPT
                        this.spectralCoordsSupported?.set(key, value);
                    }
                    if (value && !isVolecity && !isValueVolecity) {
                        // FREQ, WAVE, AWAV
                        this.spectralCoordsSupported?.set(key, value);
                    }
                });
                this.spectralCoordsSupported.set(SPECTRAL_TYPE_STRING.get(SpectralType.CHANNEL), {type: SpectralType.CHANNEL, unit: null});
            }
        } else {
            this.spectralCoordsSupported = new Map<string | undefined, {type: SpectralType | null; unit: SpectralUnit | null}>([
                [SPECTRAL_TYPE_STRING.get(SpectralType.NATIVE), {type: null, unit: null}],
                [SPECTRAL_TYPE_STRING.get(SpectralType.CHANNEL), {type: SpectralType.CHANNEL, unit: null}]
            ]);
        }

        // generate spectral system options
        const spectralSystem = this.spectralAxis.specsys;
        if (IsSpectralSystemSupported(spectralSystem)) {
            const dateObsHeader = entries.find(entry => entry.name?.indexOf("DATE-OBS") !== -1);
            const obsgeoxHeader = entries.find(entry => entry.name?.indexOf("OBSGEO-X") !== -1);
            const obsgeoyHeader = entries.find(entry => entry.name?.indexOf("OBSGEO-Y") !== -1);
            const obsgeozHeader = entries.find(entry => entry.name?.indexOf("OBSGEO-Z") !== -1);
            if (spectralSystem === SpectralSystem.LSRK || spectralSystem === SpectralSystem.LSRD) {
                // LSRK, LSRD
                if (dateObsHeader && obsgeoxHeader && obsgeoyHeader && obsgeozHeader) {
                    this.spectralSystemsSupported = [SpectralSystem.LSRK, SpectralSystem.LSRD, SpectralSystem.BARY, SpectralSystem.TOPO];
                } else if (dateObsHeader && !(obsgeoxHeader && obsgeoyHeader && obsgeozHeader)) {
                    this.spectralSystemsSupported = [SpectralSystem.LSRK, SpectralSystem.LSRD, SpectralSystem.BARY];
                } else {
                    this.spectralSystemsSupported = [SpectralSystem.LSRK, SpectralSystem.LSRD];
                }
            } else if (spectralSystem === SpectralSystem.BARY) {
                // BARY
                if (dateObsHeader && obsgeoxHeader && obsgeoyHeader && obsgeozHeader) {
                    this.spectralSystemsSupported = [SpectralSystem.LSRK, SpectralSystem.LSRD, SpectralSystem.BARY, SpectralSystem.TOPO];
                } else if (dateObsHeader && !(obsgeoxHeader && obsgeoyHeader && obsgeozHeader)) {
                    this.spectralSystemsSupported = [SpectralSystem.LSRK, SpectralSystem.LSRD, SpectralSystem.BARY];
                } else {
                    this.spectralSystemsSupported = [SpectralSystem.BARY];
                }
            } else {
                // TOPO
                if (dateObsHeader && obsgeoxHeader && obsgeoyHeader && obsgeozHeader) {
                    this.spectralSystemsSupported = [SpectralSystem.LSRK, SpectralSystem.LSRD, SpectralSystem.BARY, SpectralSystem.TOPO];
                } else {
                    this.spectralSystemsSupported = [SpectralSystem.TOPO];
                }
            }
        } else {
            this.spectralSystemsSupported = [];
        }
    };

    @action private initCenter = () => {
        this.center.x = (this.frameInfo.fileInfoExtended.width - 1) / 2.0;
        this.center.y = (this.frameInfo.fileInfoExtended.height - 1) / 2.0;
    };

    @action setSpectralCoordinateToRadioVelocity = () => {
        const coordStr = GenCoordinateLabel(SpectralType.VRAD, SPECTRAL_DEFAULT_UNIT.get(SpectralType.VRAD) ?? null);
        if (this.spectralCoordsSupported?.has(coordStr)) {
            this.setSpectralCoordinate(coordStr);
        }
    };

    @action setSpectralCoordinate = (coordStr: string, shouldAlignSpectralSiblings: boolean = true): boolean => {
        const coord = this.spectralCoordsSupported?.get(coordStr);
        if (!coord) {
            return false;
        }

        this.spectralType = coord.type;
        this.spectralUnit = coord.unit;
        if (!this.isRestFrameSupported) {
            this.isRestFrameEnabled = false;
        }
        this.applySwappedZWcsSettings();
        this.applyPVWcsSettings();
        if (shouldAlignSpectralSiblings) {
            (!this.spectralReference ? this.secondarySpectralImages : this.spectralSiblings)?.forEach(spectrallyMatchedFrame => spectrallyMatchedFrame.setSpectralCoordinate(coordStr, false));
        }
        return true;
    };

    @action setSpectralCoordinateSecondary = (coordStr: string, shouldAlignSpectralSiblings: boolean = true): boolean => {
        const coord = this.spectralCoordsSupported?.get(coordStr);
        if (!coord) {
            return false;
        }

        this.spectralTypeSecondary = coord.type;
        this.spectralUnitSecondary = coord.unit;
        if (shouldAlignSpectralSiblings) {
            (!this.spectralReference ? this.secondarySpectralImages : this.spectralSiblings)?.forEach(spectrallyMatchedFrame => spectrallyMatchedFrame.setSpectralCoordinateSecondary(coordStr, false));
        }
        return true;
    };

    @action setSpectralSystem = (spectralSystem: SpectralSystem, shouldAlignSpectralSiblings: boolean = true): boolean => {
        if (this.spectralSystemsSupported?.includes(spectralSystem)) {
            this.spectralSystem = spectralSystem;
            this.applySwappedZWcsSettings();
            this.applyPVWcsSettings();

            if (shouldAlignSpectralSiblings) {
                (!this.spectralReference ? this.secondarySpectralImages : this.spectralSiblings)?.forEach(spectrallyMatchedFrame => spectrallyMatchedFrame.setSpectralSystem(spectralSystem, false));
            }
            return true;
        }
        return false;
    };

    @action setRestFrameEnabled = (isEnabled: boolean) => {
        const isEnabledNext = isEnabled && this.isRestFrameSupported;
        if (this.isRestFrameEnabled !== isEnabledNext) {
            this.isRestFrameEnabled = isEnabledNext;
            this.applyPVWcsSettings();
        }
    };

    @action setRestFrameRedshift = (redshift: number) => {
        if (isValidRedshift(redshift) && this.restFrameRedshift !== redshift) {
            this.restFrameRedshift = redshift;
            this.applyPVWcsSettings();
        }
    };

    @action setRestFrameShiftMode = (mode: RestFrameShiftMode) => {
        if (Object.values(RestFrameShiftMode).includes(mode)) {
            this.restFrameShiftMode = mode;
            this.setRestFrameShiftInputValid(true);
        }
    };

    @action setRestFrameVelocityConvention = (convention: VelocityConvention) => {
        if (Object.values(VelocityConvention).includes(convention) && this.restFrameVelocityConvention !== convention) {
            this.restFrameVelocityConvention = convention;
            this.setRestFrameShiftInputValid(true);
        }
    };

    @action setRestFrameShiftInputValid = (isValid: boolean) => {
        if (this.isRestFrameShiftInputValid !== isValid) {
            this.isRestFrameShiftInputValid = isValid;
            this.applyPVWcsSettings();
        }
    };

    @action setRestFrameRadialVelocity = (velocityKms: number) => {
        const redshift = redshiftFromRestFrameShift(velocityKms, RestFrameShiftMode.RADIAL_VELOCITY, this.restFrameVelocityConvention);
        if (isFinite(redshift)) {
            this.setRestFrameRedshift(redshift);
        }
    };

    @action setRestFrameShift = (value: number): boolean => {
        const redshift = redshiftFromRestFrameShift(value, this.restFrameShiftMode, this.restFrameVelocityConvention);
        const isValid = isFinite(redshift);
        this.setRestFrameShiftInputValid(isValid);
        if (isValid) {
            this.setRestFrameRedshift(redshift);
        }
        return isValid;
    };

    @action updateFromContourData(contourImageData: CARTA.ContourImageData) {
        const processedData = ProtobufProcessing.processContourData(contourImageData);
        this.stokes = processedData.stokes ?? 0;
        this.channel = processedData.channel ?? 0;

        const animatorStore = AnimatorStore.Instance;
        if (animatorStore.isServerAnimationActive) {
            this.requiredChannel = processedData.channel ?? 0;
            this.requiredStokes = processedData.stokes ?? 0;
        }

        for (const contourSet of processedData.contourSets ?? []) {
            if (contourSet.level != null) {
                let contourStore = this.contourStores.get(contourSet.level);
                if (!contourStore) {
                    contourStore = new ContourStore();
                    this.contourStores.set(contourSet.level, contourStore);
                }

                if (processedData.progress != null) {
                    if (!contourSet.coordinates) {
                        contourStore.setProgress(processedData.progress);
                    } else if (!contourStore.isComplete && processedData.progress > 0) {
                        contourStore.addContourData(contourSet.indexOffsets, contourSet.coordinates, processedData.progress);
                    } else {
                        contourStore.setContourData(contourSet.indexOffsets, contourSet.coordinates, processedData.progress);
                    }
                }
            }
        }

        // Clear up stale contour levels by checking against the config, and update total contour progress
        this.contourStores.forEach((contourStore, level) => {
            if (this.contourConfig.levels.indexOf(level) === -1) {
                this.contourStores.delete(level);
            }
        });

        this.noteLoadedContours(processedData);
    }

    /** The levels of one plane come one by one, and the levels of the plane before are still held then, so the contour progress can't tell when all are new. */
    private noteLoadedContours({channel, stokes, progress, contourSets}: ReturnType<typeof ProtobufProcessing.processContourData>) {
        const plane = `${channel}/${stokes}`;
        if (this.loadedContours.plane !== plane) {
            this.loadedContours = {plane, levels: new Set()};
        }
        const hasAllContoursAlready = this.hasContoursOfPlane;
        if (progress === 1) {
            contourSets?.forEach(({level}) => level != null && this.loadedContours.levels.add(level));
        }
        if (!hasAllContoursAlready && this.hasContoursOfPlane) {
            HookStore.Instance.trigger("contoursLoaded", {fileId: this.frameInfo.fileId, channel, stokes, levels: this.contourConfig.levels.slice()});
            // The last level may have nothing to draw
            AppStore.Instance.setCanvasUpdated();
        }
    }

    /** Whether every contour level of the plane that is shown has arrived. */
    get hasContoursOfPlane(): boolean {
        const {plane, levels} = this.loadedContours;
        return plane === `${this.channel}/${this.stokes}` && this.contourConfig.levels.every(level => levels.has(level));
    }

    @action updateFromVectorOverlayData(vectorOverlayData: CARTA.VectorOverlayTileData.$Properties) {
        if (vectorOverlayData.progress != null && vectorOverlayData.intensityTiles && vectorOverlayData.angleTiles) {
            this.vectorOverlayStore.setDataReceived(vectorOverlayData);
            if (!this.vectorOverlayStore.isComplete && vectorOverlayData.progress > 0) {
                this.vectorOverlayStore.addData(vectorOverlayData.intensityTiles, vectorOverlayData.angleTiles, vectorOverlayData.progress);
            } else {
                this.vectorOverlayStore.setData(vectorOverlayData.intensityTiles, vectorOverlayData.angleTiles, vectorOverlayData.progress);
            }
        }
    }

    /**
     * Sets the channel of the frame.
     * @param channel - The channel index to set.
     * @param isRecursive - Whether to update channels of spectrally matched frames.
     */
    @action setChannel = (channel: number, isRecursive: boolean = true) => {
        this.setChannels(channel, this.requiredStokes, isRecursive);
    };

    /**
     * Sets the Stokes parameter of the frame. Required for carta-python.
     * If the provided `polarization` value is not found in the frame, the function will return without making any changes.
     * @param polarization - The polarization value.
     * @param isRecursive - Whether to update channels of spectrally matched frames.
     */
    @action setStokes = (polarization: Polarizations, isRecursive: boolean = false) => {
        const polarizationIndex = this.polarizations?.indexOf(polarization);
        if (!isFinite(polarizationIndex) || polarizationIndex === -1) {
            return;
        }
        this.setStokesByIndex(polarizationIndex, isRecursive);
    };

    /**
     * Sets the Stokes parameter of the frame by the index.
     * If the provided `polarizationIndex` is not a valid index or exceeds the range, the function will return without making any changes.
     * @param polarizationIndex - The index of the polarization value.
     * @param isRecursive - Whether to update channels of spectrally matched frames.
     */
    @action setStokesByIndex = (polarizationIndex: number, isRecursive: boolean = false) => {
        if (!isFinite(polarizationIndex) || polarizationIndex >= this.polarizations.length) {
            return;
        }

        const isComputedPolarization = polarizationIndex >= this.frameInfo.fileInfoExtended.stokes;
        // request standard polarization by the stokes index of image. (eg. "I": 0)
        // request computed polarization by PolarizationDefinition. (eg. "Pangle": 17)
        this.setChannels(this.requiredChannel, isComputedPolarization ? this.polarizations[polarizationIndex] : polarizationIndex, isRecursive);
    };

    /**
     * Sets the channel and the Stokes parameter of the frame.
     * @param channel - The channel index to set.
     * @param stokes - The Stokes parameter to set. Standard polarization requires the polarization index (eg. "I": 0). Computed polarization requires the polarization value (eg. "Pangle": 17).
     * @param isRecursive - Whether to update channels of spectrally matched frames.
     */
    @action setChannels = (channel: number, stokes: number, isRecursive: boolean) => {
        if (stokes < 0) {
            stokes += this.frameInfo.fileInfoExtended.stokes;
        }
        if (stokes >= this.frameInfo.fileInfoExtended.stokes && !COMPUTED_POLARIZATIONS.get(stokes)) {
            stokes = 0;
        }

        const sanitizedChannel = this.sanitizeChannelNumber(channel);
        // Automatically switch to per-channel histograms when Stokes parameter changes
        if (this.requiredStokes !== stokes) {
            this.renderConfig.setUseCubeHistogram(false);
            this.renderConfig.setUseCubeHistogramContours(false);
            this.renderConfig.updateCubeHistogram(null, 0);
        }

        this.requiredChannel = sanitizedChannel;
        this.channelSelectionToken = {};
        this.requiredStokes = stokes;

        if (isRecursive) {
            this.spectralSiblings.forEach(frame => {
                const siblingChannel = getTransformedChannel(this.wcsInfo3D, frame.wcsInfo3D, AppStore.Instance.spectralMatchingType, sanitizedChannel);
                frame.setChannels(siblingChannel, frame.requiredStokes, false);
            });
        }

        // Update the wcsInfo for swapped-axes cube image, since its rendering coordinate may dependent on channels
        if (this.isSwappedZ) {
            this.updateSpectralVsDirectionWcs();
        }
    };

    @action incrementChannels = (deltaChannel: number, deltaStokes: number, shouldWrap: boolean = true) => {
        const depth = Math.max(1, this.frameInfo.fileInfoExtended.depth);
        const numStokes = Math.max(1, this.polarizations?.length);

        let newChannel = this.requiredChannel + deltaChannel;
        let newStokes = this.requiredPolarizationIndex + deltaStokes;
        if (shouldWrap) {
            newChannel = (newChannel + depth) % depth;
            newStokes = (newStokes + numStokes) % numStokes;
        } else {
            newChannel = clamp(newChannel, 0, depth - 1);
            newStokes = clamp(newStokes, 0, numStokes - 1);
        }
        const isComputedPolarization = newStokes >= this.frameInfo.fileInfoExtended.stokes;
        // request standard polarization by the stokes index of image. (eg. "I": 0)
        // request computed polarization by PolarizationDefinition. (eg. "Pangle": 17)
        this.setChannels(newChannel, isComputedPolarization ? this.polarizations[newStokes] : newStokes, true);
    };

    @action setZoom = (zoom: number, isAbsolute: boolean = false) => {
        if (this.spatialReference && this.spatialTransform) {
            // Adjust zoom by scaling factor if zoom level is not absolute
            const adjustedZoom = isAbsolute ? zoom : zoom / this.spatialTransform.scale;
            this.spatialReference.setZoom(adjustedZoom);
        } else {
            this.zoomLevel = zoom;
            this.axisZoomLevel = {x: zoom, y: zoom};
            this.replaceZoomTimeoutHandler();
            this.isZooming = true;
        }
    };

    @action setAxisZoom = (zoomX: number, zoomY: number) => {
        this.axisZoomLevel = {x: zoomX, y: zoomY};
        this.zoomLevel = Math.max(zoomX, zoomY);
        this.replaceZoomTimeoutHandler();
        this.isZooming = true;
    };

    @action setZoomAxis = (axis: ZoomAxis) => {
        this.zoomAxis = axis;
        if (this.spatialReference) {
            this.spatialReference.zoomAxis = axis;
        }
    };

    @action zoomToPointXY = (x: number, y: number, zoomX: number, zoomY: number) => {
        if (PreferenceStore.Instance.zoomPoint === ZoomPoint.CURSOR) {
            this.setCenter(x + (this.effectiveZoomLevel.x / zoomX) * (this.center.x - x), y + (this.effectiveZoomLevel.y / zoomY) * (this.center.y - y));
        }
        this.setAxisZoom(zoomX, zoomY);
    };

    @action zoomToPointAxis = (axis: "x" | "y", point: Point2D, zoom: number) => {
        if (!isFinite(zoom) || zoom <= 0) {
            return;
        }
        if (this.spatialReference && this.spatialTransform) {
            const referenceAnchorPoint = this.getZoomPointInReference(point);
            this.spatialReference.zoomToPointAxis(axis, referenceAnchorPoint, zoom);
        } else {
            const safeZoom = clamp(zoom, 1e-5, 1e5);
            if (PreferenceStore.Instance.zoomPoint === ZoomPoint.CURSOR && point && isFinite(point[axis])) {
                this.setCenter(
                    axis === "x" ? point.x + (this.effectiveZoomLevel.x / safeZoom) * (this.center.x - point.x) : this.center.x,
                    axis === "y" ? point.y + (this.effectiveZoomLevel.y / safeZoom) * (this.center.y - point.y) : this.center.y
                );
            }
            this.setAxisZoom(axis === "x" ? safeZoom : this.effectiveZoomLevel.x, axis === "y" ? safeZoom : this.effectiveZoomLevel.y);
        }
    };

    @action zoomToSizeX = (x: number): boolean => {
        if (x > 0 && isFinite(x)) {
            const zoom = (this.renderWidth * AppStore.Instance.pixelRatio) / this.aspectRatio / x;
            const zoomFrame = this.spatialReference ?? this;
            if (zoomFrame.isAxisZoomable) {
                const adjustedZoom = this.spatialReference && this.spatialTransform ? zoom / this.spatialTransform.scale : zoom;
                zoomFrame.setAxisZoom(adjustedZoom, zoomFrame.effectiveZoomLevel.y);
            } else {
                this.setZoom(zoom);
            }
            return true;
        }
        return false;
    };

    @action zoomToSizeXWcs = (wcsX: string): boolean => {
        const arcsecValue = getValueFromArcsecString(wcsX);
        if (arcsecValue === null) {
            return false;
        }
        const value = this.getImageXValueFromArcsec(arcsecValue);
        return !isNaN(value) && isFinite(value) ? this.zoomToSizeX(value) : false;
    };

    @action zoomToSizeY = (y: number): boolean => {
        if (y > 0 && isFinite(y)) {
            const zoom = (this.renderHeight * AppStore.Instance.pixelRatio) / y;
            const zoomFrame = this.spatialReference ?? this;
            if (zoomFrame.isAxisZoomable) {
                const adjustedZoom = this.spatialReference && this.spatialTransform ? zoom / this.spatialTransform.scale : zoom;
                zoomFrame.setAxisZoom(zoomFrame.effectiveZoomLevel.x, adjustedZoom);
            } else {
                this.setZoom(zoom);
            }
            return true;
        }
        return false;
    };

    @action zoomToSizeYWcs = (wcsY: string): boolean => {
        const arcsecValue = getValueFromArcsecString(wcsY);
        if (arcsecValue === null) {
            return false;
        }
        const value = this.getImageYValueFromArcsec(arcsecValue);
        return !isNaN(value) && isFinite(value) ? this.zoomToSizeY(value) : false;
    };

    /**
     * Set the view center in the pixel coordinates.
     *
     * @param x - x-axis value in the pixel coordinates.
     * @param y - y-axis value in the pixel coordinates.
     * @param shouldEnableSpatialTransform - enable spatial coordinates transform.
     * @returns - true if offset center is setted succesfully
     */
    @action setCenter = (x: number, y: number, shouldEnableSpatialTransform: boolean = true): boolean => {
        // isFinite accepts null, which a script sends for a point that could not be converted
        if (isAstBad(x) || isAstBad(y)) {
            return false;
        }

        if (this.spatialReference && this.spatialTransform) {
            let centerPointRefImage = {x, y};
            if (shouldEnableSpatialTransform) {
                centerPointRefImage = this.spatialTransform.transformCoordinate({x, y}, true);
            }
            this.spatialReference.setCenter(centerPointRefImage.x, centerPointRefImage.y);
        } else {
            this.center = {x, y};
            for (const frame of this.secondarySpatialImages) {
                if (frame.spatialTransform) {
                    const centerPointSecondaryImage = frame.spatialTransform.transformCoordinate(this.center, false);
                    frame.center = centerPointSecondaryImage;
                }
            }
        }
        return true;
    };

    /**
     * Set the view center in WCS coordinate.
     *
     * @param wcsX - x-axis value in the WCS coordinate
     * @param wcsY - y-axis value in the WCS coordinate
     * @returns - false
     */
    @action setCenterWcs = (wcsX: string | null, wcsY: string | null): boolean => {
        if (!isWCSStringFormatValid(wcsX, AppStore.Instance.overlaySettings.numbers.formatTypeX) || !isWCSStringFormatValid(wcsY, AppStore.Instance.overlaySettings.numbers.formatTypeY)) {
            return false;
        }
        if (wcsX && wcsY) {
            const center = getPixelValueFromWCS(this.wcsInfoForTransformation, {x: wcsX, y: wcsY});
            if (center && isFinite(center.x) && isFinite(center.y)) {
                return this.setCenter(center.x, center.y);
            }
        }
        return false;
    };

    @action setCursorPosition = (posImageSpace: Point2D) => {
        if (this.spatialReference && this.spatialTransformAST) {
            const posRefImage = transformPoint(this.spatialTransformAST, posImageSpace, true);
            this.spatialReference.setCursorPosition(posRefImage);
            // The reference cannot show every point of a matched image, such as one on the far side of the sky. The cursor is
            // then not shown on the other images, but it stays on this one.
            if (isAstBadPoint(posRefImage)) {
                this.cursorInfo = this.getCursorInfo(posImageSpace);
                this.triggerCursorMoved();
            }
        } else {
            this.cursorInfo = this.getCursorInfo(posImageSpace);
            for (const frame of this.secondarySpatialImages) {
                if (!frame.spatialTransform || !frame.spatialTransformAST) {
                    continue;
                }
                const posSecondaryImage = transformPoint(frame.spatialTransformAST, posImageSpace, false);
                frame.cursorInfo = frame.getCursorInfo(posSecondaryImage);
            }
            // The matched image under the mouse reports a point that this one cannot show
            if (!isAstBadPoint(posImageSpace)) {
                this.triggerCursorMoved();
            }
        }
        this.isCursorMoving = true;
        clearTimeout(this.cursorMovementHandle);
        this.cursorMovementHandle = undefined;
        this.cursorMovementHandle = setTimeout(this.endCursorMove, FrameStore.CursorMovementDuration);
    };

    private triggerCursorMoved() {
        HookStore.Instance.trigger("cursorMoved", {fileId: this.frameInfo.fileId, posImage: this.cursorInfo?.posImageSpace, posWCS: this.cursorInfo?.infoWCS});
    }

    @action private endCursorMove = () => {
        this.isCursorMoving = false;
    };

    @action setCursorValue = (position: Point2D, channel: number, value: number) => {
        this.cursorValue = {position, channel, value};
    };

    private isPointInImage = (pos: Point2D): boolean => {
        const {width, height} = this.frameInfo.fileInfoExtended;
        return pos.x + 0.5 >= 0 && pos.x + 0.5 <= width && pos.y + 0.5 >= 0 && pos.y + 0.5 <= height;
    };

    @action updateCursorRegion = (pos: Point2D) => {
        const isHoverImage = this.isPointInImage(pos);
        if (this.spatialReference && this.spatialTransformAST) {
            const pointRefImage = transformPoint(this.spatialTransformAST, pos, true);
            this.spatialReference.updateCursorRegion(pointRefImage);
            if (isAstBadPoint(pointRefImage) && isHoverImage) {
                this.frameRegionSet.updateCursorRegionPosition(pos);
            }
        } else if (isHoverImage) {
            this.frameRegionSet.updateCursorRegionPosition(pos);
        }

        for (const frame of this.secondarySpatialImages) {
            if (!frame.spatialTransform || !frame.spatialTransformAST) {
                continue;
            }
            const pointSecondaryImage = transformPoint(frame.spatialTransformAST, pos, false);
            if (frame.isPointInImage(pointSecondaryImage)) {
                frame.frameRegionSet.updateCursorRegionPosition(pointSecondaryImage);
            }
        }
    };

    /**
     * Returns a point to zoom at in the spatial reference. A point outside the sky, or in a part of the sky that the
     * reference cannot show, has no place there. The zoom then keeps the center of the view.
     */
    private getZoomPointInReference = (point: Point2D): Point2D => {
        const reference = this.spatialReference as FrameStore;
        const pointRefImage = this.spatialTransformAST ? transformPoint(this.spatialTransformAST, point, true) : point;
        return isAstBadPoint(pointRefImage) ? reference.center : pointRefImage;
    };

    // Sets a new zoom level and pans to keep the given point fixed
    @action zoomToPoint = (x: number, y: number, zoom: number, isAbsolute: boolean = false) => {
        if (this.spatialReference && this.spatialTransform && this.spatialTransformAST) {
            // Adjust zoom by scaling factor if zoom level is not absolute
            const adjustedZoom = isAbsolute ? zoom : zoom / this.spatialTransform.scale;
            const pointRefImage = this.getZoomPointInReference({x, y});
            this.spatialReference.zoomToPoint(pointRefImage.x, pointRefImage.y, adjustedZoom);
        } else {
            if (this.isAxisZoomable) {
                const scale = zoom / this.zoomLevel;
                this.zoomToPointXY(x, y, this.effectiveZoomLevel.x * scale, this.effectiveZoomLevel.y * scale);
                return;
            }
            if (PreferenceStore.Instance.zoomPoint === ZoomPoint.CURSOR) {
                this.setCenter(x + (this.zoomLevel / zoom) * (this.center.x - x), y + (this.zoomLevel / zoom) * (this.center.y - y));
            }
            this.setZoom(zoom);
        }
    };

    @action fitZoom = (): number => {
        if (this.spatialReference && this.spatialTransform && this.spatialTransformAST) {
            // Calculate midpoint of image before mutating center so an off-sky midpoint leaves both frames unchanged
            const imageCenter = {x: (this.frameInfo.fileInfoExtended.width - 1) / 2.0, y: (this.frameInfo.fileInfoExtended.height - 1) / 2.0};
            const imageCenterReferenceSpace = transformPoint(this.spatialTransformAST, imageCenter, true);
            if (isAstBadPoint(imageCenterReferenceSpace)) {
                return this.spatialReference.zoomLevel;
            }
            this.initCenter();
            this.spatialReference.setCenter(imageCenterReferenceSpace.x, imageCenterReferenceSpace.y);
            // Calculate bounding box for transformed image
            const corners = [
                this.spatialTransform.transformCoordinate({x: 0, y: 0}, true),
                this.spatialTransform.transformCoordinate({x: 0, y: this.frameInfo.fileInfoExtended.height}, true),
                this.spatialTransform.transformCoordinate({x: this.frameInfo.fileInfoExtended.width, y: this.frameInfo.fileInfoExtended.height}, true),
                this.spatialTransform.transformCoordinate({x: this.frameInfo.fileInfoExtended.width, y: 0}, true)
            ];
            const {minPoint, maxPoint} = minMax2D(corners);
            const rangeX = maxPoint.x - minPoint.x;
            const rangeY = maxPoint.y - minPoint.y;
            const zoomX = (this.spatialReference.renderWidth * AppStore.Instance.pixelRatio) / rangeX;
            const zoomY = (this.spatialReference.renderHeight * AppStore.Instance.pixelRatio) / rangeY;
            const zoom = Math.min(zoomX, zoomY);
            this.spatialReference.setZoom(zoom, true);
            this.spatialReference.axisZoomLevel = {x: zoom, y: zoom};
            this.spatialReference.lastFit = {frame: this, zoom};
            return zoom;
        } else {
            this.zoomLevel = this.zoomLevelForFit;
            this.axisZoomLevel = {x: this.zoomLevel, y: this.zoomLevel};
            this.lastFit = {frame: this, zoom: this.zoomLevel};
            this.initCenter();
            for (const frame of this.secondarySpatialImages) {
                if (frame.spatialTransform) {
                    const centerPointSecondaryImage = frame.spatialTransform.transformCoordinate(this.center, false);
                    frame.center = centerPointSecondaryImage;
                }
            }
            return this.zoomLevel;
        }
    };

    /**
     * Fits the zoom again after the size of the view changes, to the same image as the last time. Keeps a zoom that was
     * set after the last fit. Does nothing for a matched image, because it follows its reference.
     */
    @action refitZoom = () => {
        const {x, y} = this.effectiveZoomLevel;
        if (this.spatialReference || !this.lastFit || x !== this.lastFit.zoom || y !== this.lastFit.zoom) {
            return;
        }
        const {frame} = this.lastFit;
        (frame.spatialReference === this ? frame : this).fitZoom();
    };

    @action setAnimationRange = (range: NumberRange) => {
        this.animationChannelRange = range;
    };

    @action startMoving = () => {
        this.isMoving = true;
    };

    @action endMoving = () => {
        this.isMoving = false;
    };

    @action applyContours = () => {
        if (!this.contourConfig || !this.renderConfig) {
            return;
        }

        const preferenceStore = PreferenceStore.Instance;
        this.contourConfig.setEnabled(true);

        // TODO: Allow a different reference frame
        const contourParameters: CARTA.SetContourParameters.$Properties = {
            fileId: this.frameInfo.fileId,
            referenceFileId: this.frameInfo.fileId,
            smoothingMode: this.contourConfig.smoothingMode,
            smoothingFactor: this.contourConfig.smoothingFactor,
            levels: this.contourConfig.levels,
            imageBounds: {
                xMin: 0,
                xMax: this.frameInfo.fileInfoExtended.width,
                yMin: 0,
                yMax: this.frameInfo.fileInfoExtended.height
            },
            decimationFactor: preferenceStore.contourDecimation,
            compressionLevel: preferenceStore.contourCompressionLevel,
            contourChunkSize: preferenceStore.contourChunkSize
        };
        // The backend sends no contours for the settings that it already has
        if (!_.isEqual(contourParameters, this.sentContourParameters)) {
            this.loadedContours.levels.clear();
        }
        this.sentContourParameters = _.cloneDeep(contourParameters);
        this.backendService.setContourParameters(contourParameters);
        HookStore.Instance.trigger("contourConfigApplied", {fileId: this.frameInfo.fileId, levels: this.contourConfig.levels});
    };

    @action clearContours = (shouldUpdateBackend: boolean = true) => {
        // Clear up GPU resources
        this.contourStores.forEach(contourStore => contourStore.clearData());
        this.contourStores.clear();
        if (shouldUpdateBackend) {
            // Send empty contour parameter message to the backend, to prevent contours from being automatically updated
            const contourParameters: CARTA.SetContourParameters.$Properties = {
                fileId: this.frameInfo.fileId,
                referenceFileId: this.frameInfo.fileId
            };
            this.backendService.setContourParameters(contourParameters);
        }
        this.sentContourParameters = undefined;
        const isShown = this.contourConfig.isEnabled;
        this.contourConfig.setEnabled(false);
        this.loadedContours.levels.clear();
        // Closing an image clears its contours without telling the backend
        if (shouldUpdateBackend && isShown) {
            HookStore.Instance.trigger("contoursCleared", {fileId: this.frameInfo.fileId});
        }
    };

    @action applyVectorOverlay = () => {
        const config = this.vectorOverlayConfig;
        if (!config || !this.renderConfig) {
            return;
        }

        const preferenceStore = PreferenceStore.Instance;
        config.setEnabled(true);

        const parameters: CARTA.SetVectorOverlayParameters.$Properties = {
            fileId: this.frameInfo.fileId,
            imageBounds: {
                xMin: 0,
                xMax: this.frameInfo.fileInfoExtended.width,
                yMin: 0,
                yMax: this.frameInfo.fileInfoExtended.height
            },
            smoothingFactor: config.pixelAveraging,
            fractional: config.isFractionalIntensity,
            threshold: config.isThresholdEnabled ? config.threshold : NaN,
            thresholdOption: config.isThresholdEnabled ? config.thresholdOption : NaN,
            debiasing: config.isDebiasing,
            qError: config.qError,
            uError: config.uError,
            stokesIntensity: config.intensitySource,
            stokesAngle: config.angularSource,
            compressionType: CARTA.CompressionType.NONE,
            compressionQuality: preferenceStore.contourCompressionLevel
        };
        if (this.backendService.setVectorOverlayParameters(parameters)) {
            this.vectorOverlayStore.setRequested(parameters);
        }
        HookStore.Instance.trigger("vectorOverlayApplied", {fileId: this.frameInfo.fileId});
    };

    @action clearVectorOverlay = (shouldUpdateBackend: boolean = true) => {
        // Clear up GPU resources
        this.vectorOverlayStore.clearData();
        this.vectorOverlayStore.clearRequest();

        if (shouldUpdateBackend) {
            // Send clearing vector overlay parameter message to the backend, to prevent overlay from being automatically updated
            const parameters: CARTA.SetVectorOverlayParameters.$Properties = {
                fileId: this.frameInfo.fileId,
                stokesAngle: -1,
                stokesIntensity: -1
            };
            this.backendService.setVectorOverlayParameters(parameters);
        }
        this.vectorOverlayConfig.setEnabled(false);
    };

    // Spatial WCS Matching
    @action setSpatialReference = (frame: FrameStore) => {
        if (frame === this) {
            console.log(`Skipping spatial self-reference`);
            this.clearSpatialReference();
            return false;
        }

        if (!frame.hasSquarePixels || !this.hasSquarePixels) {
            console.log("Cannot perform spatial transform between images with non-square pixels");
            this.spatialReference?.removeSecondarySpatialImage(this);
            this.spatialReference = null;
            this.lastSpatialTransform = null;
            return false;
        }

        if (this.isValidWcs !== frame.isValidWcs) {
            console.log(`Error creating spatial transform between files ${this.frameInfo.fileId} and ${frame.frameInfo.fileId}`);
            this.spatialReference?.removeSecondarySpatialImage(this);
            this.spatialReference = null;
            this.lastSpatialTransform = null;
            return false;
        }
        // The new reference can still be matched to this image. Two images that refer to each other pass every change back and forth without end.
        if (frame.spatialReference === this) {
            frame.clearSpatialReference();
        }
        const isSameReference = this.spatialReference === frame;
        // Matching to the same reference again does not compute `spatialTransform` again, so its last valid result stays
        if (this.spatialReference !== frame) {
            this.spatialReference?.removeSecondarySpatialImage(this);
            this.lastSpatialTransform = null;
        }
        this.spatialReference = frame;
        console.log(`Setting spatial reference for file ${this.frameInfo.fileId} to ${frame.frameInfo.fileId}`);

        this.isOffsetCoord = frame.isOffsetCoord;
        this.skyRefIs = frame.skyRefIs;

        // Initialize or refresh wcsInfoOffset for spatially matched frame.
        if (this.isOffsetCoord && this.offsetCenter) {
            const centerInRad = getUnformattedWCSPoint(this.wcsInfo, this.center);
            if (centerInRad) {
                if (this.wcsInfoOffset) {
                    AST.deleteObject(this.wcsInfoOffset);
                }
                this.wcsInfoOffset = AST.createOffsetFrameset(this.wcsInfo, centerInRad.x, centerInRad.y, this.offsetCenter.x, this.offsetCenter.y, this.skyRefIs);
            }
        }

        if (this.spatialTransformAST) {
            AST.deleteObject(this.spatialTransformAST);
            this.spatialTransformAST = null;
        }
        this.spatialTransformAST = AST.getSpatialMapping(this.wcsInfo, frame.wcsInfo);

        if (!this.spatialTransformAST) {
            console.log(`Error creating spatial transform between files ${this.frameInfo.fileId} and ${frame.frameInfo.fileId}`);
            this.spatialReference?.removeSecondarySpatialImage(this);
            this.spatialReference = null;
            this.lastSpatialTransform = null;
            return false;
        }
        const currentTransform = this.spatialTransform;
        if (
            !currentTransform ||
            !isFinite(currentTransform.rotation) ||
            !isFinite(currentTransform.scale) ||
            !isFinite(currentTransform.translation.x) ||
            !isFinite(currentTransform.translation.y) ||
            !isFinite(currentTransform.origin.x) ||
            !isFinite(currentTransform.origin.y) ||
            !this.transformedWcsInfo
        ) {
            console.log(`Error creating spatial transform between files ${this.frameInfo.fileId} and ${frame.frameInfo.fileId}`);
            this.spatialReference?.removeSecondarySpatialImage(this);
            this.spatialReference = null;
            this.lastSpatialTransform = null;
            AST.deleteObject(this.spatialTransformAST);
            this.spatialTransformAST = null;
            return false;
        }

        this.spatialReference.addSecondarySpatialImage(this);
        // Update cursor position
        const spatialRefCursorPos = this.spatialReference.cursorInfo?.posImageSpace;
        if (spatialRefCursorPos) {
            const cursorPosImage = transformPoint(this.spatialTransformAST, spatialRefCursorPos, false);
            this.cursorInfo = this.getCursorInfo(cursorPosImage);
            // Request the value at the new position. A frozen cursor sends no other request.
            if (this.isPointInImage(cursorPosImage)) {
                this.frameRegionSet.updateCursorRegionPosition(cursorPosImage);
            }
        }

        // udpate center position for setting inputs
        this.center = this.spatialTransform.transformCoordinate(this.spatialReference.center, false);
        if (this.isOffsetCoord) {
            // Matching keeps the offset center of the reference, and gives this image the same position.
            const offsetCenter = frame.offsetCenter ?? frame.center;
            frame.setOffsetCenter(offsetCenter.x, offsetCenter.y);
        }

        const hiddenRegions = this.spatialReference.frameRegionSet.migrateRegionsFromExistingSet(this.frameRegionSet, this.spatialTransformAST, true);
        // Remove old regions after migration. The regions that the reference cannot show stay here, and are shown again after the image is unmatched.
        for (const region of this.frameRegionSet.regions) {
            if (!hiddenRegions.includes(region)) {
                this.frameRegionSet.deleteRegion(region);
            }
        }
        if (hiddenRegions.length > 0 && !isSameReference) {
            AppToaster.show(WarningToast(`${hiddenRegions.length} region(s) of ${this.filename} are hidden until it is unmatched, because the reference image ${frame.filename} cannot show them.`));
        }

        AppStore.Instance.widgetsStore.removeRegionsFromRegionWidgetsByFrame(this.frameInfo.fileId);
        return true;
    };

    /**
     * Stops matching the image to its spatial reference.
     *
     * @param shouldMoveRegions - whether to copy the regions and the cursor of the reference to the
     *                            image. Copying them sends their new places to the backend. Leave
     *                            them where they are when the image is closed next.
     */
    @action clearSpatialReference = (shouldMoveRegions: boolean = true) => {
        // Adjust center and zoom based on existing spatial reference
        if (this.spatialReference) {
            if (this.spatialTransform && this.spatialTransformAST) {
                if (shouldMoveRegions) {
                    const hiddenRegions = this.frameRegionSet.migrateRegionsFromExistingSet(this.spatialReference.frameRegionSet, this.spatialTransformAST);
                    if (hiddenRegions.length > 0) {
                        AppToaster.show(WarningToast(`${hiddenRegions.length} region(s) of ${this.spatialReference.filename} were not copied to ${this.filename}, because it cannot show them.`));
                    }
                }
                this.center = this.spatialTransform.transformCoordinate(this.spatialReference.center, false);
                // Keep the angular size of the view if the pixel sizes are different
                const {scale} = this.spatialTransform;
                const zoomScale = isFinite(scale) && scale > 0 ? scale : 1;
                const {axisZoomLevel} = this.spatialReference;
                this.zoomLevel = this.spatialReference.zoomLevel * zoomScale;
                this.axisZoomLevel = {x: axisZoomLevel.x * zoomScale, y: axisZoomLevel.y * zoomScale};
                this.zoomAxis = this.spatialReference.zoomAxis;
            }
            this.spatialReference.removeSecondarySpatialImage(this);
            this.spatialReference = null;
        }

        if (this.spatialTransformAST) {
            AST.deleteObject(this.spatialTransformAST);
        }
        this.spatialTransformAST = null;
        this.lastSpatialTransform = null;
        const gl = ContourWebGLService.Instance.gl;
        if (gl) {
            this.controlMaps.forEach(controlMap => {
                if (controlMap.hasTextureForContext(gl)) {
                    const texture = controlMap.getTextureX(gl);
                    gl.deleteTexture(texture);
                }
            });
        }
        this.controlMaps.forEach((controlMap, frame) => {
            this.removeControlMap(frame);
        });
        this.controlMaps.clear();
        // clear catalog control map
        const gl2 = CatalogWebGLService.Instance.gl;
        if (gl2) {
            this.catalogControlMaps.forEach(controlMap => {
                if (gl && controlMap.hasTextureForContext(gl)) {
                    const texture = controlMap.getTextureX(gl2);
                    gl2.deleteTexture(texture);
                }
            });
        }
        this.catalogControlMaps.forEach((controlMap, frame) => {
            this.removeCatalogControlMap(frame);
        });
        this.catalogControlMaps.clear();

        AppStore.Instance.widgetsStore.removeRegionsFromRegionWidgetsByFrame(this.frameInfo.fileId);
    };

    @action addSecondarySpatialImage = (frame: FrameStore) => {
        if (!this.secondarySpatialImages.find(f => f.frameInfo.fileId === frame.frameInfo.fileId)) {
            this.secondarySpatialImages.push(frame);
        }
    };

    @action removeSecondarySpatialImage = (frame: FrameStore) => {
        this.secondarySpatialImages = this.secondarySpatialImages.filter(f => f.frameInfo.fileId !== frame.frameInfo.fileId);
    };

    // Spectral WCS matching
    @action setSpectralReference = (frame: FrameStore) => {
        if (frame === this) {
            this.clearSpectralReference();
            console.log(`Skipping spectral self-reference`);
            return false;
        }
        console.log(`Setting spectral reference for file ${this.frameInfo.fileId} to ${frame.frameInfo.fileId}`);

        if (!this.wcsInfo3D || !frame.wcsInfo3D || this.dirX !== frame.dirX || this.dirY !== frame.dirY || this.spectral !== frame.spectral) {
            console.log(`Error creating spectral transform between files ${this.frameInfo.fileId} and ${frame.frameInfo.fileId}. One of the files is missing spectral information, or at least one of axis numbers is not matched.`);
            this.spectralReference = null;
            return false;
        }

        // For now, this is just done to ensure a mapping can be constructed
        const copySrc = AST.copy(this.wcsInfo3D);
        const copyDest = AST.copy(frame.wcsInfo3D);
        const appStore = AppStore.Instance;
        const spectralMatchingType = appStore.spectralMatchingType;
        // Ensure that a mapping for the current alignment system is possible
        if (spectralMatchingType !== SpectralType.CHANNEL) {
            AST.set(copySrc, `AlignSystem=${appStore.spectralMatchingType}`);
            AST.set(copyDest, `AlignSystem=${appStore.spectralMatchingType}`);
        }
        AST.invert(copySrc);
        AST.invert(copyDest);
        if (this.spectralTransformAST) {
            AST.deleteObject(this.spectralTransformAST);
            this.spectralTransformAST = null;
        }
        this.spectralTransformAST = AST.convert(copySrc, copyDest, "");
        AST.deleteObject(copySrc);
        AST.deleteObject(copyDest);

        if (!this.spectralTransformAST) {
            console.log(`Error creating spatial transform between files ${this.frameInfo.fileId} and ${frame.frameInfo.fileId}. Could not create AST transform`);
            this.spectralReference = null;
            return false;
        }

        this.spectralReference = frame;
        this.spectralReference.addSecondarySpectralImage(this);
        const matchedChannel = getTransformedChannel(frame.wcsInfo3D, this.wcsInfo3D, appStore.spectralMatchingType, frame.requiredChannel);
        this.setChannel(matchedChannel, false);

        // Align spectral settings to spectral reference
        this.setSpectralCoordinate(frame.spectralCoordinate, false);

        // Set the intensity units to the intersection of spectrally matched frames
        AppStore.Instance.widgetsStore.spectralProfileWidgets.forEach(store => store.setMultiProfileIntensityUnit(store.intensityOptions[0]));

        return true;
    };

    @action clearSpectralReference = () => {
        if (this.spectralReference) {
            this.spectralReference.removeSecondarySpectralImage(this);
            this.spectralReference = null;
        }

        if (this.spectralTransformAST) {
            AST.deleteObject(this.spectralTransformAST);
        }
        this.spectralTransformAST = null;
    };

    @action addSecondarySpectralImage = (frame: FrameStore) => {
        if (!this.secondarySpectralImages.find(f => f.frameInfo.fileId === frame.frameInfo.fileId)) {
            this.secondarySpectralImages.push(frame);
        }
    };

    @action removeSecondarySpectralImage = (frame: FrameStore) => {
        this.secondarySpectralImages = this.secondarySpectralImages.filter(f => f.frameInfo.fileId !== frame.frameInfo.fileId);
    };

    @action setRasterScalingReference = (frame: FrameStore) => {
        if (frame === this) {
            this.clearRasterScalingReference();
            console.log(`Skipping RenderConfig self-reference`);
            return;
        }

        if (this.rasterScalingReference && this.rasterScalingReference !== frame) {
            this.clearRasterScalingReference();
        }

        this.secondaryRasterScalingImages = [];
        this.rasterScalingReference = frame;
        this.rasterScalingReference.addSecondaryRasterScalingImage(this);
        this.renderConfig.updateFrom(frame.renderConfig);
    };

    @action clearRasterScalingReference() {
        if (this.rasterScalingReference) {
            this.rasterScalingReference.removeSecondaryRasterScalingImage(this);
            this.rasterScalingReference = null;
        }
    }

    @action addSecondaryRasterScalingImage = (frame: FrameStore) => {
        if (!this.secondaryRasterScalingImages.find(f => f.frameInfo.fileId === frame.frameInfo.fileId)) {
            this.secondaryRasterScalingImages.push(frame);
        }
    };

    @action removeSecondaryRasterScalingImage = (frame: FrameStore) => {
        this.secondaryRasterScalingImages = this.secondaryRasterScalingImages.filter(f => f.frameInfo.fileId !== frame.frameInfo.fileId);
    };

    @action addMomentImage = (frame: FrameStore) => {
        if (frame && !this.momentImages.find(f => f.frameInfo.fileId === frame.frameInfo.fileId)) {
            this.momentImages.push(frame);
        }
    };

    @action removeMomentImage = () => {
        this.momentImages = [];
    };

    @action setIsRequestingMoments = (isRequestingMoments: boolean) => {
        this.isRequestingMoments = isRequestingMoments;
    };

    @action updateRequestingMomentsProgress = (progress: number) => {
        this.requestingMomentsProgress = progress;
    };

    @action resetMomentRequestState = () => {
        this.setIsRequestingMoments(false);
        this.updateRequestingMomentsProgress(0);
    };

    @action setStokesFiles = (stokesFiles: CARTA.StokesFile[]) => {
        this.stokesFiles = stokesFiles;
    };

    @action addPvImage = (frame: FrameStore) => {
        if (frame && (!this.pvImages || this.pvImages[-1]?.frameInfo.fileId !== frame.frameInfo.fileId)) {
            this.pvImages?.push(frame);
        }
    };

    @action removePvImage = () => {
        this.pvImages = [];
    };

    @action setIsRequestingPV = (isRequestingPV: boolean) => {
        this.isRequestingPV = isRequestingPV;
    };

    @action updateRequestingPvProgress = (progress: number) => {
        this.requestingPVProgress = progress;
    };

    @action resetPvRequestState = () => {
        this.setIsRequestingPV(false);
        this.updateRequestingPvProgress(0);
    };

    @action setGeneratedPVRegionId = (regionId: number) => {
        this.generatedPVRegionId = regionId;
    };

    @action setIsRequestPVCancelling = (isRequestPVCancelling: boolean) => {
        this.isRequestPVCancelling = isRequestPVCancelling;
    };

    @action setFittingResult = (results: string) => {
        this.fittingResult = results;
    };

    @action setFittingResultRegionParams = (params: {points: Point2D[]; rotation: number}[]) => {
        this.fittingResultRegionParams = params;
    };

    @action setFittingLog = (log: string) => {
        this.fittingLog = log;
    };

    @action addFittingModelImage = (frame: FrameStore) => {
        if (frame && !this.fittingModelImage) {
            this.fittingModelImage = frame;
        }
    };

    @action addFittingResidualImage = (frame: FrameStore) => {
        if (frame && !this.fittingResidualImage) {
            this.fittingResidualImage = frame;
        }
    };

    @action resetFitting = () => {
        this.fittingModelImage = null;
        this.fittingResidualImage = null;
        this.fittingResult = "";
        this.fittingResultRegionParams = [];
        this.fittingLog = "";
    };

    @action setPreviewPVRasterData = (previewPVRasterData: Float32Array, shouldSkipUpdatePreviewData: boolean = false) => {
        this.previewPVRasterData = previewPVRasterData;
        // if skipUpdatePreviewData is false, the code after the yield keyword in the updatePreviewData function will be executed by calling the next() function.
        if (!shouldSkipUpdatePreviewData) {
            this.updatePreviewDataGenerator.next();
        }
        HookStore.Instance.trigger("pvPreviewUpdated", {fileId: this.frameInfo.previewSourceFileId});
    };

    @action setIntensityUnit = (intensityUnitStr: string) => {
        this.intensityUnit = intensityUnitStr;
    };

    public updatePreviewDataGenerator: Generator;

    // The incoming data will be decompressed using zfp WebWorker instance, which runs in a different thread. WebWorker instance has an onmessage event listener function. Generator function is used here to wait for the decompression of rasterData to complete.
    public *updatePreviewData(previewData: CARTA.PvPreviewData) {
        // Old values before updating to the new frameInfo
        const oldAspectRatio = this.aspectRatio;
        const oldHeight = this.frameInfo.fileInfoExtended.height;
        const oldWidth = this.frameInfo.fileInfoExtended.width;

        // Using the 'yield' keyword of generator functions to wait for decompressed raster data from other WebWorker thread.
        // next() will be called in setPreviewPVRasterData, which will be called in the onmessage() function after receiving the decompressed data from other worker thread.
        yield TileService.Instance.decompressPreviewRasterData(previewData);

        const oldZoom = this.effectiveZoomLevel;

        if (previewData.histogram) {
            this.renderConfig.setPreviewHistogramMax(null);
            this.renderConfig.setPreviewHistogramMin(null);
            this.renderConfig.updateChannelHistogram(previewData.histogram);
        } else {
            if (typeof previewData.histogramBounds?.max === "number" && typeof previewData.histogramBounds.min === "number") {
                this.renderConfig.setPreviewHistogramMax(previewData.histogramBounds.max);
                this.renderConfig.setPreviewHistogramMin(previewData.histogramBounds.min);
            }
        }

        const newFrameInfo = {...this.frameInfo};
        if (previewData.imageInfo) {
            newFrameInfo.fileInfoExtended = new CARTA.FileInfoExtended(previewData.imageInfo);
            this.setFrameInfo(newFrameInfo);
        }

        // Update wcsInfo
        this.applyPVWcsSettings();

        const isHeightUpdated = oldHeight !== this.frameInfo.fileInfoExtended.height;
        const isWidthUpdated = oldWidth !== this.frameInfo.fileInfoExtended.width;

        // Avoid image moving within the frame caused by changing image width or height as rasterData is updating
        const zoomScale = oldHeight / this.frameInfo.fileInfoExtended.height;
        if (this.isAxisZoomable) {
            this.setAxisZoom(oldZoom.x * zoomScale, oldZoom.y * zoomScale);
        } else {
            this.setZoom(oldZoom.x * zoomScale);
        }
        this.setCenter(isWidthUpdated ? ((this.center.x + 0.5) * oldAspectRatio) / this.aspectRatio - 0.5 : this.center.x, isHeightUpdated ? ((this.center.y + 0.5) * this.aspectRatio) / oldAspectRatio - 0.5 : this.center.y, false);
    }

    @action setFrameInfo = (frameInfo: FrameInfo) => {
        this.frameInfo = frameInfo;
    };
}
