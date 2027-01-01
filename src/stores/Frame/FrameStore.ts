import type {NumberRange} from "@blueprintjs/core";
import * as AST from "ast_wrapper";
import {CARTA} from "carta-protobuf";
import {action, autorun, computed, type IReactionDisposer, makeObservable, observable, reaction, untracked} from "mobx";
import type {HistogramWithQuartiles, RegionGeometry, SkyDirections} from "utilities";

import {AppToaster, WarningToast} from "components/Shared";
import {NumberFormatType, Polarizations, RegionId, RestFrameShiftMode, SkyRefIs, SpectralSystem, SpectralType, SpectralUnit, SystemType, VelocityConvention} from "enums";
import {
    CatalogControlMap,
    type ChannelInfo,
    COMPUTED_POLARIZATIONS,
    ControlMap,
    type CursorInfo,
    FileCtypeInfo,
    FormatIntensityUnit,
    type FrameView,
    FULL_POLARIZATIONS,
    GenCoordinateLabel,
    GetFreqInGHz,
    GetInitialSpectralUnit,
    getIntensityFactor,
    GetSpectralTypeCode,
    HasNonlinearSpectralAxis,
    type IntensityConfig,
    IsSpectralCtype,
    IsSpectralSystemSupported,
    IsSpectralTypeSupported,
    IsSpectralUnitSupported,
    IsWavelengthDensityUnit,
    type PlaneIntensity,
    type Point2D,
    POLARIZATION_LABELS,
    PolarizationOfType,
    SPECTRAL_COORDS_SUPPORTED,
    SPECTRAL_DEFAULT_UNIT,
    SPECTRAL_TYPE_STRING,
    type SpectralInfo,
    type SpectralTypeSet,
    STANDARD_SPECTRAL_TYPE_SETS,
    type TileCoordinate,
    Transform2D,
    UNNAMED_POLARIZATION,
    type WCSPoint2D,
    type WorkspaceImagePlane,
    type WorkspaceRegionShape,
    ZoomPoint
} from "models";
import {BackendService, CatalogWebGLService, ContourWebGLService, NO_CHANNEL, TILE_SIZE, TileService} from "services";
import {AppStore, ChannelMapInnerOverlayStore, ChannelMapOuterOverlayStore, ImageViewOverlayStore, INITIAL_LAYOUT_ITEM, LogStore, type OverlayStore, PreferenceStore, PvPreviewOverlayStore} from "stores";
import {axesNameOf, axisLabelOf, isUsualSelection} from "stores/AxesDialogStore/axisSelection";
import {
    axisPositionMessagesOf,
    type AxisPositions,
    ColorbarStore,
    ContourConfigStore,
    ContourStore,
    isSamePlane,
    openedPositionsOf,
    PixelChanges,
    type Pixels,
    type PlaceAxes,
    placeAxesOf,
    type Plane,
    type PlaneNumbers,
    type RegionStore,
    RenderConfigStore,
    RestFreqStore,
    VectorOverlayConfigStore,
    VectorOverlayStore
} from "stores/Frame";
import {type ShapeInPixels} from "stores/ImageGeneration/ImageSelections";
import {type PvGeneratorWidgetStore} from "stores/Widgets";
import {
    add2D,
    ASTSettingsString,
    buildSwappedZWcsSettings,
    clamp,
    convertFreqMHzToSettingWCS as convertFreqMHzToSettingWCSUtility,
    convertFreqMHzToSettingWCSArray as convertFreqMHzToSettingWCSArrayUtility,
    convertRestFrameSpectralValue,
    convertSettingWCSToFreqMHz as convertSettingWCSToFreqMHzUtility,
    convertSettingWCSToFreqMHzArray as convertSettingWCSToFreqMHzArrayUtility,
    convertToNativeWCS as convertToNativeWCSUtility,
    displayVelocityFromRedshift,
    formattedArcsec,
    formattedFrequency,
    formattedSpectralValue,
    frequencyFromVelocity,
    getAngleInRad,
    getAnnulusWcsAxisScale,
    getDefaultWcsFormats,
    getFormattedWCSPoint,
    getNumberFormat,
    getPixelSizes,
    getPixelValueDecimals,
    getPixelValueFromWCS,
    getRegionGeometryFromPoints,
    getRegionPixelProperties,
    getRegionWcsProperties,
    GetRequiredTiles,
    getRestFrameSpectralTransform as getRestFrameSpectralTransformUtility,
    getSkyDirections,
    getSwappedDirAxisInfo,
    getTransformedChannel,
    getTransformedRegionProperties,
    getUnformattedWCSPoint,
    getValueFromArcsecString,
    histogramOf,
    isAstBad,
    isAstBadPoint,
    isRestFrameSpectralType,
    isSkySystem,
    isValidRedshift,
    isWCSStringFormatValid,
    minMax2D,
    multiply2D,
    ProtobufProcessing,
    redshiftFromRestFrameShift,
    restFrequencyFactorFromRedshift,
    rotate2D,
    round2D,
    scale2D,
    setAstStringSystem,
    setAstSystem,
    subtract2D,
    toFixed,
    transformPoint
} from "utilities";
import {formatChannelAxisValue, getDateDigits, type OtherChannelAxis, otherChannelAxisOf, positionInValues} from "utilities/axis/channelAxis";
import {RefusedRequestError} from "utilities/scripting/errors";
import {hasDateUnit, type TimeOfAxis, timesOfAxis} from "utilities/time/timeAxis";

import type {ImageMask} from "./ImageMask/imageMask";
import {MapLines} from "./MapLines/MapLines";
import {OverlayBeamStore} from "./OverlayBeamStore/OverlayBeamStore";
import {OverlayScaleBarStore} from "./OverlayScaleBarStore/OverlayScaleBarStore";
import {RegionSetStore} from "./Region/RegionSetStore";

/** The channel or the Stokes of a beam that belongs to all of them, as the backend sends it */
const ALL_PLACES = -1;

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
          /** The message that made the images. After a reconnect it is sent again as it was, because the units and the beams of now can be others. */
          message: CARTA.MomentCalculation.$Properties;
          source: FrameStore;
          regionId: number;
          moments: CARTA.Moment[];
          channelRange: {min: number; max: number};
          mask: CARTA.MomentMask;
          pixelRange: {min: number; max: number};
          /** The unit of `pixelRange`. Left out for the unit of the image. */
          pixelRangeUnit?: string;
          /** The rest frequency at the time of the request, in Hz. Left out if there was none. */
          restFreq?: number;
          /** The shape of the region when the images were made. Left out for the whole image. */
          regionShape?: WorkspaceRegionShape;
          /** The image that the region belonged to then, in whose pixels `regionShape` is. */
          regionShapeOwner?: FrameStore;
          /** The plane of the source when the request was sent. Left out for a restored request that has none. */
          plane?: WorkspaceImagePlane;
          /** The masks that the source had then. */
          masks?: readonly ImageMask[];
          /** The places of the source on its other axes then. */
          axisPositions?: AxisPositions;
      }
    | {
          type: "pv";
          message: CARTA.PvCalculation.$Properties;
          source: FrameStore;
          regionId: number;
          width: number;
          channelRange?: {min: number; max: number};
          reverse: boolean;
          regionShape?: WorkspaceRegionShape;
          regionShapeOwner?: FrameStore;
          plane?: WorkspaceImagePlane;
          masks?: readonly ImageMask[];
          axisPositions?: AxisPositions;
      }
    | {type: "hips"; query: CARTA.RemoteFileRequest.$Properties}
    | {
          type: "fitting";
          message: CARTA.FittingCalculation.$Properties;
          source: FrameStore;
          /** The region of the fit. 0 is the field of view in `fovInfo`, and -1 is the whole image. */
          regionId: number;
          fovInfo?: ShapeInPixels;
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
          masks?: readonly ImageMask[];
          axisPositions?: AxisPositions;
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

/** The value of the pixels of a PV preview that have none, as the shaders take it. */
export const PREVIEW_NO_VALUE = Math.fround(-3.402823466e38);

export type ZoomAxis = "x" | "y";
type BeamProperties = {x: number; y: number; majorAxis: number; minorAxis: number; angle: number; beamAreaPixels: number; beamArea: number; overlayBeamSettings: OverlayBeamStore};

/** A plane whose picture and histogram are on the screen. */
export interface ShownPlane extends Plane {
    /** Undefined if the plane could not be read */
    readonly histogram: HistogramWithQuartiles | undefined;
}

/** The units of the polarizations that do not have that of the image */
const POLARIZATION_UNITS = new Map<number, string>([
    [Polarizations.Pangle, "degree"],
    [Polarizations.PFtotal, "%"],
    [Polarizations.PFlinear, "%"]
]);

/** The system and the number formats that world coordinates are written in, as {@link FrameStore.shownSky} and {@link FrameStore.shownFormats} give them */
export interface ExpectedCoordinates {
    system: string;
    x: string;
    y: string;
}

export class FrameStore {
    private static readonly CursorInfoMaxPrecision = 25;
    private static readonly ZoomInertiaDuration = 250;
    private static readonly CursorMovementDuration = 250;

    private spectralFrame: AST.SpecFrame | null = null;
    /** Whether the values along the depth axis are not known, although the header says that it is spectral, such as WAVE-TAB. Only the channels are shown then. */
    private isSpectralAxisWithoutValues: boolean = false;
    private readonly controlMaps: Map<FrameStore, ControlMap> = new Map<FrameStore, ControlMap>();
    private readonly catalogControlMaps: Map<FrameStore, CatalogControlMap> = new Map<FrameStore, CatalogControlMap>();
    private readonly framePixelRatio: number = 1.0;
    private readonly backendService: BackendService;
    private readonly logStore: LogStore;
    private readonly initialCenter: Point2D;
    public readonly pixelUnitSizeArcsec: Point2D | null;

    private spectralTransformAST: AST.FrameSet | null = null;
    private cachedTransformedWcsInfo: AST.FrameSet | null = null;
    /** The image that the zoom was last fitted to, which can be a matched image, and the zoom of that fit. */
    private lastFit: {frame: FrameStore; zoom: number} | undefined;
    private zoomTimeoutHandler: ReturnType<typeof setTimeout> | undefined;

    private dirAxis: number = -1;
    private dirAxisSize: number = -1;
    private dirAxisFormat: string = "";
    private depthAxisFormat: string = "";
    private hasNoCoordinates = false;

    public requiredFrameViewForRegionRender: FrameView;

    public wcsInfo: AST.FrameSet;
    public readonly wcsInfoForTransformation: AST.FrameSet;
    @observable public wcsInfoOffset: AST.FrameSet | undefined = undefined;
    public readonly wcsInfo3D: AST.FrameSet;
    /** A copy of `wcsInfo3D` with the rest frequency of the file. It is there only after the user sets another one. */
    private fileWcsInfo3D: AST.FrameSet | null = null;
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
    private rasterFactorDisposer?: IReactionDisposer;
    @observable public isDisposed = false;

    public restFreqStore: RestFreqStore;

    public readonly renderConfig: RenderConfigStore;
    public readonly contourConfig: ContourConfigStore;
    public readonly vectorOverlayConfig: VectorOverlayConfigStore;
    public readonly vectorOverlayStore: VectorOverlayStore;
    /** The contours and vectors in the channel map, whose channels are not that of the image. */
    public readonly mapLines: MapLines = new MapLines(this);

    public pointShapeCache: CARTA.PointAnnotationShape;

    // Region set for the current frame. Accessed via regionSet, to take into account region sharing
    @observable private readonly frameRegionSet: RegionSetStore;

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
    @observable cursorValue: (Plane & {position: Point2D; value: number}) | undefined = undefined;
    @observable isCursorMoving: boolean = false;
    @observable zoomLevel: number = 1;
    @observable axisZoomLevel: Point2D = {x: 1, y: 1};
    @observable zoomAxis: ZoomAxis = "x";
    /** The plane that the user chose last */
    @observable.ref chosen: Plane;
    /** The plane that the backend was asked for last. It is on the screen when `shown` has it too. A calculation that starts now is of its pixels. */
    @observable.ref requested: Plane;
    /** The pixels that the backend has now. What arrives is of these, until the backend answers that it has the requested ones. */
    @observable.ref backendPixels: Pixels;
    /** Changes the pixels of the planes above. `AppStore` tells the backend, too. */
    readonly pixelChanges: PixelChanges;
    /** What is on the screen. Undefined until the first plane of the image arrives. Each change makes a new object. */
    @observable.ref shown: ShownPlane | undefined = undefined;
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
    /** The title text that the image has as long as the user sets no other. */
    @observable defaultTitleText: string;
    @observable overlayBeamSettings: OverlayBeamStore = new OverlayBeamStore();
    @observable overlayScaleBarSettings: OverlayScaleBarStore = new OverlayScaleBarStore();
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

    /** Whether the axes were chosen when the file was opened. Otherwise the backend took the usual ones. */
    @observable hasChosenAxes: boolean = false;

    /** The axes that the image shows, such as "FREQ by TIME", if they are not the usual ones of its file */
    @computed get chosenAxesName(): string | undefined {
        const {axes, selectedAxes} = this.imageDescription ?? {};
        return this.hasChosenAxes && axes && selectedAxes && !isUsualSelection(axes, selectedAxes) ? axesNameOf(axes, selectedAxes) : undefined;
    }

    @computed get filename(): string {
        const extensionName = this.imageDescription?.extensionName;
        // Files such as ASDF have only names, and no numbers.
        const extName = extensionName && extensionName !== this.frameInfo.hdu ? `_${extensionName}` : "";
        const name = this.frameInfo.hdu && this.frameInfo.hdu !== "" && this.frameInfo.hdu !== "0" ? `${this.frameInfo.fileInfo.name}.HDU_${this.frameInfo.hdu}${extName}` : this.frameInfo.fileInfo.name;
        return this.chosenAxesName ? `${name} (${this.chosenAxesName})` : name;
    }

    private get imageDescription(): CARTA.ImageDescription.$Properties | null | undefined {
        return this.frameInfo?.fileInfoExtended?.description;
    }

    /** Returns an axis of the file. The first axis is number 1. */
    private getImageAxis(axisNumber: number): CARTA.ImageAxis.$Properties | undefined {
        return this.imageDescription?.axes?.[axisNumber - 1];
    }

    /** The unique identifier of the frame. */
    @computed get id(): number {
        return this.frameInfo?.fileId;
    }

    @computed get centerMovement(): Point2D {
        return subtract2D(this.initialCenter, this.center);
    }

    @computed get isAxisZoomable(): boolean {
        return this.isPVImage || this.isSwappedZ || this.isMixedPlane || this.isPreview;
    }

    @computed get effectiveZoomLevel(): Point2D {
        return this.isAxisZoomable ? this.axisZoomLevel : {x: this.zoomLevel, y: this.zoomLevel};
    }

    /** The regions that belong to this image, also while it is matched. {@link regionSet} gives the ones that it shows. */
    get ownRegionSet(): RegionSetStore {
        return this.frameRegionSet;
    }

    /** The regions of the image that its spatial reference cannot show. */
    get setAsideRegions(): RegionStore[] {
        return this.frameRegionSet.setAsideRegions;
    }

    @computed get regionSet(): RegionSetStore {
        if (this.spatialReference) {
            return this.spatialReference.regionSet;
        } else {
            return this.frameRegionSet;
        }
    }

    /** The cursor in the pixels of this image. A matched image has its own one. */
    get cursorRegion(): RegionStore | undefined {
        return this.frameRegionSet.regions[0];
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
        return !this.isPVImage && !this.isUVImage && !this.isSwappedZ && !this.isMixedPlane;
    }

    /** The system that the image shows on the sky. See {@link OverlayGlobalSettings.getShownSky}. */
    @computed.struct get shownSky() {
        return AppStore.Instance.overlaySettings.global.getShownSky(this);
    }

    /** The formats of the shown coordinates on the sky. Undefined without them. */
    @computed.struct get shownFormats() {
        return this.shownSky && AppStore.Instance.overlaySettings.numbers.getFormats(this.shownSky.system);
    }

    /** Whether the image has world coordinates that the sky systems do not change, such as those of a PV or UV image or a waterfall. It shows them, or its pixels. */
    get hasOnlyOwnWorldCoordinates(): boolean {
        return !this.isNormalImage && !this.hasNoCoordinates;
    }

    /** The system of the sky axis of an image that keeps its own coordinates, such as the right ascension by frequency. Undefined if it has none, or if the file does not name it. */
    @computed get ownSkySystem(): SystemType | undefined {
        const skyAxes = [this.dirXNumber, this.dirYNumber];
        if (!this.hasOnlyOwnWorldCoordinates || !this.renderedAxesNumbers.some(axis => skyAxes.includes(axis))) {
            return undefined;
        }
        // One axis alone loses its system in AST.
        const sky = AST.readFrameSet(this.frameInfo.fileInfoExtended.astFrameSet, skyAxes);
        const system = sky && AST.getString(sky, "System");
        AST.deleteObject(sky);
        return isSkySystem(system) ? system : undefined;
    }

    /** Whether the pixels are square. Those of an image without coordinates are, because it is shown so. Regions can be rotated only on such an image. */
    get hasSquarePixels(): boolean {
        return isFinite(this.framePixelRatio) ? this.framePixelRatio === 1.0 : !this.isStretchedToView;
    }

    /** Whether world coordinates can be used to enter positions and sizes on the image */
    get hasSquareWorldPixels(): boolean {
        return isFinite(this.framePixelRatio) && this.hasSquarePixels;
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
            if (this.cachedTransformedWcsInfo) {
                AST.deleteObject(this.cachedTransformedWcsInfo);
                this.cachedTransformedWcsInfo = null;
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

    get headerUnit(): string | undefined {
        return this.imageDescription?.unit || undefined;
    }

    @computed get requiredUnit() {
        if (this.headerUnit) {
            return POLARIZATION_UNITS.get(this.requiredPolarization) ?? this.headerUnit;
        }
        return undefined;
    }

    /** `requiredUnit` as it is shown, with superscripts for a long unit */
    @computed get shownUnit(): string | undefined {
        return this.requiredUnit && FormatIntensityUnit(this.requiredUnit);
    }

    @computed get isMasked(): boolean {
        return this.masks.length > 0;
    }

    /** The numbers of the polarizations, in the order of `polarizationInfo`: the index in the file, or the type of a computed polarization. */
    @computed get stokesNumbers(): number[] {
        const count = this.stokesOptions.length;
        return this.polarizations.length ? this.polarizations.map((polarization, index) => (index < count ? index : polarization)) : [0];
    }

    /** The unit of the pixels of a polarization, as the user sees it */
    shownUnitOf(stokes: number): string | undefined {
        if (!this.headerUnit) {
            return undefined;
        }
        const polarizationUnit = stokes >= Math.max(this.stokesOptions.length, 1) ? POLARIZATION_UNITS.get(stokes) : undefined;
        return polarizationUnit ?? FormatIntensityUnit(this.headerUnit);
    }

    maskOf(stokes: number): ImageMask | undefined {
        return this.masks.find(mask => mask.stokes === stokes);
    }

    /** How many changes of the masks wait or are on their way */
    @observable private maskChangeCount = 0;

    get isChangingMasks(): boolean {
        return this.maskChangeCount > 0;
    }

    @action noteMaskChange(isBeginning: boolean) {
        this.maskChangeCount += isBeginning ? 1 : -1;
    }

    /** Only keeps the masks. `AppStore.applyMasks` tells the backend, too. */
    @action setMasks = (masks: readonly ImageMask[]) => {
        this.pixelChanges.choose({masks});
        this.pixelChanges.confirm({masks});
    };

    /** The masks that the backend has for the image */
    get masks(): readonly ImageMask[] {
        return this.backendPixels.masks;
    }

    /** Whether the backend does not have the chosen pixels yet. */
    @computed get isChangingPixels(): boolean {
        return this.chosen.pixels !== this.backendPixels;
    }

    /** The axes with more than one place that the image neither shows nor steps through, such as time. `AppStore.setAxisPositions` goes to other places. */
    @computed get axesWithPlaces(): PlaceAxes {
        return placeAxesOf(this.imageDescription);
    }

    /** What the axes are used for, with the chosen places, to open the image again. Undefined if the backend does not say it. */
    get axesSelection(): CARTA.ImageAxesSelection.$Properties | undefined {
        const selected = this.imageDescription?.selectedAxes;
        return selected ? {...selected, positions: axisPositionMessagesOf(this.chosen.pixels.axisPositions)} : undefined;
    }

    /** Whether the beams belong to channels. Each channel of the channel map then shows its own. */
    @computed get shouldShowBeamForAllChannels(): boolean {
        return !this.isSwappedZ && this.frameInfo.fileInfoExtended.depth > 1 && this.frameInfo.beamTable.some(beam => (beam.channel ?? ALL_PLACES) !== ALL_PLACES);
    }

    @computed get beamProperties(): BeamProperties | null {
        return this.getBeamProperties();
    }

    getBeamProperties = (options: {stokes?: number; channel?: number} = {}): BeamProperties | null => {
        const {stokes = this.chosen.stokes, channel = this.chosen.channel} = options;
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

    /** The reference pixel of the sky in the shown axes, or the center of an image without one */
    private get skyReferencePixel(): Point2D {
        const [x, y] = this.renderedAxesNumbers.map(axisNumber => this.getImageAxis(axisNumber)?.referencePixel);
        const {width, height} = this.frameInfo.fileInfoExtended;
        return x != null && y != null ? {x, y} : {x: (width - 1) / 2, y: (height - 1) / 2};
    }

    /**
     * The directions to the north and to the east at the reference pixel, in pixels of the image. They are those of the coordinates of the
     * file, because the position angles in the file are from its north. Undefined without coordinates of the sky, and at a pole.
     */
    @computed private get skyDirections(): SkyDirections | undefined {
        const wcsCopy = this.isValidWcs ? this.copyDefaultSkyFrameSet() : undefined;
        if (!wcsCopy) {
            return undefined;
        }
        try {
            const directions = getSkyDirections(wcsCopy, this.skyReferencePixel, this.isYX);
            const pixelSize = getAngleInRad(this.pixelUnitSizeArcsec?.y ?? 1);
            return directions && {north: scale2D(directions.north, pixelSize), east: scale2D(directions.east, pixelSize)};
        } finally {
            AST.deleteObject(wcsCopy);
        }
    }

    /**
     * Returns the direction of a position angle, in radians from the X axis toward the Y axis. The image is seen in the pixels of its spatial
     * reference if it is matched. Without coordinates of the sky, the north is up and the east is to the left.
     *
     * @param positionAngle - in degrees, from the north to the east
     * @param isDrawnOnReference - whether what is drawn follows the sky of the reference, as contours do. The image itself is only turned and scaled.
     */
    getDirectionOfPositionAngle = (positionAngle: number, isDrawnOnReference: boolean = false): number => {
        const angle = (positionAngle * Math.PI) / 180;
        const {north, east} = this.skyDirections ?? {north: {x: 0, y: 1}, east: {x: -1, y: 0}};
        const direction = {x: Math.cos(angle) * north.x + Math.sin(angle) * east.x, y: Math.cos(angle) * north.y + Math.sin(angle) * east.y};
        if (isDrawnOnReference && this.spatialTransformAST) {
            const position = this.skyReferencePixel;
            const [start, end] = [position, add2D(position, direction)].map(point => transformPoint(this.spatialTransformAST!, point));
            const {x, y} = subtract2D(end, start);
            if (isFinite(x) && isFinite(y)) {
                return Math.atan2(y, x);
            }
        }
        return Math.atan2(direction.y, direction.x) + (this.spatialTransform?.rotation ?? 0);
    };

    @computed get beamAllChannels(): CARTA.Beam.$Properties[] {
        return this.getBeamsForStokes(this.chosen.stokes);
    }

    /** Returns the beam of each channel. Its axes are NaN in a channel without a beam. */
    private getBeamsForStokes = (stokes: number): CARTA.Beam.$Properties[] => {
        const channels = this.channelInfo?.indexes ?? (this.frameInfo.fileInfoExtended.depth === 1 ? [0] : []);
        const beams = channels.map(channel => this.getBeam(channel, stokes));
        return beams.some(beam => beam) ? beams.map(beam => beam ?? {majorAxis: NaN, minorAxis: NaN, pa: NaN}) : [];
    };

    /** The key of a beam. An axis with one place has the same beam, whether it is for that place or for all. */
    private getBeamKey = (channel: number, stokes: number): string => {
        const {depth, stokes: stokesCount} = this.frameInfo.fileInfoExtended;
        return `${depth > 1 && !this.isSwappedZ ? channel : ALL_PLACES}_${stokesCount > 1 ? stokes : ALL_PLACES}`;
    };

    @computed private get beamLookup(): Map<string, CARTA.Beam.$Properties> {
        const beamLookup = new Map<string, CARTA.Beam.$Properties>();
        for (const beam of this.frameInfo.beamTable) {
            const key = this.getBeamKey(beam.channel ?? ALL_PLACES, beam.stokes ?? ALL_PLACES);
            if (!beamLookup.has(key)) {
                beamLookup.set(key, beam);
            }
        }
        return beamLookup;
    }

    private getBeam = (channel: number, stokes: number): CARTA.Beam.$Properties | undefined => {
        const places = [
            [channel, stokes],
            [channel, ALL_PLACES],
            [ALL_PLACES, stokes],
            [ALL_PLACES, ALL_PLACES]
        ];
        for (const [beamChannel, beamStokes] of places) {
            const beam = this.beamLookup.get(this.getBeamKey(beamChannel, beamStokes));
            if (beam) {
                return beam;
            }
        }
        return undefined;
    };

    @computed get hasVisibleBeam(): boolean {
        return this.beamProperties ? this.beamProperties.overlayBeamSettings.isVisible : false;
    }

    /** Whether the image has the celestial pixel scale that a scale bar needs. */
    get hasScaleBarSupport(): boolean {
        const pixelSize = this.pixelUnitSizeArcsec;
        return !!pixelSize && isFinite(pixelSize.x) && pixelSize.x > 0;
    }

    @computed get channelInfo(): ChannelInfo | undefined {
        if (!this.frameInfo || !this.frameInfo.fileInfoExtended || this.frameInfo.fileInfoExtended.depth <= 1) {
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

        if (this.otherChannelAxis) {
            const {values} = this.otherChannelAxis;
            return {
                fromWCS: true,
                indexes,
                values,
                getChannelIndexWCS: value => (isFinite(value) ? getChannelIndexSimple(positionInValues(values, value)) : 0),
                getChannelIndexSimple
            };
        }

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
            channel: this.shownChannel, // default spectral channel index is along z-axis
            spectralString: ""
        };

        if (this.isSwappedZ) {
            // re-assign spectral channel index along x- or y-axis
            spectralInfo.channel = this.spectral === 1 ? (this.cursorValue?.position.x ?? this.shownChannel) : (this.cursorValue?.position.y ?? this.shownChannel);
        }

        if (this.frameInfo.fileInfoExtended.depth > 1) {
            // dummy variable to update velocity when the rest freq for spectral transform is changed
            /* eslint-disable @typescript-eslint/no-unused-vars */
            const spectralType = this.spectralAxis?.type;
            const channelInfo = this.channelInfo;
            const restFreq = this.restFreqStore.restFreqInHz;

            // The channels are along another axis if the spectral axis is that of x or y.
            const value = this.isSwappedZ && this.channelInfo?.fromWCS ? this.getSpectralValuesInNativeWcs([spectralInfo.channel])?.[0] : undefined;
            const {spectralString, velocityString, freqString} = this.getFreqWithChannel(spectralInfo.channel, value);
            spectralInfo.spectralString = spectralString;
            spectralInfo.velocityString = velocityString;
            spectralInfo.freqString = freqString;
        }

        return spectralInfo;
    }

    @computed get isPVImage(): boolean {
        const [axis1Number, axis2Number] = this.renderedAxesNumbers;
        return (this.isOffsetAxis(axis1Number) && this.isSpectralAxis(axis2Number)) || (this.isOffsetAxis(axis2Number) && this.isSpectralAxis(axis1Number));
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
        return this.getImageAxis(axisNumber)?.kind === CARTA.AxisKind.AXIS_SPECTRAL;
    }

    private isOffsetAxis(axisNumber: number): boolean {
        return /offset|position|distance/i.test(this.getImageAxis(axisNumber)?.type ?? "");
    }

    @computed get intensityConfig(): IntensityConfig {
        return this.getIntensityConfig();
    }

    /** The value of each channel along the spectral axis, in the unit of the file. An image with one channel, such as a continuum image, has that of its header. */
    private get nativeSpectralValues(): number[] | undefined {
        if (this.channelInfo) {
            return this.channelInfo.values;
        }
        const axis = this.frameInfo.fileInfoExtended.depth === 1 && this.spectralNumber > 0 ? this.getImageAxis(this.spectralNumber) : undefined;
        return axis?.length === 1 && axis.referencePixel === 0 && typeof axis.referenceValue === "number" && isFinite(axis.referenceValue) ? [axis.referenceValue] : undefined;
    }

    /** Returns the factor from the values of another image to those of this one, for the shown channels. Undefined if their units cannot be converted. */
    getIntensityFactorFrom(other: FrameStore): number | undefined {
        return getIntensityFactor(other.shownPlaneIntensity, this.shownPlaneIntensity);
    }

    private get shownPlaneIntensity(): PlaneIntensity {
        // An angle or a fraction of polarization has its own unit, and not that of the image.
        const polarizationUnit = POLARIZATION_UNITS.get(this.polarizations[this.polarizationIndexOf(this.shownStokes)]);
        return {config: polarizationUnit ? {nativeIntensityUnit: polarizationUnit} : this.intensityConfig, channel: this.shownChannel};
    }

    /** The frequency of all channels, if they are not spectral and the frequency is another axis at one place. Undefined if there is none. */
    @computed private get frequencyOfPlaceInGHz(): number | undefined {
        const axes = this.imageDescription?.axes ?? [];
        const index = this.otherChannelAxis ? axes.findIndex(({kind, type}) => kind === CARTA.AxisKind.AXIS_SPECTRAL && type?.trim().startsWith("FREQ")) : -1;
        const place = this.backendPixels.axisPositions.get(index);
        const value = place === undefined ? undefined : otherChannelAxisOf(axes[index]).values[place];
        const frequency = value === undefined ? NaN : GetFreqInGHz(axes[index].unit ?? undefined, value);
        return isFinite(frequency) ? frequency : undefined;
    }

    getIntensityConfig = (polarization?: Polarizations): IntensityConfig => {
        const stokes = polarization === undefined ? -1 : this.stokesOptions.findIndex(option => option.value === polarization);
        return this.intensityConfigOf(stokes < 0 ? undefined : stokes);
    };

    /** What the conversion of units needs to know about one Stokes, or about the selected one. */
    intensityConfigOf = (stokes?: number): IntensityConfig => {
        const config: IntensityConfig = {nativeIntensityUnit: this.headerUnit ?? ""};
        const beams = stokes === undefined ? this.beamAllChannels : this.getBeamsForStokes(stokes);
        if (beams?.length) {
            config["bmaj"] = beams.map(b => b.majorAxis ?? 0);
            config["bmin"] = beams.map(b => b.minorAxis ?? 0);
            if (this.spectralAxis?.type?.code === "FREQ") {
                config["freqGHz"] = this.nativeSpectralValues?.map(x => GetFreqInGHz(this.spectralAxis?.type.unit, x));
            } else if (this.spectralAxis?.type?.code === "VRAD") {
                config["freqGHz"] = this.nativeSpectralValues?.map(x => {
                    const velocityMS = this.spectralAxis?.type.unit === SpectralUnit.KMS ? x * 1e3 : x;
                    const frequency = frequencyFromVelocity(velocityMS, this.restFreqStore?.customRestFreq?.value);
                    return GetFreqInGHz(this.restFreqStore?.customRestFreq?.unit, frequency);
                });
            } else if (this.frequencyOfPlaceInGHz !== undefined) {
                config["freqGHz"] = beams.map(() => this.frequencyOfPlaceInGHz!);
            }
        }

        if (this.pixelUnitSizeArcsec && isFinite(this.pixelUnitSizeArcsec.x) && isFinite(this.pixelUnitSizeArcsec.y)) {
            config["cdelta1"] = getAngleInRad(this.pixelUnitSizeArcsec.x);
            config["cdelta2"] = getAngleInRad(this.pixelUnitSizeArcsec.y);
        }
        if (this.isSpectralCoordinateConvertible && IsWavelengthDensityUnit(this.headerUnit)) {
            config["wavelengths"] = AST.transformSpectralPointArray(this.spectralFrame, SpectralType.WAVE, SpectralUnit.M, null, this.channelInfo?.values);
        }
        return config;
    };

    /** What the channels are if they are not spectral, such as times. Undefined for spectral channels, and if a shown axis is spectral. */
    @computed get otherChannelAxis(): OtherChannelAxis | undefined {
        const channel = this.imageDescription?.selectedAxes?.channel;
        const axis = channel == null ? undefined : this.imageDescription?.axes?.[channel];
        const isOther = axis && channel != null && !this.isSpectralAxis(channel + 1) && !this.isSwappedZ && this.frameInfo.fileInfoExtended.depth > 1;
        return isOther ? otherChannelAxisOf(axis) : undefined;
    }

    /** Returns the value of a channel for the user, such as a date, if the channels are not spectral. */
    formatOtherChannelValue(value: number): string {
        return this.otherChannelAxis ? formatChannelAxisValue(this.otherChannelAxis, value) : "";
    }

    /** Returns the texts of a channel. `spectralValue`: in the unit of the axis, that of the channel by default */
    getFreqWithChannel(channel: number, spectralValue: number | undefined = this.channelInfo?.values[channel]) {
        if (this.otherChannelAxis) {
            const {name, values, isDate} = this.otherChannelAxis;
            return {spectralString: values[channel] === undefined ? "" : `${name}${isDate ? " (UTC)" : ""}: ${this.formatOtherChannelValue(values[channel])}`, velocityString: "", freqString: ""};
        }
        const result: {spectralString: string; velocityString: string; freqString: string} = {spectralString: "", velocityString: "", freqString: ""};
        const spectralType = this.spectralAxis?.type;
        if (!spectralType?.name || !this.channelInfo || spectralValue === undefined || !isFinite(spectralValue)) {
            return {spectralString: "", velocityString: "", freqString: ""};
        }
        const specsys = this.spectralAxis?.specsys;
        const spectralSystemSuffix = this.spectralSystem ? ` (${this.spectralSystem})` : "";
        const {values} = this.channelInfo;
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
            // convert frequency to velocity, which needs the rest frequency
            const velocityVal = !this.restFreqStore.restFreqInHz ? undefined : this.astSpectralTransform(SpectralType.VRAD, SpectralUnit.KMS, this.spectralSystem, freqVal);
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
            const freqGHz = !this.restFreqStore.restFreqInHz ? undefined : this.astSpectralTransform(SpectralType.FREQ, SpectralUnit.GHZ, this.spectralSystem, velocityVal);
            if (freqGHz !== undefined && isFinite(freqGHz)) {
                result.freqString = `Frequency: ${formattedFrequency(freqGHz)}`;
            }
        } else if (this.isSpectralCoordinateConvertible && (spectralType.code === "WAVE" || spectralType.code === "AWAV")) {
            const unit = this.initialSpectralUnit;
            const value = spectralValue;
            const wavelength = unit && unit !== spectralType.unit ? this.astSpectralTransform(spectralType.code as SpectralType, unit, null, value) : value;
            if (unit && wavelength !== undefined && isFinite(wavelength)) {
                const shownUnit = unit === SpectralUnit.ANGSTROM ? "Å" : unit === SpectralUnit.UM ? "µm" : unit;
                result.spectralString = `${spectralType.name}${specsys ? ` (${specsys})` : ""}: ${toFixed(wavelength, 4)} ${shownUnit}`;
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
        const selected = this.imageDescription?.selectedAxes;
        if (selected) {
            return [(selected.x ?? 0) + 1, (selected.y ?? 0) + 1];
        }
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
        return this.toFrameSetAxis(this.dirXNumber);
    }

    /** The axes of the file in the AST frame set, from 1, in their order there: the two shown ones, and the one of the channels */
    @computed private get frameSetAxes(): number[] {
        const selected = this.imageDescription?.selectedAxes;
        if (selected) {
            // An image with one channel can have no channel axis. Its spectral axis still tells the frequency.
            return [(selected.x ?? 0) + 1, (selected.y ?? 0) + 1, selected.channel == null ? this.spectralNumber : selected.channel + 1].filter((axis, i, axes) => axis > 0 && axes.indexOf(axis) === i);
        }
        const {dirXNumber, dirYNumber, stokesNumber} = this;
        const shownAxes = [dirXNumber, dirYNumber, this.spectralNumber, this.depthNumber];
        const last = Math.max(...shownAxes);
        const axes = Array.from({length: Math.max(last, this.imageDescription?.axes?.length ?? 0, Number(this.dimension) + 1)}, (_, i) => i + 1);
        // Stokes, and any other axis that is not shown and comes before one that is, such as time
        const isOther = (axis: number) => dirXNumber > 0 && dirYNumber > 0 && axis < last && !shownAxes.includes(axis);
        return axes.filter(axis => axis !== stokesNumber && !isOther(axis));
    }

    private toFrameSetAxis(axisNumber: number): number {
        return this.frameSetAxes.indexOf(axisNumber) + 1;
    }

    /** Whether the coordinates of the image change with a place on an axis that is not shown, such as time. They are read for the places that the image was opened with. */
    @computed get hasCoordinatesOfOnePlace(): boolean {
        return AST.dependsOnAxes(
            this.frameInfo.fileInfoExtended.astFrameSet,
            Array.from(this.axesWithPlaces.keys(), axis => axis + 1)
        );
    }

    // Y direction axis number in the AST frame set
    get dirY(): number {
        return this.toFrameSetAxis(this.dirYNumber);
    }

    // Spectral axis number in the AST frame set
    get spectral(): number {
        return this.toFrameSetAxis(this.spectralNumber);
    }

    get isXY(): boolean {
        return this.dirX === 1 && this.dirY === 2;
    }

    get isYX(): boolean {
        return this.dirX === 2 && this.dirY === 1;
    }

    /**
     * Whether the user chose two axes that are not both on the sky, such as the frequency and the time, or the right ascension and the
     * frequency with the declination at one place. PV images, and cubes with the declination as the channels, have their own ways.
     */
    @computed get isMixedPlane(): boolean {
        const selected = this.imageDescription?.selectedAxes;
        if (!selected || this.isPVImage || this.isUVImage || this.isSwappedZ) {
            return false;
        }
        const kinds = this.renderedAxesNumbers.map(axisNumber => this.getImageAxis(axisNumber)?.kind);
        const isSky = kinds.map(kind => kind === CARTA.AxisKind.AXIS_LONGITUDE || kind === CARTA.AxisKind.AXIS_LATITUDE);
        return isSky[0] !== isSky[1] || kinds.some(kind => kind === CARTA.AxisKind.AXIS_TIME || kind === CARTA.AxisKind.AXIS_SPECTRAL);
    }

    get isSwappedZ(): boolean {
        if (this.imageDescription?.selectedAxes && !this.isPVImage && !(this.dirX > 0 && this.dirY > 0)) {
            return false;
        }
        return (this.spectral === 1 && (this.dirX === 2 || this.dirY === 2)) || (this.spectral === 2 && (this.dirX === 1 || this.dirY === 1));
    }

    /** Whether the channels have values: spectral ones, or others such as times. */
    get isSpectralChannel(): boolean {
        return this.spectral === 3 || !!this.otherChannelAxis;
    }

    get channelType(): string {
        if (this.isSwappedZ) {
            let dirName = this.getImageAxis(this.depthNumber)?.type || "Unknown";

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
        return this.otherChannelAxis?.name ?? "Channel";
    }

    /** The observation time as MJD in UTC, or undefined if the file has none. */
    @computed get obsTimeMjdUtc(): number | undefined {
        return this.imageDescription?.observationMjd ?? undefined;
    }

    /** The time axis of the image, if it is its channel axis or has a place of its own. Undefined for an axis with one time. */
    @computed get timeAxis(): {axis: number; isChannelAxis: boolean; unit: string; times: TimeOfAxis[]} | undefined {
        const channelAxis = this.imageDescription?.selectedAxes?.channel;
        const axes = this.imageDescription?.axes ?? [];
        const axis = axes.findIndex(({kind, length}, i) => kind === CARTA.AxisKind.AXIS_TIME && (length ?? 0) > 1 && (i === channelAxis || this.axesWithPlaces.has(i)));
        return axis < 0 ? undefined : {axis, isChannelAxis: axis === channelAxis, unit: axes[axis].unit ?? "", times: timesOfAxis(axes[axis])};
    }

    /** The axes of `axesWithPlaces` with their names for the user. The time comes first. */
    @computed get placeAxes(): {axis: number; name: string; length: number}[] {
        const axes = this.imageDescription?.axes ?? [];
        const names = new Map<string, number>();
        return Array.from(this.axesWithPlaces, ([axis, {length}]) => ({axis, name: axisLabelOf(axes, axis), length: length ?? 0}))
            .sort((a, b) => Number(b.axis === this.timeAxis?.axis) - Number(a.axis === this.timeAxis?.axis))
            .map(({axis, name, length}) => {
                const count = (names.get(name) ?? 0) + 1;
                names.set(name, count);
                return {axis, name: count > 1 ? `${name} ${count}` : name, length};
            });
    }

    /** The axes that have a slider of their own in the Animator. Time has another slider. */
    @computed get sliderAxes(): {axis: number; name: string; length: number}[] {
        return this.placeAxes.filter(({axis}) => axis !== this.timeAxis?.axis);
    }

    /** The place on the time axis that the user chose, or undefined without a time axis. */
    get requiredTimeIndex(): number | undefined {
        return this.timeAxis && (this.timeAxis.isChannelAxis ? this.chosen.channel : this.chosen.pixels.axisPositions.get(this.timeAxis.axis));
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
            const value = AST.transform3DPoint(this.wcsInfo3D, coord[0], coord[1], this.chosen.channel, true);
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

        const wcs1 = wcs(this.chosen.channel);
        const wcs2 = wcs(this.chosen.channel + 1);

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
        const index = this.renderedAxesNumbers.findIndex(axisNumber => /uu/i.test(this.getImageAxis(axisNumber)?.type ?? ""));
        return index === -1 ? undefined : index + 1;
    }

    @computed get spectralAxis(): {valid: boolean; type: SpectralTypeSet; ctype: string; specsys: string; value: number} | undefined {
        if (this.otherChannelAxis) {
            const {name, type, unit, values} = this.otherChannelAxis;
            return {valid: false, type: {name, code: type, unit}, ctype: type, specsys: "", value: values[0]};
        }
        if (!this.imageDescription || this.spectralNumber <= 0) {
            return undefined;
        }

        const axis = this.getImageAxis(this.spectralNumber);
        const ctype = this.isSpectralAxisWithoutValues ? "" : (axis?.type?.trim().toUpperCase() ?? "");
        const typeCode = GetSpectralTypeCode(ctype);
        const standardType = STANDARD_SPECTRAL_TYPE_SETS.find(type => typeCode === type.code);
        // Files with the old names of AIPS, such as VELO-LSR, often have km/s and do not say so. No unit is better than a wrong one.
        const hasKnownUnit = typeCode === ctype || !ctype.startsWith("VELO");
        return {
            valid: !!standardType,
            type: standardType ? {name: standardType.name, code: standardType.code, unit: axis?.unit || (hasKnownUnit ? standardType.unit : "")} : {name: ctype, code: ctype, unit: ctype ? (axis?.unit ?? "") : ""},
            ctype,
            specsys: this.imageDescription.spectralSystem?.toUpperCase() ?? "",
            value: axis?.referenceValue ?? NaN
        };
    }

    @computed get isSpectralCoordinateConvertible(): boolean {
        if (!this.spectralAxis || (this.spectralAxis && !this.spectralAxis.valid) || !this.spectralFrame) {
            return false;
        }
        return IsSpectralTypeSupported(this.spectralAxis.type.code as string) && IsSpectralUnitSupported(this.spectralAxis.type.unit as string);
    }

    /** The unit that the values of the spectral axis are shown in at first */
    get initialSpectralUnit(): SpectralUnit | null {
        const {code, unit} = this.spectralAxis?.type ?? {};
        return code ? GetInitialSpectralUnit(code as SpectralType, unit, this.channelInfo?.values[0]) : null;
    }

    @computed get isSpectralSystemConvertible(): boolean {
        if (!this.spectralAxis || !this.spectralFrame) {
            return false;
        }
        // Other types, such as VELO, only show the values of the file
        return IsSpectralTypeSupported(this.spectralAxis.type.code) && IsSpectralSystemSupported(this.spectralAxis.specsys);
    }

    @computed get isSpectralAxisNonlinear(): boolean {
        return HasNonlinearSpectralAxis(this.frameInfo?.fileInfoExtended);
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

    @computed get channelValueBounds(): {min: number; max: number} | null {
        if (this.numChannels > 1 && this.channelValues) {
            const head = this.channelValues[0];
            const tail = this.channelValues[this.numChannels - 1];
            return head <= tail ? {min: head, max: tail} : {min: tail, max: head};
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

    /** The image and all that are spectrally matched to it. They change their channels together. */
    get spectralGroup(): FrameStore[] {
        return [this, ...this.spectralSiblings];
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

    /** Returns how many decimals a pixel value of the shown plane needs in exponential form */
    pixelValueDecimals(value: number): number {
        return getPixelValueDecimals(value, this.renderConfig?.histogram?.stdDev);
    }

    /** Whether the value under the cursor is of the shown plane and of the pixel that the cursor is in */
    @computed get isCursorValueCurrent(): boolean {
        if (!this.cursorValue || !this.cursorInfo) {
            return false;
        }

        const cursor = this.cursorInfo.posImageSpace;
        const pixel = round2D(this.isPreview && this.previewCursorValue ? this.previewCursorValue?.position : this.cursorValue.position);
        // The center of an image with an even size is between two pixels. The position in a matched image has rounding errors there.
        const halfPixel = 0.5 + 1e-6;
        const shown = this.shown ?? {...this.chosen, pixels: this.backendPixels};
        return isSamePlane(this.cursorValue, shown) && Math.abs(cursor.x - pixel.x) <= halfPixel && Math.abs(cursor.y - pixel.y) <= halfPixel;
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

    /** The plane that the image shows */
    private get requestedPlane() {
        const {channel, stokes} = this.requested;
        return {fileId: this.frameInfo.fileId, channel, stokes};
    }

    /** Whether the channel map draws the contours of this image, in all of its channels. */
    @computed private get hasMapContours(): boolean {
        const {channelMapStore} = AppStore.Instance;
        return !!channelMapStore?.isChannelMapEnabled && channelMapStore.contourFrames.includes(this);
    }

    /** Whether the channel map draws the vectors of this image. */
    @computed private get hasMapVectors(): boolean {
        const {channelMapStore} = AppStore.Instance;
        return !!channelMapStore?.isChannelMapEnabled && channelMapStore.vectorOverlayFrames.includes(this);
    }

    /** The progress of each contour level of the shown plane, or of all channels of the channel map, after new settings or another channel too. The contours from before stay until then. */
    @computed get contourLevelProgress(): number[] {
        const {isEnabled, levels} = this.contourConfig;
        if (this.hasMapContours) {
            return levels.map(level => this.mapLines.contourProgressOf(level));
        }
        return isEnabled ? (levels ?? []).map(level => this.contourStores.get(level)?.progressFor(this.requestedPlane) ?? 0) : [];
    }

    /** Whether contours of the shown plane are still on their way. */
    @computed get isWaitingForContours(): boolean {
        return this.contourLevelProgress.some(progress => progress < 1);
    }

    /** The progress of the vector overlay of the shown plane, after new settings or another channel too. */
    @computed get vectorOverlayProgress(): number {
        return this.hasMapVectors ? this.mapLines.vectorProgress : this.vectorOverlayStore.progressFor(this.requestedPlane);
    }

    /** The intensities of the shortest and the longest vector */
    @computed get vectorIntensityRange(): {min: number | undefined; max: number | undefined} {
        return this.hasMapVectors ? this.mapLines.intensityRange : this.vectorOverlayStore.intensityRange;
    }

    /** The vertices of a contour level that is drawn, and why it is missing. */
    contourResultOf(level: number): {vertices: number; failure: CARTA.Outcome.$Properties | undefined} {
        const store = this.contourStores.get(level);
        return this.hasMapContours ? this.mapLines.contourResultOf(level) : {vertices: store?.vertexCount ?? 0, failure: store?.failure};
    }

    /** Why the vectors cannot be drawn */
    get vectorOverlayFailure(): CARTA.Outcome.$Properties | undefined {
        return this.hasMapVectors ? this.mapLines.vectorFailure : this.vectorOverlayStore.failure;
    }

    /** Whether the vector overlay of the shown plane is still on its way. */
    @computed get isWaitingForVectorOverlay(): boolean {
        return this.vectorOverlayConfig.isEnabled && this.vectorOverlayProgress < 1;
    }

    @computed get contourProgress(): number {
        // Use -1 when there are no contours required
        if (!this.contourConfig.levels || !this.contourConfig.levels.length || !this.contourConfig.isEnabled) {
            return -1;
        }

        if (this.hasMapContours) {
            const progress = this.contourLevelProgress;
            return progress.reduce((sum, value) => sum + value, 0) / progress.length;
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

    /** The Stokes of the file, in its order. A Stokes without a known name keeps its place, with the value `UNNAMED_POLARIZATION`. */
    @computed get stokesOptions(): {value: number; label: string}[] {
        return (this.imageDescription?.stokesTypes ?? []).map((type, index) => {
            const value = PolarizationOfType(type);
            return value === undefined ? {value: UNNAMED_POLARIZATION, label: `Polarization ${index + 1}`} : {value, label: POLARIZATION_LABELS.get(Polarizations[value]) ?? ""};
        });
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
        return this.polarizations.map((polarization, index) => this.stokesOptions[index]?.label ?? POLARIZATION_LABELS.get(FULL_POLARIZATIONS.get(polarization) ?? "") ?? "");
    }

    /** The polarizations that have a name, which the coordinates of requests need. */
    @computed get coordinateOptions(): {value: string; label: string}[] {
        return this.polarizations.flatMap(polarization => {
            const name = FULL_POLARIZATIONS.get(polarization);
            return name ? [{value: name, label: POLARIZATION_LABELS.get(name) ?? ""}] : [];
        });
    }

    @computed get coordinateOptionsZ(): {value: string; label: string}[] {
        return this.coordinateOptions.map(({value, label}) => ({value: `${value}z`, label}));
    }

    @computed get requiredPolarization(): number {
        return this.polarizations?.[this.requiredPolarizationIndex];
    }

    @computed get requiredPolarizationInfo(): string {
        return this.polarizationInfo?.[this.requiredPolarizationIndex];
    }

    @computed get requiredPolarizationIndex(): number {
        return this.polarizationIndexOf(this.chosen.stokes);
    }

    /** Returns the index of a Stokes in the list of polarizations, where the computed ones come after the stored ones. */
    private polarizationIndexOf(stokes: number): number {
        return COMPUTED_POLARIZATIONS.has(stokes) && this.polarizations.includes(stokes) ? this.polarizations.indexOf(stokes) : stokes;
    }

    /**
     * Shows a plane that has arrived. Only a plane that the image asked for, or one of its animation, may come here.
     *
     * @param plane - The plane. It has no `histogram` if only more tiles of the shown plane have arrived, and if the plane could not be read.
     */
    @action show({channel, stokes, histogram, hasFailed, isPartial}: {channel: number; stokes: number; histogram?: HistogramWithQuartiles; hasFailed?: boolean; isPartial?: boolean}) {
        const {shown, renderConfig, backendPixels: pixels} = this;
        const plane = {channel, stokes, pixels};
        this.request(plane);
        renderConfig.setStokesIndex(this.polarizationIndexOf(stokes));
        // Tiles of the new pixels can come before their histogram. After a failure it may not come at all.
        const isWaiting = !isPartial && shown?.channel === channel && shown.stokes === stokes && shown.pixels !== pixels;
        if (histogram || hasFailed || !(shown && (isSamePlane(shown, plane) || isWaiting))) {
            this.shown = {...plane, histogram};
            renderConfig.applyChannelHistogram();
        }
    }

    /** Notes the plane that the backend is asked for. */
    @action request({channel, stokes}: PlaneNumbers) {
        if (channel !== this.requested.channel || stokes !== this.requested.stokes) {
            this.requested = {...this.requested, channel, stokes};
        }
    }

    /** The channel on the screen, or the chosen one until the first plane arrives */
    @computed get shownChannel(): number {
        return this.shown?.channel ?? this.chosen.channel;
    }

    /** The Stokes on the screen, or the chosen one until the first plane arrives */
    @computed get shownStokes(): number {
        return this.shown?.stokes ?? this.chosen.stokes;
    }

    /** Whether the plane that was chosen last is on the screen: its channel, its Stokes and its places on the other axes. It is there too if it could not be read. */
    @computed get isChosenPlaneShown(): boolean {
        const {shown} = this;
        return this.isPreview || (!!shown && !this.isChangingPixels && isSamePlane(shown, this.chosen));
    }

    /** Whether the clip range of the chosen plane is there too. The quantiles of a clip rule can come after the plane. */
    @computed get isRangeKnown(): boolean {
        return this.isChosenPlaneShown && !this.renderConfig.isClipRulePending;
    }

    /** Whether the plane that was chosen last still has to be asked for. `PlaneRequests` does it. */
    get isPlaneDue(): boolean {
        return this.chosen.channel !== this.requested.channel || this.chosen.stokes !== this.requested.stokes;
    }

    /** The image has another mask, or its file can have changed. The shown plane has to arrive again. */
    @action expectNewPixels() {
        this.pixelChanges.forgetFile();
    }

    /** The rest frequency of the file in Hz, or NaN if it has none, such as in a cube of velocities. */
    get headerRestFreq(): number {
        return this.imageDescription?.restFreq ?? NaN;
    }

    @computed get centerWCS(): WCSPoint2D | null {
        // re-calculate with different wcs system and format
        /* eslint-disable @typescript-eslint/no-unused-vars */
        const [sky, formats] = [this.shownSky, this.shownFormats];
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
        const value = this.previewPVRasterData?.[Math.round(cursorPosImage.y) * this.frameInfo.fileInfoExtended.width + Math.round(cursorPosImage.x)] ?? NaN;
        // The decoder puts the lowest number of 32 bits in the place of NaN, for the shaders.
        return {position: cursorPosImage, channel: 0, value: value < -3.4e38 ? NaN : value};
    }

    @computed get dynamicLayout(): {ctype: string; layoutName: string} {
        const dyLayoutStore = AppStore.Instance.dynamicLayoutStore;
        const preferenceStore = AppStore.Instance.preferenceStore;

        const info = FileCtypeInfo(this.imageDescription);
        const layoutName = dyLayoutStore.isMappingExisted ? (preferenceStore.existLayoutMapping[info.ctype] ?? INITIAL_LAYOUT_ITEM) : INITIAL_LAYOUT_ITEM;

        return {ctype: info.ctype, layoutName: layoutName};
    }

    constructor(frameInfo: FrameInfo, pvGeneratorWidget?: PvGeneratorWidgetStore) {
        this.logStore = LogStore.Instance;
        this.backendService = BackendService.Instance;
        const preferenceStore = PreferenceStore.Instance;

        this.frameInfo = frameInfo;
        this.pixelChanges = new PixelChanges(this);
        this.backendPixels = this.pixelChanges.of({masks: [], axisPositions: openedPositionsOf(this.imageDescription)});
        this.chosen = this.requested = {channel: 0, stokes: 0, pixels: this.backendPixels};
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
        this.defaultColorbarLabelText = this.shownUnit || "arbitrary units";
        this.defaultTitleText = frameInfo?.fileInfo?.name;
        this.colorbarLabelCustomText = this.defaultColorbarLabelText;
        this.titleCustomText = this.defaultTitleText;
        this.intensityUnit = this.headerUnit;

        // let the shared overlay settings take the preferences that changed since the last image opened
        const overlaySettings = AppStore.Instance.overlaySettings;
        overlaySettings.followPreferencesForNewImage();

        this.frameRegionSet = new RegionSetStore(this, PreferenceStore.Instance);
        this.currentFrameView = {
            xMin: 0,
            xMax: 0,
            yMin: 0,
            yMax: 0,
            mip: 999
        };
        this.animationChannelRange = [0, frameInfo.fileInfoExtended.depth - 1];

        if (this.isPVImage) {
            const astFrameSet = this.readFrameSet(2);
            if (astFrameSet) {
                this.spectralFrame = AST.getSpectralFrame(astFrameSet);
                this.wcsInfo = AST.copy(astFrameSet);
                AST.deleteObject(astFrameSet);
            }
        } else if (this.isSwappedZ) {
            const astFrameSet = this.readFrameSet(3);
            if (astFrameSet) {
                // update default system from the sky axes of the image
                const skySystem = AST.getString(astFrameSet, `System(${this.dirX})`);
                if (Object.values(SystemType).includes(skySystem as SystemType)) {
                    overlaySettings.global.setDefaultSystem(skySystem as SystemType);
                    overlaySettings.global.setValidWcs(true);
                    overlaySettings.defaultsFrame = this;
                }

                this.spectralFrame = AST.getSpectralFrame(astFrameSet);
                this.wcsInfo3D = AST.copy(astFrameSet);
                this.updateDirAxisInfo();
                this.updateSpectralVsDirectionWcs();
                AST.deleteObject(astFrameSet);
            }
        } else if (this.isMixedPlane) {
            const {width, height} = frameInfo.fileInfoExtended;
            const plane = AST.readPlaneFrameSet(frameInfo.fileInfoExtended.astFrameSet, this.renderedAxesNumbers, [width ?? 0, height ?? 0], this.otherAxisPixels, this.timeOrigins);
            if (plane) {
                this.spectralFrame = AST.getSpectralFrame(plane);
                this.wcsInfo = plane;
                this.setMixedPlaneUnits();
            }
        } else if (this.isUVImage) {
            // TODO: Refactor the code to avoid redundancy between astFrameSet and astFrameSet2D
            const astFrameSet = this.readFrameSet(Number(this.dimension));
            const astFrameSet2D = this.readFrameSet(2, {isWithoutSpectral: true});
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
            const astFrameSet = this.readFrameSet(Number(this.dimension), {isOnlySky: true});
            if (astFrameSet) {
                this.spectralFrame = AST.getSpectralFrame(astFrameSet);
                if (frameInfo.fileInfoExtended.depth > 1) {
                    // 3D frame
                    this.wcsInfo3D = AST.copy(astFrameSet);
                    if (this.isYX) {
                        this.wcsInfo = this.readFrameSet(2, {isWithoutSpectral: true})!;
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
                    this.isValidWcs = true;
                    this.defaultWcsSystem = AST.getString(this.wcsInfo, "System") as SystemType;
                    this.defaultWcsEquinox = AST.getString(this.wcsInfo, "Equinox");
                    this.defaultWcsEpoch = AST.getString(this.wcsInfo, "Epoch");
                    overlaySettings.setDefaultsFromFrame(this);
                }
            }
        }

        this.updateWcsSystem();

        if (!this.wcsInfo) {
            this.logStore.addWarning(`Problem processing headers in file ${this.filename} for AST`, ["ast"]);
            this.wcsInfo = AST.initDummyFrame();
            this.hasNoCoordinates = true;
        }

        const [unit1, unit2] = this.renderedAxesNumbers.map(axisNumber => this.getImageAxis(axisNumber)?.unit);

        // An angle and a velocity have no fixed aspect ratio, also if the file does not name their units
        if (this.isSwappedZ || this.isMixedPlane || (unit1 && unit2 && unit1 !== unit2)) {
            this.framePixelRatio = NaN;
        } else {
            const pixelSize = getPixelSizes(this);
            this.framePixelRatio = Math.abs(pixelSize.x / pixelSize.y);
            // Correct for numerical errors in CDELT values if they're within 0.1% of each other
            if (Math.abs(this.framePixelRatio - 1.0) < 0.001) {
                this.framePixelRatio = 1.0;
            }
        }

        this.isSpectralAxisWithoutValues = !this.spectralFrame && this.isSpectralChannel && frameInfo.fileInfoExtended.depth > 1 && IsSpectralCtype(this.getImageAxis(this.spectralNumber)?.type);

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
            // A velocity has no meaning without a rest frequency, such as in an infrared spectrum along a slit.
            const isVelocityKnown = !!this.restFreqStore.restFreqInHz || this.spectralAxis.type.code === SpectralType.VRAD;
            if (this.isPVImage && isVelocityKnown) {
                this.spectralType = SpectralType.VRAD;
                this.spectralTypeSecondary = SpectralType.VRAD;
                this.spectralUnit = SPECTRAL_DEFAULT_UNIT.get(this.spectralType) ?? null;
            } else {
                this.spectralType = this.spectralAxis.type.code as SpectralType;
                this.spectralTypeSecondary = this.spectralAxis.type.code as SpectralType;
                this.spectralUnit = this.initialSpectralUnit;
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
        this.setCursorValue({x: NaN, y: NaN}, {channel: 0, stokes: 0}, NaN);
        this.isCursorMoving = false;

        this.disposers.push(
            reaction(
                () => this.restFreqStore.restFreqInHz,
                restFreq => {
                    if (this.restFreqStore.isInvalidInput || !restFreq || !isFinite(restFreq)) {
                        return;
                    }

                    if (this.wcsInfo3D) {
                        // AST keeps the frequency of each channel, so a velocity axis gets other velocities.
                        this.fileWcsInfo3D ??= AST.copy(this.wcsInfo3D);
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
                this.updateWcsSystem();
                getNumberFormat();
                // The images without sky coordinates change to pixels, too.
                void overlaySettings?.isImgCoordinates;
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
                () => this.requested.stokes,
                () => {
                    const channelMapStore = AppStore.Instance.channelMapStore;
                    if (this.requiredFrameView && channelMapStore.isChannelMapEnabled) {
                        channelMapStore.requestChannels();
                    }
                }
            )
        );

        makeObservable(this);
    }

    @action public dispose = () => {
        if (this.isDisposed) {
            return;
        }
        this.isDisposed = true;

        this.disposers.forEach(disposer => disposer());
        this.rasterFactorDisposer?.();
        this.disposers.length = 0;
        clearTimeout(this.zoomTimeoutHandler);
        this.zoomTimeoutHandler = undefined;
        clearTimeout(this.cursorMovementHandle);
        this.cursorMovementHandle = undefined;

        // Release AST handles owned by this frame to avoid leaking objects in the WASM heap.
        const owned = {
            spectralFrame: this.spectralFrame,
            wcsInfo: this.wcsInfo,
            wcsInfo3D: this.wcsInfo3D,
            fileWcsInfo3D: this.fileWcsInfo3D,
            wcsInfoForTransformation: this.wcsInfoForTransformation,
            wcsInfoOffset: this.wcsInfoOffset,
            spatialTransformAST: this.spatialTransformAST,
            spectralTransformAST: this.spectralTransformAST,
            cachedTransformedWcsInfo: this.cachedTransformedWcsInfo
        };
        new Set(Object.values(owned)).forEach(object => AST.deleteObject(object));
        // A request that began before the image was closed can still ask for them.
        Object.keys(owned).forEach(name => (this[name] = null));
    };

    /** Sets the shown system and number formats on the coordinates. A transform between two images needs both in the same system. */
    updateWcsSystem = () => {
        const [sky, formats] = [this.shownSky, this.shownFormats];
        if (!sky || !formats || !this.wcsInfo) {
            return;
        }
        const {numbers} = AppStore.Instance.overlaySettings;
        const isImage = sky.system === SystemType.Image;
        if (this.wcsInfoForTransformation) {
            // It stays in the last system of the sky while the image shows pixels.
            if (!isImage) {
                setAstSystem(this.wcsInfoForTransformation, sky);
            }
            AST.set(this.wcsInfoForTransformation, `Format(${this.dirX})=${formats.x}.${WCS_PRECISION}, Format(${this.dirY})=${formats.y}.${WCS_PRECISION}`);
        }
        // The first frame has the pixels, and the third one of offset coordinates the pixels from the offset center.
        AST.setI(this.wcsInfo, "Current", isImage ? 1 : 2);
        if (this.wcsInfoOffset) {
            AST.setI(this.wcsInfoOffset, "Current", isImage ? 3 : 2);
        }
        if (!isImage) {
            for (const wcs of [this.wcsInfo, this.wcsInfoOffset]) {
                if (wcs) {
                    AST.set(wcs, `Format(${this.dirX})=${numbers.withPrecision(formats.x)}, Format(${this.dirY})=${numbers.withPrecision(formats.y)}`);
                    setAstSystem(wcs, sky);
                }
            }
        }
    };

    private getDirAxisLabel = (axisNumber: number) => {
        let name = this.getImageAxis(axisNumber)?.type ?? "";
        if (name.match(/^RA/) && this.isSwappedZ) {
            name = "Right ascension"; // Customize the axis label
        } else {
            name = ""; // Use the default axis label in AST
        }
        return name;
    };

    /** Gets the spectral values of channels as the file has them. They do not depend on the rest frequency that the user sets. */
    private getSpectralValuesInNativeWcs = (indexes: number[]): number[] => {
        const refPix = this.getSpatialRefPix();

        const N = indexes.length;
        const xIndexes = this.spectral === 1 ? new Float64Array(indexes) : new Float64Array(N).fill(this.dirX === 1 ? refPix?.x : refPix?.y);
        const yIndexes = this.spectral === 2 ? new Float64Array(indexes) : new Float64Array(N).fill(this.dirX === 2 ? refPix?.x : refPix?.y);
        const zIndexes = this.spectral === 3 ? new Float64Array(indexes) : new Float64Array(N).fill(this.dirX === 3 ? refPix?.x : refPix?.y);

        const values = AST.transform3DPointArrays(this.fileWcsInfo3D ?? this.wcsInfo3D, xIndexes, yIndexes, zIndexes);
        // AST's bad value is a finite number, which every use of the values would take for a real one
        return Array.from(this.spectral === 1 ? values?.x : this.spectral === 2 ? values?.y : values?.z, value => (isAstBad(value) ? NaN : value));
    };

    private getSpectralIndexFromNativeWcs = (value: number): number => {
        const refPix = this.getSpatialRefPix();
        const xIndex = this.spectral === 1 ? 0 : this.dirX === 1 ? refPix?.x : refPix?.y;
        const yIndex = this.spectral === 2 ? 0 : this.dirX === 2 ? refPix?.x : refPix?.y;
        const zIndex = this.spectral === 3 ? 0 : this.dirX === 3 ? refPix?.x : refPix?.y;
        const wcsInfo3D = this.fileWcsInfo3D ?? this.wcsInfo3D;
        const refValue = AST.transform3DPoint(wcsInfo3D, xIndex, yIndex, zIndex);

        const xValue = this.spectral === 1 ? value : this.dirX === 1 ? refValue?.x : refValue?.y;
        const yValue = this.spectral === 2 ? value : this.dirX === 2 ? refValue?.x : refValue?.y;
        const zValue = this.spectral === 3 ? value : this.dirX === 3 ? refValue?.x : refValue?.y;
        const index = AST.transform3DPoint(wcsInfo3D, xValue, yValue, zValue, false);
        const valueIndex = this.spectral === 1 ? index?.x : this.spectral === 2 ? index?.y : index?.z;
        return isAstBad(valueIndex) ? NaN : valueIndex;
    };

    private getSpatialRefPix = (): Point2D => {
        const x = this.getImageAxis(this.dirXNumber)?.referencePixel;
        const y = this.getImageAxis(this.dirYNumber)?.referencePixel;
        return x != null && y != null ? {x, y} : {x: 0, y: 0};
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

        const astFrameSet = this.readFrameSet(2);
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

    /**
     * Reads the coordinates of the first of {@link frameSetAxes}. The pixels start at 0.
     *
     * @param axisCount - the number of axes to read
     * @param options - `isWithoutSpectral` leaves out the spectral axis, and `isOnlySky` gives null if the coordinates are not on the sky
     */
    private readFrameSet = (axisCount: number, options: {isWithoutSpectral?: boolean; isOnlySky?: boolean} = {}): AST.FrameSet | null => {
        const axes = this.frameSetAxes.filter(axis => !options.isWithoutSpectral || axis !== this.spectralNumber).slice(0, axisCount);
        return AST.readFrameSet(this.frameInfo.fileInfoExtended.astFrameSet, axes, this.otherAxisPixels, options.isOnlySky);
    };

    /** The pixels of the axes that are not shown, both from 1, as AST counts them */
    private get otherAxisPixels(): Map<number, number> {
        return new Map(Array.from(this.backendPixels.axisPositions, ([axis, index]) => [axis + 1, index + 1]));
    }

    /** For each shown axis of a mixed plane, what its dates are counted from. Undefined if it is no time axis, or if the file does not say when its times begin. */
    @computed get timeOrigins(): readonly (AST.TimeOrigin | undefined)[] {
        if (!this.isMixedPlane) {
            return [];
        }
        return this.renderedAxesNumbers.map(axisNumber => {
            const axis = this.getImageAxis(axisNumber);
            const {isDate, values} = otherChannelAxisOf(axis ?? {});
            return isDate && axis?.zeroMjd != null && hasDateUnit(axis.unit ?? "") ? {zeroMjd: axis.zeroMjd, unit: axis.unit!, digits: getDateDigits(values)} : undefined;
        });
    }

    /** Shows the values of a mixed plane as people read them: a frequency in GHz, and an angle without the letters of its format as a unit. */
    private setMixedPlaneUnits() {
        this.renderedAxesNumbers.forEach((axisNumber, i) => {
            const {kind, type, unit, referenceValue} = this.getImageAxis(axisNumber) ?? {};
            if (kind === CARTA.AxisKind.AXIS_LONGITUDE || kind === CARTA.AxisKind.AXIS_LATITUDE) {
                AST.set(this.wcsInfo, `Unit(${i + 1})=""`);
            } else if (kind === CARTA.AxisKind.AXIS_SPECTRAL) {
                const shownUnit = GetInitialSpectralUnit(GetSpectralTypeCode(type?.trim().toUpperCase() ?? "") as SpectralType, unit ?? undefined, referenceValue ?? undefined);
                if (shownUnit) {
                    AST.set(this.wcsInfo, `Unit(${i + 1})=${shownUnit}`);
                }
            }
        });
    }

    private updateSpectralVsDirectionWcs = () => {
        if (this.wcsInfo3D) {
            if (this.wcsInfo && this.wcsInfo !== this.wcsInfo3D) {
                AST.deleteObject(this.wcsInfo);
            }
            this.wcsInfo = AST.makeSwappedFrameSet(this.wcsInfo3D, this.dirAxis, this.spectral, this.chosen.channel, this.dirAxisSize);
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
            spectralLabel: this.spectralType ? undefined : this.nativeSpectralCoordinate,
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
            this.getImageAxis(Math.min(this.dirXNumber, this.dirYNumber))?.type,
            WCS_PRECISION
        );

        this.dirAxis = dirAxis;
        this.dirAxisSize = dirAxisSize;
        this.dirAxisFormat = dirAxisFormat;
        this.depthAxisFormat = depthAxisFormat;
    };

    private sanitizeChannelNumber(channel: number) {
        if (!isFinite(channel)) {
            return this.chosen.channel;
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
     * @param expected - the system and the formats that the caller took them for
     * @returns An array of corresponding positions in image coordinates, one for each position. A position that cannot
     * be converted, such as one outside the projection, has NaN for x and y.
     * @throws A `RefusedRequestError` if the image shows other coordinates than `expected`
     */
    getImagePosFromWCS = (wcsList: WCSPoint2D[], expected?: ExpectedCoordinates): Point2D[] => {
        this.checkCoordinates(expected);
        return wcsList.map(wcs => getPixelValueFromWCS(this.wcsInfoForTransformation, wcs) ?? {x: NaN, y: NaN});
    };

    /**
     * Converts positions from image coordinates to WCS coordinates.
     * Note: This function is used by carta-python and must not be removed.
     *
     * @param posList - An array of positions in image coordinates.
     * @param expected - the system and the formats that the caller will take the result for
     * @returns An array of corresponding positions in WCS coordinates, one for each position. A position that cannot
     * be converted, such as a pixel outside the sky of an all-sky image, a pixel that is not finite, or a pixel whose
     * world coordinate overflows, has null for x and y.
     * @throws A `RefusedRequestError` if the image shows other coordinates than `expected`
     */
    getWCSFromImagePos = (posList: Point2D[], expected?: ExpectedCoordinates): (WCSPoint2D | {x: null; y: null})[] => {
        this.checkCoordinates(expected);
        return posList.map(p => getFormattedWCSPoint(this.wcsInfoForTransformation, p) ?? {x: null, y: null});
    };

    /** The user can change the coordinates between two requests of a script. Then its numbers would mean another place. */
    private checkCoordinates(expected?: ExpectedCoordinates) {
        const {shownSky: sky, shownFormats: formats} = this;
        if (expected && (expected.system !== sky?.system || expected.x !== formats?.x || expected.y !== formats?.y)) {
            throw new RefusedRequestError("coordinates_changed", "The coordinate system or the number format of the image was changed at the same time");
        }
    }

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
        if (AppStore.Instance.overlaySettings.isWcsCoordinates && (this.isValidWcs || this.isYX || !this.isNormalImage)) {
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
            // The middle of an offset axis is 0, and not the rounding error of the calculation.
            const [middle, ...others] = normalizedNeighbourhood;
            for (const axis of ["x", "y"] as const) {
                if (others.every(other => Math.abs(middle[axis]) < 1e-6 * Math.abs(other[axis] - middle[axis]))) {
                    middle[axis] = 0;
                }
            }

            while (precisionX < FrameStore.CursorInfoMaxPrecision && precisionY < FrameStore.CursorInfoMaxPrecision) {
                const astString = new ASTSettingsString();
                const formats = this.shownFormats;
                astString.add(`Format(${this.dirX})`, formats && `${formats.x}.${precisionX}`);
                astString.add(`Format(${this.dirY})`, formats && `${formats.y}.${precisionY}`);
                // The two axes of a mixed plane have no common system.
                if (!this.isMixedPlane) {
                    setAstStringSystem(astString, this.shownSky ?? {system: SystemType.Image});
                }

                const formattedNeighbourhood = normalizedNeighbourhood.map(pos => AST.getFormattedCoordinates(this.wcsInfo, pos.x, pos.y, astString.toString(), true));
                const [p, n1, n2] = formattedNeighbourhood;
                if (!p.x || !p.y || p.x === "<bad>" || p.y === "<bad>") {
                    cursorPosFormatted = null;
                    break;
                }

                if (p.x !== n1.x && p.x !== n2.x && p.y !== n1.y && p.y !== n2.y) {
                    const extra = getNumberFormat().extraCoordinateDigits;
                    if (extra) {
                        const settings = new ASTSettingsString();
                        settings.add(`Format(${this.dirX})`, formats && `${formats.x}.${precisionX + extra}`);
                        settings.add(`Format(${this.dirY})`, formats && `${formats.y}.${precisionY + extra}`);
                        if (!this.isMixedPlane) {
                            setAstStringSystem(settings, this.shownSky ?? {system: SystemType.Image});
                        }
                        cursorPosFormatted = AST.getFormattedCoordinates(this.wcsInfo, normalizedNeighbourhood[0].x, normalizedNeighbourhood[0].y, settings.toString(), true);
                    } else {
                        cursorPosFormatted = {x: p.x, y: p.y};
                    }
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

    /** Takes another file as the source of the image. The file has to have the same size, coordinates and unit. */
    @action setFile({directory, filename, hdu}: {directory: string; filename?: string; hdu?: string}, fileInfo: CARTA.FileInfo, fileInfoExtended: CARTA.FileInfoExtended, beamTable: CARTA.Beam.$Properties[]) {
        const hasDefaultTitle = this.titleCustomText === this.defaultTitleText;
        Object.assign(this.frameInfo, {directory, openedFilename: filename, hdu: hdu ?? "", fileInfo, fileInfoExtended, beamTable});
        this.defaultTitleText = fileInfo.name;
        if (hasDefaultTitle) {
            this.titleCustomText = this.defaultTitleText;
        }
    }

    public getControlMap(frame: FrameStore) {
        const preferenceStore = PreferenceStore.Instance;
        let controlMap = this.controlMaps.get(frame);
        if (!controlMap) {
            const tStart = performance.now();
            controlMap = new ControlMap(this, frame, null, preferenceStore.contourControlMapWidth, preferenceStore.contourControlMapWidth);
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
            controlMap = new CatalogControlMap(this, frame, null, preferenceStore.contourControlMapWidth, preferenceStore.contourControlMapWidth);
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

    public getAnnulusWcsAxisScale(rotation: number): Point2D {
        return getAnnulusWcsAxisScale(this.pixelUnitSizeArcsec, rotation);
    }

    public getAnnulusWcsSizeInArcsec(size: Point2D, rotation: number): Point2D {
        return multiply2D(size, this.getAnnulusWcsAxisScale(rotation));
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
        const position = isAstBad(native) ? NaN : this.otherChannelAxis ? positionInValues(this.otherChannelAxis.values, native) : this.getSpectralIndexFromNativeWcs(native);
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

    /**
     * Returns the center, size, inner size and rotation of a region in the pixels of this image. A region of a matched
     * image is stored in the pixels of its spatial reference, so it is converted first. It is not valid when a control
     * point does not convert, such as a point outside the sky of this image: AST then gives its bad value, which is finite.
     */
    public getRegionPixelGeometry(region: RegionStore): RegionGeometry & {isValid: boolean} {
        if (!this.spatialReference || !this.spatialTransformAST) {
            return {center: region.center, size: region.size, innerSize: region.innerSize, rotation: region.rotation, isValid: true};
        }
        const {controlPoints, rotation} = this.getRegionFrameProperties(region);
        const isValid = controlPoints.length > 0 && controlPoints.every(point => !isAstBadPoint(point));
        return {...getRegionGeometryFromPoints(controlPoints, region.regionType, rotation), isValid};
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
            system: `${this.shownSky?.system}`,
            isDegreesX: this.shownFormats?.x === NumberFormatType.Degrees,
            isDegreesY: this.shownFormats?.y === NumberFormatType.Degrees,
            pixelUnitSizeArcsec: this.pixelUnitSizeArcsec,
            precision: WCS_PRECISION,
            centerOverride: regionId === RegionId.CURSOR ? (this.cursorInfo?.infoWCS ?? {}) : undefined
        });
    };

    /**
     * Returns the coordinates of the sky in the system of the file, also while the user looks at other ones. The position angle of a
     * beam is from the north of that system. The caller deletes the copy. Undefined without coordinates of the sky
     */
    copyDefaultSkyFrameSet = (): AST.FrameSet | undefined => {
        const wcsCopy = this.defaultWcsSystem && this.wcsInfoForTransformation ? AST.copy(this.wcsInfoForTransformation) : null;
        if (!wcsCopy) {
            return undefined;
        }
        const astString = new ASTSettingsString();
        astString.add("System", this.defaultWcsSystem);
        astString.add("Equinox", this.defaultWcsEquinox || undefined);
        astString.add("Epoch", this.defaultWcsEpoch || undefined);
        AST.setI(wcsCopy, "Current", 2);
        AST.set(wcsCopy, astString.toString());
        return wcsCopy;
    };

    // In IMG display mode the shared WCS frameset keeps whichever world system was last applied, so
    // format a temporary copy in the image's own default system and preference-derived format instead.
    private genRegionWcsPropertiesInDefaultSystem = (regionType: CARTA.RegionType, controlPoints: Point2D[], rotation: number): string | undefined => {
        const wcsCopy = this.copyDefaultSkyFrameSet();
        if (!wcsCopy) {
            return undefined;
        }

        try {
            const formats = getDefaultWcsFormats(PreferenceStore.Instance.wcsType, this.defaultWcsSystem);
            const astString = new ASTSettingsString();
            astString.add(`Format(${this.dirX})`, `${formats.x}.${WCS_PRECISION}`);
            astString.add(`Format(${this.dirY})`, `${formats.y}.${WCS_PRECISION}`);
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
        const sky = this.shownSky;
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
        if (!isWCSStringFormatValid(wcsX, this.shownFormats?.x) || !isWCSStringFormatValid(wcsY, this.shownFormats?.y)) {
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
        const spectralType = this.spectralAxis.type.code;
        if (IsSpectralTypeSupported(spectralType)) {
            // check the rest frequency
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
        if (this.isSpectralSystemConvertible) {
            const hasObsTime = this.obsTimeMjdUtc !== undefined;
            const hasObserverPosition = !!this.imageDescription?.hasObserverPosition;
            if (spectralSystem === SpectralSystem.LSRK || spectralSystem === SpectralSystem.LSRD) {
                // LSRK, LSRD
                if (hasObsTime && hasObserverPosition) {
                    this.spectralSystemsSupported = [SpectralSystem.LSRK, SpectralSystem.LSRD, SpectralSystem.BARY, SpectralSystem.TOPO];
                } else if (hasObsTime) {
                    this.spectralSystemsSupported = [SpectralSystem.LSRK, SpectralSystem.LSRD, SpectralSystem.BARY];
                } else {
                    this.spectralSystemsSupported = [SpectralSystem.LSRK, SpectralSystem.LSRD];
                }
            } else if (spectralSystem === SpectralSystem.BARY) {
                // BARY
                if (hasObsTime && hasObserverPosition) {
                    this.spectralSystemsSupported = [SpectralSystem.LSRK, SpectralSystem.LSRD, SpectralSystem.BARY, SpectralSystem.TOPO];
                } else if (hasObsTime) {
                    this.spectralSystemsSupported = [SpectralSystem.LSRK, SpectralSystem.LSRD, SpectralSystem.BARY];
                } else {
                    this.spectralSystemsSupported = [SpectralSystem.BARY];
                }
            } else {
                // TOPO
                if (hasObsTime && hasObserverPosition) {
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

    @action updateFromContourData({contourSets, progress}: CARTA.ContourImageData.$Properties) {
        for (const contourSet of contourSets ?? []) {
            const level = contourSet.level ?? 0;
            let contourStore = this.contourStores.get(level);
            if (!contourStore) {
                contourStore = new ContourStore();
                this.contourStores.set(level, contourStore);
            }
            contourStore.addPart(ProtobufProcessing.processContourSet(contourSet), contourSet.part ?? {}, progress);
        }

        // Clear up stale contour levels by checking against the config, and update total contour progress
        this.contourStores.forEach((contourStore, level) => {
            if (this.contourConfig.levels.indexOf(level) === -1) {
                contourStore.clearData();
                this.contourStores.delete(level);
            }
        });
    }

    @action updateFromVectorOverlayData(vectorOverlayData: CARTA.VectorOverlayTileData.$Properties) {
        this.vectorOverlayStore.addPart(vectorOverlayData);
    }

    /**
     * Sets the channel of the frame.
     * @param channel - The channel index to set.
     * @param isRecursive - Whether to update channels of spectrally matched frames.
     */
    @action setChannel = (channel: number, isRecursive: boolean = true) => {
        this.setChannels(channel, this.chosen.stokes, isRecursive);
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
        this.setChannels(this.chosen.channel, isComputedPolarization ? this.polarizations[polarizationIndex] : polarizationIndex, isRecursive);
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
        const isComputed = COMPUTED_POLARIZATIONS.has(stokes) && this.polarizations.includes(stokes);
        if (stokes < 0 || (stokes >= this.frameInfo.fileInfoExtended.stokes && !isComputed)) {
            stokes = 0;
        }

        const sanitizedChannel = this.sanitizeChannelNumber(channel);
        // Automatically switch to per-channel histograms when Stokes parameter changes
        if (this.chosen.stokes !== stokes) {
            this.renderConfig.setUseCubeHistogram(false);
            this.renderConfig.setUseCubeHistogramContours(false);
            this.renderConfig.updateCubeHistogram(null, 0);
        }

        if (sanitizedChannel !== this.chosen.channel || stokes !== this.chosen.stokes) {
            this.chosen = {...this.chosen, channel: sanitizedChannel, stokes};
        }
        this.channelSelectionToken = {};

        if (isRecursive) {
            this.spectralSiblings.forEach(frame => {
                const siblingChannel = getTransformedChannel(this.wcsInfo3D, frame.wcsInfo3D, AppStore.Instance.spectralMatchingType, sanitizedChannel);
                frame.setChannels(siblingChannel, frame.chosen.stokes, false);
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

        let newChannel = this.chosen.channel + deltaChannel;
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
        if (!isWCSStringFormatValid(wcsX, this.shownFormats?.x) || !isWCSStringFormatValid(wcsY, this.shownFormats?.y)) {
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
        }
        this.isCursorMoving = true;
        clearTimeout(this.cursorMovementHandle);
        this.cursorMovementHandle = undefined;
        this.cursorMovementHandle = setTimeout(this.endCursorMove, FrameStore.CursorMovementDuration);
    };

    @action private endCursorMove = () => {
        this.isCursorMoving = false;
    };

    /** Takes the value under the cursor in a plane of the pixels that the image has now. */
    @action setCursorValue = (position: Point2D, {channel, stokes}: PlaneNumbers, value: number) => {
        this.cursorValue = {position, channel, stokes, pixels: this.backendPixels, value};
    };

    @action updateCursorRegion = (pos: Point2D) => {
        const isHoverImage = pos.x + 0.5 >= 0 && pos.x + 0.5 <= this.frameInfo.fileInfoExtended.width && pos.y + 0.5 >= 0 && pos.y + 0.5 <= this.frameInfo.fileInfoExtended.height;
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
            const isHoverSecondaryImage =
                pointSecondaryImage.x + 0.5 >= 0 && pointSecondaryImage.x + 0.5 <= frame.frameInfo.fileInfoExtended.width && pointSecondaryImage.y + 0.5 >= 0 && pointSecondaryImage.y + 0.5 <= frame.frameInfo.fileInfoExtended.height;
            if (isHoverSecondaryImage) {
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

    /** Whether the backend knows a channel map of this image */
    private get isInChannelMap(): boolean {
        return TileService.Instance.isChannelMapShown(this.frameInfo.fileId);
    }

    private get channelsInMap(): number[] {
        return AppStore.Instance.channelMapStore.channelsOf(this).filter(channel => channel !== NO_CHANNEL);
    }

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
            // An int32. A script or a workspace may set a fraction, which the encoding would cut anyway.
            smoothingFactor: Math.trunc(this.contourConfig.smoothingFactor),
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
        if (this.backendService.setContourParameters(contourParameters)) {
            this.contourStores.forEach(contourStore => contourStore.expectNew());
            // The backend calculates the contours of a channel map again without a new view.
            if (this.isInChannelMap) {
                this.mapLines.expectContours(this.requested.stokes, this.channelsInMap);
            }
        }
    };

    @action clearContours = (shouldUpdateBackend: boolean = true) => {
        // Clear up GPU resources
        this.contourStores.forEach(contourStore => contourStore.clearData());
        this.contourStores.clear();
        this.mapLines.clearContours();
        if (shouldUpdateBackend) {
            // Send empty contour parameter message to the backend, to prevent contours from being automatically updated
            const contourParameters: CARTA.SetContourParameters.$Properties = {
                fileId: this.frameInfo.fileId,
                referenceFileId: this.frameInfo.fileId
            };
            this.backendService.setContourParameters(contourParameters);
        }
        this.contourConfig.setEnabled(false);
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
            // The backend ignores the errors without debiasing, so they must not make the parameters differ.
            qError: config.isDebiasing ? config.qError : 0,
            uError: config.isDebiasing ? config.uError : 0,
            stokesIntensity: config.intensitySource,
            stokesAngle: config.angularSource,
            compressionType: CARTA.CompressionType.NONE,
            compressionQuality: preferenceStore.contourCompressionLevel
        };
        if (this.backendService.setVectorOverlayParameters(parameters)) {
            this.vectorOverlayStore.expectNew();
            if (this.isInChannelMap) {
                this.mapLines.expectVectors(this.requested.stokes, this.channelsInMap);
            }
        }
    };

    @action clearVectorOverlay = (shouldUpdateBackend: boolean = true) => {
        // Clear up GPU resources
        this.vectorOverlayStore.clearData();
        this.mapLines.clearVectors();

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

    /** Returns a sentence for the user about why this image cannot be matched to a reference image by sky coordinates. */
    public getSpatialMatchingError(reference: FrameStore): string {
        const withoutSky = [this, reference].filter(frame => !frame.isValidWcs).map(frame => frame.filename);
        if (withoutSky.length) {
            return `${withoutSky.join(" and ")} ${withoutSky.length > 1 ? "have" : "has"} no sky coordinates.`;
        }
        const names = [this, reference].filter(frame => isFinite(frame.framePixelRatio) && !frame.hasSquarePixels).map(frame => frame.filename);
        if (names.length) {
            return `The pixels of ${names.join(" and ")} are not square.`;
        }
        return "No valid transform was found.";
    }

    /** Drops the spatial reference after a new match failed. */
    @action private leaveSpatialReference() {
        this.spatialReference?.removeSecondarySpatialImage(this);
        this.spatialReference = null;
        this.updateWcsSystem();
        this.lastSpatialTransform = null;
        this.frameRegionSet.returnSetAsideRegions();
    }

    // Spatial WCS Matching
    @action setSpatialReference = (frame: FrameStore) => {
        if (frame === this) {
            console.log(`Skipping spatial self-reference`);
            this.clearSpatialReference();
            return false;
        }

        if (!frame.hasSquareWorldPixels || !this.hasSquareWorldPixels) {
            console.log("Cannot perform spatial transform between images without square pixels and coordinates");
            this.leaveSpatialReference();
            return false;
        }

        if (this.isValidWcs !== frame.isValidWcs) {
            console.log(`Error creating spatial transform between files ${this.frameInfo.fileId} and ${frame.frameInfo.fileId}`);
            this.leaveSpatialReference();
            return false;
        }
        // The new reference can still be matched to this image. Two images that refer to each other pass every change back and forth without end.
        if (frame.spatialReference === this) {
            frame.clearSpatialReference();
        }
        // Matching to the same reference again does not compute `spatialTransform` again, so its last valid result stays
        if (this.spatialReference !== frame) {
            this.spatialReference?.removeSecondarySpatialImage(this);
            this.lastSpatialTransform = null;
        }
        this.spatialReference = frame;
        // The transform below needs both images in one system.
        this.updateWcsSystem();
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
            this.leaveSpatialReference();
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
            this.leaveSpatialReference();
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
            // Ask for the value there. A frozen cursor does not move, so nothing else would ask.
            const {width, height} = this.frameInfo.fileInfoExtended;
            if (cursorPosImage.x >= -0.5 && cursorPosImage.x <= width - 0.5 && cursorPosImage.y >= -0.5 && cursorPosImage.y <= height - 0.5) {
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

        // A new reference can show other regions than the last one.
        const lastSetAside = new Set(this.frameRegionSet.setAsideRegions);
        this.frameRegionSet.returnSetAsideRegions();
        const notShown = this.spatialReference.frameRegionSet.migrateRegionsFromExistingSet(this.frameRegionSet, this.spatialTransformAST, true);
        this.frameRegionSet.setRegionsAside(notShown);
        const numNewlySetAside = notShown.filter(region => !lastSetAside.has(region)).length;
        if (numNewlySetAside) {
            const [subject, pronoun, verb] = numNewlySetAside === 1 ? ["1 region", "It", "comes"] : [`${numNewlySetAside} regions`, "They", "come"];
            AppToaster.show(WarningToast(`${subject} of ${this.filename} cannot be shown in the reference image. ${pronoun} ${verb} back when matching stops.`));
        }
        // Remove old regions after migration
        for (const region of this.frameRegionSet.regions) {
            this.frameRegionSet.deleteRegion(region);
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
                    this.frameRegionSet.migrateRegionsFromExistingSet(this.spatialReference.frameRegionSet, this.spatialTransformAST);
                }
                this.center = this.spatialTransform.transformCoordinate(this.spatialReference.center, false);
                // The pixels of the reference can have another size on the sky.
                const {scale} = this.spatialTransform;
                const zoomScale = isFinite(scale) && scale > 0 ? scale : 1;
                const {zoomLevel, axisZoomLevel} = this.spatialReference;
                this.zoomLevel = zoomLevel * zoomScale;
                this.axisZoomLevel = {x: axisZoomLevel.x * zoomScale, y: axisZoomLevel.y * zoomScale};
                this.zoomAxis = this.spatialReference.zoomAxis;
            }
            this.spatialReference.removeSecondarySpatialImage(this);
            this.spatialReference = null;
            this.updateWcsSystem();
        }
        this.frameRegionSet.returnSetAsideRegions();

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

        if (this.otherChannelAxis || frame.otherChannelAxis || !this.wcsInfo3D || !frame.wcsInfo3D || this.dirX !== frame.dirX || this.dirY !== frame.dirY || this.spectral !== frame.spectral) {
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
        const matchedChannel = getTransformedChannel(frame.wcsInfo3D, this.wcsInfo3D, appStore.spectralMatchingType, frame.chosen.channel);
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
        this.renderConfig.updateFrom(frame.renderConfig, frame);
        this.rasterFactorDisposer?.();
        // The factor between two units can depend on the frequency and on the beam, which differ for each channel.
        this.rasterFactorDisposer = reaction(
            () => this.getIntensityFactorFrom(frame),
            () => this.renderConfig.updateFrom(frame.renderConfig, frame)
        );
    };

    @action clearRasterScalingReference() {
        this.rasterFactorDisposer?.();
        this.rasterFactorDisposer = undefined;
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

    @action setIntensityUnit = (intensityUnitStr: string) => {
        this.intensityUnit = intensityUnitStr;
    };

    /** Shows another image in this PV preview. `pixels` are those of the image after the decompression. */
    @action updatePreviewData(previewData: CARTA.PvPreviewImage.$Properties, pixels: Float32Array) {
        // Old values before updating to the new frameInfo
        const oldAspectRatio = this.aspectRatio;
        const oldHeight = this.frameInfo.fileInfoExtended.height;
        const oldWidth = this.frameInfo.fileInfoExtended.width;
        const oldZoom = this.effectiveZoomLevel;

        this.previewPVRasterData = pixels;

        if (previewData.histogram) {
            this.renderConfig.setPreviewHistogramMax(null);
            this.renderConfig.setPreviewHistogramMin(null);
            this.show({channel: 0, stokes: 0, histogram: histogramOf(previewData.histogram)});
        } else {
            // While the user moves the line, the image has no histogram. Clip the colors to its values.
            let [min, max] = [Infinity, -Infinity];
            for (const value of pixels) {
                if (value > PREVIEW_NO_VALUE) {
                    min = Math.min(min, value);
                    max = Math.max(max, value);
                }
            }
            if (min <= max) {
                this.renderConfig.setPreviewHistogramMax(max);
                this.renderConfig.setPreviewHistogramMin(min);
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
