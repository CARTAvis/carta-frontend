import {CARTA} from "carta-protobuf";
import {makeObservable, observable, runInAction} from "mobx";

import {ConnectionStatus, Polarizations, RegionId} from "enums";
import {FULL_POLARIZATIONS} from "models/PolarizationDefinition/PolarizationDefinition";
import {type AppStore} from "stores";
import {type FrameStore, LINE_REGION_SAMPLE_WIDTH_MAX, LINE_REGION_SAMPLE_WIDTH_MIN, type RegionStore} from "stores/Frame";
import {type OwnedRegionShape, planeToSend} from "stores/ImageGeneration/CalculationInput";
import {isRegionShape, requestShapeOf} from "stores/ImageGeneration/ImageGenerationRequests";
import {type SingleAnalysis, type SingleResult} from "stores/RegionAnalysis/RegionAnalysisStore";
import {ProtobufProcessing} from "utilities/Processed/Processed";
import {isAnnulusShape} from "utilities/region/region";
import {
    basicSpectrum,
    basicStatistic,
    type BasicValues,
    IsQuantileType,
    QUANTILE_TYPES,
    quantileSpectrum,
    quantileStatistic,
    type QuantileValues,
    type SpectralQuantileValues,
    type SpectralValues
} from "utilities/statistics/regionStatistics";
import {pixelToFluxDensityUnit} from "utilities/units/units";

import {channelRangeOf, type ChannelSettings} from "./ChannelRange";
import {axisIndicesOf} from "./ImageAxes";
import {masksOf, type MaskState} from "./ImageMasks";
import {watchImage} from "./JobWatch";
import {ScriptingError, ScriptingJob, type ScriptingJobKind} from "./ScriptingJob";

/** The basic statistics that a statistics job returns. The positions (Blc, Trc, MinPos, MaxPos) are left out. */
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
const PROFILE_STATS_TYPES: CARTA.StatsType[] = [...SCRIPTING_STATS_TYPES.filter(type => type !== CARTA.StatsType.NanCount), ...QUANTILE_TYPES];

const LINE_TYPES = [CARTA.RegionType.LINE, CARTA.RegionType.POLYLINE];
export const AREA_TYPES = [CARTA.RegionType.RECTANGLE, CARTA.RegionType.ELLIPSE, CARTA.RegionType.ANNULUS, CARTA.RegionType.POLYGON];

/** The shape of a region that the session does not have, or that a job used. */
export interface ScriptingShape {
    regionType: CARTA.RegionType;
    /** In pixels, from 0 at the center of the first pixel. A rectangle has its center and its size, and an ellipse its center and its semi-axes along y and x. An annulus also has the inner semi-axes. */
    controlPoints: {x: number; y: number}[];
    /** Counterclockwise, in degrees. The default is 0. */
    rotation?: number;
    /** The image whose pixels the points are in. The default is the image of the job. */
    fileId?: number;
}

/** What every analysis job can be told. */
interface PlaneSettings {
    /** The channel. The default is the one that the image shows. Not used by spectral profiles. */
    channel?: number;
    /** The Stokes parameter, such as "I" or "Ptotal". The default is the one that the image shows. */
    stokes?: string;
    /** The shape to use in place of a region. Then the region ID is null. */
    shape?: ScriptingShape;
}

/** Returns a number, or null for NaN and infinity. JSON has no NaN. */
export function finiteOrNull(value: number | null | undefined): number | null {
    return typeof value === "number" && Number.isFinite(value) ? value : null;
}

/** Returns a spectral value, or null for a channel that AST cannot convert. AST marks it with a finite number near -1.8e308. */
function spectralValueOrNull(value: number | null | undefined): number | null {
    const finite = finiteOrNull(value);
    return finite !== null && Math.abs(finite) >= 1e300 ? null : finite;
}

/** The Stokes parameter of a job. */
export interface StokesChoice {
    /** The name of the Stokes parameter, such as "I" or "Ptotal". It is null when the image does not name it. */
    name: string | null;
    /** The number that the frontend uses: the index in the file, or the type of a computed polarization. */
    stokes: number;
    polarization?: number;
}

/**
 * Returns the Stokes parameter `name` of an image. The default is the one that the image shows.
 *
 * @throws A `ScriptingError` when the image does not have the Stokes parameter.
 */
export function stokesChoiceOf(frame: FrameStore, name?: string | null): StokesChoice {
    const nameOf = (polarization: number | undefined) => (polarization === undefined ? undefined : FULL_POLARIZATIONS.get(polarization));
    if (name === undefined || name === null) {
        // An axis with one Stokes parameter still names it.
        const polarization = frame.hasStokes ? frame.requiredPolarization : frame.polarizations[0];
        const shownName = nameOf(polarization);
        return {name: shownName ?? null, stokes: frame.chosen.stokes, polarization: shownName ? polarization : undefined};
    }
    const index = frame.polarizations.findIndex(polarization => nameOf(polarization) === name);
    if (index === -1) {
        throw new ScriptingError("invalid_settings", `Image ${frame.frameInfo.fileId} has no Stokes ${name}`, "settings.stokes");
    }
    const polarization = frame.polarizations[index];
    return {name, stokes: index < frame.frameInfo.fileInfoExtended.stokes ? index : polarization, polarization};
}

/** The most bins that the backend makes */
const MAX_HISTOGRAM_BINS = 2 ** 20;

/** Returns the unit of the pixel values of a Stokes parameter. */
export function valueUnitOf(frame: FrameStore, polarization: number | undefined): string {
    if (!frame.headerUnit) {
        return "";
    }
    return polarization === Polarizations.PFtotal || polarization === Polarizations.PFlinear ? "%" : polarization === Polarizations.Pangle ? "degree" : frame.headerUnit;
}

/** Returns the unit of a statistic of pixels with the unit `unit`, as the Statistics widget shows it. */
function statisticUnitOf(unit: string, type: CARTA.StatsType): string {
    if (type === CARTA.StatsType.NumPixels || type === CARTA.StatsType.NanCount) {
        return "pixel(s)";
    }
    if (!unit) {
        return "";
    }
    if (type === CARTA.StatsType.SumSq) {
        return `(${unit})^2`;
    }
    return type === CARTA.StatsType.FluxDensity ? pixelToFluxDensityUnit(unit) : unit;
}

/**
 * Returns the open image with the file ID `fileId`.
 *
 * @throws A `ScriptingError` when a workspace is loading, or when the image is not open or not ready.
 */
export function openFrameOf(appStore: AppStore, fileId: number): FrameStore {
    if (appStore.isLoadingWorkspace) {
        throw new ScriptingError("workspace_loading", "A workspace is loading");
    }
    if (appStore.backendService.connectionStatus !== ConnectionStatus.ACTIVE) {
        throw new ScriptingError("connection_lost", "The connection to the backend is lost");
    }
    const frame = appStore.frames.find(f => f.frameInfo.fileId === fileId);
    if (!frame) {
        throw new ScriptingError("image_not_open", `No image with the file ID ${fileId} is open`);
    }
    if (!appStore.isImageAvailable(frame)) {
        throw new ScriptingError("image_busy", `Image ${fileId} is being opened again after a lost connection`);
    }
    return frame;
}

/** Returns whether the backend can make statistics, profiles and moments of a region. It refuses annotations, also the closed ones such as a text. */
export function isAnalysisRegion(region: Pick<RegionStore, "isClosedRegion" | "isAnnotation"> | undefined): boolean {
    return !!region?.isClosedRegion && !region.isAnnotation;
}

/** Returns a shape as a script reads it. */
export function scriptingShapeOf(region: OwnedRegionShape | undefined): Required<ScriptingShape> | null {
    if (!region) {
        return null;
    }
    const {shape, owner} = region;
    return {regionType: shape.regionType, controlPoints: shape.controlPoints.map(({x, y}) => ({x, y})), rotation: shape.rotation, fileId: owner.frameInfo.fileId};
}

/** Checks the settings of an analysis job. Leaving them out is fine. */
function settingsGiven<T extends object>(settings: T | null | undefined): T {
    if (settings !== undefined && settings !== null && (typeof settings !== "object" || Array.isArray(settings))) {
        throw new ScriptingError("invalid_settings", "Give the settings as an object", "settings");
    }
    return settings ?? ({} as T);
}

function hasEnoughPoints({regionType, controlPoints}: ScriptingShape): boolean {
    switch (regionType) {
        case CARTA.RegionType.POINT:
            return controlPoints.length === 1;
        case CARTA.RegionType.LINE:
            return controlPoints.length === 2;
        case CARTA.RegionType.RECTANGLE:
        case CARTA.RegionType.ELLIPSE:
            return controlPoints.length === 2 && controlPoints[1].x > 0 && controlPoints[1].y > 0;
        case CARTA.RegionType.ANNULUS:
            return isAnnulusShape(controlPoints);
        default:
            return controlPoints.length >= 3;
    }
}

/**
 * Returns the region of an analysis as it is now, so that the user can change it meanwhile. Returns nothing for the whole image.
 *
 * @param description - the regions that the analysis can use, for the message.
 * @param regionParameter - the argument that gives the region ID, for the error.
 * @throws A `ScriptingError` when the image has no such region, or when the shape is not valid.
 */
export function analysisRegionOf(
    appStore: AppStore,
    frame: FrameStore,
    regionId: number | null,
    shape: ScriptingShape | null | undefined,
    regionTypes: CARTA.RegionType[],
    description: string,
    regionParameter = "regionId"
): OwnedRegionShape | undefined {
    const {fileId} = frame.frameInfo;
    if (shape !== undefined && shape !== null) {
        if (regionId !== null) {
            throw new ScriptingError("invalid_settings", "Give either a region or a shape. The region ID is null for a shape");
        }
        const given = {...shape, rotation: shape.rotation ?? 0};
        if (!isRegionShape(given) || !regionTypes.includes(given.regionType) || !hasEnoughPoints(given)) {
            throw new ScriptingError("invalid_settings", `The shape is not valid. Give the region type, the control points and the rotation of a ${description}`, "settings.shape");
        }
        const owner = shape.fileId === undefined || shape.fileId === null ? frame : openFrameOf(appStore, shape.fileId);
        return {shape: {regionType: given.regionType, controlPoints: given.controlPoints.map(({x, y}) => ({x, y})), rotation: given.rotation}, owner};
    }
    if (regionId === RegionId.IMAGE && regionTypes.includes(CARTA.RegionType.RECTANGLE)) {
        return undefined;
    }
    const region = regionId !== null && regionId > RegionId.CURSOR ? frame.getRegion(regionId) : undefined;
    if (!region || !regionTypes.includes(region.regionType)) {
        throw new ScriptingError("unsupported_region", `Image ${fileId} has no ${description} with the ID ${regionId}`, region ? regionParameter : undefined);
    }
    return requestShapeOf(frame, region.regionId);
}

/** @throws A `ScriptingError` when the image does not have the channel. */
export function channelOf(frame: FrameStore, channel: number | null | undefined): number {
    if (channel === undefined || channel === null) {
        return frame.chosen.channel;
    }
    const last = Math.max(frame.numChannels, 1) - 1;
    if (!Number.isInteger(channel) || channel < 0 || channel > last) {
        throw new ScriptingError("invalid_settings", `The channel must be from 0 to ${last}`, "settings.channel");
    }
    return channel;
}

/**
 * A job that asks the backend for one or more analyses, and makes its result of them. It has its own requests, so it changes nothing
 * that the widgets show. The result comes from the cache when it is there.
 */
export class AnalysisJob<T> extends ScriptingJob {
    private resultValue: T | null = null;
    /** Of each analysis */
    @observable.ref private parts: number[] = [];
    private cancels: (() => void)[] = [];
    private disposeWatch: (() => void) | undefined;

    /**
     * @param settings - what the job uses, for the script.
     * @param makeResult - makes the result of the job. It is called at once when all analyses are done.
     */
    constructor(
        id: number,
        kind: ScriptingJobKind,
        appStore: AppStore,
        readonly settings: object,
        analyses: SingleAnalysis[],
        makeResult: (results: SingleResult[]) => T
    ) {
        super(id, kind);
        makeObservable(this);
        this.disposeWatch = watchImage(appStore, analyses[0].plane.pixels.frame, (reason, message) => this.fail(reason, message));
        void this.run(appStore, analyses, makeResult);
    }

    private async run(appStore: AppStore, analyses: SingleAnalysis[], makeResult: (results: SingleResult[]) => T) {
        this.parts = analyses.map(() => 0);
        const setPart = (index: number, progress: number) => runInAction(() => (this.parts = this.parts.map((part, i) => (i === index ? progress : part))));
        try {
            const running = analyses.map((analysis, index) => appStore.regionAnalyses.calculate(analysis, progress => setPart(index, progress)));
            this.cancels = running.map(({cancel}) => cancel);
            const results = await Promise.all(running.map(({result}, index) => result.then(value => (setPart(index, 1), value))));
            if (this.isRunning) {
                this.resultValue = makeResult(results);
                this.end("done");
            }
        } catch (err) {
            this.failRequest(err);
        }
    }

    get progress(): number {
        return this.status === "done" ? 1 : this.isRunning && this.parts.length ? Math.min(Math.max(Math.min(...this.parts), 0), 1) : 0;
    }

    get result(): T | null {
        return this.resultValue;
    }

    cancel() {
        this.end("cancelled");
    }

    protected onEnd() {
        this.disposeWatch?.();
        this.disposeWatch = undefined;
        // One that is done is left alone.
        this.cancels.forEach(cancel => cancel());
        this.cancels = [];
    }
}

/** The settings of a statistics job. */
export interface RegionStatisticsSettings extends PlaneSettings {
    /** Whether to calculate the median, the quartiles and the median absolute deviation too, which takes longer. The default is false. */
    quantiles?: boolean;
}

/** What a statistics job returns. */
export interface RegionStatisticsResult {
    fileId: number;
    /** It is -1 for the whole image, and null for a shape. */
    regionId: number | null;
    channel: number;
    stokes: string | null;
    /** The statistics by their backend names, such as "Mean" and "Sigma". NaN is null. */
    values: Record<string, number | null>;
    /** The unit of each statistic. */
    units: Record<string, string>;
    /** The place on each axis that the image did not use, by the name of the axis. */
    axisIndices: Record<string, number>;
    /** The masks of the image */
    masks: MaskState[];
    /** The region as it was when the job began, or null for the whole image */
    shape: Required<ScriptingShape> | null;
}

/**
 * Starts a job that gets the statistics of a point, a closed region or the whole image (region -1), in one channel.
 *
 * @throws A `ScriptingError` when the image is not open, or when the region or the settings are not valid.
 */
export function startRegionStatistics(id: number, appStore: AppStore, fileId: number, regionId: number | null, given?: RegionStatisticsSettings): AnalysisJob<RegionStatisticsResult> {
    const frame = openFrameOf(appStore, fileId);
    const settings = settingsGiven(given);
    const region = analysisRegionOf(appStore, frame, regionId, settings.shape, [CARTA.RegionType.POINT, ...AREA_TYPES], "point or closed region");
    const channel = channelOf(frame, settings.channel);
    const {name, stokes, polarization} = stokesChoiceOf(frame, settings.stokes);
    const hasQuantiles = settings.quantiles === true;
    const base = {plane: planeToSend(frame, {channel, stokes}), region};
    const analyses: SingleAnalysis[] = [{kind: "statistics", ...base}, ...(hasQuantiles ? [{kind: "quantiles" as const, ...base}] : [])];
    const axisIndices = axisIndicesOf(frame);
    const masks = masksOf(frame);
    const valueUnit = valueUnitOf(frame, polarization);
    const used = {fileId, regionId, channel, stokes: name, quantiles: hasQuantiles, shape: scriptingShapeOf(region)};
    return new AnalysisJob(id, "regionStatistics", appStore, used, analyses, ([basic, quantiles]) => {
        const basicValues = basic.result as BasicValues;
        const values: Record<string, number | null> = {};
        const units: Record<string, string> = {};
        const add = (type: CARTA.StatsType, value: number) => {
            values[CARTA.StatsType[type]] = finiteOrNull(value);
            units[CARTA.StatsType[type]] = statisticUnitOf(valueUnit, type);
        };
        // Only a computed polarization has a mean of its components.
        const types = basicValues.polarizationOfMeans === undefined ? SCRIPTING_STATS_TYPES : [...SCRIPTING_STATS_TYPES, CARTA.StatsType.MeanOfComponents];
        types.forEach(type => add(type, basicStatistic(type, basicValues, polarization === Polarizations.Pangle)));
        if (quantiles) {
            QUANTILE_TYPES.forEach(type => add(type, quantileStatistic(type, quantiles.result as QuantileValues)));
        }
        return {fileId, regionId, channel, stokes: name, values, units, axisIndices, masks, shape: used.shape};
    });
}

/** The settings of a spectral profile job. Give no channels to get all of them. */
export interface SpectralProfileSettings extends ChannelSettings, Omit<PlaneSettings, "channel"> {
    /**
     * The statistic, by its backend name, such as "Mean". The default is "Mean" for a closed region.
     * A point gives only "Sum".
     */
    statistic?: string;
}

/** What a spectral profile job returns. */
export interface SpectralProfileResult {
    fileId: number;
    /** It is null for a shape. */
    regionId: number | null;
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
    /** The rest frequency that `x` was converted with. It is null when the image has none. */
    restFrequencyHz: number | null;
    /** The place on each axis that the image did not use, by the name of the axis. */
    axisIndices: Record<string, number>;
    /** The masks of the image */
    masks: MaskState[];
    /** The region as it was when the job began, or null for the whole image */
    shape: Required<ScriptingShape> | null;
}

/**
 * Starts a job that gets the spectral profile of a point, a closed region or the whole image (region -1).
 *
 * @throws A `ScriptingError` when the image is not open or has one channel, or when the region or the settings are not valid.
 */
export function startSpectralProfile(id: number, appStore: AppStore, fileId: number, regionId: number | null, given?: SpectralProfileSettings): AnalysisJob<SpectralProfileResult> {
    const frame = openFrameOf(appStore, fileId);
    const settings = settingsGiven(given);
    if (frame.numChannels <= 1) {
        throw new ScriptingError("not_a_cube", `Image ${fileId} has one channel, so it has no spectral profile`);
    }
    const region = analysisRegionOf(appStore, frame, regionId, settings.shape, [CARTA.RegionType.POINT, ...AREA_TYPES], "point or closed region");
    const isPoint = region?.shape.regionType === CARTA.RegionType.POINT;
    const {name, stokes, polarization} = stokesChoiceOf(frame, settings.stokes);
    const isComputed = polarization !== undefined && stokes >= frame.frameInfo.fileInfoExtended.stokes;
    const allowedTypes = isPoint ? [CARTA.StatsType.Sum] : [...PROFILE_STATS_TYPES, ...(isComputed ? [CARTA.StatsType.MeanOfComponents] : [])];
    const statistic = settings.statistic ?? (isPoint ? "Sum" : "Mean");
    const statsType = CARTA.StatsType[statistic as keyof typeof CARTA.StatsType] as CARTA.StatsType | undefined;
    if (statsType === undefined || !allowedTypes.includes(statsType)) {
        throw new ScriptingError("invalid_settings", `The statistic ${statistic} cannot be used here. Use one of: ${allowedTypes.map(type => CARTA.StatsType[type]).join(", ")}`, "settings.statistic");
    }
    const channelRange = channelRangeOf(frame, settings) ?? {min: 0, max: frame.numChannels - 1};
    const isQuantile = IsQuantileType(statsType);
    const analysis: SingleAnalysis = {kind: isQuantile ? "quantileSpectrum" : "spectrum", plane: planeToSend(frame, {stokes}), region, channels: channelRange};
    const axisIndices = axisIndicesOf(frame);
    const masks = masksOf(frame);
    const valueUnit = valueUnitOf(frame, polarization);
    const used = {fileId, regionId, statistic, stokes: name, channelRange, shape: scriptingShapeOf(region)};
    // The user can change the spectral settings of the image before the answer comes.
    const channels = Array.from({length: channelRange.max + 1 - channelRange.min}, (_, index) => channelRange.min + index);
    const spectralFields = {
        channels,
        x: channels.map(channel => (frame.isCoordChannel ? channel : spectralValueOrNull(frame.channelValues?.[channel]))),
        xUnit: frame.spectralUnitStr ?? "",
        xType: frame.spectralType ?? frame.spectralAxis?.type?.code ?? null,
        xSystem: frame.spectralSystem ?? frame.spectralAxis?.specsys ?? null,
        restFrequencyHz: finiteOrNull(frame.restFreqStore?.restFreqInHz)
    };
    return new AnalysisJob(id, "spectralProfile", appStore, used, [analysis], ([{result, firstChannel}]) => {
        const all = isQuantile ? quantileSpectrum(statsType, result as SpectralQuantileValues) : basicSpectrum(statsType, result as SpectralValues, polarization === Polarizations.Pangle);
        const values = all.subarray(channelRange.min - firstChannel, channelRange.max + 1 - firstChannel);
        return {
            fileId,
            regionId,
            statistic,
            stokes: name,
            axisIndices,
            masks,
            shape: used.shape,
            ...spectralFields,
            y: Array.from(values, value => finiteOrNull(value)),
            yUnit: statisticUnitOf(valueUnit, statsType)
        };
    });
}

/** The settings of a spatial profile job. */
export interface SpatialProfileSettings extends PlaneSettings {
    /** How many pixels wide the line is averaged over. The default is the width that the region has in the GUI, and 3 for a shape. */
    width?: number;
}

/** What a spatial profile job returns. */
export interface SpatialProfileResult {
    fileId: number;
    /** It is null for a shape. */
    regionId: number | null;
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
    /** The place on each axis that the image did not use, by the name of the axis. */
    axisIndices: Record<string, number>;
    /** The masks of the image */
    masks: MaskState[];
    /** The region as it was when the job began, or null for the whole image */
    shape: Required<ScriptingShape> | null;
}

const DEFAULT_LINE_WIDTH = 3;

/**
 * Starts a job that gets the spatial profile along a line or a polyline, in one channel.
 *
 * @throws A `ScriptingError` when the image is not open, or when the region or the settings are not valid.
 */
export function startSpatialProfile(id: number, appStore: AppStore, fileId: number, regionId: number | null, given?: SpatialProfileSettings): AnalysisJob<SpatialProfileResult> {
    const frame = openFrameOf(appStore, fileId);
    const settings = settingsGiven(given);
    const region = analysisRegionOf(appStore, frame, regionId, settings.shape, LINE_TYPES, "line or polyline region");
    const channel = channelOf(frame, settings.channel);
    const {name, stokes, polarization} = stokesChoiceOf(frame, settings.stokes);
    const width = settings.width ?? (regionId === null ? undefined : frame.getRegion(regionId)?.lineRegionSampleWidth) ?? DEFAULT_LINE_WIDTH;
    if (!Number.isInteger(width) || width < LINE_REGION_SAMPLE_WIDTH_MIN || width > LINE_REGION_SAMPLE_WIDTH_MAX) {
        throw new ScriptingError("invalid_settings", `The width must be a whole number from ${LINE_REGION_SAMPLE_WIDTH_MIN} to ${LINE_REGION_SAMPLE_WIDTH_MAX}`, "settings.width");
    }
    const analysis: SingleAnalysis = {kind: "point", plane: planeToSend(frame, {channel, stokes}), region, profiles: [{coordinate: "", axis: "", isFollowingStokes: false, mip: 1, width}]};
    const axisIndices = axisIndicesOf(frame);
    const masks = masksOf(frame);
    const valueUnit = valueUnitOf(frame, polarization);
    const used = {fileId, regionId, channel, stokes: name, width, shape: scriptingShapeOf(region)};
    return new AnalysisJob(id, "spatialProfile", appStore, used, [analysis], ([{result}]) => {
        const profile = (result as CARTA.PointProfiles).profiles?.[0];
        const values = profile && ProtobufProcessing.processSpatialProfile(profile).values;
        if (!values) {
            throw new Error("The backend made no profile");
        }
        const {axisType, cdelt, crpix, unit} = profile.lineAxis ?? {};
        const isOffset = axisType === CARTA.ProfileAxisType.Offset;
        return {
            fileId,
            regionId,
            channel,
            stokes: name,
            axisIndices,
            masks,
            shape: used.shape,
            // As the Spatial Profiler shows it
            x: Array.from(values, (_, index) => (index - (isOffset ? (crpix ?? 0) : 0)) * (cdelt ?? 1)),
            xUnit: unit ?? "",
            xType: isOffset ? "Offset" : "Distance",
            y: Array.from(values, value => finiteOrNull(value)),
            yUnit: valueUnit,
            width
        };
    });
}

/** The settings of a histogram job. */
export interface HistogramSettings extends PlaneSettings {
    /** The number of bins. The default is the number that the backend chooses. */
    bins?: number;
    /** The range of the bins, as [min, max]. The default is the range of the data. */
    bounds?: number[];
}

/** What a histogram job returns. */
export interface HistogramResult {
    fileId: number;
    /** It is -1 for the whole image, and null for a shape. */
    regionId: number | null;
    channel: number;
    stokes: string | null;
    binWidth: number;
    firstBinCenter: number;
    /** The number of pixels in each bin. */
    bins: number[];
    mean: number | null;
    stdDev: number | null;
    unit: string;
    /** The place on each axis that the image did not use, by the name of the axis. */
    axisIndices: Record<string, number>;
    /** The masks of the image */
    masks: MaskState[];
    /** The region as it was when the job began, or null for the whole image */
    shape: Required<ScriptingShape> | null;
}

/**
 * Starts a job that gets the histogram of a closed region, or of the whole image (region -1), in one channel.
 *
 * @throws A `ScriptingError` when the image is not open, or when the region or the settings are not valid.
 */
export function startHistogram(id: number, appStore: AppStore, fileId: number, regionId: number | null, given?: HistogramSettings): AnalysisJob<HistogramResult> {
    const frame = openFrameOf(appStore, fileId);
    const settings = settingsGiven(given);
    const region = analysisRegionOf(appStore, frame, regionId, settings.shape, AREA_TYPES, "closed region");
    const channel = channelOf(frame, settings.channel);
    const {name, stokes, polarization} = stokesChoiceOf(frame, settings.stokes);
    const bins = settings.bins ?? null;
    if (bins !== null && !(Number.isInteger(bins) && bins >= 1 && bins <= MAX_HISTOGRAM_BINS)) {
        throw new ScriptingError("invalid_settings", `The number of bins must be a whole number from 1 to ${MAX_HISTOGRAM_BINS}`, "settings.bins");
    }
    const bounds = settings.bounds ?? null;
    if (bounds !== null && !(Array.isArray(bounds) && bounds.length === 2 && bounds.every(value => Number.isFinite(value)) && bounds[0] < bounds[1])) {
        throw new ScriptingError("invalid_settings", "Give the bounds as [min, max], with min below max", "settings.bounds");
    }
    const histogram = {coordinate: "z", isFixedNumBins: bins !== null, numBins: bins ?? -1, isFixedBounds: bounds !== null, minPix: bounds?.[0] ?? 0, maxPix: bounds?.[1] ?? 0};
    const axisIndices = axisIndicesOf(frame);
    const masks = masksOf(frame);
    const valueUnit = valueUnitOf(frame, polarization);
    const used = {fileId, regionId, channel, stokes: name, bins, bounds: bounds && [...bounds], shape: scriptingShapeOf(region)};
    return new AnalysisJob(id, "histogram", appStore, used, [{kind: "histogram", plane: planeToSend(frame, {channel, stokes}), region, histogram}], ([{result}]) => {
        const {binWidth, firstBinCenter, bins: counts, mean, stdDev} = result as CARTA.Histogram.$Properties;
        return {
            fileId,
            regionId,
            channel,
            stokes: name,
            axisIndices,
            masks,
            shape: used.shape,
            binWidth: binWidth ?? 0,
            firstBinCenter: firstBinCenter ?? 0,
            bins: [...(counts ?? [])],
            mean: finiteOrNull(mean),
            stdDev: finiteOrNull(stdDev),
            unit: valueUnit
        };
    });
}
