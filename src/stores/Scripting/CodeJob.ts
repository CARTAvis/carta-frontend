import {isObservableMap, makeObservable, observable, runInAction} from "mobx";

import {scriptingMapToObject} from "utilities/scripting/returnPath";

import {reasonOf, ScriptingError, ScriptingJob} from "./ScriptingJob";

/**
 * Returns a copy of a value that holds only plain JSON. A number that JSON does not have, such as
 * NaN, becomes null, as in the results of the analysis jobs.
 *
 * @param path - where the value is in the result, for the error message.
 * @throws A `ScriptingError` when the value holds something that is not data, such as a store.
 */
function plainJsonOf(value: unknown, path: string = "", ancestors: Set<object> = new Set()): unknown {
    const refuse = (what: string) => new ScriptingError("invalid_result", `The code ran, but it returned ${what}${path ? ` at ${path}` : ""}. Return only plain data`);
    if (value === undefined || value === null || typeof value === "string" || typeof value === "boolean") {
        return value ?? null;
    }
    if (typeof value === "number") {
        return Number.isFinite(value) ? value : null;
    }
    if (typeof value === "bigint") {
        return value.toString();
    }
    if (typeof value !== "object") {
        throw refuse(`a ${typeof value}`);
    }
    if (ancestors.has(value)) {
        throw refuse("an object that contains itself");
    }
    if (ArrayBuffer.isView(value) && !(value instanceof DataView)) {
        value = Array.from(value as unknown as ArrayLike<unknown>);
    }
    const container = value as object;
    ancestors.add(container);
    try {
        if (Array.isArray(container)) {
            return Array.from(container, (item, index) => plainJsonOf(item, `${path}[${index}]`, ancestors));
        }
        const isMap = container instanceof Map || isObservableMap(container);
        const prototype = Object.getPrototypeOf(container);
        if (!isMap && prototype !== null && prototype !== Object.prototype) {
            throw refuse(`an object of the type ${prototype.constructor?.name || "unknown"}`);
        }
        const entries = Object.entries(isMap ? scriptingMapToObject(container as Map<unknown, unknown>) : container);
        // As in JSON, a property without a value is left out.
        return Object.fromEntries(entries.filter(([, item]) => item !== undefined).map(([key, item]) => [key, plainJsonOf(item, path ? `${path}.${key}` : key, ancestors)]));
    } finally {
        ancestors.delete(container);
    }
}

/**
 * A job that runs JavaScript in the page, as the snippet editor does, without changing the snippet
 * in the editor or the previous snippet of the user.
 */
export class CodeJob extends ScriptingJob {
    @observable.ref private resultValue: unknown = null;

    private constructor(id: number) {
        super(id, "code");
        makeObservable(this);
    }

    /**
     * Starts to run the code.
     *
     * @throws A `ScriptingError` when the code has a syntax error. Then nothing has run.
     */
    static start(id: number, code: string): CodeJob {
        if (typeof code !== "string" || !code.trim()) {
            throw new ScriptingError("invalid_code", "Give the code as text");
        }
        const asyncFunction = Object.getPrototypeOf(async function () {}).constructor as new (code: string) => () => Promise<unknown>;
        let run: () => Promise<unknown>;
        try {
            run = new asyncFunction(code);
        } catch (err) {
            throw new ScriptingError("invalid_code", String(err));
        }
        const job = new CodeJob(id);
        void job.run(run);
        return job;
    }

    private async run(run: () => Promise<unknown>) {
        try {
            const result = plainJsonOf(await run());
            if (this.isRunning) {
                runInAction(() => (this.resultValue = result));
                this.end("done");
            }
        } catch (err) {
            if (err instanceof ScriptingError) {
                this.end("failed", err.reason, err.code);
            } else {
                this.end("failed", err instanceof Error ? `${err.name}: ${reasonOf(err)}` : reasonOf(err), "code_failed");
            }
        }
    }

    get progress(): number {
        return this.status === "done" ? 1 : 0;
    }

    get result(): unknown {
        return this.resultValue;
    }

    get settings(): unknown {
        return null;
    }

    /** Ends the job without its result. Running code cannot be stopped, so it continues until it ends. */
    cancel() {
        this.end("cancelled");
    }
}
