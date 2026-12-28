import {CARTA} from "carta-protobuf";

/** An error of the script itself, such as a path that does not exist. */
export class InvalidScriptingRequestError extends Error {
    readonly code = CARTA.ErrorCode.ERROR_INVALID_REQUEST;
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
