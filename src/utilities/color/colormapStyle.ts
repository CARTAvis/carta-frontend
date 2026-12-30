import tinycolor from "tinycolor2";

import {COLOR_MAPS_ALL, COLOR_MAPS_SELECTED} from "./constants";

export const CUSTOM_COLORMAP = "custom";

/** The most steps of a colormap. More of them look smooth. */
export const MAX_NUM_COLORS = 64;

export function isNumColors(value: unknown): value is number {
    return Number.isInteger(value) && (value as number) >= 2 && (value as number) <= MAX_NUM_COLORS;
}

/** The colormap that the user makes from two or three colors */
export interface CustomColormap {
    start: string;
    /** The color halfway. It is empty or left out for a colormap of two colors. */
    middle?: string;
    end: string;
    /** How the colors between the ends are mixed. See {@link getCustomColor}. */
    gamma?: number;
}

/** A colormap with its settings, as the favorites save it */
export interface ColormapStyle {
    colormap: string;
    inverted?: boolean;
    /** The number of steps, or 0 for a smooth colormap */
    numColors?: number;
    /** Only for the custom colormap */
    custom?: CustomColormap;
}

/** The names of the gammas that the user can choose. With 2.2, the light of a screen changes evenly. */
export const MIDTONES: ReadonlyMap<number, string> = new Map([
    [1 / 2.2, "Darker"],
    [1, "Normal"],
    [2.2, "Brighter"]
]);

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
export function cleanColormapStyle({colormap, inverted: isInverted, numColors, custom}: ColormapStyle): ColormapStyle {
    const style: ColormapStyle = {colormap};
    if (isInverted) {
        style.inverted = true;
    }
    if (numColors) {
        style.numColors = numColors;
    }
    if (colormap === CUSTOM_COLORMAP && custom) {
        const hex = (color: string) => tinycolor(color).toHexString();
        style.custom = {start: hex(custom.start), ...(custom.middle && {middle: hex(custom.middle)}), end: hex(custom.end), ...(custom.gamma && custom.gamma !== 1 && {gamma: custom.gamma})};
    }
    return style;
}

/** Returns the name of a colormap that is saved without any settings, or else a text that only the same style has. */
export function getColormapStyleKey(style: ColormapStyle): string {
    const clean = cleanColormapStyle(style);
    return Object.keys(clean).length === 1 && COLOR_MAPS_SELECTED.includes(clean.colormap) ? clean.colormap : JSON.stringify(clean);
}

/** Returns such as "gray, inverted, 8 colors". */
export function getColormapStyleName({colormap, inverted: isInverted, numColors, custom}: ColormapStyle): string {
    const midtones = MIDTONES.get(custom?.gamma ?? 1);
    return [colormap, custom && midtones !== "Normal" && midtones?.toLowerCase(), isInverted && "inverted", numColors && `${numColors} colors`].filter(Boolean).join(", ");
}

/** Whether a value from the preferences is a style that can be used */
export function isColormapStyle(value: unknown): value is ColormapStyle {
    const {colormap, inverted: isInverted, numColors, custom} = (value ?? {}) as ColormapStyle;
    const isColor = (color: unknown) => typeof color === "string" && tinycolor(color).isValid();
    const isCustomValid = !!custom && isColor(custom.start) && isColor(custom.end) && (!custom.middle || isColor(custom.middle)) && (custom.gamma === undefined || isColormapGamma(custom.gamma));
    return (colormap === CUSTOM_COLORMAP ? isCustomValid : COLOR_MAPS_ALL.includes(colormap)) && (isInverted === undefined || typeof isInverted === "boolean") && (!numColors || isNumColors(numColors));
}
