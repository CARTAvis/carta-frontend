import {CARTA} from "carta-protobuf";

/** An error of the script itself, such as a path that does not exist. */
export class InvalidScriptingRequestError extends Error {
    readonly code = CARTA.ErrorCode.ERROR_INVALID_REQUEST;
}

/** Refuses an argument that a script gives to a method that is not one of the scripting store. */
export class RefusedArgumentError extends Error {
    readonly code = CARTA.ErrorCode.ERROR_UNSUPPORTED;

    constructor(
        readonly reason: string,
        message: string,
        readonly parameter: string
    ) {
        super(message);
    }
}

/** Refuses a request that a script makes with a method that is not one of the scripting store, for a reason that is not one of its arguments. */
export class RefusedRequestError extends Error {
    readonly code = CARTA.ErrorCode.ERROR_UNSUPPORTED;

    constructor(
        readonly reason: string,
        message: string
    ) {
        super(message);
    }
}

/** Returns the message of an error, without the final period, or "the request failed". */
export function messageOf(err: unknown): string {
    const text = (err instanceof Error ? err.message : String(err ?? "")).trim().replace(/\.$/, "");
    return text || "the request failed";
}

/** Returns the `ErrorCode` of an error of a request or of a scripting method. Errors of another kind are internal. */
export function errorCodeOf(err: unknown): CARTA.ErrorCode {
    // Errors of the browser can have a number as their code too.
    const code = err instanceof DOMException ? undefined : (err as {code?: unknown} | null | undefined)?.code;
    return typeof code === "number" && code !== CARTA.ErrorCode.ERROR_NONE && CARTA.ErrorCode[code] ? code : CARTA.ErrorCode.ERROR_INTERNAL;
}

/** Returns the reason of a `ScriptingError` and the argument that is wrong. They are empty for other errors, and when no argument is wrong. */
export function refusalOf(err: unknown): {reason: string; parameter: string} {
    const {reason, parameter} = (err instanceof Error ? err : {}) as {reason?: unknown; parameter?: unknown};
    const textOf = (value: unknown) => (typeof value === "string" ? value : "");
    return {reason: textOf(reason), parameter: textOf(parameter)};
}
