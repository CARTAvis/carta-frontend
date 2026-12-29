import {action, computed, makeObservable, observable} from "mobx";

import {PlotType} from "enums";
import {TimeSeriesStore} from "stores";
import {keyOfElement, LightCurve, LightCurveMethod, type LightCurveSample} from "stores/LightCurve/LightCurve";
import {formatMjdUtcAsIso, toFixed} from "utilities";
import {getDateTicks} from "utilities/axis/channelAxis";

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

export class LightCurveWidgetStore {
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
        const units = [this.selectedCurve, ...this.curves].flatMap(({samples}) => samples.filter(({value}) => value !== undefined).map(({unit}) => unit));
        return units[0] ?? "";
    }

    /** What is drawn of a curve */
    pointsOf(curve: LightCurve): LightCurvePlotPoint[] {
        return curve.samples.flatMap((sample, index) => {
            const {value, error, unit, element} = sample;
            if (value === undefined || !isFinite(value) || unit !== this.unit || this.hiddenKeys.has(keyOfElement(element))) {
                return [];
            }
            return [{x: this.positionOf(element.mjdUtc, index), y: value, error, isDetected: error === undefined || value >= DETECTION_LIMIT * error || isSigned(curve), sample}];
        });
    }

    /** How the selected curve is measured, in one line. So a picture of the widget says it too. */
    @computed get summary(): string {
        const {method, samples, fitRadius, isBackgroundFitted, regionName, polarizationName} = this.selectedCurve;
        const measured = samples.filter(({value}) => value !== undefined);
        const frequencies = measured.flatMap(({info}) => (info?.frequencyHz == null ? [] : [info.frequencyHz / 1e9]));
        const [low, high] = [Math.min(...frequencies), Math.max(...frequencies)];
        const frequency = !frequencies.length ? "" : high - low > 1e-4 * low ? `${toFixed(low, 3)} to ${toFixed(high, 3)} GHz` : `${toFixed(low, 3)} GHz`;
        const how =
            method === LightCurveMethod.PointSource
                ? [`Point source at the center of ${regionName}`, "beam of each image", `fit within ${fitRadius} beams`, isBackgroundFitted ? "background fitted" : "background 0", "errors from the noise nearby"]
                : [`Pixels of ${regionName}`];
        return [...how, polarizationName, frequency, `${measured.length} of ${samples.length} times`].filter(part => part).join(" · ");
    }

    /** What can make the selected curve wrong or misleading */
    @computed get warnings(): string[] {
        const {method, samples} = this.selectedCurve;
        const measured = samples.filter(({value}) => value !== undefined);
        const count = (isMeant: (sample: LightCurveSample) => boolean) => measured.filter(isMeant).length;
        const warnings: string[] = [];
        const warn = (number: number, text: (times: string) => string) => number && warnings.push(text(number === 1 ? "1 time" : `${number} times`));

        const frequencies = measured.flatMap(({info}) => (info?.frequencyHz == null ? [] : [info.frequencyHz]));
        if (frequencies.length && Math.max(...frequencies) > (1 + MAX_FREQUENCY_DIFFERENCE) * Math.min(...frequencies)) {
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
            if (beams.length && Math.max(...beams) > 1.2 * Math.min(...beams)) {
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
        const {method, samples} = curve;
        const isPointSource = method === LightCurveMethod.PointSource;
        const columns: [string, (sample: LightCurveSample, index: number) => string | number | null | undefined][] = [
            ["index", (_, index) => index],
            ["image", ({element}) => element.frame.filename],
            ["time_index", ({element}) => element.timeIndex],
            ["time_utc", ({element}) => element.isoUtc || element.label],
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

function hasMuchLeft({point}: LightCurveSample): boolean {
    const {residualRatio, rms, peak} = point?.pointSource ?? {};
    return residualRatio != null && rms != null && residualRatio > MAX_RESIDUAL_RATIO && residualRatio * rms > MAX_RESIDUAL_PART * Math.abs(peak ?? 0);
}

/** Whether a polarization can be negative, such as Stokes V. Then a negative value can be a detection. */
function isSigned({coordinate, polarizationName}: LightCurve): boolean {
    return /^(Stokes )?[QUV]$/.test(polarizationName) || /^[QUV]z$/.test(coordinate);
}
