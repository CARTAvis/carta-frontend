import type {TimeSeriesElement} from "stores/TimeSeriesStore/TimeSeriesStore";

import {timeTextOf, type TimeWriter} from "./measurement";

/** Leaves some decimal places of the seconds of a date with a time. */
export function cutSeconds(iso: string, digits: number): string {
    const [whole, fraction = ""] = iso.split(".");
    return digits ? `${whole}.${fraction.slice(0, digits).padEnd(digits, "0")}` : whole;
}

/** The decimal places of the seconds that tell the dates apart */
export function secondDigitsOf(elements: readonly Pick<TimeSeriesElement, "isoUtc">[]): 0 | 3 | 6 {
    const dates = new Set(elements.map(({isoUtc}) => isoUtc));
    const isEnough = (digits: number) => new Set(Array.from(dates, date => cutSeconds(date, digits))).size === dates.size;
    return isEnough(0) ? 0 : isEnough(3) ? 3 : 6;
}

/** Returns what writes the times as dates in UTC with the digits that tell them apart, or as the file has them. */
export function dateWriterOf(elements: readonly TimeSeriesElement[]): TimeWriter {
    const digits = secondDigitsOf(elements);
    return element => (element.isoUtc ? cutSeconds(element.isoUtc, digits).replace("T", " ") : timeTextOf(element));
}
