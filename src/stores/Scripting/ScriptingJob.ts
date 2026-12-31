import {action, makeObservable, observable} from "mobx";

/** The kinds of work that a script can start as a job. */
export type ScriptingJobKind =
    | "moment"
    | "pv"
    | "regionStatistics"
    | "spectralProfile"
    | "spatialProfile"
    | "histogram"
    | "imageFitting"
    | "saveFile"
    | "lineSearch"
    | "pvPreview"
    | "workspaceLoad"
    | "catalogLoad"
    | "catalogPlot"
    | "catalogQuery"
    | "vizierTableSearch"
    | "catalogFilter"
    | "catalogRows";

/** The status of a job. Only a running job changes its status. */
export type ScriptingJobStatus = "running" | "done" | "failed" | "cancelled";

/**
 * The machine-readable codes of scripting errors. A script reads the code to tell errors apart. The
 * message is for people.
 */
export type ScriptingErrorCode =
    | "unknown_job"
    | "job_running"
    | "workspace_loading"
    | "image_not_open"
    | "animation_running"
    | "image_busy"
    | "invalid_settings"
    | "unsupported_region"
    | "channel_not_shown"
    | "not_a_cube"
    | "image_closed"
    | "region_deleted"
    | "workspace_loaded"
    | "connection_lost"
    | "channel_changed"
    | "read_only"
    | "save_blocked"
    | "invalid_name"
    | "invalid_workspace"
    | "newer_workspace"
    | "workspace_not_found"
    | "storage_failed"
    | "file_exists"
    | "unsupported_image"
    | "offline"
    | "fit_failed"
    | "unknown_preview"
    | "unknown_catalog"
    | "catalog_busy"
    | "catalog_closed"
    | "catalog_changed"
    | "not_found"
    | "unknown_plot"
    | "plot_not_drawn"
    | "request_failed";

/**
 * An error that a scripting method throws. The message starts with the code in brackets, such as
 * "[unknown_job] There is no job with the ID 5". A script gets only the message, so the code must be
 * part of it.
 */
export class ScriptingError extends Error {
    constructor(
        readonly code: ScriptingErrorCode,
        readonly reason: string
    ) {
        super(`[${code}] ${reason}`);
        this.name = "ScriptingError";
    }
}

/** What a script reads about a job. Every value is plain JSON. */
export interface ScriptingJobState {
    id: number;
    kind: ScriptingJobKind;
    status: ScriptingJobStatus;
    /** The progress of the job, from 0 to 1. */
    progress: number;
    /** Why the job failed, or null. */
    error: string | null;
    /** The code of the failure, or null. */
    code: ScriptingErrorCode | null;
    /** What the job made. Analysis jobs give null until they are done. */
    result: unknown;
    /** The settings that the job used, after the defaults are filled in. */
    settings: unknown;
}

/** What a script reads about a job in the list of jobs. It leaves out the result, which can be large. */
export type ScriptingJobSummary = Pick<ScriptingJobState, "id" | "kind" | "status" | "progress">;

/** A piece of work that a script started. Each kind of job adds what it computes. */
export abstract class ScriptingJob {
    @observable status: ScriptingJobStatus = "running";
    @observable error: string | null = null;
    @observable code: ScriptingErrorCode | null = null;
    /** Resolves when the job ends. */
    readonly ended: Promise<void>;
    private resolveEnded: () => void = () => {};

    constructor(
        readonly id: number,
        readonly kind: ScriptingJobKind
    ) {
        makeObservable(this);
        this.ended = new Promise(resolve => (this.resolveEnded = resolve));
    }

    get isRunning(): boolean {
        return this.status === "running";
    }

    abstract get progress(): number;
    abstract get result(): unknown;
    abstract get settings(): unknown;

    /** Stops a running job and undoes what it changed. Does nothing when the job has ended. */
    abstract cancel(): void;

    /** Ends a running job. Does nothing when the job has already ended. */
    @action end(status: Exclude<ScriptingJobStatus, "running">, error?: string, code?: ScriptingErrorCode) {
        if (this.status !== "running") {
            return;
        }
        this.status = status;
        this.error = error ?? null;
        this.code = status === "failed" ? (code ?? "request_failed") : null;
        try {
            this.onEnd();
        } finally {
            // A script that waits for the job must not wait in vain when the clean-up fails.
            this.resolveEnded();
        }
    }

    /** Lets a kind of job clean up when it ends. */
    protected onEnd(): void {}

    get summary(): ScriptingJobSummary {
        return {id: this.id, kind: this.kind, status: this.status, progress: this.progress};
    }

    get state(): ScriptingJobState {
        return {
            id: this.id,
            kind: this.kind,
            status: this.status,
            progress: this.progress,
            error: this.error,
            code: this.code,
            result: this.result,
            settings: this.settings
        };
    }
}

/** Returns the message of an error, without the final period, or "the request failed". */
export function reasonOf(err: unknown): string {
    const text = (err instanceof ScriptingError ? err.reason : err instanceof Error ? err.message : String(err ?? "")).trim().replace(/\.$/, "");
    return text || "the request failed";
}
