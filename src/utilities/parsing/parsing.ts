import {CARTA} from "carta-protobuf";
import * as _ from "lodash";

import {ComparisonOperator} from "enums";

const SNIPPET_NAME_PARAM = "snippet";
const SNIPPET_ARGS_PARAM = "snippetArgs";
const SNIPPET_ARG_PREFIX = "snippet_";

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

// Shared between parseSnippetParameters and stripSnippetParameters so the key names stay in sync
function isSnippetParameterKey(key: string): boolean {
    return key === SNIPPET_NAME_PARAM || key === SNIPPET_ARGS_PARAM || key.startsWith(SNIPPET_ARG_PREFIX);
}

// Keep an integer that a JS number cannot hold exactly, such as a Gaia source ID, as the text of its digits
function keepLongInteger(_key: string, value: any, context?: {source?: string}): any {
    return typeof value === "number" && !Number.isSafeInteger(value) && context?.source && /^-?\d+$/.test(context.source) ? context.source : value;
}

// Coerce a URL param string to a JS value via JSON ("5" -> 5, "true" -> true), keeping the raw string when not valid JSON
export function parseSnippetArgValue(value: string): any {
    try {
        return JSON.parse(value, keepLongInteger);
    } catch {
        return value;
    }
}

// Decode a base64 / base64url string to UTF-8 text. Tolerates base64url (-_) and missing padding.
// URLSearchParams reads a "+" in the URL as a space.
function decodeBase64(value: string): string {
    const normalized = value.replace(/[- ]/g, "+").replace(/_/g, "/");
    const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, char => char.charCodeAt(0));
    return new TextDecoder().decode(bytes);
}

// Parse the snippetArgs blob into an object. Accepts plain JSON and, as a fallback,
// base64/base64url-encoded JSON for share-safe links.
// If either approach produces a parsable JSON object (not an array) it returns that object.
function parseSnippetArgsObject(value: string): {[key: string]: any} | undefined {
    const candidates: any[] = [];
    try {
        candidates.push(JSON.parse(value, keepLongInteger));
    } catch {
        // not plain JSON; try base64 below
    }
    try {
        candidates.push(JSON.parse(decodeBase64(value), keepLongInteger));
    } catch {
        // not base64-encoded JSON either
    }
    return candidates.find(parsed => parsed && typeof parsed === "object" && !Array.isArray(parsed));
}

// Parse a snippet auto-run request from URL params: "snippet" (name), "snippetArgs" (JSON object) and "snippet_<name>"
// args, the latter overriding the former. Returns undefined if there is no "snippet" param.
export function parseSnippetParameters(searchParams: URLSearchParams): {name: string; parameters: {[key: string]: any}} | undefined {
    const name = searchParams.get(SNIPPET_NAME_PARAM);
    if (!name) {
        return undefined;
    }

    const args: [string, any][] = [];

    const snippetArgs = searchParams.get(SNIPPET_ARGS_PARAM);
    if (snippetArgs) {
        const parsed = parseSnippetArgsObject(snippetArgs);
        if (parsed) {
            args.push(...Object.entries(parsed));
        } else {
            console.error("snippetArgs URL parameter must be a JSON object (plain, URL-encoded, or base64-encoded)");
        }
    }

    // Individual snippet_<name> args override the JSON object
    searchParams.forEach((value, key) => {
        if (key.startsWith(SNIPPET_ARG_PREFIX) && key.length > SNIPPET_ARG_PREFIX.length) {
            args.push([key.slice(SNIPPET_ARG_PREFIX.length), parseSnippetArgValue(value)]);
        }
    });

    // Assigning a "__proto__" argument would hide what it holds from the confirmation prompt. fromEntries makes it a normal property.
    return {name, parameters: Object.fromEntries(args)};
}

// Remove the snippet auto-run params from searchParams in place; returns true if any were removed
export function stripSnippetParameters(searchParams: URLSearchParams): boolean {
    const snippetKeys = [...searchParams.keys()].filter(isSnippetParameterKey);
    snippetKeys.forEach(key => searchParams.delete(key));
    return snippetKeys.length > 0;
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

/** Parses the filter string of a numeric table column. Gives no values when the filter is not valid. */
export function getComparisonOperatorAndValue(filterString: string): {operator: CARTA.ComparisonOperator; values: number[]} {
    const filter = filterString.trim();
    // The order matters. "..." includes "..", and "<=" and ">=" include "<" and ">".
    for (const [name, operator] of Object.entries(ComparisonOperator)) {
        const isRange = operator === ComparisonOperator.RangeClosed || operator === ComparisonOperator.RangeOpen;
        if (!(isRange ? filter.includes(operator) : filter.startsWith(operator))) {
            continue;
        }
        const values = (isRange ? filter.split(operator) : [filter.slice(operator.length)]).map(value => getNumberFromFilterString(value.trim()));
        if (values.length === (isRange ? 2 : 1) && values.every(value => value !== undefined)) {
            return {operator: CARTA.ComparisonOperator[name], values};
        }
        break;
    }
    return {operator: -1 as CARTA.ComparisonOperator, values: []};
}
