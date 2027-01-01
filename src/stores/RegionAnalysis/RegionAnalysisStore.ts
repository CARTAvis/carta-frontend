import {CARTA} from "carta-protobuf";
import {throttle} from "lodash";
import {action, observable, type ObservableMap, reaction} from "mobx";

import {AnimationMode, ConnectionStatus, RegionId} from "enums";
import {COMPUTED_POLARIZATIONS, FULL_POLARIZATIONS} from "models";
import {RequestError, type StreamedMessage, TelemetryService} from "services";
import {type AppStore, SpatialProfileStore, SpectralProfileStore} from "stores";
import {type FrameStore, type Pixels, type RegionStore} from "stores/Frame";
import {type OwnedRegionShape} from "stores/ImageGeneration/ImageGenerationRequests";
import {stokesSelectionOf} from "stores/ImageGeneration/ImageSelections";
import {HistogramWidgetStore, SpatialProfileWidgetStore, SpectralProfileWidgetStore, StatsWidgetStore, StokesAnalysisWidgetStore} from "stores/Widgets";
import {
    BASIC_STATISTICS_TYPES,
    basicSpectrum,
    basicStatistic,
    type BasicValues,
    basicValuesOf,
    basicValuesOfChannel,
    histogramOf,
    type HistogramWithQuartiles,
    IsQuantileType,
    ProtobufProcessing,
    QUANTILE_TYPES,
    quantileSpectrum,
    quantileStatistic,
    type QuantileValues,
    quantileValuesOf,
    quantileValuesOfChannel,
    type SpectralQuantileValues,
    spectralQuantileValuesOf,
    type SpectralValues,
    spectralValuesOf
} from "utilities";

import {AnalysisCache} from "./AnalysisCache";
import {HistogramAxes} from "./HistogramAxes";
import {DEFAULT_HISTOGRAM, type HistogramConfig, type SpatialConfig} from "./RegionRequirements";

/** The plane of an image that a result is of */
interface PlaneOfResult {
    channel: number;
    stokes: number;
    /** What the backend had when the result came */
    pixels: Pixels;
}

/** The statistics of a region that the widgets show, and the plane that they are of */
export interface ShownStatistics {
    channel: number;
    stokes: number;
    statistics: {statsType: CARTA.StatsType; value: number}[];
}

/** The histogram of a region that the widgets show, and the plane that it is of */
export interface ShownHistogram extends PlaneOfResult {
    histogram: HistogramWithQuartiles;
}

export type AnalysisKind = "statistics" | "quantiles" | "spectrum" | "quantileSpectrum" | "histogram" | "point";

/** A result as it is kept. The kind of the analysis says which one it is. */
export type AnalysisResult = BasicValues | QuantileValues | SpectralValues | SpectralQuantileValues | CARTA.Histogram.$Properties | CARTA.PointProfiles;

/** Where a region is, for the message and for the key of the results */
interface PlacedShape {
    /** Undefined for the whole image */
    message?: CARTA.RegionShape.$Properties;
    key: string;
    images: FrameStore[];
}

/** One calculation that the widgets need */
interface AnalysisWish {
    kind: AnalysisKind;
    frame: FrameStore;
    regionId: number;
    /** The region of the session, also the cursor. Undefined for the whole image. */
    region?: RegionStore;
    shape: PlacedShape;
    stokes: number;
    isFollowingStokes: boolean;
    /** What the widgets call the polarization, such as "z" or "Iz" */
    coordinate: string;
    /** Only for spectra */
    statsTypes?: CARTA.StatsType[];
    /** Only for spectra. Undefined for all channels */
    channels?: {min: number; max: number};
    /** Only for histograms */
    histogram?: HistogramConfig;
    /** Only for a point or a line */
    profiles?: SpatialConfig[];
}

/** The analysis of a wish. The backend calculates it again when the image shows another channel. */
interface LiveAnalysis {
    analysisId: number;
    wish: AnalysisWish;
    /** The newest request. Undefined if none is needed, because the result was in the cache. */
    requestId?: number;
    /** What the newest request asks for */
    requestKey?: string;
    sentAt: number;
    /** The request of the result that is shown */
    shownRequestId: number;
    /** The result from the cache that is shown */
    shownKey?: string;
    /** What the newest answer could not calculate. The backend tries it again only after the image was at another plane. */
    failedKey?: string;
}

/** Who waits for a calculation that no widget shows */
interface SingleReceiver {
    finish: (result: AnalysisResult) => void;
    fail: (error: RequestError) => void;
    onProgress?: (progress: number) => void;
}

interface SentRequest {
    wish: AnalysisWish;
    isDraft: boolean;
    /** Undefined for what is calculated only once: the histogram of a cube, and what `calculate` asks for */
    live?: LiveAnalysis;
    single?: SingleReceiver;
    /** Whether the image got another mask after the request. The result is still that of the old mask, so it is not kept. */
    isOutdated?: boolean;
}

/** One calculation of one plane, or of a spectrum, that no widget shows */
export interface SingleAnalysis {
    kind: AnalysisKind;
    frame: FrameStore;
    /** Not used for spectra */
    channel: number;
    stokes: number;
    /** Undefined for the whole image */
    region?: OwnedRegionShape;
    /** Only for spectra. The first and the last channel. Undefined for all channels */
    channels?: {min: number; max: number};
    /** Only for histograms */
    histogram?: HistogramConfig;
    /** Only for a point or a line */
    profiles?: SpatialConfig[];
}

/** The result of a single calculation. The lists of a spectrum begin with `firstChannel`. */
export interface SingleResult {
    result: AnalysisResult;
    firstChannel: number;
}

/** While the user drags a region over a slow connection, a result of an earlier shape can still come. So many requests are kept for it. */
const MAX_SENT_DRAFTS = 8;

/** The same for all histograms with these settings, whatever their polarization is */
function settingsKeyOf({isFixedNumBins, numBins, isFixedBounds, minPix, maxPix, asinh, isCube}: HistogramConfig): string {
    return `${isFixedNumBins ? numBins : "auto"},${isFixedBounds ? `${minPix},${maxPix}` : "auto"}${asinh ? `,asinh ${asinh.center} ${asinh.width}` : ""}${isCube ? ",cube" : ""}`;
}

/** Where `AppStore.regionHistograms` has the histogram with these settings */
export function histogramKey(stokes: number, config: HistogramConfig = DEFAULT_HISTOGRAM): string {
    return `${stokes}|${settingsKeyOf(config)}`;
}

/**
 * Asks the backend for what the widgets show of regions, of the cursor and of whole images, and gives them the results.
 *
 * Each calculation is one request with the whole shape of the region, so the backend knows no regions. A request is live: the
 * backend calculates it again for each channel that the image shows. The ID of the request says what a result is, and the result says
 * which plane it is of. So a late result is never taken for another one, and each complete result goes into the cache.
 */
export class RegionAnalysisStore {
    private static readonly DraftInterval = 100;
    private static readonly LowBandwidthDraftInterval = 200;

    readonly cache = new AnalysisCache();
    readonly histogramAxes = new HistogramAxes(this);
    private readonly live = new Map<string, LiveAnalysis>();
    private readonly sent = new Map<number, SentRequest>();
    /** The request for the cube histogram of each image */
    private readonly cubeRequests = new Map<FrameStore, number>();
    /** The cube histograms that a lost connection interrupted, until their images are there again */
    private lostCubeWishes: AnalysisWish[] = [];
    /** The images that show a value under the cursor, or whose cursor has moved. They need the value also without a widget. */
    private readonly cursorImages = new Set<FrameStore>();
    /** The basic statistics and the quantiles that make the shown statistics together */
    private readonly shownParts = new Map<string, {basic?: ShownPart<BasicValues>; quantiles?: ShownPart<QuantileValues>}>();
    private readonly imageNumbers = new WeakMap<FrameStore, number>();
    private readonly shapes = new WeakMap<RegionStore, {stamp: string; key: string; message: CARTA.RegionShape.$Properties}>();
    private imageCount = 0;
    private analysisCount = 0;
    /** The connection that the requests were sent on. Requests on the next one wait until the session is resumed. */
    private connectionNumber?: number;

    constructor(private readonly appStore: AppStore) {}

    /** Follows the images of the session: a closed image and a changed matching make results useless, and another plane needs others. */
    followImages() {
        reaction(
            () => this.appStore.frames.map(frame => ({frame, reference: frame.spatialReference})),
            (images, previous) => {
                for (const {frame, reference} of previous) {
                    const current = images.find(image => image.frame === frame);
                    if (!current) {
                        this.forgetImage(frame);
                    } else if (current.reference !== reference) {
                        this.cache.clearImage(frame);
                    }
                }
            }
        );
        reaction(
            () => this.appStore.frames.map(frame => `${frame.requiredChannel},${frame.requiredStokes}`).join(),
            () => this.refresh()
        );
    }

    /** The cursor of an image has moved. */
    moveCursor(frame: FrameStore | null | undefined) {
        if (frame) {
            this.cursorImages.add(frame);
            this.refresh();
        }
    }

    /** The user drags a region. */
    refreshDrafts = throttle(() => this.refresh(), RegionAnalysisStore.DraftInterval);

    /** Sends the requests that the widgets need now, stops the others, and shows results that are in the cache. */
    @action refresh = () => {
        const {backendService} = this.appStore;
        if (backendService.connectionStatus !== ConnectionStatus.ACTIVE) {
            return;
        }
        if (this.connectionNumber !== backendService.connectionNumber) {
            if (this.connectionNumber !== undefined) {
                return;
            }
            this.connectionNumber = backendService.connectionNumber;
        }

        const wishes = new Map(this.collectWishes().map(wish => [this.identityOf(wish), wish]));
        for (const [identity, live] of this.live) {
            if (!wishes.has(identity)) {
                this.stop(live);
                this.live.delete(identity);
                this.forgetHistograms(live.wish);
            }
        }
        wishes.forEach((wish, identity) => this.follow(identity, wish));
    };

    /** Starts anew after a reconnect. The backend has forgotten all requests, and the files can have changed. An image has no request until the backend has it again. */
    reset() {
        this.cubeRequests.forEach(requestId => {
            const wish = this.sent.get(requestId)?.wish;
            if (wish) {
                this.lostCubeWishes.push(wish);
            }
        });
        this.live.clear();
        this.sent.clear();
        this.cubeRequests.clear();
        this.cache.clear();
        this.histogramAxes.reset();
        this.shownParts.clear();
        this.connectionNumber = undefined;
        this.resume();
    }

    /** Sends the requests of images that the backend has again. */
    resume() {
        const wishes = this.lostCubeWishes;
        this.lostCubeWishes = wishes.filter(({frame}) => !this.appStore.isImageAvailable(frame));
        for (const {frame, stokes} of wishes) {
            if (this.appStore.frames.includes(frame) && this.appStore.isImageAvailable(frame)) {
                this.requestCubeHistogram(frame, stokes);
            }
        }
        this.refresh();
    }

    /** Another program has changed the file of an image. */
    forgetResults(fileId: number) {
        const frame = this.appStore.getFrame(fileId);
        if (!frame) {
            return;
        }
        this.cache.clearImage(frame);
        this.histogramAxes.forget(frame);
        this.live.forEach(live => {
            if (live.wish.shape.images.includes(frame)) {
                this.stop(live);
                live.shownKey = undefined;
            }
        });
        this.refresh();
    }

    /** An image has other pixels now, because of another mask or another time. The backend calculates the live analyses again by itself. */
    forgetPixelResults(frame: FrameStore) {
        this.cache.clearImage(frame);
        this.histogramAxes.forget(frame);
        this.cancelCubeHistogram(frame);
        this.live.forEach(live => {
            if (live.wish.shape.images.includes(frame)) {
                live.shownKey = undefined;
                live.failedKey = undefined;
                if (live.requestId !== undefined) {
                    this.markUnfinished(live.wish);
                }
            }
        });
        this.sent.forEach(request => {
            if (request.single && request.wish.shape.images.includes(frame)) {
                request.isOutdated = true;
            }
        });
        this.refresh();
    }

    /** Asks for the histogram of all channels, or takes it from the cache. */
    @action requestCubeHistogram(frame: FrameStore, stokes: number) {
        const wish: AnalysisWish = {
            kind: "histogram",
            frame,
            regionId: RegionId.IMAGE,
            shape: this.shapeOf(frame),
            stokes,
            isFollowingStokes: false,
            coordinate: "",
            histogram: DEFAULT_HISTOGRAM
        };
        const cached = this.cache.get<CARTA.Histogram.$Properties>(this.cubeKeyOf(wish));
        if (cached) {
            frame.renderConfig.updateCubeHistogram(cached, 1);
            return;
        }
        this.cancelCubeHistogram(frame);
        const requestId = this.appStore.backendService.sendRegionAnalysis({
            plane: {fileId: frame.frameInfo.fileId, stokes: stokesSelectionOf(frame, stokes)},
            histogram: {isCube: true}
        });
        if (requestId !== false) {
            this.sent.set(requestId, {wish, isDraft: false});
            this.cubeRequests.set(frame, requestId);
        }
    }

    cancelCubeHistogram(frame: FrameStore) {
        const requestId = this.cubeRequests.get(frame);
        if (requestId !== undefined) {
            this.appStore.backendService.cancelRequest(requestId);
            this.sent.delete(requestId);
            this.cubeRequests.delete(frame);
        }
    }

    /**
     * Calculates one result, or takes it from the cache. It does not change what the widgets show, and the user can change the region
     * meanwhile.
     *
     * @returns the result, and a function that stops the calculation. The promise is rejected with a `RequestError`. It does not end
     * after the image is closed or the connection is lost, so the caller has to follow both.
     */
    calculate({kind, frame, channel, stokes, region, channels, histogram, profiles}: SingleAnalysis, onProgress?: (progress: number) => void): {result: Promise<SingleResult>; cancel: () => void} {
        const shape = region ? this.placeShape(frame, region.shape, region.owner) : this.shapeOf(frame);
        const isPart = channels && (channels.min > 0 || channels.max < frame.frameInfo.fileInfoExtended.depth - 1);
        const wish: AnalysisWish = {kind, frame, regionId: RegionId.NONE, shape, stokes, isFollowingStokes: false, coordinate: "", histogram, profiles};
        // A part of a complete spectrum needs no request.
        const known = this.findResult(wish, channel);
        if (known) {
            return {result: Promise.resolve({result: known.result, firstChannel: 0}), cancel: () => {}};
        }
        const firstChannel = isPart ? channels.min : 0;
        const wanted: AnalysisWish = isPart ? {...wish, channels} : wish;
        const knownPart = isPart && this.findResult(wanted, channel);
        if (knownPart) {
            return {result: Promise.resolve({result: knownPart.result, firstChannel}), cancel: () => {}};
        }
        const {backendService} = this.appStore;
        const requestId = backendService.sendRegionAnalysis({
            plane: {fileId: frame.frameInfo.fileId, channel, stokes: stokesSelectionOf(frame, stokes)},
            region: shape.message,
            ...settingsMessageOf(wanted)
        });
        if (requestId === false) {
            return {result: Promise.reject(new RequestError("Not connected")), cancel: () => {}};
        }
        const result = new Promise<SingleResult>((resolve, reject) => {
            this.sent.set(requestId, {wish: wanted, isDraft: false, single: {finish: value => resolve({result: value, firstChannel}), fail: reject, onProgress}});
        });
        return {
            result,
            cancel: () => {
                if (this.sent.delete(requestId)) {
                    backendService.cancelRequest(requestId);
                }
            }
        };
    }

    @action handleResult = ({requestId, message}: StreamedMessage<CARTA.RegionAnalysisData>) => {
        const request = this.sent.get(requestId);
        // The request was cancelled or replaced.
        if (!request) {
            return;
        }
        const isComplete = message.progress >= 1;
        if (message.outcome?.code || (isComplete && !message.outcome)) {
            this.fail(requestId, request, message);
            return;
        }
        const {wish, live, isDraft, single} = request;
        if (!live && !single) {
            this.handleCubeHistogram(requestId, request, message);
            return;
        }

        const stokes = numberOfStokes(message.plane?.stokes);
        const channel = message.plane?.channel ?? 0;
        const result = resultOf(message);
        const resultKey = this.resultKeyOf(wish, stokes, channel);
        if (result && isComplete && !request.isOutdated) {
            this.cache.set(resultKey, result, wish.shape.images);
        }
        if (single) {
            this.handleSingle(requestId, single, message.progress, isComplete ? result : undefined);
            return;
        }
        if (live && requestId === live.requestId) {
            live.failedKey = undefined;
        }
        if (live && this.isShowable(requestId, request, stokes, channel)) {
            live.shownRequestId = requestId;
            // The next refresh finds a complete result in the cache, and does not need to show it again.
            live.shownKey = result && isComplete ? shownKeyOf(resultKey, live.wish) : undefined;
            this.forgetOlder(live, requestId);
            if (result) {
                this.show(wish, result, stokes, channel);
                if (isComplete && !isDraft) {
                    this.recordSpectrum(wish);
                }
            } else if (message.shownSpectra) {
                this.showUnfinished(wish, message.shownSpectra, message.progress);
            }
        }
    };

    private handleSingle(requestId: number, single: SingleReceiver, progress: number, result: AnalysisResult | undefined) {
        if (progress < 1) {
            single.onProgress?.(progress);
            return;
        }
        this.sent.delete(requestId);
        if (result) {
            single.finish(result);
        } else {
            single.fail(new RequestError("The answer of the server is not complete"));
        }
    }

    // ---------- What is needed ----------

    private collectWishes(): AnalysisWish[] {
        const {widgetsStore} = this.appStore;
        if (!this.appStore.activeFrame) {
            return [];
        }
        const wishes: AnalysisWish[] = [];
        const add = (kind: AnalysisKind, fileId: number, regionId: number, coordinate: string, settings: Partial<AnalysisWish> = {}) => {
            const frame = this.appStore.getFrame(fileId);
            if (!frame) {
                return;
            }
            const region = regionId === RegionId.CURSOR ? frame.cursorRegion : regionId === RegionId.IMAGE ? undefined : frame.getRegion(regionId);
            if (!region && regionId !== RegionId.IMAGE) {
                return;
            }
            const stokes = stokesOfCoordinate(frame, coordinate);
            const shape = this.shapeOf(frame, region);
            // The backend knows no image that is still being restored.
            if (stokes !== undefined && shape.images.every(image => this.appStore.isImageAvailable(image))) {
                wishes.push({kind, frame, regionId, region, shape, stokes, isFollowingStokes: isShownPolarization(coordinate), coordinate, ...settings});
            }
        };

        StatsWidgetStore.calculateRequirementsMap(widgetsStore.statsWidgets).forEach((regions, fileId) =>
            regions.forEach((configs, regionId) =>
                configs.forEach(({coordinate, statsTypes}) => {
                    add("statistics", fileId, regionId, coordinate);
                    if (statsTypes.some(IsQuantileType)) {
                        add("quantiles", fileId, regionId, coordinate);
                    }
                })
            )
        );

        const {activeFrame} = this.appStore;
        if (activeFrame && this.appStore.frames.includes(activeFrame) && this.appStore.isImageAvailable(activeFrame) && Array.from(widgetsStore.renderConfigWidgets.values()).some(widget => widget.isLogScaleX)) {
            const axis = this.histogramAxes.require(activeFrame, activeFrame.requiredStokes);
            // The user has to start the histogram of a cube.
            if (axis && !activeFrame.renderConfig.isUsingCubeHistogram) {
                const histogram = {...DEFAULT_HISTOGRAM, asinh: axis.settings};
                add("histogram", activeFrame.frameInfo.fileId, activeFrame.renderConfig.clipRegionId ?? RegionId.IMAGE, histogram.coordinate, {histogram});
            }
        }
        this.appStore.frames.forEach(({frameInfo, renderConfig: {clipRegionId}}) => {
            if (clipRegionId !== null) {
                add("histogram", frameInfo.fileId, clipRegionId, DEFAULT_HISTOGRAM.coordinate, {histogram: DEFAULT_HISTOGRAM});
            }
        });
        widgetsStore.histogramWidgets.forEach(widget => {
            const {effectiveFrame: frame, coordinate, isLogScaleX} = widget;
            const stokes = isLogScaleX && frame && this.appStore.frames.includes(frame) && this.appStore.isImageAvailable(frame) ? stokesOfCoordinate(frame, coordinate) : undefined;
            if (frame && stokes !== undefined) {
                this.histogramAxes.require(frame, stokes);
            }
        });
        HistogramWidgetStore.calculateRequirementsMap(widgetsStore.histogramWidgets).forEach((regions, fileId) =>
            regions.forEach((configs, regionId) =>
                configs.forEach(histogram => {
                    // The usual histogram of the shown plane comes with its tiles.
                    if (regionId !== RegionId.IMAGE || !isShownPolarization(histogram.coordinate) || settingsKeyOf(histogram) !== settingsKeyOf(DEFAULT_HISTOGRAM)) {
                        add("histogram", fileId, regionId, histogram.coordinate, {histogram});
                    }
                })
            )
        );

        const spectra = SpectralProfileWidgetStore.calculateRequirementsMap(widgetsStore.spectralProfileWidgets);
        StokesAnalysisWidgetStore.addToRequirementsMap(spectra, widgetsStore.stokesAnalysisWidgets);
        spectra.forEach((regions, fileId) =>
            regions.forEach((configs, regionId) =>
                configs.forEach(({coordinate, statsTypes}) => {
                    const quantiles = statsTypes.filter(IsQuantileType);
                    const others = statsTypes.filter(type => !IsQuantileType(type));
                    if (others.length) {
                        add("spectrum", fileId, regionId, coordinate, {statsTypes: others});
                    }
                    if (quantiles.length) {
                        add("quantileSpectrum", fileId, regionId, coordinate, {statsTypes: quantiles});
                    }
                })
            )
        );

        const profiles = SpatialProfileWidgetStore.calculateRequirementsMap(widgetsStore.spatialProfileWidgets);
        for (const frame of this.cursorImages) {
            const {fileId} = frame.frameInfo;
            if (!profiles.get(fileId)?.has(RegionId.CURSOR)) {
                profiles.set(fileId, new Map(profiles.get(fileId)).set(RegionId.CURSOR, []));
            }
        }
        profiles.forEach((regions, fileId) =>
            regions.forEach((configs, regionId) => {
                const byStokes = new Map<string, SpatialConfig[]>();
                for (const config of configs) {
                    const polarization = config.isFollowingStokes ? "" : config.coordinate.slice(0, config.coordinate.length - config.axis.length);
                    byStokes.set(polarization, [...(byStokes.get(polarization) ?? []), config]);
                }
                // The value under the cursor is that of the polarization that the image shows.
                const frame = this.appStore.getFrame(fileId);
                const isShownIncluded = Array.from(byStokes.keys()).some(name => !name || (frame && stokesOfCoordinate(frame, `${name}z`) === frame.requiredStokes));
                if (regionId === RegionId.CURSOR && !isShownIncluded) {
                    byStokes.set("", []);
                }
                byStokes.forEach((ofStokes, polarization) => add("point", fileId, regionId, `${polarization}z`, {profiles: ofStokes}));
            })
        );
        return wishes;
    }

    private shapeOf(frame: FrameStore, region?: RegionStore): PlacedShape {
        if (!region) {
            return {key: "", images: [frame]};
        }
        const owner = region.regionId === RegionId.CURSOR ? frame : (frame.spatialReference ?? frame);
        const {controlPoints, rotation} = region;
        // The text of a large polygon takes long to make, so it is kept until the region changes.
        const [first, second] = controlPoints;
        const stamp = [region.modifiedTimestamp, region.shapeVersion, rotation, controlPoints.length, first?.x, first?.y, second?.x, second?.y].join();
        let known = this.shapes.get(region);
        if (known?.stamp !== stamp) {
            known = {stamp, ...describeShape(region)};
            this.shapes.set(region, known);
        }
        return this.placeKnownShape(frame, known, owner);
    }

    /** The place of a shape that is in the pixels of `owner` */
    private placeShape(frame: FrameStore, shape: OwnedRegionShape["shape"], owner: FrameStore): PlacedShape {
        return this.placeKnownShape(frame, describeShape(shape), owner);
    }

    private placeKnownShape(frame: FrameStore, {message, key}: {message: CARTA.RegionShape.$Properties; key: string}, owner: FrameStore): PlacedShape {
        if (owner === frame) {
            return {message, key, images: [frame]};
        }
        return {message: {...message, referenceFileId: owner.frameInfo.fileId}, key: `${this.numberOf(owner)}:${key}`, images: [frame, owner]};
    }

    // ---------- Requests ----------

    /** Shows the result of a wish if it is in the cache, or makes sure that the backend calculates it. */
    private follow(identity: string, wish: AnalysisWish) {
        let live = this.live.get(identity);
        if (!live) {
            live = {analysisId: ++this.analysisCount, wish, sentAt: -Infinity, shownRequestId: 0};
            this.live.set(identity, live);
        }
        // A region that is not finished. What is shown stays.
        if (wish.region && (!wish.region.isValid || wish.region.isCreating)) {
            return;
        }
        const isOtherStokes = live.wish.stokes !== wish.stokes;
        live.wish = wish;
        const isDraft = isDragged(wish);
        const requestKey = this.requestKeyOf(wish, isDraft);
        const known = this.findResult(wish);
        if (known) {
            const shownKey = shownKeyOf(known.key, wish);
            if (live.shownKey !== shownKey) {
                this.show(wish, known.result, wish.stokes, wish.frame.requiredChannel);
                live.shownKey = shownKey;
            }
            // The next channel needs a request with the present settings. A complete spectrum has all channels.
            if (live.requestId !== undefined && (known.isFromSpectrum || live.requestKey !== requestKey)) {
                this.stop(live);
            }
            return;
        }
        if (live.requestId !== undefined && live.requestKey === requestKey) {
            if (live.failedKey === this.resultKeyOf(wish, wish.stokes, wish.frame.requiredChannel)) {
                this.showFailure(live, wish, wish.stokes, wish.frame.requiredChannel);
                return;
            }
            // The backend calculates the spectrum of the new polarization by itself. Until then, the shown one is of the old one.
            if (isOtherStokes) {
                live.shownKey = undefined;
                this.markUnfinished(wish);
            }
            return;
        }
        if (isDraft && performance.now() - live.sentAt < this.draftIntervalOf(wish)) {
            return;
        }
        const requestId = this.appStore.backendService.sendRegionAnalysis(this.messageOf(live.analysisId, wish, isDraft));
        if (requestId === false) {
            return;
        }
        Object.assign(live, {requestId, requestKey, sentAt: performance.now(), shownKey: undefined, failedKey: undefined});
        this.sent.set(requestId, {wish, isDraft, live});
        const requestIds = Array.from(this.sent.keys()).filter(id => this.sent.get(id)?.live === live);
        requestIds.slice(0, -MAX_SENT_DRAFTS).forEach(id => this.sent.delete(id));
        this.markUnfinished(wish);
    }

    /** The old spectrum stays until the new one comes, but it says that it is not complete. */
    private markUnfinished(wish: AnalysisWish) {
        if (wish.kind === "spectrum" || wish.kind === "quantileSpectrum") {
            this.spectralStoreOf(wish).resetProgress(wish.coordinate, wish.statsTypes ?? []);
        }
    }

    /** Forgets the shown histograms with settings that no widget has any more. The cache still has them, up to its limit. */
    private forgetHistograms({kind, frame, regionId, histogram}: AnalysisWish) {
        const settingsKey = histogram && settingsKeyOf(histogram);
        // The usual histogram of the shown plane comes with its tiles.
        if (kind !== "histogram" || !settingsKey || (regionId === RegionId.IMAGE && settingsKey === settingsKeyOf(DEFAULT_HISTOGRAM))) {
            return;
        }
        const isUsed = Array.from(this.live.values()).some(({wish}) => wish.frame === frame && wish.regionId === regionId && wish.histogram && settingsKeyOf(wish.histogram) === settingsKey);
        const shown = this.appStore.regionHistograms.get(frame.frameInfo.fileId)?.get(regionId);
        if (shown && !isUsed) {
            Array.from(shown.keys())
                .filter(key => key.endsWith(`|${settingsKey}`))
                .forEach(key => shown.delete(key));
        }
    }

    private messageOf(analysisId: number, wish: AnalysisWish, isDraft: boolean): CARTA.RegionAnalysis.$Properties {
        const {frame, stokes, isFollowingStokes, shape} = wish;
        return {
            analysisId,
            plane: {fileId: frame.frameInfo.fileId, channel: frame.requiredChannel, stokes: stokesSelectionOf(frame, stokes)},
            region: shape.message,
            isLive: true,
            isFollowingStokes,
            isDraft,
            ...settingsMessageOf(wish)
        };
    }

    /** Large polygons are sent less often to a client with a slow connection. */
    private draftIntervalOf({shape}: AnalysisWish): number {
        if (!this.appStore.preferenceStore.isLowBandwidthMode) {
            return RegionAnalysisStore.DraftInterval;
        }
        return Math.max(RegionAnalysisStore.LowBandwidthDraftInterval, (shape.message?.controlPoints?.length ?? 0) / 10);
    }

    private stop(live: LiveAnalysis) {
        if (live.requestId !== undefined) {
            this.appStore.backendService.cancelRequest(live.requestId);
            this.forgetOlder(live, Infinity);
            live.requestId = undefined;
            live.requestKey = undefined;
        }
    }

    private forgetOlder(live: LiveAnalysis, requestId: number) {
        for (const [id, request] of this.sent) {
            if (request.live === live && id < requestId) {
                this.sent.delete(id);
            }
        }
    }

    private forgetImage(frame: FrameStore) {
        this.cache.clearImage(frame);
        this.histogramAxes.forget(frame);
        this.cursorImages.delete(frame);
        this.cubeRequests.delete(frame);
        for (const [identity, {wish}] of this.live) {
            if (wish.frame === frame) {
                this.live.delete(identity);
            }
        }
        for (const [id, {wish}] of this.sent) {
            if (wish.frame === frame) {
                this.sent.delete(id);
            }
        }
        const {fileId} = frame.frameInfo;
        this.appStore.regionStats.delete(fileId);
        this.appStore.regionHistograms.delete(fileId);
        this.appStore.spectralProfiles.delete(fileId);
        for (const key of this.appStore.spatialProfiles.keys()) {
            if (key.startsWith(`${fileId}-`)) {
                this.appStore.spatialProfiles.delete(key);
            }
        }
        for (const key of this.shownParts.keys()) {
            if (key.startsWith(`${fileId}|`)) {
                this.shownParts.delete(key);
            }
        }
    }

    // ---------- Keys ----------

    /** An opened image has its own number. File IDs can be used again. */
    private numberOf(frame: FrameStore): number {
        let number = this.imageNumbers.get(frame);
        if (number === undefined) {
            number = ++this.imageCount;
            this.imageNumbers.set(frame, number);
        }
        return number;
    }

    /** Which analysis a wish is. A new shape does not make another one. */
    private identityOf({frame, regionId, kind, stokes, isFollowingStokes, coordinate, histogram}: AnalysisWish): string {
        return [this.numberOf(frame), regionId, kind, isFollowingStokes ? "shown" : stokes, coordinate, histogram ? settingsKeyOf(histogram) : ""].join("|");
    }

    private requestKeyOf({kind, shape, statsTypes, profiles}: AnalysisWish, isDraft: boolean): string {
        return [isDraft, kind === "point" ? profilesKeyOf(profiles) : typesKeyOf({statsTypes}), shape.key].join("|");
    }

    /** What a result is of. Spectra do not depend on the channel. */
    private resultKeyOf({frame, kind, channels, histogram, profiles, shape}: AnalysisWish, stokes: number, channel: number): string {
        const isSpectrum = kind === "spectrum" || kind === "quantileSpectrum";
        const settings = histogram ? settingsKeyOf(histogram) : profiles ? profilesKeyOf(profiles) : channels ? `${channels.min}-${channels.max}` : "";
        return [this.numberOf(frame), kind, stokes, isSpectrum ? "" : channel, settings, shape.key].join("|");
    }

    private cubeKeyOf(wish: AnalysisWish): string {
        return `cube|${this.resultKeyOf(wish, wish.stokes, 0)}`;
    }

    /** The result for the plane that the image shows. The statistics of a channel are also in a complete spectrum. */
    private findResult(wish: AnalysisWish, channel: number = wish.frame.requiredChannel): {key: string; result: AnalysisResult; isFromSpectrum?: boolean} | undefined {
        if (wish.kind === "statistics" || wish.kind === "quantiles") {
            const key = this.resultKeyOf({...wish, kind: wish.kind === "statistics" ? "spectrum" : "quantileSpectrum"}, wish.stokes, channel);
            const spectrum = this.cache.get<SpectralValues | SpectralQuantileValues>(key);
            if (spectrum) {
                const result = "medians" in spectrum ? quantileValuesOfChannel(spectrum, channel) : basicValuesOfChannel(spectrum, channel, COMPUTED_POLARIZATIONS.has(wish.stokes));
                return {key: `${key}|${channel}`, result, isFromSpectrum: true};
            }
        }
        const key = this.resultKeyOf(wish, wish.stokes, channel);
        const result = this.cache.get<AnalysisResult>(key);
        return result && {key, result};
    }

    // ---------- Results ----------

    /** Whether a result is what the screen shows now. */
    private isShowable(requestId: number, {wish, live}: SentRequest, stokes: number, channel: number): boolean {
        if (!live || live.requestId === undefined) {
            return false;
        }
        // While the user drags a region, a result only has to be newer than the shown one. Otherwise a slow connection would show nothing.
        if (requestId !== live.requestId && !(isMoving(live.wish) && requestId > live.shownRequestId)) {
            return false;
        }
        // The images change by themselves during playback, so the newest result is shown.
        if (this.appStore.animatorStore.isServerAnimationActive) {
            return true;
        }
        const isSpectrum = wish.kind === "spectrum" || wish.kind === "quantileSpectrum";
        return stokes === (wish.isFollowingStokes ? wish.frame.requiredStokes : wish.stokes) && (isSpectrum || channel === wish.frame.requiredChannel);
    }

    private show(wish: AnalysisWish, result: AnalysisResult, stokes: number, channel: number) {
        const {backendPixels: pixels} = wish.frame;
        switch (wish.kind) {
            case "statistics":
                this.showStatistics(wish, {basic: {channel, pixels, shapeKey: wish.shape.key, values: result as BasicValues}}, stokes);
                break;
            case "quantiles":
                this.showStatistics(wish, {quantiles: {channel, pixels, shapeKey: wish.shape.key, values: result as QuantileValues}}, stokes);
                break;
            case "spectrum":
                this.showSpectrum(wish, type => basicSpectrum(type, result as SpectralValues, isAngle(wish.frame, stokes)));
                break;
            case "quantileSpectrum":
                this.showSpectrum(wish, type => quantileSpectrum(type, result as SpectralQuantileValues));
                break;
            case "histogram":
                this.showHistogram(wish.frame.frameInfo.fileId, wish.regionId, histogramKey(stokes, wish.histogram), {channel, stokes, pixels, histogram: result as CARTA.Histogram.$Properties});
                break;
            case "point":
                this.showPoint(wish, result as CARTA.PointProfiles, stokes, channel);
                break;
        }
    }

    /** Shows the statistics with a new part. A part that is given as undefined goes. */
    private showStatistics({frame, regionId, region}: AnalysisWish, part: {basic?: ShownPart<BasicValues>; quantiles?: ShownPart<QuantileValues>}, stokes: number) {
        const {fileId} = frame.frameInfo;
        const partsKey = `${fileId}|${regionId}|${stokes}`;
        const parts = {...this.shownParts.get(partsKey), ...part};
        this.shownParts.set(partsKey, parts);

        const {basic, quantiles} = parts;
        if (!basic && !quantiles) {
            this.shownParts.delete(partsKey);
            this.appStore.regionStats.get(fileId)?.get(regionId)?.delete(stokes);
            return;
        }
        const statistics: ShownStatistics["statistics"] = [];
        if (basic) {
            for (const statsType of BASIC_STATISTICS_TYPES) {
                const isMissing = (statsType === CARTA.StatsType.FluxDensity && basic.values.fluxFactor === undefined) || (statsType === CARTA.StatsType.MeanOfComponents && basic.values.polarizationOfMeans === undefined);
                if (!isMissing) {
                    statistics.push({statsType, value: basicStatistic(statsType, basic.values, isAngle(frame, stokes))});
                }
            }
        }
        // The quantiles need longer. Those of another plane or region are not shown next to the others, except while the user moves it.
        if (quantiles && (!basic || (quantiles.channel === basic.channel && quantiles.pixels === basic.pixels && (quantiles.shapeKey === basic.shapeKey || region?.isEditing)))) {
            QUANTILE_TYPES.forEach(statsType => statistics.push({statsType, value: quantileStatistic(statsType, quantiles.values)}));
        }
        nestedMap(nestedMap(this.appStore.regionStats, fileId), regionId).set(stokes, {channel: (basic ?? quantiles)?.channel ?? 0, stokes, statistics});
    }

    /** Shows a histogram of a region or of the shown plane. */
    @action showHistogram = (fileId: number, regionId: number, key: string, histogram: ShownHistogram) => {
        nestedMap(nestedMap(this.appStore.regionHistograms, fileId), regionId).set(key, histogram);
    };

    private showSpectrum(wish: AnalysisWish, valuesOf: (type: CARTA.StatsType) => Float32Array | Float64Array) {
        const store = this.spectralStoreOf(wish);
        // The widgets can show other statistics than at the time of the request.
        const statsTypes = this.live.get(this.identityOf(wish))?.wish.statsTypes ?? wish.statsTypes ?? [];
        statsTypes.forEach(statsType => store.setProfile({coordinate: wish.coordinate, statsType, values: valuesOf(statsType), progress: 1}));
    }

    private showUnfinished(wish: AnalysisWish, {profiles}: CARTA.ShownSpectra.$Properties, progress: number) {
        const store = this.spectralStoreOf(wish);
        profiles?.forEach(profile => store.setProfile(ProtobufProcessing.processSpectralProfile({...profile, coordinate: wish.coordinate}, progress)));
    }

    /** What the widgets call the profiles of a wish */
    private profileNamesOf({frame, profiles}: AnalysisWish, stokes: number): string[] {
        const polarization = polarizationName(frame, stokes);
        return profiles?.map(({coordinate, axis, isFollowingStokes}) => (isFollowingStokes ? `${polarization}${axis}` : coordinate)) ?? [];
    }

    private showPoint(wish: AnalysisWish, point: CARTA.PointProfiles, stokes: number, channel: number) {
        const {frame, regionId} = wish;
        const {fileId} = frame.frameInfo;
        const key = `${fileId}-${regionId}`;
        let store = this.appStore.spatialProfiles.get(key);
        if (!store) {
            store = new SpatialProfileStore(fileId, regionId);
            this.appStore.spatialProfiles.set(key, store);
        }
        store.update(channel, point, this.profileNamesOf(wish, stokes));

        // A spatial profiler can show another polarization than the image. A polarization animation gives the value before the image.
        const {animatorStore} = this.appStore;
        const isAnimatingStokes = animatorStore.isServerAnimationActive && animatorStore.animationMode === AnimationMode.STOKES;
        if (regionId === RegionId.CURSOR && ((isAnimatingStokes && wish.isFollowingStokes) || stokes === frame.requiredStokes)) {
            this.cursorImages.add(frame);
            frame.setCursorValue({x: point.x ?? 0, y: point.y ?? 0}, {channel, stokes}, point.value ?? 0);
        }
    }

    private handleCubeHistogram(requestId: number, {wish}: SentRequest, {histogram, progress}: CARTA.RegionAnalysisData) {
        const {frame, stokes} = wish;
        const isComplete = progress >= 1;
        const result = histogram && histogramOf(histogram);
        if (isComplete) {
            this.sent.delete(requestId);
            this.cubeRequests.delete(frame);
            if (result) {
                this.cache.set(this.cubeKeyOf(wish), result, [frame]);
            }
        }
        const {renderConfig} = frame;
        if (stokes === frame.requiredStokes && (renderConfig.isUsingCubeHistogram || renderConfig.isUsingCubeHistogramContours)) {
            if (result) {
                renderConfig.updateCubeHistogram(result, progress);
            } else {
                // The limits are searched first.
                renderConfig.setCubeHistogramProgress(progress);
            }
            this.appStore.updateTaskProgress(progress);
        }
    }

    private fail(requestId: number, request: SentRequest, {outcome, plane}: CARTA.RegionAnalysisData) {
        const {wish, live, single} = request;
        const {code, message} = outcome ?? {code: CARTA.ErrorCode.ERROR_INTERNAL, message: "The answer of the server is not complete"};
        if (single) {
            this.sent.delete(requestId);
            single.fail(new RequestError(message ?? "", code ?? undefined));
            return;
        }
        const {frame, kind} = wish;
        if (!live) {
            this.sent.delete(requestId);
            this.cubeRequests.delete(frame);
        }
        if (code === CARTA.ErrorCode.ERROR_CANCELLED || (live && live.requestId !== requestId)) {
            return;
        }
        this.appStore.logStore.addError(`${KIND_NAMES[live ? kind : "cube"]} of ${frame.filename}: ${message}`, ["analysis"]);
        if (!live) {
            frame.renderConfig.failCubeHistogram();
            return;
        }
        // The image can be set to another plane by now.
        const [stokes, channel] = [numberOfStokes(plane?.stokes), plane?.channel ?? 0];
        live.failedKey = this.resultKeyOf(wish, stokes, channel);
        if (this.isShowable(requestId, request, stokes, channel)) {
            this.showFailure(live, wish, stokes, channel);
        }
    }

    /** What is shown does not belong to the region or the channel any more. */
    private showFailure(live: LiveAnalysis, wish: AnalysisWish, stokes: number, channel: number) {
        if (live.shownKey === live.failedKey) {
            return;
        }
        live.shownKey = live.failedKey;
        const {frame, regionId, kind, coordinate} = wish;
        const {fileId} = frame.frameInfo;
        switch (kind) {
            case "statistics":
                this.showStatistics(wish, {basic: undefined}, stokes);
                break;
            case "quantiles":
                this.showStatistics(wish, {quantiles: undefined}, stokes);
                break;
            case "histogram":
                // Without an entry, the widget would keep the last plot.
                this.showHistogram(fileId, regionId, histogramKey(stokes, wish.histogram), {channel, stokes, pixels: frame.backendPixels, histogram: {bins: []}});
                break;
            case "spectrum":
            case "quantileSpectrum":
                this.spectralStoreOf(wish).removeProfiles(coordinate, wish.statsTypes ?? []);
                break;
            case "point":
                this.appStore.spatialProfiles.get(`${fileId}-${regionId}`)?.remove(this.profileNamesOf(wish, stokes));
                break;
        }
    }

    private spectralStoreOf({frame, regionId}: AnalysisWish): SpectralProfileStore {
        const {fileId} = frame.frameInfo;
        const ofFile = nestedMap(this.appStore.spectralProfiles, fileId);
        let store = ofFile.get(regionId);
        if (!store) {
            store = new SpectralProfileStore(fileId, regionId);
            ofFile.set(regionId, store);
        }
        return store;
    }

    private recordSpectrum({kind, region, regionId, frame, statsTypes}: AnalysisWish) {
        if ((kind === "spectrum" || kind === "quantileSpectrum") && region && regionId !== RegionId.CURSOR && !this.appStore.animatorStore.isAnimationActive) {
            TelemetryService.Instance.addSpectralProfileEntry(statsTypes?.length ?? 0, region.regionType, regionId, region.size.x, region.size.y, frame.frameInfo.fileInfoExtended.depth);
        }
    }
}

interface ShownPart<T> extends Omit<PlaneOfResult, "stokes"> {
    shapeKey: string;
    values: T;
}

const KIND_NAMES: Record<AnalysisKind | "cube", string> = {
    statistics: "The statistics",
    quantiles: "The median and the quartiles",
    spectrum: "The spectral profile",
    quantileSpectrum: "The spectral profile of the median and the quartiles",
    histogram: "The histogram",
    point: "The spatial profile",
    cube: "The histogram of the cube"
};

/** Whether the user drags the region. The cursor is not sent as a draft, because its results are small. */
function isDragged({region, regionId}: AnalysisWish): boolean {
    return regionId !== RegionId.CURSOR && !!region?.isEditing;
}

function isMoving(wish: AnalysisWish): boolean {
    return wish.regionId === RegionId.CURSOR || isDragged(wish);
}

/** Whether a coordinate has no polarization, so that it means the one that the image shows. */
function isShownPolarization(coordinate: string): boolean {
    return coordinate === "z";
}

/** The number of the polarization that a coordinate such as "Iz" names. Undefined if the image does not have it. */
export function stokesOfCoordinate(frame: FrameStore, coordinate: string): number | undefined {
    if (isShownPolarization(coordinate)) {
        return frame.requiredStokes;
    }
    const name = coordinate.slice(0, -1);
    const index = frame.polarizations.findIndex(polarization => FULL_POLARIZATIONS.get(polarization) === name);
    if (index === -1) {
        return undefined;
    }
    return index < frame.frameInfo.fileInfoExtended.stokes ? index : frame.polarizations[index];
}

/** How the spatial profiler names a polarization. Empty for an image without polarizations. */
function polarizationName(frame: FrameStore, stokes: number): string {
    if (!frame.hasStokes) {
        return "";
    }
    const index = stokes < frame.frameInfo.fileInfoExtended.stokes ? stokes : frame.polarizations.indexOf(stokes);
    return frame.polarizationInfo[index]?.replace("Stokes ", "") ?? "";
}

function numberOfStokes(stokes: CARTA.StokesSelection.$Properties | null | undefined): number {
    return stokes?.computed ? stokes.computed : (stokes?.index ?? 0);
}

function isAngle(frame: FrameStore, stokes: number): boolean {
    return stokesSelectionOf(frame, stokes).computed === CARTA.PolarizationType.Pangle;
}

/** The shape of a region for a message, and its text for the keys of results */
function describeShape({regionType, controlPoints, rotation}: OwnedRegionShape["shape"]): {key: string; message: CARTA.RegionShape.$Properties} {
    const points = controlPoints.map(({x, y}) => ({x, y}));
    return {key: `${regionType},${rotation},${points.map(({x, y}) => `${x},${y}`).join()}`, message: {regionType, controlPoints: points, rotationDegrees: rotation}};
}

/** The part of a message that says what to calculate */
function settingsMessageOf({kind, statsTypes, channels, histogram, profiles}: AnalysisWish): CARTA.RegionAnalysis.$Properties {
    const spectrum = {shownTypes: statsTypes, ...(channels ? {channels} : {})};
    switch (kind) {
        case "statistics":
            return {statistics: {}};
        case "quantiles":
            return {quantiles: {}};
        case "spectrum":
            return {spectrum};
        case "quantileSpectrum":
            return {quantileSpectrum: spectrum};
        case "histogram":
            return {
                histogram: {
                    ...(histogram?.isFixedNumBins ? {numBins: histogram.numBins} : {}),
                    ...(histogram?.isFixedBounds ? {bounds: {min: histogram.minPix, max: histogram.maxPix}} : {}),
                    ...(histogram?.asinh ? {asinh: histogram.asinh} : {}),
                    ...(histogram?.isCube ? {isCube: true} : {})
                }
            };
        case "point":
            return {
                point: {
                    profiles: profiles?.map(({axis, mip, start, end, width}) => ({
                        coordinate: axis,
                        mip,
                        ...(start === undefined || end === undefined ? {} : {range: {min: start, max: end - 1}}),
                        ...(width === undefined ? {} : {width})
                    }))
                }
            };
    }
}

/** The order of the statistics does not matter. */
function typesKeyOf({statsTypes}: Pick<AnalysisWish, "statsTypes">): string {
    return [...(statsTypes ?? [])].sort((a, b) => a - b).join();
}

/** What is shown of a result. The widgets can ask for other statistics of the same spectrum. */
function shownKeyOf(resultKey: string, wish: AnalysisWish): string {
    // The image can come to the polarization of a profile that is shown already. Then it needs the value under the cursor too.
    const isCursorValue = wish.regionId === RegionId.CURSOR && wish.stokes === wish.frame.requiredStokes;
    return `${resultKey}|${typesKeyOf(wish)}|${isCursorValue}`;
}

function profilesKeyOf(profiles: SpatialConfig[] | undefined): string {
    return profiles?.map(({axis, mip, start, end, width}) => [axis, mip, start, end, width].join()).join(";") ?? "";
}

/** The complete result in a message. Undefined for progress and for unfinished spectra. */
function resultOf({statistics, quantiles, spectrum, quantileSpectrum: spectralQuantiles, histogram, point}: CARTA.RegionAnalysisData): AnalysisResult | undefined {
    return (
        (statistics && basicValuesOf(statistics)) ??
        (quantiles && quantileValuesOf(quantiles)) ??
        (spectrum && spectralValuesOf(spectrum)) ??
        (spectralQuantiles && spectralQuantileValuesOf(spectralQuantiles)) ??
        (histogram && histogramOf(histogram)) ??
        (point as CARTA.PointProfiles | null) ??
        undefined
    );
}

function nestedMap<K, V>(maps: Map<number, ObservableMap<K, V>>, key: number): ObservableMap<K, V> {
    let map = maps.get(key);
    if (!map) {
        // The results are replaced as a whole. Their numbers do not have to be observed one by one.
        map = observable.map<K, V>([], {deep: false});
        maps.set(key, map);
    }
    return map;
}
