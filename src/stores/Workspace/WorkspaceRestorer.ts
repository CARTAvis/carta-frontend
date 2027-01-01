import {CARTA} from "carta-protobuf";
import {isEqual, omit} from "lodash";
import {autorun, comparer, observable, reaction, runInAction} from "mobx";

import {
    AnimationMode,
    CatalogDatabase,
    CoordinateMode,
    DialogId,
    FrequencyUnit,
    HipsCoord,
    HipsProjection,
    ImageType,
    ImageViewLayer,
    NumericInputType,
    PlayMode,
    RegionId,
    RegionMode,
    RegionOpacity,
    RestFrameShiftMode,
    SkyRefIs,
    SystemType,
    VelocityConvention,
    WORKSPACE_DIALOG_TABS,
    WORKSPACE_DIALOGS,
    WorkspaceIssueEffect,
    WorkspaceIssueOutcome,
    WorkspaceItemKind
} from "enums";
import {
    COMPUTED_POLARIZATIONS,
    describeCatalogSource,
    describeImageSource,
    FULL_POLARIZATIONS,
    HasIntensityOption,
    isWidgetWorkspaceConfigOf,
    type Point2D,
    PresetLayout,
    SOME_IMAGES_NOT_RESTORED,
    SPECTRAL_MATCHING_TYPES,
    type Workspace,
    type WorkspaceCatalog,
    type WorkspaceCatalogFileSource,
    type WorkspaceCatalogSource,
    type WorkspaceContourDialogSettings,
    type WorkspaceDialog,
    type WorkspaceFile,
    type WorkspaceFileImageSource,
    type WorkspaceFittingRequest,
    type WorkspaceGeneratedFile,
    type WorkspaceGeneratedImages,
    type WorkspaceGenerationRequest,
    type WorkspaceHipsQuery,
    type WorkspaceHipsRequest,
    type WorkspaceIdReader,
    type WorkspaceImagePlane,
    type WorkspaceImageSource,
    type WorkspaceIssue,
    type WorkspaceOverlayPlacement,
    type WorkspacePlotWidgetConfig,
    type WorkspacePvGeneratorWidgetConfig,
    type WorkspaceRegion,
    type WorkspaceVectorOverlayDialogSettings
} from "models";
import type {WorkspaceImageAxes} from "models/Workspace";
import {CatalogApiService, MirrorTimeoutError} from "services";
import {
    AppStore,
    CatalogOnlineQueryConfigStore,
    type CatalogRestoreOutcome,
    type ColorBlendingStore,
    type DialogGeometry,
    HipsQueryStore,
    MirrorSiteStore,
    PhotometryStore,
    restoreWorkspaceZoom,
    scaleFrameZoom,
    StreamingRowSource,
    type WorkspaceLoadingStep
} from "stores";
import {axisLabelOf, canUseAxes} from "stores/AxesDialogStore/axisSelection";
import {restoreChannelMap} from "stores/ChannelMapStore/channelMapConfig";
import {
    BEAM_SETTING_RULES,
    describeOtherImage,
    type FrameStore,
    getWorkspaceAnnotationStyles,
    imageContentsOf,
    isFileChanged,
    LINE_REGION_SAMPLE_WIDTH_MAX,
    LINE_REGION_SAMPLE_WIDTH_MIN,
    masksOf,
    type OverlayBeamStore,
    type OverlayScaleBarStore,
    pixelsOf,
    RegionStore,
    SCALE_BAR_SETTING_RULES
} from "stores/Frame";
import {type FittingImageRequest, type ImageRequestOptions, isRegionShape, momentMessageOf, momentProblemOf, pvMessageOf, pvProblemOf} from "stores/ImageGeneration/ImageGenerationRequests";
import {ACTIVE_FILE_ID} from "stores/Widgets";
import {formatSize, getFieldOfViewScale, isSameSize, isValidImageViewSize, waitForStableSize} from "stores/Workspace/WorkspaceFieldOfView";
import {WorkspaceIdRegistry} from "stores/Workspace/WorkspaceIdRegistry";
import {type WorkspaceFileLocation, WorkspaceRecoveryAction, type WorkspaceRecoveryChoice, type WorkspaceRecoveryItem, WorkspaceRecoveryStore} from "stores/Workspace/WorkspaceRecoveryStore";
import {awaited, awaitedFlow, clamp, countRowRanges, fromRowRanges, hashCatalogContent, hashCatalogRows, isValidRedshift} from "utilities";
import {isAnnulusShape} from "utilities/region/region";
import {isValidSetting, type SettingRule} from "utilities/settings/settingRules";

/** Returns the host of a URL, such as "simbad.u-strasbg.fr", or the whole URL when it cannot be parsed. */
function hostOf(url: string): string {
    try {
        return new URL(url).host;
    } catch {
        return url;
    }
}

/** Which of the session's references an image is matched to. */
type ReferenceKind = "spatial" | "spectral" | "raster";

/** One catalog whose rows have been asked for, and what the answer has to be judged against. */
interface CatalogConfigRequest {
    catalogFileId: number;
    /** How the catalog is named to the user. */
    description: string;
    /** What to report if its rows do not come back. */
    rowFailure: string;
    completion: Promise<CatalogRestoreOutcome>;
}

/** The result of one attempt to open or make an item of a stage. */
type TaskOutcome =
    /** The item is open, or it is reported and the user cannot do anything about it. */
    | "done"
    /** The item waits for an image that another item of the stage makes after Recovery. */
    | "deferred"
    /** The item failed, and the user can retry it, choose a new file for it or skip it. */
    | WorkspaceRecoveryItem;

/** One item of a stage: an image, a catalog or a request that makes images. */
interface RestoreTask {
    /** Returns how the item is named to the user. A new location changes the name. */
    subject(): string;
    /** The workspace IDs of the images that the item opens or makes. */
    imageIds: number[];
    /** The workspace IDs of the catalogs that the item opens. */
    catalogIds?: number[];
    /** Tries to open or make the item once. */
    attempt(): Generator<Promise<unknown>, TaskOutcome, any>;
    /** Uses the file that the user chose for the next attempt. */
    repoint?(location: WorkspaceFileLocation): void;
    /**
     * Whether the user chose to open the workspace without the item, before the restore started.
     * Then the item is skipped without an attempt, and the restore does not ask about it.
     */
    isLeftOut?: boolean;
}

/** The files that the user chose during a restore, for the images and catalogs that opened from them. */
export interface WorkspaceRepointedSources {
    /** The saved source and the new source of each image, by its workspace ID. */
    images: Map<number, {from: WorkspaceImageSource | undefined; to: WorkspaceFileImageSource}>;
    /** The saved source and the new source of each catalog, by its workspace ID. */
    catalogs: Map<number, {from: WorkspaceCatalogSource; to: WorkspaceCatalogFileSource}>;
}

/**
 * The new sources of images and catalogs, and the new mirrors of online databases, to write to a
 * stored workspace. The user chooses them during a restore, or before the workspace opens.
 */
export interface WorkspaceSourceChanges {
    /** The saved source and the new source of each image, by its workspace ID. */
    images: Map<number, {from: WorkspaceImageSource | undefined; to: WorkspaceImageSource}>;
    /** The saved source and the new source of each catalog, by its workspace ID. */
    catalogs: Map<number, {from: WorkspaceCatalogSource; to: WorkspaceCatalogSource}>;
    /** The saved mirror and the new mirror of each online database. */
    mirrors?: Map<CatalogDatabase, {from: string | undefined; to: string}>;
}

/** The images and catalogs that the user chose to open a workspace without, by their workspace IDs. */
export interface WorkspaceLeftOutItems {
    imageIds: number[];
    catalogIds: number[];
}

/** The largest saved region ID that a restored region keeps. A larger one gets a new ID. */
const MAX_SAVED_REGION_ID = 2 ** 30;

/** The widgets that can show the PV preview in front. Each saves its view of the preview when it follows the image in front. */
const PV_PREVIEW_WIDGET_TYPES: string[] = ["render-config", "histogram", "spatial-profiler"];

/** Whether the points of a saved region make a shape. The backend refuses others, and then no widget could show anything of them. */
function hasShape(type: CARTA.RegionType, points: Point2D[]): boolean {
    if (!Array.isArray(points) || !points.every(point => Number.isFinite(point?.x) && Number.isFinite(point?.y))) {
        return false;
    }
    switch (type) {
        case CARTA.RegionType.POINT:
        case CARTA.RegionType.ANNPOINT:
            return points.length === 1;
        case CARTA.RegionType.LINE:
        case CARTA.RegionType.ANNLINE:
        case CARTA.RegionType.ANNVECTOR:
        case CARTA.RegionType.ANNRULER:
        case CARTA.RegionType.ANNTEXT:
            return points.length === 2;
        case CARTA.RegionType.POLYLINE:
        case CARTA.RegionType.ANNPOLYLINE:
        case CARTA.RegionType.POLYGON:
        case CARTA.RegionType.ANNPOLYGON:
            return points.length >= 3;
        case CARTA.RegionType.ANNULUS:
        case CARTA.RegionType.ANNANNULUS:
            return isAnnulusShape(points);
        default:
            return points.length === 2 && points[1].x > 0 && points[1].y > 0;
    }
}

/** A size of the beam or the scale bar. A script can set one outside the limits of the controls. */
const SAVED_SIZE: SettingRule<number> = {kind: "number", min: 0, isMinExcluded: true};
const SAVED_SHIFT: SettingRule<number> = {kind: "number", min: -Infinity};

/** Gives a saved value to a setter, unless it is missing or not valid. */
function applyIfValid<T>(rule: SettingRule, value: T | undefined, setter: (value: T) => void) {
    if (isValidSetting(rule, value)) {
        setter(value as T);
    }
}

function restorePlacement(saved: WorkspaceOverlayPlacement, settings: OverlayBeamStore | OverlayScaleBarStore) {
    applyIfValid(BEAM_SETTING_RULES.corner, saved.corner, settings.setCorner);
    applyIfValid(SAVED_SHIFT, saved.shiftX, settings.setShiftX);
    applyIfValid(SAVED_SHIFT, saved.shiftY, settings.setShiftY);
    applyIfValid(BEAM_SETTING_RULES.channelMapMode, saved.channelMapMode, settings.setChannelMapMode);
}

/** Returns "1 region" or "3 regions". */
function countOf(count: number, noun: string): string {
    return `${count} ${noun}${count === 1 ? "" : "s"}`;
}

/**
 * Returns why a load failed, as the backend or the request says it, without the final period. For
 * example, "File /data/cube.fits does not exist".
 */
function reasonOf(err: unknown): string | undefined {
    const text = (err instanceof Error ? err.message : String(err ?? "")).trim().replace(/\.$/, "");
    return text || undefined;
}

/** Throws the reason for an online catalog query that answered with no sources, for the report. */
function noSources(): never {
    throw new Error("the query found no sources");
}

/** Adds the reason to a sentence that reports a failure, when the reason is known. */
function withReason(sentence: string, reason: string | undefined): string {
    return reason ? `${sentence}: ${reason}` : sentence;
}

/** Returns the text with its first letter in upper case, such as "The moment images of cube.fits". */
function capitalized(text: string): string {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

/** What a workspace saves of an image in its pixels, its channels, its coordinates or its unit */
const PLACE_FIELDS = [
    "center",
    "zoomLevel",
    "axisZoomLevel",
    "zoomAxis",
    "channel",
    "stokes",
    "animationChannelRange",
    "offsetCoordinates",
    "regionsSet",
    "masks",
    "axisPositions",
    "fitResult",
    "intensityUnit",
    "spectralCoordinate",
    "spectralCoordinateSecondary",
    "spectralSystem",
    "restFrequency",
    "restFrame",
    "contourConfig",
    "vectorOverlayConfig",
    "unappliedContourConfig",
    "unappliedVectorOverlayConfig"
] as const;
const RANGE_FIELDS = ["scaleMin", "scaleMax", "selectedPercentile", "clipRule", "clipRegionId", "useCubeHistogram", "useCubeHistogramContours"];
const PLOT_PLACE_FIELDS = ["minX", "maxX", "minY", "maxY", "pixelBounds", "ranges", "channelRange", "channelUnit", "fitting"];

/**
 * Brings a workspace back into the running session, one named stage at a time.
 *
 * Restoring is not a single step: images have to exist before catalogs can be attached to them, a
 * catalog's rows have to match its saved query before its overlay is drawn, and the widgets and
 * plots showing a catalog can only be bound once it is loaded. Running the stages in a fixed order
 * makes what a restored session looks like a property of the workspace, rather than of which store
 * happened to be ready first.
 *
 * The restorer owns the order and the loading. What each piece of state means stays with whoever
 * owns it: a frame's own config stores, a catalog's profile store for its table and query, and its
 * display store for how it is drawn.
 */
export class WorkspaceRestorer implements WorkspaceIdReader {
    /**
     * The number of workspace loads that have started. A later load uses it to take over from an
     * earlier load. It is observable, so that a wait in an earlier load ends as soon as a later
     * load starts.
     */
    private static readonly GenerationCounter = observable.box(0);

    /**
     * Take the session over from whatever load is already running.
     *
     * A restore is a long run of asynchronous stages, and nothing stops a second load being started
     * while the first is still in the middle of one. The two would otherwise go on interleaving
     * their images, catalogs and layout into one session. The newest load owns the session, and an
     * older one stops as soon as it next gets the chance.
     *
     * @returns which load this is, to be passed to the restorer and checked against afterwards.
     */
    public static claimGeneration(): number {
        runInAction(() => WorkspaceRestorer.GenerationCounter.set(WorkspaceRestorer.GenerationCounter.get() + 1));
        return WorkspaceRestorer.GenerationCounter.get();
    }

    /** Returns the generation of the newest load. */
    public static currentGeneration(): number {
        return WorkspaceRestorer.GenerationCounter.get();
    }

    /** Whether a load is still the one the session is following. */
    public static isCurrentGeneration(generation: number): boolean {
        return generation === WorkspaceRestorer.GenerationCounter.get();
    }

    /**
     * Returns a copy of a stored workspace, with the sources of the images and catalogs that the
     * user chose new files for, and the mirrors that the user chose. Everything else is kept as
     * stored.
     *
     * Change a source or a mirror only while the stored workspace still has the value that the user
     * started from. The workspace may have been saved again since then, and an ID may then name
     * another file. Returns undefined when nothing can be changed.
     */
    public static withRepointedSources(workspace: Workspace, repointed: WorkspaceSourceChanges): Workspace | undefined {
        return WorkspaceRestorer.applyRepointedSources(workspace, repointed).workspace;
    }

    /**
     * Does what {@link withRepointedSources} does, and also returns the changes that it skipped,
     * because the stored workspace no longer has the value that they start from.
     */
    public static applyRepointedSources(workspace: Workspace, repointed: WorkspaceSourceChanges): {workspace: Workspace | undefined; skipped: WorkspaceSourceChanges} {
        let changes = 0;
        const skipped: Required<WorkspaceSourceChanges> = {images: new Map(), catalogs: new Map(), mirrors: new Map()};
        const fileIds = new Set(workspace.files?.map(fileInfo => fileInfo.id));
        const catalogIds = new Set(workspace.catalogs?.map(catalogInfo => catalogInfo.id));
        // A change of an item that the workspace no longer has is skipped too.
        repointed.images.forEach((repoint, id) => !fileIds.has(id) && skipped.images.set(id, repoint));
        repointed.catalogs.forEach((repoint, id) => !catalogIds.has(id) && skipped.catalogs.set(id, repoint));
        const files = workspace.files?.map(fileInfo => {
            const repoint = repointed.images.get(fileInfo.id);
            if (!repoint) {
                return fileInfo;
            }
            if (!isEqual(fileInfo.source, repoint.from)) {
                skipped.images.set(fileInfo.id, repoint);
                return fileInfo;
            }
            changes++;
            const source = repoint.to;
            // Drop the location fields of workspaces written before version 2, so that they do not
            // name the old file next to the new source.
            const patched: WorkspaceFile = {...fileInfo, source};
            delete patched.directory;
            delete patched.filename;
            delete patched.hdu;
            return patched;
        });
        const catalogs = workspace.catalogs?.map(catalogInfo => {
            const repoint = repointed.catalogs.get(catalogInfo.id);
            if (!repoint) {
                return catalogInfo;
            }
            if (!isEqual(catalogInfo.source, repoint.from)) {
                skipped.catalogs.set(catalogInfo.id, repoint);
                return catalogInfo;
            }
            changes++;
            return {...catalogInfo, source: repoint.to};
        });
        let catalogMirrors = workspace.catalogMirrors;
        for (const [database, {from, to}] of repointed.mirrors ?? []) {
            if (catalogMirrors?.[database] === from && from !== to) {
                changes++;
                catalogMirrors = {...catalogMirrors, [database]: to};
            } else if (catalogMirrors?.[database] !== from) {
                skipped.mirrors.set(database, {from, to});
            }
        }
        return {workspace: changes ? {...workspace, ...(files && {files}), ...(catalogs && {catalogs}), ...(catalogMirrors && {catalogMirrors})} : undefined, skipped};
    }

    /** One entry per item that could not be brought back as saved. */
    private readonly issues: WorkspaceIssue[] = [];
    /** Workspace image ID to the file ID this session gave it. */
    private readonly frameIds = new Map<number, number>();
    /** Workspace catalog ID to the file ID this session gave it. */
    private readonly catalogIds = new Map<number, number>();
    /** The Workspace ID of the first catalog whose query a mirror did not answer, by the URL of the mirror. */
    private readonly timedOutCatalogIds = new Map<string, number>();
    /**
     * The mirrors whose online catalog query failed in this restore, by URL. The number is the
     * round of the latest failure. A larger number means a later round.
     */
    private readonly failedMirrorRounds = new Map<string, number>();
    /** The number of rounds of the catalog stage so far. */
    private catalogRound = 0;
    /** For each Workspace image ID, maps the saved ID of each region to the ID of the restored region. */
    private readonly regionIds = new Map<number, Map<number, number>>();
    /** The number of images that opened with each AIPS beam support other than the value in effect for the session. */
    private readonly aipsBeamSupportOverrides = new Map<boolean, number>();
    /** The region IDs that this restore has asked the backend for, or that the session has. */
    private readonly takenRegionIds = new Set<number>();
    /** The region ID to ask for when a region cannot keep its saved ID. Set at the first use, above every saved ID. */
    private nextRegionId: number | undefined;
    /** The image the session is left with in front once the restore is done. */
    private frontFrame: FrameStore | undefined;
    /** The color-blended images rebuilt, by the image list index each was saved at. */
    private readonly colorBlendings = new Map<number, ColorBlendingStore>();
    /** The requests for generated images that the workspace saves, each with the images that it made. */
    private readonly generatedImages: WorkspaceGeneratedImages[];
    /** Every image the workspace shows, opened or made again, by its workspace ID. */
    private readonly images = new Map<number, WorkspaceFile>();
    /** How each generated image is named to the user, by its workspace ID. */
    private readonly generatedImageNames = new Map<number, string>();
    /** The images that moment images have been made from so far. */
    private readonly momentSources = new Set<FrameStore>();
    /** The workspace IDs of the images that the user skipped, and of the images made from them. */
    private readonly skippedImageIds = new Set<number>();
    /** The workspace IDs of the images that Recovery may still open. These are the images of the failed and the deferred items. */
    private readonly awaitedImageIds = new Set<number>();
    /** The files that the user chose, for the images and catalogs that opened from them. */
    public readonly repointed: WorkspaceRepointedSources = {images: new Map(), catalogs: new Map()};
    /**
     * Whether the image in front was a PV preview that the restore makes again: "pending" until the
     * restore puts the preview in front, then "restored". "none" when the image in front was not
     * such a preview, or the preview was not made again.
     */
    private activePvPreviewState: "none" | "pending" | "restored" = "none";
    /** The steps that the restore waits for at the same time, in the order that they started. */
    private readonly waitingSteps: {step?: WorkspaceLoadingStep}[] = [];
    /** Images whose reference is a generated image that is not made yet. They are matched when the reference is made. */
    private readonly pendingMatches: {frame: FrameStore; fileInfo: WorkspaceFile; kind: ReferenceKind}[] = [];

    /**
     * The device pixel ratio when the saved zoom of each image was applied, by workspace image ID.
     * When the window moves to a screen with another ratio later, the app scales the zoom by itself.
     */
    private readonly zoomPixelRatios = new Map<number, number>();

    /** The workspace IDs of the images that the user chose to open the workspace without. */
    private readonly leftOutImageIds: Set<number>;
    /** The workspace IDs of the catalogs that the user chose to open the workspace without. */
    private readonly leftOutCatalogIds: Set<number>;

    private readonly workspace: Workspace;

    constructor(
        saved: Workspace,
        private readonly generation: number,
        leftOut?: WorkspaceLeftOutItems,
        private readonly options?: {checkWindowSize?: boolean; isUnattended?: boolean}
    ) {
        const workspace = this.withUniqueIds(saved);
        this.workspace = workspace;
        this.leftOutImageIds = new Set(leftOut?.imageIds);
        this.leftOutCatalogIds = new Set(leftOut?.catalogIds);
        this.generatedImages = (Array.isArray(workspace.generatedImages) ? workspace.generatedImages : []).filter(
            generated => typeof generated?.request?.type === "string" && Array.isArray(generated.images) && generated.images.every(image => typeof image?.id === "number")
        );
        for (const fileInfo of workspace.files ?? []) {
            this.images.set(fileInfo.id, fileInfo);
        }
        for (const {images} of this.generatedImages) {
            for (const image of images) {
                this.images.set(image.id, image);
                this.generatedImageNames.set(image.id, image.name || "a generated image");
            }
        }
    }

    /** Returns the workspace with the first image and the first catalog of each ID. Everything else names them by their ID. */
    private withUniqueIds(workspace: Workspace): Workspace {
        const imageIds = new Set<number>();
        const catalogIds = new Set<number>();
        const isFirst = (ids: Set<number>, id: number | undefined, kind: WorkspaceItemKind, name: string): boolean => {
            if (id === undefined || !ids.has(id)) {
                ids.add(id as number);
                return true;
            }
            const label = `The ${kind === WorkspaceItemKind.Catalog ? "catalog" : "image"} ${name}`;
            const reason = `the workspace has another one with the ID ${id}`;
            this.report(kind, name, `${label} is not restored, because ${reason}`, WorkspaceIssueOutcome.Failed, {label, reason});
            return false;
        };
        const files = workspace.files?.filter(file => isFirst(imageIds, file.id, WorkspaceItemKind.Image, describeImageSource(file.source)));
        const generatedImages = Array.isArray(workspace.generatedImages)
            ? workspace.generatedImages.map(generated =>
                  Array.isArray(generated?.images) ? {...generated, images: generated.images.filter(image => isFirst(imageIds, image?.id, WorkspaceItemKind.GeneratedImage, image?.name || "a generated image"))} : generated
              )
            : workspace.generatedImages;
        const catalogs = Array.isArray(workspace.catalogs) ? workspace.catalogs.filter(catalog => isFirst(catalogIds, catalog?.id, WorkspaceItemKind.Catalog, describeCatalogSource(catalog?.source))) : workspace.catalogs;
        return {...workspace, files, ...(generatedImages && {generatedImages}), ...(catalogs && {catalogs})};
    }

    /** Every image the workspace shows: the files it opens, then the images its requests make. Leaves out images that were closed. */
    private get allImages(): WorkspaceFile[] {
        return Array.from(this.images.values()).filter(fileInfo => !fileInfo.closed);
    }

    /** How an image the workspace shows is named to the user. */
    private nameOf(fileInfo: WorkspaceFile): string {
        return this.generatedImageNames.get(fileInfo.id) ?? describeImageSource(fileInfo.source);
    }

    /** Whether this restore is still the one the session is following. */
    private get isCurrent(): boolean {
        return WorkspaceRestorer.isCurrentGeneration(this.generation);
    }

    /**
     * Take back out of the session an image this restore had asked for before it was superseded.
     *
     * A file that is already on its way from the backend is added to whatever session exists by the
     * time it arrives, which may be the one a later load has since cleared and started filling. The
     * restore that asked for it is the only thing that knows it does not belong there.
     */
    private closeSupersededImage(frame: FrameStore | undefined): void {
        if (frame && this.appStore.frames.includes(frame)) {
            this.appStore.closeFile(frame, false);
        }
    }

    /** The same, for a catalog that finished opening into a session this restore no longer owns. */
    private closeSupersededCatalog(catalogFileId: number | undefined): void {
        if (catalogFileId !== undefined) {
            this.appStore.catalogStore.close(catalogFileId);
        }
    }

    private get appStore(): AppStore {
        return AppStore.Instance;
    }

    /**
     * Restore the workspace, replacing whatever the session currently holds.
     *
     * @returns one entry per item that could not be brought back as saved.
     */
    public *restore(): Generator<Promise<unknown>, WorkspaceIssue[], any> {
        WorkspaceRestorer.clearSession();
        this.restoreSessionPreferences();
        this.useStartingLayout();
        this.restoreSpectralMatchingType();
        this.restoreImageCoordinates();
        yield* this.openImages();
        if (!this.isCurrent) {
            return this.issues;
        }
        yield* this.openHipsImages();
        if (!this.isCurrent) {
            return this.issues;
        }
        // End this step before the images are matched. A new rest frequency reaches the WCS of an
        // image only when the step that set it ends. Matching the images uses this WCS.
        this.restoreRestFrequencies(this.allImages);
        yield* awaited(Promise.resolve());
        if (!this.isCurrent) {
            return this.issues;
        }
        // The custom texts of the overlay describe the images of the workspace, so they come from the
        // workspace only. A workspace that saved none, such as one of workspace version 1, sets them
        // back to the defaults.
        this.appStore.overlaySettings.applyTextConfig(this.workspace.wcsOverlay);
        // The cube histograms are computed while the catalogs open. The restore waits for them before
        // it applies the layout.
        this.configureImages(this.allImages);
        yield* this.generateImages();
        if (!this.isCurrent) {
            return this.issues;
        }
        // The reference of an image may not have been made.
        for (const frame of this.appStore.frames) {
            if (!frame.spatialReference && frame.setAsideRegions?.length) {
                frame.ownRegionSet.returnSetAsideRegions();
            }
        }
        this.closeClosedImages();
        this.restoreDefaultSystem();
        this.restoreOffsetCoordinates();
        this.chooseFrontImage();
        const cubeHistograms = this.restoreCubeHistograms();
        this.restoreColorBlending();
        this.putImagesInSavedListOrder();
        this.putFrontImageBack();
        // Put the cursor back before the widgets are made. Then the cursor profiles are not made again
        // for another position. End the step right after it. Freezing the cursor moves the center of
        // the online query dialog when the step ends. The saved center is applied later.
        this.restoreCursor();
        yield* awaited(Promise.resolve());
        if (!this.isCurrent) {
            return this.issues;
        }
        this.restoreContourDataSource();
        this.restoreAnimator();
        this.restoreLog();
        yield* this.openCatalogs();
        if (!this.isCurrent) {
            return this.issues;
        }
        yield* this.configureCatalogs();
        if (!this.isCurrent) {
            return this.issues;
        }
        this.showProgress("Finishing the images");
        yield* awaited(cubeHistograms);
        if (!this.isCurrent) {
            return this.issues;
        }
        this.showProgress("Restoring the layout and widgets");
        this.restoreLayout();
        this.checkRestFrequencyImages();
        this.activePvPreviewState = this.savesActivePvPreview() ? "pending" : "none";
        yield* this.restoreViews();
        if (!this.isCurrent) {
            return this.issues;
        }
        // Before the zoom is fitted to the size of the view, because the saved size is that of a panel of the map.
        restoreChannelMap(this.appStore.channelMapStore, this.workspace.channelMap).forEach(message => this.report(WorkspaceItemKind.Setting, "Channel map", message));
        yield* this.restoreFieldOfView();
        if (!this.isCurrent) {
            return this.issues;
        }
        this.checkWindowSize();
        yield* this.restoreActivePvPreviewViews(this.restorePvPreviews());
        if (!this.isCurrent) {
            return this.issues;
        }
        this.settle();
        this.restoreDialogs();
        this.restoreWidgetSettings();
        this.restoreStackingOrder();
        this.restoreToolbar();
        // The "Auto spatial matching" switch of the moment generator. A workspace that leaves it out had it on.
        if ((this.workspace.momentAutoMatching !== false) !== (this.appStore.shouldMatchMoment !== false)) {
            this.appStore.toggleMomentToMatch();
        }
        // The Beam tab follows the image in front. Show the saved image after the image in front is chosen.
        const beamFrame = typeof this.workspace.beamSettingsImageId === "number" ? this.frameOf(this.workspace.beamSettingsImageId) : undefined;
        if (beamFrame) {
            this.appStore.overlaySettings.beam.setSelectedFrame(beamFrame.frameInfo.fileId);
        }
        const scaleBarFrame = typeof this.workspace.scaleBarSettingsImageId === "number" ? this.frameOf(this.workspace.scaleBarSettingsImageId) : undefined;
        if (scaleBarFrame) {
            this.appStore.overlaySettings.scaleBar.setSelectedFrame(scaleBarFrame.frameInfo.fileId);
        }
        // Apply the fields last. Choosing the image in front and freezing the cursor move the center of the dialog.
        if (this.workspace.onlineCatalogQuery && typeof this.workspace.onlineCatalogQuery === "object") {
            CatalogOnlineQueryConfigStore.Instance.applyWorkspaceConfig(this.workspace.onlineCatalogQuery);
        } else {
            CatalogOnlineQueryConfigStore.Instance.resetWorkspaceConfig();
        }
        HipsQueryStore.Instance.applyWorkspaceConfig(this.workspace.hipsQuery && typeof this.workspace.hipsQuery === "object" ? this.workspace.hipsQuery : ({} as WorkspaceHipsQuery));
        return this.issues;
    }

    /**
     * Starts a workspace saved without a layout copy, such as one of workspace version 1, from the
     * layout of the preferences, with the default image view settings and WCS overlay, as CARTA does when it starts.
     * Otherwise the widgets, the image view and the overlay of the previous session would stay. Do
     * this before the images and catalogs open, so that they open into the new widgets.
     */
    private useStartingLayout(): void {
        if (!this.workspace.layout) {
            this.applyStartingLayout();
        }
    }

    /** Applies the layout of the preferences, or the default layout, with the default image view settings and WCS overlay. */
    private applyStartingLayout(): void {
        const layoutStore = this.appStore.layoutStore;
        const preferred = this.appStore.preferenceStore.layout;
        if (!layoutStore.layoutExists(preferred) || !layoutStore.applyLayout(preferred)) {
            layoutStore.applyLayout(PresetLayout.DEFAULT);
        }
        // As in clearSession, a catalog of the workspace that opens later must not take the style of a
        // catalog widget of this layout.
        this.appStore.widgetsStore.removeUnopenedLayoutDisplayStores();
        this.appStore.imageViewConfigStore.applyConfig(null);
        this.appStore.overlaySettings.applyConfig(null).forEach(problem => this.report(WorkspaceItemKind.Layout, "", problem));
    }

    /**
     * Shows the images in the coordinate system that the layout copy saved, before they open. Images
     * are matched in the coordinates that the session shows: image coordinates match pixel to pixel,
     * and world coordinates match by sky position. So the images are matched as they were saved. When
     * the workspace saved no valid system, as a workspace of version 1, the session leaves image
     * coordinates for automatic coordinates, so that the images are matched by sky position. The
     * layout copy applies the other settings of the WCS overlay later.
     */
    private restoreImageCoordinates(): void {
        const savedSystem = this.savedWcsOverlay()?.global?.system;
        const global = this.appStore.overlaySettings.global;
        const system = Object.values(SystemType).includes(savedSystem) ? (savedSystem as SystemType) : global.system === SystemType.Image ? SystemType.Auto : undefined;
        if (system !== undefined) {
            runInAction(() => (global.system = system));
        }
    }

    /**
     * Takes the default system that the workspace saved, once all images are open. It is that of the
     * image loaded last, and the restore can load another image last. The default number formats
     * follow it. In AUTO, each image shows the system of its own file.
     */
    private restoreDefaultSystem(): void {
        this.appStore.overlaySettings.applySavedDefaults?.(this.savedWcsOverlay()?.global);
    }

    /** Returns the WCS overlay that the layout copy saved with the first image view that has settings. */
    private savedWcsOverlay(): any {
        const findImageViewSettings = (item: any): any => {
            if (!item || typeof item !== "object") {
                return undefined;
            }
            if (item.type === "component" && item.id === "image-view" && item.widgetSettings) {
                return item.widgetSettings;
            }
            for (const child of Array.isArray(item.content) ? item.content : []) {
                const found = findImageViewSettings(child);
                if (found) {
                    return found;
                }
            }
            return undefined;
        };
        const layout = this.workspace.layout as {docked?: unknown; floating?: unknown[]} | undefined;
        const settings = findImageViewSettings(layout?.docked) ?? (Array.isArray(layout?.floating) ? layout.floating.map(findImageViewSettings).find(Boolean) : undefined);
        return settings?.wcsOverlay;
    }

    /**
     * Puts the cursor where it was on the image in front, so that the cursor profiles show that
     * position, and freezes it again when it was frozen. A cursor that was not frozen follows the
     * mouse again when the mouse moves over the image. The position is in the pixels of the image
     * that was in front. When that image is not in front again, the cursor stays where it is. This
     * is reported only for an image that the workspace saved. An image that it does not save, such
     * as a PV preview, is made again later or not at all.
     */
    private restoreCursor(): void {
        const cursor = this.workspace.cursor;
        if (!cursor || typeof cursor.frozen !== "boolean") {
            // As CARTA does when it starts.
            this.appStore.setCursorFrozen(this.appStore.preferenceStore.isCursorFrozen);
            if (this.appStore.isCursorMirrored) {
                this.appStore.toggleCursorMirror();
            }
            return;
        }
        const position = cursor.position;
        const frame = this.appStore.activeFrame;
        const savedFrontFrame = this.workspace.selectedFile === undefined ? undefined : this.frameOf(this.workspace.selectedFile);
        if (frame && typeof position?.x === "number" && typeof position?.y === "number" && isFinite(position.x) && isFinite(position.y)) {
            if (frame === savedFrontFrame) {
                frame.setCursorPosition(position);
                frame.updateCursorRegion(position);
                // The cursor profiles follow the cursor only over the image. A cursor saved beside the
                // image shows its position, and the profiles stay where they were.
                const size = frame.frameInfo.fileInfoExtended;
                const isOverImage = !!size && position.x + 0.5 >= 0 && position.x + 0.5 <= size.width && position.y + 0.5 >= 0 && position.y + 0.5 <= size.height;
                if (isOverImage) {
                    this.cursorFileId = frame.frameInfo.fileId;
                }
            } else if (this.workspace.selectedFile !== undefined) {
                // The report lists this under the image that the cursor was on, when that image was not restored.
                this.report(WorkspaceItemKind.Layout, "Cursor", "The cursor was not put back where it was, because the image that it was on is not in front", undefined, {
                    causeImageId: this.workspace.selectedFile
                });
            }
        }
        this.appStore.setCursorFrozen(cursor.frozen);
        if ((cursor.mirrored === true) !== (this.appStore.isCursorMirrored === true)) {
            this.appStore.toggleCursorMirror();
        }
    }

    /**
     * Applies the image toolbar: whether it is expanded, the layer that the mouse works on, and, for
     * an older workspace, the type of a new region of the image in front. A value that is not valid
     * is not applied.
     */
    private restoreToolbar(): void {
        const toolbar = this.workspace.toolbar;
        if (!toolbar || typeof toolbar !== "object") {
            this.appStore.setToolbarExpanded(true);
            this.appStore.updateActiveLayer(ImageViewLayer.RegionMoving);
            return;
        }
        if (typeof toolbar.expanded === "boolean") {
            this.appStore.setToolbarExpanded(toolbar.expanded);
        }
        if (Object.values(ImageViewLayer).includes(toolbar.activeLayer)) {
            this.appStore.updateActiveLayer(toolbar.activeLayer);
        }
        // Each image restores its own type of a new region and region mode. Only a workspace whose
        // images do not save them needs the ones of the toolbar. Otherwise the toolbar values of an
        // image that was not restored would replace those of the image in front.
        const activeFrame = this.appStore.activeFrame;
        const owner = activeFrame?.spatialReference ?? activeFrame;
        const ownerInfo = owner ? this.allImages.find(fileInfo => this.frameIds.get(fileInfo.id) === owner.frameInfo.fileId) : undefined;
        if (ownerInfo?.regionsSet && (ownerInfo.regionsSet.newRegionType !== undefined || ownerInfo.regionsSet.regionMode !== undefined)) {
            return;
        }
        const regionSet = activeFrame?.regionSet;
        if (regionSet && Object.values(CARTA.RegionType).includes(toolbar.newRegionType as CARTA.RegionType)) {
            regionSet.setNewRegionType(toolbar.newRegionType as CARTA.RegionType);
        }
        if (regionSet && (toolbar.regionMode === RegionMode.MOVING || toolbar.regionMode === RegionMode.CREATING)) {
            regionSet.setMode(toolbar.regionMode);
        }
    }

    /**
     * Opens the analysis dialogs that were open, where they were and with the tab that they showed,
     * and closes the other analysis dialogs. Open them last, when the images and regions that they
     * show are back.
     */
    private restoreDialogs(): void {
        // A workspace that saved no list, such as one of workspace version 1, had no analysis dialog open.
        const saved = Array.isArray(this.workspace.openDialogs) ? this.workspace.openDialogs : [];
        const dialogStore = this.appStore.dialogStore;
        WORKSPACE_DIALOGS.filter(id => !saved.includes(id) && dialogStore.dialogVisible.get(id)).forEach(id => dialogStore.hideDialog(id));
        const places = this.workspace.dialogs && typeof this.workspace.dialogs === "object" ? this.workspace.dialogs : {};
        for (const id of saved.filter(id => WORKSPACE_DIALOGS.includes(id))) {
            const dialog = Object.hasOwn(places, id) && places[id] && typeof places[id] === "object" ? places[id] : {};
            // The header search of the File Info dialog opens with its text only when the dialog opens,
            // so close the dialog first when it is open.
            if (id === DialogId.FileInfo && dialogStore.dialogVisible.get(id)) {
                dialogStore.hideDialog(id);
            }
            // A dialog that the workspace did not place, or whose tab it did not keep, goes back to the
            // middle of the window or to its first tab. It does not keep its place or tab from before.
            dialogStore.resetPlaceAndTab(id);
            const geometry = WorkspaceRestorer.savedDialogGeometry(dialog);
            if (geometry) {
                dialogStore.setDialogGeometry(id, geometry);
            }
            const tabs = WORKSPACE_DIALOG_TABS[id] ?? {};
            if (typeof dialog.tab === "string" && Object.hasOwn(tabs, dialog.tab)) {
                dialogStore.selectTab(id, tabs[dialog.tab]);
            }
            if (id === DialogId.FileInfo) {
                dialogStore.setFileInfoSearchString(typeof dialog.search === "string" ? dialog.search : undefined);
            }
            if (id === DialogId.Fitting) {
                const height = dialog.settingsHeight;
                dialogStore.restoreFittingSettingsHeight(typeof height === "number" && isFinite(height) && height >= 0 ? Math.min(height, 100) : undefined);
            }
            if (id === DialogId.Snippet) {
                this.showSnippetDialog();
            } else {
                dialogStore.showDialog(id);
            }
        }
        this.restoreDialogSettings();
    }

    /**
     * Opens the Snippet dialog with the saved snippet or the example of the saved name. A saved snippet
     * is not shown when the workspace belongs to another user, because the snippets of the opener are
     * not the ones of that user. An example is the same for every user. The dialog is empty when the
     * opener has no snippet of that name, and the report says so. When the opener has turned code
     * snippets off, the restore turns them on for this session only, and the report says so. The
     * preference stays off.
     */
    private showSnippetDialog(): void {
        const dialogStore = this.appStore.dialogStore;
        const preferenceStore = this.appStore.preferenceStore;
        if (preferenceStore?.areCodeSnippetsShown === false) {
            preferenceStore.setCodeSnippetsEnabledForSession(true);
            this.report(WorkspaceItemKind.Layout, "Snippet", "Code snippets are turned on for this session only, because the workspace has the Snippet dialog open. The preference stays off");
        }
        const name = this.workspace.dialogSettings?.snippet?.name;
        const saved = typeof name === "string" ? this.appStore.snippetStore.snippets.get(name) : undefined;
        const snippet = saved && (this.workspace.editable !== false || saved.tags?.includes("example")) ? saved : undefined;
        if (snippet) {
            dialogStore.showDialog(DialogId.Snippet, {snippet, name});
            return;
        }
        dialogStore.showDialog(DialogId.Snippet, {newSnippet: true});
        if (typeof name === "string" && name && this.workspace.editable !== false) {
            this.report(WorkspaceItemKind.Layout, "Snippet", `The Snippet dialog is empty, because there is no saved snippet named "${name}"`);
        }
    }

    /**
     * Shows the settings that the Contour and Vector Overlay dialogs showed but that were not applied.
     * A dialog without saved settings shows the settings of its image. Call it after the dialogs open,
     * because the level generator of the Contour dialog takes its saved values only when it is open.
     */
    private restoreDialogSettings(): void {
        const saved = this.workspace.dialogSettings && typeof this.workspace.dialogSettings === "object" ? this.workspace.dialogSettings : {};
        const settingsOf = (values: WorkspaceContourDialogSettings | WorkspaceVectorOverlayDialogSettings | undefined) => {
            if (!values || typeof values !== "object" || typeof values.imageId !== "number") {
                return undefined;
            }
            const frame = this.frameOf(values.imageId);
            return frame ? {frame, values} : undefined;
        };
        const dialogStore = this.appStore.dialogStore;
        dialogStore.applyUnappliedSettings(DialogId.Contour, settingsOf(saved.contour));
        dialogStore.applyUnappliedSettings(DialogId.Vector, settingsOf(saved.vectorOverlay));
    }

    /**
     * Returns where a saved dialog was, or undefined when the workspace did not place it or a value is
     * not valid. The dialog keeps itself inside the layout area when it is placed.
     */
    private static savedDialogGeometry(dialog: WorkspaceDialog): DialogGeometry | undefined {
        const {x, y, width, height} = dialog;
        const isFinite = (value: unknown): value is number => typeof value === "number" && Number.isFinite(value);
        if (!isFinite(x) || !isFinite(y) || !isFinite(width) || !isFinite(height) || width <= 0 || height <= 0) {
            return undefined;
        }
        return {x, y, width, height};
    }

    /**
     * Opens the settings panels of widgets that were open, where they were, and closes the other
     * floating settings panels. Open them after the layout, when the widgets are back.
     */
    private restoreWidgetSettings(): void {
        const saved = this.workspace.openWidgetSettings;
        if (!Array.isArray(saved)) {
            return;
        }
        const widgetsStore = this.appStore.widgetsStore;
        widgetsStore.floatingWidgets.filter(config => config.type === "floating-settings").forEach(config => widgetsStore.removeFloatingWidget(config.id));
        const isPlaced = (value: unknown): value is number => typeof value === "number" && Number.isFinite(value) && value >= 0;
        const opened: {id: string; widgetsBelow: unknown}[] = [];
        for (const panel of saved) {
            if (!panel || typeof panel.widgetId !== "string" || typeof panel.widgetType !== "string" || typeof panel.title !== "string") {
                continue;
            }
            const parentId = widgetsStore.layoutIdOf(panel.widgetType, panel.widgetId);
            if (parentId === undefined) {
                this.report(WorkspaceItemKind.Layout, panel.title, "The settings panel of this widget was not opened, because the widget was not restored");
                continue;
            }
            widgetsStore.createFloatingSettingsWidget(panel.title, parentId, panel.widgetType);
            const config = widgetsStore.floatingWidgets.find(w => w.type === "floating-settings" && w.parentId === parentId);
            if (config && isPlaced(panel.x) && isPlaced(panel.y)) {
                config.setDefaultPosition(panel.x, panel.y);
            }
            if (config && isPlaced(panel.width) && isPlaced(panel.height) && panel.width > 0 && panel.height > 0) {
                config.setDefaultSize(panel.width, panel.height);
            }
            if (config) {
                opened.push({id: config.id, widgetsBelow: panel.widgetsBelow});
            }
        }
        this.restorePanelStackingOrder(opened);
    }

    /**
     * Puts each PV Preview Viewer back between the floating widgets, as it was stacked, and makes the
     * PV preview that was the active image active again. Call it after the previews are made again.
     * A viewer opens on top of the floating widgets when its preview arrives. A preview that arrives
     * after the restore stops waiting for it stays where it opens, and does not become active.
     *
     * @returns whether the PV preview that was the active image is the active image again.
     */
    private restorePvPreviews(): boolean {
        const widgetsStore = this.appStore.widgetsStore;
        const zIndexManager = this.appStore.zIndexManager;
        const isCount = (value: unknown): value is number => typeof value === "number" && Number.isInteger(value) && value >= 0;
        const viewers: {id: string; widgetsBelow: number}[] = [];
        let activePreview: FrameStore | undefined;
        widgetsStore.pvGeneratorWidgets.forEach((generator, layoutId) => {
            const config = this.workspace.plotWidgets?.[generator.widgetId] as WorkspacePvGeneratorWidgetConfig | undefined;
            const preview = config?.preview;
            if (!preview || typeof preview !== "object" || !generator.previewFrame) {
                return;
            }
            if (preview.isActive === true) {
                activePreview = generator.previewFrame;
            }
            const viewer = widgetsStore.floatingWidgets.find(widget => widget.type === "pv-preview" && widget.parentId === layoutId);
            const widgetsBelow = preview.panel?.widgetsBelow;
            if (viewer && isCount(widgetsBelow)) {
                viewers.push({id: viewer.componentId || viewer.id, widgetsBelow});
            }
        });
        if (viewers.length) {
            // Settings panels save their own place in the stack, and the restore opens them later.
            const viewerIds = new Set(viewers.map(viewer => viewer.id));
            const order = widgetsStore.floatingWidgets
                .filter(config => config.type !== "floating-settings")
                .map(config => config.componentId || config.id)
                .filter(id => !viewerIds.has(id))
                .sort((a, b) => (zIndexManager.findIndex(a) ?? 0) - (zIndexManager.findIndex(b) ?? 0));
            // Put the lowest viewer in first. Each saved count includes the viewers below it.
            viewers.sort((a, b) => a.widgetsBelow - b.widgetsBelow).forEach(viewer => order.splice(Math.min(viewer.widgetsBelow, order.length), 0, viewer.id));
            // Bringing each one to the top, from the bottom one to the top one, stacks them in this order.
            order.forEach(id => zIndexManager.updateIndexOnSelect(id));
        }
        if (activePreview) {
            this.appStore.updateActiveImageByFrame(activePreview);
        }
        return !!activePreview;
    }

    /** Returns whether the image in front was a PV preview whose request the workspace saved. The restore makes the preview again. */
    private savesActivePvPreview(): boolean {
        return Object.values(this.workspace.plotWidgets ?? {}).some(config => {
            const preview = (config as WorkspacePvGeneratorWidgetConfig | undefined)?.preview;
            return preview?.isActive === true && !!preview.request && typeof preview.request === "object";
        });
    }

    public isActivePvPreviewPending(): boolean {
        return this.activePvPreviewState === "pending";
    }

    /**
     * Applies the saved view of each widget that follows the image in front, when the image in front
     * was a PV preview. The widgets did not apply it before the preview was in front. A preview that
     * was not made again leaves them on the image in front without their saved view.
     *
     * @param isPreviewActive - whether the preview is the active image again.
     */
    private *restoreActivePvPreviewViews(isPreviewActive: boolean): Generator<Promise<unknown>, void, any> {
        if (this.activePvPreviewState !== "pending") {
            return;
        }
        const plotWidgets = this.workspace.plotWidgets;
        const followsActiveImage = (config: WorkspacePlotWidgetConfig) => PV_PREVIEW_WIDGET_TYPES.includes(config?.type) && (config as {imageId?: unknown}).imageId === undefined;
        if (!isPreviewActive) {
            this.activePvPreviewState = "none";
            // Report only a widget that saved a zoom of the preview.
            const hasSavedZoom = (config: WorkspacePlotWidgetConfig) => ["minX", "minY", "pixelBounds"].some(field => (config as unknown as Record<string, unknown>)[field] !== undefined);
            if (Object.values(plotWidgets ?? {}).some(config => followsActiveImage(config) && hasSavedZoom(config))) {
                this.report(WorkspaceItemKind.PlotWidget, "", "The widgets that follow the image in front show it without their saved zoom, because the PV preview that was in front was not made again");
            }
            return;
        }
        this.activePvPreviewState = "restored";
        // The widgets were bound before, so the problems were reported then.
        this.appStore.widgetsStore.restorePlotWidgetBindings(plotWidgets, this, followsActiveImage);
        yield* awaited(Promise.resolve());
        if (this.isCurrent) {
            this.appStore.widgetsStore.restorePlotWidgetViews(plotWidgets, this, followsActiveImage);
        }
    }

    /**
     * Puts each settings panel back between the floating widgets, as it was stacked. A new panel opens
     * on top of the floating widgets. A workspace that does not say how many widgets were below its
     * panels keeps the panels on top.
     *
     * @param panels - the panels that the restore opened, from the bottom one to the top one.
     */
    private restorePanelStackingOrder(panels: {id: string; widgetsBelow: unknown}[]): void {
        const isCount = (value: unknown): value is number => typeof value === "number" && Number.isInteger(value) && value >= 0;
        if (!panels.some(panel => isCount(panel.widgetsBelow))) {
            return;
        }
        const zIndexManager = this.appStore.zIndexManager;
        const panelIds = new Set(panels.map(panel => panel.id));
        // A floating widget is stacked by its component ID when it has one, such as a catalog plot.
        const widgets = this.appStore.widgetsStore.floatingWidgets
            .filter(config => !panelIds.has(config.id))
            .map(config => config.componentId || config.id)
            .sort((a, b) => (zIndexManager.findIndex(a) ?? 0) - (zIndexManager.findIndex(b) ?? 0));
        const order: string[] = [];
        let next = 0;
        for (const panel of panels) {
            const count = isCount(panel.widgetsBelow) ? Math.max(next, Math.min(panel.widgetsBelow, widgets.length)) : widgets.length;
            while (next < count) {
                order.push(widgets[next++]);
            }
            order.push(panel.id);
        }
        order.push(...widgets.slice(next));
        // Bringing each one to the top, from the bottom one to the top one, stacks them in this order.
        order.forEach(id => zIndexManager.updateIndexOnSelect(id));
    }

    /**
     * Puts each open dialog back between the floating widgets and settings panels, as it was stacked.
     * Call it after the dialogs, the layout and the settings panels are open. A workspace that does
     * not say how many widgets were below its dialogs keeps the order that the restore opened them in.
     */
    private restoreStackingOrder(): void {
        const saved = this.workspace.openDialogs;
        const places = this.workspace.dialogs && typeof this.workspace.dialogs === "object" ? this.workspace.dialogs : {};
        const isCount = (value: unknown): value is number => typeof value === "number" && Number.isInteger(value) && value >= 0;
        const belowOf = (id: string) => (Object.hasOwn(places, id) ? places[id]?.widgetsBelow : undefined);
        if (!Array.isArray(saved) || !saved.some(id => isCount(belowOf(id)))) {
            return;
        }
        const dialogStore = this.appStore.dialogStore;
        const zIndexManager = this.appStore.zIndexManager;
        const dialogs = saved.filter(id => WORKSPACE_DIALOGS.includes(id) && dialogStore.dialogVisible.get(id));
        // A floating widget is stacked by its component ID when it has one, such as a catalog plot.
        const widgets = this.appStore.widgetsStore.floatingWidgets.map(config => config.componentId || config.id).sort((a, b) => (zIndexManager.findIndex(a) ?? 0) - (zIndexManager.findIndex(b) ?? 0));
        const order: string[] = [];
        let next = 0;
        for (const id of dialogs) {
            const below = belowOf(id);
            const count = isCount(below) ? Math.min(below, widgets.length) : widgets.length;
            while (next < count) {
                order.push(widgets[next++]);
            }
            order.push(id);
        }
        order.push(...widgets.slice(next));
        // Bringing each one to the top, from the bottom one to the top one, stacks them in this order.
        order.forEach(id => zIndexManager.updateIndexOnSelect(id));
    }

    /**
     * Applies the settings of the animator, and the channels that it plays of each image. Do this
     * after the images open. Opening an image chooses what the animator steps through.
     */
    private restoreAnimator(): void {
        const isInteger = (value: unknown): value is number => typeof value === "number" && Number.isInteger(value);
        for (const fileInfo of this.allImages) {
            const frame = this.frameOf(fileInfo.id);
            const range = fileInfo.animationChannelRange;
            const depth = frame?.frameInfo.fileInfoExtended?.depth ?? 1;
            if (frame && Array.isArray(range) && range.length === 2 && range.every(isInteger) && range[0] >= 0 && range[0] <= range[1] && range[1] < depth) {
                frame.setAnimationRange([range[0], range[1]]);
            }
        }
        const saved = this.workspace.animator;
        const animator = this.appStore.animatorStore;
        if (!saved || typeof saved !== "object") {
            animator.resetSettings();
            return;
        }
        if (isInteger(saved.frameRate) && saved.frameRate >= animator.minFrameRate && saved.frameRate <= animator.maxFrameRate) {
            animator.setFrameRate(saved.frameRate);
        }
        if (isInteger(saved.step) && saved.step >= animator.minStep && saved.step <= animator.maxStep) {
            animator.setStep(saved.step);
        }
        if (Object.values(PlayMode).includes(saved.playMode)) {
            animator.setPlayMode(saved.playMode);
        }
        if (Object.values(AnimationMode).includes(saved.mode) && saved.mode !== AnimationMode.NONE) {
            const slider = saved.mode === AnimationMode.AXIS ? this.appStore.activeFrame?.sliderAxes?.find(({axis}) => axis === saved.axis) : undefined;
            animator.setAnimationMode(saved.mode, slider?.name);
            // The animator refuses the time series mode when the time series has fewer than 2 images.
            if (saved.mode === AnimationMode.TIME_SERIES && animator.animationMode !== saved.mode) {
                this.report(WorkspaceItemKind.Layout, "Animator", "The animator does not play the time series, because fewer than 2 images of the time series were restored");
            }
        }
        if (Object.values(NumericInputType).includes(saved.numericInputType as NumericInputType)) {
            animator.setNumericInputType(saved.numericInputType as NumericInputType);
        }
    }

    /** Applies what the Log widget showed: the lowest level of the entries, and the hidden tags. A value that is not valid is not applied. */
    private restoreLog(): void {
        const saved = this.workspace.log;
        const logStore = this.appStore.logStore;
        if (!saved || typeof saved !== "object") {
            logStore.setLevel(CARTA.ErrorSeverity.INFO);
            logStore.setHiddenTags([]);
            return;
        }
        if (Object.values(CARTA.ErrorSeverity).includes(saved.level)) {
            logStore.setLevel(saved.level);
        }
        if (Array.isArray(saved.hiddenTags) && saved.hiddenTags.every(tag => typeof tag === "string")) {
            logStore.setHiddenTags(saved.hiddenTags);
        }
    }

    /**
     * Shows in the Contour dialog the image that it showed, when it did not follow the active image.
     * Otherwise locks the dialog to the active image again. A workspace saves no image when the dialog
     * followed the active image, and an earlier workspace can have left the dialog unlocked. Do this
     * after the image in front is chosen. A change of the image in front changes the image of the
     * dialog while the dialog follows it.
     */
    private restoreContourDataSource(): void {
        const imageId = this.workspace.contourDataSource?.imageId;
        const frame = typeof imageId === "number" ? this.frameOf(imageId) : undefined;
        if (frame) {
            this.appStore.setContourDataSourceUnlocked(frame);
            return;
        }
        if (typeof imageId === "number") {
            this.report(WorkspaceItemKind.Image, "", "The Contour dialog follows the active image, because the image that it showed was not restored");
        }
        if (!this.appStore.isFrameLockedToContour) {
            this.appStore.toggleFrameContourLock();
        }
    }

    /**
     * Report something that could not be brought back, naming what it was about.
     *
     * @param outcome - why the item is not in the session at all. Leave it out when the item is in
     *                  the session, but not as it was saved.
     */
    private report(
        kind: WorkspaceItemKind,
        subject: string,
        message: string,
        outcome?: WorkspaceIssueOutcome,
        details?: Pick<WorkspaceIssue, "label" | "reason" | "imageIds" | "causeImageId" | "catalogIds" | "causeCatalogId" | "isNote">
    ): void {
        this.issues.push({kind, subject, message, outcome, ...details});
    }

    /**
     * Stage 1: put the session back to an empty state for the workspace to be restored into.
     * Cancelling a load does the same, to close what the load has opened so far.
     */
    public static clearSession(): void {
        const appStore = AppStore.Instance;
        CatalogApiService.Instance.cancelPendingQueries("The online catalog query was given up on to open a workspace");
        appStore.catalogStore.interruptRequests("The previous workspace restore was interrupted");
        appStore.animatorStore.stopAnimation();
        // The images open into the normal view. The channel map of the workspace comes when they are ready.
        appStore.channelMapStore.setChannelMapEnabled(false);
        appStore.tileService.clearRequestQueue();
        appStore.removeAllFrames();
        appStore.overlaySettings.forgetRestoredSettings();
        appStore.preferenceStore.setCodeSnippetsEnabledForSession(false);
        // A regular layout, such as the one of the preferences, can have made the display store of a
        // catalog that never opened. A catalog of the workspace with that file ID would take its style.
        appStore.widgetsStore.removeUnopenedLayoutDisplayStores();
    }

    /**
     * Start a step that the restore waits for, and return how to show and end it.
     *
     * Steps can overlap. For example, a cube histogram is computed while an online catalog query
     * runs. The dialog shows the step that started last, with its Skip. When that step ends, the
     * dialog shows the step before it again. A step that ends does not remove the step of another
     * wait.
     */
    private startStep(): {show: (step: WorkspaceLoadingStep) => void; end: () => void} {
        const entry: {step?: WorkspaceLoadingStep} = {};
        this.waitingSteps.push(entry);
        const update = () => {
            // A later load owns the dialog. It shows its own steps.
            if (this.isCurrent) {
                const shown = [...this.waitingSteps].reverse().find(waiting => waiting.step);
                this.appStore.setWorkspaceLoadingStep(shown?.step);
            }
        };
        return {
            show: step => {
                if (this.waitingSteps.includes(entry)) {
                    entry.step = step;
                    update();
                }
            },
            end: () => {
                const index = this.waitingSteps.indexOf(entry);
                if (index >= 0) {
                    this.waitingSteps.splice(index, 1);
                    update();
                }
            }
        };
    }

    /** Show the user the stage that this restore is in, and the item of the stage that it is on. */
    private showProgress(stage: string, index?: number, count?: number, item?: string): void {
        if (this.isCurrent) {
            this.appStore.setWorkspaceRestoreProgress({stage, index, count, item});
        }
    }

    /**
     * Applies the preferences that the workspace saved, for this session only, before any image
     * opens. Then the images, contours and regions that the restore makes use them. A workspace that
     * saved none removes the session values of a previous workspace.
     */
    private restoreSessionPreferences(): void {
        const preferenceStore = this.appStore.preferenceStore;
        if (!preferenceStore) {
            return;
        }
        const {rejectedKeys} = preferenceStore.applySessionPreferences(this.workspace.preferences);
        if (rejectedKeys.length) {
            const preferences = rejectedKeys.length === 1 ? `the preference ${rejectedKeys[0]}` : `${rejectedKeys.length} preferences (${rejectedKeys.join(", ")})`;
            this.report(WorkspaceItemKind.Layout, "preferences", `Could not apply ${preferences} for this session: this version does not know the preference or does not accept the saved value. Your own value is used`);
        }
    }

    /**
     * Sets the spectral coordinate that spectrally matched images are matched by. Set it before the
     * images are matched, as matching an image moves it to the channel of its reference in this
     * coordinate. A workspace saved before it kept this setting, such as one of workspace version 1,
     * uses the preference, as CARTA does when it starts. So does a type that this version does not
     * know.
     */
    private restoreSpectralMatchingType(): void {
        const type = this.workspace.spectralMatchingType;
        if (type === undefined) {
            this.appStore.setSpectralMatchingType(this.appStore.preferenceStore.spectralMatchingType);
            return;
        }
        if (SPECTRAL_MATCHING_TYPES.includes(type)) {
            this.appStore.setSpectralMatchingType(type);
        } else {
            this.appStore.setSpectralMatchingType(this.appStore.preferenceStore.spectralMatchingType);
            this.report(WorkspaceItemKind.Image, "spectral matching", `Could not restore the spectral matching type ${String(type)}: it is not one this version knows, so images are matched by ${this.appStore.spectralMatchingType}`);
        }
    }

    /** Stage 2: open every image, and map the workspace's image IDs onto this session's file IDs. */
    private *openImages(): Generator<Promise<unknown>, void, any> {
        yield* this.runStage(
            "Opening images",
            (this.workspace.files ?? []).map(fileInfo => this.imageTask(fileInfo))
        );
        this.putImagesInSavedOrder();
        this.reportAipsBeamSupport();
    }

    /** Reports the images that opened with an AIPS beam support other than the value in effect for the session. */
    private reportAipsBeamSupport(): void {
        const valueInEffect = this.appStore.preferenceStore?.hasAipsBeamSupport ? "on" : "off";
        for (const [isSupported, count] of this.aipsBeamSupportOverrides) {
            const images = count === 1 ? "1 image is" : `${count} images are`;
            this.report(
                WorkspaceItemKind.Layout,
                "AIPS beam support",
                `${images} opened with AIPS beam support ${isSupported ? "on" : "off"}, as the workspace saved ${count === 1 ? "it" : "them"}. Images that you open later use AIPS beam support ${valueInEffect}`,
                undefined,
                {isNote: true}
            );
        }
        this.aipsBeamSupportOverrides.clear();
    }

    /**
     * Puts the opened images in the order that the workspace saved them in. An image that opens
     * after a retry or from a new file is added after the other images, so move it back to its
     * saved place.
     */
    private putImagesInSavedOrder(): void {
        if (!this.isCurrent) {
            return;
        }
        const imageList = this.appStore.imageViewConfigStore;
        const fileIds = (this.workspace.files ?? []).map(fileInfo => this.frameIds.get(fileInfo.id)).filter((fileId): fileId is number => fileId !== undefined);
        const indexes = fileIds.map(fileId => imageList.getImageListIndex(ImageType.FRAME, fileId)).filter(index => index >= 0);
        // The images of this restore take the places from the first of them on.
        let place = Math.min(...indexes);
        for (const fileId of fileIds) {
            const index = imageList.getImageListIndex(ImageType.FRAME, fileId);
            if (index < 0) {
                continue;
            }
            if (index !== place) {
                this.appStore.reorderFrame(index, place, 1);
            }
            place++;
        }
    }

    /** Returns the task that opens one image, from its saved source or from the file the user chooses. */
    private imageTask(fileInfo: WorkspaceFile): RestoreTask {
        const state = {source: fileInfo.source, isRepointed: false};
        return {
            subject: () => describeImageSource(state.source),
            imageIds: [fileInfo.id],

            attempt: () => this.attemptImage(fileInfo, state),
            repoint: ({directory, filename, hdu}) => {
                state.source = {type: "file", directory, filename, hdu};
                state.isRepointed = true;
            },
            isLeftOut: this.leftOutImageIds.has(fileInfo.id)
        };
    }

    private *attemptImage(fileInfo: WorkspaceFile, state: {source: WorkspaceImageSource | undefined; isRepointed: boolean}): Generator<Promise<unknown>, TaskOutcome, any> {
        const {source} = state;
        // The workspace names the image by its saved file, also after the user chose another file.
        const subject = describeImageSource(fileInfo.source);
        const tried = state.isRepointed ? ` from ${describeImageSource(source)}` : "";
        if (this.leftOutImageIds.has(fileInfo.id)) {
            return this.leftOutItem(WorkspaceItemKind.Image, subject, `The image ${subject}`, "a file was missing when the workspace was opened", this.dependentsOfImages([fileInfo.id]));
        }
        if (!source || !["file", "lel", "hypercube"].includes(source.type)) {
            const reason = "the source is not one this version can open";
            this.report(WorkspaceItemKind.Image, subject, `Could not open the image ${subject}: ${reason}`, WorkspaceIssueOutcome.Failed, {label: `The image ${subject}`, reason, imageIds: [fileInfo.id]});
            return "done";
        }
        let frame: FrameStore | undefined;
        let reason: string | undefined;
        try {
            frame = yield* this.openWithAxes(fileInfo, source);
        } catch (err) {
            console.error(err);
            reason = reasonOf(err);
        }
        // Check again here, not only before the attempt. The image finished opening while this
        // restore was suspended. A load that started in the meantime may own the session now.
        if (!this.isCurrent) {
            this.closeSupersededImage(frame);
            return "done";
        }
        if (!frame) {
            return {
                kind: WorkspaceItemKind.Image,
                subject,
                message: withReason(`Could not open the image ${subject}${tried}`, reason),
                label: `The image ${subject}${tried}`,
                reason,
                repointKind: source?.type === "file" ? "image" : undefined,
                canRetry: source?.type !== "file",
                dependents: this.dependentsOfImages([fileInfo.id])
            };
        }
        if (state.isRepointed && source?.type === "file") {
            this.repointed.images.set(fileInfo.id, {from: fileInfo.source, to: source});
        }
        this.checkContents(fileInfo, frame, describeImageSource(source));
        this.adoptImage(fileInfo, frame);
        yield* this.restoreAxisPositions(fileInfo, frame);
        yield* this.restoreMasks([fileInfo]);
        return "done";
    }

    /** The images that do not have the saved pixels any more, with what they have instead, such as "another size" */
    private readonly otherImages = new Map<number, string>();

    /** Compares an image with what the workspace saved about it. Another image can have the same name now. */
    private checkContents(fileInfo: WorkspaceFile, frame: FrameStore, name: string): void {
        // The pixels of the other axes are already left out.
        if (!fileInfo.contents || typeof fileInfo.contents !== "object" || this.otherImages.has(fileInfo.id)) {
            return;
        }
        const contents = imageContentsOf(frame);
        const difference = describeOtherImage(fileInfo.contents, contents);
        if (difference) {
            this.leaveOutPlaces(fileInfo, difference);
            this.report(
                WorkspaceItemKind.Image,
                name,
                `${name} is another image than the one that the workspace was saved with: it has ${difference}. Its regions, position, channel, polarization, masks, value ranges, contours and vector overlay were left out`
            );
        } else if (isFileChanged(fileInfo.contents, contents)) {
            this.report(WorkspaceItemKind.Image, name, `The file ${name} has changed since the workspace was saved. All that was saved for it is shown on it`, undefined, {isNote: true});
        }
    }

    /** Leaves out what belongs to the pixels, the coordinates or the unit of an image that is not the saved one any more. */
    private leaveOutPlaces(fileInfo: WorkspaceFile, difference: string): void {
        const {id} = fileInfo;
        this.otherImages.set(id, difference);
        PLACE_FIELDS.forEach(field => delete fileInfo[field]);
        if (fileInfo.renderConfig) {
            // As for a new image
            fileInfo.renderConfig = {...omit(fileInfo.renderConfig, RANGE_FIELDS), clipRule: this.appStore.preferenceStore?.clipRule ?? undefined} as WorkspaceFile["renderConfig"];
        }
        // The rest of the workspace also has places on it. What names no image belongs to the one in front.
        const {workspace} = this;
        const isFront = workspace.selectedFile === id;
        const isOn = (imageId: unknown) => imageId === id || (isFront && imageId === undefined);
        if (isFront) {
            delete workspace.cursor?.position;
            delete workspace.channelMap?.startChannel;
            delete workspace.onlineCatalogQuery;
        }
        for (const dialog of ["contour", "vectorOverlay"] as const) {
            if (workspace.dialogSettings?.[dialog]?.imageId === id) {
                delete workspace.dialogSettings[dialog];
            }
        }
        if (isOn(workspace.imageFitting?.imageId)) {
            delete workspace.imageFitting;
        }
        if (Array.isArray(workspace.photometry?.unusedTimes)) {
            workspace.photometry.unusedTimes = workspace.photometry.unusedTimes.filter(time => time?.imageId !== id);
        }
        for (const config of Object.values(workspace.plotWidgets ?? {})) {
            // A light curve has the times of many images, and a line query has no image.
            if (!config || typeof config !== "object" || config.type === "light-curve" || config.type === "spectral-line-query") {
                continue;
            }
            const {imageId, imageIds} = config as {imageId?: unknown; imageIds?: unknown};
            if (isOn(imageId) || (Array.isArray(imageIds) && imageIds.includes(id))) {
                PLOT_PLACE_FIELDS.forEach(field => delete (config as unknown as Record<string, unknown>)[field]);
                if (config.type === "spectral-profiler" && config.moments) {
                    config.moments = omit(config.moments, ["channelRange", "channelUnit", "maskRange", "maskUnit"]) as typeof config.moments;
                }
            }
            if (config.type === "pv-generator") {
                if (config.channelRangeImageId === id) {
                    delete config.channelRange;
                }
                if (config.preview && isOn(config.preview.request?.imageId ?? imageId)) {
                    delete config.preview;
                    this.report(WorkspaceItemKind.PlotWidget, "PV Preview", `The PV preview of ${this.nameOf(fileInfo)} was not made, because the image has ${difference} now`);
                }
            }
        }
    }

    /** Opens an image with its saved axes, or with the usual ones if the file does not have them any more. */
    private *openWithAxes(fileInfo: WorkspaceFile, source: WorkspaceImageSource): Generator<Promise<unknown>, FrameStore | undefined, any> {
        const {axes} = fileInfo;
        if (!axes || typeof axes !== "object") {
            return yield* this.openImageSource(source, fileInfo.aipsBeamSupport);
        }
        let failure: unknown;
        try {
            const frame = yield* this.openImageSource(source, fileInfo.aipsBeamSupport, axes);
            if (!frame || canUseAxes(frame.frameInfo.fileInfoExtended.description?.axes ?? [], axes)) {
                return frame;
            }
            this.appStore.closeFile(frame, false);
        } catch (error) {
            failure = error;
        }
        if (!this.isCurrent) {
            return undefined;
        }
        let frame: FrameStore | undefined;
        try {
            frame = yield* this.openImageSource(source, fileInfo.aipsBeamSupport);
        } catch (error) {
            // The file itself cannot be opened.
            throw failure ?? error;
        }
        if (frame) {
            this.leaveOutPlaces(fileInfo, "other axes");
            const name = describeImageSource(source);
            this.report(
                WorkspaceItemKind.Image,
                name,
                `${name} does not have the axes any more that the workspace saved for it, so it shows its usual ones. Its regions, position, channel, polarization, masks, value ranges, contours and vector overlay were left out`
            );
        }
        return frame;
    }

    /** Goes to the saved places on the slider axes, or to the nearest ones that the file has. */
    private *restoreAxisPositions(fileInfo: WorkspaceFile, frame: FrameStore): Generator<Promise<unknown>, void, any> {
        const positions = pixelsOf({axisPositions: fileInfo.axisPositions}, frame).axisPositions;
        if (!positions) {
            return;
        }
        const name = this.nameOf(fileInfo);
        const axes = frame.frameInfo.fileInfoExtended.description?.axes ?? [];
        for (const {axis, index} of fileInfo.axisPositions ?? []) {
            const place = positions.get(axis);
            if (place === undefined && index > 0) {
                this.report(WorkspaceItemKind.Image, name, `${name} has no axis ${axis + 1} with a slider any more`);
            } else if (place !== undefined && place !== index) {
                this.report(WorkspaceItemKind.Image, name, `${axisLabelOf(axes, axis)} of ${name} has no index ${index}, so it is at ${place}`);
            }
        }
        try {
            yield* awaited(this.appStore.setAxisPositions(frame, positions));
        } catch (err) {
            console.error(err);
            this.report(WorkspaceItemKind.Image, name, withReason(`Could not go to the saved places on the axes of ${name}`, reasonOf(err)));
        }
    }

    /** Goes to the saved places of generated images, and hides the pixels that they hid, before anything is made from them. */
    private *restorePixels(images: WorkspaceFile[]): Generator<Promise<unknown>, void, any> {
        for (const image of images) {
            const frame = this.frameOf(image.id);
            if (frame && this.isCurrent) {
                yield* this.restoreAxisPositions(image, frame);
            }
        }
        if (this.isCurrent) {
            yield* this.restoreMasks(images);
        }
    }

    /** Hides the pixels that the images hid, before anything is made from them. */
    private *restoreMasks(images: WorkspaceFile[]): Generator<Promise<unknown>, void, any> {
        for (const fileInfo of images) {
            const frame = this.frameOf(fileInfo.id);
            if (!frame || !fileInfo.masks?.length) {
                continue;
            }
            const masks = masksOf(fileInfo.masks, frame);
            const imageName = this.nameOf(fileInfo);
            if (masks.length < fileInfo.masks.length) {
                this.report(WorkspaceItemKind.Image, imageName, `Left out ${countOf(fileInfo.masks.length - masks.length, "mask")} of ${imageName} that this version cannot use`);
            }
            try {
                yield* awaited(this.appStore.applyMasks(frame, masks));
            } catch (err) {
                console.error(err);
                this.report(WorkspaceItemKind.Image, imageName, withReason(`Could not mask ${imageName}`, reasonOf(err)));
            }
            if (!this.isCurrent) {
                return;
            }
        }
    }

    /**
     * Run the items of a stage, then let the user choose what to do with the items that failed.
     * Run the items that the user retries or chooses a new file for again, and ask again for the
     * items that fail again. The stage ends when no item is left to run.
     *
     * @param startRound - starts what the attempts of one round share, such as the memory of the
     * mirrors that timed out. It returns the function that ends it.
     */
    private *runStage(stage: string, tasks: RestoreTask[], startRound?: () => () => void): Generator<Promise<unknown>, void, any> {
        let pending = tasks;
        while (pending.length) {
            const failed: {task: RestoreTask; item: WorkspaceRecoveryItem}[] = [];
            const deferred: RestoreTask[] = [];
            const endRound = startRound?.();
            try {
                for (const [index, task] of pending.entries()) {
                    if (!this.isCurrent) {
                        return;
                    }
                    this.showProgress(stage, index + 1, pending.length, task.subject());
                    const outcome = yield* task.attempt();
                    if (!this.isCurrent) {
                        return;
                    }
                    if (outcome === "deferred") {
                        // The images of a deferred item are awaited too. An item made from them waits as well.
                        task.imageIds.forEach(id => this.awaitedImageIds.add(id));
                        deferred.push(task);
                    } else if (outcome === "done") {
                        task.imageIds.forEach(id => this.awaitedImageIds.delete(id));
                    } else {
                        task.imageIds.forEach(id => this.awaitedImageIds.add(id));
                        failed.push({task, item: outcome});
                    }
                }
            } finally {
                endRound?.();
            }
            // Skip the items that the user chose to open the workspace without. Do not ask about them.
            const asked = failed.filter(({task, item}) => {
                if (task.isLeftOut) {
                    this.skipTask(task, item);
                }
                return !task.isLeftOut;
            });
            if (!asked.length) {
                // An item is deferred only while it waits for an image of an item that failed in this
                // round. With no failure, no item waits any more. Run the deferred items again, so
                // that the stage ends.
                this.awaitedImageIds.clear();
                pending = deferred;
                continue;
            }
            const choices = yield* this.askUser(
                stage,
                asked.map(({item}) => item)
            );
            if (!this.isCurrent) {
                return;
            }
            pending = [];
            choices.forEach((choice, index) => {
                const {task, item} = asked[index];
                if (choice.action === WorkspaceRecoveryAction.Skip) {
                    this.skipTask(task, item);
                    return;
                }
                if (choice.action === WorkspaceRecoveryAction.Repoint) {
                    task.repoint?.(choice.location);
                }
                pending.push(task);
            });
            // Run the deferred items after the items that they wait for.
            pending.push(...deferred);
        }
    }

    /** Skips an item that failed, and the images that it opens or makes. Reports it as skipped. */
    private skipTask(task: RestoreTask, item: WorkspaceRecoveryItem): void {
        task.imageIds.forEach(id => {
            this.awaitedImageIds.delete(id);
            this.skippedImageIds.add(id);
        });
        this.report(item.kind, item.subject, item.message, WorkspaceIssueOutcome.Skipped, {
            label: item.label,
            reason: item.reason,
            imageIds: task.imageIds,
            catalogIds: task.catalogIds,
            causeCatalogId: item.causeCatalogId
        });
    }

    /** Returns the item that a restore skips because the user chose to open the workspace without it. */
    private leftOutItem(kind: WorkspaceItemKind, subject: string, label: string, reason: string, dependents: string[]): WorkspaceRecoveryItem {
        return {kind, subject, message: `Left out ${label.charAt(0).toLowerCase()}${label.slice(1)}: ${reason}`, label, reason, canRetry: false, dependents};
    }

    /**
     * Show the user the items of a stage that failed, and wait for a choice for each item.
     *
     * A cancelled or superseded restore does not wait. Every item is then skipped, and the caller
     * sees that the restore no longer owns the session.
     */
    private *askUser(stage: string, items: WorkspaceRecoveryItem[]): Generator<Promise<unknown>, WorkspaceRecoveryChoice[], any> {
        // Nobody answers for a script. Skip the items, so that the restore goes on.
        if (this.options?.isUnattended) {
            return items.map(() => ({action: WorkspaceRecoveryAction.Skip}));
        }
        const recovery = new WorkspaceRecoveryStore(stage, items);
        this.appStore.setWorkspaceRecovery(recovery);
        const disposeReaction = reaction(
            () => this.isCurrent,
            isCurrent => !isCurrent && recovery.abandon(),
            {fireImmediately: true}
        );
        try {
            return yield* awaited(recovery.decided);
        } finally {
            disposeReaction();
            if (this.appStore.workspaceRecovery === recovery) {
                this.appStore.setWorkspaceRecovery(undefined);
            }
        }
    }

    /**
     * Returns what the restore leaves out with the images, when the user skips them. For example,
     * "2 regions" or "the catalog sources.vot".
     */
    private dependentsOfImages(imageIds: number[]): string[] {
        const ids = new Set(imageIds);
        const dependents: string[] = [];
        for (const id of imageIds) {
            const fileInfo = this.images.get(id);
            const regionCount = (fileInfo?.regionsSet?.regions ?? []).filter(region => region.id > RegionId.CURSOR).length;
            if (regionCount) {
                dependents.push(countOf(regionCount, "region"));
            }
            if (fileInfo?.contourConfig) {
                dependents.push(`the contours of ${this.nameOf(fileInfo)}`);
            }
            if (fileInfo?.vectorOverlayConfig) {
                dependents.push(`the vector overlay of ${this.nameOf(fileInfo)}`);
            }
        }
        for (const catalog of this.workspace.catalogs ?? []) {
            if (catalog.associatedImageId !== undefined && ids.has(catalog.associatedImageId)) {
                dependents.push(`the catalog ${describeCatalogSource(catalog.source)}`);
            }
        }
        for (const {request} of this.generatedImages) {
            if (request.type !== "hips" && ids.has(request.sourceImageId)) {
                dependents.push(this.subjectOf(request));
            }
        }
        for (const kind of ["spatial", "spectral", "raster"] as const) {
            const referenceId = this.workspace.references?.[kind];
            if (referenceId === undefined || !ids.has(referenceId)) {
                continue;
            }
            for (const fileInfo of this.allImages) {
                if (!ids.has(fileInfo.id) && fileInfo.references?.[kind] === referenceId) {
                    dependents.push(`the ${kind} matching of ${this.nameOf(fileInfo)}`);
                }
            }
        }
        // The spatial reference is the base layer of every color-blended image.
        const spatialReferenceId = this.workspace.references?.spatial;
        const isBaseLayer = spatialReferenceId !== undefined && ids.has(spatialReferenceId);
        const blendings = (this.workspace.colorBlendingImages ?? []).filter(blending => isBaseLayer || blending.selectedFrameId?.some(id => ids.has(id))).length;
        if (blendings) {
            dependents.push(`its place in ${countOf(blendings, "color-blended image")}`);
        }
        return dependents;
    }

    /** Uses an image that was just opened or made again as the image that the workspace names by this ID. */
    private adoptImage(fileInfo: WorkspaceFile, frame: FrameStore): void {
        this.frameIds.set(fileInfo.id, frame.frameInfo.fileId);
        // An image that was closed is only there to make others from. It is closed again after that.
        if (fileInfo.closed) {
            this.appStore.addBackgroundImage(frame);
            return;
        }
        // The workspace is the authority on which image its own ID names.
        WorkspaceIdRegistry.Instance.adopt(WorkspaceItemKind.Image, frame.frameInfo.fileId, fileInfo.id);

        frame.setChannels(fileInfo.channel ?? 0, fileInfo.stokes ?? 0, false);
        const computed = COMPUTED_POLARIZATIONS.get(fileInfo.stokes ?? 0);
        if (computed && frame.requiredStokes !== fileInfo.stokes) {
            const imageName = this.nameOf(fileInfo);
            this.report(WorkspaceItemKind.Image, imageName, `${imageName} has no polarization ${computed}, so it shows its first one`);
        }

        // Set the references before any image is matched against them. Skip the color blending
        // check: it is async, so the reference would change only after the images that wait for it
        // are matched. No color blending is restored yet.
        if (this.workspace.references?.spatial === fileInfo.id) {
            this.appStore.setSpatialReference(frame, false);
        }
        if (this.workspace.references?.spectral === fileInfo.id) {
            this.appStore.setSpectralReference(frame);
        }
        if (this.workspace.references?.raster === fileInfo.id) {
            this.appStore.setRasterScalingReference(frame);
        }
        if (fileInfo.timeSeriesMember) {
            this.appStore.setTimeSeriesMember(frame, true);
            if (!this.appStore.timeSeriesStore.isMember(frame)) {
                const imageName = this.nameOf(fileInfo);
                this.report(WorkspaceItemKind.Image, imageName, `${imageName} is not in the time series, because it has no observation time`);
            }
        }
    }

    /**
     * Stage 2b: query each HiPS image again, after the file images are open. A HiPS query does not
     * depend on any other data in the session.
     */
    private *openHipsImages(): Generator<Promise<unknown>, void, any> {
        const hipsImages = this.generatedImages.filter((generated): generated is WorkspaceGeneratedImages & {request: WorkspaceHipsRequest} => generated.request.type === "hips" && generated.images.length > 0);
        yield* this.runStage(
            "Opening HiPS images",
            hipsImages.map(generated => ({
                subject: () => WorkspaceRestorer.describeRequest(generated.request, ""),
                imageIds: [generated.images[0].id],
                attempt: () => this.attemptHipsImage(generated)
            }))
        );
    }

    private *attemptHipsImage({request, images}: WorkspaceGeneratedImages & {request: WorkspaceHipsRequest}): Generator<Promise<unknown>, TaskOutcome, any> {
        const subject = WorkspaceRestorer.describeRequest(request, "");
        const query = WorkspaceRestorer.hipsQueryOf(request);
        if (!query) {
            const reason = "the query is not one this version can read";
            this.report(WorkspaceItemKind.GeneratedImage, subject, `Could not make ${subject}: ${reason}`, WorkspaceIssueOutcome.Failed, {label: capitalized(subject), reason, imageIds: [images[0].id]});
            return "done";
        }
        let frame: FrameStore | undefined;
        let reason: string | undefined;
        try {
            frame = yield* awaitedFlow<FrameStore | undefined>(this.appStore.loadRemoteFile(query));
        } catch (err) {
            console.error(err);
            reason = reasonOf(err);
        }
        if (!this.isCurrent) {
            this.closeSupersededImage(frame);
            return "done";
        }
        if (!frame) {
            return {
                kind: WorkspaceItemKind.GeneratedImage,
                subject,
                message: withReason(`Could not make ${subject}`, reason),
                label: capitalized(subject),
                reason,
                canRetry: true,
                dependents: this.dependentsOfImages([images[0].id])
            };
        }
        this.adoptImage(images[0], frame);
        yield* this.restorePixels(images);
        return "done";
    }

    /** Returns the query that a saved HiPS request makes, or nothing when this version cannot make it. */
    private static hipsQueryOf(request: WorkspaceHipsRequest): CARTA.RemoteFileRequest.$Properties | undefined {
        const isNumber = (value: unknown): value is number => typeof value === "number" && isFinite(value);
        const {survey, width, height, object, center, fov, coordsys, projection, rotationAngle} = request;
        const hasPlace = (typeof object === "string" && object.length > 0) || (isNumber(center?.x) && isNumber(center?.y));
        if (
            typeof survey !== "string" ||
            !survey ||
            !isNumber(width) ||
            !isNumber(height) ||
            !isNumber(fov) ||
            !isNumber(rotationAngle) ||
            !hasPlace ||
            !Object.values(HipsCoord).includes(coordsys) ||
            !Object.values(HipsProjection).includes(projection)
        ) {
            return undefined;
        }
        const place = object ? {object} : {ra: center?.x, dec: center?.y};
        return {hips: survey, width, height, ...place, fov, coordsys, projection, rotationAngle};
    }

    /** Returns the name of a saved request, as shown to the user, with the image that it is made from. */
    private subjectOf(request: WorkspaceGenerationRequest): string {
        if (request.type === "hips") {
            return WorkspaceRestorer.describeRequest(request, "");
        }
        const sourceInfo = this.images.get(request.sourceImageId);
        return WorkspaceRestorer.describeRequest(request, sourceInfo ? this.nameOf(sourceInfo) : "an image");
    }

    /** Returns the name of a request, as shown to the user. */
    private static describeRequest(request: WorkspaceGenerationRequest, sourceName: string): string {
        switch (request.type) {
            case "moment":
                return `the moment images of ${sourceName}`;
            case "pv":
                return `the PV image of ${sourceName}`;
            case "fitting":
                return `the image fitting images of ${sourceName}`;
            default:
                return `the HiPS image of ${request.survey}`;
        }
    }

    /**
     * Open one image the way the workspace says it was opened. Open a file or an expression with the
     * saved AIPS beam support, for this image only. The preference stays as it is.
     */
    private *openImageSource(source: WorkspaceImageSource | undefined, hasAipsBeamSupport: boolean | undefined, axes?: WorkspaceImageAxes): Generator<Promise<unknown>, FrameStore | undefined, any> {
        const preferenceStore = this.appStore.preferenceStore;
        if (!preferenceStore || (source?.type !== "file" && source?.type !== "lel")) {
            return yield* this.openImageSourceAsSaved(source, axes);
        }
        // Set the value also when the workspace saved none. Then a value that a stopped restore left
        // does not apply to this image.
        const hasSavedValue = typeof hasAipsBeamSupport === "boolean";
        preferenceStore.hasAipsBeamSupportForRestore = hasSavedValue ? hasAipsBeamSupport : undefined;
        try {
            const frame = yield* this.openImageSourceAsSaved(source, axes);
            if (frame && hasSavedValue && hasAipsBeamSupport !== preferenceStore.hasAipsBeamSupport) {
                this.aipsBeamSupportOverrides.set(hasAipsBeamSupport, (this.aipsBeamSupportOverrides.get(hasAipsBeamSupport) ?? 0) + 1);
            }
            return frame;
        } finally {
            preferenceStore.hasAipsBeamSupportForRestore = undefined;
        }
    }

    private *openImageSourceAsSaved(source: WorkspaceImageSource | undefined, axes?: WorkspaceImageAxes): Generator<Promise<unknown>, FrameStore | undefined, any> {
        switch (source?.type) {
            case "lel":
                return yield* awaitedFlow<FrameStore | undefined>(this.appStore.appendFile(source.directory ?? "", source.expression, "", true, false, true, axes));
            case "hypercube": {
                const stokesFiles = source.stokesFiles.map(stokesFile => ({
                    directory: stokesFile.directory ?? source.directory ?? "",
                    file: stokesFile.filename,
                    hdu: stokesFile.hdu ?? "",
                    polarizationType: stokesFile.polarizationType
                }));
                const fileId = yield* awaited<number | undefined | null>(this.appStore.appendConcatFile(stokesFiles, source.directory ?? "", source.hdu ?? ""));
                return fileId === undefined || fileId === null ? undefined : (this.appStore.getFrame(fileId) ?? undefined);
            }
            case "file":
                return yield* awaitedFlow<FrameStore | undefined>(this.appStore.appendFile(source.directory ?? "", source.filename, source.hdu, false, false, true, axes));
            default:
                return undefined;
        }
    }

    /**
     * Stage 3: apply the display settings of each image when the image exists. Apply them first to
     * every opened image, then to the images of each request as the request makes them.
     */
    private configureImages(images: WorkspaceFile[]): void {
        for (const fileInfo of images) {
            const frame = this.frameOf(fileInfo.id);
            if (!frame) {
                continue;
            }

            if (this.workspace.selectedFile === fileInfo.id) {
                this.appStore.updateActiveImageByFrame(frame);
            }

            if (fileInfo.renderConfig) {
                frame.renderConfig.applyConfig(fileInfo.renderConfig);
            }

            for (const kind of ["spatial", "spectral", "raster"] as const) {
                this.matchImage(frame, fileInfo, kind);
            }

            this.restoreSpectralSettings(frame, fileInfo);
            this.restoreImageViewSettings(frame, fileInfo);
            if (typeof fileInfo.titleCustomText === "string") {
                frame.setTitleCustomText(fileInfo.titleCustomText);
            }
            if (typeof fileInfo.colorbarLabelCustomText === "string") {
                frame.setColorbarLabelCustomText(fileInfo.colorbarLabelCustomText);
            }

            if (fileInfo.contourConfig) {
                frame.contourConfig.applyConfig(fileInfo.contourConfig);
                // Contours with no levels draw nothing. Keep them off, and show the settings in the
                // Contour dialog.
                const levels = (fileInfo.contourConfig as {levels?: unknown}).levels;
                if (Array.isArray(levels) && levels.length && levels.every(level => typeof level === "number" && Number.isFinite(level))) {
                    frame.applyContours();
                } else {
                    const name = this.nameOf(fileInfo);
                    this.report(WorkspaceItemKind.Image, name, `The contours of ${name} were not turned on, because the workspace saved no valid contour levels`);
                }
            } else if (fileInfo.unappliedContourConfig && typeof fileInfo.unappliedContourConfig === "object") {
                // Keep the contours off. The settings show in the Contour dialog.
                frame.contourConfig.applyConfig(fileInfo.unappliedContourConfig);
            }
            if (fileInfo.vectorOverlayConfig) {
                frame.vectorOverlayConfig.applyConfig(fileInfo.vectorOverlayConfig);
                frame.applyVectorOverlay();
            } else if (fileInfo.unappliedVectorOverlayConfig && typeof fileInfo.unappliedVectorOverlayConfig === "object") {
                frame.vectorOverlayConfig.applyConfig(fileInfo.unappliedVectorOverlayConfig);
            }

            if (fileInfo.center) {
                frame.center = fileInfo.center;
            }
            restoreWorkspaceZoom(frame, fileInfo);
            this.zoomPixelRatios.set(fileInfo.id, this.appStore.devicePixelRatio);

            this.restoreRegions(frame, fileInfo);
        }
    }

    /**
     * Matches an image to the reference that it was matched to, if the workspace names one.
     *
     * When the workspace names no reference, because the reference of the session was an image that
     * it could not save, match nothing. Do not match every image that named no reference, and do
     * not match an image to a stand-in for a reference that did not come back. A reference that a
     * request makes again does not exist yet when the opened images are configured, so those images
     * wait for it.
     */
    private matchImage(frame: FrameStore, fileInfo: WorkspaceFile, kind: ReferenceKind): void {
        const referenceId = this.workspace.references?.[kind];
        if (referenceId === undefined || fileInfo.references?.[kind] !== referenceId) {
            return;
        }
        const reference = this.frameOf(referenceId);
        if (!reference) {
            if (this.generatedImageNames.has(referenceId)) {
                this.pendingMatches.push({frame, fileInfo, kind});
            }
            return;
        }
        if (kind === "spatial" && this.appStore.spatialReference === reference) {
            this.appStore.setSpatialMatchingEnabled(frame, true);
        } else if (kind === "spectral" && this.appStore.spectralReference === reference) {
            this.appStore.setSpectralMatchingEnabled(frame, true);
        } else if (kind === "raster" && this.appStore.rasterScalingReference === reference) {
            if (this.appStore.canMatchRasterScaling(frame)) {
                this.appStore.setRasterScalingMatchingEnabled(frame, true);
            } else {
                this.report(
                    WorkspaceItemKind.Image,
                    frame.filename,
                    `The raster scaling is no longer matched to ${reference.filename}, because there is no conversion from ${reference.headerUnit} to ${frame.headerUnit}. The saved clip range is used`
                );
            }
        }
    }

    /**
     * Stage 3b: make the moment and PV images again, in the saved order, each from its restored
     * image and over its restored region. A request that is retried, or that waits for its image,
     * runs after the others. A request can use an image, or a region on an image, that
     * an earlier request made. So configure the images of each request before the next request is
     * made.
     */
    private *generateImages(): Generator<Promise<unknown>, void, any> {
        const requests = this.generatedImages.filter(({request}) => request.type === "moment" || request.type === "pv" || request.type === "fitting");
        if (!requests.length) {
            return;
        }
        // End this step, so that the images follow their settings before the first request.
        yield* awaited(Promise.resolve());
        const unfinished = new Set(requests);
        yield* this.runStage(
            "Making generated images",
            requests.map(generated => ({
                subject: () => this.subjectOf(generated.request),
                imageIds: generated.images.map(image => image.id),
                attempt: function* (this: WorkspaceRestorer) {
                    const outcome = yield* this.attemptGeneratedImages(generated);
                    if (outcome === "done" && this.isCurrent) {
                        unfinished.delete(generated);
                        this.closeClosedImages(unfinished);
                    }
                    return outcome;
                }.bind(this)
            }))
        );
    }

    /** Closes the images that were closed when the workspace was saved, except those that a request still needs. */
    private closeClosedImages(unfinished: Iterable<WorkspaceGeneratedImages> = []): void {
        const neededIds = new Set<number>();
        for (const {request} of unfinished) {
            if (request.type !== "hips") {
                neededIds.add(request.sourceImageId);
                neededIds.add(request.regionShape?.imageId ?? request.sourceImageId);
            }
        }
        for (const fileInfo of this.images.values()) {
            const frame = fileInfo.closed && !neededIds.has(fileInfo.id) ? this.frameOf(fileInfo.id) : undefined;
            if (frame) {
                this.appStore.closeFile(frame, false);
            }
        }
    }

    private *attemptGeneratedImages(generated: WorkspaceGeneratedImages): Generator<Promise<unknown>, TaskOutcome, any> {
        const outcome = yield* this.makeImagesAgain(generated);
        if (!this.isCurrent) {
            if (Array.isArray(outcome)) {
                outcome.forEach(frame => this.closeSupersededImage(frame));
            }
            return "done";
        }
        if (outcome === "deferred") {
            return "deferred";
        }
        if (!Array.isArray(outcome)) {
            const imageIds = generated.images.map(image => image.id);
            const subject = this.subjectOf(generated.request);
            return {
                kind: WorkspaceItemKind.GeneratedImage,
                subject,
                message: withReason(`Could not make ${subject}`, outcome.reason),
                label: capitalized(subject),
                reason: outcome.reason,
                canRetry: true,
                dependents: this.dependentsOfImages(imageIds)
            };
        }
        const images = this.adoptGeneratedImages(generated, outcome).filter(image => !image.closed);
        if (!images.length) {
            return "done";
        }
        this.restoreRestFrequencies(images);
        yield* this.restorePixels(images);
        yield* awaited(Promise.resolve());
        if (!this.isCurrent) {
            return "done";
        }
        this.configureImages(images);
        return "done";
    }

    /**
     * Run one saved moment, PV or image fitting request again.
     *
     * @returns the images that it made, or none when the request cannot be made or was skipped.
     * Returns "deferred" when the image that it is made from may still be made after Recovery.
     * Returns the failure when the backend could not make the images. The user can retry them.
     */
    private *makeImagesAgain(generated: WorkspaceGeneratedImages): Generator<Promise<unknown>, FrameStore[] | "deferred" | {reason: string | undefined}, any> {
        const {request} = generated;
        if (request.type !== "moment" && request.type !== "pv" && request.type !== "fitting") {
            return [];
        }
        const subject = this.subjectOf(request);
        const details = {label: capitalized(subject), imageIds: generated.images.map(image => image.id), causeImageId: request.sourceImageId};
        const source = this.frameOf(request.sourceImageId);
        if (!source) {
            if (this.awaitedImageIds.has(request.sourceImageId)) {
                return "deferred";
            }
            if (this.skippedImageIds.has(request.sourceImageId)) {
                // The images of this request are skipped with it. An item made from them is skipped too.
                generated.images.forEach(image => this.skippedImageIds.add(image.id));
                const reason = "the image it is made from was skipped";
                this.report(WorkspaceItemKind.GeneratedImage, subject, `Skipped making ${subject}: ${reason}`, WorkspaceIssueOutcome.Skipped, {...details, reason});
            } else {
                const reason = "the image it is made from was not restored";
                this.report(WorkspaceItemKind.GeneratedImage, subject, `Could not make ${subject}: ${reason}`, WorkspaceIssueOutcome.Failed, {...details, reason});
            }
            return [];
        }
        const difference = this.otherImages.get(request.sourceImageId) ?? this.otherImages.get(request.regionShape?.imageId ?? request.sourceImageId);
        if (difference) {
            const reason = `the image it is made from has ${difference} now`;
            this.report(WorkspaceItemKind.GeneratedImage, subject, `Could not make ${subject}: ${reason}`, WorkspaceIssueOutcome.Failed, {...details, reason});
            return [];
        }
        const savedRegionId = typeof request.regionId === "number" ? request.regionId : undefined;
        const restoredRegionId = savedRegionId !== undefined ? this.regionIdOf(request.sourceImageId, savedRegionId) : undefined;
        // A region of an image that is matched to another image belongs to that other image. The saved
        // shape names the image that the region belonged to when the images were made, and is in the
        // pixels of that image. The images may have been made before the source was matched, or after.
        const ownerImageId = this.images.get(request.sourceImageId)?.references?.spatial ?? request.sourceImageId;
        const validShape = isRegionShape(request.regionShape) ? request.regionShape : undefined;
        const shapeOwnerImageId = validShape?.imageId ?? ownerImageId;
        const shapeOwner = this.frameOf(shapeOwnerImageId);
        if (validShape && !shapeOwner && this.awaitedImageIds.has(shapeOwnerImageId)) {
            return "deferred";
        }
        // Make the images over the shape that the region had when they were made. A request of an earlier
        // version has no shape. Then use the region as the workspace saved it.
        const region = validShape && shapeOwner ? {shape: validShape, owner: shapeOwner} : undefined;
        if (restoredRegionId === undefined && !region) {
            const reason = "the region it is made over was not restored";
            this.report(WorkspaceItemKind.GeneratedImage, subject, `Could not make ${subject}: ${reason}`, WorkspaceIssueOutcome.Failed, {label: details.label, reason, imageIds: details.imageIds});
            return [];
        }
        // The images name the region of the workspace, also when it was not restored.
        const regionId = restoredRegionId ?? savedRegionId ?? RegionId.NONE;
        const optionsOf = (waiting: {isSkipped: boolean}): ImageRequestOptions => ({
            isStillWanted: () => !waiting.isSkipped && this.isCurrent,
            regionShape: region?.shape,
            regionShapeOwner: region?.owner,
            plane: WorkspaceRestorer.savedPlaneOf(request),
            ...pixelsOf(generated, source)
        });
        const {images} = generated;

        let outcome: FrameStore[] | "skipped" | undefined;
        let reason: string | undefined;
        if (request.type === "moment") {
            // The first request that makes moment images of an image replaces no images. A later
            // request keeps the images that earlier requests made. This includes a request that the
            // user retries after a later request made its images. The backend numbers the names of
            // kept images, as it did when the images were first made.
            const message = momentMessageOf(request, source, regionId, this.momentSources.has(source));
            if (message && this.workspace.workspaceVersion >= 100) {
                // Earlier versions did not save it. Their moments are made with the one of the source.
                message.restFreq = typeof request.restFreq === "number" && request.restFreq > 0 ? request.restFreq : undefined;
            }
            const problem = message && momentProblemOf(source, message.moments);
            if (problem) {
                this.reportProblem(subject, problem, details);
                return [];
            }
            if (message) {
                source.resetMomentRequestState();
                const waiting = {isSkipped: false};
                const made = (this.appStore.requestMoment(message, source, optionsOf(waiting)) as unknown as Promise<FrameStore[] | undefined>).then(frames => frames ?? []);
                try {
                    outcome = yield* awaited(
                        this.waitForRequest(
                            made,
                            waiting,
                            `Making ${subject}`,
                            () => source.requestingMomentsProgress,
                            () => this.appStore.cancelRequestingMoment(source.frameInfo.fileId)
                        )
                    );
                } catch (err) {
                    outcome = [];
                    reason = reasonOf(err);
                }
            }
        } else if (request.type === "fitting") {
            // Make only the images that the session still showed. The fit also shows its result again.
            const message = WorkspaceRestorer.fittingMessageOf(request, source, regionId, images);
            if (message) {
                const fittingStore = this.appStore.imageFittingStore;
                fittingStore.setIsFitting(true);
                fittingStore.setIsCancelling(false);
                const waiting = {isSkipped: false};
                const made = (this.appStore.requestFitting(message, optionsOf(waiting)) as unknown as Promise<FrameStore[] | undefined>).then(frames => frames ?? []);
                try {
                    outcome = yield* awaited(
                        this.waitForRequest(
                            made,
                            waiting,
                            `Making ${subject}`,
                            () => fittingStore.progress ?? 0,
                            () => fittingStore.cancelFitting()
                        )
                    );
                } catch (err) {
                    outcome = [];
                    reason = reasonOf(err);
                }
            }
        } else {
            const message = pvMessageOf(request, source, regionId, true);
            const problem = message && pvProblemOf(source, regionId, message.spectralRange ?? undefined, region?.shape, region?.owner);
            if (problem) {
                this.reportProblem(subject, problem, details);
                return [];
            }
            if (message) {
                source.resetPvRequestState();
                const waiting = {isSkipped: false};
                const made = (this.appStore.requestPV(message, source, true, optionsOf(waiting)) as unknown as Promise<FrameStore | undefined>).then(frame => (frame ? [frame] : []));
                try {
                    outcome = yield* awaited(
                        this.waitForRequest(
                            made,
                            waiting,
                            `Making ${subject}`,
                            () => source.requestingPVProgress,
                            () => this.appStore.cancelRequestingPV(source.frameInfo.fileId)
                        )
                    );
                } catch (err) {
                    outcome = [];
                    reason = reasonOf(err);
                }
            }
        }

        if (outcome === undefined) {
            const reason = "the request is not one this version can make";
            this.report(WorkspaceItemKind.GeneratedImage, subject, `Could not make ${subject}: ${reason}`, WorkspaceIssueOutcome.Failed, {label: details.label, reason, imageIds: details.imageIds});
            return [];
        }
        if (outcome === "skipped") {
            // The images of this request are skipped with it. An item made from them is skipped too.
            generated.images.forEach(image => this.skippedImageIds.add(image.id));
            this.report(WorkspaceItemKind.GeneratedImage, subject, `Skipped making ${subject}`, WorkspaceIssueOutcome.Skipped, {label: details.label, imageIds: details.imageIds});
            return [];
        }
        if (!outcome.length) {
            return {reason};
        }
        if (request.type === "moment") {
            this.momentSources.add(source);
        }
        return outcome;
    }

    /**
     * Reports a saved moment or PV request that the rules of `momentProblemOf` and `pvProblemOf`
     * do not allow. A retry would fail the same way, so the request is not offered in Recovery.
     */
    private reportProblem(subject: string, problem: string, details: {label: string; imageIds: number[]}) {
        this.report(WorkspaceItemKind.GeneratedImage, subject, `Could not make ${subject}: ${problem}`, WorkspaceIssueOutcome.Failed, {label: details.label, reason: problem, imageIds: details.imageIds});
    }

    /**
     * Returns the request that a saved image fitting makes, or nothing when this version cannot make
     * it. The request makes only the model and residual images that the workspace saves.
     */
    /**
     * Returns the plane that a saved request records, for the images that a restore makes again to
     * record in turn. Returns null when the request has none or its plane is not valid, so that the
     * images do not record the plane that the source shows during the restore.
     */
    static savedPlaneOf(request: {plane?: unknown}): WorkspaceImagePlane | null {
        const plane = request.plane as Partial<WorkspaceImagePlane> | undefined;
        // The Stokes index of a computed polarization is not one of the Stokes of the image, so any integer is kept.
        if (plane && Number.isInteger(plane.channel) && plane.channel! >= 0 && Number.isInteger(plane.stokes)) {
            return {channel: plane.channel!, stokes: plane.stokes!};
        }
        return null;
    }

    private static fittingMessageOf(request: WorkspaceFittingRequest, source: FrameStore, regionId: number, images: WorkspaceGeneratedFile[]): FittingImageRequest | undefined {
        const {components, fixedParams, fov} = request;
        const isNumber = (value: unknown): value is number => typeof value === "number" && isFinite(value);
        const guess = (value: unknown): number => (isNumber(value) ? value : NaN);
        const isPoint = (point: unknown): point is Point2D => isNumber((point as Point2D)?.x) && isNumber((point as Point2D)?.y);
        const isFovValid = regionId !== 0 || (fov !== undefined && isPoint(fov.center) && isPoint(fov.size) && isNumber(fov.rotation));
        if (
            !Array.isArray(components) ||
            !components.length ||
            !Array.isArray(fixedParams) ||
            fixedParams.length !== components.length * 6 + 1 ||
            !fixedParams.every(isFixed => typeof isFixed === "boolean") ||
            !Object.values(CARTA.FittingSolverType).includes(request.solver) ||
            !isFovValid
        ) {
            return undefined;
        }
        return {
            fileId: source.frameInfo.fileId,
            initialValues: components.map(component => ({
                center: {x: guess(component?.center?.x), y: guess(component?.center?.y)},
                amp: guess(component?.amp),
                fwhm: {x: guess(component?.fwhm?.x), y: guess(component?.fwhm?.y)},
                pa: guess(component?.pa)
            })),
            fixedParams: [...fixedParams],
            regionId,
            fovInfo: regionId === 0 && fov ? {regionType: CARTA.RegionType.RECTANGLE, rotation: fov.rotation, controlPoints: [{...fov.center}, {...fov.size}]} : null,
            createModelImage: images.some(image => image.fittingImage === "model"),
            createResidualImage: images.some(image => image.fittingImage === "residual"),
            offset: isNumber(request.offset) ? request.offset : 0,
            solver: request.solver
        };
    }

    /**
     * Waits for a request that makes images, shows its progress and lets the user skip it.
     *
     * Skipping asks the backend to stop, but does not wait for the backend. The restore continues
     * at once. Images that still arrive for a skipped request are closed without being shown.
     *
     * @throws The error of the request, when the request fails before it is skipped.
     */
    private waitForRequest(made: Promise<FrameStore[]>, waiting: {isSkipped: boolean}, description: string, progressOf: () => number, cancel: () => void): Promise<FrameStore[] | "skipped"> {
        return new Promise((resolve, reject) => {
            let isSettled = false;
            const step = this.startStep();
            /** Stops the wait. Returns false when the wait has already stopped. */
            const finish = (): boolean => {
                if (isSettled) {
                    return false;
                }
                isSettled = true;
                disposeProgress();
                step.end();
                return true;
            };
            const settle = (outcome: FrameStore[] | "skipped"): boolean => {
                if (!finish()) {
                    return false;
                }
                resolve(outcome);
                return true;
            };
            const skip = () => {
                waiting.isSkipped = true;
                cancel();
                settle("skipped");
            };
            const disposeProgress = autorun(() => {
                const progress = progressOf();
                if (!isSettled) {
                    step.show({description, progress, onSkip: skip});
                }
            });
            // The images of a skipped request are normally closed before they are shown. This also
            // closes any that were shown.
            made.then(
                frames => {
                    if (!settle(frames)) {
                        frames.forEach(frame => this.closeSupersededImage(frame));
                    }
                },
                err => {
                    console.error(err);
                    if (finish()) {
                        reject(err);
                    }
                }
            );
        });
    }

    /**
     * Uses the images that a request made again as the images that the workspace names. When the
     * request made several images, match them by their moments.
     *
     * @returns the saved images that were made again.
     */
    private adoptGeneratedImages({request, images}: WorkspaceGeneratedImages, frames: FrameStore[]): WorkspaceFile[] {
        const adopted: WorkspaceFile[] = [];
        const unclaimed = [...frames];
        for (const [index, image] of images.entries()) {
            let frameIndex = unclaimed.indexOf(frames[index]);
            if (request.type === "moment" && typeof image.moment === "number") {
                frameIndex = unclaimed.findIndex(frame => frame.generation?.moment === image.moment);
            } else if (request.type === "fitting") {
                frameIndex = unclaimed.findIndex(frame => frame.generation?.fittingImage === image.fittingImage);
            }
            const frame = frameIndex >= 0 ? unclaimed.splice(frameIndex, 1)[0] : undefined;
            if (!frame) {
                if (frames.length) {
                    const imageName = this.nameOf(image);
                    this.report(WorkspaceItemKind.Image, imageName, `Could not make the image ${imageName}`, WorkspaceIssueOutcome.Failed, {label: `The image ${imageName}`, imageIds: [image.id]});
                }
                continue;
            }
            this.adoptImage(image, frame);
            adopted.push(image);
        }
        // Close the images that the workspace does not show.
        unclaimed.forEach(frame => this.closeSupersededImage(frame));

        // Match now the images that wait for one of these images as their reference.
        const pending = this.pendingMatches.splice(0);
        for (const match of pending) {
            this.matchImage(match.frame, match.fileInfo, match.kind);
        }
        return adopted;
    }

    /**
     * Puts an image in front: the image that was saved in front, or else the first restored image.
     * Each image that a request made again was put in front when it arrived.
     */
    private chooseFrontImage(): void {
        // The image saved in front can be missing. It could not be opened or made again, or it was
        // a generated image that the workspace does not save. A session with open images always has
        // one image in front.
        const savedFrontFrame = this.workspace.selectedFile === undefined ? undefined : this.frameOf(this.workspace.selectedFile);
        this.frontFrame = savedFrontFrame ?? this.allImages.map(fileInfo => this.frameOf(fileInfo.id)).find(frame => frame !== undefined);
        if (this.frontFrame && this.appStore.activeFrame !== this.frontFrame) {
            this.appStore.updateActiveImageByFrame(this.frontFrame);
        }
    }

    /**
     * Sets the spectral coordinates, spectral system and intensity unit of the image, on this image
     * only. An image that is spectrally matched to another image was saved with the settings of
     * that image.
     */
    private restoreSpectralSettings(frame: FrameStore, fileInfo: WorkspaceFile): void {
        const imageName = this.nameOf(fileInfo);
        const unsupported: string[] = [];
        if (fileInfo.spectralCoordinate !== undefined && !frame.setSpectralCoordinate(fileInfo.spectralCoordinate, false)) {
            unsupported.push(`the spectral coordinate ${fileInfo.spectralCoordinate}`);
        }
        if (fileInfo.spectralCoordinateSecondary !== undefined && !frame.setSpectralCoordinateSecondary(fileInfo.spectralCoordinateSecondary, false)) {
            unsupported.push(`the secondary spectral coordinate ${fileInfo.spectralCoordinateSecondary}`);
        }
        if (fileInfo.spectralSystem !== undefined && !frame.setSpectralSystem(fileInfo.spectralSystem, false)) {
            unsupported.push(`the spectral system ${fileInfo.spectralSystem}`);
        }
        const intensityUnit = fileInfo.intensityUnit;
        if (intensityUnit !== undefined) {
            if (intensityUnit === frame.headerUnit || HasIntensityOption(frame.intensityConfig, intensityUnit)) {
                frame.setIntensityUnit(intensityUnit);
            } else {
                unsupported.push(`the intensity unit ${intensityUnit}`);
            }
        }
        if (unsupported.length) {
            this.report(WorkspaceItemKind.Image, imageName, `Could not show ${imageName} in ${unsupported.join(", ")}`);
        }
    }

    /**
     * Restores the offset coordinates of each image.
     *
     * The workspace saves offset coordinates only on an image that is not matched to another image.
     * Pass them on to the images matched to it, as the controls do. Set them after every image is
     * matched. Matching an image moves the offset center of the image that it is matched to.
     * Offset coordinates saved as not shown get their center, and stay off.
     */
    private restoreOffsetCoordinates(): void {
        for (const fileInfo of this.allImages) {
            const frame = this.frameOf(fileInfo.id);
            const offset = fileInfo.offsetCoordinates;
            if (!frame || !offset || frame.spatialReference) {
                continue;
            }
            const center = offset.center;
            const isShown = offset.shown !== false;
            const isSupported = !frame.isPVImage && !frame.isSwappedZ && !frame.isUVImage && !frame.isMixedPlane;
            if (isSupported && center && frame.setOffsetCenter(center.x, center.y)) {
                if (offset.skyRefIs === SkyRefIs.Origin || offset.skyRefIs === SkyRefIs.Pole) {
                    frame.setSkyRefIs(offset.skyRefIs);
                }
                if (isShown && !frame.isOffsetCoord) {
                    frame.toggleOffsetCoord();
                }
            } else if (isShown) {
                const imageName = this.nameOf(fileInfo);
                this.report(WorkspaceItemKind.Image, imageName, `Could not show ${imageName} with offset coordinates`);
            }
        }
    }

    /**
     * Restore the rest frequency that converts the spectral axis of the given images. Run it after
     * the images open and before they are matched. Skip an image whose rest frequency is the one in
     * its header.
     */
    private restoreRestFrequencies(images: WorkspaceFile[]): void {
        for (const fileInfo of images) {
            const frame = this.frameOf(fileInfo.id);
            const restFrequency = fileInfo.restFrequency;
            if (!frame || !restFrequency) {
                continue;
            }
            const {value, unit} = restFrequency;
            if (typeof value === "number" && isFinite(value) && value > 0 && Object.values(FrequencyUnit).includes(unit as FrequencyUnit)) {
                frame.restFreqStore.setCustomUnit(unit as FrequencyUnit);
                frame.restFreqStore.setCustomVal(value);
            } else {
                const imageName = this.nameOf(fileInfo);
                this.report(WorkspaceItemKind.Image, imageName, `Could not convert ${imageName} with the rest frequency ${value} ${unit}`);
            }
        }
    }

    /** The rest frame, beam and scale bar the image was shown with, set on the image alone. */
    private restoreImageViewSettings(frame: FrameStore, fileInfo: WorkspaceFile): void {
        const unsupported: string[] = [];

        const restFrame = fileInfo.restFrame;
        if (restFrame) {
            if (!frame.isRestFrameSupported) {
                if (restFrame.enabled) {
                    unsupported.push("its rest frame");
                }
            } else if (Object.values(RestFrameShiftMode).includes(restFrame.shiftMode) && Object.values(VelocityConvention).includes(restFrame.velocityConvention) && isValidRedshift(restFrame.redshift)) {
                frame.setRestFrameShiftMode(restFrame.shiftMode);
                frame.setRestFrameVelocityConvention(restFrame.velocityConvention);
                frame.setRestFrameRedshift(restFrame.redshift);
                frame.setRestFrameEnabled(restFrame.enabled === true);
            } else {
                unsupported.push("its rest frame");
            }
        }

        const beam = fileInfo.beam;
        if (beam && !frame.beamProperties) {
            unsupported.push("its beam");
        } else if (beam) {
            const beamSettings = frame.overlayBeamSettings;
            applyIfValid(BEAM_SETTING_RULES.isVisible, beam.visible, beamSettings.setVisible);
            applyIfValid(BEAM_SETTING_RULES.color, beam.color, beamSettings.setColor);
            applyIfValid(BEAM_SETTING_RULES.type, beam.type, beamSettings.setType);
            applyIfValid(SAVED_SIZE, beam.width, beamSettings.setWidth);
            restorePlacement(beam, beamSettings);
        }

        const scaleBar = fileInfo.scaleBar;
        if (scaleBar && !frame.hasScaleBarSupport) {
            if (scaleBar.visible) {
                unsupported.push("its scale bar");
            }
        } else if (scaleBar) {
            const settings = frame.overlayScaleBarSettings;
            const rules = SCALE_BAR_SETTING_RULES;
            applyIfValid(rules.isVisible, scaleBar.visible, settings.setVisible);
            applyIfValid(rules.lengthMode, scaleBar.lengthMode, settings.setLengthMode);
            applyIfValid(rules.length, scaleBar.length, settings.setLength);
            applyIfValid(rules.unit, scaleBar.unit, settings.setUnit);
            applyIfValid(rules.distance, scaleBar.distance, settings.setDistance);
            applyIfValid(rules.distanceUnit, scaleBar.distanceUnit, settings.setDistanceUnit);
            applyIfValid(rules.isLabelVisible, scaleBar.labelVisible, settings.setLabelVisible);
            applyIfValid(rules.customLabel, scaleBar.customLabel, settings.setCustomLabel);
            applyIfValid(rules.color, scaleBar.color, settings.setColor);
            applyIfValid(SAVED_SIZE, scaleBar.width, settings.setWidth);
            applyIfValid(SAVED_SIZE, scaleBar.fontSize, settings.setFontSize);
            restorePlacement(scaleBar, settings);
        }

        if (unsupported.length) {
            const imageName = this.nameOf(fileInfo);
            this.report(WorkspaceItemKind.Image, imageName, `Could not show ${imageName} with ${unsupported.join(" or ")}`);
        }
    }

    /**
     * Returns the saved line width of a region, moved into the range that the Region dialog allows,
     * such as 0.5 for 0. Reports a width that is moved. Returns undefined when no width was saved.
     */
    private restoredLineWidth(lineWidth: number | undefined, regionName: string, imageName: string): number | undefined {
        if (typeof lineWidth !== "number" || !Number.isFinite(lineWidth)) {
            return undefined;
        }
        const restored = clamp(lineWidth, RegionStore.MIN_LINE_WIDTH, RegionStore.MAX_LINE_WIDTH);
        if (restored !== lineWidth) {
            this.report(WorkspaceItemKind.Image, imageName, `The line width of ${regionName} is ${restored}, because the saved width ${lineWidth} is not between ${RegionStore.MIN_LINE_WIDTH} and ${RegionStore.MAX_LINE_WIDTH}`);
        }
        return restored;
    }

    /**
     * Restores the regions of the image, and the type of a new region and the region mode of the
     * image. An image that is matched to another one saved only the regions that its reference cannot show.
     * Keep them aside until the matching stops.
     *
     * Each restored region gets the ID it was saved with, if no region of the session has it, so that a name such as
     * "Region 3" stays the same. Map the saved ID of each region to the ID that it gets.
     */
    private restoreRegions(frame: FrameStore, fileInfo: WorkspaceFile): void {
        if (!fileInfo.regionsSet) {
            return;
        }
        const regionSet = frame.ownRegionSet;
        const {newRegionType, regionMode} = fileInfo.regionsSet;
        if (Object.values(CARTA.RegionType).includes(newRegionType as CARTA.RegionType)) {
            regionSet.setNewRegionType(newRegionType as CARTA.RegionType);
        }
        if (regionMode === RegionMode.MOVING || regionMode === RegionMode.CREATING) {
            regionSet.setMode(regionMode);
        }
        if (!fileInfo.regionsSet.regions) {
            return;
        }

        const regionIds = new Map<number, number>();
        this.regionIds.set(fileInfo.id, regionIds);
        const selectedRegion = fileInfo.regionsSet.selectedRegion;
        this.takeSessionRegionIds();
        // Add the regions at once. Added one at a time, a few thousand regions take minutes, because
        // the views draw every region again for each one.
        const imageName = this.nameOf(fileInfo);
        const nameOf = (regionInfo: WorkspaceRegion) => (regionInfo.name ? `the region ${regionInfo.name}` : `region ${regionInfo.id}`);
        const regionInfos = fileInfo.regionsSet.regions.filter(regionInfo => {
            const isValid = hasShape(regionInfo.type, regionInfo.points);
            if (!isValid) {
                this.report(WorkspaceItemKind.Image, imageName, `Could not restore ${nameOf(regionInfo)} of ${imageName}: its shape is not valid`);
            }
            return isValid;
        });
        // A style that the workspace did not save is left out. Then the region gets the default of its
        // type from the preferences, such as the annotation color for an annotation.
        const regions = regionSet.addExistingRegions(
            regionInfos.map(regionInfo => ({
                points: regionInfo.points,
                rotation: regionInfo.rotation,
                regionType: regionInfo.type,
                name: regionInfo.name ?? "",
                color: regionInfo.color,
                lineWidth: this.restoredLineWidth(regionInfo.lineWidth, `${nameOf(regionInfo)} of ${imageName}`, imageName),
                dashes: regionInfo.dashes,
                // Workspace version 1 saved the compass label offsets as places, not as offsets from the default places
                annotationStyles: this.workspace.workspaceVersion < 2 ? getWorkspaceAnnotationStyles(regionInfo.type, regionInfo.annotationStyles) : regionInfo.annotationStyles,
                requestedId: this.regionIdToRequest(regionInfo.id)
            }))
        );
        runInAction(() => {
            regionInfos.forEach((regionInfo, index) => {
                const region = regions[index];
                regionIds.set(regionInfo.id, region.regionId);
                region.setLocked(regionInfo.locked ?? false);
                // A solid region is saved with no dashes. Make it solid again. Otherwise it keeps the
                // dash length of the preferences.
                if (Array.isArray(regionInfo.dashes) && regionInfo.dashes.length === 0) {
                    region.setDashLength(0);
                }
                if (regionInfo.opacity === RegionOpacity.SemiTransparent || regionInfo.opacity === RegionOpacity.Invisible) {
                    region.setOpacity(regionInfo.opacity);
                }
                const sampleWidth = regionInfo.lineRegionSampleWidth;
                if (typeof sampleWidth === "number" && Number.isInteger(sampleWidth) && sampleWidth >= LINE_REGION_SAMPLE_WIDTH_MIN && sampleWidth <= LINE_REGION_SAMPLE_WIDTH_MAX) {
                    region.setLineRegionSampleWidth(sampleWidth);
                }
                // World coordinates need the WCS of the image.
                if (regionInfo.coordinate === CoordinateMode.Image || (regionInfo.coordinate === CoordinateMode.World && frame.isValidWcs)) {
                    region.setCoordinate(regionInfo.coordinate);
                }
                if (selectedRegion === regionInfo.id) {
                    regionSet.selectSingleRegion(region);
                }
            });
        });
        // Select again the regions that were selected together, with the focused region in focus.
        const selectedRegions = fileInfo.regionsSet.selectedRegions;
        if (Array.isArray(selectedRegions) && selectedRegions.length > 1) {
            const ids = selectedRegions.flatMap(savedId => (typeof savedId === "number" && regionIds.has(savedId) ? [regionIds.get(savedId) as number] : []));
            regionSet.setSelectionByIds(ids, selectedRegion === undefined ? undefined : regionIds.get(selectedRegion));
        }
        const isMatchedLater = this.pendingMatches.some(match => match.frame === frame && match.kind === "spatial");
        if (frame.spatialReference || isMatchedLater) {
            regionSet.setRegionsAside(regions);
        }
    }

    /**
     * Marks the IDs of the regions in the session as taken.
     */
    private takeSessionRegionIds() {
        for (const frame of this.appStore.frames) {
            for (const region of [...(frame.regionSet?.regions ?? []), ...(frame.setAsideRegions ?? [])]) {
                if (region.regionId > RegionId.CURSOR) {
                    this.takenRegionIds.add(region.regionId);
                }
            }
        }
    }

    /**
     * Returns the ID for a restored region. It is the saved ID when no region has it yet.
     * Otherwise it is a new ID above every saved ID, so that it cannot take the saved ID of a region
     * restored later. Each ID is given once. Call {@link takeSessionRegionIds} first.
     */
    private regionIdToRequest(savedId: unknown): number {
        // A larger ID would leave no room for the 32-bit IDs of new regions.
        const isRegionId = (id: unknown): id is number => Number.isInteger(id) && (id as number) > RegionId.CURSOR && (id as number) <= MAX_SAVED_REGION_ID;
        if (this.nextRegionId === undefined) {
            const savedIds = this.allImages.flatMap(image => (image.regionsSet?.regions ?? []).map(regionInfo => regionInfo.id)).filter(isRegionId);
            this.nextRegionId = Math.max(0, ...savedIds, ...this.takenRegionIds) + 1;
        }
        let id = isRegionId(savedId) && !this.takenRegionIds.has(savedId) ? savedId : this.nextRegionId;
        while (this.takenRegionIds.has(id)) {
            id++;
        }
        if (id >= this.nextRegionId) {
            this.nextRegionId = id + 1;
        }
        this.takenRegionIds.add(id);
        return id;
    }

    /**
     * Returns the ID in this session of a region from the workspace, or nothing when the region was
     * not restored.
     *
     * The cursor, the whole image and the other fixed region IDs are the same in every session. A
     * region of an image that is matched to another image belongs to that other image.
     *
     * @param workspaceImageId - the workspace ID of the image that the region was saved on. Leave
     *                           it out for the image that was in front.
     * @param savedRegionId - the ID that the region was saved with.
     */
    public regionIdOf(workspaceImageId: number | undefined, savedRegionId: number): number | undefined {
        if (savedRegionId <= RegionId.CURSOR) {
            return savedRegionId;
        }
        if (workspaceImageId === undefined) {
            return this.workspace.selectedFile === undefined ? undefined : this.regionIdOf(this.workspace.selectedFile, savedRegionId);
        }
        const fileInfo = this.images.get(workspaceImageId);
        const ownerId = fileInfo?.references?.spatial ?? workspaceImageId;
        return this.regionIds.get(ownerId)?.get(savedRegionId);
    }

    public regionIdInSession(savedRegionId: number): number | undefined {
        return this.regionIdOf(undefined, savedRegionId) ?? Array.from(this.regionIds.values(), ids => ids.get(savedRegionId)).find(regionId => regionId !== undefined);
    }

    /**
     * Stage 3a: compute again the cube histograms that the percentile ranges of images came from.
     *
     * A workspace is a snapshot, so a restored image with such a range still follows the cube
     * histogram. The backend computes only one cube histogram at a time for a session, so the
     * restore asks for them one after another. The range applied in stage 3 stays until the cube
     * histogram is complete. For an unchanged file, the percentile then gives the same range again.
     * When the cube histogram of an image does not come, the image keeps its saved range as a
     * custom range.
     */
    private async restoreCubeHistograms(): Promise<void> {
        const pending = this.allImages.flatMap(fileInfo => {
            const frame = this.frameOf(fileInfo.id);
            return frame?.renderConfig.isUsingCubeHistogram ? [{fileInfo, frame}] : [];
        });
        for (const {fileInfo, frame} of pending) {
            const isOpen = () => this.appStore.frames.includes(frame);
            if (!this.isCurrent) {
                // A later load took over and kept these images. Do not leave any of them waiting for a
                // cube histogram that nobody will request.
                if (isOpen()) {
                    frame.renderConfig.keepRangeWithoutCubeHistogram(frame.requiredPolarizationIndex);
                }
                continue;
            }

            const imageName = this.nameOf(fileInfo);
            // Name the restored Stokes in the request, and store the result under that Stokes. Without a
            // coordinate, the backend uses the Stokes that the frontend last sent for the image. The
            // frontend sends it only while the image is in view, through a throttled update, so the
            // backend may still have another Stokes.
            const stokesIndex = frame.requiredPolarizationIndex;
            frame.renderConfig.awaitCompleteCubeHistogram();
            frame.renderConfig.setStokesIndex(stokesIndex);
            this.appStore.requestCubeHistogram(frame.frameInfo.fileId, `${FULL_POLARIZATIONS.get(frame.polarizations[stokesIndex]) ?? ""}z`);
            const outcome = await this.waitForCubeHistogram(frame, `Computing the cube histogram of ${imageName}`);
            if (outcome !== "complete" && outcome !== "closed" && isOpen()) {
                frame.renderConfig.keepRangeWithoutCubeHistogram(stokesIndex);
                this.appStore.cancelCubeHistogramRequest(frame.frameInfo.fileId);
                if (outcome !== "superseded" && this.isCurrent) {
                    this.report(
                        WorkspaceItemKind.Image,
                        imageName,
                        `${outcome === "failed" ? "Could not compute" : "Skipped computing"} the cube histogram of ${imageName}; its percentile range is kept as a custom range; select Per-cube to compute it again`
                    );
                }
            }
        }
    }

    /**
     * Wait for the cube histogram of an image, and return how the wait ends:
     * - "complete": the histogram is complete;
     * - "failed": the backend could not calculate it;
     * - "closed": the image was closed. A later workspace load closes every image;
     * - "superseded": a later workspace load started;
     * - "skipped": the user skipped the wait.
     *
     * The wait has no time limit. The user decides when to stop waiting, with the Skip button.
     */
    private waitForCubeHistogram(frame: FrameStore, description: string): Promise<"complete" | "closed" | "failed" | "superseded" | "skipped"> {
        return new Promise(resolve => {
            let isSettled = false;
            const step = this.startStep();
            const finish = (outcome: "complete" | "closed" | "failed" | "superseded" | "skipped", dispose: () => void) => {
                if (isSettled) {
                    return;
                }
                isSettled = true;
                dispose();
                step.end();
                resolve(outcome);
            };
            const skip = () => finish("skipped", disposeReaction);
            const disposeReaction = reaction(
                () => ({progress: frame.renderConfig.cubeHistogramProgress, hasFailed: frame.renderConfig.hasCubeHistogramFailed, isOpen: this.appStore.frames.includes(frame), isCurrent: this.isCurrent}),
                ({progress, hasFailed, isOpen, isCurrent}, _previous, self) => {
                    if (!isOpen || progress >= 1) {
                        finish(isOpen ? "complete" : "closed", () => self.dispose());
                        return;
                    }
                    if (hasFailed) {
                        finish("failed", () => self.dispose());
                        return;
                    }
                    if (!isCurrent) {
                        finish("superseded", () => self.dispose());
                        return;
                    }
                    step.show({description, progress, onSkip: skip});
                },
                {fireImmediately: true, equals: comparer.structural}
            );
        });
    }

    /** Stage 4: rebuild the color-blended images made up of the images just opened. */
    private restoreColorBlending(): void {
        if (!this.workspace.colorBlendingImages) {
            return;
        }

        // A hand-edited workspace can leave out where a color-blended image is in the Image List.
        // Such an image cannot be put back in its place, so it is not made.
        const colorBlendingImages = this.workspace.colorBlendingImages.filter(blend => {
            const isPlaced = Number.isInteger(blend.imageListIndex) && blend.imageListIndex >= 0;
            if (!isPlaced) {
                this.report(WorkspaceItemKind.Image, "a color-blended image", "Could not restore a color-blended image, because the workspace does not say where it is in the Image List", WorkspaceIssueOutcome.Failed);
            }
            return isPlaced;
        });
        colorBlendingImages.sort((a, b) => a.imageListIndex - b.imageListIndex);
        // The base layer of a color-blended image is the spatial reference. Without the saved one,
        // another image would take its place, so the color-blended images are not made.
        const baseLayerId = this.workspace.references?.spatial;
        const baseLayer = baseLayerId === undefined ? undefined : this.frameOf(baseLayerId);
        if (baseLayerId !== undefined && (!baseLayer || this.appStore.spatialReference !== baseLayer)) {
            const baseInfo = this.images.get(baseLayerId);
            const baseName = baseInfo ? this.nameOf(baseInfo) : `image ${baseLayerId}`;
            const reason = baseLayer ? `its base layer ${baseName} is not the spatial reference` : `its base layer ${baseName} was not restored`;
            for (const {imageListIndex} of colorBlendingImages) {
                this.report(WorkspaceItemKind.Image, `the color-blended image ${imageListIndex}`, `Could not restore the color-blended image ${imageListIndex} in the Image List: ${reason}`, WorkspaceIssueOutcome.Failed, {
                    label: `The color-blended image ${imageListIndex} in the Image List`,
                    reason,
                    ...(baseLayer ? {} : {causeImageId: baseLayerId})
                });
            }
            return;
        }
        for (const {name, imageListIndex, selectedFrameId, alpha, titleCustomText} of colorBlendingImages) {
            const colorBlending = this.appStore.imageViewConfigStore.createColorBlending();
            if (colorBlending) {
                this.colorBlendings.set(imageListIndex, colorBlending);
                // A new color-blended image takes the next number of this session, so it gets the saved name instead.
                if (typeof name === "string" && name) {
                    colorBlending.setName(name);
                }
                if (typeof titleCustomText === "string") {
                    colorBlending.setTitleCustomText(titleCustomText);
                }
            } else {
                // A color-blended image is made only when an image is open.
                this.report(
                    WorkspaceItemKind.Image,
                    `the color-blended image ${imageListIndex}`,
                    `Could not restore the color-blended image ${imageListIndex} in the Image List, because none of its images was restored`,
                    WorkspaceIssueOutcome.Failed,
                    {label: `The color-blended image ${imageListIndex} in the Image List`, reason: "none of its images was restored"}
                );
                continue;
            }
            while (colorBlending?.selectedFrames.length) {
                colorBlending.deleteSelectedFrame(0);
            }
            // A hand-edited workspace can leave out the arrays. Then the color-blended image has its
            // base layer only, with the default alpha.
            const alphas = Array.isArray(alpha) ? alpha : [];
            const layerIds = Array.isArray(selectedFrameId) ? selectedFrameId : [];
            const isAlpha = (value: unknown): value is number => typeof value === "number" && value >= 0 && value <= 1;
            if (isAlpha(alphas[0])) {
                colorBlending?.setAlpha(0, alphas[0]);
            }
            // Hide the layers that were hidden. A new color-blended image shows all of them.
            const saved = colorBlendingImages.find(blend => blend.imageListIndex === imageListIndex);
            if (saved?.rasterVisible === false && colorBlending?.isRasterVisible) {
                colorBlending.toggleRasterVisible();
            }
            if (saved?.contourVisible === false && colorBlending?.isContourVisible) {
                colorBlending.toggleContourVisible();
            }
            if (saved?.vectorOverlayVisible === false && colorBlending?.isVectorOverlayVisible) {
                colorBlending.toggleVectorOverlayVisible();
            }

            for (let i = 0; i < layerIds.length; i++) {
                const fileInfo = this.images.get(layerIds[i]);
                const frame = this.frameOf(layerIds[i]);
                const layerCount = colorBlending?.selectedFrames.length ?? 0;
                if (frame) {
                    colorBlending?.addSelectedFrame(frame);
                }
                // Give the alpha only to the layer that was added. A layer that was refused would
                // otherwise give its alpha to the layer before it.
                if (colorBlending && colorBlending.selectedFrames.length > layerCount) {
                    if (isAlpha(alphas[i + 1])) {
                        colorBlending.setAlpha(colorBlending.selectedFrames.length, alphas[i + 1]);
                    }
                } else if (colorBlending) {
                    const layerName = fileInfo ? this.nameOf(fileInfo) : `image ${layerIds[i]}`;
                    const reason = !frame ? "the image was not restored" : frame === colorBlending.baseFrame ? "it is the base layer" : colorBlending.frames.includes(frame) ? "it is a layer already" : "it is not matched to the base layer";
                    // A layer whose image is not in the session is listed under that image.
                    this.report(WorkspaceItemKind.Image, layerName, `Could not add ${layerName} as a layer of the color-blended image ${imageListIndex} in the Image List: ${reason}`, undefined, {
                        label: `The layer ${layerName} of the color-blended image ${imageListIndex}`,
                        reason,
                        ...(frame ? {} : {causeImageId: layerIds[i]})
                    });
                }
            }

            this.appStore.reorderFrame(this.appStore.imageViewConfigStore.imageNum - 1, imageListIndex, 1);
        }
    }

    /**
     * Puts the images and the color-blended images in the order of the saved image list. A generated
     * image is made after the images that were opened, so it is added at the end. A workspace saved
     * before it kept the places keeps the order in which the images were opened.
     */
    private putImagesInSavedListOrder(): void {
        const images = this.allImages;
        if (!images.length || !images.every(image => typeof image.imageListIndex === "number")) {
            return;
        }
        const placed: {index: number; type: ImageType.FRAME | ImageType.COLOR_BLENDING; id: number}[] = [];
        for (const image of images) {
            const frame = this.frameOf(image.id);
            if (frame) {
                placed.push({index: image.imageListIndex as number, type: ImageType.FRAME, id: frame.frameInfo.fileId});
            }
        }
        for (const [index, colorBlending] of this.colorBlendings) {
            placed.push({index, type: ImageType.COLOR_BLENDING, id: colorBlending.id});
        }
        // Move each item to its place, from the first place on. An item only moves toward the front,
        // so the items before it stay in their places.
        placed.sort((a, b) => a.index - b.index);
        const imageList = this.appStore.imageViewConfigStore;
        placed.forEach(({type, id}, place) => {
            const index = imageList.getImageListIndex(type, id);
            if (index > place) {
                this.appStore.reorderFrame(index, place, 1);
            }
        });
    }

    /**
     * Rebuilding a color-blended image puts it in front, so put the image saved in front back there,
     * or else the image chosen for the front. This has to happen before the catalogs open: a change
     * of the image in front moves the catalog widgets onto that image's catalogs, and done after the
     * widgets are restored it would undo them.
     */
    private putFrontImageBack(): void {
        const colorBlending = this.workspace.selectedColorBlending === undefined ? undefined : this.colorBlendings.get(this.workspace.selectedColorBlending);
        if (colorBlending) {
            this.appStore.updateActiveImage({type: ImageType.COLOR_BLENDING, store: colorBlending});
        } else if (this.frontFrame) {
            this.appStore.updateActiveImageByFrame(this.frontFrame);
        }
    }

    /**
     * Stage 5: open every catalog against the image it belongs to.
     *
     * A mirror that times out is waited for only once. The later online catalogs on that mirror fail
     * at once. Their reason says that the mirror timed out on an earlier query.
     */
    private *openCatalogs(): Generator<Promise<unknown>, void, any> {
        this.useSavedMirrors();
        yield* this.runStage(
            "Opening catalogs",
            (this.workspace.catalogs ?? []).map(catalogInfo => this.catalogTask(catalogInfo)),
            // Each round of attempts waits for a timed-out mirror once. A retry waits for it again.
            () => {
                this.catalogRound++;
                const forgetTimedOutMirrors = CatalogApiService.Instance.rememberTimedOutMirrors();
                return () => {
                    forgetTimedOutMirrors();
                    this.moveOffFailedMirrors();
                };
            }
        );
    }

    /**
     * Make the mirror that the workspace saved the active mirror of its database, when the mirror is
     * available. Otherwise the session keeps its mirror. A workspace that saved no mirrors, such as one
     * of workspace version 1, uses the mirrors of the preferences, as CARTA does when it starts.
     */
    private useSavedMirrors(): void {
        const saved = this.workspace.catalogMirrors;
        if (!saved || typeof saved !== "object") {
            MirrorSiteStore.Instance.clearActiveMirrors();
            return;
        }
        for (const database of [CatalogDatabase.SIMBAD, CatalogDatabase.VIZIER]) {
            const mirror = saved[database];
            if (typeof mirror === "string" && MirrorSiteStore.Instance.getMirrorSites(database).includes(mirror)) {
                MirrorSiteStore.Instance.setActiveMirror(database, mirror);
            }
        }
    }

    /**
     * Make a mirror that failed in this round no longer the active one, so that Recovery offers a
     * retry on another mirror first. The new mirror is the available one that failed longest ago, or
     * one that has not failed. The active mirror of each database lasts only for this session.
     */
    private moveOffFailedMirrors(): void {
        const mirrorSiteStore = MirrorSiteStore.Instance;
        for (const database of [CatalogDatabase.SIMBAD, CatalogDatabase.VIZIER]) {
            const activeMirror = mirrorSiteStore.getActiveMirror(database);
            const activeRound = activeMirror ? this.failedMirrorRounds.get(activeMirror) : undefined;
            if (activeRound !== this.catalogRound) {
                continue;
            }
            const roundOf = (mirror: string) => this.failedMirrorRounds.get(mirror) ?? 0;
            const available = mirrorSiteStore.getMirrorSites(database).filter(mirror => !mirrorSiteStore.isMirrorUnavailable(database, mirror));
            const next = available.reduce<string | undefined>((best, mirror) => (best === undefined || roundOf(mirror) < roundOf(best) ? mirror : best), undefined);
            if (next && roundOf(next) < activeRound) {
                mirrorSiteStore.setActiveMirror(database, next);
            }
        }
    }

    /**
     * Returns how the restore report and the progress name a catalog, such as "The catalog
     * sources.vot" or "The SIMBAD catalog on cube.fits". The name of the image tells apart two online
     * catalogs from the same service.
     */
    private labelOfCatalog(catalogInfo: WorkspaceCatalog): string {
        const source = catalogInfo.source;
        if (source.type === "file") {
            return `The catalog ${source.filename}`;
        }
        if (source.type === "table") {
            return `The catalog ${source.name}`;
        }
        const service = source.type === "simbad" ? "SIMBAD" : "VizieR";
        const table = source.type === "vizier" && source.table ? ` ${source.table}` : "";
        const image = catalogInfo.associatedImageId === undefined ? undefined : this.images.get(catalogInfo.associatedImageId);
        return `The ${service} catalog${table} on ${image ? this.nameOf(image) : "an image"}`;
    }

    /** Returns the task that opens one catalog, from its saved source or from the file the user chooses. */
    private catalogTask(catalogInfo: WorkspaceCatalog): RestoreTask {
        const state = {source: catalogInfo.source, isRepointed: false};
        return {
            subject: () => (state.source.type === "file" || state.source.type === "table" ? describeCatalogSource(state.source) : this.labelOfCatalog(catalogInfo)),
            imageIds: [],
            catalogIds: [catalogInfo.id],
            attempt: () => this.attemptCatalog(catalogInfo, state),
            repoint: ({directory, filename}) => {
                state.source = {type: "file", directory, filename};
                state.isRepointed = true;
            },
            isLeftOut: this.leftOutCatalogIds.has(catalogInfo.id)
        };
    }

    private *attemptCatalog(catalogInfo: WorkspaceCatalog, state: {source: WorkspaceCatalogSource; isRepointed: boolean}): Generator<Promise<unknown>, TaskOutcome, any> {
        const {source} = state;
        // The workspace names the catalog by its saved source, also after the user chose another file.
        const description = describeCatalogSource(catalogInfo.source);
        const tried = state.isRepointed ? ` from ${describeCatalogSource(source)}` : "";
        const imageId = catalogInfo.associatedImageId;
        const targetFrameId = imageId === undefined ? undefined : this.frameIds.get(imageId);
        if (imageId !== undefined && targetFrameId === undefined) {
            if (this.skippedImageIds.has(imageId)) {
                const reason = "the image it belongs to was skipped";
                this.report(WorkspaceItemKind.Catalog, description, `Skipped the catalog ${description}: ${reason}`, WorkspaceIssueOutcome.Skipped, {
                    label: this.labelOfCatalog(catalogInfo),
                    catalogIds: [catalogInfo.id],
                    reason,
                    causeImageId: imageId
                });
            } else {
                const reason = "the image it belongs to was not restored";
                this.report(WorkspaceItemKind.Catalog, description, `Could not load the catalog ${description}: ${reason}`, WorkspaceIssueOutcome.Failed, {
                    label: this.labelOfCatalog(catalogInfo),
                    catalogIds: [catalogInfo.id],
                    reason,
                    causeImageId: imageId
                });
            }
            return "done";
        }

        if (this.leftOutCatalogIds.has(catalogInfo.id)) {
            const reason = source.type === "file" ? "the file was missing when the workspace was opened" : "its mirror did not answer when the workspace was opened";
            return this.leftOutItem(WorkspaceItemKind.Catalog, description, this.labelOfCatalog(catalogInfo), reason, []);
        }
        const query: {isSkipped: boolean; mirrorUrl?: string} = {isSkipped: false};
        let catalogFileId: number | undefined;
        let reason: string | undefined;
        let causeCatalogId: number | undefined;
        try {
            if (source.type === "vizier" && !source.table) {
                const reason = "the query names no table";
                this.report(WorkspaceItemKind.Catalog, description, `Could not load the catalog ${description}: ${reason}`, WorkspaceIssueOutcome.Failed, {label: this.labelOfCatalog(catalogInfo), catalogIds: [catalogInfo.id], reason});
                return "done";
            }
            catalogFileId = (yield* this.openCatalogSource(source, targetFrameId, description, query)) ?? undefined;
        } catch (err) {
            console.error(err);
            reason = reasonOf(err);
            if (query.mirrorUrl && !query.isSkipped) {
                this.failedMirrorRounds.set(query.mirrorUrl, this.catalogRound);
            }
            // A query that did not wait for a mirror is listed under the first query that waited for it.
            if (err instanceof MirrorTimeoutError) {
                if (err.didTimeOutEarlier) {
                    causeCatalogId = this.timedOutCatalogIds.get(err.mirrorUrl);
                } else {
                    this.timedOutCatalogIds.set(err.mirrorUrl, catalogInfo.id);
                }
            }
        }
        if (!this.isCurrent) {
            this.closeSupersededCatalog(catalogFileId);
            return "done";
        }
        if (catalogFileId === undefined) {
            if (query.isSkipped) {
                this.report(WorkspaceItemKind.Catalog, description, `Skipped the catalog ${description}`, WorkspaceIssueOutcome.Skipped, {label: this.labelOfCatalog(catalogInfo), catalogIds: [catalogInfo.id]});
                return "done";
            }
            return {
                kind: WorkspaceItemKind.Catalog,
                subject: description,
                message: withReason(`Could not load the catalog ${description}${tried}`, reason),
                label: `${this.labelOfCatalog(catalogInfo)}${tried}`,
                causeCatalogId,
                reason,
                repointKind: source.type === "file" ? "catalog" : undefined,
                canRetry: source.type === "simbad" || source.type === "vizier",
                database: source.type === "simbad" ? CatalogDatabase.SIMBAD : source.type === "vizier" ? CatalogDatabase.VIZIER : undefined,
                dependents: []
            };
        }

        if (state.isRepointed && source.type === "file") {
            this.repointed.catalogs.set(catalogInfo.id, {from: catalogInfo.source, to: source});
        }
        this.catalogIds.set(catalogInfo.id, catalogFileId);
        // The workspace is the authority on which catalog its own ID names.
        WorkspaceIdRegistry.Instance.adopt(WorkspaceItemKind.Catalog, catalogFileId, catalogInfo.id);
        return "done";
    }

    /**
     * Open one catalog the way the workspace says it was opened, re-running a query if that is what it was.
     *
     * While an online query runs, the restore dialog offers to skip it. Then the user does not have
     * to wait for a mirror that does not answer. A skipped query sets `query.isSkipped`. The query
     * sets `query.mirrorUrl` to the mirror that it asks.
     */
    private *openCatalogSource(source: WorkspaceCatalogSource, targetFrameId: number | undefined, description: string, query: {isSkipped: boolean; mirrorUrl?: string}): Generator<Promise<unknown>, number | undefined, any> {
        if (source.type === "file") {
            const fileId = yield* awaitedFlow<number | undefined>(this.appStore.appendCatalog(source.directory ?? "", source.filename, StreamingRowSource.INIT_TABLE_ROWS, targetFrameId));
            return typeof fileId === "number" ? fileId : undefined;
        }
        if (source.type === "table") {
            const frame = targetFrameId === undefined ? this.appStore.activeFrame : this.appStore.getFrame(targetFrameId);
            return frame ? yield* awaited(this.appStore.catalogStore.openTable(frame, source.name, source.columns)) : undefined;
        }
        const skip = () => {
            query.isSkipped = true;
            CatalogApiService.Instance.cancelPendingQueries("The online catalog query was skipped");
        };
        query.mirrorUrl = MirrorSiteStore.Instance.getActiveMirror(source.type === "simbad" ? CatalogDatabase.SIMBAD : CatalogDatabase.VIZIER);
        const step = this.startStep();
        step.show({
            description: query.mirrorUrl ? `Waiting for the mirror ${hostOf(query.mirrorUrl)}` : `Waiting for the catalog ${description}`,
            progress: 0,
            onSkip: skip,
            deadline: Date.now() + CatalogApiService.QUERY_TIMEOUT_MS
        });
        try {
            if (source.type === "simbad") {
                const {fileId} = yield* awaited(CatalogApiService.Instance.loadSimbadCatalog(source, targetFrameId));
                return fileId ?? noSources();
            }
            return (yield* awaited(CatalogApiService.Instance.loadVizierCatalogs(source, [source.table!], targetFrameId)))[0] ?? noSources();
        } finally {
            step.end();
        }
    }

    /**
     * Stage 6: apply what each catalog was saved with, and bring its rows in line with it.
     *
     * One catalog is asked for at a time, in the order the workspace lists them. The backend answers
     * catalog requests one after another anyway, so sending them all at once would save nothing,
     * and a request left waiting behind the others could be given up on before its turn came.
     */
    private *configureCatalogs(): Generator<Promise<unknown>, void, any> {
        const catalogs = this.workspace.catalogs ?? [];
        for (const [index, catalogInfo] of catalogs.entries()) {
            if (!this.isCurrent) {
                return;
            }
            this.showProgress(
                "Applying the catalog settings",
                index + 1,
                catalogs.length,
                catalogInfo.source.type === "file" || catalogInfo.source.type === "table" ? describeCatalogSource(catalogInfo.source) : this.labelOfCatalog(catalogInfo)
            );
            const request = this.startCatalogConfig(catalogInfo);
            if (!request) {
                continue;
            }
            const {catalogFileId, description, rowFailure, completion} = request;
            try {
                const restoreResult = yield* awaited(completion);
                if (!this.isCurrent) {
                    return;
                }
                if (!restoreResult.didStart) {
                    this.report(WorkspaceItemKind.Catalog, description, rowFailure);
                } else if (!restoreResult.success) {
                    this.report(WorkspaceItemKind.Catalog, description, `${rowFailure}: ${restoreResult.message ?? "the data request failed"}`);
                } else {
                    this.restoreCatalogSelection(catalogInfo, catalogFileId, description);
                }
            } catch (err) {
                console.error(err);
                this.appStore.catalogStore.failRequest(catalogFileId, "The catalog restoration failed");
                this.report(WorkspaceItemKind.Catalog, description, rowFailure);
            }
        }
    }

    /** The columns the saved plots of one catalog are drawn from, including the plots that a tab keeps for a catalog it does not show. */
    private plotColumnsOf(workspaceCatalogId: number): string[] {
        return Object.values(this.workspace.catalogWidgets ?? {})
            .flatMap(config => {
                if (!isWidgetWorkspaceConfigOf(config, "catalog-plot")) {
                    return [];
                }
                const other = config.otherPlots?.[workspaceCatalogId];
                const plots = [...(config.catalogId === workspaceCatalogId ? [config] : []), ...(other && typeof other === "object" ? [other] : [])];
                return plots.flatMap(plot => [plot.xColumnName, plot.yColumnName, plot.statisticColumnName]);
            })
            .filter((columnName): columnName is string => typeof columnName === "string");
    }

    /**
     * Put one catalog's saved state back and ask the backend for the rows it names.
     *
     * @returns what the answer has to be judged against, or nothing when there is no answer coming.
     */
    private startCatalogConfig(catalogInfo: WorkspaceCatalog): CatalogConfigRequest | undefined {
        const catalogFileId = this.catalogIds.get(catalogInfo.id);
        if (catalogFileId === undefined) {
            return undefined;
        }
        const profileStore = this.appStore.catalogStore.catalogProfileStores.get(catalogFileId);
        const description = describeCatalogSource(catalogInfo.source);

        this.checkCatalogContent(catalogInfo, catalogFileId, description);

        if (catalogInfo.coordinateSystem !== undefined) {
            profileStore?.setCatalogCoordinateSystem(catalogInfo.coordinateSystem);
        }

        const imageOverlay = catalogInfo.displayConfig?.imageOverlay;
        const failure = imageOverlay ? `Could not draw the catalog ${description} over its image` : `Could not restore the rows of the catalog ${description}`;
        let shouldRestoreOverlay = true;
        let rowFailure = failure;
        try {
            // The table/query state is independent of the display state. Apply it even when a
            // display mapping is invalid, so a bad overlay cannot prevent valid rows from
            // being restored.
            profileStore?.applyTableConfig(catalogInfo.tableConfig);
            // A saved plot can be drawn from a column the table has since hidden. Its rows are asked
            // for with the table's, or the plot comes back empty; the column stays hidden.
            profileStore?.ensureColumnsRequested(this.plotColumnsOf(catalogInfo.id));

            if (catalogInfo.displayConfig) {
                const result = this.appStore.catalogStore.getCatalogDisplayStore(catalogFileId)?.applyConfig(catalogInfo.displayConfig);
                if (result && !result.success) {
                    this.report(WorkspaceItemKind.Catalog, description, `Could not restore how the catalog ${description} is drawn: ${result.errors.join("; ")}`);
                    shouldRestoreOverlay = false;
                    rowFailure = `Could not restore the rows of the catalog ${description}`;
                }
            }

            const completion = this.appStore.catalogStore.restoreCatalogFromWorkspace(catalogFileId, {
                overlay: shouldRestoreOverlay ? imageOverlay : undefined,
                selection: catalogInfo.selection,
                loadedRows: catalogInfo.tableConfig?.loadedRows
            });
            return {catalogFileId, description, rowFailure, completion};
        } catch (err) {
            console.error(err);
            this.appStore.catalogStore.failRequest(catalogFileId, "The catalog restoration failed");
            this.report(WorkspaceItemKind.Catalog, description, rowFailure);
            return undefined;
        }
    }

    private restoreCatalogSelection(catalogInfo: WorkspaceCatalog, catalogFileId: number, description: string): void {
        if (!catalogInfo.selection) {
            return;
        }
        const profileStore = this.appStore.catalogStore.catalogProfileStores.get(catalogFileId);
        const displayStore = this.appStore.catalogStore.getCatalogDisplayStore(catalogFileId);
        if (!profileStore) {
            return;
        }
        // The rows were saved by their index in the catalog data. Rows that the catalog no longer
        // has, or that are not loaded, cannot be selected.
        const savedRowCount = countRowRanges(catalogInfo.selection.rowRanges);
        const savedRows = catalogInfo.selection.rowRanges.reduce((most, range) => (Number.isInteger(range?.[1]) ? Math.max(most, range[1] + 1) : most), 0);
        const requiredRows = Math.min(savedRows, profileStore.rows.matchingRowCount);
        // Rows that a plot selected, and that the table had not read, are not read for the selection.
        const isPastTable = profileStore.isFileBasedCatalog && catalogInfo.selection.contentHash === undefined && savedRows > (catalogInfo.tableConfig?.loadedRows ?? Infinity);
        const loadedRows = isPastTable ? profileStore.rows.matchingRowCount : Math.max(0, ...[...profileStore.rows.data.values()].map(column => column?.data?.length ?? 0));
        if (loadedRows < requiredRows) {
            this.report(WorkspaceItemKind.CatalogSelection, description, `Could not restore the selected rows of the catalog ${description}: the rows were not fully loaded`);
            displayStore?.setShowSelectedData(false);
            return;
        }
        // The rows up to the last selected row must still be the rows that were saved. Otherwise the
        // same indices would select other sources.
        const {columns, contentHash} = catalogInfo.selection;
        if (contentHash !== undefined && (!columns || hashCatalogRows(profileStore.catalogHeader, profileStore.rows.data, columns, savedRows) !== contentHash)) {
            this.report(WorkspaceItemKind.CatalogSelection, description, `Could not restore the selected rows of the catalog ${description}: the rows of the catalog have changed`);
            displayStore?.setShowSelectedData(false);
            return;
        }
        const selectedDataIndices = fromRowRanges(catalogInfo.selection.rowRanges, loadedRows);
        const selectedPointIndices = profileStore.rows.getOriginIndices(selectedDataIndices).filter(Number.isInteger);
        profileStore.setSelectedPointIndices(selectedPointIndices, false);
        displayStore?.setShowSelectedData(!!catalogInfo.selection.isShowingSelectedData && selectedPointIndices.length > 0);
        if (selectedPointIndices.length !== savedRowCount) {
            this.report(WorkspaceItemKind.CatalogSelection, description, `Restored ${selectedPointIndices.length} of ${savedRowCount} selected rows of the catalog ${description}; the other rows are no longer available`);
        }
    }

    /**
     * Report a catalog that is no longer the one that was saved. An online catalog is re-queried
     * rather than stored, and a file may have been rewritten, so this is a legitimate difference
     * rather than a failure.
     */
    private checkCatalogContent(catalogInfo: WorkspaceCatalog, catalogFileId: number, description: string): void {
        const profileStore = this.appStore.catalogStore.catalogProfileStores.get(catalogFileId);
        const rowCount = profileStore?.catalogInfo?.dataSize;
        if (catalogInfo.rowCount !== undefined && rowCount !== undefined && rowCount !== catalogInfo.rowCount) {
            this.report(WorkspaceItemKind.Catalog, description, `The catalog ${description} now has ${rowCount} rows instead of ${catalogInfo.rowCount}`);
            return;
        }

        // The same number of rows does not make them the same rows, so compare what the query
        // returned against the fingerprint taken when it was saved.
        if (catalogInfo.contentHash !== undefined && profileStore && !profileStore.isFileBasedCatalog) {
            if (hashCatalogContent(profileStore.catalogHeader, profileStore.rows.originalData) !== catalogInfo.contentHash) {
                this.report(WorkspaceItemKind.Catalog, description, `The catalog ${description} returned different data from the one that was saved`);
            }
        }
    }

    /**
     * Stage 7: put back the arrangement the workspace was saved in.
     *
     * Applied after the catalogs are loaded, so that each catalog widget that the layout creates
     * starts on a loaded catalog. Stage 8 then points each widget at the catalog it was saved with. A
     * workspace saved without a layout copy started from the layout of the preferences in stage 1. If
     * the layout copy cannot be applied, the workspace uses that layout too.
     */
    private restoreLayout(): void {
        const layout = this.workspace.layout;
        if (!layout) {
            return;
        }

        // The layout store validates and upgrades a copy before replacing the current widgets. It
        // validates the copy by the definition of the layout in the workspace schema.
        const problems: string[] = [];
        if (!this.appStore.layoutStore.applyLayoutConfig(layout, "", "workspace", problems)) {
            this.report(WorkspaceItemKind.Layout, "", "Could not restore the layout the workspace was saved in, so the layout of the preferences is used");
            this.applyStartingLayoutKeepingCatalogStyles();
        }
        problems.forEach(problem => this.report(WorkspaceItemKind.Layout, "", problem));
    }

    /**
     * Applies the starting layout after the catalogs opened. A catalog widget of that layout gives its
     * style to the catalog with its file ID, even when the catalog is open. So keep the styles that the
     * catalogs of the workspace were restored with.
     */
    private applyStartingLayoutKeepingCatalogStyles(): void {
        const catalogStore = this.appStore.catalogStore;
        const styles = [...this.catalogIds.values()].map(fileId => ({fileId, style: catalogStore.getCatalogDisplayStore(fileId)?.drawnStyle()}));
        this.applyStartingLayout();
        styles.forEach(({fileId, style}) => style && catalogStore.getCatalogDisplayStore(fileId)?.restoreDrawnStyle(style));
    }

    /**
     * Stage 8: point the widgets and plots at the catalogs, images and regions that were just
     * restored.
     *
     * Restore a profile, analysis or statistics widget in three steps. Point it at its image and
     * region, apply the rest of what it showed after it settles, and zoom it last. Pointing a
     * widget at another image resets what it shows. Changing what it shows resets its zoom. The
     * last step also applies the settings that the earlier steps reset, such as the fitting. Then
     * fetch again the results of online queries, such as the spectral line query.
     */
    private *restoreViews(): Generator<Promise<unknown>, void, any> {
        this.issues.push(...this.appStore.catalogStore.widgetBindings.restore(this.workspace.catalogWidgets, this.workspace.catalogs, this.catalogIds));
        const lostCount = PhotometryStore.Instance.applyWorkspace(this.workspace.photometry, this);
        if (lostCount) {
            const sources = lostCount === 1 ? "1 source" : `${lostCount} sources`;
            this.report(WorkspaceItemKind.Setting, "Photometry", `A region of ${sources} was not restored. A source without its own region measures the active one`);
        }
        this.issues.push(...this.withImageCauses(this.appStore.widgetsStore.restorePlotWidgetBindings(this.workspace.plotWidgets, this)));
        yield* awaited(Promise.resolve());
        if (!this.isCurrent) {
            return;
        }
        this.issues.push(...this.withImageCauses(this.appStore.widgetsStore.restorePlotWidgets(this.workspace.plotWidgets, this)));
        yield* awaited(Promise.resolve());
        if (!this.isCurrent) {
            return;
        }
        this.issues.push(...this.withImageCauses(this.appStore.widgetsStore.restorePlotWidgetViews(this.workspace.plotWidgets, this)));
        this.appStore.widgetsStore.nameRestoredWidgetTabs(this.workspace.plotWidgets);
        this.restoreImageFitting();
        const waiting = {isSkipped: false};
        const results = this.appStore.widgetsStore.restorePlotWidgetResults(this.workspace.plotWidgets, () => this.isCurrent && !waiting.isSkipped);
        const outcome = yield* awaited(this.waitForWidgetResults(results, waiting));
        if (!this.isCurrent) {
            return;
        }
        if (outcome === "skipped") {
            this.report(
                WorkspaceItemKind.PlotWidget,
                "",
                "Skipped waiting for the results of the widgets, such as a spectral line query or a PV preview. A result that still comes shows without its saved settings",
                WorkspaceIssueOutcome.Skipped
            );
        } else {
            this.issues.push(...outcome);
        }
    }

    /**
     * Checks the image that the rest frequency tab of each Image List shows. The layout copy saves
     * the image by its place in the list of images. When an image was not restored, the places of
     * the images after it move. The tab then shows the active image, and the report says so.
     */
    private checkRestFrequencyImages(): void {
        const frameCount = this.appStore.frames.length;
        const savedCount = this.allImages.length;
        this.appStore.widgetsStore.layerListWidgets?.forEach(store => {
            if (store.selectedFrameIndex >= 0 && (frameCount !== savedCount || store.selectedFrameIndex >= frameCount)) {
                store.resetSelectedFrameIndex();
                this.report(WorkspaceItemKind.Layout, "Image List", "The rest frequency tab of the Image List shows the active image, because not every image was restored");
            }
        });
    }

    /** The time after which the step of the widget results says that the wait is long, in milliseconds. */
    public static readonly SLOW_WIDGET_RESULTS_MS = 30000;

    /**
     * Waits for the widgets to show again the results of their online queries and their previews,
     * such as a spectral line query, and lets the user skip the wait. The wait has no time limit,
     * because a large query can take long. After a while the step says that the wait is long.
     *
     * @returns the problems, or "skipped" when the user skipped the wait.
     */
    private waitForWidgetResults(results: Promise<WorkspaceIssue[]>, waiting: {isSkipped: boolean}): Promise<WorkspaceIssue[] | "skipped"> {
        return new Promise(resolve => {
            const description = "Restoring the results of the widgets, such as a spectral line query";
            let isSettled = false;
            const settle = (outcome: WorkspaceIssue[] | "skipped") => {
                if (isSettled) {
                    return;
                }
                isSettled = true;
                clearTimeout(slowTimer);
                disposeCancel();
                if (this.isCurrent) {
                    this.appStore.setWorkspaceLoadingStep(undefined);
                }
                resolve(outcome);
            };
            const skip = () => {
                waiting.isSkipped = true;
                settle("skipped");
            };
            const disposeCancel = reaction(
                () => this.isCurrent,
                isCurrent => !isCurrent && skip()
            );
            const slowTimer = setTimeout(() => {
                if (this.isCurrent && !isSettled) {
                    this.appStore.setWorkspaceLoadingStep({description: `${description} takes long. Wait, or skip it to restore the rest of the workspace`, progress: 0, onSkip: skip});
                }
            }, WorkspaceRestorer.SLOW_WIDGET_RESULTS_MS);
            if (this.isCurrent) {
                this.appStore.setWorkspaceLoadingStep({description, progress: 0, onSkip: skip});
            }
            results.then(settle, err => {
                console.error(err);
                settle([]);
            });
        });
    }

    /**
     * Shows again the result of the last image fitting of each image, and applies the settings of the
     * Image Fitting dialog. Apply them last. Making the model and residual images again fits the image
     * again, and that fit clears the result first. So when that fit fails, the saved result still
     * comes back. The region options of the dialog also need the regions to be back.
     */
    private restoreImageFitting(): void {
        const isNumber = (value: unknown): value is number => typeof value === "number" && isFinite(value);
        const isPoint = (point: unknown): point is Point2D => isNumber((point as Point2D)?.x) && isNumber((point as Point2D)?.y);
        for (const image of this.allImages) {
            const fitResult = image.fitResult;
            const frame = this.frameOf(image.id);
            if (!frame || !fitResult || typeof fitResult !== "object" || typeof fitResult.result !== "string") {
                continue;
            }
            const ellipses = Array.isArray(fitResult.ellipses) ? fitResult.ellipses.filter(ellipse => isPoint(ellipse?.center) && isPoint(ellipse?.size) && isNumber(ellipse?.rotation)) : [];
            frame.setFittingResult(fitResult.result);
            frame.setFittingLog(typeof fitResult.log === "string" ? fitResult.log : "");
            frame.setFittingResultRegionParams(ellipses.map(ellipse => ({points: [{...ellipse.center}, {...ellipse.size}], rotation: ellipse.rotation})));
        }

        const config = this.workspace.imageFitting;
        if (!config || typeof config !== "object") {
            this.appStore.imageFittingStore.resetSettings();
            return;
        }
        const subject = "Image Fitting";
        const label = "The Image Fitting dialog";
        let fileId = ACTIVE_FILE_ID;
        let regionId = isNumber(config.regionId) ? config.regionId : 0;
        if (typeof config.imageId === "number") {
            const frame = this.frameOf(config.imageId);
            if (frame) {
                fileId = frame.frameInfo.fileId;
            } else {
                // A region belongs to its image, so fit the field of view of the active image.
                const reason = "the image it fits was not restored, so it fits the active image";
                this.report(WorkspaceItemKind.Dialog, subject, `${label}: ${reason}`, undefined, {label, reason, causeImageId: config.imageId});
                regionId = regionId > 0 ? 0 : regionId;
            }
        }
        if (regionId > 0) {
            const restoredRegionId = this.regionIdOf(fileId === ACTIVE_FILE_ID ? undefined : config.imageId, regionId);
            if (restoredRegionId === undefined) {
                const reason = "the region it fits was not restored, so it fits the field of view";
                this.report(WorkspaceItemKind.Dialog, subject, `${label}: ${reason}`, undefined, {label, reason});
            }
            regionId = restoredRegionId ?? 0;
        }
        this.appStore.imageFittingStore.applyWorkspaceConfig(config, fileId, regionId);
    }

    /**
     * Names the saved image whose absence caused the problem of each widget, so that the report
     * lists the widget under the item that left the image out.
     *
     * A widget that saved no image followed the image in front. When that image was not restored,
     * the widget still follows the active image, which is now another image. So its effect becomes
     * {@link WorkspaceIssueEffect.ActiveImageFollowed}.
     */
    private withImageCauses(issues: WorkspaceIssue[]): WorkspaceIssue[] {
        return issues.map(issue => {
            const config = this.workspace.plotWidgets?.[issue.subject] as {imageId?: unknown; imageIds?: unknown} | undefined;
            if (issue.effect === WorkspaceIssueEffect.ActiveImage) {
                if (typeof config?.imageId === "number") {
                    return {...issue, causeImageId: config.imageId};
                }
                return {...issue, effect: WorkspaceIssueEffect.ActiveImageFollowed, causeImageId: this.workspace.selectedFile};
            }
            if (issue.reason === SOME_IMAGES_NOT_RESTORED && Array.isArray(config?.imageIds)) {
                const missing = config.imageIds.find(imageId => typeof imageId === "number" && this.fileIdOf(imageId) === undefined);
                return missing === undefined ? issue : {...issue, causeImageId: missing};
            }
            return issue;
        });
    }

    /** The file ID of the image that the restore put the cursor back on. */
    private cursorFileId: number | undefined;

    public wasCursorRestoredOn(fileId: number): boolean {
        return this.cursorFileId === fileId;
    }

    public wasActiveImageRestored(): boolean {
        return this.workspace.selectedFile === undefined || this.frameIds.has(this.workspace.selectedFile);
    }

    /** Returns the file ID that a workspace image has in this session, or nothing when the image was not restored. */
    public fileIdOf(workspaceImageId: number): number | undefined {
        return this.frameIds.get(workspaceImageId);
    }

    /**
     * Scales the zoom of each image by how the image view changed size since the workspace was
     * saved, so that the area of each image that showed fits in the view again. Wait for the size
     * first, because the image view takes its size from the layout. For an image that is stretched
     * to the shape of the view, such as a PV image, only the height of the view counts. When the view has another
     * shape, more of each image shows on two sides. The report does not say so: the Open Workspace
     * dialog shows the saved sizes before the workspace opens.
     */
    private *restoreFieldOfView(): Generator<Promise<unknown>, void, any> {
        const saved = this.workspace.imageView;
        // A PV preview is drawn in the PV generator, not in the image view. The frames of the image
        // list do not include previews.
        const activeFrame = this.appStore.activeFrame;
        const frame = activeFrame && !activeFrame.isPreview ? activeFrame : this.appStore.frames[0];
        if (!isValidImageViewSize(saved) || !frame) {
            return;
        }
        yield* awaited(waitForStableSize(() => ({width: frame.renderWidth, height: frame.renderHeight})));
        // A background tab does not report the new size of the image view. An image view that is
        // closed or behind another tab does not report it either. Keep the saved zoom then, because
        // a scale from the old size would be wrong.
        if (!this.isCurrent || document.hidden || this.appStore.layoutStore.isComponentHidden("image-view")) {
            return;
        }
        // A size of 1 or less means that the image view is not shown.
        const current = {width: frame.renderWidth, height: frame.renderHeight};
        if (!(current.width > 1 && current.height > 1)) {
            return;
        }
        // A matched image follows the zoom of its reference image, so only the other images are scaled.
        for (const workspaceFileId of this.frameIds.keys()) {
            const restored = this.frameOf(workspaceFileId);
            // Another image than the saved one did not get the saved zoom.
            if (!restored || restored.spatialReference || this.otherImages.has(workspaceFileId)) {
                continue;
            }
            const pixelRatio = this.zoomPixelRatios.get(workspaceFileId) ?? this.appStore.devicePixelRatio;
            const scale = getFieldOfViewScale(saved, current, pixelRatio, restored.isStretchedToView);
            if (isFinite(scale) && scale > 0 && Math.abs(scale - 1) > 1e-6) {
                scaleFrameZoom(restored, scale);
            }
        }
    }

    /**
     * Reports when the browser window does not have the size that the workspace was saved in. Only a
     * window that was opened to match the saved size checks this, because the user asked for that
     * size. The browser can open a window of another size, for example when the screen is smaller,
     * or when the page is zoomed. In other windows, the Open Workspace dialog shows the sizes.
     */
    private checkWindowSize(): void {
        const viewport = this.workspace.imageView?.viewport;
        if (!this.options?.checkWindowSize || !isValidImageViewSize(viewport)) {
            return;
        }
        const current = {width: window.innerWidth, height: window.innerHeight};
        if (!isSameSize(viewport, current)) {
            this.report(WorkspaceItemKind.Layout, "", `This browser window is ${formatSize(current)}, not ${formatSize(viewport)} as when the workspace was saved, so the images may not show exactly as saved`);
        }
    }

    /** Stage 9: settle the state that depends on everything else already being in place. */
    private settle(): void {
        // Sync up raster scaling once all images are loaded and configured
        if (this.appStore.rasterScalingReference) {
            this.appStore.rasterScalingReference.renderConfig.updateSiblings();
        }
        // The clip region of a matched image belongs to its reference image.
        for (const [workspaceFileId, {renderConfig, references}] of this.images) {
            const savedId = renderConfig?.clipRegionId;
            const frame = this.frameOf(workspaceFileId);
            const regionId = typeof savedId === "number" ? this.regionIdOf(references?.spatial ?? workspaceFileId, savedId) : undefined;
            if (frame && regionId !== undefined && frame.getRegion(regionId)?.isClosedRegion) {
                frame.renderConfig.setClipRegion(regionId, true);
            }
        }
    }

    /** The frame a workspace image ID now refers to, if it was restored. */
    private frameOf(workspaceFileId: number): FrameStore | undefined {
        const frameId = this.frameIds.get(workspaceFileId);
        return frameId === undefined ? undefined : this.appStore.frameMap.get(frameId);
    }
}
