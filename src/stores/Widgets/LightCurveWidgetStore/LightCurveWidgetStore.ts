import {CARTA} from "carta-protobuf";
import {action, computed, makeObservable, observable} from "mobx";

import {IsoTimePrecision, LineSettings, PlotType, PointShape, RegionId, TimeLabelFormat} from "enums";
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
import {LightCurve} from "stores/LightCurve/LightCurve";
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
import {type DisplayUnit, displayUnitOf} from "stores/LightCurve/valueText";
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
    Index = "index"
}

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
    detectionLimit: number;
    belowLimitStyle: BelowLimitStyle;
    upperLimitLevel: number;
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
        this.curves.splice(index, 1);
        if (this.selectedCurveId === curve.id) {
            this.selectedCurveId = this.curves[Math.max(0, index - 1)].id;
        }
    };

    @action selectCurve = (curve: LightCurve) => {
        this.selectedCurveId = curve.id;
    };

    @action setTimeFormat = (format: LightCurveTimeFormat) => {
        this.timeFormat = format;
        this.resetZoomX();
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
        detectionLimit: this.detectionLimit,
        belowLimitStyle: this.belowLimitStyle,
        upperLimitLevel: this.upperLimitLevel
    });

    @action applyConfig = (config: Persisted<LightCurveWidgetConfig>) => {
        this.applyTimeDisplayConfig(config ?? {});
        const {timeFormat, plotType, linePlotPointSize, lineWidth, valueScale, detectionLimit, belowLimitStyle, upperLimitLevel} = config ?? {};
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
        if (IsWithin(detectionLimit, MIN_SIGMA_LEVEL, MAX_SIGMA_LEVEL)) {
            this.detectionLimit = detectionLimit;
        }
        if (Object.values(BelowLimitStyle).includes(belowLimitStyle as BelowLimitStyle)) {
            this.belowLimitStyle = belowLimitStyle as BelowLimitStyle;
        }
        if (IsWithin(upperLimitLevel, MIN_SIGMA_LEVEL, MAX_SIGMA_LEVEL)) {
            this.upperLimitLevel = upperLimitLevel;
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
        const curves = this.curves.map(({regionId, method, statistic, coordinate, fitRadius, noiseRing, nearbyRegionIds, isBackgroundFitted, isPositionFitted}) => ({
            ...(regionId > 0 ? {regionId} : {}),
            method: METHOD_NAMES.find(entry => entry.method === method && (entry.statistic === undefined || entry.statistic === statistic))!.name,
            coordinate,
            fitRadius,
            noiseRing: [noiseRing[0], noiseRing[1]] as [number, number],
            ...(nearbyRegionIds.length ? {nearbyRegionIds: Array.from(nearbyRegionIds)} : {}),
            backgroundFitted: isBackgroundFitted,
            positionFitted: isPositionFitted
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
            ...(this.calibrationPercent === undefined ? {} : {calibrationPercent: this.calibrationPercent}),
            ...(imageCalibrations.length ? {imageCalibrations} : {}),
            ...(this.typedLimits ? {valueLimits: this.typedLimits} : {}),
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
        this.curves.forEach(curve => curve.cancel());
        this.curves = [];
        for (const {regionId, method, coordinate, fitRadius: savedRadius, noiseRing, nearbyRegionIds, backgroundFitted: isBackgroundFitted, positionFitted: isPositionFitted} of curves.slice(0, MAX_LIGHT_CURVES)) {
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
            this.curves.push(
                this.newCurve({
                    regionId: restoredId ?? RegionId.ACTIVE,
                    method: entry.method,
                    ...(entry.statistic === undefined ? {} : {statistic: entry.statistic}),
                    ...(VALID_COORDINATES.includes(coordinate ?? "") ? {coordinate} : {}),
                    fitRadius,
                    ...(Array.isArray(noiseRing) && noiseRing.length === 2 && isNoiseRing(noiseRing, fitRadius) ? {noiseRing} : {}),
                    nearbyRegionIds: nearbyIds.filter(id => id !== undefined),
                    isBackgroundFitted: isBackgroundFitted === true,
                    isPositionFitted: isPositionFitted !== false
                })
            );
        }
        return Array.from(problems);
    };

    @action applyWorkspaceConfig = ({selectedCurve, hiddenTimes, calibrationPercent, imageCalibrations, valueLimits, bandMode, bandKeyword, hiddenBands}: WorkspaceLightCurveWidgetConfig, ids: WorkspaceIdReader): string[] => {
        this.selectedCurveId = (this.curves[selectedCurve ?? 0] ?? this.curves[0]).id;
        this.hiddenKeys.clear();
        for (const {imageId, timeIndex} of hiddenTimes ?? []) {
            const fileId = ids.fileIdOf(imageId);
            const frame = fileId === undefined ? undefined : AppStore.Instance.getFrame(fileId);
            if (frame) {
                this.hiddenKeys.add(keyOfElement({frame, timeIndex}));
            }
        }
        this.calibrationPercent = IsWithin(calibrationPercent, 0, 100) ? calibrationPercent : undefined;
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
        return this.hasDates || this.timeFormat === LightCurveTimeFormat.Index ? this.timeFormat : LightCurveTimeFormat.Index;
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
        return [format, timeScale, ...(isRelative ? [this.referenceDate, this.relativeUnit.suffix] : [])].join();
    }

    /** Where the times are on the X axis, also those without a value */
    @computed get timePositions(): number[] {
        return TimeSeriesStore.Instance.measurableElements.map(({mjdUtc}, index) => this.positionOf(mjdUtc, index));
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

    /** Where a time is on the X axis */
    positionOf = (mjdUtc: number | undefined, index: number): number => {
        switch (this.effectiveTimeFormat) {
            case LightCurveTimeFormat.Index:
                return index;
            case LightCurveTimeFormat.Jd:
                return convertMjdUtcToScale(mjdUtc!, this.timeScale) + JD_MJD_OFFSET;
            case LightCurveTimeFormat.Mjd:
                return convertMjdUtcToScale(mjdUtc!, this.timeScale);
            case LightCurveTimeFormat.Relative:
                return ((convertMjdUtcToScale(mjdUtc!, this.timeScale) - convertMjdUtcToScale(this.referenceDate, this.timeScale)) * SECONDS_PER_DAY) / this.relativeUnit.seconds;
            default:
                return mjdUtc!;
        }
    };

    get timeLabel(): string {
        switch (this.effectiveTimeFormat) {
            case LightCurveTimeFormat.Index:
                return "Index";
            case LightCurveTimeFormat.Relative:
                return `Time since ${formatMjdUtcAsIsoInScale(this.referenceDate, this.timeScale, 0).replace("T", " ")} ${this.timeScale} (${this.relativeUnit.suffix})`;
            default:
                return this.timeName;
        }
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
        return this.numericTimePrecision ?? Math.max(isRelative ? 3 : 5, resolveNumericPrecision(this.timePositions, null));
    }

    /** Writes a time as the X axis has it. The index says nothing about a time, so its date is written instead. */
    timeTextOf = (element: TimeSeriesElement): string => {
        const {effectiveTimeFormat: format} = this;
        const {mjdUtc} = element;
        if (mjdUtc === undefined) {
            return timeTextOf(element);
        }
        if (format === LightCurveTimeFormat.Auto || format === LightCurveTimeFormat.Index) {
            return cutSeconds(element.isoUtc, this.secondDigits).replace("T", " ");
        }
        if (format === LightCurveTimeFormat.Date) {
            const precision = this.isoTimePrecision === IsoTimePrecision.AUTO ? SECOND_PRECISIONS[this.secondDigits] : this.isoTimePrecision;
            const {timeZoneMode, ianaTimeZone, relativeTimeUnit} = this;
            return formatTimeSeriesTickLabels([{mjdUtc, isoUtc: element.isoUtc}], {timeLabelFormat: TimeLabelFormat.ISO, timeZoneMode, ianaTimeZone, isoTimePrecision: precision, relativeTimeUnit})[0];
        }
        const position = this.positionOf(mjdUtc, 0);
        const text = position.toFixed(this.timeDigits);
        return format === LightCurveTimeFormat.Relative ? `${position > 0 ? "+" : ""}${text} ${this.relativeUnit.suffix}` : text;
    };

    /** The marks of an axis of dates. Undefined for numbers */
    @computed get getTimeTicks(): ((min: number, max: number) => {value: number; label: string}[]) | undefined {
        const {effectiveTimeFormat, timeZone} = this;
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

    private findPoints(curve: LightCurve): LightCurvePlotPoint[] {
        const isCurveSigned = isSigned(curve);
        return this.shownSamplesOf(curve).map(({index, ...sample}) => {
            const {value, error, element} = sample;
            // The calibration cannot make a source that is there vanish, so only the noise counts for a detection.
            const isDetected = error === undefined || value >= this.detectionLimit * error || isCurveSigned;
            const isUpperLimit = !isDetected && this.hasArrows;
            return {
                x: this.positionOf(element.mjdUtc, index),
                y: isUpperLimit ? this.upperLimitLevel * error! : value,
                error: isUpperLimit ? undefined : this.totalErrorOf(sample),
                isDetected,
                isUpperLimit,
                bandKey: this.bandKeyOf(sample),
                sample
            };
        });
    }

    /** How much of the errors comes from the calibration of the images with a value */
    private get calibrationText(): string {
        const [low, high] = rangeOf(this.selectedCurve.samples.filter(({value}) => value !== undefined).map(({element}) => this.calibrationOf(element) ?? 0));
        return high > 0 ? `, and ${low < high ? `${low} to ${high}` : high}% for the calibration` : ". The calibration error is not included.";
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
        const {selectedCurve: curve, detectionLimit, isLogarithmic, hasArrows} = this;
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
            rows.push(["Errors", `From the noise at ${noiseRing.join(" to ")} beams${this.calibrationText}`]);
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
        const missingCount = isLogarithmic ? points.filter(({y}) => y <= 0).length : 0;
        const isOrAre = (count: number) => `${count} ${count === 1 ? "is" : "are"}`;
        rows.push([
            "Times",
            [
                `${measured.length} of ${samples.length} have a value.`,
                undetectedCount ? `${isOrAre(undetectedCount)} below ${detectionLimit} sigma (${hasArrows ? `${undetectedCount === 1 ? "arrow" : "arrows"} from ${this.upperLimitLevel} sigma` : "pale"}).` : "",
                hiddenCount ? `${isOrAre(hiddenCount)} hidden, and not in the mean, the scatter and η.` : "",
                missingCount ? `${isOrAre(missingCount)} 0 or below, which a logarithmic axis cannot show.` : ""
            ]
                .filter(part => part)
                .join(" ")
        ]);
        rows.push(["Scatter (V)", SCATTER_TEXT]);
        if (isPointSource) {
            rows.push(["η", ETA_TEXT]);
        }
        return rows;
    }

    /** What can make the selected curve wrong or misleading */
    @computed get warnings(): string[] {
        const {method, samples, position} = this.selectedCurve;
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
        return warnings;
    }

    /** The table of a curve, with everything that is needed to know what was measured */
    tableOf(curve: LightCurve): string {
        const {method} = curve;
        // A value from before the last change belongs to another region or other settings.
        const samples = curve.samples.map(sample => (sample.isOutdated ? {element: sample.element, unit: "", problem: "Not measured again yet"} : sample));
        const isPointSource = method === LightCurveMethod.PointSource;
        const columns: [string, (sample: LightCurveSample, index: number) => string | number | null | undefined][] = [
            ["index", (_, index) => index],
            ["image", ({element}) => element.frame.filename],
            ["time_index", ({element}) => element.timeIndex],
            ["time_utc", ({element}) => element.isoUtc],
            ...((this.hasDates ? [] : [["time_in_file", ({element}) => element.label]]) as [string, (sample: LightCurveSample) => string | undefined][]),
            ["mjd_utc", ({element}) => element.mjdUtc],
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
        const comments = [curve.name, ...this.details.map(([name, text]) => `${name}: ${text}`), ...region, ...this.warnings.map(warning => `Warning: ${warning}`)];
        return [...comments.map(comment => `# ${comment}`), `# ${columns.map(([name]) => name).join("\t")}`, ...samples.map((sample, index) => columns.map(([, valueOf]) => cell(valueOf(sample, index))).join("\t")), ""].join("\n");
    }
}

/** Whether a polarization can be negative, such as Stokes V. Then a negative value can be a detection. */
function isSigned({coordinate, polarizationName}: LightCurve): boolean {
    return /^(Stokes )?[QUV]$/.test(polarizationName) || /^[QUV]z$/.test(coordinate);
}
