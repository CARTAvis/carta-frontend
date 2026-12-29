import {CARTA} from "carta-protobuf";
import * as _ from "lodash";

import {ComparisonOperator} from "enums";

export function parseBoolean(value: string, isDefault: boolean): boolean {
    if (value === "true") {
        return true;
    } else if (value === "false") {
        return false;
    } else {
        return isDefault;
    }
}

export function parseNumber(val: number | undefined, initVal: number | undefined): number | undefined {
    if (val !== undefined && isFinite(val)) {
        return val;
    } else {
        return initVal;
    }
}

export function trimFitsComment(val: string | null | undefined): string {
    if (!val) {
        return "";
    }

    // replace standard Fits header comments
    return val.replace(/\s\/\s?.*$/, "");
}

export function mapToObject<K, T>(map: Map<K, T>) {
    const obj: {[k: string]: T} = {};
    map.forEach((value, key) => {
        if (key !== null && key !== undefined) {
            obj[key.toString()] = value;
        }
    });
    return obj;
}

export function findDeep(obj: any, pred: (obj: any) => boolean) {
    if (pred(obj)) {
        return [obj];
    }
    return _.flatten(
        _.map(obj, child => {
            return typeof child === "object" ? findDeep(child, pred) : [];
        })
    );
}

/** Reads a whole string as one finite number, such as "-1.5e-3". Returns undefined for anything else. */
function getNumberFromFilterString(filterString: string): number | undefined {
    const value = Number(filterString);
    return Number.isFinite(value) && /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(filterString) ? value : undefined;
}

/**
 * Reads the integer that a string starts with, as `parseInt` does, but without rounding it. Returns a
 * bigint when a number cannot hold the integer exactly, and NaN when the string has no integer.
 */
export function parseExactInteger(value: string): number | bigint {
    const parsed = parseInt(value);
    if (Number.isNaN(parsed) || Number.isSafeInteger(parsed)) {
        return parsed;
    }
    const [, sign, digits] = value.match(/^\s*([+-]?)(0x[\da-f]+|\d+)/i) ?? [];
    if (digits === undefined) {
        return parsed;
    }
    return sign === "-" ? -BigInt(digits) : BigInt(digits);
}

/** Reads a filter value as {@link getNumberFromFilterString} does, but keeps the exact value of an integer. */
function getExactNumberFromFilterString(filterString: string): number | bigint | undefined {
    if (/^[+-]?\d+$/.test(filterString)) {
        return parseExactInteger(filterString);
    }
    const value = getNumberFromFilterString(filterString);
    if (value === undefined || Math.abs(value) <= Number.MAX_SAFE_INTEGER) {
        return value;
    }

    // Move the decimal point using the original digits, before Number rounds the ID.
    const [mantissa, exponent = "0"] = filterString.split(/e/i);
    const [whole, fraction = ""] = mantissa.split(".");
    const digits = whole + fraction;
    const shift = Number(exponent) - fraction.length;
    if (shift < 0 && /[1-9]/.test(digits.slice(shift))) {
        return value;
    }
    const integer = BigInt(shift < 0 ? digits.slice(0, shift) : digits + "0".repeat(shift));
    return integer === BigInt(value) ? value : integer;
}

/** Parses the filter string of a numeric table column. Gives no values when the filter is not valid. */
export function getComparisonOperatorAndValue(filterString: string): {operator: CARTA.ComparisonOperator; values: number[]} {
    return parseComparison(filterString, getNumberFromFilterString);
}

/** Parses a filter string as {@link getComparisonOperatorAndValue} does, with a bigint for each integer that a number cannot hold exactly. */
export function getComparisonOperatorAndExactValue(filterString: string): {operator: CARTA.ComparisonOperator; values: (number | bigint)[]} {
    return parseComparison(filterString, getExactNumberFromFilterString);
}

function parseComparison<T>(filterString: string, parseValue: (value: string) => T | undefined): {operator: CARTA.ComparisonOperator; values: T[]} {
    const filter = filterString.trim();
    // The order matters. "..." includes "..", and "<=" and ">=" include "<" and ">".
    for (const [name, operator] of Object.entries(ComparisonOperator)) {
        const isRange = operator === ComparisonOperator.RangeClosed || operator === ComparisonOperator.RangeOpen;
        if (!(isRange ? filter.includes(operator) : filter.startsWith(operator))) {
            continue;
        }
        const values = (isRange ? filter.split(operator) : [filter.slice(operator.length)]).map(value => parseValue(value.trim()));
        if (values.length === (isRange ? 2 : 1) && values.every((value): value is T => value !== undefined)) {
            return {operator: CARTA.ComparisonOperator[name], values};
        }
        break;
    }
    return {operator: -1 as CARTA.ComparisonOperator, values: []};
}
