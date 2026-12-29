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
/** Whole numbers, such as pixels of an integer image, have all of their digits up to here. */
const LARGEST_INTEGER = 1e10;
const MAX_DIGITS = 16;

/**
 * Whether a whole number is written with all of its digits. A larger one is so if an exponent would hide digits that it has. A pixel of 32 bits
 * has no more than 9 digits.
 */
function isWrittenWhole(value: number, numDigits: number): boolean {
    if (!Number.isSafeInteger(value)) {
        return false;
    }
    const size = Math.abs(value);
    if (size <= LARGEST_INTEGER) {
        return true;
    }
    return Math.fround(value) !== value && String(size).replace(/0+$/, "").length > numDigits;
}

/** Removes the zeros at the end of the decimals, and not those of the exponent. */
function trim(text: string): string {
    const [mantissa, exponent] = text.split("e");
    const trimmed = mantissa.includes(".") ? mantissa.replace(/\.?0+$/, "") : mantissa;
    return exponent === undefined ? trimmed : `${trimmed}e${exponent}`;
}

/** @param size - What the automatic notation is chosen for */
function write(value: number, numDigits: number, size: number): string {
    const {notation} = readFormat();
    const isWhole = isWrittenWhole(value, numDigits);
    if (notation === NumberNotation.Automatic && isWhole) {
        return String(value + 0);
    }
    const isDecimal = notation === NumberNotation.Decimal || (notation === NumberNotation.Automatic && size >= SMALLEST_DECIMAL && size < LARGEST_DECIMAL);
    const exponential = value.toExponential(numDigits - 1);
    if (!isDecimal) {
        return exponential;
    }
    const exponent = value === 0 ? 0 : Number(exponential.split("e")[1]);
    return value.toFixed(isWhole ? 0 : Math.min(Math.max(numDigits - 1 - exponent, 0), 20));
}

/**
 * Writes a value as the user wants to read it. All values that CARTA shows are written with it, but not those of exported files and of
 * input fields.
 *
 * @param automaticDigits - The significant digits that the value needs, if the user has not chosen a number
 */
export function formatNumber(value: number, automaticDigits: number): string {
    if (!Number.isFinite(value)) {
        return String(value);
    }
    const {digits} = readFormat();
    return digits ? write(value, digits, Math.abs(value)) : formatLabel(value, automaticDigits);
}

/**
 * Writes the number at a tick of an axis, which needs its own digits, whatever number the user has chosen for values.
 *
 * @param size - The numbers of an axis can have the same notation. It is chosen for this size.
 */
export function formatLabel(value: number, numDigits: number, size: number = Math.abs(value)): string {
    return trim(write(value, Math.min(Math.max(numDigits, 1), MAX_DIGITS), size));
}

/** Writes the values of the ticks of an axis, so that each differs from the next one. */
export function formatTicks(values: number[]): string[] {
    const steps = values.slice(1).map((value, i) => Math.abs(value - values[i]));
    const step = steps[0] ?? 0;
    const digits = values.map(value => (step > 0 && value !== 0 ? Math.max(Math.floor(Math.log10(Math.abs(value))) - Math.floor(Math.log10(step)) + 2, 1) : 3));
    if (steps.some(other => Math.abs(other - step) > 0.01 * step)) {
        // A logarithmic axis can have small and large numbers.
        return values.map((value, i) => formatLabel(value, digits[i]));
    }
    const largest = Math.max(...values.map(Math.abs));
    const texts = values.map((value, i) => formatLabel(value, digits[i], largest));
    if (readFormat().notation !== NumberNotation.Automatic || largest < LARGEST_DECIMAL) {
        return texts;
    }
    // Large whole numbers with many zeros are easier to read with an exponent, but not those that differ only in their last digits.
    const shorter = values.map((value, i) => (value === 0 ? "0" : trim(value.toExponential(Math.min(digits[i], MAX_DIGITS) - 1))));
    const lengthOf = (list: string[]) => Math.max(...list.map(text => text.length));
    return lengthOf(shorter) < lengthOf(texts) ? shorter : texts;
}

/** Writes a value of a fit, with six decimals or, when it is small, six digits. */
export function formatFittedValue(value: number): string {
    const exponent = value === 0 ? 0 : Math.floor(Math.log10(Math.abs(value)));
    return formatNumber(value, Math.max(exponent + 7, 6));
}

/** Puts a unit after a number. An exponent before a unit with a factor, such as "×10⁻¹⁷ erg/s/cm²", stands in parentheses. */
export function withUnit(number: string, unit: string | undefined): string {
    if (!unit) {
        return number;
    }
    return unit.startsWith("×") && number.includes("e") ? `(${number.trim()}) ${unit}` : `${number} ${unit}`;
}
