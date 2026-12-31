import {type CurveFitResult, type CurveModel, curveValues, NUMBERS_PER_TIME, REFERENCE_GHZ} from "analysis_wrapper";
import {CARTA} from "carta-protobuf";
import {isEqual} from "lodash";
import {action, computed, makeObservable, observable} from "mobx";

import {IsoTimePrecision, LineSettings, PlotType, PointShape, RegionId, RelativeTimeReference, RelativeTimeUnit, TimeLabelFormat} from "enums";
import {
    type ConfigurableStore,
    type Persisted,
    REGION_NOT_RESTORED,
    VALID_COORDINATES,
    type WorkspaceConfigurableWidget,
    type WorkspaceIdReader,
    type WorkspaceIdWriter,
    type WorkspaceLayoutConfigurable,
    type WorkspaceLightCurve,
    type WorkspaceLightCurveLimits,
    type WorkspaceLightCurveWidgetConfig
} from "models";
import {AppStore, type DatedElement, type TimeSeriesElement, TimeSeriesStore} from "stores";
import type {FrameStore} from "stores/Frame";
import {type Band, bandKeyOf, BandMode, bandsOf, DEFAULT_BAND_KEYWORD, frequencyOf, MAX_BANDS, UNKNOWN_BAND} from "stores/LightCurve/bands";
import type {FitInput, JointInput} from "stores/LightCurve/CurveFit";
import {hasPeriod, leastOrderOf, MODELS, reportOf, transitCorners, warningsOfFit} from "stores/LightCurve/fitText";
import {LightCurve} from "stores/LightCurve/LightCurve";
import {getLogTicks} from "stores/LightCurve/logTicks";
import {
    DEFAULT_FIT_RADIUS,
    isNoiseRing,
    keyOfElement,
    LIGHT_CURVE_STATISTICS,
    LightCurveMethod,
    type LightCurveSample,
    listTimes,
    MAX_FIT_RADIUS,
    MAX_NEARBY_REGIONS,
    measurementWarningsOf,
    MIN_FIT_RADIUS,
    rangeOf,
    timesText,
    timeTextOf
} from "stores/LightCurve/measurement";
import {periodText} from "stores/LightCurve/periodText";
import {type DisplayUnit, displayUnitOf, formatEta} from "stores/LightCurve/valueText";
import {type MeasuredValue, type Variability, variabilityOf} from "stores/LightCurve/variability";
import {
    convertMjdUtcToScale,
    formatMjdUtcAsIsoInScale,
    formatTimeSeriesTickLabels,
    getRelativeReferenceMjd,
    getRelativeUnitInfo,
    JD_MJD_OFFSET,
    resolveNumericPrecision,
    resolveRelativeTimeUnit,
    SECONDS_PER_DAY,
    timeZoneNameOf,
    timeZoneOffset,
    toFixed
} from "utilities";
import {getDateTicks} from "utilities/axis/channelAxis";

import {type TimeDisplayConfig, TimeDisplayStore} from "../TimeDisplayStore/TimeDisplayStore";
import {isWorkspaceRange} from "../WorkspacePlotRange";

export enum LightCurveTimeFormat {
    /** Dates in UTC, with the digits that tell the times apart */
    Auto = "auto",
    /** ISO 8601 in a time zone */
    Date = "date",
    Mjd = "mjd",
    Jd = "jd",
    Relative = "relative",
    /** The part of a period since a time, from 0 to 1 */
    Phase = "phase",
    Index = "index"
}

export type PeriodUnit = Exclude<RelativeTimeUnit, RelativeTimeUnit.AUTO | RelativeTimeUnit.YEAR>;
export const PERIOD_UNITS: readonly PeriodUnit[] = [RelativeTimeUnit.SECOND, RelativeTimeUnit.MINUTE, RelativeTimeUnit.HOUR, RelativeTimeUnit.DAY];

export type SettingsTab = "measurement" | "plot" | "time-axis" | "times" | "fit" | "period";

export const MAX_LIGHT_CURVES = 10;

/** What a value has to be to count as a detection, and where the arrow of another one starts, in standard deviations */
export const DEFAULT_SIGMA_LEVEL = 3;
export const MIN_SIGMA_LEVEL = 1;
export const MAX_SIGMA_LEVEL = 10;

export enum LightCurveScale {
    Linear = "linear",
    Logarithmic = "logarithmic"
}

/** How a value below the detection limit is drawn */
export enum BelowLimitStyle {
    PalePoints = "pale-points",
    Arrows = "arrows"
}

const CURVE_COLORS = ["auto-blue", "auto-orange", "auto-green", "auto-red", "auto-violet", "auto-sepia", "auto-indigo", "auto-forest", "auto-rose", "auto-turquoise"];

export const NO_ERRORS_TEXT = "This method has no errors. The errors of the parameters come from the scatter around the model.";

export const START_TEXT = "Enter the start time, for example the time of the explosion.";

/** How many pieces the line of a model has */
const MODEL_STEPS = 1000;

/** How much a model can be out of step with the folded curve at the ends of the data, in cycles, and is still drawn */
const MAX_DRIFT = 0.1;

export interface ModelPoint {
    mjdUtc: number;
    x: number;
    y: number;
}

export interface ModelLine {
    curve: LightCurve;
    band: Band;
    /** Whether the fit did not end, so that the line can be wrong */
    isPale: boolean;
    points: ModelPoint[];
}

export interface LightCurvePlotPoint {
    x: number;
    /** The value, or the start of the arrow of an upper limit */
    y: number;
    error?: number;
    /** Whether the value is above the noise. True without an error */
    isDetected: boolean;
    isUpperLimit: boolean;
    bandKey: string;
    sample: LightCurveSample;
}

const METHOD_NAMES: readonly {name: WorkspaceLightCurve["method"]; method: LightCurveMethod; statistic?: CARTA.StatsType}[] = [
    {name: "point-source", method: LightCurveMethod.PointSource},
    {name: "flux-density", method: LightCurveMethod.Statistics, statistic: CARTA.StatsType.FluxDensity},
    {name: "sum", method: LightCurveMethod.Statistics, statistic: CARTA.StatsType.Sum},
    {name: "mean", method: LightCurveMethod.Statistics, statistic: CARTA.StatsType.Mean},
    {name: "maximum", method: LightCurveMethod.Statistics, statistic: CARTA.StatsType.Max}
];

export const SCATTER_TEXT = "The standard deviation divided by the mean";
export const ETA_TEXT = "Changes compared with the errors. About 1 if the source does not change.";

const SECOND_PRECISIONS = {0: IsoTimePrecision.SECOND, 3: IsoTimePrecision.MILLISECOND, 6: IsoTimePrecision.MICROSECOND} as const;

/** Leaves some decimal places of the seconds of a date with a time. */
function cutSeconds(iso: string, digits: number): string {
    const [whole, fraction = ""] = iso.split(".");
    return digits ? `${whole}.${fraction.slice(0, digits).padEnd(digits, "0")}` : whole;
}

/** What a regular layout saves of a light curve widget */
export interface LightCurveWidgetConfig extends TimeDisplayConfig {
    timeFormat: LightCurveTimeFormat;
    plotType: PlotType;
    linePlotPointSize: number;
    lineWidth: number;
    valueScale: LightCurveScale;
    timeAxisScale: LightCurveScale;
    detectionLimit: number;
    belowLimitStyle: BelowLimitStyle;
    upperLimitLevel: number;
    phaseCycles: number;
}

export interface LightCurveWorkspaceLayoutConfig extends LightCurveWidgetConfig {
    widgetId: string;
}

const IsWithin = (value: unknown, min: number, max: number): value is number => typeof value === "number" && value >= min && value <= max;

export class LightCurveWidgetStore
    extends TimeDisplayStore
    implements ConfigurableStore<LightCurveWidgetConfig, Persisted<LightCurveWidgetConfig>>, WorkspaceLayoutConfigurable<LightCurveWorkspaceLayoutConfig>, WorkspaceConfigurableWidget<WorkspaceLightCurveWidgetConfig>
{
    widgetId: string = "";
    /** Never empty */
    @observable.shallow curves: LightCurve[] = [];
    @observable selectedCurveId: number = 1;
    @observable timeFormat: LightCurveTimeFormat = LightCurveTimeFormat.Auto;
    @observable plotType: PlotType = PlotType.POINTS;
    @observable pointSize: number = 3;
    @observable lineWidth: number = 1;
    @observable valueScale: LightCurveScale = LightCurveScale.Linear;
    /** Logarithmic counts only for relative times. */
    @observable timeAxisScale: LightCurveScale = LightCurveScale.Linear;
    /** How many times a folded curve is drawn after itself */
    @observable phaseCycles: 1 | 2 = 2;
    /** The period of the time format "phase", in days. Undefined if the user did not choose one */
    @observable foldPeriod: number | undefined = undefined;
    @observable foldPeriodUnit: PeriodUnit = RelativeTimeUnit.DAY;
    /** When the phase is 0. Undefined for the first time */
    @observable foldEpochMjdUtc: number | undefined = undefined;
    /** The tab that the settings show */
    @observable settingsTab: SettingsTab = "measurement";
    @observable detectionLimit: number = DEFAULT_SIGMA_LEVEL;
    @observable belowLimitStyle: BelowLimitStyle = BelowLimitStyle.PalePoints;
    @observable upperLimitLevel: number = DEFAULT_SIGMA_LEVEL;
    /** The ends of the Y axis that the user typed, in a unit without a prefix. They do not count for another unit. */
    @observable.ref typedLimits: WorkspaceLightCurveLimits | undefined = undefined;
    /** The points that the user hid, by `keyOfElement`. The table still has them. */
    @observable readonly hiddenKeys = observable.set<string>();
    /** The error of the calibration of each image without an own one, in percent of the value. Undefined if it is not known */
    @observable calibrationPercent: number | undefined = undefined;
    /** The errors of the calibration of single images, by the ID of the frame. They count for all curves and all times of the image. */
    @observable readonly imageCalibrations = observable.map<number, number>();
    @observable bandMode: BandMode = BandMode.Automatic;
    /** The keyword of the header for the mode "keyword" */
    @observable bandKeyword: string = DEFAULT_BAND_KEYWORD;
    /** The keys of the bands that the user hid, in all curves */
    @observable readonly hiddenBands = observable.set<string>();
    /** Whether the differences from the models are drawn below the plot */
    @observable hasResiduals: boolean = true;
    /** The band whose fit the settings show. Another one is shown if it has no points. */
    @observable fitBandKey: string | undefined = undefined;
    /** The range that the user zoomed to, in the values of the axes */
    @observable.ref zoom: {xMin?: number; xMax?: number; yMin?: number; yMax?: number} = {};
    private curveCount = 0;

    constructor() {
        super();
        this.curves.push(this.newCurve());
        makeObservable(this);
    }

    private newCurve(settings?: ConstructorParameters<typeof LightCurve>[2]): LightCurve {
        const id = ++this.curveCount;
        const usedColors = new Set(this.curves.map(({color}) => color));
        return new LightCurve(id, CURVE_COLORS.find(color => !usedColors.has(color)) ?? CURVE_COLORS[0], settings);
    }

    @computed get selectedCurve(): LightCurve {
        return this.curves.find(({id}) => id === this.selectedCurveId) ?? this.curves[0];
    }

    /** Adds a curve with the settings of the selected one, and selects it. */
    @action addCurve = () => {
        if (this.curves.length >= MAX_LIGHT_CURVES) {
            return;
        }
        const {regionId, method, statistic, coordinate, fitRadius, noiseRing, nearbyRegionIds, isBackgroundFitted, isPositionFitted} = this.selectedCurve;
        const curve = this.newCurve({regionId, method, statistic, coordinate, fitRadius, noiseRing, nearbyRegionIds, isBackgroundFitted, isPositionFitted});
        this.curves.push(curve);
        this.selectedCurveId = curve.id;
    };

    @action removeCurve = (curve: LightCurve) => {
        const index = this.curves.indexOf(curve);
        if (index < 0 || this.curves.length === 1) {
            return;
        }
        curve.cancel();
        curve.fit.cancel();
        curve.periods.cancel();
        this.curves.splice(index, 1);
        if (this.selectedCurveId === curve.id) {
            this.selectedCurveId = this.curves[Math.max(0, index - 1)].id;
        }
    };

    /** Stops all that the curves calculate. */
    cancel() {
        this.curves.forEach(curve => {
            curve.cancel();
            curve.fit.cancel();
            curve.periods.cancel();
        });
    }

    @action selectCurve = (curve: LightCurve) => {
        this.selectedCurveId = curve.id;
    };

    @action setTimeFormat = (format: LightCurveTimeFormat) => {
        this.timeFormat = format;
        this.resetZoomX();
    };

    @action setTimeAxisScale = (scale: LightCurveScale) => {
        this.timeAxisScale = scale;
    };

    /** Whether the time axis shows the days since a time, and both axes are logarithmic, so that a power law is a straight line */
    showsPowerLaws(startMjdUtc: number): boolean {
        return this.isTimeLogarithmic && this.isLogarithmic && this.referenceDate === startMjdUtc;
    }

    @action showPowerLaws = (startMjdUtc: number) => {
        this.setRelativeTimeReference(RelativeTimeReference.CUSTOM);
        this.setRelativeReferenceMjdUtc(startMjdUtc);
        this.setRelativeTimeUnit(RelativeTimeUnit.DAY);
        this.setTimeAxisScale(LightCurveScale.Logarithmic);
        this.setValueScale(LightCurveScale.Logarithmic);
        this.setTimeFormat(LightCurveTimeFormat.Relative);
    };

    @action setSettingsTab = (tab: SettingsTab) => {
        this.settingsTab = tab;
    };

    @action setPhaseCycles = (cycles: 1 | 2) => {
        this.phaseCycles = cycles;
        this.resetZoomX();
    };

    @action setFoldPeriod = (days: number | undefined) => {
        this.foldPeriod = days;
    };

    @action setFoldPeriodUnit = (unit: PeriodUnit) => {
        this.foldPeriodUnit = unit;
    };

    @action setFoldEpoch = (mjdUtc: number | undefined) => {
        this.foldEpochMjdUtc = mjdUtc;
    };

    /** Folds the curves at a period in days. Without a time of phase 0, the present one stays. */
    @action foldAt = (days: number, epochMjdUtc = this.foldEpochMjdUtc) => {
        this.foldPeriod = days;
        this.foldEpochMjdUtc = epochMjdUtc;
        if (this.timeFormat !== LightCurveTimeFormat.Phase) {
            this.setTimeFormat(LightCurveTimeFormat.Phase);
        }
    };

    /** Fits what suits the method of the search to all bands of a curve, from a period in days: a transit to dips, or else sines. */
    @action fitPeriodTo = ({fit, periods}: LightCurve, period: number) => {
        const {method, terms} = periods.settings;
        const model = method === "box" ? "transit" : "sine";
        fit.fitPeriodic(model, method === "lomb-scargle" ? terms : 1, this.unit, new Map(this.bands.map(({key}) => [key, period])));
    };

    /** Whether the curves are folded at a period, with a phase of 0 at a time of any cycle */
    isFoldedAt(days: number, epochMjdUtc: number): boolean {
        const cycles = (epochMjdUtc - this.foldEpoch) / days;
        return this.isFolded && Math.abs(this.foldPeriod! / days - 1) < 1e-9 && Math.abs(cycles - Math.round(cycles)) < 1e-6;
    }

    /** Fits another model to a curve. A sine and a transit start from the period that is known already. */
    @action setModel = (curve: LightCurve, model: CurveModel | undefined, degree?: number) => {
        const {fit, periods} = curve;
        if (!hasPeriod(model)) {
            fit.setModel(model, degree);
            return;
        }
        const isSame = fit.model === model;
        // The highest peak of dips can be far from that of sines.
        const isSuited = (periods.settings.method === "box") === (model === "transit");
        const chosen = isSuited ? periods.periodOf(this.searchInputOf(curve)) : periods.chosenPeriod;
        const known = this.bands.flatMap((band): [string, number][] => {
            const parameters = isSame ? this.fitOf(curve, band)?.parameters : undefined;
            const period = parameters?.at(-1)?.value ?? chosen;
            return period === undefined ? [] : [[band.key, period]];
        });
        fit.fitPeriodic(model, degree ?? leastOrderOf(model), this.unit, new Map(known));
    };

    /** Fits all bands of a curve together, or each one alone. A period stays. */
    @action setFitTogether = (curve: LightCurve, isTogether: boolean) => {
        this.setModel(curve, curve.fit.model, curve.fit.degree);
        curve.fit.setTogether(isTogether);
    };

    /** The time axis follows the start time if it counted from the old one. */
    @action setFitStart = ({fit}: LightCurve, mjdUtc: number | undefined) => {
        const isFollowing = fit.startMjdUtc !== undefined && mjdUtc !== undefined && this.showsPowerLaws(fit.startMjdUtc);
        fit.setStart(mjdUtc);
        if (isFollowing) {
            this.showPowerLaws(mjdUtc);
        }
    };

    @action setPlotType = (plotType: PlotType) => {
        this.plotType = plotType;
    };

    @action setPointSize = (size: number) => {
        this.pointSize = size;
    };

    @action setLineWidth = (width: number) => {
        this.lineWidth = width;
    };

    @action setValueScale = (scale: LightCurveScale) => {
        this.valueScale = scale;
        if (this.isLogarithmic && !((this.zoom.yMin ?? 1) > 0)) {
            this.zoom = {...this.zoom, yMin: undefined, yMax: undefined};
        }
    };

    @action setDetectionLimit = (sigmas: number) => {
        this.detectionLimit = sigmas;
    };

    @action setBelowLimitStyle = (style: BelowLimitStyle) => {
        this.belowLimitStyle = style;
    };

    @action setUpperLimitLevel = (sigmas: number) => {
        this.upperLimitLevel = sigmas;
    };

    @action setBandMode = (mode: BandMode) => {
        this.bandMode = mode;
        this.hiddenBands.clear();
    };

    @action setBandKeyword = (keyword: string) => {
        this.bandKeyword = keyword;
        this.hiddenBands.clear();
    };

    @action toggleBand = ({key}: Band) => {
        if (!this.hiddenBands.delete(key)) {
            this.hiddenBands.add(key);
        }
    };

    @action setHasResiduals = (hasResiduals: boolean) => {
        this.hasResiduals = hasResiduals;
    };

    @action setFitBand = (key: string) => {
        this.fitBandKey = key;
    };

    get isLogarithmic(): boolean {
        return this.valueScale === LightCurveScale.Logarithmic;
    }

    /** Whether values below the detection limit are arrows. A logarithmic axis cannot show those of 0 and below, so it always has arrows. */
    get hasArrows(): boolean {
        return this.isLogarithmic || this.belowLimitStyle === BelowLimitStyle.Arrows;
    }

    /** The ends of the Y axis that the user typed, in `unit`. An end that the axis cannot have is left out. */
    @computed get limits(): {min?: number; max?: number} {
        const {typedLimits, unit, isLogarithmic} = this;
        const usable = (end: number | undefined) => (typedLimits?.unit === unit && !(isLogarithmic && end !== undefined && end <= 0) ? end : undefined);
        return {min: usable(typedLimits?.min), max: usable(typedLimits?.max)};
    }

    /** Sets the ends of the Y axis, in `unit`. Undefined is automatic. */
    @action setLimits = ({min, max}: {min?: number; max?: number}) => {
        this.typedLimits = min === undefined && max === undefined ? undefined : {...(min === undefined ? {} : {min}), ...(max === undefined ? {} : {max}), unit: this.unit};
        this.zoom = {...this.zoom, yMin: undefined, yMax: undefined};
    };

    /** Changes the settings of the selected curve. The values are others then, so the range that the user zoomed to means nothing any more. */
    @action changeCurve = (settings: Parameters<LightCurve["set"]>[0]) => {
        const {method, statistic, coordinate} = this.selectedCurve;
        this.selectedCurve.set(settings);
        const {selectedCurve} = this;
        if (selectedCurve.method !== method || selectedCurve.statistic !== statistic || selectedCurve.coordinate !== coordinate) {
            this.zoom = {...this.zoom, yMin: undefined, yMax: undefined};
        }
    };

    @action setZoom = (zoom: LightCurveWidgetStore["zoom"]) => {
        this.zoom = zoom;
    };

    @action toggleHidden = (sample: LightCurveSample) => {
        const key = keyOfElement(sample.element);
        if (!this.hiddenKeys.delete(key)) {
            this.hiddenKeys.add(key);
        }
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
    totalErrorOf({element, value, error}: LightCurveSample): number | undefined {
        const percent = this.calibrationOf(element);
        return error === undefined || value === undefined || !percent ? error : Math.hypot(error, (value * percent) / 100);
    }

    @action showAll = () => {
        this.hiddenKeys.clear();
    };

    toConfig = (): LightCurveWidgetConfig => ({
        ...this.toTimeDisplayConfig(),
        timeFormat: this.timeFormat,
        plotType: this.plotType,
        linePlotPointSize: this.pointSize,
        lineWidth: this.lineWidth,
        valueScale: this.valueScale,
        timeAxisScale: this.timeAxisScale,
        detectionLimit: this.detectionLimit,
        belowLimitStyle: this.belowLimitStyle,
        upperLimitLevel: this.upperLimitLevel,
        phaseCycles: this.phaseCycles
    });

    @action applyConfig = (config: Persisted<LightCurveWidgetConfig>) => {
        this.applyTimeDisplayConfig(config ?? {});
        const {timeFormat, plotType, linePlotPointSize, lineWidth, valueScale, timeAxisScale, detectionLimit, belowLimitStyle, upperLimitLevel, phaseCycles} = config ?? {};
        if (Object.values(LightCurveTimeFormat).includes(timeFormat as LightCurveTimeFormat)) {
            this.timeFormat = timeFormat as LightCurveTimeFormat;
        }
        if (Object.values(PlotType).includes(plotType as PlotType)) {
            this.plotType = plotType as PlotType;
        }
        if (IsWithin(linePlotPointSize, LineSettings.MIN_POINT_SIZE, LineSettings.MAX_POINT_SIZE)) {
            this.pointSize = linePlotPointSize;
        }
        if (IsWithin(lineWidth, LineSettings.MIN_WIDTH, LineSettings.MAX_WIDTH)) {
            this.lineWidth = lineWidth;
        }
        if (Object.values(LightCurveScale).includes(valueScale as LightCurveScale)) {
            this.valueScale = valueScale as LightCurveScale;
        }
        if (Object.values(LightCurveScale).includes(timeAxisScale as LightCurveScale)) {
            this.timeAxisScale = timeAxisScale as LightCurveScale;
        }
        if (IsWithin(detectionLimit, MIN_SIGMA_LEVEL, MAX_SIGMA_LEVEL)) {
            this.detectionLimit = detectionLimit;
        }
        if (Object.values(BelowLimitStyle).includes(belowLimitStyle as BelowLimitStyle)) {
            this.belowLimitStyle = belowLimitStyle as BelowLimitStyle;
        }
        if (IsWithin(upperLimitLevel, MIN_SIGMA_LEVEL, MAX_SIGMA_LEVEL)) {
            this.upperLimitLevel = upperLimitLevel;
        }
        if (phaseCycles === 1 || phaseCycles === 2) {
            this.phaseCycles = phaseCycles;
        }
    };

    toWorkspaceLayoutConfig = (): LightCurveWorkspaceLayoutConfig => ({...this.toConfig(), widgetId: this.widgetId});

    applyWorkspaceLayoutConfig = (config: Persisted<LightCurveWorkspaceLayoutConfig>) => {
        this.applyConfig(config);
        if (typeof config?.widgetId === "string" && config.widgetId) {
            this.widgetId = config.widgetId;
        }
    };

    toWorkspaceConfig = (ids: WorkspaceIdWriter): WorkspaceLightCurveWidgetConfig => {
        const curves = this.curves.map(({regionId, method, statistic, coordinate, fitRadius, noiseRing, nearbyRegionIds, isBackgroundFitted, isPositionFitted, fit, periods}) => ({
            ...(regionId > 0 ? {regionId} : {}),
            method: METHOD_NAMES.find(entry => entry.method === method && (entry.statistic === undefined || entry.statistic === statistic))!.name,
            coordinate,
            fitRadius,
            noiseRing: [noiseRing[0], noiseRing[1]] as [number, number],
            ...(nearbyRegionIds.length ? {nearbyRegionIds: Array.from(nearbyRegionIds)} : {}),
            backgroundFitted: isBackgroundFitted,
            positionFitted: isPositionFitted,
            ...(fit.model ? {fit: fit.toWorkspace()} : {}),
            ...(periods.toWorkspace() ? {periodSearch: periods.toWorkspace()} : {})
        }));
        const hiddenTimes = Array.from(this.hiddenKeys).flatMap(key => {
            const [frameId, timeIndex] = key.split(":").map(Number);
            const frame = AppStore.Instance.frames.find(({id}) => id === frameId);
            const imageId = frame && ids.imageIdOf(frame.frameInfo.fileId);
            return imageId === undefined ? [] : [{imageId, timeIndex}];
        });
        const imageCalibrations = Array.from(this.imageCalibrations).flatMap(([frameId, percent]) => {
            const frame = AppStore.Instance.frames.find(({id}) => id === frameId);
            const imageId = frame && ids.imageIdOf(frame.frameInfo.fileId);
            return imageId === undefined ? [] : [{imageId, percent}];
        });
        const {xMin, xMax, yMin, yMax} = this.zoom;
        return {
            curves,
            selectedCurve: this.curves.indexOf(this.selectedCurve),
            ...(hiddenTimes.length ? {hiddenTimes} : {}),
            ...(this.foldPeriod === undefined ? {} : {foldPeriodDays: this.foldPeriod}),
            ...(this.foldPeriodUnit === RelativeTimeUnit.DAY ? {} : {foldPeriodUnit: this.foldPeriodUnit}),
            ...(this.foldEpochMjdUtc === undefined ? {} : {foldEpochMjdUtc: this.foldEpochMjdUtc}),
            ...(this.calibrationPercent === undefined ? {} : {calibrationPercent: this.calibrationPercent}),
            ...(imageCalibrations.length ? {imageCalibrations} : {}),
            ...(this.typedLimits ? {valueLimits: this.typedLimits} : {}),
            ...(this.hasResiduals ? {} : {residualsVisible: false}),
            ...(this.bandMode === BandMode.Automatic ? {} : {bandMode: this.bandMode}),
            ...(this.bandMode === BandMode.Keyword ? {bandKeyword: this.bandKeyword} : {}),
            ...(this.hiddenBands.size ? {hiddenBands: Array.from(this.hiddenBands)} : {}),
            ...(isWorkspaceRange(xMin, xMax) ? {minX: xMin, maxX: xMax} : {}),
            ...(isWorkspaceRange(yMin, yMax) ? {minY: yMin, maxY: yMax} : {})
        };
    };

    @action applyWorkspaceBinding = ({curves}: WorkspaceLightCurveWidgetConfig, ids: WorkspaceIdReader): string[] => {
        if (!curves?.length) {
            return [];
        }
        const problems = new Set<string>();
        this.cancel();
        this.curves = [];
        for (const {regionId, method, coordinate, fitRadius: savedRadius, noiseRing, nearbyRegionIds, backgroundFitted: isBackgroundFitted, positionFitted: isPositionFitted, fit, periodSearch} of curves.slice(0, MAX_LIGHT_CURVES)) {
            const restoredId = regionId === undefined ? undefined : ids.regionIdOf(undefined, regionId);
            if (regionId !== undefined && restoredId === undefined) {
                problems.add(REGION_NOT_RESTORED);
            }
            const nearbyIds = (nearbyRegionIds ?? []).slice(0, MAX_NEARBY_REGIONS).map(id => ids.regionIdOf(undefined, id));
            if (nearbyIds.includes(undefined)) {
                problems.add(REGION_NOT_RESTORED);
            }
            const entry = METHOD_NAMES.find(({name}) => name === method) ?? METHOD_NAMES[0];
            const fitRadius = IsWithin(savedRadius, MIN_FIT_RADIUS, MAX_FIT_RADIUS) ? savedRadius : DEFAULT_FIT_RADIUS;
            const curve = this.newCurve({
                regionId: restoredId ?? RegionId.ACTIVE,
                method: entry.method,
                ...(entry.statistic === undefined ? {} : {statistic: entry.statistic}),
                ...(VALID_COORDINATES.includes(coordinate ?? "") ? {coordinate} : {}),
                fitRadius,
                ...(Array.isArray(noiseRing) && noiseRing.length === 2 && isNoiseRing(noiseRing, fitRadius) ? {noiseRing} : {}),
                nearbyRegionIds: nearbyIds.filter(id => id !== undefined),
                isBackgroundFitted: isBackgroundFitted === true,
                isPositionFitted: isPositionFitted !== false
            });
            curve.fit.applyWorkspace(fit);
            curve.periods.applyWorkspace(periodSearch);
            this.curves.push(curve);
        }
        return Array.from(problems);
    };

    @action applyWorkspaceConfig = (
        {selectedCurve, hiddenTimes, calibrationPercent, imageCalibrations, valueLimits, residualsVisible: hasResiduals, bandMode, bandKeyword, hiddenBands, foldPeriodDays, foldPeriodUnit, foldEpochMjdUtc}: WorkspaceLightCurveWidgetConfig,
        ids: WorkspaceIdReader
    ): string[] => {
        this.selectedCurveId = (this.curves[selectedCurve ?? 0] ?? this.curves[0]).id;
        this.hiddenKeys.clear();
        for (const {imageId, timeIndex} of hiddenTimes ?? []) {
            const fileId = ids.fileIdOf(imageId);
            const frame = fileId === undefined ? undefined : AppStore.Instance.getFrame(fileId);
            if (frame) {
                this.hiddenKeys.add(keyOfElement({frame, timeIndex}));
            }
        }
        this.foldPeriod = IsWithin(foldPeriodDays, Number.MIN_VALUE, Number.MAX_VALUE) ? foldPeriodDays : undefined;
        this.foldPeriodUnit = PERIOD_UNITS.find(unit => unit === foldPeriodUnit) ?? RelativeTimeUnit.DAY;
        this.foldEpochMjdUtc = typeof foldEpochMjdUtc === "number" && isFinite(foldEpochMjdUtc) ? foldEpochMjdUtc : undefined;
        this.calibrationPercent = IsWithin(calibrationPercent, 0, 100) ? calibrationPercent : undefined;
        this.hasResiduals = hasResiduals !== false;
        this.bandMode = Object.values(BandMode).find(mode => mode === bandMode) ?? BandMode.Automatic;
        this.bandKeyword = (typeof bandKeyword === "string" && bandKeyword.trim()) || DEFAULT_BAND_KEYWORD;
        this.hiddenBands.replace(Array.isArray(hiddenBands) ? hiddenBands.filter(key => typeof key === "string") : []);
        const {min, max, unit} = valueLimits ?? {};
        const isInOrder = min === undefined || max === undefined || min < max;
        this.typedLimits = valueLimits && typeof unit === "string" && isInOrder ? valueLimits : undefined;
        this.imageCalibrations.clear();
        for (const {imageId, percent} of imageCalibrations ?? []) {
            const fileId = ids.fileIdOf(imageId);
            const frame = fileId === undefined ? undefined : AppStore.Instance.getFrame(fileId);
            if (frame && IsWithin(percent, 0, 100)) {
                this.imageCalibrations.set(frame.id, percent);
            }
        }
        return [];
    };

    applyWorkspaceView = ({minX, maxX, minY, maxY}: WorkspaceLightCurveWidgetConfig) => {
        this.setZoom({...(isWorkspaceRange(minX, maxX) ? {xMin: minX, xMax: maxX} : {}), ...(isWorkspaceRange(minY, maxY) ? {yMin: minY, yMax: maxY} : {})});
    };

    /** Whether each time has a date. If not, only the values of the file and the index can be shown. */
    @computed get hasDates(): boolean {
        return TimeSeriesStore.Instance.measurableElements.every(({mjdUtc}) => mjdUtc !== undefined);
    }

    get effectiveTimeFormat(): LightCurveTimeFormat {
        if (!this.hasDates) {
            return LightCurveTimeFormat.Index;
        }
        // A layout has the format, but not the period.
        return this.timeFormat === LightCurveTimeFormat.Phase && this.foldPeriod === undefined ? LightCurveTimeFormat.Auto : this.timeFormat;
    }

    @computed private get firstDate(): number {
        return TimeSeriesStore.Instance.measurableElements.reduce((first, {mjdUtc}) => Math.min(first, mjdUtc ?? Infinity), Infinity);
    }

    /** What relative times are relative to, as MJD in UTC */
    @computed private get referenceDate(): number {
        const dated = TimeSeriesStore.Instance.measurableElements.filter((element): element is DatedElement => element.mjdUtc !== undefined);
        return getRelativeReferenceMjd([{mjdUtc: this.firstDate}, ...dated], this);
    }

    @computed private get relativeUnit(): {seconds: number; suffix: string} {
        const days = TimeSeriesStore.Instance.measurableElements.map(({mjdUtc}) => (mjdUtc ?? this.referenceDate) - this.referenceDate);
        return getRelativeUnitInfo(resolveRelativeTimeUnit(days, this.relativeTimeUnit));
    }

    /** The time zone of dates, such as "UTC" or "Asia/Taipei" */
    @computed get timeZone(): string {
        return this.timeFormat === LightCurveTimeFormat.Date ? timeZoneNameOf(this) : "UTC";
    }

    /** What a place on the X axis means. A zoomed range of another axis means nothing. */
    @computed get axisKey(): string {
        const {effectiveTimeFormat: format, timeScale} = this;
        const isRelative = format === LightCurveTimeFormat.Relative;
        const cycles = format === LightCurveTimeFormat.Phase ? [this.phaseCycles] : [];
        return [format, timeScale, ...cycles, ...(isRelative ? [this.referenceDate, this.relativeUnit.suffix, this.timeAxisScale] : [])].join();
    }

    /** Where the times are on the X axis, also those without a value */
    @computed get timePositions(): number[] {
        return TimeSeriesStore.Instance.measurableElements.flatMap(({mjdUtc}, index) => this.cyclesOf(this.positionOf(mjdUtc, index)));
    }

    /** Whether the time axis is the phase of a period */
    get isFolded(): boolean {
        return this.effectiveTimeFormat === LightCurveTimeFormat.Phase;
    }

    /** Whether the plot shows a part of the phases. It does not choose times for a fit, because each part has times of all cycles. */
    get isPhaseZoomed(): boolean {
        return this.isFolded && (this.zoom.xMin !== undefined || this.zoom.xMax !== undefined);
    }

    /** When the phase is 0, as MJD in UTC */
    get foldEpoch(): number {
        return this.foldEpochMjdUtc ?? this.firstDate;
    }

    /** The places of a position on the X axis. A folded curve can be drawn twice. */
    cyclesOf(x: number): number[] {
        return this.isFolded && this.phaseCycles === 2 ? [x, x + 1] : [x];
    }

    private phaseOf(mjdUtc: number): number {
        const cycles = (mjdUtc - this.foldEpoch) / (this.foldPeriod ?? NaN);
        const phase = cycles - Math.floor(cycles);
        // A time just before a cycle can be rounded to the next one.
        return phase === 1 ? 0 : phase;
    }

    /** Such as "phase 0.753". Empty for another axis */
    phaseTextOf(mjdUtc: number | undefined): string {
        return this.isFolded && mjdUtc !== undefined ? `phase ${this.phaseOf(mjdUtc).toFixed(3)}` : "";
    }

    /** Shows all times again if none is in the zoomed range any more, such as after the images of the series are others. */
    @action dropEmptyZoom = () => {
        const {xMin = -Infinity, xMax = Infinity} = this.zoom;
        const {timePositions} = this;
        if (timePositions.length && !timePositions.some(x => x >= xMin && x <= xMax)) {
            this.zoom = {...this.zoom, xMin: undefined, xMax: undefined};
        }
    };

    /** Shows all times after the X axis got another meaning. */
    @action resetZoomX = () => {
        this.zoom = {...this.zoom, xMin: undefined, xMax: undefined};
    };

    get isTimeLogarithmic(): boolean {
        return this.timeAxisScale === LightCurveScale.Logarithmic && this.effectiveTimeFormat === LightCurveTimeFormat.Relative;
    }

    /** Where a time is on the X axis. A logarithmic axis has the logarithm of the time to the base 10, and NaN for a time that is not after 0. */
    positionOf = (mjdUtc: number | undefined, index: number): number => {
        const time = this.axisValueOf(mjdUtc, index);
        return !this.isTimeLogarithmic ? time : time > 0 ? Math.log10(time) : NaN;
    };

    /** A time as a number of the X axis */
    private axisValueOf(mjdUtc: number | undefined, index: number): number {
        switch (this.effectiveTimeFormat) {
            case LightCurveTimeFormat.Index:
                return index;
            case LightCurveTimeFormat.Phase:
                return this.phaseOf(mjdUtc!);
            case LightCurveTimeFormat.Jd:
                return convertMjdUtcToScale(mjdUtc!, this.timeScale) + JD_MJD_OFFSET;
            case LightCurveTimeFormat.Mjd:
                return convertMjdUtcToScale(mjdUtc!, this.timeScale);
            case LightCurveTimeFormat.Relative:
                return ((convertMjdUtcToScale(mjdUtc!, this.timeScale) - convertMjdUtcToScale(this.referenceDate, this.timeScale)) * SECONDS_PER_DAY) / this.relativeUnit.seconds;
            default:
                return mjdUtc!;
        }
    }

    get timeLabel(): string {
        switch (this.effectiveTimeFormat) {
            case LightCurveTimeFormat.Index:
                return "Index";
            case LightCurveTimeFormat.Relative:
                return `Time since ${formatMjdUtcAsIsoInScale(this.referenceDate, this.timeScale, 0).replace("T", " ")} ${this.timeScale} (${this.relativeUnit.suffix})`;
            case LightCurveTimeFormat.Phase:
                return `Phase (period ${this.foldPeriodText}, phase 0 at MJD ${this.foldEpoch.toFixed(4)})`;
            default:
                return this.timeName;
        }
    }

    /** Such as "0.481246 d". More digits would change no phase that can be seen. */
    get foldPeriodText(): string {
        const {seconds, suffix} = getRelativeUnitInfo(this.foldPeriodUnit);
        const [period, span] = [this.foldPeriod ?? NaN, this.foldSpan].map(days => (days * SECONDS_PER_DAY) / seconds);
        return `${Number(periodText(period, span))} ${suffix}`;
    }

    /** The name of what `timeTextOf` writes, for a narrow column */
    get timeName(): string {
        switch (this.effectiveTimeFormat) {
            case LightCurveTimeFormat.Index:
                return this.hasDates ? "Time (UTC)" : "Time";
            case LightCurveTimeFormat.Mjd:
                return `MJD (${this.timeScale})`;
            case LightCurveTimeFormat.Jd:
                return `JD (${this.timeScale})`;
            case LightCurveTimeFormat.Relative:
                return "Relative time";
            default:
                return `Time (${this.timeZone})`;
        }
    }

    /** The decimal places of the seconds that tell the dates apart */
    @computed private get secondDigits(): 0 | 3 | 6 {
        const dates = new Set(TimeSeriesStore.Instance.measurableElements.map(({isoUtc}) => isoUtc));
        const isEnough = (digits: number) => new Set(Array.from(dates, date => cutSeconds(date, digits))).size === dates.size;
        return isEnough(0) ? 0 : isEnough(3) ? 3 : 6;
    }

    /** Whether different times are written in the same way */
    @computed get hasTimeCollisions(): boolean {
        const elements = TimeSeriesStore.Instance.measurableElements.filter(({mjdUtc}) => mjdUtc !== undefined);
        return new Set(elements.map(this.timeTextOf)).size < new Set(elements.map(({mjdUtc}) => mjdUtc)).size;
    }

    /** The decimal places of the times that are numbers */
    @computed private get timeDigits(): number {
        const isRelative = this.effectiveTimeFormat === LightCurveTimeFormat.Relative;
        return (
            this.numericTimePrecision ??
            Math.max(
                isRelative ? 3 : 5,
                resolveNumericPrecision(
                    TimeSeriesStore.Instance.measurableElements.map(({mjdUtc}, index) => this.axisValueOf(mjdUtc, index)),
                    null
                )
            )
        );
    }

    /** Writes a time as the X axis has it. The index says nothing about a time, so its date is written instead. */
    timeTextOf = (element: TimeSeriesElement): string => {
        return element.mjdUtc === undefined ? timeTextOf(element) : this.dateTextOf(element.mjdUtc, element.isoUtc);
    };

    /** As `timeTextOf`, for any time */
    dateTextOf(mjdUtc: number, isoUtc: string): string {
        const {effectiveTimeFormat: format} = this;
        if (format === LightCurveTimeFormat.Auto || format === LightCurveTimeFormat.Index || format === LightCurveTimeFormat.Phase) {
            return cutSeconds(isoUtc, this.secondDigits).replace("T", " ");
        }
        if (format === LightCurveTimeFormat.Date) {
            const precision = this.isoTimePrecision === IsoTimePrecision.AUTO ? SECOND_PRECISIONS[this.secondDigits] : this.isoTimePrecision;
            const {timeZoneMode, ianaTimeZone, relativeTimeUnit} = this;
            return formatTimeSeriesTickLabels([{mjdUtc, isoUtc}], {timeLabelFormat: TimeLabelFormat.ISO, timeZoneMode, ianaTimeZone, isoTimePrecision: precision, relativeTimeUnit})[0];
        }
        const position = this.axisValueOf(mjdUtc, 0);
        const text = position.toFixed(this.timeDigits);
        return format === LightCurveTimeFormat.Relative ? `${position > 0 ? "+" : ""}${text} ${this.relativeUnit.suffix}` : text;
    }

    /** The marks of an axis of dates, or of a logarithmic one. Undefined for other numbers */
    @computed get getTimeTicks(): ((min: number, max: number) => {value: number; label: string}[]) | undefined {
        const {effectiveTimeFormat, timeZone} = this;
        if (this.isTimeLogarithmic) {
            return getLogTicks;
        }
        if (effectiveTimeFormat !== LightCurveTimeFormat.Date && effectiveTimeFormat !== LightCurveTimeFormat.Auto) {
            return undefined;
        }
        return timeZone === "UTC" ? getDateTicks : (min, max) => getDateTicks(min, max, undefined, mjdUtc => timeZoneOffset(mjdUtc, timeZone));
    }

    /** The unit that the curves are drawn in. Curves with another one are not drawn. */
    @computed get unit(): string {
        for (const {samples} of [this.selectedCurve, ...this.curves]) {
            const measured = samples.find(({value}) => value !== undefined);
            if (measured) {
                return measured.unit;
            }
        }
        return "";
    }

    /** What the values of the selected curve are. A point source without a flux density has its peak, in the unit of the image. */
    get valueLabel(): string {
        const {method, statistic} = this.selectedCurve;
        if (method === LightCurveMethod.PointSource) {
            return this.unit === "" || this.unit === "Jy" ? "Flux density" : "Peak";
        }
        return LIGHT_CURVE_STATISTICS.find(({value}) => value === statistic)?.label ?? "";
    }

    /** The region of a curve, with the other parts of its name in which the curves differ */
    shortNameOf(curve: LightCurve): string {
        const isNeeded = (_: string, i: number) => i === 0 || new Set(this.curves.map(({nameParts}) => nameParts[i])).size > 1;
        return curve.nameParts
            .filter(isNeeded)
            .filter(part => part)
            .join(", ");
    }

    /** Whether a curve has a method that gives errors */
    get hasErrors(): boolean {
        return this.curves.some(({method}) => method === LightCurveMethod.PointSource);
    }

    /** The unit of the plot and of the texts. The table that is saved has `unit`. */
    @computed get displayUnit(): DisplayUnit {
        const {unit} = this;
        return displayUnitOf(
            unit,
            this.curves.flatMap(curve => this.shownSamplesOf(curve).map(({value}) => value))
        );
    }

    /** The bands of all curves together, and what divides them. There are none if there are too many of them. */
    @computed private get division(): {bands: Band[]; mode: BandMode; problem?: string} {
        const {bandMode, bandKeyword} = this;
        const measured = this.curves.flatMap(({samples}) => samples.filter(({value}) => value !== undefined));
        const bands = bandsOf(measured, bandMode, bandKeyword);
        if (bands.length <= MAX_BANDS) {
            return {bands, mode: bandMode};
        }
        const count = bands.filter(({key}) => key !== UNKNOWN_BAND).length;
        const reason = bandMode === BandMode.Keyword ? `${bandKeyword} has ${count} different values` : `The images have ${count} different bands`;
        return {bands: bandsOf(measured, BandMode.None, bandKeyword), mode: BandMode.None, problem: `${reason}, so the curve is not divided. The limit is ${MAX_BANDS} bands.`};
    }

    /** There is always one if there is a value. */
    get bands(): Band[] {
        return this.division.bands;
    }

    /** Why the curves are not divided as the user chose */
    get bandProblem(): string | undefined {
        return this.division.problem;
    }

    private bandKeyOf(sample: LightCurveSample): string {
        return bandKeyOf(sample, this.division.mode, this.bandKeyword);
    }

    bandOf(sample: LightCurveSample): Band | undefined {
        const key = this.bandKeyOf(sample);
        return this.bands.find(band => band.key === key);
    }

    /** With several curves, the color is that of the curve, and the shape that of the band. With one, each band has a color too. */
    styleOf(curve: LightCurve, band: Band): {color: string; shape: PointShape} {
        const {curves, bands} = this;
        return {color: curves.length > 1 || bands.length === 1 ? curve.color : band.color, shape: bands.length === 1 ? PointShape.Circle : band.shape};
    }

    /** Such as "92–108 GHz". Empty if there is only one band */
    bandNameOf(sample: LightCurveSample): string {
        const band = this.bands.length > 1 ? this.bandOf(sample) : undefined;
        return band ? `${band.label}${band.unit}` : "";
    }

    /** One band has no label to show it again, so it is never hidden. */
    isBandHidden({key}: Band): boolean {
        return this.bands.length > 1 && this.hiddenBands.has(key);
    }

    /** Returns the measurements that are drawn, with their places in the time axis. */
    private shownSamplesOf(curve: LightCurve) {
        const hidden = new Set(this.bands.filter(band => this.isBandHidden(band)).map(({key}) => key));
        const samples = this.usedSamplesOf(curve);
        return hidden.size ? samples.filter(sample => !hidden.has(this.bandKeyOf(sample))) : samples;
    }

    /** Returns the measurements with a value that the user did not hide, with their places in the time axis. Those in another unit are left out. */
    private usedSamplesOf(curve: LightCurve): (LightCurveSample & {value: number; index: number})[] {
        return curve.samples.flatMap((sample, index) => {
            const {value, unit, element} = sample;
            return value === undefined || !isFinite(value) || unit !== this.unit || this.hiddenKeys.has(keyOfElement(element)) ? [] : [{...sample, value, index}];
        });
    }

    /** By curve and by the key of the band. The pointer asks for them at each move. */
    @computed private get variabilities(): Map<LightCurve, Map<string, Variability>> {
        return new Map(
            this.curves.map(curve => {
                const values = new Map<string, MeasuredValue[]>();
                for (const sample of this.usedSamplesOf(curve)) {
                    const {value, error, element} = sample;
                    const key = this.bandKeyOf(sample);
                    const ofBand = values.get(key) ?? [];
                    ofBand.push({value, error, calibration: (this.calibrationOf(element) ?? 0) / 100, calibratedWith: element.frame});
                    values.set(key, ofBand);
                }
                return [curve, new Map(Array.from(values, ([key, ofBand]) => [key, variabilityOf(ofBand, isSigned(curve))!]))];
            })
        );
    }

    /** The mean of a band of a curve, and how much it changes. Undefined without a value */
    variabilityOf(curve: LightCurve, {key}: Band): Variability | undefined {
        return this.variabilities.get(curve)?.get(key);
    }

    @computed private get points(): Map<LightCurve, LightCurvePlotPoint[]> {
        return new Map(this.curves.map(curve => [curve, this.findPoints(curve)]));
    }

    /** What is drawn of a curve */
    pointsOf(curve: LightCurve): LightCurvePlotPoint[] {
        return this.points.get(curve) ?? [];
    }

    /** As `pointsOf`, with the second cycle of a folded curve */
    drawnPointsOf(curve: LightCurve): LightCurvePlotPoint[] {
        const points = this.pointsOf(curve);
        return this.isFolded && this.phaseCycles === 2 ? points.flatMap(point => this.cyclesOf(point.x).map(x => ({...point, x}))) : points;
    }

    /** The calibration cannot make a source that is there vanish, so only the noise counts for a detection. */
    private isDetected({value, error}: LightCurveSample, curve: LightCurve): boolean {
        return error === undefined || value === undefined || value >= this.detectionLimit * error || isSigned(curve);
    }

    private findPoints(curve: LightCurve): LightCurvePlotPoint[] {
        return this.shownSamplesOf(curve).flatMap(({index, ...sample}) => {
            const {value, error, element} = sample;
            const x = this.positionOf(element.mjdUtc, index);
            // A logarithmic axis has no place for the reference time and what is before it.
            if (isNaN(x)) {
                return [];
            }
            const isDetected = this.isDetected(sample, curve);
            const isUpperLimit = !isDetected && this.hasArrows;
            return {
                x,
                y: isUpperLimit ? this.upperLimitLevel * error! : value,
                error: isUpperLimit ? undefined : this.totalErrorOf(sample),
                isDetected,
                isUpperLimit,
                bandKey: this.bandKeyOf(sample),
                sample
            };
        });
    }

    get hasModel(): boolean {
        return this.curves.some(({fit}) => fit.model);
    }

    @computed get fitInputs(): Map<LightCurve, Map<string, FitInput>> {
        return new Map(
            this.curves.map(curve => {
                const {model, isStartMissing, startMjdUtc = NaN} = curve.fit;
                const start = model && MODELS[model].needsStart ? startMjdUtc : -Infinity;
                return [curve, model && !isStartMissing ? this.joinedInputsOf(curve, this.inputsOf(curve, start, this.knownInputs)) : new Map()];
            })
        );
    }

    /** Tells each band about the fit that all have together, if there is one. */
    private joinedInputsOf(curve: LightCurve, inputs: Map<string, FitInput>): Map<string, FitInput> {
        const {isJoint, ownCount, model} = curve.fit;
        if (!isJoint || inputs.size < 2) {
            return inputs;
        }
        const {frequencies} = this;
        const hasSpectrum = !!MODELS[model!].needsStart && Array.from(inputs.values()).every(({indices}) => indices.every(index => frequencies(curve, index) !== undefined));
        const least = hasSpectrum ? 1 : ownCount;
        const used = Array.from(inputs).filter(([, {indices}]) => indices.length >= least);
        const joint: JointInput = {
            kind: hasSpectrum ? "spectrum" : "bands",
            bands: used.map(([key]) => key),
            measured: Float64Array.from(used.flatMap(([, {measured}]) => Array.from(measured))),
            members: Float64Array.from(used.flatMap(([, {indices}], band) => indices.map(index => (hasSpectrum ? frequencies(curve, index)! / REFERENCE_GHZ : band))))
        };
        const known = this.knownJoints.get(curve);
        if (known && known.size === inputs.size && Array.from(inputs).every(([key, input]) => isEqual({...input, joint}, known.get(key)))) {
            return known;
        }
        const joined = new Map(Array.from(inputs, ([key, input]) => [key, {...input, joint}]));
        this.knownJoints.set(curve, joined);
        return joined;
    }

    /** In GHz */
    private readonly frequencies = (curve: LightCurve, index: number) => frequencyOf(curve.samples[index]);

    /** The frequencies of the points of a band, if the model has a spectral index */
    private spectrumOf(curve: LightCurve, {indices, joint}: FitInput): number[] | undefined {
        return joint?.kind === "spectrum" ? indices.map(index => this.frequencies(curve, index)! / REFERENCE_GHZ) : undefined;
    }

    /** What the search for periods gets, for each band of the selected curve */
    @computed private get searchInputs(): Map<string, FitInput> {
        return this.inputsOf(this.selectedCurve, -Infinity, this.knownSearchInputs);
    }

    /** The band whose periods are searched: that of the user, or else the first one that is shown */
    searchBandOf({periods}: LightCurve): Band | undefined {
        const bands = this.bands.filter(band => !this.isBandHidden(band));
        return bands.find(({key}) => key === periods.band) ?? bands.at(0);
    }

    searchInputOf(curve: LightCurve): FitInput | undefined {
        const band = this.searchBandOf(curve);
        return band && curve === this.selectedCurve ? this.searchInputs.get(band.key) : undefined;
    }

    /** The drawn measurements inside the horizontal zoom, also those below the detection limit with what was measured. A part of a folded curve has times of all cycles, so all of them count. There is nothing while a curve is measured. */
    private inputsOf(curve: LightCurve, start: number, knownInputs: WeakMap<LightCurve, Map<string, FitInput>>): Map<string, FitInput> {
        const {xMin = -Infinity, xMax = Infinity} = this.isFolded ? {} : this.zoom;
        const byBand = new Map<string, {numbers: number[]; indices: number[]; total: number; earlyCount: number}>();
        const samples = curve.progress === undefined && this.hasDates ? this.shownSamplesOf(curve) : [];
        // A value without an error among others with one cannot be weighted, and a warning tells about it.
        const withErrors = samples.filter(({error}) => !!error);
        const hasErrors = withErrors.length > 0;
        const used = samples.some(({isOutdated}) => isOutdated) ? [] : hasErrors ? withErrors : samples;
        for (const sample of used) {
            const {value, error, element, index} = sample;
            const key = this.bandKeyOf(sample);
            const input = byBand.get(key) ?? {numbers: [], indices: [], total: 0, earlyCount: 0};
            byBand.set(key, input);
            if (!(element.mjdUtc! > start)) {
                input.earlyCount++;
                continue;
            }
            input.total++;
            const x = this.positionOf(element.mjdUtc, index);
            if (this.isFolded || (x >= xMin && x <= xMax)) {
                input.numbers.push(element.mjdUtc!, value, hasErrors ? error! : 0, (this.calibrationOf(element) ?? 0) / 100, element.frame.id);
                input.indices.push(index);
            }
        }
        const known = knownInputs.get(curve);
        const ofCurve = new Map(
            Array.from(byBand, ([key, {numbers, indices, total, earlyCount}]) => {
                const input: FitInput = {measured: Float64Array.from(numbers), unit: this.unit, indices, total, earlyCount};
                const last = known?.get(key);
                return [key, last && isEqual(last, input) ? last : input];
            })
        );
        knownInputs.set(curve, ofCurve);
        return ofCurve;
    }

    /** The same points stay the same object, so that they are not fitted again. */
    private readonly knownInputs = new WeakMap<LightCurve, Map<string, FitInput>>();
    private readonly knownJoints = new WeakMap<LightCurve, Map<string, FitInput>>();
    private readonly knownSearchInputs = new WeakMap<LightCurve, Map<string, FitInput>>();

    fitInputOf(curve: LightCurve, {key}: Band): FitInput | undefined {
        return this.fitInputs.get(curve)?.get(key);
    }

    /** Whether some fit is for other points or start values than the present ones */
    get isFitNeeded(): boolean {
        return this.curves.some(curve => curve.fit.outdatedBands(this.fitInputs.get(curve)!).length > 0);
    }

    updateFits() {
        this.curves.forEach(curve => curve.fit.update(this.fitInputs.get(curve)!));
    }

    /** What the fit of a band found. Undefined if there is no result for the present points */
    fitOf(curve: LightCurve, band: Band): CurveFitResult | undefined {
        return curve.fit.resultOf(band.key, this.fitInputOf(curve, band));
    }

    /** Why a band has no fit, or what can be wrong with it */
    fitWarningsOf(curve: LightCurve, band: Band): string[] {
        if (!this.hasDates) {
            return ["A fit needs the dates of all times."];
        }
        if (curve.fit.isStartMissing) {
            return [START_TEXT];
        }
        const input = this.fitInputOf(curve, band);
        const {answer, error} = curve.fit.outcomeOf(band.key, input) ?? {};
        const count = input?.indices.length ?? 0;
        const joint = input?.joint?.bands.includes(band.key) ? input.joint : undefined;
        return error ? [error] : answer ? warningsOfFit(answer, joint ? joint.measured.length / NUMBERS_PER_TIME : count, count < input!.total, input!.earlyCount > 0) : [];
    }

    /** The warnings of the fits of all bands. Those without enough times are in one. */
    private modelWarningsOf(curve: LightCurve): string[] {
        const {bands} = this;
        if (bands.length === 1 || !this.hasDates || curve.fit.isStartMissing) {
            return bands.slice(0, 1).flatMap(band => this.fitWarningsOf(curve, band).map(warning => `Model: ${warning}`));
        }
        const small: string[] = [];
        let least = 0;
        const warnings: string[] = [];
        for (const band of bands) {
            const name = `${band.label}${band.unit}`;
            const answer = curve.fit.outcomeOf(band.key, this.fitInputOf(curve, band))?.answer;
            if (answer && "refusal" in answer && answer.refusal === "few-times") {
                small.push(name);
                ({least} = answer);
            } else {
                warnings.push(...this.fitWarningsOf(curve, band).map(warning => `Model${curve.fit.isJoint ? "" : ` of ${name}`}: ${warning}`));
            }
        }
        // Bands with one fit together have the same warnings.
        const different = Array.from(new Set(warnings));
        return small.length ? [...different, `No model of ${small.join(", ")}: it needs at least ${least} times.`] : different;
    }

    /** The values of the model at the times of its fit, with their places on the time axis */
    private fittedValuesOf(curve: LightCurve, band: Band): {index: number; model: number}[] {
        const {model, degree} = curve.fit;
        const input = this.fitInputOf(curve, band);
        const result = this.fitOf(curve, band);
        if (!model || !input || !result) {
            return [];
        }
        const times = Float64Array.from(input.indices, (_, i) => input.measured[NUMBERS_PER_TIME * i]);
        const values = curveValues(model, degree, result, times, this.spectrumOf(curve, input));
        return input.indices.map((index, i) => ({index, model: values[i]}));
    }

    /** The results of the models that are not hidden */
    @computed private get shownFits(): {curve: LightCurve; band: Band; result: CurveFitResult}[] {
        return this.curves.flatMap(curve =>
            curve.fit.isShown
                ? this.bands.flatMap(band => {
                      const result = this.fitOf(curve, band);
                      return result ? [{curve, band, result}] : [];
                  })
                : []
        );
    }

    /** The models as they are drawn, in the unit of the curves */
    @computed get modelLines(): ModelLine[] {
        return this.shownFits.filter(({curve, result}) => this.canDraw(curve, result)).map(({curve, band, result}) => ({curve, band, isPale: !result.hasConverged, points: this.modelPointsOf(curve, band, result)}));
    }

    /** A folded curve has one value of a model at each phase only if the model repeats with the period, or with a part of it. */
    canDraw({fit}: LightCurve, {parameters}: CurveFitResult): boolean {
        if (!this.isFolded) {
            return true;
        }
        const {foldPeriod, foldSpan} = this;
        if (!hasPeriod(fit.model) || foldPeriod === undefined) {
            return false;
        }
        const ratio = foldPeriod / parameters.at(-1)!.value;
        return Math.round(ratio) > 0 && (Math.abs(ratio - Math.round(ratio)) * foldSpan) / foldPeriod < MAX_DRIFT;
    }

    get isFoldPeriodLong(): boolean {
        return this.foldPeriod !== undefined && this.foldPeriod > this.foldSpan;
    }

    /** How long the series is, in days */
    @computed private get foldSpan(): number {
        const [first, last] = rangeOf(TimeSeriesStore.Instance.measurableElements.map(({mjdUtc}) => mjdUtc ?? NaN));
        return last - first;
    }

    private modelPointsOf(curve: LightCurve, band: Band, result: CurveFitResult): ModelPoint[] {
        const {model, degree} = curve.fit;
        const input = this.fitInputOf(curve, band)!;
        const {measured, indices} = input;
        // The line of a band is that of the frequency in its middle. The residuals have the frequency of each image.
        const frequencies = this.spectrumOf(curve, input)?.sort((a, b) => a - b);
        const frequency = frequencies?.[Math.floor(frequencies.length / 2)];
        const steps = Array.from({length: MODEL_STEPS + 1}, (_, i) => i / MODEL_STEPS);
        const cornersBetween = (first: number, last: number) => (model === "transit" ? transitCorners(result.parameters, first, last) : []);
        let places: {mjdUtc: number; x: number}[];
        if (this.effectiveTimeFormat === LightCurveTimeFormat.Index) {
            const [first, last] = rangeOf(indices);
            const {measurableElements} = TimeSeriesStore.Instance;
            places = steps.map(step => {
                const x = first + step * (last - first);
                const [before, after] = [Math.floor(x), Math.ceil(x)].map(index => measurableElements[index].mjdUtc!);
                return {mjdUtc: before + (x % 1) * (after - before), x};
            });
        } else if (this.isFolded) {
            // The cycle in the middle of the data, where a small difference of the periods counts least
            const {foldEpoch, phaseCycles} = this;
            const period = this.foldPeriod!;
            const middle = model === "transit" ? result.parameters[2].value : result.reference;
            const start = foldEpoch + period * Math.round((middle - foldEpoch) / period);
            const end = start + phaseCycles * period;
            places = [...steps.map(step => ({mjdUtc: start + step * (end - start), x: step * phaseCycles})), ...cornersBetween(start, end).map(mjdUtc => ({mjdUtc, x: (mjdUtc - start) / period}))].sort((a, b) => a.x - b.x);
        } else {
            const [first, last] = rangeOf(indices.map((_, i) => measured[NUMBERS_PER_TIME * i]));
            // A narrow peak can be between two steps.
            const peaks = MODELS[model!].parameters(degree).flatMap(({kind}, i) => (kind === "time" ? [result.parameters[i].value] : []));
            const {referenceDate, isTimeLogarithmic} = this;
            const timeAt = (step: number) => (isTimeLogarithmic ? referenceDate + (first - referenceDate) * ((last - referenceDate) / (first - referenceDate)) ** step : first + step * (last - first));
            const times = [...steps.map(timeAt), ...peaks.filter(time => time > first && time < last), ...cornersBetween(first, last)].sort((a, b) => a - b);
            places = times.map(mjdUtc => ({mjdUtc, x: this.positionOf(mjdUtc, 0)}));
        }
        const values = curveValues(
            model!,
            degree,
            result,
            Float64Array.from(places, ({mjdUtc}) => mjdUtc),
            frequency === undefined ? undefined : places.map(() => frequency)
        );
        return places.map((place, i) => ({...place, y: values[i]}));
    }

    /** What is left of the measurements without the models: the difference, or on a logarithmic axis the ratio */
    @computed get residuals(): {curve: LightCurve; band: Band; points: {x: number; y: number; isDetected: boolean}[]}[] {
        return this.shownFits.map(({curve, band}) => ({
            curve,
            band,
            points: this.fittedValuesOf(curve, band).flatMap(({index, model}) => {
                const sample = curve.samples[index];
                const value = sample.value!;
                const y = this.isLogarithmic ? value / model : value - model;
                return this.cyclesOf(this.positionOf(sample.element.mjdUtc, index)).map(x => ({x, y, isDetected: this.isDetected(sample, curve)}));
            })
        }));
    }

    /** The error of the calibration of the images with a value, such as "5%". Empty without one */
    calibrationTextOf(curve: LightCurve): string {
        const [low, high] = rangeOf(curve.samples.filter(({value}) => value !== undefined).map(({element}) => this.calibrationOf(element) ?? 0));
        return high > 0 ? `${low < high ? `${low} to ${high}` : high}%` : "";
    }

    private get bandsText(): string {
        const {bands, bandMode, bandKeyword} = this;
        const frequencies = bands.filter(({unit}) => unit);
        const ends = [frequencies.at(0)?.label.split("–")[0], frequencies.at(-1)?.label.split("–").at(-1)];
        const hiddenCount = bands.filter(band => this.isBandHidden(band)).length;
        return [
            frequencies.length > 1
                ? `${bands.length}, from ${ends.join(" to ")} GHz. The limits between bands are fixed.`
                : `${bands.length}, from ${frequencies.length ? "the frequency and " : ""}the keyword ${bandMode === BandMode.Keyword ? bandKeyword : DEFAULT_BAND_KEYWORD} in the headers.`,
            hiddenCount ? `${hiddenCount} ${hiddenCount === 1 ? "is" : "are"} hidden.` : ""
        ]
            .filter(part => part)
            .join(" ");
    }

    /** How the selected curve is measured: names with their texts */
    @computed get details(): [name: string, text: string][] {
        return this.detailsOf(this.selectedCurve);
    }

    private detailsOf(curve: LightCurve): [name: string, text: string][] {
        const {detectionLimit, isLogarithmic, hasArrows} = this;
        const {method, samples, fitRadius, noiseRing, nearbyRegions, isBackgroundFitted, hasPositionChoice, position, region, regionName, polarizationName} = curve;
        if (!region) {
            return [];
        }
        const measured = samples.filter(({value}) => value !== undefined);
        const isPointSource = method === LightCurveMethod.PointSource;
        const statistic = LIGHT_CURVE_STATISTICS.find(({value}) => value === curve.statistic)?.label;
        const rows: [string, string][] = [["Measured", [isPointSource ? `Point source in ${regionName}` : `${statistic} of the pixels in ${regionName}`, polarizationName].filter(part => part).join(", ")]];

        if (isPointSource) {
            const sourceCount = nearbyRegions.filter(({region: {regionType}}) => regionType === CARTA.RegionType.POINT).length;
            const leftOutCount = nearbyRegions.length - sourceCount;
            const isFound = !!position?.usedCount;
            rows.push(["Position", isFound ? `Automatic: one position for all times, from ${timesText(position.usedCount!)}` : hasPositionChoice ? `The center of ${regionName}` : regionName]);
            if (nearbyRegions.length) {
                rows.push([
                    "Nearby",
                    [sourceCount ? `${sourceCount} ${sourceCount === 1 ? "source" : "sources"} fitted too` : "", leftOutCount ? `${leftOutCount} ${leftOutCount === 1 ? "region" : "regions"} left out` : ""].filter(part => part).join(", ")
                ]);
            }
            rows.push(["Beam", "The beam of each image"]);
            rows.push(["Fit", `Within ${fitRadius} beams, ${isBackgroundFitted ? "with a constant background" : "background 0"}`]);
            const calibration = this.calibrationTextOf(curve);
            rows.push(["Errors", `From the noise at ${noiseRing.join(" to ")} beams${calibration ? `, and ${calibration} for the calibration` : ". The calibration error is not included."}`]);
        } else {
            rows.push(["Errors", "This method has none."]);
        }

        const frequencies = measured.flatMap(sample => frequencyOf(sample) ?? []);
        const [low, high] = rangeOf(frequencies);
        if (this.bands.length > 1) {
            rows.push(["Bands", this.bandsText]);
        } else if (frequencies.length) {
            rows.push(["Frequency", high - low > 1e-4 * low ? `${toFixed(low, 3)} to ${toFixed(high, 3)} GHz` : `${toFixed(low, 3)} GHz`]);
        }

        const points = this.pointsOf(curve);
        const undetectedCount = points.filter(({isDetected}) => !isDetected).length;
        const hiddenCount = measured.filter(({element}) => this.hiddenKeys.has(keyOfElement(element))).length;
        const earlyCount = this.shownSamplesOf(curve).length - points.length;
        const missingCount = isLogarithmic ? points.filter(({y}) => y <= 0).length : 0;
        const isOrAre = (count: number) => `${count} ${count === 1 ? "is" : "are"}`;
        rows.push([
            "Times",
            [
                `${measured.length} of ${samples.length} have a value.`,
                undetectedCount ? `${isOrAre(undetectedCount)} below ${detectionLimit} sigma (${hasArrows ? `${undetectedCount === 1 ? "arrow" : "arrows"} from ${this.upperLimitLevel} sigma` : "pale"}).` : "",
                hiddenCount ? `${isOrAre(hiddenCount)} hidden, and not in the mean, the scatter and η.` : "",
                missingCount ? `${isOrAre(missingCount)} 0 or below, which a logarithmic axis cannot show.` : "",
                earlyCount && this.isTimeLogarithmic ? `${isOrAre(earlyCount)} not after the reference time, which a logarithmic time axis cannot show.` : ""
            ]
                .filter(part => part)
                .join(" ")
        ]);
        rows.push(["Scatter (V)", SCATTER_TEXT]);
        if (isPointSource) {
            rows.push(["η", ETA_TEXT]);
        }
        const fits = this.bands.flatMap(band => {
            const result = this.fitOf(curve, band);
            if (!result) {
                return [];
            }
            const name = result.isTogether ? "All bands together: " : this.bands.length > 1 ? `${band.label}${band.unit}: ` : "";
            return `${name}${timesText(result.count)}${result.errorScale > 1 && result.chance !== undefined ? `, errors multiplied by ${formatEta(result.errorScale)}` : ""}.`;
        });
        if (curve.fit.model && fits.length) {
            const errors = isPointSource ? "An error that all images have in common, such as that of the flux scale, is not in the errors of the parameters." : NO_ERRORS_TEXT;
            rows.push(["Model", [`${MODELS[curve.fit.model].label}.`, ...new Set(fits), errors].join(" ")]);
        }
        return rows;
    }

    /** What can make the selected curve wrong or misleading */
    @computed get warnings(): string[] {
        return this.warningsOf(this.selectedCurve);
    }

    private warningsOf(curve: LightCurve): string[] {
        const {method, samples, position} = curve;
        const measured = samples.filter(({value}) => value !== undefined);
        const warnings: string[] = [];
        const warn = (samplesOfWarning: readonly LightCurveSample[], text: (times: string) => string) => samplesOfWarning.length && warnings.push(text(listTimes(samplesOfWarning, this.timeTextOf)));

        warn(
            measured.filter(({isOutdated}) => !!isOutdated),
            times => `${times} still from before the last change, until the new measurement is done.`
        );

        warn(
            measured.filter(({unit}) => unit !== this.unit),
            times => `${times} not shown, because the unit is another one.`
        );
        const bandOf = (sample: LightCurveSample) => {
            const band = this.bandOf(sample);
            const isUnknown = this.division.mode === BandMode.Automatic ? band?.key === UNKNOWN_BAND : frequencyOf(sample) === undefined;
            return {name: band && this.bands.length > 1 ? `${band.label}${band.unit}` : "", isUnknown};
        };
        if (this.bandProblem) {
            warnings.push(this.bandProblem);
        }
        warnings.push(...measurementWarningsOf(method, samples, position, this.timeTextOf, {frequencyOf, bandOf}));

        const problems = new Set(samples.flatMap(({problem}) => problem ?? []));
        problems.forEach(problem =>
            warn(
                samples.filter(sample => sample.problem === problem),
                times => `${times} without a value: ${problem}`
            )
        );
        if (curve.fit.model) {
            warnings.push(...this.modelWarningsOf(curve));
        }
        return warnings;
    }

    /** The table of a curve, with everything that is needed to know what was measured */
    tableOf(curve: LightCurve): string {
        const {method} = curve;
        // A value from before the last change belongs to another region or other settings.
        const samples = curve.samples.map(sample => (sample.isOutdated ? {element: sample.element, unit: "", problem: "Not measured again yet"} : sample));
        const isPointSource = method === LightCurveMethod.PointSource;
        const modelValues = new Map(this.bands.flatMap(band => this.fittedValuesOf(curve, band).map(({index, model}): [number, number] => [index, model])));
        const columns: [string, (sample: LightCurveSample, index: number) => string | number | null | undefined][] = [
            ["index", (_, index) => index],
            ["image", ({element}) => element.frame.filename],
            ["time_index", ({element}) => element.timeIndex],
            ["time_utc", ({element}) => element.isoUtc],
            ...((this.hasDates ? [] : [["time_in_file", ({element}) => element.label]]) as [string, (sample: LightCurveSample) => string | undefined][]),
            ["mjd_utc", ({element}) => element.mjdUtc],
            ...((this.isFolded ? [["phase", ({element}) => (element.mjdUtc === undefined ? undefined : this.phaseOf(element.mjdUtc))]] : []) as [string, (sample: LightCurveSample) => number | undefined][]),
            ["value", ({value}) => value],
            ...((isPointSource
                ? [
                      ["error", ({error}) => error],
                      ["calibration_percent", ({element}) => this.calibrationOf(element)],
                      ["total_error", (sample: LightCurveSample) => this.totalErrorOf(sample)],
                      ["snr", ({value, error}) => (value !== undefined && error ? value / error : undefined)]
                  ]
                : []) as [string, (sample: LightCurveSample) => number | undefined][]),
            ["unit", ({unit}) => unit.replace(/\s/g, "")],
            ...((curve.fit.model
                ? [
                      ["model", (_, index) => modelValues.get(index)],
                      ["residual", ({value}, index) => (value === undefined || !modelValues.has(index) ? undefined : value - modelValues.get(index)!)]
                  ]
                : []) as [string, (sample: LightCurveSample, index: number) => number | undefined][]),
            ["hidden", ({element}) => (this.hiddenKeys.has(keyOfElement(element)) ? 1 : 0)],
            ["frequency_hz", ({info}) => info?.frequencyHz],
            ["band", sample => (sample.value === undefined ? undefined : this.bandNameOf(sample))],
            ["beam_major_arcsec", ({point}) => point?.beam?.majorAxis],
            ["beam_minor_arcsec", ({point}) => point?.beam?.minorAxis],
            ["beam_pa_deg", ({point}) => point?.beam?.pa],
            ...((isPointSource
                ? [
                      ["image_unit", ({info}) => info?.imageUnit],
                      ["peak", ({point}) => point?.pointSource?.peak],
                      ["rms", ({point}) => point?.pointSource?.rms],
                      ["background", ({point}) => point?.pointSource?.background],
                      ["x_pixel", ({point}) => point?.pointSource?.position?.x],
                      ["y_pixel", ({point}) => point?.pointSource?.position?.y],
                      ["residual_ratio", ({point}) => point?.pointSource?.residualRatio],
                      ["coverage", ({point}) => point?.pointSource?.coverage]
                  ]
                : [
                      ["pixels", ({statistics}) => statistics?.validPixelCount],
                      ["pixels_in_region", ({statistics}) => statistics?.regionPixelCount]
                  ]) as [string, (sample: LightCurveSample) => string | number | null | undefined][]),
            ["problem", ({problem}) => problem]
        ];
        const cell = (value: string | number | null | undefined) => (value == null || value === "" ? "N/A" : `${value}`.replace(/[\t\n]/g, " "));
        const region = curve.region?.owner.getRegionProperties(curve.region.region.regionId) ?? [];
        const fits = this.bands.flatMap(band => {
            const result = this.fitOf(curve, band);
            const name = this.bands.length > 1 ? ` of ${band.label}${band.unit}` : "";
            return result && curve.fit.model ? reportOf(curve.fit.model, curve.fit.degree, result, {unit: this.unit, factor: 1}).map(line => `Fitted model${name}: ${line}`) : [];
        });
        const comments = [curve.name, ...this.detailsOf(curve).map(([name, text]) => `${name}: ${text}`), ...region, ...fits, ...this.warningsOf(curve).map(warning => `Warning: ${warning}`)];
        return [...comments.map(comment => `# ${comment}`), `# ${columns.map(([name]) => name).join("\t")}`, ...samples.map((sample, index) => columns.map(([, valueOf]) => cell(valueOf(sample, index))).join("\t")), ""].join("\n");
    }
}

/** Whether a polarization can be negative, such as Stokes V. Then a negative value can be a detection. */
function isSigned({coordinate, polarizationName}: LightCurve): boolean {
    return /^(Stokes )?[QUV]$/.test(polarizationName) || /^[QUV]z$/.test(coordinate);
}
