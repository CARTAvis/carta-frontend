import {CARTA} from "carta-protobuf";
import {action, makeObservable, observable} from "mobx";

import {errorCodeOf, messageOf} from "utilities/scripting/errors";

/** The kinds of work that a script can start as a job. */
export type ScriptingJobKind =
    | "moment"
    | "pv"
    | "imageFitting"
    | "regionStatistics"
    | "spectralProfile"
    | "spatialProfile"
    | "histogram"
    | "photometry"
    | "workspaceLoad"
    | "saveFile"
    | "lineSearch"
    | "pvPreview"
    | "catalogLoad"
    | "catalogOverlay"
    | "catalogQuery"
    | "vizierTableSearch"
    | "contours"
    | "vectorOverlay"
    | "code"
    | "animation"
    | "hips"
    | "openImage";

/** The status of a job. Only a running job changes its status. */
export type ScriptingJobStatus = "running" | "done" | "failed" | "cancelled";

/**
 * Why something failed, in more detail than the `ErrorCode` of the protocol. The state of a job has both, so that a script can tell
 * a closed image from a lost connection.
 */
const ERROR_CODES = {
    unknown_job: CARTA.ErrorCode.ERROR_NOT_FOUND,
    region_owner_changed: CARTA.ErrorCode.ERROR_INVALID_REQUEST,
    job_expired: CARTA.ErrorCode.ERROR_NOT_FOUND,
    job_running: CARTA.ErrorCode.ERROR_INVALID_REQUEST,
    workspace_loading: CARTA.ErrorCode.ERROR_INVALID_REQUEST,
    images_open: CARTA.ErrorCode.ERROR_INVALID_REQUEST,
    image_not_open: CARTA.ErrorCode.ERROR_NOT_FOUND,
    animation_running: CARTA.ErrorCode.ERROR_INVALID_REQUEST,
    image_busy: CARTA.ErrorCode.ERROR_INVALID_REQUEST,
    invalid_settings: CARTA.ErrorCode.ERROR_INVALID_REQUEST,
    unsupported_region: CARTA.ErrorCode.ERROR_INVALID_REQUEST,
    not_a_cube: CARTA.ErrorCode.ERROR_UNSUPPORTED,
    image_closed: CARTA.ErrorCode.ERROR_CANCELLED,
    workspace_loaded: CARTA.ErrorCode.ERROR_CANCELLED,
    connection_lost: CARTA.ErrorCode.ERROR_CANCELLED,
    invalid_name: CARTA.ErrorCode.ERROR_INVALID_REQUEST,
    read_only: CARTA.ErrorCode.ERROR_NO_PERMISSION,
    save_blocked: CARTA.ErrorCode.ERROR_INVALID_REQUEST,
    sharing_unavailable: CARTA.ErrorCode.ERROR_UNSUPPORTED,
    storage_failed: CARTA.ErrorCode.ERROR_INTERNAL,
    workspace_not_found: CARTA.ErrorCode.ERROR_NOT_FOUND,
    invalid_workspace: CARTA.ErrorCode.ERROR_INVALID_REQUEST,
    newer_workspace: CARTA.ErrorCode.ERROR_UNSUPPORTED,
    file_exists: CARTA.ErrorCode.ERROR_FILE_EXISTS,
    unsupported_image: CARTA.ErrorCode.ERROR_UNSUPPORTED,
    offline: CARTA.ErrorCode.ERROR_INTERNAL,
    fit_failed: CARTA.ErrorCode.ERROR_INTERNAL,
    unknown_preview: CARTA.ErrorCode.ERROR_NOT_FOUND,
    unknown_catalog: CARTA.ErrorCode.ERROR_NOT_FOUND,
    catalog_busy: CARTA.ErrorCode.ERROR_INVALID_REQUEST,
    catalog_closed: CARTA.ErrorCode.ERROR_CANCELLED,
    not_found: CARTA.ErrorCode.ERROR_NOT_FOUND,
    view_changed: CARTA.ErrorCode.ERROR_CANCELLED,
    channel_changed: CARTA.ErrorCode.ERROR_CANCELLED,
    overlay_changed: CARTA.ErrorCode.ERROR_CANCELLED,
    code_disabled: CARTA.ErrorCode.ERROR_NO_PERMISSION,
    invalid_code: CARTA.ErrorCode.ERROR_INVALID_REQUEST,
    code_failed: CARTA.ErrorCode.ERROR_INTERNAL,
    invalid_result: CARTA.ErrorCode.ERROR_UNSUPPORTED,
    unknown_widget: CARTA.ErrorCode.ERROR_NOT_FOUND,
    widget_not_movable: CARTA.ErrorCode.ERROR_UNSUPPORTED,
    widget_not_closable: CARTA.ErrorCode.ERROR_INVALID_REQUEST,
    center_not_on_sky: CARTA.ErrorCode.ERROR_INVALID_REQUEST,
    nothing_to_animate: CARTA.ErrorCode.ERROR_UNSUPPORTED,
    channel_map_shown: CARTA.ErrorCode.ERROR_INVALID_REQUEST,
    unknown_preference: CARTA.ErrorCode.ERROR_NOT_FOUND,
    preference_protected: CARTA.ErrorCode.ERROR_NO_PERMISSION,
    unknown_layout: CARTA.ErrorCode.ERROR_NOT_FOUND,
    layout_exists: CARTA.ErrorCode.ERROR_FILE_EXISTS,
    unknown_region: CARTA.ErrorCode.ERROR_NOT_FOUND,
    regions_shared: CARTA.ErrorCode.ERROR_INVALID_REQUEST,
    workspace_exists: CARTA.ErrorCode.ERROR_FILE_EXISTS,
    stopped_by_user: CARTA.ErrorCode.ERROR_NO_PERMISSION,
    rotation_unsupported: CARTA.ErrorCode.ERROR_UNSUPPORTED,
    unsupported_catalog: CARTA.ErrorCode.ERROR_UNSUPPORTED,
    request_failed: CARTA.ErrorCode.ERROR_INTERNAL
};

export type ScriptingErrorReason = keyof typeof ERROR_CODES;

/**
 * An error that a scripting method throws. The code, the reason and the parameter go into the outcome of the response, and the message is
 * for people.
 */
export class ScriptingError extends Error {
    readonly code: CARTA.ErrorCode;

    /**
     * @param parameter - the argument that is wrong, as the script sent it, such as "settings.channels". Leave it out when the state of
     *        the session is the reason, or when no single argument is.
     */
    constructor(
        readonly reason: ScriptingErrorReason,
        message: string,
        readonly parameter?: string
    ) {
        super(message);
        this.name = "ScriptingError";
        this.code = ERROR_CODES[reason];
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
    /** The name of the `ErrorCode` of the protocol, such as "ERROR_OUT_OF_MEMORY". It is null for a job that runs or is done. */
    code: string | null;
    /** Why the job failed, in more detail than the code, such as "image_closed", or null. */
    reason: ScriptingErrorReason | null;
    /** The argument that is wrong, such as "settings.objectName", or null when the job did not fail because of one. */
    parameter: string | null;
    /** What the user should know about the work, although it was done. */
    notes: string[];
    /** What the job made. Analysis jobs give null until they are done. */
    result: unknown;
    /** What the job used, after the defaults are filled in. */
    settings: unknown;
}

/** What a script reads about a job in the list of jobs. It leaves out the result, which can be large. */
export type ScriptingJobSummary = Pick<ScriptingJobState, "id" | "kind" | "status" | "progress">;

/** A piece of work that a script started. Each kind of job adds what it computes. */
export abstract class ScriptingJob {
    @observable status: ScriptingJobStatus = "running";
    private error: string | null = null;
    private reason: ScriptingErrorReason | null = null;
    private code: CARTA.ErrorCode | null = null;
    private parameter: string | null = null;
    protected notes: string[] = [];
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

    /** Stops a running job. Does nothing when the job has ended. */
    abstract cancel(): void;

    /** Ends a running job as failed. Does nothing when the job has already ended. */
    fail(reason: ScriptingErrorReason, message: string, code: CARTA.ErrorCode = ERROR_CODES[reason]) {
        if (this.isRunning) {
            this.error = message;
            this.reason = reason;
            this.code = code;
            this.end("failed");
        }
    }

    /** Ends a running job as failed, with the error that its work threw. */
    failWith({reason, message, parameter}: ScriptingError) {
        if (this.isRunning) {
            this.parameter = parameter ?? null;
            this.fail(reason, message);
        }
    }

    /** Ends a running job because the backend refused or could not do the work. */
    failRequest(err: unknown) {
        this.fail("request_failed", messageOf(err), errorCodeOf(err));
    }

    /** Ends a running job. Does nothing when the job has already ended. */
    @action end(status: Exclude<ScriptingJobStatus, "running">) {
        if (this.status !== "running") {
            return;
        }
        this.status = status;
        if (status === "cancelled") {
            this.code = CARTA.ErrorCode.ERROR_CANCELLED;
        }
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
            ...this.summary,
            error: this.error,
            code: this.code === null ? null : CARTA.ErrorCode[this.code],
            reason: this.reason,
            parameter: this.parameter,
            notes: [...this.notes],
            result: this.result,
            settings: this.settings
        };
    }
}
