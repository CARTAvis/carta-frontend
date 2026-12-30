import {CARTA} from "carta-protobuf";
import {action, computed, makeObservable, observable} from "mobx";

import {LineSettings, PlotType, RegionId} from "enums";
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
import {AppStore, TimeSeriesStore} from "stores";
import {keyOfElement, LIGHT_CURVE_STATISTICS, LightCurve, LightCurveMethod, type LightCurveSample, MAX_FIT_RADIUS, MIN_FIT_RADIUS} from "stores/LightCurve/LightCurve";
import {formatMjdUtcAsIso, toFixed} from "utilities";
import {getDateTicks} from "utilities/axis/channelAxis";

import {isWorkspaceRange} from "../WorkspacePlotRange";

export enum LightCurveTimeFormat {
    Date = "date",
    Mjd = "mjd",
    Jd = "jd",
    Relative = "relative",
    Index = "index"
}

export const MAX_LIGHT_CURVES = 10;

/** A measured value below this many standard deviations is no detection. */
export const DETECTION_LIMIT = 3;

/** Frequencies that differ by more than this part can make a source of constant brightness look variable. */
const MAX_FREQUENCY_DIFFERENCE = 0.01;
/** What is left after the fit is more than the noise, and more than a small part of the source. The last one is for bright sources, where the errors of the beam are always more than the noise. */
const MAX_RESIDUAL_RATIO = 1.5;
const MAX_RESIDUAL_PART = 0.02;

const CURVE_COLORS = ["auto-blue", "auto-orange", "auto-green", "auto-red", "auto-violet", "auto-sepia", "auto-indigo", "auto-forest", "auto-rose", "auto-turquoise"];

const RELATIVE_UNITS: readonly {unit: string; days: number}[] = [
    {unit: "yr", days: 365.25},
    {unit: "d", days: 1},
    {unit: "h", days: 1 / 24},
    {unit: "min", days: 1 / 1440},
    {unit: "s", days: 1 / 86400}
];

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

/** What a regular layout saves of a light curve widget */
export interface LightCurveWidgetConfig {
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
    implements ConfigurableStore<LightCurveWidgetConfig, Persisted<LightCurveWidgetConfig>>, WorkspaceLayoutConfigurable<LightCurveWorkspaceLayoutConfig>, WorkspaceConfigurableWidget<WorkspaceLightCurveWidgetConfig>
{
    widgetId: string = "";
    /** Never empty */
    @observable.shallow curves: LightCurve[] = [];
    @observable selectedCurveId: number = 1;
    @observable timeFormat: LightCurveTimeFormat = LightCurveTimeFormat.Date;
    @observable plotType: PlotType = PlotType.POINTS;
    @observable pointSize: number = 3;
    @observable lineWidth: number = 1;
    /** The points that the user hid, by `keyOfElement`. The table still has them. */
    @observable readonly hiddenKeys = observable.set<string>();
    /** The range that the user zoomed to, in the values of the axes */
    @observable.ref zoom: {xMin?: number; xMax?: number; yMin?: number; yMax?: number} = {};
    private curveCount = 0;

    constructor() {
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
        const {regionId, method, statistic, coordinate, fitRadius, isBackgroundFitted} = this.selectedCurve;
        const curve = this.newCurve({regionId, method, statistic, coordinate, fitRadius, isBackgroundFitted});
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
        this.zoom = {...this.zoom, xMin: undefined, xMax: undefined};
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

    @action showAll = () => {
        this.hiddenKeys.clear();
    };

    toConfig = (): LightCurveWidgetConfig => ({timeFormat: this.timeFormat, plotType: this.plotType, linePlotPointSize: this.pointSize, lineWidth: this.lineWidth});

    @action applyConfig = (config: Persisted<LightCurveWidgetConfig>) => {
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
        const curves = this.curves.map(({regionId, method, statistic, coordinate, fitRadius, isBackgroundFitted}) => ({
            ...(regionId > 0 ? {regionId} : {}),
            method: METHOD_NAMES.find(entry => entry.method === method && (entry.statistic === undefined || entry.statistic === statistic))!.name,
            coordinate,
            fitRadius,
            backgroundFitted: isBackgroundFitted
        }));
        const hiddenTimes = Array.from(this.hiddenKeys).flatMap(key => {
            const [frameId, timeIndex] = key.split(":").map(Number);
            const frame = AppStore.Instance.frames.find(({id}) => id === frameId);
            const imageId = frame && ids.imageIdOf(frame.frameInfo.fileId);
            return imageId === undefined ? [] : [{imageId, timeIndex}];
        });
        const {xMin, xMax, yMin, yMax} = this.zoom;
        return {
            curves,
            selectedCurve: this.curves.indexOf(this.selectedCurve),
            ...(hiddenTimes.length ? {hiddenTimes} : {}),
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
        for (const {regionId, method, coordinate, fitRadius, backgroundFitted: isBackgroundFitted} of curves.slice(0, MAX_LIGHT_CURVES)) {
            const restoredId = regionId === undefined ? undefined : ids.regionIdOf(undefined, regionId);
            if (regionId !== undefined && restoredId === undefined) {
                problems.add(REGION_NOT_RESTORED);
            }
            const entry = METHOD_NAMES.find(({name}) => name === method) ?? METHOD_NAMES[0];
            this.curves.push(
                this.newCurve({
                    regionId: restoredId ?? RegionId.ACTIVE,
                    method: entry.method,
                    ...(entry.statistic === undefined ? {} : {statistic: entry.statistic}),
                    ...(VALID_COORDINATES.includes(coordinate ?? "") ? {coordinate} : {}),
                    ...(IsWithin(fitRadius, MIN_FIT_RADIUS, MAX_FIT_RADIUS) ? {fitRadius} : {}),
                    isBackgroundFitted: isBackgroundFitted === true
                })
            );
        }
        return Array.from(problems);
    };

    @action applyWorkspaceConfig = ({selectedCurve, hiddenTimes}: WorkspaceLightCurveWidgetConfig, ids: WorkspaceIdReader): string[] => {
        this.selectedCurveId = (this.curves[selectedCurve ?? 0] ?? this.curves[0]).id;
        this.hiddenKeys.clear();
        for (const {imageId, timeIndex} of hiddenTimes ?? []) {
            const fileId = ids.fileIdOf(imageId);
            const frame = fileId === undefined ? undefined : AppStore.Instance.getFrame(fileId);
            if (frame) {
                this.hiddenKeys.add(keyOfElement({frame, timeIndex}));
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

    @computed private get relativeUnit(): {unit: string; days: number} {
        const range = TimeSeriesStore.Instance.measurableElements.reduce((last, {mjdUtc}) => Math.max(last, mjdUtc ?? -Infinity), -Infinity) - this.firstDate;
        return RELATIVE_UNITS.find(({days}) => range >= 2 * days) ?? RELATIVE_UNITS[RELATIVE_UNITS.length - 1];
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

    /** Where a time is on the X axis */
    positionOf = (mjdUtc: number | undefined, index: number): number => {
        switch (this.effectiveTimeFormat) {
            case LightCurveTimeFormat.Index:
                return index;
            case LightCurveTimeFormat.Jd:
                return mjdUtc! + 2400000.5;
            case LightCurveTimeFormat.Relative:
                return (mjdUtc! - this.firstDate) / this.relativeUnit.days;
            default:
                return mjdUtc!;
        }
    };

    get timeLabel(): string {
        switch (this.effectiveTimeFormat) {
            case LightCurveTimeFormat.Index:
                return "Index";
            case LightCurveTimeFormat.Mjd:
                return "MJD (UTC)";
            case LightCurveTimeFormat.Jd:
                return "JD (UTC)";
            case LightCurveTimeFormat.Relative:
                return `Time since ${formatMjdUtcAsIso(this.firstDate, 0).replace("T", " ")} UTC (${this.relativeUnit.unit})`;
            default:
                return "Time (UTC)";
        }
    }

    /** The marks of an axis of dates. Undefined for numbers */
    get getTimeTicks(): ((min: number, max: number) => {value: number; label: string}[]) | undefined {
        return this.effectiveTimeFormat === LightCurveTimeFormat.Date ? getDateTicks : undefined;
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
            return [{x: this.positionOf(element.mjdUtc, index), y: value, error, isDetected: error === undefined || value >= DETECTION_LIMIT * error || isCurveSigned, sample}];
        });
    }

    /** How the selected curve is measured, in one line. So a picture of the widget says it too. */
    @computed get summary(): string {
        const {method, samples, fitRadius, isBackgroundFitted, region, regionName, polarizationName} = this.selectedCurve;
        if (!region) {
            return "";
        }
        const measured = samples.filter(({value}) => value !== undefined);
        const frequencies = measured.flatMap(({info}) => (info?.frequencyHz == null ? [] : [info.frequencyHz / 1e9]));
        const [low, high] = rangeOf(frequencies);
        const frequency = !frequencies.length ? "" : high - low > 1e-4 * low ? `${toFixed(low, 3)} to ${toFixed(high, 3)} GHz` : `${toFixed(low, 3)} GHz`;
        const how =
            method === LightCurveMethod.PointSource
                ? [`Point source at the center of ${regionName}`, "beam of each image", `fit within ${fitRadius} beams`, isBackgroundFitted ? "background fitted" : "background 0", "errors from the noise nearby, without the calibration"]
                : [`Pixels of ${regionName}`];
        const pale = this.pointsOf(this.selectedCurve).some(({isDetected}) => !isDetected) ? `pale: below ${DETECTION_LIMIT} sigma` : "";
        return [...how, polarizationName, frequency, `${measured.length} of ${samples.length} times`, pale].filter(part => part).join(" · ");
    }

    /** What can make the selected curve wrong or misleading */
    @computed get warnings(): string[] {
        const {method, samples} = this.selectedCurve;
        const measured = samples.filter(({value}) => value !== undefined);
        const count = (isMeant: (sample: LightCurveSample) => boolean) => measured.filter(isMeant).length;
        const warnings: string[] = [];
        const warn = (number: number, text: (times: string) => string) => number && warnings.push(text(number === 1 ? "1 time" : `${number} times`));

        warn(
            count(({isOutdated}) => !!isOutdated),
            times => `${times} still from before the last change, until the new measurement is done.`
        );

        const frequencies = measured.flatMap(({info}) => (info?.frequencyHz == null ? [] : [info.frequencyHz]));
        const [lowest, highest] = rangeOf(frequencies);
        if (highest > (1 + MAX_FREQUENCY_DIFFERENCE) * lowest) {
            warnings.push("The images have different frequencies. The spectrum of the source can look like a change in time.");
        }
        warn(frequencies.length ? measured.length - frequencies.length : 0, times => `The frequency of ${times} is unknown.`);
        warn(
            count(({unit}) => unit !== this.unit),
            times => `${times} not shown, because the unit is another one.`
        );
        warn(
            count(({info}) => !!info?.hasValueMask),
            times => `${times} with a mask by value. It hides faint pixels, so a faint source seems brighter.`
        );
        warn(
            count(({info}) => !!info?.isPlacedByPixels),
            times => `${times} without coordinates of the sky. The same pixels are measured.`
        );
        if (method === LightCurveMethod.PointSource) {
            warn(count(hasMuchLeft), times => `${times} with more left after the fit than noise: another source nearby, a wrong position, or an extended source.`);
            warn(
                count(({error}) => error === undefined),
                times => `${times} without an error, because there are too few pixels around the source.`
            );
        } else {
            const beams = measured.flatMap(({point}) => (point?.beam?.majorAxis ? [point.beam.majorAxis * (point.beam.minorAxis ?? 0)] : []));
            const [smallest, largest] = rangeOf(beams);
            if (largest > 1.2 * smallest) {
                warnings.push("The beams differ. A region has another part of a point source in each image. Use the method Point source for one.");
            }
        }
        const problems = new Map<string, number>();
        samples.forEach(({problem}) => problem && problems.set(problem, (problems.get(problem) ?? 0) + 1));
        problems.forEach((number, problem) => warn(number, times => `${times} without a value: ${problem}`));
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

/** Returns the lowest and the highest value. There can be too many for the arguments of `Math.min`. */
function rangeOf(values: readonly number[]): [number, number] {
    return values.reduce<[number, number]>(([low, high], value) => [Math.min(low, value), Math.max(high, value)], [Infinity, -Infinity]);
}

function hasMuchLeft({point}: LightCurveSample): boolean {
    const {residualRatio, rms, peak} = point?.pointSource ?? {};
    return residualRatio != null && rms != null && residualRatio > MAX_RESIDUAL_RATIO && residualRatio * rms > MAX_RESIDUAL_PART * Math.abs(peak ?? 0);
}

/** Whether a polarization can be negative, such as Stokes V. Then a negative value can be a detection. */
function isSigned({coordinate, polarizationName}: LightCurve): boolean {
    return /^(Stokes )?[QUV]$/.test(polarizationName) || /^[QUV]z$/.test(coordinate);
}
