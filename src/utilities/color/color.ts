// Static assets
import {Colors} from "@blueprintjs/core";
import allMaps from "static/allmaps.png";
import tinycolor from "tinycolor2";

import {AppStore} from "stores";

import {COLOR_MAPS_ALL, SUPPORTED_AUTO_COLORS_REGEX} from "./constants";

function initContextWithSize(width: number, height: number) {
    const canvas = document.createElement("canvas") as HTMLCanvasElement;
    canvas.width = width;
    canvas.height = height;
    return canvas.getContext("2d", {willReadFrequently: true});
}

let colormapContext: CanvasRenderingContext2D | null;
// eslint-disable-next-line @typescript-eslint/naming-convention
const imageObj = new Image();
imageObj.src = allMaps;
imageObj.onload = () => {
    colormapContext = initContextWithSize(imageObj.width, imageObj.height);
    colormapContext?.drawImage(imageObj, 0, 0, imageObj.width, imageObj.height, 0, 0, imageObj.width, imageObj.height);
};

// return color map as Uint8ClampedArray according colorMap
export function getColorsForValues(colorMap: string): {color: Uint8ClampedArray; size: number} {
    const colorMapIndex = COLOR_MAPS_ALL.indexOf(colorMap);

    if (colormapContext) {
        const colorMapPixel = colormapContext?.getImageData(0, colorMapIndex * 5 + 2, imageObj.width, 1);
        return {color: colorMapPixel?.data, size: colorMapPixel?.width};
    }
    return {color: new Uint8ClampedArray([0, 0, 0, 0]), size: 1};
}

export function getColorsFromHex(colorHex: string, startColorHex: string = "#000000", steps: number = 1024): {color: Uint8ClampedArray; size: number} {
    const gradientColors = new Uint8ClampedArray(generateColorGradientArray(colorHex, startColorHex, steps));
    return {color: gradientColors, size: steps};
}

/** The most steps of a colormap. More of them look smooth. */
export const MAX_NUM_COLORS = 64;

export function isNumColors(value: unknown): value is number {
    return Number.isInteger(value) && (value as number) >= 2 && (value as number) <= MAX_NUM_COLORS;
}

/**
 * Returns where a colormap with steps takes the color for a position from 0 to 1. The first and the last step have the colors of its ends.
 * The shader of the raster images does the same.
 *
 * @param numColors - The number of steps, or 0 for a smooth colormap
 * @param smooth - The result for a smooth colormap
 */
export function getSteppedPosition(position: number, numColors: number, smooth: number = position): number {
    return numColors > 1 ? Math.min(Math.floor(position * numColors), numColors - 1) / (numColors - 1) : smooth;
}

export function isAutoColor(color: string): boolean {
    return SUPPORTED_AUTO_COLORS_REGEX.test(color);
}

export function getColorForTheme(color: string): string {
    if (!isAutoColor(color)) {
        return color;
    }

    if (color === "auto-black") {
        return Colors.BLACK;
    } else if (color === "auto-white") {
        return Colors.WHITE;
    }

    const requiredColor = color.slice(5).toUpperCase();
    return Colors[`${requiredColor}${AppStore.Instance.isDarkTheme ? "4" : "2"}`];
}

function generateColorGradientArray(targetColorHex: string, startColorHex = "#000000", steps: number = 1024) {
    const gradientArray: number[] = [];

    const targetColor = tinycolor(targetColorHex).toRgb();
    const startColor = tinycolor(startColorHex).toRgb();

    for (let i = 0; i <= steps - 1; i++) {
        // Calculate the interpolation factor
        const factor = i / (steps - 1);

        // Interpolate RGBA values from the start color to the target color
        const red = Math.round((1 - factor) * startColor.r + factor * targetColor.r);
        const green = Math.round((1 - factor) * startColor.g + factor * targetColor.g);
        const blue = Math.round((1 - factor) * startColor.b + factor * targetColor.b);
        const alpha = 255;

        // Push the RGBA values to the array
        gradientArray.push(red, green, blue, alpha);
    }

    return gradientArray;
}
