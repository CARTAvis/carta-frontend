import type {PeakMeaning, PeriodAnswer, PeriodMethod, PeriodPeak, PeriodResult} from "analysis_wrapper";

import {FormatIntensityUnit, ToSuperscript} from "models/Spectral/SpectralDefinition";

import {type DisplayUnit, formatMeasured} from "./valueText";

/** In the order of the menu, with what the user has to know of a result */
export const PERIOD_METHODS: Record<PeriodMethod, {label: string; hint: string}> = {
    "lomb-scargle": {label: "Lomb-Scargle", hint: "The probability is for noise that is independent from image to image. Slow changes without a period can give a peak too."},
    box: {label: "Box (transits, eclipses)", hint: "Eclipsing binaries often show at half their period. Try × 2 and look at the folded curve."},
    "phase-dispersion": {label: "Phase dispersion", hint: "The power is high where times of the same phase have similar values. It suits curves of any shape, and does not use the errors. No false alarm probability is known for it."}
};

/** The paper of the method expects a signal of at least 6 for a dip that is real (Kovács et al. 2002). */
const LEAST_SIGNAL = 6;
/** Noise is often above 6 when more periods than this are tried, but seldom above 7. */
const MANY_PERIODS = 1e5;

/** Fewer cycles than this can be chance. */
const FEW_CYCLES = 5;

/** The common reasons why times repeat, in days. The part tells how near a period has to be: less than the difference of the two days for them. */
const SAMPLINGS: [period: number, part: number, name: string][] = [
    [1 / 1.0027379, 0.0008, "1 sidereal day"],
    [1, 0.0008, "1 day"],
    [1 / 2.0054758, 0.0008, "1/2 sidereal day"],
    [1 / 2, 0.0008, "1/2 day"],
    [29.53, 0.03, "1 month"],
    [365.25, 0.03, "1 year"]
];

const FACTORS: [factor: number, name: string][] = [
    [2, "twice the period"],
    [3, "three times the period"],
    [1 / 2, "half the period"],
    [1 / 3, "a third of the period"]
];

/** Writes a period in days with the digits that a curve of this length, in days, can tell. */
export function periodText(period: number, span: number): string {
    const digits = Math.ceil(-Math.log10((period * period) / (20 * span)));
    return period.toFixed(Math.min(Math.max(0, digits), 12));
}

/** Such as "0.0021", "2.05" or "14" */
export function roughPeriod(period: number): string {
    return `${Number(period.toPrecision(period >= 1000 ? 4 : 2))}`;
}

function samplingName(days: number): string {
    return SAMPLINGS.find(([period, part]) => Math.abs(days / period - 1) < part)?.[2] ?? `${Number(days.toPrecision(4))} d`;
}

/** What a peak may be, compared with the highest one */
export function meaningText(meaning: PeakMeaning): string {
    switch (meaning.kind) {
        case "highest":
            return "Highest peak";
        case "multiple": {
            const name = FACTORS.find(([factor]) => Math.abs(factor - meaning.factor) < 0.01)?.[1] ?? "";
            const text = meaning.isNear ? `near ${name}` : name;
            return text.charAt(0).toUpperCase() + text.slice(1);
        }
        case "alias":
            return `Alias, sampling of ${samplingName(meaning.samplingDays)}`;
        case "unknown":
            return "";
    }
}

/** Such as "0.12" or "1.4 × 10⁻¹³" */
function chanceText(chance: number): string {
    if (chance >= 0.001) {
        return `${Number(chance.toPrecision(2))}`;
    }
    const [digits, power] = Math.max(chance, 1e-99).toExponential(1).split("e");
    return `${digits} × 10${ToSuperscript(power)}`;
}

/** Such as "Highest peak: false alarm probability below 1.4 × 10⁻¹³ · 58,065 periods tried", or what the dip is */
export function searchText({falseAlarm, peaks, grid, dip}: PeriodResult, {unit, factor}: DisplayUnit): string {
    const tried = `${grid.count.toLocaleString("en")} periods tried`;
    if (dip) {
        return `Highest peak: depth ${formatMeasured(dip.depth * factor, undefined)} ${FormatIntensityUnit(unit)}`.trim() + ` · length ${roughPeriod(dip.length)} d · signal ${dip.signal.toFixed(1)} · ${tried}`;
    }
    return falseAlarm === undefined || !peaks.length ? tried : `Highest peak: false alarm probability below ${chanceText(falseAlarm)} · ${tried}`;
}

/** Why there is no result, or what can mislead in it. `span` is the length of the curve in days. */
export function warningsOfPeriods(answer: PeriodAnswer, count: number, span: number): string[] {
    if ("refusal" in answer) {
        return [answer.refusal === "few-times" ? `The search needs at least ${answer.least} times. The curve has ${count}.` : "There is no period to search in this range."];
    }
    const {peaks, isBetterAtTwice, higherEnd, grid, dip} = answer;
    if (!peaks.length && higherEnd === undefined) {
        return ["There is no peak in this range."];
    }
    const [highest] = peaks;
    const leastSignal = grid.count > MANY_PERIODS ? LEAST_SIGNAL + 1 : LEAST_SIGNAL;
    const cycles = highest ? span / highest.period : Infinity;
    const isLongEnd = higherEnd !== undefined && Math.abs(higherEnd * grid.first - 1) < 1e-6;
    return [
        higherEnd === undefined
            ? ""
            : isLongEnd
              ? `The power is higher at the longest period, ${roughPeriod(higherEnd)} d. The curve also changes slowly, without a period or with a longer one.`
              : `The power is higher at the shortest period, ${roughPeriod(higherEnd)} d. Search shorter ones too.`,
        dip && dip.signal < leastSignal ? `The dip is weak. With ${grid.count.toLocaleString("en")} periods tried, a signal below ${leastSignal} can be noise.` : "",
        peaks.some(({meaning}) => meaning.kind === "alias") ? "The times repeat, so the true period also shows at other periods (aliases). The highest peak can be an alias too." : "",
        cycles < FEW_CYCLES ? `The data cover only ${cycles.toFixed(1)} cycles of the highest peak.` : "",
        isBetterAtTwice ? `The curve repeats better at twice the period of the highest peak, ${periodText(2 * highest.period, span)} d. Try × 2.` : "",
        grid.isCoarse ? "There are too many periods to try all. Peaks can be missed: narrow the range for a finer search." : ""
    ].filter(warning => warning);
}

/** Where the numbers of the peaks are in the plot. Those of peaks that are too near each other are one text, such as "4, 5". */
export function peakLabels(peaks: readonly PeriodPeak[], width: number): {x: number; y: number; text: string}[] {
    const labels: {x: number; y: number; text: string}[] = [];
    peaks.forEach(({period, power}, i) => {
        const x = Math.log10(period);
        const near = labels.find(label => Math.abs(label.x - x) < width);
        if (near) {
            near.text += `, ${i + 1}`;
        } else {
            labels.push({x, y: power, text: `${i + 1}`});
        }
    });
    return labels;
}

/** The highest and the lowest power in each of `columns` equal parts of a range of log10(period), from the short to the long periods */
export function reducePeriodogram({grid, power}: PeriodResult, from: number, to: number, columns: number): {x: number; y: number}[] {
    const placeOf = (x: number) => (10 ** -x - grid.first) / grid.step;
    const xOf = (place: number) => -Math.log10(grid.first + place * grid.step);
    const [first, last] = [Math.max(0, Math.floor(placeOf(to))), Math.min(grid.count - 1, Math.ceil(placeOf(from)))];
    if (last < first) {
        return [];
    }
    const all = (start: number, end: number) => Array.from({length: end - start + 1}, (_, i) => ({x: xOf(end - i), y: power[end - i]}));
    if (last - first <= 2 * columns) {
        return all(first, last);
    }
    const points: {x: number; y: number}[] = [];
    let end = last;
    for (let column = 1; column <= columns && end >= first; column++) {
        const start = column === columns ? first : Math.max(first, Math.ceil(placeOf(from + ((to - from) * column) / columns)));
        if (end - start < 2) {
            points.push(...all(start, end));
        } else {
            let [low, high] = [start, start];
            for (let i = start; i <= end; i++) {
                low = power[i] < power[low] ? i : low;
                high = power[i] > power[high] ? i : high;
            }
            points.push(...[Math.max(low, high), Math.min(low, high)].map(place => ({x: xOf(place), y: power[place]})));
        }
        end = start - 1;
    }
    return points;
}

/** The period with the highest power near a place on the axis. `reach` is in the units of log10(period). */
export function nearestPeak({grid, power, peaks}: PeriodResult, x: number, reach: number): number {
    const peak = peaks.find(({period}) => Math.abs(Math.log10(period) - x) < reach);
    if (peak) {
        return peak.period;
    }
    const placeOf = (position: number) => Math.min(grid.count - 1, Math.max(0, Math.round((10 ** -position - grid.first) / grid.step)));
    const [first, last] = [placeOf(x + reach), placeOf(x - reach)];
    let highest = first;
    for (let i = first; i <= last; i++) {
        highest = power[i] > power[highest] ? i : highest;
    }
    return 1 / (grid.first + highest * grid.step);
}

/** The table of a search, to save */
export function periodTableOf({grid, power, peaks}: PeriodResult, comments: string[], span: number): string {
    const found = peaks.map(({period, power: height, meaning}) => `Peak: ${periodText(period, span)} d, power ${height.toFixed(3)}. ${meaningText(meaning)}`);
    const rows = Array.from(power, (value, i) => `${1 / (grid.first + i * grid.step)}\t${value}`);
    return [...[...comments, ...found, "period_d\tpower"].map(comment => `# ${comment}`), ...rows, ""].join("\n");
}
