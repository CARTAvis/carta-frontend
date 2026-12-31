import tinycolor from "tinycolor2";

import {COLOR_MAPS_ALL, COLOR_MAPS_SELECTED} from "./constants";

export const CUSTOM_COLORMAP = "custom";

/** The most steps of a colormap. More of them look smooth. */
export const MAX_NUM_STEPS = 64;

export function isNumSteps(value: unknown): value is number {
    return Number.isInteger(value) && (value as number) >= 2 && (value as number) <= MAX_NUM_STEPS;
}

/** The colormap that the user makes from two or three colors */
export interface CustomColormap {
    name?: string;
    start: string;
    /** The color halfway. It is empty or left out for a colormap of two colors. */
    middle?: string;
    end: string;
    /** How the colors between the ends are mixed. See {@link getCustomColor}. */
    gamma?: number;
}

/** A custom colormap in the list of the user. Each one has its own name. */
export interface SavedCustomColormap extends CustomColormap {
    name: string;
    /** The number of steps, or 0 for a smooth colormap */
    numSteps?: number;
    favorite?: boolean;
}

/** A colormap with its settings, as the favorites save it */
export interface ColormapStyle {
    colormap: string;
    inverted?: boolean;
    /** The number of steps, or 0 for a smooth colormap */
    numSteps?: number;
    /** Only for the custom colormap */
    custom?: CustomColormap;
}

/** The names of the gammas that the user can choose. With 2.2, the light of a screen changes evenly. */
export const MIDTONES: ReadonlyMap<number, string> = new Map([
    [1 / 2.2, "Darker"],
    [1, "Normal"],
    [2.2, "Brighter"]
]);

export function isColor(value: unknown): value is string {
    return typeof value === "string" && tinycolor(value).isValid();
}

export function isColormapGamma(value: unknown): value is number {
    return typeof value === "number" && value >= 0.1 && value <= 10;
}

/**
 * Returns a color of the custom colormap, with numbers from 0 to 255 that are not rounded. The powers of the numbers change evenly, with
 * the gamma as the exponent. The shader of the raster images does the same.
 *
 * @param position - From 0 for the start to 1 for the end
 */
export function getCustomColor({start, middle, end, gamma = 1}: CustomColormap, position: number): [number, number, number] {
    let [from, to] = [start, end];
    if (middle) {
        [from, to] = position < 0.5 ? [start, middle] : [middle, end];
        position = position < 0.5 ? 2 * position : 2 * position - 1;
    }
    const [a, b] = [tinycolor(from).toRgb(), tinycolor(to).toRgb()];
    const mix = (x: number, y: number) => ((1 - position) * x ** gamma + position * y ** gamma) ** (1 / gamma);
    return [mix(a.r, b.r), mix(a.g, b.g), mix(a.b, b.b)];
}

export function getCustomColorText(custom: CustomColormap, position: number): string {
    return `rgb(${getCustomColor(custom, position).map(Math.round).join(", ")})`;
}

/** Returns the pixels of the custom colormap, as getColorsForValues does for the other colormaps. */
export function getCustomColors(custom: CustomColormap, size: number = 1024): {color: Uint8ClampedArray; size: number} {
    return {color: new Uint8ClampedArray(Array.from({length: size}, (_value, i) => [...getCustomColor(custom, i / (size - 1)), 255]).flat()), size};
}

/** Leaves out the settings that have no effect, so that equal styles have equal fields. */
export function cleanColormapStyle({colormap, inverted: isInverted, numSteps, custom}: ColormapStyle): ColormapStyle {
    const style: ColormapStyle = {colormap};
    if (isInverted) {
        style.inverted = true;
    }
    if (numSteps) {
        style.numSteps = numSteps;
    }
    if (colormap === CUSTOM_COLORMAP && custom) {
        const hex = (color: string) => tinycolor(color).toHexString();
        style.custom = {...(custom.name && {name: custom.name}), start: hex(custom.start), ...(custom.middle && {middle: hex(custom.middle)}), end: hex(custom.end), ...(custom.gamma && custom.gamma !== 1 && {gamma: custom.gamma})};
    }
    return style;
}

/** Returns the name of a colormap that is saved without any settings, or else a text that only the same style has. */
export function getColormapStyleKey(style: ColormapStyle): string {
    const clean = cleanColormapStyle(style);
    return Object.keys(clean).length === 1 && COLOR_MAPS_SELECTED.includes(clean.colormap) ? clean.colormap : JSON.stringify(clean);
}

/** Returns such as "gray, inverted, 8 steps". */
export function getColormapStyleName({colormap, inverted: isInverted, numSteps, custom}: ColormapStyle): string {
    const midtones = MIDTONES.get(custom?.gamma ?? 1);
    return [custom?.name ?? colormap, custom && !custom.name && midtones !== "Normal" && midtones?.toLowerCase(), isInverted && "inverted", numSteps && `${numSteps} steps`].filter(Boolean).join(", ");
}

function isCustomColormap(value: unknown): value is CustomColormap {
    const {name, start, middle, end, gamma} = (value ?? {}) as CustomColormap;
    return (name === undefined || typeof name === "string") && isColor(start) && isColor(end) && (!middle || isColor(middle)) && (gamma === undefined || isColormapGamma(gamma));
}

export function isSavedCustomColormap(value: unknown): value is SavedCustomColormap {
    const {name, numSteps} = (value ?? {}) as SavedCustomColormap;
    return isCustomColormap(value) && !!name && (!numSteps || isNumSteps(numSteps));
}

/** Returns the custom colormap of a list that has the given colors. If there are several ones, the name decides. */
export function findCustomColormap(list: SavedCustomColormap[], custom: CustomColormap): SavedCustomColormap | undefined {
    const colorsOf = ({start, middle, end, gamma}: CustomColormap) => JSON.stringify(cleanColormapStyle({colormap: CUSTOM_COLORMAP, custom: {start, middle, end, gamma}}));
    const same = list.filter(other => colorsOf(other) === colorsOf(custom));
    return same.find(({name}) => name === custom.name) ?? same[0];
}

/** Whether a value from the preferences is a style that can be used */
export function isColormapStyle(value: unknown): value is ColormapStyle {
    const {colormap, inverted: isInverted, numSteps, custom} = (value ?? {}) as ColormapStyle;
    return (colormap === CUSTOM_COLORMAP ? isCustomColormap(custom) : COLOR_MAPS_ALL.includes(colormap)) && (isInverted === undefined || typeof isInverted === "boolean") && (!numSteps || isNumSteps(numSteps));
}
