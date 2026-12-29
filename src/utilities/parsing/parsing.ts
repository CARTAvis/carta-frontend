import {CARTA} from "carta-protobuf";
import * as _ from "lodash";

import {ComparisonOperator} from "enums";

import {parseWholeNumber} from "../catalog/wholeNumbers";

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
 * Parses the filter string of a numeric table column. Gives no values when the filter is not valid. `wholeValues` are the exact values. They
 * are there only when all values are whole numbers, and one of them is too large to be exact in `values`.
 */
export function getComparisonOperatorAndValue(filterString: string): {operator: CARTA.ComparisonOperator; values: number[]; wholeValues?: bigint[]} {
    const filter = filterString.trim();
    // The order matters. "..." includes "..", and "<=" and ">=" include "<" and ">".
    for (const [name, operator] of Object.entries(ComparisonOperator)) {
        const isRange = operator === ComparisonOperator.RangeClosed || operator === ComparisonOperator.RangeOpen;
        if (!(isRange ? filter.includes(operator) : filter.startsWith(operator))) {
            continue;
        }
        const texts = isRange ? filter.split(operator) : [filter.slice(operator.length)];
        const values = texts.map(value => getNumberFromFilterString(value.trim()));
        if (values.length === (isRange ? 2 : 1) && values.every(value => value !== undefined)) {
            const wholeValues = values.some(value => Math.abs(value) > Number.MAX_SAFE_INTEGER) ? texts.map(parseWholeNumber) : [undefined];
            return {operator: CARTA.ComparisonOperator[name], values, ...(wholeValues.every(value => value !== undefined) && {wholeValues})};
        }
        break;
    }
    return {operator: -1 as CARTA.ComparisonOperator, values: []};
}
