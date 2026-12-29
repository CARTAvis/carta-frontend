import {observable} from "mobx";

export type NumberNotation = "automatic" | "decimal" | "scientific";

/** Draft: these will be preferences. */
export const NUMBER_FORMAT = observable({
    /** The significant digits of a value, or 0 for as many as it needs */
    digits: 0,
    notation: "automatic" as NumberNotation,
    /** More digits of a coordinate than are needed to tell two pixels apart */
    extraCoordinateDigits: 0
});

/** From here, a decimal number is as short as one with an exponent. */
const SMALLEST_DECIMAL = 1e-3;
const LARGEST_DECIMAL = 1e5;
/** Whole numbers, such as a number of pixels, are easier to read with all digits. */
const LARGEST_INTEGER = 1e10;

/** Removes the zeros at the end of the decimals, and not those of the exponent. */
function trim(text: string): string {
    const [mantissa, exponent] = text.split("e");
    const trimmed = mantissa.includes(".") ? mantissa.replace(/\.?0+$/, "") : mantissa;
    return exponent === undefined ? trimmed : `${trimmed}e${exponent}`;
}

/** @param automaticDigits - The significant digits that the value needs, if the user has not chosen a number */
export function formatNumber(value: number, automaticDigits: number): string {
    if (!isFinite(value)) {
        return String(value);
    }
    const {digits, notation} = NUMBER_FORMAT;
    const numDigits = Math.min(Math.max(digits || automaticDigits, 1), 16);
    const size = Math.abs(value);
    const isDecimal = notation === "decimal" || (notation === "automatic" && (size === 0 || (size >= SMALLEST_DECIMAL && size < (Number.isInteger(value) ? LARGEST_INTEGER : LARGEST_DECIMAL))));
    if (!isDecimal) {
        const text = value.toExponential(numDigits - 1);
        return digits ? text : trim(text);
    }
    const exponent = size === 0 ? 0 : Number(value.toExponential(numDigits - 1).split("e")[1]);
    const text = value.toFixed(Math.min(Math.max(numDigits - 1 - exponent, 0), 20));
    return digits ? text : trim(text);
}

(window as unknown as {numberFormatDraft: unknown}).numberFormatDraft = NUMBER_FORMAT;
