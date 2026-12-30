import {CARTA} from "carta-protobuf";
import {action, computed, makeObservable, observable, runInAction} from "mobx";

import {ConnectionStatus, Polarizations, RegionId} from "enums";
import {FULL_POLARIZATIONS, POLARIZATION_LABELS} from "models";
import {BackendService, IsCancelledRequest} from "services";
import {AppStore, TimeSeriesStore} from "stores";
import {type FrameStore, type RegionStore} from "stores/Frame";
import {regionShapeMessageOf, stokesSelectionOf} from "stores/ImageGeneration/ImageSelections";
import type {TimeSeriesElement} from "stores/TimeSeriesStore/TimeSeriesStore";
import {basicStatistic, type BasicValues, basicValuesOf} from "utilities";

export enum LightCurveMethod {
    PointSource = "point-source",
    Statistics = "statistics"
}

/** What can be drawn of the statistics of a region */
export const LIGHT_CURVE_STATISTICS: readonly {value: CARTA.StatsType; label: string}[] = [
    {value: CARTA.StatsType.FluxDensity, label: "Flux density"},
    {value: CARTA.StatsType.Sum, label: "Sum"},
    {value: CARTA.StatsType.Mean, label: "Mean"},
    {value: CARTA.StatsType.Max, label: "Maximum"}
];

/** The radius in which a point source is fitted, in FWHM of the beam */
export const DEFAULT_FIT_RADIUS = 1.5;
export const MIN_FIT_RADIUS = 0.5;
/** The noise is measured from this distance on, so the pixels of the fit are not among those of the noise. */
export const MAX_FIT_RADIUS = 2;

export type LightCurveImageInfo = CARTA.LightCurveImageInfo.$Properties;

/** The measurement of one image at one time */
export interface LightCurveSample {
    element: TimeSeriesElement;
    /** In `unit`. Undefined if it could not be measured */
    value?: number;
    /** One standard deviation. Undefined if the method has none */
    error?: number;
    unit: string;
    /** Why there is no value, for the user. Undefined while it is not calculated yet */
    problem?: string;
    info?: LightCurveImageInfo;
    point?: CARTA.LightCurvePoint.$Properties;
    statistics?: BasicValues;
    /** Whether it was measured before the last change of the region or the settings, and is measured again now */
    isOutdated?: boolean;
}

const JANSKY_PREFIXES: Record<string, number> = {"": 1, m: 1e-3, u: 1e-6, µ: 1e-6, μ: 1e-6, n: 1e-9, k: 1e3, M: 1e6};

/** Returns a value in Jy if its unit is Jy with a prefix, also if something follows, such as in "mJy/beam". Then epochs with other prefixes agree. */
export function withoutJanskyPrefix(value: number, unit: string): {value: number; unit: string} {
    const [, prefix, rest] = unit.match(/^([munkMµμ]?)Jy(?![a-z])(.*)$/) ?? [];
    return prefix === undefined ? {value, unit} : {value: value * JANSKY_PREFIXES[prefix], unit: `Jy${rest}`};
}

/** The key of an element that stays the same while images are opened and closed */
export function keyOfElement({frame, timeIndex}: Pick<TimeSeriesElement, "frame" | "timeIndex">): string {
    return `${frame.id}:${timeIndex ?? 0}`;
}

interface ImageOfRequest {
    frame: FrameStore;
    message: CARTA.LightCurveImage.$Properties;
}

interface Measured {
    info?: LightCurveImageInfo;
    point?: CARTA.LightCurvePoint.$Properties;
    problem?: string;
    /** The key of the wish that it answers */
    key: string;
}

interface Wish {
    /** The same text means the same result. */
    key: string;
    /** What the curve is about. Points of another subject are not shown any more. */
    subject: string;
    /** The image whose pixels the region is in */
    owner: FrameStore;
    images: ImageOfRequest[];
    message: CARTA.LightCurveCalculation.$Properties;
}

/** One curve: a region, a way to measure it, and a polarization, over the times that the time slider goes through. */
export class LightCurve {
    @observable regionId: number = RegionId.ACTIVE;
    @observable method: LightCurveMethod = LightCurveMethod.PointSource;
    @observable statistic: CARTA.StatsType = CARTA.StatsType.FluxDensity;
    /** Such as "Iz". "z" is the one that the active image shows */
    @observable coordinate: string = "z";
    @observable fitRadius: number = DEFAULT_FIT_RADIUS;
    @observable isBackgroundFitted: boolean = false;
    /** Undefined while no calculation runs */
    @observable progress: number | undefined = undefined;
    /** Why there is no curve, for the user */
    @observable error: string | undefined = undefined;

    /** By `keyOfElement`. The points of the last request stay until those of the new one come. */
    @observable private readonly measured = observable.map<string, Measured>({}, {deep: false});
    /** The request whose results are taken */
    private request: {id: number; wish: Wish; received: Set<string>; infos: Map<number, LightCurveImageInfo>} | undefined;
    @observable private measuredKey: string | undefined = undefined;
    @observable private subject: string | undefined = undefined;
    private hasChosenCoordinate: boolean;
    /** The region that was active last. The curve keeps it while the user looks at another image that has no active region. */
    @observable.ref private lastActive: {region: RegionStore; owner: FrameStore} | undefined = undefined;

    constructor(
        readonly id: number,
        readonly color: string,
        settings?: Partial<Pick<LightCurve, "regionId" | "method" | "statistic" | "coordinate" | "fitRadius" | "isBackgroundFitted">>
    ) {
        this.hasChosenCoordinate = settings?.coordinate !== undefined;
        Object.assign(this, settings);
        makeObservable(this);
    }

    @action set(settings: Partial<Pick<LightCurve, "regionId" | "method" | "statistic" | "coordinate" | "fitRadius" | "isBackgroundFitted">>) {
        this.hasChosenCoordinate ||= settings.coordinate !== undefined;
        Object.assign(this, settings);
    }

    /** A new curve takes the polarization on the screen by its name, so it stays the same when another image becomes active. */
    private takeFirstPolarization() {
        if (!this.hasChosenCoordinate && AppStore.Instance.activeFrame?.hasStokes) {
            this.set({coordinate: this.effectiveCoordinate});
        }
    }

    /** The region that is measured, in the pixels of `owner` */
    @computed get region(): {region: RegionStore; owner: FrameStore} | undefined {
        const {activeFrame, frames} = AppStore.Instance;
        if (!activeFrame) {
            return undefined;
        }
        if (this.regionId !== RegionId.ACTIVE) {
            // No two regions of the session have the same number, also in different images.
            const frame = [activeFrame, ...frames].find(({regionSet}) => regionSet?.regions.some(({regionId}) => regionId === this.regionId));
            const region = frame?.getRegion(this.regionId);
            return region && isMeasurable(region) ? {region, owner: frame!.spatialReference ?? frame!} : undefined;
        }
        const region = activeFrame.regionSet?.focusedRegion;
        // An image without an active region has the one of the cursor.
        if (region && region.regionId !== RegionId.CURSOR) {
            return isMeasurable(region) ? {region, owner: activeFrame.spatialReference ?? activeFrame} : undefined;
        }
        const {lastActive} = this;
        const isElsewhere = lastActive && lastActive.owner.regionSet !== activeFrame.regionSet && frames.includes(lastActive.owner);
        return isElsewhere && lastActive.owner.regionSet.regions.includes(lastActive.region) ? lastActive : undefined;
    }

    get regionName(): string {
        return this.region?.region.nameString ?? "No region";
    }

    /** The polarizations that the user can choose. Undefined if no image has any */
    @computed get polarizationOptions(): {value: string; label: string}[] | undefined {
        const {activeFrame} = AppStore.Instance;
        const measuredFrames = new Set(TimeSeriesStore.Instance.measurableElements.map(({frame}) => frame));
        return [...(activeFrame ? [activeFrame] : []), ...measuredFrames].find(({hasStokes}) => hasStokes)?.coordinateOptionsZ;
    }

    /** Such as "Stokes I". Empty for images without polarizations */
    @computed get polarizationName(): string {
        if (!this.polarizationOptions) {
            return "";
        }
        const name = this.effectiveCoordinate === "z" ? "I" : this.effectiveCoordinate.slice(0, -1);
        return POLARIZATION_LABELS.get(name) ?? name;
    }

    /** The unit of a computed polarization that has not that of the image */
    private get ownUnit(): string | undefined {
        const name = this.effectiveCoordinate.slice(0, -1);
        const isMeant = (polarization: Polarizations) => FULL_POLARIZATIONS.get(polarization) === name;
        return isMeant(Polarizations.Pangle) ? "degree" : isMeant(Polarizations.PFtotal) || isMeant(Polarizations.PFlinear) ? "%" : undefined;
    }

    private get effectiveCoordinate(): string {
        const polarization = AppStore.Instance.activeFrame?.requiredPolarization;
        return this.coordinate !== "z" || polarization === undefined ? this.coordinate : `${FULL_POLARIZATIONS.get(polarization) ?? ""}z`;
    }

    get name(): string {
        const method = this.method === LightCurveMethod.PointSource ? "Point source" : LIGHT_CURVE_STATISTICS.find(({value}) => value === this.statistic)?.label;
        return [this.regionName, method, this.polarizationName].filter(part => part).join(", ");
    }

    /** What the backend has to calculate, or why it cannot */
    @computed get wish(): Wish | string {
        const elements = TimeSeriesStore.Instance.measurableElements;
        if (!elements.length) {
            return "Open an image with a time axis, or add images to the time series in the Animator.";
        }
        if (!this.region) {
            return this.regionId === RegionId.ACTIVE ? "Select a region." : "The region does not exist any more.";
        }
        const {region, owner} = this.region;
        if (!region.isValid || region.isCreating) {
            return "The region is not finished.";
        }
        const images: ImageOfRequest[] = [];
        const keys: string[] = [];
        for (const frame of new Set(elements.map(element => element.frame))) {
            const stokes = stokesOfName(frame, this.effectiveCoordinate);
            // The image has no points then. `samples` says why.
            if (stokes === undefined) {
                continue;
            }
            const {timeAxis} = frame;
            const positions = Array.from(frame.axisPlaces.required, ([axis, index]) => ({axis, index})).filter(({axis}) => axis !== timeAxis?.axis);
            const times = timeAxis && {axis: timeAxis.axis, bounds: {min: 0, max: timeAxis.times.length - 1}};
            const channel = timeAxis?.isChannelAxis ? 0 : frame.requiredChannel;
            images.push({frame, message: {plane: {fileId: frame.frameInfo.fileId, channel, stokes: stokesSelectionOf(frame, stokes)}, positions, ...(times ? {times} : {})}});
            keys.push(JSON.stringify([frame.id, channel, stokes, positions, times, frame.masks]));
        }
        if (!images.length) {
            return "No image has this polarization.";
        }
        const shape = regionShapeMessageOf(region, owner);
        const method = this.method === LightCurveMethod.PointSource ? {pointSource: {fitRadius: this.fitRadius, isBackgroundFitted: this.isBackgroundFitted}} : {statistics: {}};
        const subject = JSON.stringify([region.regionId, this.method, this.effectiveCoordinate]);
        return {key: JSON.stringify([keys, shape, method]), subject, owner, images, message: {images: images.map(({message}) => message), region: shape, ...method}};
    }

    /** Whether the backend has the images of the wish. It has none while the connection is lost. */
    @computed get isAvailable(): boolean {
        const {wish} = this;
        return typeof wish === "string" || (BackendService.Instance.connectionStatus === ConnectionStatus.ACTIVE && [wish.owner, ...wish.images.map(({frame}) => frame)].every(frame => AppStore.Instance.isImageAvailable(frame)));
    }

    /** Whether `update` would ask the backend now */
    get isUpdateNeeded(): boolean {
        const {wish} = this;
        return typeof wish !== "string" && this.isAvailable && this.measuredKey !== wish.key;
    }

    /** Measures again if it has points of an image whose pixels are others now. */
    @action forget(frame: FrameStore) {
        const {wish} = this;
        if (typeof wish !== "string" && wish.images.some(image => image.frame === frame)) {
            this.cancel();
            this.measuredKey = undefined;
        }
    }

    /** Asks the backend for the points if it was not asked for the same before. A calculation that is not needed any more is stopped. */
    @action update() {
        this.takeFirstPolarization();
        const {wish} = this;
        if (typeof wish === "string") {
            this.cancel();
            this.measured.clear();
            this.measuredKey = undefined;
            this.error = wish;
            return;
        }
        if (this.regionId === RegionId.ACTIVE) {
            this.lastActive = this.region;
        }
        if (!this.isUpdateNeeded) {
            return;
        }
        this.cancel();
        if (this.subject !== wish.subject) {
            this.subject = wish.subject;
            this.measured.clear();
        }
        this.error = undefined;
        this.measuredKey = wish.key;
        let sent: ReturnType<BackendService["requestLightCurve"]>;
        try {
            sent = BackendService.Instance.requestLightCurve(wish.message);
        } catch (error) {
            this.fail(error);
            return;
        }
        const request = {id: sent.requestId, wish, received: new Set<string>(), infos: new Map<number, LightCurveImageInfo>()};
        this.request = request;
        this.progress = 0;
        sent.answer.then(
            () => this.request === request && this.finish(request.received),
            error => this.request === request && this.fail(error)
        );
    }

    /** Stops the calculation. What was measured stays, but it is measured again when it is needed. */
    @action cancel() {
        if (this.request) {
            BackendService.Instance.cancelRequest(this.request.id);
            this.request = undefined;
            this.measuredKey = undefined;
        }
        this.progress = undefined;
    }

    @action handleInfo(requestId: number, info: LightCurveImageInfo) {
        const {request} = this;
        const image = request?.wish.images[info.image ?? 0];
        if (request?.id !== requestId || !image) {
            return;
        }
        request.infos.set(info.image ?? 0, info);
        if (info.outcome?.code) {
            const lastTime = image.message.times?.bounds?.max ?? 0;
            for (let timeIndex = 0; timeIndex <= lastTime; timeIndex++) {
                this.receive(request.received, keyOfElement({frame: image.frame, timeIndex}), {info, problem: info.outcome.message || "The image could not be measured", key: request.wish.key});
            }
        }
    }

    @action handlePoints(requestId: number, {image: index, points}: CARTA.LightCurvePoints.$Properties) {
        const {request} = this;
        const image = request?.wish.images[index ?? 0];
        if (request?.id !== requestId || !image) {
            return;
        }
        for (const point of points ?? []) {
            const problem = point.outcome?.code ? point.outcome.message || "It could not be measured" : undefined;
            this.receive(request.received, keyOfElement({frame: image.frame, timeIndex: point.timeIndex ?? 0}), {info: request.infos.get(index ?? 0), point, problem, key: request.wish.key});
        }
    }

    @action handleProgress(requestId: number, progress: number) {
        if (this.request?.id === requestId) {
            this.progress = progress;
        }
    }

    private receive(received: Set<string>, key: string, measured: Measured) {
        received.add(key);
        this.measured.set(key, measured);
    }

    @action private finish(received: Set<string>) {
        for (const key of Array.from(this.measured.keys())) {
            if (!received.has(key)) {
                this.measured.delete(key);
            }
        }
        this.request = undefined;
        this.progress = undefined;
    }

    private fail(error: unknown) {
        runInAction(() => {
            this.request = undefined;
            this.progress = undefined;
            // An image was closed, or the connection is lost. The points stay, and the rest is measured when that is possible again.
            if (IsCancelledRequest(error) || !this.isAvailable) {
                this.measuredKey = undefined;
                return;
            }
            this.measured.clear();
            this.error = error instanceof Error ? error.message : `${error}`;
        });
    }

    /** The measurements in the order of the time slider */
    @computed get samples(): LightCurveSample[] {
        const {effectiveCoordinate, ownUnit, measuredKey, wish, subject} = this;
        // After a change of the method, the old points would have the new name until the curve is measured again.
        const isOther = typeof wish !== "string" && wish.subject !== subject;
        const framesWithout = new Set(Array.from(new Set(TimeSeriesStore.Instance.measurableElements.map(({frame}) => frame))).filter(frame => stokesOfName(frame, effectiveCoordinate) === undefined));
        return TimeSeriesStore.Instance.measurableElements.map(element => {
            const {info, point, problem, key} = (isOther ? undefined : this.measured.get(keyOfElement(element))) ?? {};
            const sample = {element, info, point, unit: "", ...(key !== undefined && key !== measuredKey ? {isOutdated: true} : {})};
            if (problem || !point) {
                return {...sample, problem: problem ?? (framesWithout.has(element.frame) ? "The image does not have this polarization" : undefined)};
            }
            if (point.pointSource) {
                const {flux, fluxError, peak, peakError} = point.pointSource;
                if (flux != null) {
                    return {...sample, value: flux, error: fluxError ?? undefined, unit: "Jy"};
                }
                const scaled = withoutJanskyPrefix(1, info?.imageUnit ?? "");
                return {...sample, value: (peak ?? NaN) * scaled.value, error: peakError == null ? undefined : peakError * scaled.value, unit: scaled.unit};
            }
            const statistics = point.statistics ? basicValuesOf(point.statistics as CARTA.BasicStatistics) : undefined;
            const value = statistics && basicStatistic(this.statistic, statistics, ownUnit === "degree");
            if (value === undefined || !isFinite(value)) {
                const problem = this.statistic === CARTA.StatsType.FluxDensity && statistics?.validPixelCount ? "The image has no unit of a flux density" : "No pixel of the region has a value";
                return {...sample, statistics, problem};
            }
            const unit = this.statistic === CARTA.StatsType.FluxDensity || ownUnit === undefined ? this.unitOf(info) : ownUnit;
            return {...sample, statistics, ...withoutJanskyPrefix(value, unit)};
        });
    }

    private unitOf(info: LightCurveImageInfo | undefined): string {
        return (this.statistic === CARTA.StatsType.FluxDensity ? info?.fluxUnit : info?.imageUnit) ?? "";
    }
}

/** Whether a region has an inside, or is a point */
export function isMeasurable(region: RegionStore): boolean {
    return !region.isTemporary && region.regionId > 0 && (region.isClosedRegion || region.regionType === CARTA.RegionType.POINT);
}

/** Returns the number of a polarization such as "Iz" in an image. An image without polarizations counts as Stokes I. Undefined if the image has not got it. */
function stokesOfName(frame: FrameStore, coordinate: string): number | undefined {
    if (!frame.hasStokes) {
        return coordinate === "z" || coordinate === "Iz" ? 0 : undefined;
    }
    const name = coordinate === "z" ? "I" : coordinate.slice(0, -1);
    const index = frame.polarizations.findIndex(polarization => FULL_POLARIZATIONS.get(polarization) === name);
    if (index === -1) {
        return undefined;
    }
    return index < frame.frameInfo.fileInfoExtended.stokes ? index : frame.polarizations[index];
}
