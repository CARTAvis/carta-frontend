import {CARTA} from "carta-protobuf";
import {isEqual} from "lodash";
import {makeObservable, observable, runInAction} from "mobx";
import type {Point2D} from "models";
import {type Subscription} from "rxjs";

import {ImageType} from "enums";
import {IsCancelledRequest} from "services";
import {type AppStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {pointsInImage} from "stores/ImageGeneration/ImageGenerationRequests";
import {
    APERTURE_BACKGROUNDS,
    type ApertureBackground,
    type ApertureSettings,
    calculationOf,
    canFitPosition,
    DEFAULT_BACKGROUND_RING,
    DEFAULT_FIT_RADIUS,
    DEFAULT_NOISE_RING,
    hasErrors,
    haveBeams,
    isBackgroundRing,
    isMeasurable,
    keyOfElement,
    type LightCurvePosition,
    MAX_BACKGROUND_RADIUS,
    MAX_NEARBY_REGIONS,
    type Measurement,
    measurementWarningsOf,
    PhotometryMethod,
    PhotometryReceiver,
    type PhotometrySettings,
    sampleOf
} from "stores/Photometry/measurement";
import type {PhotometrySource} from "stores/Photometry/PhotometrySource";
import {MAX_SOURCES, PhotometryStore} from "stores/Photometry/PhotometryStore";
import {elementsOf, seriesOf, type TimeSeriesElement} from "stores/TimeSeriesStore/TimeSeriesStore";
import {clamp} from "utilities/math/math";
import {getTransformedChannel} from "utilities/wcs/wcs";

import {channelOf, finiteOrNull, openFrameOf, type ScriptingShape, stokesChoiceOf} from "./AnalysisJobs";
import {masksOf, type MaskState} from "./ImageMasks";
import {watchImage} from "./JobWatch";
import {ScriptingError, ScriptingJob} from "./ScriptingJob";
import {closeWidget, type ScriptingWidget, showWidget} from "./WidgetTools";

const METHODS: Record<string, PhotometryMethod> = {pointSource: PhotometryMethod.PointSource, aperture: PhotometryMethod.Aperture, statistics: PhotometryMethod.Statistics};
const STATISTICS: Record<string, CARTA.StatsType> = {
    Mean: CARTA.StatsType.Mean,
    Max: CARTA.StatsType.Max
};

const BACKGROUND_STATISTICS: Record<string, CARTA.BackgroundStatistic> = {median: CARTA.BackgroundStatistic.BACKGROUND_MEDIAN, mean: CARTA.BackgroundStatistic.BACKGROUND_MEAN};

interface MeasuringSettings {
    /** How the brightness is measured: "pointSource" fits a source with the shape of the beam in the region, "aperture" adds the pixels in the region, and "statistics" takes another number of them. There is no default. */
    method: string;
    /** Only for "statistics": "Mean" or "Max". The default is the mean. */
    statistic?: string;
    /** The images. The default is the time series if the image of the region is in it, or else this image, with all of its times. */
    fileIds?: number[];
    /** The polarization of all images, such as "I". The default is the one that the image of the region shows. */
    stokes?: string;
    /** Only for "pointSource": fits a constant background too. The default is false. */
    isBackgroundFitted?: boolean;
    /** Not for "statistics": finds the position of the source in the region, from all images together. If false, it is the center of the region. The default is true. A point region is the position itself. */
    isPositionFitted?: boolean;
    /** Not for "statistics": the regions of what is near the source, in the image of the region. An aperture leaves their pixels out of the background, and they must be closed. For "pointSource", a point is another point source, which is fitted too, and found near the point if `isPositionFitted` is true. The pixels of the others are left out. */
    nearbyRegionIds?: number[];
    /** Only for "aperture": takes out the background in a "ring" around the region, or in another "region", or "none". The default is "none" if all images have a beam, and else "ring". */
    background?: string;
    /** Only for "aperture": where the ring begins and ends, in sizes of the region. The default is 1.5 to 2.5, or more for the area of 20 beams. Without a background, the ring gives the noise. */
    backgroundRing?: [number, number];
    /** Only for the background "region": a closed region in the image of the region */
    backgroundRegionId?: number;
    /** Only for "aperture": "median", without the pixels that are more than 3 sigma away, or "mean" of all pixels. The default is the median. */
    backgroundStatistic?: string;
    /** Only for "aperture": electrons for one unit of the image. Without it, the errors do not have the noise of the photons of the source. */
    gain?: number;
}

export interface PhotometryJobSettings extends MeasuringSettings {
    /** A channel of the image of the region. Images that are matched with it in the spectrum use the matching channel. The default is the channel that each image shows. */
    channel?: number;
}

export interface ShowPhotometrySettings extends MeasuringSettings {
    /** Opens the widget above the layout, where it can cover the image. By default it is beside the image. */
    isFloating?: boolean;
}

/** The measurement of one image, or at one time of it */
export interface PhotometryJobPoint {
    fileId: number;
    fileName: string;
    /** The place on the time axis of the image, from 0. Null for an image without one */
    timeIndex: number | null;
    mjdUtc: number | null;
    /** Null if the channels of the image are its times */
    channel: number | null;
    frequencyHz: number | null;
    value: number | null;
    /** One standard deviation. Null if the method has none */
    error: number | null;
    unit: string;
    /** Why there is no value */
    problem: string | null;
    /** The masks of the image */
    masks: MaskState[];
}

export interface PhotometryResult {
    fileId: number;
    regionId: number;
    method: string;
    statistic: string | null;
    /** Null for images without polarizations */
    stokes: string | null;
    isBackgroundFitted: boolean;
    /** As the setting */
    isPositionFitted: boolean;
    /** The regions of what is near the source */
    nearbyRegionIds: number[];
    /** Only for the method "aperture". The names are those of the settings. The ring is null for the usual one. */
    aperture: {background: string; backgroundRing: [number, number] | null; backgroundRegionId: number | null; backgroundStatistic: string; gain: number | null} | null;
    /** Where the source was measured, or the center of the region, in the pixels of the image `fileId`. Null if it has no place there. */
    position: {x: number; y: number} | null;
    /** How many times the position was found from. 0 if no source was bright enough, so that it is the center of the region. Null if it was not looked for */
    numPositionTimes: number | null;
    notes: string[];
    /** The region as it was when the job began */
    shape: Required<ScriptingShape>;
    /** In the order of time */
    points: PhotometryJobPoint[];
}

interface Measuring extends PhotometrySettings {
    frame: FrameStore;
    regionId: number;
    methodName: string;
    statisticName: string | null;
    statistic: CARTA.StatsType;
    background: ApertureBackground | null;
    stokes: string | null;
    elements: TimeSeriesElement[];
}

/** Returns the times to measure, in their order. */
function elementsToMeasure(appStore: AppStore, frame: FrameStore, fileIds: number[] | undefined): TimeSeriesElement[] {
    const {timeSeriesStore} = appStore;
    const parameter = "settings.fileIds";
    if (fileIds === undefined || fileIds === null) {
        if (timeSeriesStore.isMember(frame)) {
            return timeSeriesStore.seriesElements;
        }
        return elementsOf(frame);
    }
    if (!Array.isArray(fileIds) || !fileIds.length) {
        throw new ScriptingError("invalid_settings", "Give the images as a list of file IDs", parameter);
    }
    const frames = Array.from(new Set(fileIds)).map(fileId => openFrameOf(appStore, fileId));
    // One image needs no date, and the times of one cube have an order without dates.
    if (frames.length === 1) {
        return elementsOf(frames[0]);
    }
    for (const image of frames) {
        const problem = timeSeriesStore.memberProblemOf(image);
        if (problem) {
            throw new ScriptingError("invalid_settings", `The time of ${image.filename} is not known. ${problem}`, parameter);
        }
    }
    return seriesOf(frames);
}

/** Returns the settings that only an aperture has. */
function apertureOf(frame: FrameStore, regionId: number, settings: MeasuringSettings, elements: TimeSeriesElement[]): {background: ApertureBackground; aperture: ApertureSettings} {
    const {backgroundRing: ring, backgroundRegionId, backgroundStatistic = "median", gain} = settings;
    const background = (settings.background ?? (haveBeams(elements) ? "none" : "ring")) as ApertureBackground;
    if (!APERTURE_BACKGROUNDS.includes(background)) {
        throw new ScriptingError("invalid_settings", `The background must be one of: ${APERTURE_BACKGROUNDS.join(", ")}`, "settings.background");
    }
    if (ring != null && (background === "region" || !Array.isArray(ring) || ring.length !== 2 || !isBackgroundRing(ring))) {
        throw new ScriptingError("invalid_settings", `Give the beginning and the end of the ring, from 1 to ${MAX_BACKGROUND_RADIUS}. The background "region" has no ring`, "settings.backgroundRing");
    }
    const region = background === "region" && backgroundRegionId != null ? frame.getRegion(backgroundRegionId) : undefined;
    if (background === "region" ? !region || !isMeasurable(region) || !canFitPosition(region) || backgroundRegionId === regionId : backgroundRegionId != null) {
        throw new ScriptingError("invalid_settings", 'The background "region" needs another closed region of the image, and the others have none', "settings.backgroundRegionId");
    }
    if (!Object.hasOwn(BACKGROUND_STATISTICS, backgroundStatistic)) {
        throw new ScriptingError("invalid_settings", `The statistic of the background must be one of: ${Object.keys(BACKGROUND_STATISTICS).join(", ")}`, "settings.backgroundStatistic");
    }
    if (gain != null && !(typeof gain === "number" && gain > 0 && isFinite(gain))) {
        throw new ScriptingError("invalid_settings", "The gain must be a number above 0", "settings.gain");
    }
    return {
        background,
        aperture: {ring: ring ?? undefined, region: region && {region, owner: frame.spatialReference ?? frame}, statistic: BACKGROUND_STATISTICS[backgroundStatistic], isSubtracted: background !== "none", gain: gain ?? undefined}
    };
}

/** @throws A `ScriptingError` when the settings are not valid, or when there is nothing to measure. */
function measuringOf(appStore: AppStore, fileId: number, regionId: number, settings: MeasuringSettings): Measuring {
    const frame = openFrameOf(appStore, fileId);
    if (!settings || typeof settings !== "object" || Array.isArray(settings)) {
        throw new ScriptingError("invalid_settings", "Give the settings as an object", "settings");
    }
    const region = frame.getRegion(regionId);
    if (!region || !isMeasurable(region)) {
        throw new ScriptingError("unsupported_region", `Image ${fileId} has no point or closed region with the ID ${regionId}`, region ? "regionId" : undefined);
    }
    const {method: methodName, isBackgroundFitted = false, isPositionFitted, nearbyRegionIds} = settings;
    if (typeof methodName !== "string" || !Object.hasOwn(METHODS, methodName)) {
        throw new ScriptingError("invalid_settings", `Give the method, one of: ${Object.keys(METHODS).join(", ")}`, "settings.method");
    }
    const method = METHODS[methodName];
    const isPointSource = method === PhotometryMethod.PointSource;
    const isAperture = method === PhotometryMethod.Aperture;
    if (method !== PhotometryMethod.Statistics && settings.statistic != null) {
        throw new ScriptingError("invalid_settings", "Only the method statistics has a statistic", "settings.statistic");
    }
    if (typeof isBackgroundFitted !== "boolean" || (!isPointSource && isBackgroundFitted)) {
        throw new ScriptingError("invalid_settings", "Only the method pointSource can fit a background. Give true or false", "settings.isBackgroundFitted");
    }
    if (isPositionFitted != null && (typeof isPositionFitted !== "boolean" || !hasErrors(method))) {
        throw new ScriptingError("invalid_settings", "The method statistics has no position. Give true or false", "settings.isPositionFitted");
    }
    if (nearbyRegionIds != null && (!Array.isArray(nearbyRegionIds) || nearbyRegionIds.length > MAX_NEARBY_REGIONS || !hasErrors(method))) {
        throw new ScriptingError("invalid_settings", `The method statistics has no nearby regions. Give a list of up to ${MAX_NEARBY_REGIONS} region IDs`, "settings.nearbyRegionIds");
    }
    for (const name of ["background", "backgroundRing", "backgroundRegionId", "backgroundStatistic", "gain"] as const) {
        if (!isAperture && settings[name] != null) {
            throw new ScriptingError("invalid_settings", `Only the method aperture has ${name}`, `settings.${name}`);
        }
    }
    const owner = frame.spatialReference ?? frame;
    const nearbyRegions = Array.from(new Set(nearbyRegionIds ?? []), id => {
        const nearby = frame.getRegion(id);
        if (!nearby || !isMeasurable(nearby) || (isAperture && !canFitPosition(nearby)) || id === regionId) {
            throw new ScriptingError("invalid_settings", `Image ${fileId} has no other ${isAperture ? "" : "point or "}closed region with the ID ${id}`, "settings.nearbyRegionIds");
        }
        return {region: nearby, owner};
    });
    const statisticName = settings.statistic ?? "Mean";
    if (!Object.hasOwn(STATISTICS, statisticName)) {
        throw new ScriptingError("invalid_settings", `The statistic must be one of: ${Object.keys(STATISTICS).join(", ")}`, "settings.statistic");
    }
    // The image of the region does not need to have a polarization that is asked for, because others can be measured.
    const stokes = settings.stokes ?? (frame.hasStokes ? stokesChoiceOf(frame).name : null);
    const elements = elementsToMeasure(appStore, frame, settings.fileIds);
    return {
        frame,
        regionId,
        methodName,
        method,
        statisticName: hasErrors(method) ? null : statisticName,
        statistic: STATISTICS[statisticName],
        stokes,
        coordinate: stokes === null ? "z" : `${stokes}z`,
        fitRadius: DEFAULT_FIT_RADIUS,
        noiseRing: DEFAULT_NOISE_RING,
        nearbyRegions,
        isBackgroundFitted,
        isPositionFitted: hasErrors(method) && (isPositionFitted ?? true),
        region,
        owner,
        elements,
        ...(isAperture ? apertureOf(frame, regionId, settings, elements) : {background: null})
    };
}

/** Returns the channel of an image. `given` is one of `source`, whose matched images use the matching one, as when the user changes the channel. */
function channelIn(appStore: AppStore, frame: FrameStore, source: FrameStore, given: number | undefined): number {
    if (given === undefined || frame === source) {
        return given ?? frame.requiredChannel;
    }
    if (!source.spectralSiblings.includes(frame)) {
        return frame.requiredChannel;
    }
    const channel = getTransformedChannel(source.wcsInfo3D!, frame.wcsInfo3D!, appStore.spectralMatchingType, given);
    return Number.isFinite(channel) ? Math.round(clamp(channel, 0, frame.numChannels - 1)) : frame.requiredChannel;
}

/** A job that measures the brightness of a source. It changes nothing on the screen, and does not need a photometry widget. */
export class PhotometryJob extends ScriptingJob {
    @observable private measuringProgress = 0;
    private resultValue: PhotometryResult | null = null;
    private readonly measurements = new Map<string, Measurement>();
    private readonly channels = new Map<FrameStore, number>();
    /** Of the region when the job began, in the pixels of `owner` */
    private readonly center: Point2D;
    private readonly shape: PhotometryResult["shape"];
    private readonly masks = new Map<FrameStore, MaskState[]>();
    private foundPosition: LightCurvePosition | undefined;
    private subscriptions: Subscription[] = [];
    private disposeWatch: (() => void) | undefined;
    /** Undefined when no request runs */
    private requestId: number | undefined;

    private constructor(
        id: number,
        private readonly appStore: AppStore,
        private readonly measuring: Measuring,
        private readonly channel: number | undefined
    ) {
        super(id, "photometry");
        makeObservable(this);
        const region = measuring.frame.getRegion(measuring.regionId)!;
        this.center = region.center;
        this.shape = {regionType: region.regionType, controlPoints: region.controlPoints.map(({x, y}) => ({x, y})), rotation: region.rotation, fileId: measuring.owner.frameInfo.fileId};
        measuring.elements.forEach(({frame}) => this.masks.set(frame, masksOf(frame)));
    }

    /** Where the source was measured, in the pixels of the image of the region */
    private get position(): PhotometryResult["position"] {
        const {frame, owner} = this.measuring;
        const {x, y} = this.foundPosition?.position ?? this.center;
        const [position] = pointsInImage([{x: x ?? 0, y: y ?? 0}], owner, frame) ?? [];
        return position ? {x: position.x, y: position.y} : null;
    }

    /**
     * Starts a job that measures the brightness in a region, in one image or at several times.
     *
     * @throws A `ScriptingError` when the settings are not valid, or when there is nothing to measure.
     */
    static start(id: number, appStore: AppStore, fileId: number, regionId: number, settings: PhotometryJobSettings): PhotometryJob {
        const measuring = measuringOf(appStore, fileId, regionId, settings);
        const channel = settings.channel ?? undefined;
        if (channel !== undefined) {
            channelOf(measuring.frame, channel);
        }
        const job = new PhotometryJob(id, appStore, measuring, channel);
        job.run();
        return job;
    }

    private run() {
        const {appStore, measuring} = this;
        const {backendService} = appStore;
        const {images, message} = calculationOf(measuring.elements, measuring, frame => {
            const channel = channelIn(appStore, frame, measuring.frame, this.channel);
            this.channels.set(frame, channel);
            return channel;
        });
        if (!images.length) {
            throw new ScriptingError("invalid_settings", `No image has the polarization ${measuring.stokes}`, "settings.stokes");
        }
        const receiver = new PhotometryReceiver(images, (key, measurement) => this.measurements.set(key, measurement));
        const {requestId, answer} = backendService.requestLightCurve(message);
        this.requestId = requestId;
        const isMeant = (streamed: {requestId: number}) => streamed.requestId === requestId;
        this.subscriptions = [
            backendService.lightCurvePositionStream.subscribe(streamed => isMeant(streamed) && (this.foundPosition = streamed.message)),
            backendService.lightCurveInfoStream.subscribe(streamed => isMeant(streamed) && receiver.handleInfo(streamed.message)),
            backendService.lightCurvePointsStream.subscribe(streamed => isMeant(streamed) && receiver.handlePoints(streamed.message)),
            backendService.progressStream.subscribe(streamed => isMeant(streamed) && runInAction(() => (this.measuringProgress = clamp(streamed.progress.progress ?? 0, 0, 1))))
        ];
        this.disposeWatch = watchImage(appStore, [measuring.frame, measuring.owner, ...images.map(({frame}) => frame)], (reason, text) => this.fail(reason, text));
        answer.then(
            () => {
                this.requestId = undefined;
                const {failures} = receiver;
                if (failures.length === images.length) {
                    this.fail("request_failed", failures[0].message || "No image could be measured", failures[0].code ?? undefined);
                } else if (this.isRunning) {
                    this.resultValue = this.makeResult();
                    this.end("done");
                }
            },
            error => {
                this.requestId = undefined;
                if (IsCancelledRequest(error)) {
                    this.end("cancelled");
                } else {
                    this.failRequest(error);
                }
            }
        );
    }

    private makeResult(): PhotometryResult {
        const {frame, regionId, methodName, method, statisticName, stokes, isBackgroundFitted, isPositionFitted, nearbyRegions, elements, background, aperture} = this.measuring;
        const samples = elements.map(element => sampleOf(element, this.measurements.get(keyOfElement(element)), this.measuring));
        this.notes = measurementWarningsOf(method, samples, this.foundPosition, undefined, undefined, aperture);
        return {
            fileId: frame.frameInfo.fileId,
            regionId,
            method: methodName,
            statistic: statisticName,
            stokes,
            isBackgroundFitted,
            isPositionFitted,
            nearbyRegionIds: nearbyRegions.map(({region}) => region.regionId),
            aperture:
                aperture && background
                    ? {
                          background,
                          backgroundRing: aperture.ring ? [aperture.ring[0], aperture.ring[1]] : null,
                          backgroundRegionId: aperture.region?.region.regionId ?? null,
                          backgroundStatistic: aperture.statistic === CARTA.BackgroundStatistic.BACKGROUND_MEAN ? "mean" : "median",
                          gain: aperture.gain ?? null
                      }
                    : null,
            position: this.position,
            numPositionTimes: this.foundPosition?.position ? (this.foundPosition.usedCount ?? 0) : null,
            notes: this.notes,
            shape: this.shape,
            points: samples.map(({element, info, value, error, unit, problem}) => ({
                fileId: element.frame.frameInfo.fileId,
                fileName: element.frame.filename,
                timeIndex: element.timeIndex ?? null,
                mjdUtc: element.mjdUtc ?? null,
                channel: element.frame.timeAxis?.isChannelAxis ? null : (this.channels.get(element.frame) ?? null),
                frequencyHz: finiteOrNull(info?.frequencyHz),
                value: finiteOrNull(value),
                error: finiteOrNull(error),
                unit,
                problem: problem ?? (finiteOrNull(value) === null ? "It could not be measured" : null),
                masks: this.masks.get(element.frame) ?? []
            }))
        };
    }

    protected onEnd() {
        this.subscriptions.forEach(subscription => subscription.unsubscribe());
        this.subscriptions = [];
        this.disposeWatch?.();
        this.disposeWatch = undefined;
        if (this.requestId !== undefined) {
            this.appStore.backendService.cancelRequest(this.requestId);
            this.requestId = undefined;
        }
    }

    get progress(): number {
        return this.status === "done" ? 1 : this.isRunning ? this.measuringProgress : 0;
    }

    get result(): PhotometryResult | null {
        return this.resultValue;
    }

    get settings() {
        const {frame, regionId, methodName, statisticName, stokes, isBackgroundFitted, isPositionFitted, elements, background} = this.measuring;
        return {
            fileId: frame.frameInfo.fileId,
            regionId,
            method: methodName,
            statistic: statisticName,
            stokes,
            isBackgroundFitted,
            isPositionFitted,
            background,
            channel: this.channel ?? null,
            fileIds: Array.from(new Set(elements.map(element => element.frame.frameInfo.fileId)))
        };
    }

    cancel() {
        this.end("cancelled");
    }
}

/** Returns the source with the settings of a script: one that has them already, the only one if nobody set it, or a new one. */
function sourceOf(appStore: AppStore, {method, statistic, coordinate, isBackgroundFitted, isPositionFitted, nearbyRegions, aperture, regionId}: Measuring, background: string | undefined): PhotometrySource {
    const photometry = PhotometryStore.Instance;
    const ofAperture = aperture && {
        chosenBackground: background as ApertureBackground | undefined,
        backgroundRing: aperture.ring ?? DEFAULT_BACKGROUND_RING,
        backgroundRegionId: aperture.region?.region.regionId,
        backgroundStatistic: aperture.statistic,
        gain: aperture.gain
    };
    const wanted = {...ofAperture, regionId, chosenMethod: method, statistic, coordinate, isBackgroundFitted, nearbyRegionIds: nearbyRegions.map(({region}) => region.regionId), isPositionFitted: isPositionFitted || !hasErrors(method)};
    const known = photometry.sources.find(({settings}) => isEqual({...settings, ...wanted}, settings));
    if (known) {
        photometry.selectSource(known);
        return known;
    }
    // A source that the user or another script set stays as it is.
    const {lightCurveWidgets, photometryWidgets} = appStore.widgetsStore;
    const isUnused = photometry.isUntouched && !lightCurveWidgets.size && !photometryWidgets.size;
    const source = isUnused ? photometry.selectedSource : photometry.addSource({});
    if (!source) {
        throw new ScriptingError("request_failed", `There can be ${MAX_SOURCES} sources. Remove one in the photometry widget`);
    }
    source.set(wanted);
    return source;
}

/** Makes an image active that was measured, because the widgets follow the active image. */
function activateMeasured(appStore: AppStore, {frame}: Measuring, frames: Set<FrameStore>) {
    const {activeImage} = appStore;
    const [first] = frames;
    if (activeImage?.type !== ImageType.FRAME || !frames.has(activeImage.store)) {
        appStore.setActiveImageById(ImageType.FRAME, frames.has(frame) ? frame.id : first.id);
    }
}

function isTimeSeries({timeSeriesStore: {members}}: AppStore, frames: Set<FrameStore>): boolean {
    return frames.size === members.length && members.every(member => frames.has(member));
}

/**
 * Opens the photometry widget, or brings the open one to the front, with this source as the chosen one. The widget measures the time series,
 * or the active image. If the active image is none of those that were measured, one of them becomes active.
 *
 * @throws A `ScriptingError` when the widget cannot show the images. Then no widget opens.
 */
export function showPhotometry(appStore: AppStore, fileId: number, regionId: number, settings: ShowPhotometrySettings): ScriptingWidget {
    const measuring = measuringOf(appStore, fileId, regionId, settings);
    const frames = new Set(measuring.elements.map(element => element.frame));
    if (frames.size > 1 && !isTimeSeries(appStore, frames)) {
        throw new ScriptingError("invalid_settings", "The photometry widget shows the time series, or one image. Make these images the time series first", "settings.fileIds");
    }
    sourceOf(appStore, measuring, settings.background);
    const widget = showWidget(appStore, "photometry", {isFloating: settings.isFloating});
    activateMeasured(appStore, measuring, frames);
    appStore.widgetsStore.photometryWidgets.get(widget.id)?.setView(measuring.elements.length > 1 ? "images" : "sources");
    return widget;
}

/**
 * Opens a new light curve widget with one curve of its own. The widget shows the time series, or the times of the active image. If the active image
 * has other times, one of the images becomes active.
 *
 * @throws A `ScriptingError` when the widget cannot show the images. Then no widget stays open.
 */
export function showLightCurve(appStore: AppStore, fileId: number, regionId: number, settings: ShowPhotometrySettings): ScriptingWidget {
    const measuring = measuringOf(appStore, fileId, regionId, settings);
    const frames = new Set(measuring.elements.map(element => element.frame));
    const [first] = frames;
    if (!isTimeSeries(appStore, frames) && (frames.size > 1 || !first.timeAxis || appStore.timeSeriesStore.isMember(first))) {
        throw new ScriptingError("invalid_settings", "The light curve widget shows the time series, or the times of one image that is not in it. Make these images the time series first", "settings.fileIds");
    }
    const source = sourceOf(appStore, measuring, settings.background);
    const widget = showWidget(appStore, "light-curve", {isNew: true, isFloating: settings.isFloating});
    const store = appStore.widgetsStore.lightCurveWidgets.get(widget.id);
    if (!store) {
        closeWidget(appStore, widget.id);
        throw new ScriptingError("request_failed", "The light curve widget did not open");
    }
    activateMeasured(appStore, measuring, frames);
    store.showSources([source]);
    return widget;
}
