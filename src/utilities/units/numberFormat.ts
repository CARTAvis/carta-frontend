import {NumberNotation} from "enums";

/** How the user wants to read values. The preference store gives them. This module cannot import the stores, which import it. */
export interface NumberFormat {
    /** The significant digits of a value, or 0 for as many as it needs */
    digits: number;
    notation: NumberNotation;
    /** How many digits more a coordinate has than it needs to tell two pixels apart */
    extraCoordinateDigits: number;
}

let readFormat = (): NumberFormat => ({digits: 0, notation: NumberNotation.Automatic, extraCoordinateDigits: 0});

/** @param read - reads the preferences. The components that show values follow what it reads. */
export function setNumberFormatSource(read: () => NumberFormat) {
    readFormat = read;
}

export function getNumberFormat(): NumberFormat {
    return readFormat();
}

/** From here, a decimal number is as short as one with an exponent. */
const SMALLEST_DECIMAL = 1e-3;
const LARGEST_DECIMAL = 1e5;
/** All whole numbers up to here are exact. */
const LARGEST_INTEGER = Number.MAX_SAFE_INTEGER;
const MAX_DIGITS = 16;

/** Whether a whole number is written with all of its digits. A pixel of 32 bits has no more than 9 of them. */
function isExactInteger(value: number): boolean {
    if (!Number.isInteger(value) || Math.abs(value) > LARGEST_INTEGER) {
        return false;
    }
    const numDigits = String(Math.abs(value)).replace(/0+$/, "").length;
    return numDigits <= (Math.fround(value) === value ? 9 : MAX_DIGITS);
}

/** Removes the zeros at the end of the decimals, and not those of the exponent. */
function trim(text: string): string {
    const [mantissa, exponent] = text.split("e");
    const trimmed = mantissa.includes(".") ? mantissa.replace(/\.?0+$/, "") : mantissa;
    return exponent === undefined ? trimmed : `${trimmed}e${exponent}`;
}

/**
 * Writes a value as the user wants to read it. All values that CARTA shows are written with it, but not those of exported files and of
 * input fields.
 *
 * @param automaticDigits - The significant digits that the value needs, if the user has not chosen a number
 * @param minDigits - The least digits, also if the user has chosen fewer
 */
export function formatNumber(value: number, automaticDigits: number, minDigits: number = 1): string {
    if (!Number.isFinite(value)) {
        return String(value);
    }
    const {digits, notation} = readFormat();
    const numDigits = Math.min(Math.max(digits || automaticDigits, minDigits), MAX_DIGITS);
    const size = Math.abs(value);
    const isWhole = isExactInteger(value);
    if (notation === NumberNotation.Automatic && isWhole) {
        return String(value + 0);
    }
    const isDecimal = notation === NumberNotation.Decimal || (notation === NumberNotation.Automatic && size >= SMALLEST_DECIMAL && size < LARGEST_DECIMAL);
    const exponential = value.toExponential(numDigits - 1);
    if (!isDecimal) {
        return digits ? exponential : trim(exponential);
    }
    const exponent = size === 0 ? 0 : Number(exponential.split("e")[1]);
    const text = value.toFixed(isWhole ? 0 : Math.min(Math.max(numDigits - 1 - exponent, 0), 20));
    return digits ? text : trim(text);
}

/** Returns the significant digits that a tick needs to differ from the next one. */
export function getTickDigits(value: number, step: number): number {
    if (!(step > 0) || value === 0) {
        return 3;
    }
    return Math.max(Math.floor(Math.log10(Math.abs(value))) - Math.floor(Math.log10(step)) + 2, 1);
}
