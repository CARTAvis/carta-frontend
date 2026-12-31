import type {CurveFitAnswer, CurveFitResult, CurveModel, FittedNumber} from "analysis_wrapper";

import {FormatIntensityUnit, ToSuperscript} from "models/Spectral/SpectralDefinition";

import {type DisplayUnit, formatEta, formatMeasured} from "./valueText";

/** What a number of a model is. It says its unit. */
type NumberKind = "value" | "rate" | "area" | "time" | "duration" | "yearly-change" | "daily-change" | "magnitude" | "percent" | "plain";

export interface NumberInfo {
    label: string;
    kind: NumberKind;
    /** A rate is a value divided by this power of the days. */
    power?: number;
    /** The parameter keeps this value until the user lets the fit change it. */
    fixedValue?: number;
    /** The table leaves it out, because other numbers tell it better. */
    isHidden?: boolean;
}

interface ModelInfo {
    label: string;
    /** For a narrow widget. Left out if the label is short */
    shortLabel?: string;
    parameters: (degree: number) => NumberInfo[];
    derived: (degree: number) => NumberInfo[];
    /** The name and the limits of the number that the user chooses, such as the degree of a polynomial */
    order?: {name: "Degree" | "Terms"; min: number; max: number};
    /** How many parameters each band has of its own, if all bands have the same shape. Left out for a model without a shape */
    ownCount?: (degree: number) => number;
    /** Whether the parameters count from a reference time */
    hasReference?: boolean;
    /** Whether the user has to say when the time is 0 */
    needsStart?: boolean;
}

const CONSTANT: NumberInfo = {label: "Constant", kind: "value"};
const AMPLITUDE: NumberInfo = {label: "Amplitude", kind: "value"};
const REFERENCE_VALUE: NumberInfo = {label: "Value at the reference time", kind: "value"};

const NO_CONSTANT: NumberInfo = {...CONSTANT, fixedValue: 0};
const TRANSIENT_TIMES: NumberInfo[] = [
    {label: "Reference time", kind: "time"},
    {label: "Rise time", kind: "duration"},
    {label: "Fall time", kind: "duration"}
];
const TRANSIENT_DERIVED: NumberInfo[] = [
    {label: "Time of peak", kind: "time"},
    {label: "Peak above the constant", kind: "value"},
    {label: "Decline in 15 days", kind: "magnitude"},
    {label: "Half to peak", kind: "duration"},
    {label: "Peak to half", kind: "duration"}
];

const MEAN: NumberInfo = {label: "Mean", kind: "value"};
export const PERIOD: NumberInfo = {label: "Period", kind: "duration"};

function termInfos<T>(terms: number, infosOf: (term: number) => T[]): T[] {
    return Array.from({length: terms}, (_, i) => infosOf(i + 1)).flat();
}

/** In the order of the menu */
export const MODELS: Record<CurveModel, ModelInfo> = {
    constant: {label: "Constant", parameters: () => [CONSTANT], derived: () => []},
    line: {label: "Line", parameters: () => [REFERENCE_VALUE, {label: "Slope", kind: "rate", power: 1}], derived: () => [{label: "Change", kind: "yearly-change"}], hasReference: true},
    polynomial: {
        label: "Polynomial",
        parameters: degree => [REFERENCE_VALUE, ...Array.from({length: degree}, (_, i): NumberInfo => ({label: `Coefficient ${i + 1}`, kind: "rate", power: i + 1}))],
        derived: () => [
            {label: "Time of maximum", kind: "time"},
            {label: "Maximum", kind: "value"},
            {label: "Time of minimum", kind: "time"},
            {label: "Minimum", kind: "value"}
        ],
        hasReference: true,
        order: {name: "Degree", min: 2, max: 6}
    },
    gaussian: {label: "Gaussian", parameters: () => [CONSTANT, AMPLITUDE, {label: "Center", kind: "time"}, {label: "FWHM", kind: "duration"}], derived: () => [], ownCount: () => 2},
    flare: {
        label: "Flare",
        parameters: () => [CONSTANT, AMPLITUDE, {label: "Time of peak", kind: "time"}, {label: "Rise time", kind: "duration"}, {label: "Decay time", kind: "duration"}],
        derived: () => [
            {label: "Width at half height", kind: "duration"},
            {label: "Area", kind: "area"}
        ],
        ownCount: () => 2
    },
    exponential: {label: "Exponential", parameters: () => [CONSTANT, {label: "Amplitude at the reference time", kind: "value"}, {label: "Time scale", kind: "duration"}], derived: () => [], ownCount: () => 2, hasReference: true},
    "power-law": {label: "Power law", parameters: () => [NO_CONSTANT, {label: "Value at the reference time", kind: "value"}, {label: "Slope", kind: "plain"}], derived: () => [], ownCount: () => 2, hasReference: true, needsStart: true},
    "broken-power-law": {
        label: "Broken power law",
        shortLabel: "Broken law",
        parameters: () => [
            NO_CONSTANT,
            {label: "Value at the break", kind: "value"},
            {label: "Break", kind: "duration"},
            {label: "Slope before", kind: "plain"},
            {label: "Slope after", kind: "plain"},
            {label: "Sharpness", kind: "plain", fixedValue: 5}
        ],
        derived: () => [],
        ownCount: () => 2,
        needsStart: true
    },
    bazin: {label: "Transient (Bazin)", shortLabel: "Bazin", parameters: () => [CONSTANT, AMPLITUDE, ...TRANSIENT_TIMES], derived: () => TRANSIENT_DERIVED, ownCount: () => 2},
    villar: {
        label: "Transient (Villar)",
        shortLabel: "Villar",
        parameters: () => [CONSTANT, AMPLITUDE, {label: "Plateau slope", kind: "rate", power: 1}, ...TRANSIENT_TIMES, {label: "Plateau length", kind: "duration"}],
        derived: () => TRANSIENT_DERIVED,
        ownCount: () => 3
    },
    sine: {
        label: "Sine",
        parameters: terms => [MEAN, ...termInfos(terms, term => [`Sine ${term}`, `Cosine ${term}`]).map((label): NumberInfo => ({label, kind: "value", isHidden: true})), PERIOD],
        derived: terms => [
            {label: "Range", kind: "value"},
            {label: "Time of maximum", kind: "time"},
            ...termInfos(terms, term => [term, term]).map((term, i): NumberInfo => (i % 2 ? {label: `Phase of term ${term}`, kind: "plain"} : {label: `Amplitude of term ${term}`, kind: "value"}))
        ],
        hasReference: true,
        order: {name: "Terms", min: 1, max: 6},
        ownCount: terms => 1 + 2 * terms
    },
    transit: {
        label: "Transit",
        parameters: () => [{label: "Level", kind: "value"}, {label: "Depth", kind: "value"}, {label: "Time of mid-transit", kind: "time"}, {label: "Duration", kind: "duration"}, {label: "Ingress", kind: "duration"}, PERIOD],
        derived: () => [{label: "Relative depth", kind: "percent"}],
        ownCount: () => 2
    }
};

/** Of a power law that all bands have together. The other parameters are then those at `REFERENCE_GHZ`. */
export const SPECTRAL_INDEX: NumberInfo = {label: "Spectral index", kind: "plain"};

/** The parameters of a model, with the spectral index if there is one parameter more */
export function parametersOf(model: CurveModel, degree: number, count: number): NumberInfo[] {
    const infos = MODELS[model].parameters(degree);
    return count > infos.length ? [...infos, SPECTRAL_INDEX] : infos;
}

/** Whether a model repeats. Its last parameter is the period. */
export function hasPeriod(model: CurveModel | undefined): model is "sine" | "transit" {
    return model === "sine" || model === "transit";
}

/** The times between two others where the slope of a transit changes. Between them it is a straight line, so nothing more is needed to draw it. */
export function transitCorners(parameters: readonly FittedNumber[], first: number, last: number): number[] {
    const [, , middle, duration, ingress, period] = parameters.map(({value}) => value);
    const half = duration / 2;
    const from = Math.floor((first - middle) / period);
    const count = Math.ceil((last - middle) / period) - from + 1;
    // More dips than this are not told apart on a screen.
    if (!(count < 1000)) {
        return [];
    }
    return Array.from({length: count}, (_, i) => middle + (from + i) * period)
        .flatMap(center => [-half, ingress - half, half - ingress, half].map(shift => center + shift))
        .filter(time => time > first && time < last);
}

/** The number that a model starts with, such as the degree of a polynomial */
export function leastOrderOf(model: CurveModel | undefined): number {
    return (model && MODELS[model].order?.min) ?? 1;
}

const DAYS_PER_YEAR = 365.25;
const TIME_DIGITS = 5;

/** The unit of a number in the texts, and what to multiply it by */
export function unitOf({kind, power = 1}: NumberInfo, {unit, factor}: DisplayUnit): DisplayUnit {
    const name = FormatIntensityUnit(unit);
    switch (kind) {
        case "value":
            return {unit: name, factor};
        case "rate":
            return {unit: `${name || "1"}/d${power > 1 ? ToSuperscript(`${power}`) : ""}`, factor};
        case "area":
            return {unit: `${name} d`.trim(), factor};
        case "time":
            return {unit: "MJD", factor: 1};
        case "duration":
            return {unit: "d", factor: 1};
        case "yearly-change":
            return {unit: "% per year", factor: 100 * DAYS_PER_YEAR};
        case "daily-change":
            return {unit: "% per day", factor: 100};
        case "magnitude":
            return {unit: "mag", factor: 1};
        case "percent":
            return {unit: "%", factor: 100};
        case "plain":
            return {unit: "", factor: 1};
    }
}

/** Such as "8.14 ± 0.14", in the unit of `unitOf` */
export function numberText(info: NumberInfo, {value, error}: Pick<FittedNumber, "value" | "error">, displayUnit: DisplayUnit): string {
    const {factor} = unitOf(info, displayUnit);
    if (info.kind === "time" && error === undefined) {
        return value.toFixed(TIME_DIGITS);
    }
    return formatMeasured(value * factor, error === undefined ? undefined : error * factor);
}

/** With its unit, such as "8.14 ± 0.14 mJy" or "MJD 58617.86 ± 0.32" */
function quantity(info: NumberInfo, number: FittedNumber, displayUnit: DisplayUnit, isShort: boolean): string {
    const text = numberText(info, number, displayUnit);
    const shown = isShort ? text.split(" ± ")[0] : text;
    const {unit} = unitOf(info, displayUnit);
    return info.kind === "time" ? `${unit} ${shown}` : `${shown} ${unit}`.trim();
}

/** χ² divided by the number of points that are more than the parameters. About 1 if the model follows the points */
export function ratioText({chiSquared, count, freeCount}: CurveFitResult): string {
    const ratio = chiSquared / (count - freeCount);
    return ratio < 1000 ? ratio.toFixed(1) : formatEta(ratio);
}

/** What the fit found, in a few words. A short one has no errors. */
export function shortResult(model: CurveModel, degree: number, result: CurveFitResult, displayUnit: DisplayUnit, isShort = false): string {
    const {parameters, derived} = result;
    const infos = [...MODELS[model].parameters(degree), ...MODELS[model].derived(degree)];
    const numbers = [...parameters, ...derived];
    const textOf = (label: string) => {
        const i = infos.findIndex(info => info.label === label);
        return quantity(infos[i], numbers[i], displayUnit, isShort);
    };
    const extreme = (name: "maximum" | "minimum") => `${name} ${textOf(name === "maximum" ? "Maximum" : "Minimum")} at ${textOf(`Time of ${name}`)}`;
    const transient = () => (isNaN(derived[0].value) ? "no peak in the data" : `peak ${isShort ? "" : `${textOf("Peak above the constant")} `}at ${textOf("Time of peak")}`);
    const index = parametersOf(model, degree, parameters.length).includes(SPECTRAL_INDEX) && !isShort ? ` · spectral index ${quantity(SPECTRAL_INDEX, parameters.at(-1)!, displayUnit, false)}` : "";
    const texts: Record<CurveModel, () => string> = {
        constant: () => `${result.chance === undefined ? "mean" : "weighted mean"} ${textOf("Constant")}`,
        line: () => `slope ${textOf("Slope")}`,
        polynomial: () => (!isNaN(derived[0].value) ? extreme("maximum") : !isNaN(derived[2].value) ? extreme("minimum") : `degree ${degree}`),
        gaussian: () => `${parameters[1].value < 0 ? "dip" : "peak"} at ${textOf("Center")}${isShort ? "" : ` · FWHM ${textOf("FWHM")}`}`,
        flare: () => `peak at ${textOf("Time of peak")}${isShort ? "" : ` · width at half height ${textOf("Width at half height")}`}`,
        exponential: () => `time scale ${textOf("Time scale")}`,
        "power-law": () => `slope ${textOf("Slope")}`,
        "broken-power-law": () => `break after ${textOf("Break")}${isShort ? "" : ` · slopes ${textOf("Slope before")} and ${textOf("Slope after")}`}`,
        bazin: transient,
        villar: transient,
        sine: () => `period ${textOf("Period")}${isShort ? "" : ` · range ${textOf("Range")}`}`,
        transit: () => `period ${textOf("Period")}${isShort ? "" : ` · depth ${textOf("Depth")}`}`
    };
    return texts[model]() + index;
}

/** Such as "χ² = 857 for 46 points and 5 parameters: ratio 20.9". Without errors, χ² has no meaning. */
export function statisticsText(result: CurveFitResult): string {
    const {chiSquared, count, freeCount, chance, isTogether} = result;
    const parameters = `${freeCount} ${freeCount === 1 ? "parameter" : "parameters"}${isTogether ? " of all bands" : ""}`;
    return chance === undefined ? `${count} points and ${parameters}` : `χ² = ${formatEta(chiSquared)} for ${count} points and ${parameters}: ratio ${ratioText(result)}`;
}

/** Why there is no fit, or what can be wrong with it */
export function warningsOfFit(answer: CurveFitAnswer, count: number, isZoomed: boolean, isCut = false): string[] {
    if ("refusal" in answer) {
        switch (answer.refusal) {
            case "few-times":
                return [`This model needs at least ${answer.least} times. The curve has ${count}${isCut ? " after the start time" : ""}${isZoomed ? " in the view" : ""}.`];
            case "degree":
                return ["The degree is too high for these times."];
            case "input":
                return ["The fit cannot start from these values. Change them, or use automatic start values."];
        }
    }
    const {chance, errorScale, hasConverged, isNarrow, isNearlyStraight, isRiseUnresolved, hasNoPeak, isRiseUncertain, isPlateauUncertain, isBreakUncertain, hasFewCycles, hasGapInPhase} = answer;
    return [
        hasConverged ? "" : "The fit did not converge. Change a start value or fix a parameter.",
        chance !== undefined && chance < 0.001
            ? `The model does not follow the points within their errors (ratio ${ratioText(answer)}, expected about 1). The errors are multiplied by ${formatEta(errorScale)}, but they can still be too small.`
            : "",
        chance !== undefined && chance > 0.999 ? "The points are closer to the model than their errors allow. The errors may be too large." : "",
        isNarrow ? "The peak is narrower than the spacing of the times. Its width is not determined." : "",
        isNearlyStraight ? "The time scale is longer than the data. A line fits as well." : "",
        isRiseUnresolved ? "The rise is not resolved. The rise time is fixed." : "",
        hasNoPeak ? "The model has no peak inside the data." : "",
        isRiseUncertain ? "Few times are before the peak. The rise time and the time of the peak are uncertain." : "",
        isPlateauUncertain ? "The points do not tell the length of the plateau. The Bazin model may be enough." : "",
        isBreakUncertain ? "Few times are on one side of the break. The slope there is uncertain." : "",
        hasFewCycles ? "The data cover fewer than 2 cycles. The period is uncertain." : "",
        hasGapInPhase ? "More than 0.3 of a cycle has no times. The shape there is not known." : ""
    ].filter(warning => warning);
}

export interface NumberRow {
    info: NumberInfo;
    number: FittedNumber;
    /** Whether it is no result, but where the parameters count from */
    isOrigin?: boolean;
}

function originRow(label: string, value: number): NumberRow {
    return {info: {label, kind: "time"}, number: {value, state: "fixed"}, isOrigin: true};
}

/** The numbers that follow from the parameters, and the reference time. Those that the model does not have are left out. */
export function derivedRows(model: CurveModel, degree: number, {derived, reference}: CurveFitResult): NumberRow[] {
    // More than all of the brightness in a year says little.
    const infoOf = (info: NumberInfo, {value}: FittedNumber): NumberInfo => (info.kind === "yearly-change" && Math.abs(value) * DAYS_PER_YEAR > 1 ? {...info, kind: "daily-change"} : info);
    const rows: NumberRow[] = MODELS[model]
        .derived(degree)
        .map((info, i) => ({info: infoOf(info, derived[i]), number: derived[i]}))
        .filter(({number}) => !isNaN(number.value));
    return MODELS[model].hasReference ? [...rows, originRow("Reference time", reference)] : rows;
}

function nameOf(model: CurveModel, degree: number): string {
    return `${MODELS[model].label}${model === "polynomial" ? `, degree ${degree}` : model === "sine" ? `, ${degree} ${degree === 1 ? "term" : "terms"}` : ""}`;
}

/** Such as "Broken power law, sharpness free". It says which parameters are kept or free if that is not as usual. */
export function trialName(model: CurveModel, degree: number, starts: readonly {value?: number; isFixed: boolean}[], displayUnit: DisplayUnit): string {
    const changes = parametersOf(model, degree, starts.length).flatMap((info, i) => {
        const {value, isFixed} = starts[i];
        const name = info.label.toLowerCase();
        if (info.isHidden) {
            return [];
        }
        if (!isFixed) {
            return info.fixedValue === undefined ? [] : [`${name} free`];
        }
        return value === undefined || value === info.fixedValue ? [] : [`${name} ${Number((value * unitOf(info, displayUnit).factor).toPrecision(info.kind === "time" ? 9 : 4))}`];
    });
    return [nameOf(model, degree), ...changes].join(", ");
}

/** The result as lines of text, to copy or to save */
export function reportOf(model: CurveModel, degree: number, result: CurveFitResult, displayUnit: DisplayUnit): string[] {
    const line = ({info, number, isOrigin}: NumberRow) => {
        const {unit} = unitOf(info, displayUnit);
        const note = number.state === "limit" ? " (at limit)" : number.state === "fixed" && !isOrigin ? " (fixed)" : "";
        return `${info.label}${unit && ` (${unit})`}: ${numberText(info, number, displayUnit)}${note}`;
    };
    const parameters = parametersOf(model, degree, result.parameters.length)
        .map((info, i) => ({info, number: result.parameters[i]}))
        .filter(({info}) => !info.isHidden);
    return [nameOf(model, degree), ...[...parameters, ...derivedRows(model, degree, result), ...(result.start === undefined ? [] : [originRow("Start time", result.start)])].map(line), statisticsText(result)];
}
