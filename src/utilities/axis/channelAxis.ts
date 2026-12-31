import {CARTA} from "carta-protobuf";

import {formatMjdUtcAsIso, parseIsoUtcToMjdUtc} from "utilities/time/time";
import {timesOfAxis} from "utilities/time/timeAxis";

/** What the channels of an image are if they are not spectral, such as times or energies */
export interface OtherChannelAxis {
    /** The name for the user, such as "Time" */
    name: string;
    /** The type in the file, such as "TIME" */
    type: string;
    /** The unit of `values`. A date is an MJD in UTC. */
    unit: string;
    values: number[];
    isDate: boolean;
}

/** Returns the values of an axis, from its even steps or as the file lists them. An axis without values has the numbers of its pixels, from 0. */
function valuesOfAxis(axis: CARTA.ImageAxis.$Properties): {values: number[]; hasValues: boolean} {
    const values = timesOfAxis(axis).map(({value}) => value);
    const hasValues = values.length > 0 && values.every((value): value is number => value !== undefined && isFinite(value));
    return {values: hasValues ? (values as number[]) : values.map((_, i) => i), hasValues};
}

export function otherChannelAxisOf(axis: CARTA.ImageAxis.$Properties): OtherChannelAxis {
    const type = axis.type?.trim() ?? "";
    const isTime = axis.kind === CARTA.AxisKind.AXIS_TIME;
    const name = isTime ? "Time" : type || "Channel";
    const dates = isTime ? timesOfAxis(axis).map(({mjdUtc}) => mjdUtc) : [];
    if (dates.length && dates.every((mjd): mjd is number => mjd !== undefined)) {
        return {name, type, unit: "MJD", values: dates, isDate: true};
    }
    const {values, hasValues} = valuesOfAxis(axis);
    return {name, type, unit: hasValues ? (axis.unit ?? "") : "", values, isDate: false};
}

/** Returns the digits after the seconds that dates in MJD need to be told apart. */
export function getDateDigits(dates: readonly number[]): number {
    const steps = dates.slice(1).map((next, i) => Math.abs(next - dates[i]) * 86400);
    // A second and a half has a digit after the seconds too.
    return steps.every(step => Math.abs(step - Math.round(step)) < 1e-3) ? 0 : 3;
}

/** Returns a value of the axis for the user, with its unit. A date has as many digits as the steps need. */
export function formatChannelAxisValue({values, unit, isDate}: OtherChannelAxis, value: number): string {
    if (!isDate) {
        return `${Number(value.toPrecision(8))}${unit ? ` ${unit}` : ""}`;
    }
    return formatMjdUtcAsIso(value, getDateDigits(values));
}

/** Returns the place with the value that is nearest to a text of the user, such as "12.5 keV" or "2020-05-31 02:00". Undefined if it is no value. */
export function findPlaceOfText({values, isDate}: OtherChannelAxis, text: string): number | undefined {
    const [, day, time = "00:00", seconds = ":00"] = text.trim().match(/^(\d{4}-\d{2}-\d{2})(?:[T ]+(\d{2}:\d{2})(:\d{2}(?:\.\d+)?)?)?(?: *(?:Z|UTC))?$/i) ?? [];
    const value = isDate ? (day ? parseIsoUtcToMjdUtc(`${day}T${time}${seconds}`) : NaN) : parseFloat(text);
    if (!isFinite(value) || !values.length) {
        return undefined;
    }
    return values.reduce((nearest, other, i) => (Math.abs(other - value) < Math.abs(values[nearest] - value) ? i : nearest), 0);
}

/** Returns the place of a value between the channels, such as 2.5, or outside of them. The values go up or down. */
export function positionInValues(values: readonly number[], value: number): number {
    if (values.length < 2) {
        return 0;
    }
    const isUpward = values[values.length - 1] >= values[0];
    const following = values.findIndex(other => (isUpward ? other >= value : other <= value));
    const end = Math.max(1, following < 0 ? values.length - 1 : following);
    return end - 1 + (value - values[end - 1]) / (values[end] - values[end - 1]);
}

const SECOND = 1 / 86400;
const TICK_STEPS = [1, 2, 5, 10, 15, 30, 60, 120, 300, 600, 900, 1800, 3600, 7200, 10800, 21600, 43200].map(seconds => seconds * SECOND);

/** The steps of an axis of dates that are whole months, in months */
const MONTH_STEPS = [2, 3, 6, 12, 24, 60, 120, 240, 600, 1200];
const DAYS_IN_MONTH = 30.44;

/** Returns the first days of months between two dates, such as each first of January. */
function getMonthTicks(min: number, max: number, months: number): {value: number; label: string}[] {
    const monthOf = (mjd: number) => {
        const [year, month] = formatMjdUtcAsIso(mjd, 0).split("-").map(Number);
        return 12 * year + month - 1;
    };
    const ticks: {value: number; label: string}[] = [];
    for (let month = Math.ceil(monthOf(min) / months) * months; month <= monthOf(max); month += months) {
        const label = `${Math.floor(month / 12)}-${String((month % 12) + 1).padStart(2, "0")}-01`;
        const value = parseIsoUtcToMjdUtc(`${label}T00:00:00`);
        if (value >= min && value <= max) {
            ticks.push({value, label});
        }
    }
    return ticks;
}

/**
 * Returns the marks of an axis of dates. The first mark has the date and the time, and the next ones have the date only when it is another.
 *
 * @param offsetAt - how far the clocks are ahead of UTC at a time, in days. The marks are at round times of these clocks. The default is UTC.
 */
export function getDateTicks(min: number, max: number, maxCount: number = 6, offsetAt?: (mjdUtc: number) => number): {value: number; label: string}[] {
    if (!offsetAt) {
        return getClockTicks(min, max, maxCount);
    }
    return getClockTicks(min + offsetAt(min), max + offsetAt(max), maxCount).flatMap(({value: clock, label}) => {
        const value = clock - offsetAt(clock - offsetAt(clock));
        // The clocks skip some times when they are put forward.
        return Math.abs(value + offsetAt(value) - clock) < SECOND ? [{value, label}] : [];
    });
}

function getClockTicks(min: number, max: number, maxCount: number): {value: number; label: string}[] {
    const range = max - min;
    if (!(range > 0) || !isFinite(range)) {
        return [];
    }
    const rough = range / maxCount;
    if (rough > 45) {
        return getMonthTicks(min, max, MONTH_STEPS.find(months => months * DAYS_IN_MONTH >= rough) ?? MONTH_STEPS[MONTH_STEPS.length - 1]);
    }
    const decade = (unit: number) => {
        const power = 10 ** Math.floor(Math.log10(rough / unit));
        return [1, 2, 5, 10].map(factor => factor * power * unit).find(step => step >= rough)!;
    };
    const step = rough < SECOND ? decade(SECOND) : (TICK_STEPS.find(candidate => candidate >= rough) ?? Math.max(1, Math.round(decade(1))));
    const digits = step < SECOND * 0.999 ? Math.min(6, Math.ceil(-Math.log10(step / SECOND) - 1e-6)) : 0;
    let date = "";
    const first = Math.ceil(min / step - 1e-3);
    const last = Math.floor(max / step + 1e-3);
    return Array.from({length: last - first + 1}, (_, i) => {
        const value = (first + i) * step;
        const [day, time] = formatMjdUtcAsIso(value, digits).split("T");
        const shownTime = step >= 60 * SECOND * 0.999 ? time.slice(0, 5) : time;
        const label = step >= 1 ? day : day === date ? shownTime : `${day} ${shownTime}`;
        date = day;
        return {value, label};
    });
}
