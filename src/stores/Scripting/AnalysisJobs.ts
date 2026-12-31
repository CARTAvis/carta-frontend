import {CARTA} from "carta-protobuf";
import {comparer, makeObservable, observable, reaction, runInAction} from "mobx";
import {type Subscription} from "rxjs";

import {ConnectionStatus, Polarizations, RegionId} from "enums";
import {COMPUTED_POLARIZATIONS, FULL_POLARIZATIONS} from "models/PolarizationDefinition/PolarizationDefinition";
import {type AppStore} from "stores";
import {type FrameStore, type RegionStore} from "stores/Frame";
import {type ProcessedSpectralProfile, ProtobufProcessing} from "utilities/Processed/Processed";
import {pixelToFluxDensityUnit} from "utilities/units/units";

import {ScriptingError, type ScriptingErrorCode, ScriptingJob} from "./ScriptingJob";

/** What an analysis job asks the backend for, on top of what the widgets ask for. */
export interface AnalysisNeed {
    fileId: number;
    regionId: number;
    /** The Stokes coordinate, such as "Iz", or "z" for an image without a Stokes axis. */
    coordinate: string;
    /** The statistics of a statistics or spectral profile job. */
    statsTypes: CARTA.StatsType[];
    /** The width of a line, in pixels, for a spatial profile job. */
    width?: number;
    /** The bins of a histogram job. */
    histogram?: HistogramNeed;
}

/** The bins of a histogram job. */
export interface HistogramNeed {
    /** The number of bins, or null for the number that the backend chooses. */
    numBins: number | null;
    /** The range of the bins, or null for the range of the data. */
    bounds: {min: number; max: number} | null;
}

/** The kinds of backend requirements that analysis jobs add to. */
export type AnalysisNeedKind = "stats" | "spectral" | "spatial" | "histogram";

/** Adds and removes the needs of analysis jobs. `ScriptingStore` merges them into the backend requirements. */
export interface AnalysisNeedHost {
    /** Returns whether the requirements already covered the need. */
    addNeed(kind: AnalysisNeedKind, need: AnalysisNeed): boolean;
    removeNeed(kind: AnalysisNeedKind, need: AnalysisNeed): void;
}

/** Returns the histogram config that the backend gets for `need`. */
export function histogramConfigOf(need: AnalysisNeed): CARTA.HistogramConfig.$Properties {
    const numBins = need.histogram?.numBins ?? null;
    const bounds = need.histogram?.bounds ?? null;
    // Channel -1 is the channel that the image shows.
    return {coordinate: need.coordinate, channel: -1, fixedNumBins: numBins !== null, numBins: numBins ?? -1, fixedBounds: bounds !== null, bounds: bounds ?? {min: 0, max: 0}};
}

/**
 * Returns whether a histogram config asks for the same histogram as `need`.
 *
 * @param isFromBackend - whether the config came back with the data. The backend does not send the
 * coordinate back as it was asked for, so the Stokes parameter is then checked on the data instead.
 */
export function isSameHistogram(config: CARTA.HistogramConfig.$Properties | null | undefined, need: AnalysisNeed, isFromBackend = false): boolean {
    const wanted = histogramConfigOf(need);
    if (!config || (!isFromBackend && config.coordinate !== wanted.coordinate) || !!config.fixedNumBins !== wanted.fixedNumBins || !!config.fixedBounds !== wanted.fixedBounds) {
        return false;
    }
    if (wanted.fixedNumBins && config.numBins !== wanted.numBins) {
        return false;
    }
    return !wanted.fixedBounds || (config.bounds?.min === wanted.bounds?.min && config.bounds?.max === wanted.bounds?.max);
}

/** The statistics that a statistics job returns. The positions (Blc, Trc, MinPos, MaxPos) are left out: the backend sends only one number for each. */
export const SCRIPTING_STATS_TYPES: CARTA.StatsType[] = [
    CARTA.StatsType.NumPixels,
    CARTA.StatsType.NanCount,
    CARTA.StatsType.Sum,
    CARTA.StatsType.FluxDensity,
    CARTA.StatsType.Mean,
    CARTA.StatsType.RMS,
    CARTA.StatsType.Sigma,
    CARTA.StatsType.SumSq,
    CARTA.StatsType.Min,
    CARTA.StatsType.Max,
    CARTA.StatsType.Extrema
];

/** The statistics that a spectral profile of a closed region can show. */
const PROFILE_STATS_TYPES: CARTA.StatsType[] = SCRIPTING_STATS_TYPES.filter(type => type !== CARTA.StatsType.NanCount);

/** Returns a number, or null for NaN and infinity. JSON has no NaN. */
function finiteOrNull(value: number | null | undefined): number | null {
    return typeof value === "number" && Number.isFinite(value) ? value : null;
}

/** Returns a spectral value, or null for a channel that AST cannot convert. AST marks it with a finite number near -1.8e308. */
function spectralValueOrNull(value: number | null | undefined): number | null {
    const finite = finiteOrNull(value);
    return finite !== null && Math.abs(finite) >= 1e300 ? null : finite;
}

/** The Stokes parameter of an analysis job. */
interface StokesChoice {
    coordinate: string;
    /** The name of the Stokes parameter, such as "I" or "Ptotal". It is null when the image has no Stokes axis. */
    name: string | null;
    /** The `stokes` value that the backend sends with the data. It is undefined when the image has no Stokes axis. */
    backendStokes?: number;
    polarization?: number;
}

/**
 * Returns the Stokes coordinate for the Stokes parameter `name`. The default is the Stokes parameter
 * that the image shows.
 *
 * @throws A `ScriptingError` when the image does not have the Stokes parameter.
 */
export function stokesChoiceOf(frame: FrameStore, name: string | undefined): StokesChoice {
    if (!frame.hasStokes) {
        // An axis with one Stokes parameter still names it
        const onlyPolarization = frame.polarizations[0];
        const onlyName = onlyPolarization === undefined ? undefined : FULL_POLARIZATIONS.get(onlyPolarization);
        if (name !== undefined && name !== null && name !== onlyName) {
            throw new ScriptingError("invalid_settings", `Image ${frame.frameInfo.fileId} has no ${onlyName ? `Stokes ${name}` : "Stokes axis"}`);
        }
        return {coordinate: "z", name: onlyName ?? null, polarization: onlyPolarization};
    }
    const polarization = name === undefined || name === null ? frame.requiredPolarization : Array.from(FULL_POLARIZATIONS.entries()).find(([, value]) => value === name)?.[0];
    if (polarization === undefined && (name === undefined || name === null)) {
        // The headers do not tell the Stokes parameters. "z" is the one that the image shows.
        return {coordinate: "z", name: null};
    }
    const polarizationName = polarization === undefined ? undefined : FULL_POLARIZATIONS.get(polarization);
    if (polarization === undefined || !polarizationName || !frame.polarizations.includes(polarization)) {
        throw new ScriptingError("invalid_settings", `Image ${frame.frameInfo.fileId} has no Stokes ${name}`);
    }
    const backendStokes = COMPUTED_POLARIZATIONS.has(polarization) ? polarization : frame.polarizations.indexOf(polarization);
    return {coordinate: `${polarizationName}z`, name: polarizationName, backendStokes, polarization};
}

/** Returns the unit of a statistic, as the Statistics widget shows it. */
export function statisticUnitOf(frame: FrameStore, polarization: number | undefined, type: CARTA.StatsType): string {
    if (type === CARTA.StatsType.NumPixels || type === CARTA.StatsType.NanCount) {
        return "pixel(s)";
    }
    if (!frame.headerUnit) {
        return "";
    }
    const unit = polarization === Polarizations.PFtotal || polarization === Polarizations.PFlinear ? "%" : polarization === Polarizations.Pangle ? "degree" : frame.headerUnit;
    if (type === CARTA.StatsType.SumSq) {
        return `(${unit})^2`;
    }
    if (type === CARTA.StatsType.FluxDensity) {
        return pixelToFluxDensityUnit(unit);
    }
    return unit;
}

/** Returns the open image with the file ID `fileId`, or throws a `ScriptingError`. */
export function openFrameOf(appStore: AppStore, fileId: number): FrameStore {
    if (appStore.isLoadingWorkspace) {
        throw new ScriptingError("workspace_loading", "A workspace is loading");
    }
    const frame = appStore.frames.find(f => f.frameInfo.fileId === fileId);
    if (!frame) {
        throw new ScriptingError("image_not_open", `No image with the file ID ${fileId} is open`);
    }
    return frame;
}

/** Returns whether the backend can make statistics, profiles and moments of a region. It refuses annotations, also the closed ones such as a text, and does not know a region with a temporary ID. */
export function isAnalysisRegion(region: Pick<RegionStore, "isClosedRegion" | "isAnnotation" | "isTemporary"> | undefined): boolean {
    return !!region?.isClosedRegion && !region.isAnnotation && !region.isTemporary;
}

/** The settings of a statistics job. */
export interface RegionStatisticsSettings {
    /** The channel. It must be the channel that the image shows, because the backend computes the statistics of that channel. */
    channel?: number;
    /** The Stokes parameter, such as "I" or "Ptotal". The default is the one that the image shows. */
    stokes?: string;
}

/** What a statistics job returns. */
export interface RegionStatisticsResult {
    fileId: number;
    regionId: number;
    channel: number;
    stokes: string | null;
    /** The statistics by their backend names, such as "Mean" and "Sigma". NaN is null. */
    values: Record<string, number | null>;
    /** The unit of each statistic. */
    units: Record<string, string>;
}

/** A job that gets the statistics of a region, or of the whole image (region -1), in one channel. */
export class RegionStatisticsJob extends ScriptingJob {
    @observable.ref private resultValue: RegionStatisticsResult | null = null;
    private readonly fileId: number;
    /** The image of the job. It is dropped when the job ends, so that a job does not keep a closed image. */
    private frame: FrameStore | undefined;
    private analysis: AnalysisJobRunner | undefined;

    private constructor(
        id: number,
        appStore: AppStore,
        host: AnalysisNeedHost,
        frame: FrameStore,
        private readonly regionId: number,
        private readonly channel: number,
        private readonly stokes: StokesChoice
    ) {
        super(id, "regionStatistics");
        makeObservable(this);
        this.fileId = frame.frameInfo.fileId;
        this.frame = frame;
        this.analysis = new AnalysisJobRunner(this, appStore, host, frame, "stats", {fileId: frame.frameInfo.fileId, regionId, coordinate: stokes.coordinate, statsTypes: SCRIPTING_STATS_TYPES});
    }

    /**
     * Starts a statistics job.
     *
     * @throws A `ScriptingError` when the image is not open, when the region is not a closed
     *         region, when the channel is not the one that the image shows, or when the image has
     *         no such Stokes parameter.
     */
    static start(id: number, appStore: AppStore, host: AnalysisNeedHost, fileId: number, regionId: number, settings: RegionStatisticsSettings = {}): RegionStatisticsJob {
        const frame = openFrameOf(appStore, fileId);
        if (regionId !== RegionId.IMAGE && !isAnalysisRegion(frame.getRegion(regionId))) {
            throw new ScriptingError("unsupported_region", `Image ${fileId} has no closed region with the ID ${regionId}`);
        }
        const channel = frame.requiredChannel;
        if (settings?.channel !== undefined && settings.channel !== null && settings.channel !== channel) {
            throw new ScriptingError("channel_not_shown", `The backend computes statistics of the channel that image ${fileId} shows, which is ${channel}. Set the channel first`);
        }
        const stokes = stokesChoiceOf(frame, settings?.stokes);
        appStore.sendChannelOfHiddenImage(frame);
        const job = new RegionStatisticsJob(id, appStore, host, frame, regionId, channel, stokes);
        job.analysis?.start(
            appStore.backendService.statsStream,
            (data: CARTA.RegionStatsData) => job.handleData(data),
            () => (frame.requiredChannel !== channel ? ["the channel of the image changed", "channel_changed"] : undefined)
        );
        return job;
    }

    private handleData(data: CARTA.RegionStatsData) {
        const frame = this.frame;
        if (!frame || data.fileId !== this.fileId || data.regionId !== this.regionId || data.channel !== this.channel) {
            return;
        }
        if (this.stokes.backendStokes !== undefined && data.stokes !== this.stokes.backendStokes) {
            return;
        }
        const statistics = data.statistics ?? [];
        // An answer to the requirements of a widget alone can lack some statistics. Wait for the answer that has them all.
        if (!SCRIPTING_STATS_TYPES.every(type => statistics.some(item => item.statsType === type))) {
            return;
        }
        const values: Record<string, number | null> = {};
        const units: Record<string, string> = {};
        for (const type of SCRIPTING_STATS_TYPES) {
            const name = CARTA.StatsType[type];
            values[name] = finiteOrNull(statistics.find(item => item.statsType === type)?.value);
            units[name] = statisticUnitOf(frame, this.stokes.polarization, type);
        }
        runInAction(() => {
            this.resultValue = {fileId: this.fileId, regionId: this.regionId, channel: this.channel, stokes: this.stokes.name, values, units};
        });
        this.end("done");
    }

    get progress(): number {
        return this.status === "done" ? 1 : 0;
    }

    get result(): RegionStatisticsResult | null {
        return this.resultValue;
    }

    get settings() {
        return {fileId: this.fileId, regionId: this.regionId, channel: this.channel, stokes: this.stokes.name};
    }

    cancel() {
        this.end("cancelled");
    }

    protected onEnd() {
        this.analysis?.stop();
        this.analysis = undefined;
        this.frame = undefined;
    }
}

/** The settings of a spectral profile job. */
export interface SpectralProfileSettings {
    /**
     * The statistic, by its backend name, such as "Mean". The default is "Mean" for a closed region.
     * A point region gives only "Sum".
     */
    statistic?: string;
    /** The Stokes parameter, such as "I" or "Ptotal". The default is the one that the image shows. */
    stokes?: string;
}

/** What a spectral profile job returns. */
export interface SpectralProfileResult {
    fileId: number;
    regionId: number;
    statistic: string;
    stokes: string | null;
    /** The channel index of each point. */
    channels: number[];
    /** The spectral coordinate of each point, in the coordinate and system that the image shows. It is null for a channel that cannot be converted. */
    x: (number | null)[];
    xUnit: string;
    /** The spectral type that `x` is in, such as "VRAD", "FREQ" or "CHANNEL". */
    xType: string | null;
    /** The spectral system that `x` is in, such as "LSRK". */
    xSystem: string | null;
    /** The values. NaN is null. */
    y: (number | null)[];
    yUnit: string;
}

/** A job that gets the spectral profile of a point or a closed region. */
export class SpectralProfileJob extends ScriptingJob {
    @observable.ref private resultValue: SpectralProfileResult | null = null;
    @observable private dataProgress = 0;
    private readonly fileId: number;
    /** The image of the job. It is dropped when the job ends, so that a job does not keep a closed image. */
    private frame: FrameStore | undefined;
    private analysis: AnalysisJobRunner | undefined;

    private constructor(
        id: number,
        appStore: AppStore,
        host: AnalysisNeedHost,
        frame: FrameStore,
        private readonly regionId: number,
        private readonly statsType: CARTA.StatsType,
        private readonly stokes: StokesChoice
    ) {
        super(id, "spectralProfile");
        makeObservable(this);
        this.fileId = frame.frameInfo.fileId;
        this.frame = frame;
        this.analysis = new AnalysisJobRunner(this, appStore, host, frame, "spectral", {fileId: frame.frameInfo.fileId, regionId, coordinate: stokes.coordinate, statsTypes: [statsType]});
    }

    /**
     * Starts a spectral profile job.
     *
     * @throws A `ScriptingError` when the image is not open, when the image has one channel, when
     *         the region is not a point or a closed region, when the region cannot give
     *         the statistic, or when the image has no such Stokes parameter.
     */
    static start(id: number, appStore: AppStore, host: AnalysisNeedHost, fileId: number, regionId: number, settings: SpectralProfileSettings = {}): SpectralProfileJob {
        const frame = openFrameOf(appStore, fileId);
        if (frame.numChannels <= 1) {
            throw new ScriptingError("not_a_cube", `Image ${fileId} has one channel, so it has no spectral profile`);
        }
        // The backend sends the profile of the cursor only after the mouse is over the image, so a
        // script uses a point region instead.
        const region = regionId > RegionId.CURSOR ? frame.getRegion(regionId) : undefined;
        const isPoint = region?.regionType === CARTA.RegionType.POINT;
        if (!isPoint && !isAnalysisRegion(region)) {
            throw new ScriptingError("unsupported_region", `Image ${fileId} has no point or closed region with the ID ${regionId}`);
        }
        const statisticName = settings?.statistic ?? (isPoint ? "Sum" : "Mean");
        const statsType = CARTA.StatsType[statisticName as keyof typeof CARTA.StatsType] as CARTA.StatsType | undefined;
        if (statsType === undefined || (isPoint ? statsType !== CARTA.StatsType.Sum : !PROFILE_STATS_TYPES.includes(statsType))) {
            const allowed = isPoint ? "Sum" : PROFILE_STATS_TYPES.map(type => CARTA.StatsType[type]).join(", ");
            throw new ScriptingError("invalid_settings", `The statistic ${statisticName} cannot be used here. Use one of: ${allowed}`);
        }
        const stokes = stokesChoiceOf(frame, settings?.stokes);
        const job = new SpectralProfileJob(id, appStore, host, frame, regionId, statsType, stokes);
        job.analysis?.start(appStore.backendService.spectralProfileStream, (data: CARTA.SpectralProfileData) => job.handleData(data));
        job.useEarlierProfile(appStore);
        return job;
    }

    private handleData(data: CARTA.SpectralProfileData) {
        if (data.fileId !== this.fileId || data.regionId !== this.regionId) {
            return;
        }
        const profile = data.profiles?.find(item => item.coordinate === this.stokes.coordinate && item.statsType === this.statsType);
        if (!profile) {
            return;
        }
        this.handleProfile(ProtobufProcessing.processSpectralProfile(profile, data.progress ?? 0));
    }

    /**
     * Uses the profile that the backend sent before, when a widget or another job already asks for
     * it. The backend does not send it again. An incomplete profile is followed until it is complete.
     */
    private useEarlierProfile(appStore: AppStore) {
        if (!this.isRunning || !this.analysis?.hasEarlierRequest) {
            return;
        }
        const profile = appStore.spectralProfiles.get(this.fileId)?.get(this.regionId)?.getProfile(this.stokes.coordinate, this.statsType);
        if (profile) {
            this.handleProfile(profile);
        }
    }

    private handleProfile(profile: ProcessedSpectralProfile) {
        const frame = this.frame;
        if (!frame) {
            return;
        }
        const progress = profile.progress;
        runInAction(() => (this.dataProgress = Math.min(Math.max(progress, 0), 1)));
        if (progress < 1) {
            return;
        }
        const values = profile.values ?? [];
        const channels = Array.from({length: values.length}, (_, index) => index);
        const x = channels.map(channel => (frame.isCoordChannel ? channel : spectralValueOrNull(frame.channelValues?.[channel])));
        runInAction(() => {
            this.resultValue = {
                fileId: this.fileId,
                regionId: this.regionId,
                statistic: CARTA.StatsType[this.statsType],
                stokes: this.stokes.name,
                channels,
                x,
                xUnit: frame.spectralUnitStr ?? "",
                xType: frame.spectralType ?? frame.spectralAxis?.type?.code ?? null,
                xSystem: frame.spectralSystem ?? frame.spectralAxis?.specsys ?? null,
                y: Array.from(values, value => finiteOrNull(value)),
                yUnit: statisticUnitOf(frame, this.stokes.polarization, this.statsType)
            };
        });
        this.end("done");
    }

    get progress(): number {
        return this.status === "done" ? 1 : this.isRunning ? this.dataProgress : 0;
    }

    get result(): SpectralProfileResult | null {
        return this.resultValue;
    }

    get settings() {
        return {fileId: this.fileId, regionId: this.regionId, statistic: CARTA.StatsType[this.statsType], stokes: this.stokes.name};
    }

    cancel() {
        this.end("cancelled");
    }

    protected onEnd() {
        this.analysis?.stop();
        this.analysis = undefined;
        this.frame = undefined;
    }
}

/** Returns the shown channel, or throws a `ScriptingError` when `channel` asks for another one. */
function shownChannelOf(frame: FrameStore, channel: number | undefined | null, what: string): number {
    const shown = frame.requiredChannel;
    if (channel !== undefined && channel !== null && channel !== shown) {
        throw new ScriptingError("channel_not_shown", `The backend computes ${what} of the channel that image ${frame.frameInfo.fileId} shows, which is ${shown}. Set the channel first`);
    }
    return shown;
}

/** Returns whether the backend data is for the Stokes parameter of a job. */
function isStokesOf(stokes: StokesChoice, dataStokes: number | null | undefined): boolean {
    return stokes.backendStokes === undefined || dataStokes === stokes.backendStokes;
}

/** Returns the unit of the pixel values of an image, as the profiles show it. */
function valueUnitOf(frame: FrameStore, polarization: number | undefined): string {
    return statisticUnitOf(frame, polarization, CARTA.StatsType.Mean);
}

/** The settings of a spatial profile job. */
export interface SpatialProfileSettings {
    /** The channel. It must be the channel that the image shows, because the backend computes the profile of that channel. */
    channel?: number;
    /** The Stokes parameter, such as "I" or "Ptotal". The default is the one that the image shows. */
    stokes?: string;
}

/** What a spatial profile job returns. */
export interface SpatialProfileResult {
    fileId: number;
    regionId: number;
    channel: number;
    stokes: string | null;
    /** The position of each point along the line: the offset from the center of a line, or the distance from the start of a polyline. */
    x: number[];
    xUnit: string;
    /** "Offset" for a line, or "Distance" for a polyline. */
    xType: string;
    /** The values. NaN is null. */
    y: (number | null)[];
    yUnit: string;
    /** The width of the line, in pixels, that the values are averaged over. */
    width: number;
}

/** A job that gets the spatial profile along a line or a polyline region, in one channel. */
export class SpatialProfileJob extends ScriptingJob {
    @observable.ref private resultValue: SpatialProfileResult | null = null;
    private readonly fileId: number;
    /** The image of the job. It is dropped when the job ends, so that a job does not keep a closed image. */
    private frame: FrameStore | undefined;
    private analysis: AnalysisJobRunner | undefined;

    private constructor(
        id: number,
        appStore: AppStore,
        host: AnalysisNeedHost,
        frame: FrameStore,
        private readonly regionId: number,
        private readonly channel: number,
        private readonly stokes: StokesChoice,
        private readonly width: number
    ) {
        super(id, "spatialProfile");
        makeObservable(this);
        this.fileId = frame.frameInfo.fileId;
        this.frame = frame;
        this.analysis = new AnalysisJobRunner(this, appStore, host, frame, "spatial", {fileId: frame.frameInfo.fileId, regionId, coordinate: `${stokes.name ?? ""}x`, statsTypes: [], width});
    }

    /**
     * Starts a spatial profile job. The line is as wide as the region sets it in the GUI.
     *
     * @throws A `ScriptingError` when the image is not open, when the region is not a line or a
     *         polyline, when the channel is not the one that the image shows, or when the image has
     *         no such Stokes parameter.
     */
    static start(id: number, appStore: AppStore, host: AnalysisNeedHost, fileId: number, regionId: number, settings: SpatialProfileSettings = {}): SpatialProfileJob {
        const frame = openFrameOf(appStore, fileId);
        const region = regionId > RegionId.CURSOR ? frame.getRegion(regionId) : undefined;
        if (region?.regionType !== CARTA.RegionType.LINE && region?.regionType !== CARTA.RegionType.POLYLINE) {
            throw new ScriptingError("unsupported_region", `Image ${fileId} has no line or polyline region with the ID ${regionId}`);
        }
        const channel = shownChannelOf(frame, settings?.channel, "spatial profiles");
        const stokes = stokesChoiceOf(frame, settings?.stokes);
        appStore.sendChannelOfHiddenImage(frame);
        const job = new SpatialProfileJob(id, appStore, host, frame, regionId, channel, stokes, region.lineRegionSampleWidth);
        job.analysis?.start(
            appStore.backendService.spatialProfileStream,
            (data: CARTA.SpatialProfileData) => job.handleData(data),
            () => (frame.requiredChannel !== channel ? ["the channel of the image changed", "channel_changed"] : undefined)
        );
        return job;
    }

    private handleData(data: CARTA.SpatialProfileData) {
        const frame = this.frame;
        if (!frame || data.fileId !== this.fileId || data.regionId !== this.regionId || data.channel !== this.channel || !isStokesOf(this.stokes, data.stokes)) {
            return;
        }
        const profile = data.profiles?.find(item => item.coordinate === `${this.stokes.name ?? ""}x`);
        const values = profile ? ProtobufProcessing.processSpatialProfile(profile).values : null;
        if (!profile || !values) {
            return;
        }
        const lineAxis = profile.lineAxis;
        const isOffset = lineAxis?.axisType === CARTA.ProfileAxisType.Offset;
        const cdelt = lineAxis?.cdelt ?? 1;
        const crpix = lineAxis?.crpix ?? 0;
        // As the Spatial Profiler shows it.
        const x = Array.from(values, (_, index) => (isOffset ? (index - crpix) * cdelt : index * cdelt));
        runInAction(() => {
            this.resultValue = {
                fileId: this.fileId,
                regionId: this.regionId,
                channel: this.channel,
                stokes: this.stokes.name,
                x,
                xUnit: lineAxis?.unit ?? "",
                xType: isOffset ? "Offset" : "Distance",
                y: Array.from(values, value => finiteOrNull(value)),
                yUnit: valueUnitOf(frame, this.stokes.polarization),
                width: this.width
            };
        });
        this.end("done");
    }

    get progress(): number {
        return this.status === "done" ? 1 : 0;
    }

    get result(): SpatialProfileResult | null {
        return this.resultValue;
    }

    get settings() {
        return {fileId: this.fileId, regionId: this.regionId, channel: this.channel, stokes: this.stokes.name, width: this.width};
    }

    cancel() {
        this.end("cancelled");
    }

    protected onEnd() {
        this.analysis?.stop();
        this.analysis = undefined;
        this.frame = undefined;
    }
}

/** The settings of a histogram job. */
export interface HistogramSettings {
    /** The channel. It must be the channel that the image shows, because the backend computes the histogram of that channel. */
    channel?: number;
    /** The Stokes parameter, such as "I" or "Ptotal". The default is the one that the image shows. */
    stokes?: string;
    /** The number of bins. The default is the number that the backend chooses. */
    bins?: number;
    /** The range of the bins, as [min, max]. The default is the range of the data. */
    bounds?: number[];
}

/** What a histogram job returns. */
export interface HistogramResult {
    fileId: number;
    regionId: number;
    channel: number;
    stokes: string | null;
    binWidth: number;
    firstBinCenter: number;
    /** The number of pixels in each bin. */
    bins: number[];
    mean: number | null;
    stdDev: number | null;
    unit: string;
}

/** A job that gets the histogram of a closed region, or of the whole image (region -1), in one channel. */
export class HistogramJob extends ScriptingJob {
    @observable.ref private resultValue: HistogramResult | null = null;
    @observable private dataProgress = 0;
    private readonly fileId: number;
    /** The image of the job. It is dropped when the job ends, so that a job does not keep a closed image. */
    private frame: FrameStore | undefined;
    private analysis: AnalysisJobRunner | undefined;
    private readonly need: AnalysisNeed;

    private constructor(
        id: number,
        appStore: AppStore,
        host: AnalysisNeedHost,
        frame: FrameStore,
        private readonly regionId: number,
        private readonly channel: number,
        private readonly stokes: StokesChoice,
        histogram: HistogramNeed
    ) {
        super(id, "histogram");
        makeObservable(this);
        this.fileId = frame.frameInfo.fileId;
        this.frame = frame;
        this.need = {fileId: frame.frameInfo.fileId, regionId, coordinate: stokes.coordinate, statsTypes: [], histogram};
        this.analysis = new AnalysisJobRunner(this, appStore, host, frame, "histogram", this.need);
    }

    /**
     * Starts a histogram job.
     *
     * @throws A `ScriptingError` when the image is not open, when the region is not a closed region,
     *         when the channel is not the one that the image shows, when the image has no such Stokes
     *         parameter, or when the bins are not valid.
     */
    static start(id: number, appStore: AppStore, host: AnalysisNeedHost, fileId: number, regionId: number, settings: HistogramSettings = {}): HistogramJob {
        const frame = openFrameOf(appStore, fileId);
        if (regionId !== RegionId.IMAGE && !isAnalysisRegion(frame.getRegion(regionId))) {
            throw new ScriptingError("unsupported_region", `Image ${fileId} has no closed region with the ID ${regionId}`);
        }
        const channel = shownChannelOf(frame, settings?.channel, "histograms");
        const stokes = stokesChoiceOf(frame, settings?.stokes);
        const bins = settings?.bins;
        if (bins !== undefined && bins !== null && !(Number.isInteger(bins) && bins >= 1)) {
            throw new ScriptingError("invalid_settings", "The number of bins must be a whole number of at least 1");
        }
        const bounds = settings?.bounds;
        if (bounds !== undefined && bounds !== null && !(Array.isArray(bounds) && bounds.length === 2 && bounds.every(value => Number.isFinite(value)) && bounds[0] < bounds[1])) {
            throw new ScriptingError("invalid_settings", "Give the bounds as [min, max], with min below max");
        }
        const histogram: HistogramNeed = {numBins: bins ?? null, bounds: bounds ? {min: bounds[0], max: bounds[1]} : null};
        appStore.sendChannelOfHiddenImage(frame);
        const job = new HistogramJob(id, appStore, host, frame, regionId, channel, stokes, histogram);
        job.analysis?.start(
            appStore.backendService.histogramStream,
            (data: CARTA.RegionHistogramData) => job.handleData(data),
            () => (frame.requiredChannel !== channel ? ["the channel of the image changed", "channel_changed"] : undefined)
        );
        return job;
    }

    private handleData(data: CARTA.RegionHistogramData) {
        const frame = this.frame;
        if (!frame || data.fileId !== this.fileId || data.regionId !== this.regionId || data.channel !== this.channel || !isStokesOf(this.stokes, data.stokes)) {
            return;
        }
        if (!isSameHistogram(data.config, this.need, true)) {
            return;
        }
        const progress = data.progress ?? 1;
        runInAction(() => (this.dataProgress = Math.min(Math.max(progress, 0), 1)));
        const histogram = data.histograms;
        if (progress < 1 || !histogram) {
            return;
        }
        runInAction(() => {
            this.resultValue = {
                fileId: this.fileId,
                regionId: this.regionId,
                channel: this.channel,
                stokes: this.stokes.name,
                binWidth: histogram.binWidth ?? 0,
                firstBinCenter: histogram.firstBinCenter ?? 0,
                bins: Array.from(histogram.bins ?? [], count => Number(count)),
                mean: finiteOrNull(histogram.mean),
                stdDev: finiteOrNull(histogram.stdDev),
                unit: valueUnitOf(frame, this.stokes.polarization)
            };
        });
        this.end("done");
    }

    get progress(): number {
        return this.status === "done" ? 1 : this.isRunning ? this.dataProgress : 0;
    }

    get result(): HistogramResult | null {
        return this.resultValue;
    }

    get settings() {
        const {numBins, bounds} = this.need.histogram ?? {numBins: null, bounds: null};
        return {fileId: this.fileId, regionId: this.regionId, channel: this.channel, stokes: this.stokes.name, bins: numBins, bounds: bounds ? [bounds.min, bounds.max] : null};
    }

    cancel() {
        this.end("cancelled");
    }

    protected onEnd() {
        this.analysis?.stop();
        this.analysis = undefined;
        this.frame = undefined;
    }
}

/**
 * Asks the backend for the data of an analysis job, and watches what makes the job fail. It adds the
 * need of the job to the requirements of the widgets, and removes it when the job ends.
 */
class AnalysisJobRunner {
    private subscription: Subscription | undefined;
    private disposeWatch: (() => void) | undefined;
    private hasNeed = false;
    /** Whether a widget or another job already asked for the data of the job. */
    hasEarlierRequest = false;

    constructor(
        private readonly job: ScriptingJob,
        private readonly appStore: AppStore,
        private readonly host: AnalysisNeedHost,
        private readonly frame: FrameStore,
        private readonly needKind: AnalysisNeedKind,
        private readonly need: AnalysisNeed
    ) {}

    /**
     * Starts to listen for the data, and then asks for it.
     *
     * @param extraFailure - returns a reason and a code when the job must fail for a reason of its kind.
     */
    start<T>(stream: {subscribe(next: (data: T) => void): Subscription}, onData: (data: T) => void, extraFailure?: () => [string, ScriptingErrorCode] | undefined) {
        const regionId = this.need.regionId;
        const job = this.job;
        this.disposeWatch = reaction(
            () => ({
                isOpen: this.appStore.frames.includes(this.frame),
                hasRegion: regionId <= RegionId.CURSOR || !!this.frame.getRegion(regionId),
                isLoadingWorkspace: this.appStore.isLoadingWorkspace,
                isConnected: this.appStore.backendService.connectionStatus === ConnectionStatus.ACTIVE,
                extra: extraFailure?.()
            }),
            ({isOpen, hasRegion, isLoadingWorkspace, isConnected, extra}) => {
                if (!isConnected) {
                    job.end("failed", "the connection to the backend was lost", "connection_lost");
                } else if (isLoadingWorkspace) {
                    job.end("failed", "a workspace was loaded", "workspace_loaded");
                } else if (!isOpen) {
                    job.end("failed", "the image was closed", "image_closed");
                } else if (!hasRegion) {
                    job.end("failed", "the region was deleted", "region_deleted");
                } else if (extra) {
                    job.end("failed", extra[0], extra[1]);
                }
            },
            // Check at once too. A job that starts without a connection would otherwise never end.
            {equals: comparer.structural, fireImmediately: true}
        );
        if (!job.isRunning) {
            // The job ended while the watch was made, so the clean-up did not see the watch.
            this.stop();
            return;
        }
        this.subscription = stream.subscribe(data => {
            if (job.isRunning) {
                onData(data);
            }
        });
        this.hasNeed = true;
        this.hasEarlierRequest = this.host.addNeed(this.needKind, this.need);
    }

    /** Stops listening, and removes the need of the job from the requirements. */
    stop() {
        this.subscription?.unsubscribe();
        this.subscription = undefined;
        this.disposeWatch?.();
        this.disposeWatch = undefined;
        if (this.hasNeed) {
            this.hasNeed = false;
            this.host.removeNeed(this.needKind, this.need);
        }
    }
}
