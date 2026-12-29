import {type CARTA} from "carta-protobuf";
import * as _ from "lodash";
import {isObservableMap, toJS} from "mobx";

import {AppStore} from "stores";
import {errorCodeOf, InvalidScriptingRequestError, refusalOf} from "utilities/scripting/errors";
import {isScriptingMap, markAsScriptingMap, parseReturnPath, parseStructuredPath, type ReturnPath, ScriptingMapKeyCollisionError, scriptingMapToObject} from "utilities/scripting/returnPath";

/**
 * A macro with this variable and an empty target gives the AppStore itself. It has no "$", because
 * "$" in the parameters starts a macro in the string form. Only fetchParameter with a list or dict
 * return path may use it, so that a response never holds the whole AppStore.
 */
export const APP_STORE_MACRO = "@app";

/**
 * One index of a target path: a safe integer, a double-quoted JSON string or a single-quoted string
 * without backslashes. The string form of an entry, its macros and parseTargetPath share it, so that a
 * path that one of them accepts is accepted by the others.
 */
function targetIndexSource(group: (source: string) => string): string {
    const integer = String.raw`-?\d+`;
    const doubleQuoted = String.raw`(?:[^"\\\u0000-\u001f]|\\(?:["\\/bfnrt]|u[\da-fA-F]{4}))*`;
    const singleQuoted = String.raw`[^'\\]*`;
    return String.raw`\[(?:${group(integer)}|"${group(doubleQuoted)}"|'${group(singleQuoted)}')]`;
}
/** Captures the integer, the double-quoted content and the single-quoted content of an index. */
const TARGET_INDEX_PATTERN = targetIndexSource(source => `(${source})`);
/** The same index without capturing groups, for use inside larger patterns. */
const TARGET_INDEX_SOURCE = targetIndexSource(source => `(?:${source})`);
/** A property name followed by any number of indices, such as `regionMap[-1]` or `arr[0]["key"]`. */
const TARGET_SEGMENT_SOURCE = String.raw`\w+(?:${TARGET_INDEX_SOURCE})*`;

/** A JSON string, which is kept as it is, or a macro such as `$a.b[1]["key"].c` with its target and variable. */
const MACRO_REGEX = new RegExp(String.raw`"(?:[^"\\]|\\.)*"|\$((?:${TARGET_SEGMENT_SOURCE}\.)*)(${TARGET_SEGMENT_SOURCE})`, "g");
/**
 * Loosely reads the rest of a path after a macro, such as `[abc].name` after `$regionMap`. A macro that
 * is followed by one was not matched completely, so the parse reports it instead of failing as JSON.
 */
const MACRO_REMAINDER_REGEX = /(?:\[[^\]]*\]|\.\w*)+/y;

class InvalidMacroError extends Error {}

export class ExecutionEntry {
    target: string | null | undefined;
    action: string | null | undefined;
    parameters: any[];
    isValid: boolean;
    /** Why the parameters could not be parsed, when the parse can say more than that they are not valid JSON */
    parseError: string | undefined;
    isAsync: boolean | null | undefined;
    hasResolvedUndefinedMacro = false;
    canUseAppStoreMacro = false;

    public static fromString(entryString: string): ExecutionEntry {
        const executionEntry = new ExecutionEntry();
        entryString = entryString.trim();

        const entryRegex = new RegExp(String.raw`^(\+?)((?:${TARGET_SEGMENT_SOURCE}\.)*)(\w+)\(([^)]*)\);?$`, "m");
        const matches = entryRegex.exec(entryString);
        // Four matching groups, first entry is the full match
        if (matches && matches.length === 5 && matches[3].length) {
            executionEntry.isAsync = matches[1].length > 0;
            if (matches[2].length) {
                executionEntry.target = matches[2].substring(0, matches[2].length - 1);
            }
            executionEntry.action = matches[3];
            executionEntry.isValid = executionEntry.parseParameters(matches[4], true);
        } else {
            executionEntry.isValid = false;
        }
        return executionEntry;
    }

    public static fromScriptingRequest(requestMessage: CARTA.ScriptingRequest.$Properties): ExecutionEntry {
        const executionEntry = new ExecutionEntry();
        executionEntry.isAsync = requestMessage.async;
        executionEntry.target = requestMessage.target;
        executionEntry.action = requestMessage.action;
        executionEntry.isValid = executionEntry.parseParameters(requestMessage.parameters, false);
        return executionEntry;
    }

    private parseParameters(parameterString: string | null | undefined, shouldPad: boolean) {
        if (!parameterString) {
            this.parameters = [];
            return true;
        }
        try {
            let substitutedParameterString = parameterString.replace(MACRO_REGEX, (match: string, target: string | undefined, variable: string | undefined, offset: number) => {
                if (variable === undefined) {
                    return match;
                }
                MACRO_REMAINDER_REGEX.lastIndex = offset + match.length;
                const remainder = MACRO_REMAINDER_REGEX.exec(parameterString);
                if (remainder) {
                    throw new InvalidMacroError(`Invalid macro: ${match}${remainder[0]}`);
                }
                return JSON.stringify({macroTarget: target!.slice(0, -1), macroVariable: variable});
            });
            if (shouldPad) {
                substitutedParameterString = `[${substitutedParameterString}]`;
            }
            this.parameters = JSON.parse(substitutedParameterString);
        } catch (e) {
            console.error(e);
            if (e instanceof InvalidMacroError) {
                this.parseError = e.message;
            }
            return false;
        }
        return true;
    }

    execute() {
        const {hasTarget, value: targetObject, reason} = ExecutionEntry.resolveTargetObject(AppStore.Instance, this.target);
        if (!hasTarget || targetObject == null) {
            throw new InvalidScriptingRequestError(`Missing target object: ${this.target}${reason ? ` (${reason})` : ""}`);
        }
        const currentParameters = this.parameters.map(this.mapMacro);
        const actionFunction = targetObject[this.action ?? NaN];
        if (!actionFunction || typeof actionFunction !== "function") {
            throw new InvalidScriptingRequestError(`Missing action function: ${this.action}`);
        }
        return actionFunction.apply(targetObject, currentParameters);
    }

    /**
     * Splits a target path into property names and index keys, such as `a.b[1][-2]["key"]` into
     * `a`, `b`, 1, -2 and "key". An index is a safe integer or a quoted string. A negative index selects a
     * map key such as the cursor region -1; it does not count from the end of an array.
     * @throws Error if a segment of the path is not parsed completely
     */
    public static parseTargetPath(targetString: string): {name: string; indices: (number | string)[]}[] {
        const segments: {name: string; indices: (number | string)[]}[] = [];
        const nameRegex = /\w+/y;
        const indexRegex = new RegExp(TARGET_INDEX_PATTERN, "y");
        let position = 0;
        while (true) {
            nameRegex.lastIndex = position;
            const nameMatch = nameRegex.exec(targetString);
            if (!nameMatch) {
                throw new InvalidScriptingRequestError(`Invalid target path: ${targetString}`);
            }
            position = nameRegex.lastIndex;
            const indices: (number | string)[] = [];
            while (true) {
                indexRegex.lastIndex = position;
                const indexMatch = indexRegex.exec(targetString);
                if (!indexMatch) {
                    break;
                }
                if (indexMatch[1] !== undefined) {
                    const index = Number(indexMatch[1]);
                    if (!Number.isSafeInteger(index)) {
                        throw new InvalidScriptingRequestError(`Invalid target path: ${targetString}`);
                    }
                    indices.push(index);
                } else if (indexMatch[2] !== undefined) {
                    try {
                        indices.push(JSON.parse(`"${indexMatch[2]}"`));
                    } catch {
                        throw new InvalidScriptingRequestError(`Invalid target path: ${targetString}`);
                    }
                } else {
                    indices.push(indexMatch[3]);
                }
                position = indexRegex.lastIndex;
            }
            segments.push({name: nameMatch[0], indices});
            if (position === targetString.length) {
                return segments;
            }
            if (targetString[position] !== ".") {
                throw new InvalidScriptingRequestError(`Invalid target path: ${targetString}`);
            }
            position++;
        }
    }

    private static resolveTargetObject(baseObject: any, targetString: string | null | undefined): {hasTarget: boolean; value: any; reason?: string} {
        if (!targetString) {
            return {hasTarget: true, value: baseObject};
        }

        let target = baseObject;
        for (const {name, indices} of ExecutionEntry.parseTargetPath(targetString)) {
            if (target == null || !(name in Object(target))) {
                return {hasTarget: false, value: undefined};
            }
            target = target[name];
            for (const key of indices) {
                if (target == null) {
                    return {hasTarget: false, value: undefined};
                }
                if (target instanceof Map || isObservableMap(target)) {
                    if (!target.has(key)) {
                        return {hasTarget: false, value: undefined};
                    }
                    target = target.get(key);
                } else if (Array.isArray(target) && typeof key === "number") {
                    if (key < 0) {
                        return {hasTarget: false, value: undefined, reason: `array index ${key} is negative; negative indices select map keys, not elements from the end of an array`};
                    }
                    if (key >= target.length || !(key in target)) {
                        return {hasTarget: false, value: undefined};
                    }
                    target = target[key];
                } else {
                    return {hasTarget: false, value: undefined};
                }
            }
        }
        return {hasTarget: true, value: target};
    }

    private mapMacro = (parameter: any) => {
        if (Array.isArray(parameter)) {
            return parameter.map(this.mapMacro);
        }
        if (typeof parameter === "object" && parameter?.macroVariable) {
            if (parameter.macroVariable === "undefined") {
                return undefined;
            }
            if (parameter.macroVariable === APP_STORE_MACRO && !parameter.macroTarget) {
                if (!this.canUseAppStoreMacro) {
                    throw new InvalidScriptingRequestError(`The ${APP_STORE_MACRO} macro is allowed only as the parameter of fetchParameter with a list or dict return path`);
                }
                return AppStore.Instance;
            }
            const targetString = parameter?.macroTarget ? `${parameter.macroTarget}.${parameter.macroVariable}` : parameter.macroVariable;
            const {hasTarget, value, reason} = ExecutionEntry.resolveTargetObject(AppStore.Instance, targetString);
            if (!hasTarget) {
                throw new InvalidScriptingRequestError(`Missing macro target: ${targetString}${reason ? ` (${reason})` : ""}`);
            }
            if (value === undefined) {
                this.hasResolvedUndefinedMacro = true;
            }
            return value;
        }
        return parameter;
    };
}

export class ScriptingService {
    private static staticInstance: ScriptingService;

    public static get Instance() {
        if (!ScriptingService.staticInstance) {
            ScriptingService.staticInstance = new ScriptingService();
        }
        return ScriptingService.staticInstance;
    }

    public static delay(timeout: number) {
        return new Promise<void>(resolve => {
            setTimeout(resolve, timeout);
        });
    }

    private static applyReturnPath(response: any, returnPath: ReturnPath): any {
        let selectValue: (value: any) => any;
        if (typeof returnPath === "string") {
            selectValue = value => ScriptingService.getReturnPathValue(value, returnPath);
        } else {
            // A list path is also its key, without the optional marker. A dict keeps its own keys.
            const entries = Array.isArray(returnPath) ? returnPath.map(path => [undefined, path] as const) : Object.entries(returnPath);
            const paths = entries.map(([key, structuredPath]) => {
                const {path, isOptional} = parseStructuredPath(structuredPath);
                return {key: key ?? path, path, isOptional};
            });
            // Keep aliases as map keys until serialization so toJSON remains a selected field.
            selectValue = value => new Map(paths.map(({key, path, isOptional}) => [key, ScriptingService.getReturnPathValue(value, path, isOptional)]));
        }

        if (Array.isArray(response)) {
            return response.map(selectValue);
        }

        const isMap = response instanceof Map || isObservableMap(response);
        if (isMap || isScriptingMap(response)) {
            const entries = isMap ? response : Object.entries(response);
            return markAsScriptingMap(scriptingMapToObject(Array.from(entries, ([key, value]) => [key, selectValue(value)] as const)));
        }

        if (response !== null && typeof response === "object") {
            return selectValue(response);
        }

        return response;
    }

    /** @param isOptional - whether a missing path gives null instead of an error */
    private static getReturnPathValue(value: any, returnPath: string, isOptional: boolean = false): any {
        // Match Lodash's deep path syntax and prefer an existing literal key.
        const isLiteralPath = !/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/.test(returnPath) || (value != null && returnPath in Object(value));
        const path = isLiteralPath ? [returnPath] : _.toPath(returnPath);
        for (const [index, key] of path.entries()) {
            if (value != null && key in Object(value)) {
                value = value[key];
            } else if (isOptional || (index === path.length - 1 && _.hasIn(value, [key]))) {
                // Lodash treats a hole at a valid final array index as an existing path.
                return null;
            } else {
                throw new InvalidScriptingRequestError(`Response path not found: ${returnPath}`);
            }
        }
        // JSON cannot represent undefined. Preserve the distinction between a
        // missing path and an existing path without a value by returning null.
        return value === undefined ? null : value;
    }

    /** Prepares values before JSON.stringify can call ObservableMap.toJSON and discard the map type. */
    private static prepareResponse(value: any, key: string | number, ancestors: Set<object>): unknown {
        if (value === null || (typeof value !== "object" && typeof value !== "function" && typeof value !== "bigint")) {
            return value;
        }
        const originalValue = value;
        const isMap = value instanceof Map || isObservableMap(value) || isScriptingMap(value);
        const isTypedArray = ArrayBuffer.isView(value) && !(value instanceof DataView);
        const shouldReadToJSON = !isMap && !isTypedArray;
        const toJSON = shouldReadToJSON ? value.toJSON : undefined;
        if (typeof toJSON === "function") {
            value = toJSON.call(value, String(key));
        }

        if (value === null || typeof value !== "object") {
            return typeof value === "function" ? undefined : value;
        }
        if (value instanceof Number) {
            return Number(value);
        }
        if (value instanceof String) {
            return String(value);
        }
        if (value instanceof Boolean) {
            return Boolean.prototype.valueOf.call(value);
        }
        if (value instanceof BigInt) {
            return BigInt.prototype.valueOf.call(value);
        }
        if (ArrayBuffer.isView(value) && !(value instanceof DataView)) {
            return Array.from(value as unknown as ArrayLike<unknown>);
        }
        if (ancestors.has(value)) {
            throw new TypeError("Circular scripting response");
        }

        ancestors.add(value);
        try {
            if (Array.isArray(value)) {
                return Array.from({length: value.length}, (_, index) => ScriptingService.prepareResponse(value[index], index, ancestors));
            }
            const record = value instanceof Map || isObservableMap(value) ? scriptingMapToObject(value) : value;
            const hasCachedToJSON = shouldReadToJSON && typeof toJSON !== "function" && record === originalValue;
            return Object.fromEntries(Object.keys(record).map(key => [key, ScriptingService.prepareResponse(key === "toJSON" && hasCachedToJSON ? toJSON : record[key], key, ancestors)]));
        } finally {
            ancestors.delete(value);
        }
    }

    private static serializeResponse(response: any): string | undefined {
        try {
            return JSON.stringify(ScriptingService.prepareResponse(toJS(response), "", new Set()));
        } catch (error) {
            if (error instanceof ScriptingMapKeyCollisionError) {
                throw error;
            }
            console.error("Failed to serialize scripting response:", error);
            throw new InvalidScriptingRequestError("Response cannot be serialized to JSON because it contains a circular reference or unsupported value. Use return_path to select JSON-serializable fields.");
        }
    }

    /** Returns the message of an error as it is, and what a program reads about it. Only the message is for people. */
    private static failureOf(err: unknown): {message: string; outcome: CARTA.Outcome.$Properties} {
        const message = err instanceof Error ? err.message : String(err);
        return {message, outcome: {code: errorCodeOf(err), message, ...refusalOf(err)}};
    }

    /** Runs the action, and lets the scripting store know that its changes are those of a script. */
    private static run(entry: ExecutionEntry): unknown {
        const activity = AppStore.Instance.scripting?.activity;
        return activity ? activity.run(entry.action, () => entry.execute()) : entry.execute();
    }

    handleScriptingRequest = async (requestMessage: CARTA.ScriptingRequest.$Properties): Promise<CARTA.ScriptingResponse.$Properties> => {
        try {
            AppStore.Instance.scripting?.receive(requestMessage);
        } catch (err) {
            // The user has stopped the scripts.
            return {scriptingRequestId: requestMessage.scriptingRequestId, success: false, ...ScriptingService.failureOf(err)};
        }

        const entry = ExecutionEntry.fromScriptingRequest(requestMessage);
        if (!entry.isValid) {
            return {
                scriptingRequestId: requestMessage.scriptingRequestId,
                success: false,
                ...ScriptingService.failureOf(new InvalidScriptingRequestError(entry.parseError ?? "Failed to parse scripting request"))
            };
        }

        try {
            // Check the return path before the action runs, so that an invalid one does not leave a change behind
            const returnPath = requestMessage.returnPath ? parseReturnPath(requestMessage.returnPath) : undefined;
            entry.canUseAppStoreMacro = entry.action === "fetchParameter" && !entry.target && returnPath !== undefined && typeof returnPath !== "string";
            let response: any;
            if (entry.isAsync) {
                // If entry is asynchronous, don't wait for it to complete before moving to the next entry
                response = Promise.resolve(ScriptingService.run(entry)).catch(error => console.error(error));
            } else {
                response = await ScriptingService.run(entry);
            }

            // Adjust the response to just the specified path if it is non-empty
            if (returnPath !== undefined) {
                if (response === null || typeof response !== "object") {
                    throw new InvalidScriptingRequestError(`Cannot read response path from a non-object response: ${requestMessage.returnPath}`);
                }
                response = ScriptingService.applyReturnPath(response, returnPath);
            }

            if (response === undefined && entry.hasResolvedUndefinedMacro) {
                response = null;
            }

            return {
                scriptingRequestId: requestMessage.scriptingRequestId,
                success: true,
                outcome: {},
                response: ScriptingService.serializeResponse(response)
            };
        } catch (err) {
            console.error(err);
            return {
                scriptingRequestId: requestMessage.scriptingRequestId,
                success: false,
                ...ScriptingService.failureOf(err)
            };
        }
    };

    executeEntries = async (executionEntries: ExecutionEntry[]) => {
        if (!executionEntries || !executionEntries.length) {
            return;
        }

        for (const entry of executionEntries) {
            try {
                if (entry.isAsync) {
                    // If entry is asynchronous, don't wait for it to complete before moving to the next entry
                    Promise.resolve(entry.execute()).catch(error => console.error(error));
                } else {
                    await entry.execute();
                    // TODO: more tests to see if this is really necessary
                    await ScriptingService.delay(10);
                }
            } catch (err) {
                console.error(err);
            }
        }
    };
}
