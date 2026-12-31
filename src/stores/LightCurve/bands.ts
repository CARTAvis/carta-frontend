import {PointShape} from "enums";
import type {PhotometrySample} from "stores/Photometry/measurement";
import type {TimeSeriesElement} from "stores/TimeSeriesStore/TimeSeriesStore";

/** What divides a curve into bands */
export enum BandMode {
    /** The frequency, or the filter of an image without one */
    Automatic = "automatic",
    None = "none",
    /** A keyword of the header */
    Keyword = "keyword"
}

export const DEFAULT_BAND_KEYWORD = "FILTER";

/**
 * Where a band ends and the next one begins, in GHz. They do not depend on the images, so another image never changes the bands of the others. The numbers beside them
 * are the styles of the bands that begin there. Bands that are often observed together have different ones.
 */
const FREQUENCY_BANDS: readonly [start: number, style: number][] = [
    [0, 0],
    [0.1, 1],
    [0.23, 2],
    [0.47, 3],
    [1, 0],
    [2, 1],
    [4, 2],
    [8, 3],
    [12, 4],
    [18, 5],
    [26.5, 1],
    [40, 3],
    [67, 0],
    [116, 1],
    [163, 5],
    [211, 2],
    [275, 3],
    [380, 4],
    [550, 5],
    [750, 0]
];

/** The styles of filters, by the letter that their names end with */
const FILTER_STYLES: Record<string, number> = {g: 0, b: 0, r: 1, i: 2, v: 3, z: 3, j: 4, y: 4, h: 5, u: 5};

/** The colors and shapes of bands. The colors alone are too similar for some readers. */
const STYLES: readonly {color: string; shape: PointShape}[] = [
    {color: "auto-blue", shape: PointShape.Circle},
    {color: "auto-orange", shape: PointShape.Square},
    {color: "auto-green", shape: PointShape.Triangle},
    {color: "auto-violet", shape: PointShape.Diamond},
    {color: "auto-rose", shape: PointShape.Plus},
    {color: "auto-turquoise", shape: PointShape.Star}
];

/** A curve with more bands is not divided: a keyword such as DATE-OBS differs in each image, and would give each point a band of its own. */
export const MAX_BANDS = 24;

export const ONLY_BAND = "all";
export const UNKNOWN_BAND = "unknown";

export interface Band {
    /** It stays the same when other images are opened. A workspace saves it. */
    key: string;
    /** Such as "92–108" for frequencies in GHz, or "ZTF_g" */
    label: string;
    /** " GHz" or empty */
    unit: string;
    color: string;
    shape: PointShape;
}

/** The values of the header of each image, by their names. All times of a cube have the same header. */
const HEADERS = new WeakMap<object, Map<string, string>>();

/** Empty for an image without the keyword */
export function headerValueOf({frame}: TimeSeriesElement, keyword: string): string {
    const entries = frame.frameInfo.fileInfoExtended.headerEntries ?? [];
    let header = HEADERS.get(entries);
    if (!header) {
        // The first one counts if there are several.
        header = new Map(entries.toReversed().map(({name, value}) => [name?.toUpperCase() ?? "", value?.trim() ?? ""]));
        HEADERS.set(entries, header);
    }
    return header.get(keyword.trim().toUpperCase()) ?? "";
}

/** The frequency of a measurement in GHz. The rest frequency in the header counts for an image without a spectral axis, because such an image has no other one. */
export function frequencyOf({element, info}: Pick<PhotometrySample, "element" | "info">): number | undefined {
    if (info?.frequencyHz != null) {
        return info.frequencyHz / 1e9;
    }
    if ((element.frame.frameInfo.fileInfoExtended.axesNumbers?.spectral ?? 0) > 0) {
        return undefined;
    }
    const rest = Number(headerValueOf(element, "RESTFRQ") || headerValueOf(element, "RESTFREQ") || NaN);
    return rest > 0 && isFinite(rest) ? rest / 1e9 : undefined;
}

/** Returns the key of the band of a measurement. */
export function bandKeyOf(sample: Pick<PhotometrySample, "element" | "info">, mode: BandMode, keyword: string): string {
    if (mode === BandMode.None) {
        return ONLY_BAND;
    }
    const frequency = mode === BandMode.Automatic ? frequencyOf(sample) : undefined;
    if (frequency !== undefined) {
        return `frequency:${FREQUENCY_BANDS.findLast(([start]) => frequency >= start)![0]}`;
    }
    const value = headerValueOf(sample.element, mode === BandMode.Automatic ? DEFAULT_BAND_KEYWORD : keyword);
    return value ? `value:${value}` : UNKNOWN_BAND;
}

/** Writes a frequency in GHz, such as "92", "5.5" or "0.15" */
function frequencyText(frequency: number): string {
    return frequency >= 10 ? `${Math.round(frequency)}` : `${Number(frequency.toPrecision(frequency < 1 ? 2 : 3))}`;
}

function preferredStyleOf(key: string): number {
    if (key.startsWith("frequency:")) {
        return FREQUENCY_BANDS.find(([start]) => key === `frequency:${start}`)?.[1] ?? 0;
    }
    if (key === UNKNOWN_BAND) {
        return STYLES.length - 1;
    }
    const letter = key.match(/(?:^value:|[^a-z])([a-z])$/i)?.[1].toLowerCase() ?? "";
    return FILTER_STYLES[letter] ?? Array.from(key).reduce((sum, character) => sum + character.charCodeAt(0), 0) % STYLES.length;
}

/** The first styles are those of `STYLES`. The next ones have the same colors with the shapes of other bands. */
function styleAt(style: number): {color: string; shape: PointShape} {
    const color = style % STYLES.length;
    return {color: STYLES[color].color, shape: STYLES[(color + Math.floor(style / STYLES.length)) % STYLES.length].shape};
}

/** Returns the bands of some measurements: first those of frequencies, then those of other values, and last the unknown one. */
export function bandsOf(samples: readonly Pick<PhotometrySample, "element" | "info">[], mode: BandMode, keyword: string): Band[] {
    /** The lowest and the highest frequency of each band */
    const ranges = new Map<string, [low: number, high: number]>();
    for (const sample of samples) {
        const key = bandKeyOf(sample, mode, keyword);
        const [low, high] = ranges.get(key) ?? [Infinity, -Infinity];
        const frequency = key.startsWith("frequency:") ? frequencyOf(sample)! : undefined;
        ranges.set(key, frequency === undefined ? [low, high] : [Math.min(low, frequency), Math.max(high, frequency)]);
    }
    const startOf = (key: string) => (key.startsWith("frequency:") ? Number(key.slice("frequency:".length)) : key === UNKNOWN_BAND ? Infinity : 1e9);
    const keys = Array.from(ranges.keys()).sort((a, b) => (startOf(a) === startOf(b) ? a.localeCompare(b) : startOf(a) - startOf(b)));

    const usedStyles = new Set<number>();
    return keys.map(key => {
        // The style of a band is its own, not that of its place. Another one is taken only if two bands would look the same.
        let style = preferredStyleOf(key);
        for (let i = 1; i < STYLES.length ** 2 && usedStyles.has(style); i++) {
            style = STYLES.length * Math.floor(i / STYLES.length) + ((preferredStyleOf(key) + i) % STYLES.length);
        }
        usedStyles.add(style);
        const [low, high] = ranges.get(key)!;
        const [first, last] = low <= high ? [frequencyText(low), frequencyText(high)] : ["", ""];
        const label = first ? (first === last ? first : `${first}–${last}`) : key === UNKNOWN_BAND ? (mode === BandMode.Keyword ? `No ${keyword}` : "Unknown frequency") : key.replace(/^value:/, "");
        return {key, label, unit: first ? " GHz" : "", ...styleAt(style)};
    });
}
