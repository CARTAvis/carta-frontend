import {CARTA} from "carta-protobuf";
import {isEqual, uniqBy} from "lodash";
import {action, computed, makeObservable, observable, reaction} from "mobx";

import {RegionId} from "enums";
import {VALID_COORDINATES, type WorkspaceIdWriter, type WorkspacePhotometry, type WorkspacePhotometrySource, type WorkspaceSessionIdReader} from "models";
import {BackendService} from "services";
import {AppStore, type TimeSeriesElement} from "stores";
import type {FrameStore} from "stores/Frame";

import {
    APERTURE_BACKGROUNDS,
    AUTOMATIC_METHOD,
    DEFAULT_BACKGROUND_RING,
    DEFAULT_FIT_RADIUS,
    isBackgroundRing,
    isNoiseRing,
    keyOfElement,
    MAX_FIT_RADIUS,
    MAX_NEARBY_REGIONS,
    MIN_FIT_RADIUS,
    PhotometryMethod,
    type PhotometrySample
} from "./measurement";
import {PhotometrySource, type SourceSettings} from "./PhotometrySource";

export const MAX_SOURCES = 10;

/** A region that the user moves is measured again after it stops for this time, in ms. */
const UPDATE_DELAY = 300;

const SOURCE_COLORS = ["auto-blue", "auto-orange", "auto-green", "auto-red", "auto-violet", "auto-sepia", "auto-indigo", "auto-forest", "auto-rose", "auto-turquoise"];

const METHOD_NAMES: readonly {name: WorkspacePhotometrySource["method"]; method: SourceSettings["chosenMethod"]; statistic?: CARTA.StatsType}[] = [
    {name: "automatic", method: AUTOMATIC_METHOD},
    {name: "point-source", method: PhotometryMethod.PointSource},
    {name: "aperture", method: PhotometryMethod.Aperture},
    {name: "mean", method: PhotometryMethod.Statistics, statistic: CARTA.StatsType.Mean},
    {name: "maximum", method: PhotometryMethod.Statistics, statistic: CARTA.StatsType.Max}
];

/** What a workspace has of an aperture, only as far as it is not as usual */
function apertureToWorkspace({chosenBackground, backgroundRegionId, backgroundRing, backgroundStatistic, gain}: PhotometrySource): Partial<WorkspacePhotometrySource> {
    return {
        ...(chosenBackground ? {background: chosenBackground} : {}),
        ...(backgroundRegionId === undefined ? {} : {backgroundRegionId}),
        ...(isEqual(backgroundRing, DEFAULT_BACKGROUND_RING) ? {} : {backgroundRing: [backgroundRing[0], backgroundRing[1]] as [number, number]}),
        ...(backgroundStatistic === CARTA.BackgroundStatistic.BACKGROUND_MEAN ? {backgroundStatistic: "mean" as const} : {}),
        ...(gain === undefined ? {} : {gain})
    };
}

function apertureOfWorkspace({background, backgroundRing, backgroundStatistic, gain}: WorkspacePhotometrySource): Partial<SourceSettings> {
    return {
        ...(background && APERTURE_BACKGROUNDS.includes(background) ? {chosenBackground: background} : {}),
        ...(Array.isArray(backgroundRing) && backgroundRing.length === 2 && isBackgroundRing(backgroundRing) ? {backgroundRing} : {}),
        ...(backgroundStatistic === "mean" ? {backgroundStatistic: CARTA.BackgroundStatistic.BACKGROUND_MEAN} : {}),
        ...(typeof gain === "number" && gain > 0 && isFinite(gain) ? {gain} : {})
    };
}

const IsWithin = (value: unknown, min: number, max: number): value is number => typeof value === "number" && value >= min && value <= max;

/** The sources that the program measures. All widgets show the same ones. */
export class PhotometryStore {
    private static staticInstance: PhotometryStore;

    static get Instance(): PhotometryStore {
        return (PhotometryStore.staticInstance ??= new PhotometryStore());
    }

    /** Never empty. The first one is the active region. */
    @observable.shallow sources: PhotometrySource[] = [];
    @observable private selectedSourceId: number | undefined = undefined;
    /** The times that the user left out, by `keyOfElement`. The tables still have them. */
    @observable readonly unusedKeys = observable.set<string>();
    /** The error of the calibration of each image without an own one, in percent of the value. Undefined if it is not known */
    @observable calibrationPercent: number | undefined = undefined;
    /** The errors of the calibration of single images, by the ID of the frame. They count for all sources and all times of the image. */
    @observable readonly imageCalibrations = observable.map<number, number>();
    private lastId = 0;
    /** How many widgets need the measurements */
    private userCount = 0;
    private disposers: (() => void)[] = [];

    private constructor() {
        this.sources.push(this.newSource());
        makeObservable(this);
    }

    private newSource(settings?: Partial<SourceSettings>, id = this.lastId + 1): PhotometrySource {
        this.lastId = Math.max(this.lastId, id);
        const usedColors = new Set(this.sources.map(({color}) => color));
        return new PhotometrySource(id, SOURCE_COLORS.find(color => !usedColors.has(color)) ?? SOURCE_COLORS[0], settings);
    }

    @computed get selectedSource(): PhotometrySource {
        return this.sources.find(({id}) => id === this.selectedSourceId) ?? this.sources[0];
    }

    @action selectSource = ({id}: Pick<PhotometrySource, "id">) => {
        this.selectedSourceId = id;
    };

    /** Adds a source and selects it. Returns undefined if there are too many. */
    @action addSource = (settings: Partial<SourceSettings>): PhotometrySource | undefined => {
        if (this.sources.length >= MAX_SOURCES) {
            return undefined;
        }
        const source = this.newSource(settings);
        this.sources.push(source);
        this.selectedSourceId = source.id;
        return source;
    };

    /** Removes a source, but not the last one. */
    @action removeSource = (source: PhotometrySource) => {
        const index = this.sources.indexOf(source);
        if (index < 0 || this.sources.length === 1) {
            return;
        }
        const isSelected = source === this.selectedSource;
        source.cancel();
        this.sources.splice(index, 1);
        if (isSelected) {
            this.selectedSourceId = this.sources[Math.max(0, index - 1)].id;
        }
    };

    /** Starts again with the active region as the only source. */
    @action reset = () => {
        this.replaceSources([]);
        this.unusedKeys.clear();
        this.calibrationPercent = undefined;
        this.imageCalibrations.clear();
    };

    private replaceSources(all: {id?: number; settings: Partial<SourceSettings>}[]) {
        this.sources.forEach(source => source.cancel());
        this.sources = [];
        for (const {id, settings} of all) {
            this.sources.push(this.newSource(settings, id));
        }
        if (!all.length) {
            this.sources.push(this.newSource());
        }
        this.selectedSourceId = undefined;
    }

    isUsed({element}: Pick<PhotometrySample, "element">): boolean {
        return !this.unusedKeys.has(keyOfElement(element));
    }

    /** Leaves a time out, or uses it again. This counts for all sources. */
    @action toggleUsed = ({element}: Pick<PhotometrySample, "element">) => {
        const key = keyOfElement(element);
        if (!this.unusedKeys.delete(key)) {
            this.unusedKeys.add(key);
        }
    };

    @action useAll = () => {
        this.unusedKeys.clear();
    };

    @action setCalibrationPercent = (percent: number | undefined) => {
        this.calibrationPercent = percent;
    };

    /** Without a percentage, the image has that of all images again. */
    @action setImageCalibration = (frame: FrameStore, percent: number | undefined) => {
        if (percent === undefined) {
            this.imageCalibrations.delete(frame.id);
        } else {
            this.imageCalibrations.set(frame.id, percent);
        }
    };

    calibrationOf({frame}: TimeSeriesElement): number | undefined {
        return this.imageCalibrations.get(frame.id) ?? this.calibrationPercent;
    }

    /** The error of a value from the noise and the calibration together. Undefined without an error from the noise */
    totalErrorOf({element, value, error}: PhotometrySample): number | undefined {
        const percent = this.calibrationOf(element);
        return error === undefined || value === undefined || !percent ? error : Math.hypot(error, (value * percent) / 100);
    }

    /** Measures the sources again that have points of an image whose pixels are others now. */
    forget(frame: FrameStore) {
        this.sources.forEach(source => source.forget(frame));
    }

    /**
     * Keeps the sources measured while a widget needs them.
     *
     * @returns what the widget calls when it needs them no more. Without any widget, the calculations stop.
     */
    keepMeasured(): () => void {
        if (!this.userCount++) {
            this.start();
        }
        let isNeeded = true;
        return () => {
            if (isNeeded && !--this.userCount) {
                this.disposers.forEach(dispose => dispose());
                this.sources.forEach(source => source.cancel());
            }
            isNeeded = false;
        };
    }

    /** Removes the sources whose regions were closed while no widget showed them. */
    @action private dropLostSources() {
        const kept = this.sources.filter(source => !source.isRegionLost);
        if (kept.length < this.sources.length) {
            this.sources = kept.length ? kept : [this.newSource()];
        }
    }

    private start() {
        this.dropLostSources();
        const {lightCurvePositionStream, lightCurveInfoStream, lightCurvePointsStream, progressStream} = BackendService.Instance;
        const each = (handle: (source: PhotometrySource) => void) => action(() => this.sources.forEach(handle))();
        const subscriptions = [
            lightCurvePositionStream.subscribe(({requestId, message}) => each(source => source.handlePosition(requestId, message))),
            lightCurveInfoStream.subscribe(({requestId, message}) => each(source => source.handleInfo(requestId, message))),
            lightCurvePointsStream.subscribe(({requestId, message}) => each(source => source.handlePoints(requestId, message))),
            progressStream.subscribe(({requestId, progress}) => each(source => source.handleProgress(requestId, progress.progress)))
        ];
        this.disposers = [
            ...subscriptions.map(subscription => () => subscription.unsubscribe()),
            reaction(
                () => this.sources.map(({id, wish, isUpdateNeeded}) => `${id}:${isUpdateNeeded}:${typeof wish === "string" ? wish : wish.key}`).join("\n"),
                () => this.sources.forEach(source => source.update()),
                {delay: UPDATE_DELAY, fireImmediately: true}
            )
        ];
    }

    toWorkspace(ids: WorkspaceIdWriter): WorkspacePhotometry {
        const imageIdOf = (frameId: number) => {
            const frame = AppStore.Instance.frames.find(({id}) => id === frameId);
            return frame && ids.imageIdOf(frame.frameInfo.fileId);
        };
        const unusedTimes = Array.from(this.unusedKeys).flatMap(key => {
            const [frameId, timeIndex] = key.split(":").map(Number);
            const imageId = imageIdOf(frameId);
            return imageId === undefined ? [] : [{imageId, timeIndex}];
        });
        const imageCalibrations = Array.from(this.imageCalibrations).flatMap(([frameId, percent]) => {
            const imageId = imageIdOf(frameId);
            return imageId === undefined ? [] : [{imageId, percent}];
        });
        return {
            sources: this.sources.map(source => {
                const {id, regionId, chosenMethod, statistic, coordinate, fitRadius, noiseRing, nearbyRegionIds, isBackgroundFitted, isPositionFitted} = source;
                return {
                    id,
                    ...(regionId > 0 ? {regionId} : {}),
                    method: METHOD_NAMES.find(entry => entry.method === chosenMethod && (entry.statistic === undefined || entry.statistic === statistic))!.name,
                    coordinate,
                    fitRadius,
                    noiseRing: [noiseRing[0], noiseRing[1]] as [number, number],
                    ...(nearbyRegionIds.length ? {nearbyRegionIds: Array.from(nearbyRegionIds)} : {}),
                    backgroundFitted: isBackgroundFitted,
                    positionFitted: isPositionFitted,
                    ...apertureToWorkspace(source)
                };
            }),
            selectedSource: this.selectedSource.id,
            ...(unusedTimes.length ? {unusedTimes} : {}),
            ...(this.calibrationPercent === undefined ? {} : {calibrationPercent: this.calibrationPercent}),
            ...(imageCalibrations.length ? {imageCalibrations} : {})
        };
    }

    /** Whether the user has changed anything that a workspace saves */
    get hasSettings(): boolean {
        const [source] = this.sources;
        return this.sources.length > 1 || !isEqual(source.settings, new PhotometrySource(0, SOURCE_COLORS[0]).settings) || this.unusedKeys.size > 0 || this.calibrationPercent !== undefined || this.imageCalibrations.size > 0;
    }

    /**
     * Replaces the sources with those of a workspace, which keep their numbers. Without any, the active region is the only source.
     *
     * @returns how many sources did not get back all of their regions
     */
    @action applyWorkspace(saved: WorkspacePhotometry | undefined, ids: WorkspaceSessionIdReader): number {
        this.reset();
        if (!Array.isArray(saved?.sources) || !saved.sources.length) {
            return 0;
        }
        let lostCount = 0;
        const sources = uniqBy(saved.sources, "id")
            .slice(0, MAX_SOURCES)
            .map(savedSource => {
                const {id, regionId, method, coordinate, fitRadius: savedRadius, noiseRing, nearbyRegionIds, backgroundRegionId: savedBackgroundId} = savedSource;
                const {backgroundFitted: isBackgroundFitted, positionFitted: isPositionFitted} = savedSource;
                const restoredId = regionId === undefined ? undefined : ids.regionIdInSession(regionId);
                const nearbyIds = (nearbyRegionIds ?? []).slice(0, MAX_NEARBY_REGIONS).map(nearbyId => ids.regionIdInSession(nearbyId));
                const backgroundRegionId = savedBackgroundId === undefined ? undefined : ids.regionIdInSession(savedBackgroundId);
                if ((regionId !== undefined && restoredId === undefined) || (savedBackgroundId !== undefined && backgroundRegionId === undefined) || nearbyIds.includes(undefined)) {
                    lostCount++;
                }
                const entry = METHOD_NAMES.find(({name}) => name === method) ?? METHOD_NAMES[0];
                const fitRadius = IsWithin(savedRadius, MIN_FIT_RADIUS, MAX_FIT_RADIUS) ? savedRadius : DEFAULT_FIT_RADIUS;
                const settings: Partial<SourceSettings> = {
                    regionId: restoredId ?? RegionId.ACTIVE,
                    chosenMethod: entry.method,
                    ...(entry.statistic === undefined ? {} : {statistic: entry.statistic}),
                    ...(VALID_COORDINATES.includes(coordinate ?? "") ? {coordinate} : {}),
                    fitRadius,
                    ...(Array.isArray(noiseRing) && noiseRing.length === 2 && isNoiseRing(noiseRing, fitRadius) ? {noiseRing} : {}),
                    nearbyRegionIds: nearbyIds.filter(nearbyId => nearbyId !== undefined),
                    isBackgroundFitted: isBackgroundFitted === true,
                    isPositionFitted: isPositionFitted !== false,
                    backgroundRegionId,
                    ...apertureOfWorkspace(savedSource)
                };
                return {id, settings};
            });
        this.replaceSources(sources);
        this.selectedSourceId = saved.selectedSource;

        const frameOf = (imageId: number) => {
            const fileId = ids.fileIdOf(imageId);
            return fileId === undefined ? undefined : AppStore.Instance.getFrame(fileId);
        };
        for (const {imageId, timeIndex} of saved.unusedTimes ?? []) {
            const frame = frameOf(imageId);
            if (frame) {
                this.unusedKeys.add(keyOfElement({frame, timeIndex}));
            }
        }
        this.calibrationPercent = IsWithin(saved.calibrationPercent, 0, 100) ? saved.calibrationPercent : undefined;
        for (const {imageId, percent} of saved.imageCalibrations ?? []) {
            const frame = frameOf(imageId);
            if (frame && IsWithin(percent, 0, 100)) {
                this.imageCalibrations.set(frame.id, percent);
            }
        }
        return lostCount;
    }

    /** Whether the only source is the active region, measured as a new source is */
    get isUntouched(): boolean {
        const [first, ...others] = this.sources;
        // A source takes the name of the polarization on the screen by itself.
        const settingsOf = ({settings}: PhotometrySource) => ({...settings, coordinate: undefined});
        return !others.length && isEqual(settingsOf(first), settingsOf(new PhotometrySource(0, "")));
    }
}
