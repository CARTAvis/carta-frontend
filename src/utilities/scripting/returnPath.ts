import {InvalidScriptingRequestError} from "./errors";

const SCRIPTING_MAP_MARKER = Symbol("cartaScriptingMap");

export class ScriptingMapKeyCollisionError extends InvalidScriptingRequestError {}

export function scriptingMapToObject(entries: Iterable<readonly [unknown, unknown]>): Record<string, unknown> {
    const stringEntries = new Map<string, unknown>();
    for (const [key, value] of entries) {
        const jsonKey = String(key);
        if (stringEntries.has(jsonKey)) {
            throw new ScriptingMapKeyCollisionError(`Scripting response map contains duplicate JSON key ${JSON.stringify(jsonKey)}`);
        }
        stringEntries.set(jsonKey, value);
    }
    return Object.fromEntries(stringEntries);
}

export type StructuredReturnPath = string[] | Record<string, string>;
export type ReturnPath = string | StructuredReturnPath;

/** A path in a list or dict return path that ends with this marker is optional. */
const OPTIONAL_PATH_MARKER = "?";

/**
 * Splits the optional marker off a path of a list or dict return path. A missing optional path gives
 * null instead of an error. A plain string return path does not use the marker.
 */
export function parseStructuredPath(path: string): {path: string; isOptional: boolean} {
    const isOptional = path.endsWith(OPTIONAL_PATH_MARKER);
    return {path: isOptional ? path.slice(0, -OPTIONAL_PATH_MARKER.length) : path, isOptional};
}

/**
 * Returns why a path of a list or dict return path is not valid, or nothing. A path must name something,
 * and may have one optional marker, at the end. So "", "?", "a??" and "a?.b?" are refused.
 */
function invalidStructuredPath(path: string): string | undefined {
    const parsed = parseStructuredPath(path);
    if (!parsed.path) {
        return parsed.isOptional ? `expected a path before "${OPTIONAL_PATH_MARKER}", got ${JSON.stringify(path)}` : "expected a path, got an empty string";
    }
    if (parsed.isOptional && parsed.path.includes(OPTIONAL_PATH_MARKER)) {
        return `"${OPTIONAL_PATH_MARKER}" is allowed only once, at the end, got ${JSON.stringify(path)}`;
    }
    return undefined;
}

export function markAsScriptingMap<T extends object>(value: T): T {
    Object.defineProperty(value, SCRIPTING_MAP_MARKER, {value: true});
    return value;
}

export function isScriptingMap(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && (value as Record<symbol, unknown>)[SCRIPTING_MAP_MARKER] === true;
}

export function parseReturnPath(value: string): ReturnPath {
    if (value.startsWith("[") || value.startsWith("{")) {
        let parsed: unknown;
        try {
            parsed = JSON.parse(value);
        } catch {
            // Treat invalid JSON as a legacy string path.
            return value;
        }

        if (Array.isArray(parsed)) {
            const invalidIndex = parsed.findIndex(path => typeof path !== "string");
            if (invalidIndex !== -1) {
                throw new InvalidScriptingRequestError(`Invalid return path at index ${invalidIndex}: expected a string, got ${JSON.stringify(parsed[invalidIndex])}`);
            }
            parsed.forEach((path, index) => {
                const reason = invalidStructuredPath(path);
                if (reason) {
                    throw new InvalidScriptingRequestError(`Invalid return path at index ${index}: ${reason}`);
                }
            });
            return parsed as string[];
        }

        if (parsed && typeof parsed === "object") {
            const invalidEntry = Object.entries(parsed).find(([, path]) => typeof path !== "string");
            if (invalidEntry) {
                throw new InvalidScriptingRequestError(`Invalid return path for key "${invalidEntry[0]}": expected a string, got ${JSON.stringify(invalidEntry[1])}`);
            }
            for (const [key, path] of Object.entries(parsed as Record<string, string>)) {
                const reason = invalidStructuredPath(path);
                if (reason) {
                    throw new InvalidScriptingRequestError(`Invalid return path for key "${key}": ${reason}`);
                }
            }
            return parsed as Record<string, string>;
        }
    }

    return value;
}
