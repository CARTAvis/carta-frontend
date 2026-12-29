import {makeObservable, observable, reaction, runInAction} from "mobx";

import {ConnectionStatus} from "enums";
import {NewerWorkspaceError, type Workspace, type WorkspaceIssue} from "models";
import {ApiService} from "services";
import {type AppStore, WorkspaceRestorer, type WorkspaceRestoreReport} from "stores";

import {ScriptingError, ScriptingJob} from "./ScriptingJob";

/** A workspace issue as a script reads it. */
export interface ScriptingWorkspaceIssue {
    kind: string;
    subject: string;
    message: string;
    /** What the user can do before saving, so that the item is saved. Only a save gives it. */
    hint: string | null;
    /** What a restore did with the item, such as "skipped". It is null for a save. */
    outcome: string | null;
    reason: string | null;
}

/** What a workspace load or import reports. */
export interface WorkspaceLoadResult {
    name: string;
    /** The items that were not restored as saved. */
    issues: ScriptingWorkspaceIssue[];
    /** The version of the workspace, when a newer version of CARTA saved it. */
    newerVersion: number | null;
}

/** Returns the issues as plain JSON. */
export function issuesOf(issues: WorkspaceIssue[]): ScriptingWorkspaceIssue[] {
    return issues.map(issue => ({kind: issue.kind, subject: issue.subject, message: issue.message, hint: issue.hint ?? null, outcome: issue.outcome ?? null, reason: issue.reason ?? null}));
}

/**
 * Returns a workspace name without the spaces around it.
 *
 * @throws A `ScriptingError` when the name is empty or has a "/".
 */
export function workspaceNameOf(name: unknown): string {
    const trimmed = typeof name === "string" ? name.trim() : "";
    if (!trimmed || trimmed.includes("/")) {
        throw new ScriptingError("invalid_name", `The workspace name "${String(name ?? "")}" is empty or has a "/"`);
    }
    return trimmed;
}

/** The options of a workspace load or import. */
export interface WorkspaceLoadOptions {
    /** Whether the report says when the browser window does not have the size that the workspace was saved in. */
    checkWindowSize?: boolean;
}

/**
 * A job that opens a workspace, by its stored name or from a workspace that the script gives. The
 * restore skips the items that fail, without asking. Only one load runs at a time, because a load
 * replaces the session.
 */
export class WorkspaceLoadJob extends ScriptingJob {
    @observable private resultValue: WorkspaceLoadResult | null = null;
    /** The generation of the load that this job started. A newer load owns the session. */
    private generation: number | undefined;
    private disposeWatch: (() => void) | undefined;

    private constructor(
        id: number,
        private readonly appStore: AppStore,
        private readonly name: string,
        private readonly isImport: boolean,
        private readonly options: WorkspaceLoadOptions
    ) {
        super(id, "workspaceLoad");
        makeObservable(this);
    }

    /**
     * Reads the workspace, and starts to open it.
     *
     * @param source - the stored name, or the workspace itself for an import.
     * @throws A `ScriptingError` when a workspace is loading, when there is no workspace of that
     *         name, when the workspace is not valid, or when a newer version of CARTA saved it.
     */
    static async start(id: number, appStore: AppStore, source: {name: string} | {workspace: unknown}, options: WorkspaceLoadOptions = {}): Promise<WorkspaceLoadJob> {
        if (appStore.isLoadingWorkspace) {
            throw new ScriptingError("workspace_loading", "A workspace is loading");
        }
        const isImport = "workspace" in source;
        let workspace: Workspace | undefined;
        let name: string;
        try {
            if (isImport) {
                // Read a copy, because the upgrade changes the workspace that it reads.
                workspace = ApiService.readWorkspace(JSON.parse(JSON.stringify(source.workspace ?? null)));
                name = typeof workspace?.name === "string" && workspace.name ? workspace.name : "imported workspace";
            } else {
                name = workspaceNameOf(source.name);
                workspace = await appStore.apiService.getWorkspace(name);
                if (!workspace) {
                    throw new ScriptingError("workspace_not_found", `There is no valid workspace with the name "${name}"`);
                }
            }
        } catch (err) {
            if (err instanceof NewerWorkspaceError) {
                throw new ScriptingError("newer_workspace", err.message);
            }
            throw err;
        }
        if (!workspace) {
            throw new ScriptingError("invalid_workspace", "The workspace does not pass the schema check");
        }
        if (appStore.isLoadingWorkspace) {
            throw new ScriptingError("workspace_loading", "A workspace is loading");
        }
        const job = new WorkspaceLoadJob(id, appStore, name, isImport, options);
        void job.run(workspace);
        return job;
    }

    private async run(workspace: Workspace) {
        const {backendService} = this.appStore;
        this.disposeWatch = reaction(
            () => backendService.connectionStatus === ConnectionStatus.ACTIVE,
            isConnected => !isConnected && this.fail("connection_lost", "the connection to the backend was lost")
        );
        // An imported workspace has no stored name, so the restore does not offer to write new
        // locations back to it.
        // The load claims its generation before its first wait.
        const load = this.appStore.loadWorkspace(this.name, this.isImport, {workspace}, {checkWindowSize: this.options.checkWindowSize, isUnattended: true}) as unknown as Promise<boolean>;
        this.generation = WorkspaceRestorer.currentGeneration();
        const isLoaded = await load;
        if (!this.isRunning) {
            return;
        }
        // The outcome of a newer load is not the outcome of this one.
        const outcome = this.isCurrentLoad ? this.appStore.lastWorkspaceLoad : undefined;
        if (isLoaded && outcome?.report) {
            const report: WorkspaceRestoreReport = outcome.report;
            runInAction(() => {
                this.resultValue = {name: report.name, issues: issuesOf(report.issues), newerVersion: report.newerVersion ?? null};
            });
            this.end("done");
        } else if (outcome?.error) {
            this.fail("request_failed", outcome.error);
        } else {
            this.fail("workspace_loaded", "another workspace load started, or the load was cancelled");
        }
    }

    protected onEnd() {
        this.disposeWatch?.();
        this.disposeWatch = undefined;
    }

    get progress(): number {
        return this.status === "done" ? 1 : 0;
    }

    get result(): WorkspaceLoadResult | null {
        return this.resultValue;
    }

    get settings() {
        return {name: this.name, isImport: this.isImport, checkWindowSize: this.options.checkWindowSize ?? false};
    }

    private get isCurrentLoad(): boolean {
        return this.generation !== undefined && WorkspaceRestorer.isCurrentGeneration(this.generation);
    }

    /**
     * Cancels the load. The session is then empty, unless the load had not changed it yet. A newer
     * load, such as one that the user started, is not cancelled.
     */
    cancel() {
        if (!this.isRunning) {
            return;
        }
        this.end("cancelled");
        if (this.isCurrentLoad && this.appStore.isLoadingWorkspace) {
            this.appStore.cancelLoadingWorkspace();
        }
    }
}
