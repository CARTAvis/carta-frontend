import {CARTA} from "carta-protobuf";
import {action, computed, makeObservable, observable} from "mobx";

import {IsoTimePrecision, LineSettings, PlotType, RegionId, TimeLabelFormat} from "enums";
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
    type WorkspaceLightCurveWidgetConfig
} from "models";
import {AppStore, type DatedElement, type TimeSeriesElement, TimeSeriesStore} from "stores";
import type {FrameStore} from "stores/Frame";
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

/** A measured value below this many standard deviations is no detection. */
export const DETECTION_LIMIT = 3;

const CURVE_COLORS = ["auto-blue", "auto-orange", "auto-green", "auto-red", "auto-violet", "auto-sepia", "auto-indigo", "auto-forest", "auto-rose", "auto-turquoise"];

export interface LightCurvePlotPoint {
    x: number;
    y: number;
    error?: number;
    /** Whether the value is above the noise. True without an error */
    isDetected: boolean;
    sample: LightCurveSample;
}

const METHOD_NAMES: readonly {name: WorkspaceLightCurve["method"]; method: LightCurveMethod; statistic?: CARTA.StatsType}[] = [
    {name: "point-source", method: LightCurveMethod.PointSource},
    {name: "flux-density", method: LightCurveMethod.Statistics, statistic: CARTA.StatsType.FluxDensity},
    {name: "sum", method: LightCurveMethod.Statistics, statistic: CARTA.StatsType.Sum},
    {name: "mean", method: LightCurveMethod.Statistics, statistic: CARTA.StatsType.Mean},
    {name: "maximum", method: LightCurveMethod.Statistics, statistic: CARTA.StatsType.Max}
];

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
    /** The points that the user hid, by `keyOfElement`. The table still has them. */
    @observable readonly hiddenKeys = observable.set<string>();
    /** The error of the calibration of each image without an own one, in percent of the value. Undefined if it is not known */
    @observable calibrationPercent: number | undefined = undefined;
    /** The errors of the calibration of single images, by the ID of the frame. They count for all curves and all times of the image. */
    @observable readonly imageCalibrations = observable.map<number, number>();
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

    toConfig = (): LightCurveWidgetConfig => ({...this.toTimeDisplayConfig(), timeFormat: this.timeFormat, plotType: this.plotType, linePlotPointSize: this.pointSize, lineWidth: this.lineWidth});

    @action applyConfig = (config: Persisted<LightCurveWidgetConfig>) => {
        this.applyTimeDisplayConfig(config ?? {});
        const {timeFormat, plotType, linePlotPointSize, lineWidth} = config ?? {};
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

    @action applyWorkspaceConfig = ({selectedCurve, hiddenTimes, calibrationPercent, imageCalibrations}: WorkspaceLightCurveWidgetConfig, ids: WorkspaceIdReader): string[] => {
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

    @computed private get points(): Map<LightCurve, LightCurvePlotPoint[]> {
        return new Map(this.curves.map(curve => [curve, this.findPoints(curve)]));
    }

    /** What is drawn of a curve */
    pointsOf(curve: LightCurve): LightCurvePlotPoint[] {
        return this.points.get(curve) ?? [];
    }

    private findPoints(curve: LightCurve): LightCurvePlotPoint[] {
        const isCurveSigned = isSigned(curve);
        return curve.samples.flatMap((sample, index) => {
            const {value, error, unit, element} = sample;
            if (value === undefined || !isFinite(value) || unit !== this.unit || this.hiddenKeys.has(keyOfElement(element))) {
                return [];
            }
            // The calibration cannot make a source that is there vanish, so only the noise counts for a detection.
            return [{x: this.positionOf(element.mjdUtc, index), y: value, error: this.totalErrorOf(sample), isDetected: error === undefined || value >= DETECTION_LIMIT * error || isCurveSigned, sample}];
        });
    }

    /** How much of the errors comes from the calibration of the images with a value */
    private get calibrationText(): string {
        const [low, high] = rangeOf(this.selectedCurve.samples.filter(({value}) => value !== undefined).map(({element}) => this.calibrationOf(element) ?? 0));
        return high > 0 ? `and ${low < high ? `${low} to ${high}` : high}% for the calibration` : "without the calibration";
    }

    /** How the selected curve is measured, in one line. So a picture of the widget says it too. */
    @computed get summary(): string {
        const {method, samples, fitRadius, noiseRing, nearbyRegions, isBackgroundFitted, position, region, regionName, polarizationName} = this.selectedCurve;
        if (!region) {
            return "";
        }
        const measured = samples.filter(({value}) => value !== undefined);
        const frequencies = measured.flatMap(({info}) => (info?.frequencyHz == null ? [] : [info.frequencyHz / 1e9]));
        const [low, high] = rangeOf(frequencies);
        const frequency = !frequencies.length ? "" : high - low > 1e-4 * low ? `${toFixed(low, 3)} to ${toFixed(high, 3)} GHz` : `${toFixed(low, 3)} GHz`;
        const sourceCount = nearbyRegions.filter(({region: {regionType}}) => regionType === CARTA.RegionType.POINT).length;
        const leftOutCount = nearbyRegions.length - sourceCount;
        const how =
            method === LightCurveMethod.PointSource
                ? [
                      position?.usedCount ? `Point source found in ${regionName}, position from ${timesText(position.usedCount)}` : `Point source at the center of ${regionName}`,
                      "beam of each image",
                      `fit within ${fitRadius} beams`,
                      isBackgroundFitted ? "background fitted" : "background 0",
                      sourceCount ? `with ${sourceCount} nearby ${sourceCount === 1 ? "source" : "sources"}` : "",
                      leftOutCount ? `${leftOutCount} ${leftOutCount === 1 ? "region" : "regions"} left out` : "",
                      `errors from the noise at ${noiseRing.join(" to ")} beams, ${this.calibrationText}`
                  ]
                : [`Pixels of ${regionName}`];
        const pale = this.pointsOf(this.selectedCurve).some(({isDetected}) => !isDetected) ? `pale: below ${DETECTION_LIMIT} sigma` : "";
        return [...how, polarizationName, frequency, `${measured.length} of ${samples.length} times`, pale].filter(part => part).join(" · ");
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
        warnings.push(...measurementWarningsOf(method, samples, position, this.timeTextOf));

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
        const comments = [curve.name, this.summary, ...region, ...this.warnings.map(warning => `Warning: ${warning}`)];
        return [...comments.map(comment => `# ${comment}`), `# ${columns.map(([name]) => name).join("\t")}`, ...samples.map((sample, index) => columns.map(([, valueOf]) => cell(valueOf(sample, index))).join("\t")), ""].join("\n");
    }
}

/** Whether a polarization can be negative, such as Stokes V. Then a negative value can be a detection. */
function isSigned({coordinate, polarizationName}: LightCurve): boolean {
    return /^(Stokes )?[QUV]$/.test(polarizationName) || /^[QUV]z$/.test(coordinate);
}
