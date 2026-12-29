import {makeObservable, observable, runInAction} from "mobx";
import type {AppStore} from "stores";

import {asyncFunctionOf, toPlainJson} from "utilities/scripting/code";
import {messageOf} from "utilities/scripting/errors";

import {ScriptingError, ScriptingJob} from "./ScriptingJob";

/** Returns the message of an error with its type, such as "TypeError: x is undefined". */
function describeError(err: unknown): string {
    return err instanceof Error ? `${err.name}: ${messageOf(err)}` : messageOf(err);
}

/** A job that runs JavaScript, as the code snippet dialog does. The dialog keeps its own snippet. */
export class CodeJob extends ScriptingJob {
    @observable.ref private resultValue: unknown = null;
    readonly settings = {};

    private constructor(id: number) {
        super(id, "code");
        makeObservable(this);
    }

    /**
     * Starts to run the code. Its `return` value becomes the result, as plain JSON.
     *
     * @throws A `ScriptingError` when the user has not turned the code snippets on, or when the code cannot be read. Then nothing was run.
     */
    static start(id: number, appStore: AppStore, code: string): CodeJob {
        if (!appStore.preferenceStore.isCodeSnippetsEnabled) {
            throw new ScriptingError("code_disabled", "Code snippets are off. The user can turn them on in the preferences");
        }
        if (typeof code !== "string" || !code.trim()) {
            throw new ScriptingError("invalid_code", "Give the code as a string", "code");
        }
        let run: () => Promise<unknown>;
        try {
            run = asyncFunctionOf(code);
        } catch (err) {
            throw new ScriptingError("invalid_code", describeError(err), "code");
        }
        const job = new CodeJob(id);
        void job.run(run);
        return job;
    }

    private async run(run: () => Promise<unknown>) {
        let value: unknown;
        try {
            value = await run();
        } catch (err) {
            this.fail("code_failed", describeError(err));
            return;
        }
        if (!this.isRunning) {
            return;
        }
        try {
            const result = toPlainJson(value);
            runInAction(() => (this.resultValue = result));
            this.end("done");
        } catch (err) {
            this.fail("invalid_result", `the code ran, but its result cannot be sent as JSON: ${messageOf(err)}`);
        }
    }

    get progress(): number {
        return this.status === "done" ? 1 : 0;
    }

    get result(): unknown {
        return this.resultValue;
    }

    /** Drops the result. The code itself cannot be stopped. */
    cancel() {
        this.end("cancelled");
    }
}
