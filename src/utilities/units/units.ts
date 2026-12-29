import {AngularSizeUnit} from "enums";
import {AngularSize} from "models";

import {SPEED_OF_LIGHT} from "../cosmology/cosmology";

export function velocityFromFrequency(freq: number, refFreq: number): number {
    return SPEED_OF_LIGHT * (1.0 - freq / refFreq);
}

export function velocityStringFromFrequency(freq: number, refFreq: number): string | null {
    if (isFinite(refFreq)) {
        const velocityVal = velocityFromFrequency(freq, refFreq);
        return `Velocity:\u00a0${toFixed(velocityVal * 1e-3, 4)}\u00a0km/s`;
    }
    return null;
}

export function frequencyFromVelocity(velocity: number, refFreq: number): number {
    return refFreq * (1.0 - velocity / SPEED_OF_LIGHT);
}

export function frequencyStringFromVelocity(velocity: number, refFreq: number): string | null {
    if (isFinite(refFreq)) {
        const frequencyVal = frequencyFromVelocity(velocity, refFreq);
        return `Frequency:\u00a0${toFixed(frequencyVal * 1e-9, 4)}\u00a0GHz`;
    }
    return null;
}

export function toExponential(val: number, decimals: number = 0): string {
    if (isFinite(val) && isFinite(decimals) && decimals >= 0 && decimals <= 20) {
        return val.toExponential(decimals);
    }
    // leave undefined or non-finite values as is (+- INF, NaN and undefined will still appear properly)
    return String(val);
}

// According to MDN, toFixed only works for up to 20 decimals
export function toFixed(val: number, decimals: number = 0): string {
    if (isFinite(val) && isFinite(decimals) && decimals >= 0 && decimals <= 20) {
        const fixed = val.toFixed(decimals);
        // small negative values that round to zero produce "-0", "-0.000", etc.; display them without the sign
        return /^-0(\.0*)?$/.test(fixed) ? fixed.substring(1) : fixed;
    }
    // leave undefined or non-finite values as is (+- INF, NaN and undefined will still appear properly)
    return String(val);
}

export function trimTrailingDecimals(value: string): string {
    return value.replace(/^(\d+?\.\d+?)0+$/, "$1");
}

export function getVariablePrecision(value: number): number {
    // Estimates the precision of input tick value. Input provides
    // delta between neighboring tick values and iterates through
    // up to 14 decimal places to determine the approxmiate
    // precision.

    let decimalPlacement = 0.1;
    let precision = 3; // The additional 2-precision is added to accomdate for rounding and improve UX experience

    for (let i = 0; i < 9; i++) {
        if (value < decimalPlacement) {
            decimalPlacement *= 0.1;
            precision++;
        } else {
            return precision;
        }
    }
    return precision;
}

export function toFormattedNotationByDiff(value: number, delta: number): string | null {
    if (value === null || isNaN(value)) {
        return null;
    }
    const precision = getVariablePrecision(Math.abs(delta));
    return trimTrailingDecimals(value.toFixed(precision));
}

export function formattedNotation(value: number): string | null {
    if (value === null || isNaN(value)) {
        return null;
    }
    return value < 1e-2 ? toExponential(value, 2) : toFixed(value, 2);
}

/**
 * Returns how many decimals a pixel value needs in exponential form, so that a hundredth of the spread of the pixels can be seen. It is
 * more than `minDecimals` only if the values are large and differ little, such as dates.
 *
 * @param spread - the standard deviation of the pixels
 * @param minDecimals - the number for most images
 */
export function getPixelValueDecimals(value: number, spread: number | null | undefined, minDecimals: number = 5): number {
    const decimals = spread && spread > 0 && value !== 0 ? Math.ceil(Math.log10(Math.abs(value) / spread)) + 2 : 0;
    // More decimals than the pixel has would show digits that are not in the file.
    const maxDecimals = Math.fround(value) === value ? 8 : 15;
    return Number.isFinite(decimals) ? Math.min(Math.max(decimals, minDecimals), maxDecimals) : minDecimals;
}

export function formattedExponential(val: number, digits: number, unit: string = "", shouldTrim: boolean = true, shouldPad: boolean = false) {
    let valString = toExponential(val, digits);
    if (shouldTrim) {
        // remove unnecessary trailing decimals
        valString = valString.replace(/0+e/, "e");
        valString = valString.replace(".e", ".0e");
        // strip unnecessary exponential notation
        valString = valString.replace("e+0", "");
    }
    if (shouldPad && val >= 0) {
        valString = " " + valString;
    }
    // append unit
    if (unit && unit.length) {
        valString = `${valString} ${unit}`;
    }
    return valString;
}

export function formattedFrequency(freqGHz: number): string | null {
    if (!isFinite(freqGHz)) {
        return null;
    }

    let freqString = "";
    if (freqGHz < 3) {
        freqString = `${toFixed(freqGHz * 1000, 4)} MHz`;
    } else if (freqGHz >= 3 && freqGHz < 1000) {
        freqString = `${toFixed(freqGHz, 4)} GHz`;
    } else {
        freqString = `${toFixed(freqGHz / 1000, 4)} THz`;
    }
    return freqString;
}

export function getAngleInRad(arcsec: number): number {
    return isFinite(arcsec) ? (arcsec * Math.PI) / 648000 : NaN;
}

// TODO: possibly move to region class since they are the only callers
export function formattedArcsec(arcsec: number, decimals: number = -1): string | null {
    if (!isFinite(arcsec) || !isFinite(decimals)) {
        return null;
    }

    const angularSize = AngularSize.convertFromArcsec(arcsec);
    let arcString = decimals < 0 ? toFixed(angularSize.value, 6) : toFixed(angularSize.value, decimals);
    switch (angularSize.unit) {
        case AngularSizeUnit.ARCSEC:
            arcString += '"';
            break;
        case AngularSizeUnit.ARCMIN:
            arcString += "'";
            break;
        case AngularSizeUnit.DEG:
            arcString += " deg";
            break;
        default:
            break;
    }
    return arcString;
}

export function wavelengthToFrequency(meter: number) {
    // return in Hz
    if (!isFinite(meter) || meter === 0 || meter === null) {
        return undefined;
    }
    return SPEED_OF_LIGHT / meter;
}

export function getValueFromArcsecString(formattedString: string): number | null {
    const trimmedString = formattedString?.trim();
    if (!trimmedString) {
        return null;
    }

    const arcsecRegExp = /^(\d+(\.\d+)?)"?$/;
    const arcminRegExp = /^(\d+(\.\d+)?)'$/;
    const degreeRegExp = /^(\d+(\.\d+)?)\s*deg(ree)?$/i;
    const arcsecMatch = trimmedString.match(arcsecRegExp);
    if (arcsecMatch) {
        return parseFloat(arcsecMatch[1]);
    }
    const arcminMatch = trimmedString.match(arcminRegExp);
    if (arcminMatch) {
        return parseFloat(arcminMatch[1]) * 60;
    }
    const degreeMatch = trimmedString.match(degreeRegExp);
    if (degreeMatch) {
        return parseFloat(degreeMatch[1]) * 3600;
    }
    return null;
}

export function pixelToFluxDensityUnit(pixelUnit: string): string {
    if (pixelUnit === "K") {
        return "K*arcsec^2";
    } else if (pixelUnit === "mK") {
        return "mK*arcsec^2";
    }
    return pixelUnit.replace(/\/beam|\/arcsec\^2|\/arcsec2|\/sr|\/spaxel|\/pixel/i, "");
}
