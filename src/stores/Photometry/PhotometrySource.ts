import {CARTA} from "carta-protobuf";
import {isEqual} from "lodash";
import {action, computed, makeObservable, observable, runInAction} from "mobx";

import {ConnectionStatus, RegionId} from "enums";
import {FULL_POLARIZATIONS, POLARIZATION_LABELS} from "models";
import {BackendService, IsCancelledRequest} from "services";
import {AppStore, TimeSeriesStore} from "stores";
import {type FrameStore, type RegionStore} from "stores/Frame";

import {
    type ApertureBackground,
    type ApertureSettings,
    AUTOMATIC_METHOD,
    calculationOf,
    canFitPosition,
    DEFAULT_BACKGROUND_RING,
    DEFAULT_FIT_RADIUS,
    DEFAULT_NOISE_RING,
    hasErrors,
    haveBeams,
    type ImageOfRequest,
    isMeasurable,
    keyOfElement,
    type LightCurveImageInfo,
    type LightCurvePosition,
    type Measurement,
    METHOD_LABELS,
    type NoiseRing,
    PhotometryMethod,
    PhotometryReceiver,
    type PhotometrySample,
    REGION_STATISTICS,
    type RegionOfImage,
    sampleOf
} from "./measurement";

interface Measured extends Measurement {
    /** The key of the wish that it answers */
    key: string;
}

interface Wish {
    /** The same text means the same result. */
    key: string;
    /** What the measurement is about. Points of another subject are not shown any more. */
    subject: string;
    /** The images whose pixels the regions are in */
    owners: FrameStore[];
    images: ImageOfRequest[];
    message: CARTA.LightCurveCalculation.$Properties;
}

/** How a source is measured */
export type SourceSettings = Pick<
    PhotometrySource,
    | "regionId"
    | "chosenMethod"
    | "statistic"
    | "coordinate"
    | "fitRadius"
    | "noiseRing"
    | "nearbyRegionIds"
    | "isBackgroundFitted"
    | "isPositionFitted"
    | "chosenBackground"
    | "backgroundRegionId"
    | "backgroundRing"
    | "backgroundStatistic"
    | "gain"
>;

/** One source: a region, a way to measure it, and a polarization, over the times that the time slider goes through, or in the active image. */
export class PhotometrySource {
    @observable regionId: number = RegionId.ACTIVE;
    @observable chosenMethod: PhotometryMethod | typeof AUTOMATIC_METHOD = AUTOMATIC_METHOD;
    @observable statistic: CARTA.StatsType = CARTA.StatsType.Mean;
    /** Such as "Iz". "z" is the one that the active image shows */
    @observable coordinate: string = "z";
    @observable fitRadius: number = DEFAULT_FIT_RADIUS;
    @observable.ref noiseRing: NoiseRing = DEFAULT_NOISE_RING;
    /** What is near the source and does not belong to it. The source is never one of these regions, also if one of them is active. */
    @observable.ref nearbyRegionIds: readonly number[] = [];
    @observable isBackgroundFitted: boolean = false;
    /** Whether the position of the source is looked for in the region. If not, it is the center of the region. */
    @observable isPositionFitted: boolean = true;
    /** The background of an aperture. Undefined for the usual one: a ring if an image has no beam, and none if all have one */
    @observable chosenBackground: ApertureBackground | undefined = undefined;
    @observable backgroundRegionId: number | undefined = undefined;
    @observable.ref backgroundRing: NoiseRing = DEFAULT_BACKGROUND_RING;
    @observable backgroundStatistic: CARTA.BackgroundStatistic = CARTA.BackgroundStatistic.BACKGROUND_MEDIAN;
    /** Electrons for one unit of the image. Undefined if it is not known */
    @observable gain: number | undefined = undefined;
    /** The position that the backend found. Undefined if it did not look for one */
    @observable.ref position: LightCurvePosition | undefined = undefined;
    /** Undefined while no calculation runs */
    @observable progress: number | undefined = undefined;
    /** Why nothing is measured, for the user */
    @observable error: string | undefined = undefined;

    /** By `keyOfElement`. The points of the last request stay until those of the new one come. */
    @observable private readonly measured = observable.map<string, Measured>({}, {deep: false});
    /** The request whose results are taken */
    private request: {id: number; received: Set<string>; receiver: PhotometryReceiver} | undefined;
    @observable private measuredKey: string | undefined = undefined;
    @observable private subject: string | undefined = undefined;
    private hasChosenCoordinate: boolean;
    /**
     * The regions that were active, the last one first. The source keeps the last one while the user looks at another image that has no active
     * region, and goes back to the one before when the last one is chosen as a nearby region.
     */
    @observable.ref private activeRegions: readonly RegionOfImage[] = [];

    constructor(
        readonly id: number,
        readonly color: string,
        settings?: Partial<SourceSettings>
    ) {
        this.hasChosenCoordinate = settings?.coordinate !== undefined;
        Object.assign(this, settings);
        makeObservable(this);
    }

    get settings(): SourceSettings {
        const {regionId, chosenMethod, statistic, coordinate, fitRadius, noiseRing, nearbyRegionIds, isBackgroundFitted, isPositionFitted} = this;
        const {chosenBackground, backgroundRegionId, backgroundRing, backgroundStatistic, gain} = this;
        const ofAperture = {chosenBackground, backgroundRegionId, backgroundRing, backgroundStatistic, gain};
        return {regionId, chosenMethod, statistic, coordinate, fitRadius, noiseRing, nearbyRegionIds, isBackgroundFitted, isPositionFitted, ...ofAperture};
    }

    private get haveAllBeams(): boolean {
        return haveBeams(TimeSeriesStore.Instance.measuredElements);
    }

    /** What the automatic method is for the images now */
    @computed get automaticMethod(): PhotometryMethod.PointSource | PhotometryMethod.Aperture {
        return this.haveAllBeams ? PhotometryMethod.PointSource : PhotometryMethod.Aperture;
    }

    /** How the source is measured */
    get method(): PhotometryMethod {
        return this.chosenMethod === AUTOMATIC_METHOD ? this.automaticMethod : this.chosenMethod;
    }

    /** The background of an aperture. The images of an interferometer have none by default, because a ring in a negative bowl would add brightness. */
    @computed get background(): ApertureBackground {
        return this.chosenBackground ?? (this.haveAllBeams ? "none" : "ring");
    }

    /** The background that the user drew. Undefined without one, or if it does not exist any more */
    @computed get backgroundRegion(): RegionOfImage | undefined {
        const isUsed = this.method === PhotometryMethod.Aperture && this.background === "region" && this.backgroundRegionId !== undefined && this.backgroundRegionId !== this.regionId;
        const found = isUsed ? this.findRegion(this.backgroundRegionId!) : undefined;
        return found && canFitPosition(found.region) ? found : undefined;
    }

    /** Undefined for the other methods */
    @computed get aperture(): ApertureSettings | undefined {
        if (this.method !== PhotometryMethod.Aperture) {
            return undefined;
        }
        const ring = isEqual(this.backgroundRing, DEFAULT_BACKGROUND_RING) ? undefined : this.backgroundRing;
        return {ring, region: this.backgroundRegion, statistic: this.backgroundStatistic, isSubtracted: this.background !== "none", gain: this.gain};
    }

    /** Whether the level of the background is measured */
    get hasLevel(): boolean {
        return this.method === PhotometryMethod.Aperture || (this.method === PhotometryMethod.PointSource && this.isBackgroundFitted);
    }

    @action set(settings: Partial<SourceSettings>) {
        this.hasChosenCoordinate ||= settings.coordinate !== undefined;
        Object.assign(this, settings);
    }

    /** A new source takes the polarization on the screen by its name, so it stays the same when another image becomes active. */
    private takeFirstPolarization() {
        if (!this.hasChosenCoordinate && AppStore.Instance.activeFrame?.hasStokes) {
            this.set({coordinate: this.effectiveCoordinate});
        }
    }

    private findRegion(id: number): RegionOfImage | undefined {
        const {activeFrame, frames} = AppStore.Instance;
        // No two regions of the session have the same number, also in different images.
        const frame = [activeFrame, ...frames].find(candidate => candidate?.regionSet?.regions.some(({regionId}) => regionId === id));
        const region = frame?.getRegion(id);
        return region && isMeasurable(region) ? {region, owner: frame!.spatialReference ?? frame!} : undefined;
    }

    /** The regions of `nearbyRegionIds` that exist */
    @computed get nearbyRegions(): RegionOfImage[] {
        return this.nearbyRegionIds.flatMap(id => (id === this.regionId ? [] : (this.findRegion(id) ?? [])));
    }

    /** Whether a region belongs to the settings of the source, and so is not the source */
    private isBeside({regionId}: RegionStore): boolean {
        return [...this.nearbyRegions, this.backgroundRegion].some(other => other?.region.regionId === regionId);
    }

    /** Those of `activeRegions` that can still be measured */
    @computed private get earlierRegions(): RegionOfImage[] {
        const {frames} = AppStore.Instance;
        const isUsed = ({region, owner}: RegionOfImage) => frames.includes(owner) && owner.regionSet.regions.includes(region) && !this.isBeside(region);
        return this.activeRegions.filter(isUsed);
    }

    /** Whether the source has a region to go back to when the active one is chosen as a nearby region */
    get hasEarlierRegion(): boolean {
        return this.regionId === RegionId.ACTIVE && this.earlierRegions.some(({region}) => region !== this.region?.region);
    }

    /** The region that is measured, in the pixels of `owner` */
    @computed get region(): RegionOfImage | undefined {
        const {activeFrame} = AppStore.Instance;
        if (!activeFrame) {
            return undefined;
        }
        if (this.regionId !== RegionId.ACTIVE) {
            return this.findRegion(this.regionId);
        }
        const region = activeFrame.regionSet?.focusedRegion;
        // An image without an active region has the one of the cursor.
        if (region && region.regionId !== RegionId.CURSOR && !this.isBeside(region)) {
            return isMeasurable(region) ? {region, owner: activeFrame.spatialReference ?? activeFrame} : undefined;
        }
        const [last] = this.earlierRegions;
        const isElsewhere = last && last.owner.regionSet !== activeFrame.regionSet;
        return isElsewhere || (region && this.isBeside(region)) ? last : undefined;
    }

    /** Whether the user chose a region that does not exist any more */
    get isRegionLost(): boolean {
        return this.regionId !== RegionId.ACTIVE && !this.findRegion(this.regionId);
    }

    /** Whether the user can choose how the position is found */
    get hasPositionChoice(): boolean {
        return hasErrors(this.method) && (!this.region || canFitPosition(this.region.region));
    }

    get regionName(): string {
        return this.region?.region.nameString ?? "No region";
    }

    /** The polarizations that the user can choose. Undefined if no image has any */
    @computed get polarizationOptions(): {value: string; label: string}[] | undefined {
        const {activeFrame} = AppStore.Instance;
        const measuredFrames = new Set(TimeSeriesStore.Instance.measuredElements.map(({frame}) => frame));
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

    /** Whether the polarization can be negative, such as Stokes V. Then a negative value can be a detection. */
    get isSigned(): boolean {
        return /^(Stokes )?[QUV]$/.test(this.polarizationName) || /^[QUV]z$/.test(this.coordinate);
    }

    private get effectiveCoordinate(): string {
        const polarization = AppStore.Instance.activeFrame?.requiredPolarization;
        return this.coordinate !== "z" || polarization === undefined ? this.coordinate : `${FULL_POLARIZATIONS.get(polarization) ?? ""}z`;
    }

    /** The region, the method and the polarization. The last one is empty for images without polarizations. */
    get nameParts(): string[] {
        const method = this.method !== PhotometryMethod.Statistics ? METHOD_LABELS[this.method] : REGION_STATISTICS.find(({value}) => value === this.statistic)?.label;
        return [this.regionName, method ?? "", this.polarizationName];
    }

    get name(): string {
        return this.nameParts.filter(part => part).join(", ");
    }

    /** What the backend has to calculate, or why it cannot */
    @computed get wish(): Wish | string {
        const elements = TimeSeriesStore.Instance.measuredElements;
        if (!elements.length) {
            return "Open an image.";
        }
        if (!this.region) {
            return this.regionId === RegionId.ACTIVE ? "Select a region." : "The region does not exist any more.";
        }
        const {region, owner} = this.region;
        if (!region.isValid || region.isCreating) {
            return "The region is not finished.";
        }
        const {aperture} = this;
        if (aperture && this.background === "region" && !aperture.region) {
            return "Choose the region of the background in the settings.";
        }
        if (aperture?.region && (!aperture.region.region.isValid || aperture.region.region.isCreating)) {
            return "The region of the background is not finished.";
        }
        const nearbyRegions = this.nearbyRegions.filter(nearby => nearby.region.isValid && !nearby.region.isCreating);
        const {images, message, key} = calculationOf(elements, {
            region,
            owner,
            coordinate: this.effectiveCoordinate,
            method: this.method,
            fitRadius: this.fitRadius,
            noiseRing: this.noiseRing,
            nearbyRegions,
            isBackgroundFitted: this.isBackgroundFitted,
            isPositionFitted: this.isPositionFitted,
            aperture
        });
        if (!images.length) {
            return "No image has this polarization.";
        }
        const subject = JSON.stringify([region.regionId, this.method, this.effectiveCoordinate]);
        return {key, subject, owners: [owner, ...nearbyRegions.map(nearby => nearby.owner), ...(aperture?.region ? [aperture.region.owner] : [])], images, message};
    }

    /** Whether the backend has the images of the wish. It has none while the connection is lost. */
    @computed get isAvailable(): boolean {
        const {wish} = this;
        return typeof wish === "string" || (BackendService.Instance.connectionStatus === ConnectionStatus.ACTIVE && [...wish.owners, ...wish.images.map(({frame}) => frame)].every(frame => AppStore.Instance.isImageAvailable(frame)));
    }

    /** Whether `update` would ask the backend now */
    get isUpdateNeeded(): boolean {
        const {wish} = this;
        return typeof wish !== "string" && this.isAvailable && this.measuredKey !== wish.key;
    }

    private rememberActive() {
        const {region, activeRegions} = this;
        if (region && region.region !== activeRegions[0]?.region) {
            this.activeRegions = [region, ...activeRegions.filter(active => active.region !== region.region && active.owner.regionSet?.regions.includes(active.region))];
        } else if (!region && !this.nearbyRegions.length && !this.backgroundRegion) {
            this.activeRegions = [];
        }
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
            this.position = undefined;
            this.measuredKey = undefined;
            this.error = wish;
            return;
        }
        if (this.regionId === RegionId.ACTIVE) {
            this.rememberActive();
        }
        if (!this.isUpdateNeeded) {
            return;
        }
        this.cancel();
        if (this.subject !== wish.subject) {
            this.subject = wish.subject;
            this.measured.clear();
            this.position = undefined;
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
        const received = new Set<string>();
        const receiver = new PhotometryReceiver(wish.images, (key, measurement) => {
            received.add(key);
            this.measured.set(key, {...measurement, key: wish.key});
        });
        const request = {id: sent.requestId, received, receiver};
        this.request = request;
        if (!(wish.message.pointSource ?? wish.message.aperture)?.isPositionFitted) {
            this.position = undefined;
        }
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

    @action handlePosition(requestId: number, position: LightCurvePosition) {
        if (this.request?.id === requestId) {
            this.position = position;
        }
    }

    @action handleInfo(requestId: number, info: LightCurveImageInfo) {
        if (this.request?.id === requestId) {
            this.request.receiver.handleInfo(info);
        }
    }

    @action handlePoints(requestId: number, points: CARTA.LightCurvePoints.$Properties) {
        if (this.request?.id === requestId) {
            this.request.receiver.handlePoints(points);
        }
    }

    @action handleProgress(requestId: number, progress: number) {
        if (this.request?.id === requestId) {
            this.progress = progress;
        }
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
    @computed get samples(): PhotometrySample[] {
        const {effectiveCoordinate: coordinate, statistic, measuredKey, wish, subject} = this;
        // After a change of the method, the old points would have the new name until the source is measured again.
        const isOther = typeof wish !== "string" && wish.subject !== subject;
        return TimeSeriesStore.Instance.measuredElements.map(element => {
            const measured = isOther ? undefined : this.measured.get(keyOfElement(element));
            const sample = sampleOf(element, measured, {coordinate, statistic});
            return measured && measured.key !== measuredKey ? {...sample, isOutdated: true} : sample;
        });
    }
}
