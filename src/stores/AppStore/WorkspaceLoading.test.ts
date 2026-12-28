import {rs} from "@rstest/core";
import {runInAction} from "mobx";

import {AppToaster} from "components/Shared";
import {BrowserMode, ConnectionStatus, PreferenceKeys, SpectralType, WorkspaceIssueOutcome, WorkspaceItemKind} from "enums";
import {CursorPosition, NewerWorkspaceError, type Workspace, type WorkspaceIssue} from "models";
import {AppStore, type AutosavedSession, SessionAutosave, WorkspaceRecoveryStore, WorkspaceRestorer} from "stores";

function deferred<T>() {
    let resolve!: (value: T) => void;
    let reject!: (error: Error) => void;
    const promise = new Promise<T>((resolvePromise, rejectPromise) => {
        resolve = resolvePromise;
        reject = rejectPromise;
    });
    return {promise, resolve, reject};
}

describe("AppStore.loadWorkspace overlapping loads", () => {
    const appStore = AppStore.Instance;
    const olderWorkspace = {workspaceVersion: 2, frontendVersion: 0, description: "older"} as Workspace;
    const newerWorkspace = {workspaceVersion: 2, frontendVersion: 0, description: "newer"} as Workspace;

    beforeEach(() => {
        rs.restoreAllMocks();
        runInAction(() => {
            appStore.activeWorkspace = undefined;
            appStore.isLoadingWorkspace = false;
        });
    });

    afterEach(() => {
        rs.restoreAllMocks();
        runInAction(() => {
            appStore.activeWorkspace = undefined;
            appStore.isLoadingWorkspace = false;
        });
    });

    test("an older fetch cannot restore over a newer completed workspace", async () => {
        const olderFetch = deferred<Workspace | undefined>();
        const newerFetch = deferred<Workspace | undefined>();
        const getWorkspace = rs.spyOn(appStore.apiService, "getWorkspace").mockImplementation(name => (name === "older" ? olderFetch.promise : newerFetch.promise));
        const restore = rs.spyOn(WorkspaceRestorer.prototype, "restore").mockImplementation(function* () {
            return [];
        });

        const olderLoad = appStore.loadWorkspace("older");
        const newerLoad = appStore.loadWorkspace("newer");
        newerFetch.resolve(newerWorkspace);

        await expect(newerLoad).resolves.toBe(true);
        expect(appStore.activeWorkspace).toEqual(newerWorkspace);
        expect(appStore.isLoadingWorkspace).toBe(false);

        olderFetch.resolve(olderWorkspace);
        await expect(olderLoad).resolves.toBe(false);
        expect(getWorkspace.mock.calls.map(([name]) => name)).toEqual(["older", "newer"]);
        expect(restore).toHaveBeenCalledTimes(1);
        expect(appStore.activeWorkspace).toEqual(newerWorkspace);
        expect(appStore.isLoadingWorkspace).toBe(false);
    });

    test("an older fetch failure cannot show a warning or undo a newer success", async () => {
        const olderFetch = deferred<Workspace | undefined>();
        rs.spyOn(console, "error").mockImplementation(rs.fn());
        const toaster = rs.spyOn(AppToaster, "show").mockImplementation(rs.fn());
        rs.spyOn(appStore.apiService, "getWorkspace").mockImplementation(name => (name === "older" ? olderFetch.promise : Promise.resolve(newerWorkspace)));
        rs.spyOn(WorkspaceRestorer.prototype, "restore").mockImplementation(function* () {
            return [];
        });

        const olderLoad = appStore.loadWorkspace("older");
        await expect(appStore.loadWorkspace("newer")).resolves.toBe(true);
        olderFetch.reject(new Error("stale fetch failed"));

        await expect(olderLoad).resolves.toBe(false);
        expect(toaster).not.toHaveBeenCalled();
        expect(appStore.activeWorkspace).toEqual(newerWorkspace);
        expect(appStore.isLoadingWorkspace).toBe(false);
    });

    test("a suspended older restore cannot become active after a newer load", async () => {
        const olderRestore = deferred<void>();
        const newerFetch = deferred<Workspace | undefined>();
        let notifyStarted!: () => void;
        const started = new Promise<void>(resolve => (notifyStarted = resolve));
        rs.spyOn(appStore.apiService, "getWorkspace").mockImplementation(name => (name === "older" ? Promise.resolve(olderWorkspace) : newerFetch.promise));
        let restoreCount = 0;
        const restore = rs.spyOn(WorkspaceRestorer.prototype, "restore").mockImplementation(function* () {
            if (++restoreCount === 1) {
                notifyStarted();
                yield olderRestore.promise;
            }
            return [];
        });

        const olderLoad = appStore.loadWorkspace("older");
        await started;
        expect(appStore.isLoadingWorkspace).toBe(true);
        const newerLoad = appStore.loadWorkspace("newer");
        olderRestore.resolve();
        await expect(olderLoad).resolves.toBe(false);
        expect(appStore.isLoadingWorkspace).toBe(true);
        expect(appStore.activeWorkspace).toBeUndefined();

        newerFetch.resolve(newerWorkspace);
        await expect(newerLoad).resolves.toBe(true);
        expect(restore).toHaveBeenCalledTimes(2);
        expect(appStore.activeWorkspace).toEqual(newerWorkspace);
        expect(appStore.isLoadingWorkspace).toBe(false);
    });

    test("a newer load skips the step that the older restore waits for, and does not show it", async () => {
        const newerFetch = deferred<Workspace | undefined>();
        rs.spyOn(appStore.apiService, "getWorkspace").mockImplementation(() => newerFetch.promise);
        const onSkip = rs.fn();
        appStore.setWorkspaceLoadingStep({description: "Computing the moment images of cube.fits", progress: 0.5, onSkip});

        const newerLoad = appStore.loadWorkspace("newer");

        expect(onSkip).toHaveBeenCalledTimes(1);
        expect(appStore.workspaceLoadingStep).toBeUndefined();
        newerFetch.resolve(undefined);
        rs.spyOn(AppToaster, "show").mockImplementation(rs.fn());
        await expect(newerLoad).resolves.toBe(false);
    });

    test("a failed newer fetch still prevents the older result from restoring", async () => {
        const olderFetch = deferred<Workspace | undefined>();
        const priorWorkspace = {workspaceVersion: 2, frontendVersion: 0, description: "prior"} as Workspace;
        runInAction(() => {
            appStore.activeWorkspace = priorWorkspace;
        });
        rs.spyOn(appStore.apiService, "getWorkspace").mockImplementation(name => (name === "older" ? olderFetch.promise : Promise.resolve(undefined)));
        const restore = rs.spyOn(WorkspaceRestorer.prototype, "restore");
        rs.spyOn(AppToaster, "show").mockImplementation(rs.fn());

        const olderLoad = appStore.loadWorkspace("older");
        await expect(appStore.loadWorkspace("newer")).resolves.toBe(false);
        olderFetch.resolve(olderWorkspace);

        await expect(olderLoad).resolves.toBe(false);
        expect(restore).not.toHaveBeenCalled();
        expect(appStore.activeWorkspace).toEqual(priorWorkspace);
        expect(appStore.isLoadingWorkspace).toBe(false);
    });
});

describe("AppStore.cancelLoadingWorkspace", () => {
    const appStore = AppStore.Instance;
    const workspace = {workspaceVersion: 2, frontendVersion: 0, name: "cubes", description: "cubes"} as Workspace;

    afterEach(() => {
        rs.restoreAllMocks();
        runInAction(() => {
            appStore.activeWorkspace = undefined;
            appStore.isLoadingWorkspace = false;
        });
    });

    test("stops the restore, skips the step it waits for, and leaves the session empty", async () => {
        const stage = deferred<void>();
        let notifyStarted!: () => void;
        const started = new Promise<void>(resolve => (notifyStarted = resolve));
        rs.spyOn(appStore.apiService, "getWorkspace").mockResolvedValue(workspace);
        let isRestoreFinished = false;
        rs.spyOn(WorkspaceRestorer.prototype, "restore").mockImplementation(function* () {
            notifyStarted();
            yield stage.promise;
            isRestoreFinished = true;
            return [];
        });
        const clearSession = rs.spyOn(WorkspaceRestorer, "clearSession").mockImplementation(rs.fn());
        const toaster = rs.spyOn(AppToaster, "show").mockImplementation(rs.fn());
        const onSkip = rs.fn();

        const load = appStore.loadWorkspace("cubes");
        await started;
        appStore.setWorkspaceRestoreProgress({stage: "Opening images", index: 1, count: 2, item: "cube.fits"});
        appStore.setWorkspaceLoadingStep({description: "Computing the cube histogram of cube.fits", progress: 0.5, onSkip});
        expect(appStore.loadingWorkspaceName).toBe("cubes");

        appStore.cancelLoadingWorkspace();

        expect(onSkip).toHaveBeenCalledTimes(1);
        expect(clearSession).toHaveBeenCalledTimes(1);
        expect(toaster).toHaveBeenCalledWith(expect.objectContaining({message: 'Cancelled opening workspace "cubes"'}));
        expect(appStore.isLoadingWorkspace).toBe(false);
        expect(appStore.workspaceLoadingStep).toBeUndefined();
        expect(appStore.workspaceRestoreProgress).toBeUndefined();

        stage.resolve();
        await expect(load).resolves.toBe(false);
        expect(isRestoreFinished).toBe(true);
        expect(appStore.activeWorkspace).toBeUndefined();
        expect(appStore.isLoadingWorkspace).toBe(false);
    });

    test("keeps the open images when the load is still reading the workspace", async () => {
        const fetch = deferred<Workspace | undefined>();
        rs.spyOn(appStore.apiService, "getWorkspace").mockReturnValue(fetch.promise);
        const restore = rs.spyOn(WorkspaceRestorer.prototype, "restore");
        const clearSession = rs.spyOn(WorkspaceRestorer, "clearSession").mockImplementation(rs.fn());
        rs.spyOn(AppToaster, "show").mockImplementation(rs.fn());

        const load = appStore.loadWorkspace("cubes");
        appStore.cancelLoadingWorkspace();
        fetch.resolve(workspace);

        await expect(load).resolves.toBe(false);
        expect(clearSession).not.toHaveBeenCalled();
        expect(restore).not.toHaveBeenCalled();
        expect(appStore.isLoadingWorkspace).toBe(false);
    });

    test("ends the wait for the user's choices, and removes them from the dialog", async () => {
        let notifyStarted!: () => void;
        const started = new Promise<void>(resolve => (notifyStarted = resolve));
        const recovery = new WorkspaceRecoveryStore("Opening images", [{kind: WorkspaceItemKind.Image, subject: "cube.fits", message: "Could not open the image cube.fits", repointKind: "image", canRetry: false, dependents: []}]);
        rs.spyOn(appStore.apiService, "getWorkspace").mockResolvedValue(workspace);
        rs.spyOn(WorkspaceRestorer.prototype, "restore").mockImplementation(function* () {
            appStore.setWorkspaceRecovery(recovery);
            notifyStarted();
            yield recovery.decided;
            return [];
        });
        rs.spyOn(WorkspaceRestorer, "clearSession").mockImplementation(rs.fn());
        rs.spyOn(AppToaster, "show").mockImplementation(rs.fn());

        const load = appStore.loadWorkspace("cubes");
        await started;
        expect(appStore.workspaceRecovery).toBe(recovery);
        appStore.cancelLoadingWorkspace();

        expect(appStore.workspaceRecovery).toBeUndefined();
        await expect(recovery.decided).resolves.toEqual([{action: "skip"}]);
        await expect(load).resolves.toBe(false);
    });

    test("does nothing when no workspace is loading", () => {
        const clearSession = rs.spyOn(WorkspaceRestorer, "clearSession").mockImplementation(rs.fn());

        appStore.cancelLoadingWorkspace();

        expect(clearSession).not.toHaveBeenCalled();
    });
});

describe("AppStore workspace restore report", () => {
    const appStore = AppStore.Instance;
    const workspace = {workspaceVersion: 2, frontendVersion: 0, name: "cubes", description: "cubes"} as Workspace;
    const issues: WorkspaceIssue[] = [
        {kind: WorkspaceItemKind.Image, subject: "cube.fits", message: "Could not open the image cube.fits", outcome: WorkspaceIssueOutcome.Failed},
        {kind: WorkspaceItemKind.Layout, subject: "", message: "Could not restore the layout the workspace was saved in"}
    ];

    afterEach(() => {
        rs.restoreAllMocks();
        runInAction(() => {
            appStore.activeWorkspace = undefined;
            appStore.isLoadingWorkspace = false;
            appStore.workspaceRestoreReport = undefined;
        });
    });

    test("shows the report when a restore brought something back differently, instead of a toast", async () => {
        rs.spyOn(appStore.apiService, "getWorkspace").mockResolvedValue(workspace);
        rs.spyOn(WorkspaceRestorer.prototype, "restore").mockImplementation(function* () {
            return issues;
        });
        const toaster = rs.spyOn(AppToaster, "show").mockImplementation(rs.fn());

        await expect(appStore.loadWorkspace("cubes")).resolves.toBe(true);

        expect(appStore.workspaceRestoreReport).toMatchObject({name: "cubes", issues});
        expect(toaster).not.toHaveBeenCalled();

        appStore.closeWorkspaceRestoreReport();
        expect(appStore.workspaceRestoreReport).toBeUndefined();
    });

    test("shows no report when everything was restored, and closes the report of the previous restore", async () => {
        rs.spyOn(appStore.apiService, "getWorkspace").mockResolvedValue(workspace);
        let restoreIssues = issues;
        rs.spyOn(WorkspaceRestorer.prototype, "restore").mockImplementation(function* () {
            return restoreIssues;
        });

        await appStore.loadWorkspace("cubes");
        expect(appStore.workspaceRestoreReport).toBeDefined();

        restoreIssues = [];
        await expect(appStore.loadWorkspace("cubes")).resolves.toBe(true);
        expect(appStore.workspaceRestoreReport).toBeUndefined();
    });

    test("shows the report for a workspace that a newer version of CARTA saved, even when everything was restored", async () => {
        rs.spyOn(appStore.apiService, "getWorkspace").mockResolvedValue({...workspace, workspaceVersion: 3});
        rs.spyOn(WorkspaceRestorer.prototype, "restore").mockImplementation(function* () {
            return [];
        });
        const addWarning = rs.spyOn(appStore.logStore, "addWarning");

        await expect(appStore.loadWorkspace("cubes")).resolves.toBe(true);

        expect(appStore.workspaceRestoreReport).toMatchObject({name: "cubes", issues: [], newerVersion: 3});
        expect(addWarning).toHaveBeenCalledWith(expect.stringContaining("workspace version 3"), ["workspace"]);
    });

    test("turns off the code snippets that a restore turned on for the session when the restore fails", async () => {
        rs.spyOn(appStore.apiService, "getWorkspace").mockResolvedValue(workspace);
        rs.spyOn(WorkspaceRestorer.prototype, "restore").mockImplementation(function* () {
            appStore.preferenceStore.setCodeSnippetsEnabledForSession(true);
            throw new Error("restore failed");
        });
        rs.spyOn(AppToaster, "show").mockImplementation(rs.fn());
        rs.spyOn(console, "error").mockImplementation(rs.fn());

        await expect(appStore.loadWorkspace("cubes")).resolves.toBe(false);

        expect(appStore.preferenceStore.isCodeSnippetsEnabledForSession).toBe(false);
    });

    test("says why a workspace that a newer version of CARTA saved could not be read", async () => {
        rs.spyOn(appStore.apiService, "getWorkspace").mockRejectedValue(new NewerWorkspaceError(3));
        const restore = rs.spyOn(WorkspaceRestorer.prototype, "restore");
        const toaster = rs.spyOn(AppToaster, "show").mockImplementation(rs.fn());
        rs.spyOn(console, "error").mockImplementation(rs.fn());

        await expect(appStore.loadWorkspace("cubes")).resolves.toBe(false);

        expect(restore).not.toHaveBeenCalled();
        expect(toaster).toHaveBeenCalledWith(expect.objectContaining({message: expect.stringMatching(/^Could not load workspace "cubes"\. A newer version of CARTA saved this workspace, with workspace version 3\./)}));
        expect(appStore.isLoadingWorkspace).toBe(false);
    });

    describe("new file locations", () => {
        const stored = {...workspace, files: [{id: 1, source: {type: "file" as const, directory: "/old", filename: "cube.fits"}, channel: 2}]} as Workspace;
        const repointed = {images: new Map([[1, {from: stored.files![0].source, to: {type: "file" as const, directory: "/new", filename: "cube.fits"}}]]), catalogs: new Map()};

        function restoreWithNewLocations() {
            rs.spyOn(WorkspaceRestorer.prototype, "restore").mockImplementation(function* (this: WorkspaceRestorer) {
                this.repointed.images = repointed.images;
                return [];
            });
        }

        test("shows the report when only new locations were chosen, and writes them to the workspace once", async () => {
            rs.spyOn(appStore.apiService, "getWorkspace").mockResolvedValue(stored);
            rs.spyOn(appStore.apiService, "getStoredWorkspace").mockResolvedValue(stored);
            const setWorkspace = rs.spyOn(appStore.apiService, "setWorkspace").mockImplementation(async (_name, written) => written);
            rs.spyOn(AppToaster, "show").mockImplementation(rs.fn());
            restoreWithNewLocations();

            await appStore.loadWorkspace("cubes");
            expect(appStore.workspaceRestoreReport).toMatchObject({name: "cubes", issues: [], storedName: "cubes"});
            expect(appStore.workspaceWriteBack).toBe("none");

            await expect(appStore.writeBackRepointedLocations()).resolves.toBe(true);
            await expect(appStore.writeBackRepointedLocations()).resolves.toBe(false);

            expect(setWorkspace).toHaveBeenCalledTimes(1);
            expect(setWorkspace).toHaveBeenCalledWith("cubes", {...stored, files: [{id: 1, source: {type: "file", directory: "/new", filename: "cube.fits"}, channel: 2}]});
            expect(appStore.workspaceWriteBack).toBe("written");
        });

        test("keeps saying which new locations a write skipped, after the toast is gone", async () => {
            const two = {...stored, files: [stored.files![0], {id: 2, source: {type: "file" as const, directory: "/old", filename: "b.fits"}}]} as Workspace;
            rs.spyOn(appStore.apiService, "getWorkspace").mockResolvedValue(two);
            // Another save moved image 2 after the restore read the workspace.
            const savedAgain = {...two, files: [two.files![0], {id: 2, source: {type: "file" as const, directory: "/other", filename: "b.fits"}}]} as Workspace;
            rs.spyOn(appStore.apiService, "getStoredWorkspace").mockResolvedValue(savedAgain);
            const setWorkspace = rs.spyOn(appStore.apiService, "setWorkspace").mockImplementation(async (_name, written) => written);
            rs.spyOn(AppToaster, "show").mockImplementation(rs.fn());
            rs.spyOn(WorkspaceRestorer.prototype, "restore").mockImplementation(function* (this: WorkspaceRestorer) {
                this.repointed.images = new Map([...repointed.images, [2, {from: two.files![1].source, to: {type: "file" as const, directory: "/new", filename: "b.fits"}}]]);
                return [];
            });

            await appStore.loadWorkspace("cubes");
            await expect(appStore.writeBackRepointedLocations()).resolves.toBe(true);

            expect(setWorkspace).toHaveBeenCalledTimes(1);
            expect(appStore.workspaceWriteBack).toBe("partial");
            expect([...(appStore.workspaceWriteBackSkipped?.images.keys() ?? [])]).toEqual([2]);
            // A later report starts without the skipped locations of this one.
            await appStore.loadWorkspace("cubes");
            expect(appStore.workspaceWriteBack).toBe("none");
            expect(appStore.workspaceWriteBackSkipped).toBeUndefined();
        });

        test("does not offer to write a workspace that was opened through a shared link", async () => {
            rs.spyOn(appStore.apiService, "getWorkspace").mockResolvedValue(stored);
            const setWorkspace = rs.spyOn(appStore.apiService, "setWorkspace");
            restoreWithNewLocations();

            await appStore.loadWorkspace("shared-key", true);

            expect(appStore.workspaceRestoreReport?.storedName).toBeUndefined();
            await expect(appStore.writeBackRepointedLocations()).resolves.toBe(false);
            expect(setWorkspace).not.toHaveBeenCalled();
        });

        test("does not write a workspace that was saved again with other files since it was opened", async () => {
            rs.spyOn(appStore.apiService, "getWorkspace").mockResolvedValue(stored);
            rs.spyOn(appStore.apiService, "getStoredWorkspace").mockResolvedValue({...stored, files: [{id: 1, source: {type: "file", filename: "other.fits"}}]} as Workspace);
            const setWorkspace = rs.spyOn(appStore.apiService, "setWorkspace");
            rs.spyOn(AppToaster, "show").mockImplementation(rs.fn());
            restoreWithNewLocations();

            await appStore.loadWorkspace("cubes");
            await expect(appStore.writeBackRepointedLocations()).resolves.toBe(false);

            expect(setWorkspace).not.toHaveBeenCalled();
            expect(appStore.workspaceWriteBack).toBe("outdated");
        });

        test("writes back the workspace as it is stored, and not one that an earlier version saved", async () => {
            // A workspace saved by an earlier version names its files without a source.
            const older = {workspaceVersion: 1, frontendVersion: 0, files: [{id: 1, directory: "/old", filename: "cube.fits"}]} as unknown as Workspace;
            rs.spyOn(appStore.apiService, "getWorkspace").mockResolvedValue(stored);
            rs.spyOn(appStore.apiService, "getStoredWorkspace").mockResolvedValue(older);
            const setWorkspace = rs.spyOn(appStore.apiService, "setWorkspace");
            const toaster = rs.spyOn(AppToaster, "show").mockImplementation(rs.fn());
            restoreWithNewLocations();

            await appStore.loadWorkspace("cubes");
            await expect(appStore.writeBackRepointedLocations()).resolves.toBe(false);

            expect(setWorkspace).not.toHaveBeenCalled();
            expect(appStore.workspaceWriteBack).toBe("outdated");
            expect(toaster).toHaveBeenCalledWith(expect.objectContaining({message: 'Workspace "cubes" was saved by an earlier version. Save the workspace to keep the new locations in it'}));
        });

        test("does not change the report of a later restore when an earlier write ends", async () => {
            const stored$ = deferred<Workspace | undefined>();
            rs.spyOn(appStore.apiService, "getWorkspace").mockResolvedValue(stored);
            rs.spyOn(appStore.apiService, "getStoredWorkspace").mockReturnValue(stored$.promise);
            rs.spyOn(appStore.apiService, "setWorkspace").mockImplementation(async (_name, written) => written);
            rs.spyOn(AppToaster, "show").mockImplementation(rs.fn());
            restoreWithNewLocations();

            await appStore.loadWorkspace("cubes");
            const writing = appStore.writeBackRepointedLocations();
            await appStore.loadWorkspace("cubes");
            const laterReport = appStore.workspaceRestoreReport;
            stored$.resolve(stored);
            await writing;

            expect(appStore.workspaceRestoreReport).toBe(laterReport);
            expect(appStore.workspaceWriteBack).toBe("none");
        });

        test("ends a file pick that is still open when the restore is cancelled", async () => {
            let notifyStarted!: () => void;
            const started = new Promise<void>(resolve => (notifyStarted = resolve));
            rs.spyOn(appStore.apiService, "getWorkspace").mockResolvedValue(stored);
            const pick = deferred<void>();
            rs.spyOn(WorkspaceRestorer.prototype, "restore").mockImplementation(function* () {
                notifyStarted();
                yield pick.promise;
                return [];
            });
            rs.spyOn(WorkspaceRestorer, "clearSession").mockImplementation(rs.fn());
            rs.spyOn(AppToaster, "show").mockImplementation(rs.fn());
            const resolvePick = rs.fn();

            const load = appStore.loadWorkspace("cubes");
            await started;
            // The user is choosing a file for the restore.
            runInAction(() => (appStore.fileBrowserStore.filePick = {mode: BrowserMode.File, resolve: resolvePick}));
            appStore.cancelLoadingWorkspace();
            pick.resolve();
            await load;

            expect(resolvePick).toHaveBeenCalledWith(undefined);
            expect(appStore.fileBrowserStore.filePick).toBeUndefined();
        });

        test("lets the user try again when the workspace could not be written", async () => {
            rs.spyOn(appStore.apiService, "getWorkspace").mockResolvedValue(stored);
            rs.spyOn(appStore.apiService, "setWorkspace").mockResolvedValue(undefined);
            const toaster = rs.spyOn(AppToaster, "show").mockImplementation(rs.fn());
            restoreWithNewLocations();

            await appStore.loadWorkspace("cubes");
            await expect(appStore.writeBackRepointedLocations()).resolves.toBe(false);

            expect(appStore.workspaceWriteBack).toBe("none");
            expect(toaster).toHaveBeenCalledWith(expect.objectContaining({message: 'Could not save the new locations in workspace "cubes"', intent: "danger"}));
        });
    });
});

describe("AppStore load error alerts", () => {
    const appStore = AppStore.Instance;

    beforeEach(() => {
        appStore.alertStore.dismissAlert();
    });

    afterEach(() => {
        rs.restoreAllMocks();
        appStore.alertStore.dismissAlert();
        runInAction(() => {
            appStore.isLoadingWorkspace = false;
        });
    });

    test("shows no alert for a file that a cancelled restore was still opening", async () => {
        const ack = deferred<never>();
        rs.spyOn(console, "error").mockImplementation(rs.fn());
        rs.spyOn(appStore.backendService, "loadFile").mockReturnValue(ack.promise);
        runInAction(() => {
            appStore.isLoadingWorkspace = true;
        });

        const load = appStore.loadFile("/data", "missing.fits", "", false);
        runInAction(() => {
            appStore.isLoadingWorkspace = false;
        });
        ack.reject(new Error("File /data/missing.fits does not exist"));

        await expect(load).rejects.toThrow("does not exist");
        expect(appStore.alertStore.isAlertVisible ? appStore.alertStore.alertText : undefined).toBeUndefined();
    });

    test("shows the alert for a file that the user opens", async () => {
        rs.spyOn(console, "error").mockImplementation(rs.fn());
        rs.spyOn(appStore.backendService, "loadFile").mockRejectedValue(new Error("File /data/missing.fits does not exist"));

        await expect(appStore.loadFile("/data", "missing.fits", "", false)).rejects.toThrow("does not exist");
        expect(appStore.alertStore.isAlertVisible).toBe(true);
        expect(appStore.alertStore.alertText).toContain("Error loading file");
    });
});

describe("AppStore.loadDefaultFiles", () => {
    const appStore = AppStore.Instance;
    const preferences = appStore.preferenceStore.preferences;
    const workspace = {workspaceVersion: 2, frontendVersion: 0, name: "cubes", description: "cubes"} as Workspace;

    /** Starts CARTA with `search` in the URL, and the cursor-frozen and spectral matching preferences set. */
    function startWith(search: string) {
        window.history.pushState({}, "", `/${search}`);
        runInAction(() => {
            preferences.set(PreferenceKeys.GLOBAL_CURSOR_POSITION, CursorPosition.FIXED);
            preferences.set(PreferenceKeys.GLOBAL_SPECTRAL_MATCHING_TYPE, SpectralType.FREQ);
        });
        appStore.setCursorFrozen(false);
        appStore.setSpectralMatchingType(SpectralType.VRAD);
        rs.spyOn(AppToaster, "show").mockImplementation(rs.fn());
        rs.spyOn(console, "error").mockImplementation(rs.fn());
    }

    const session = () => [appStore.isCursorFrozen, appStore.spectralMatchingType];

    afterEach(() => {
        rs.restoreAllMocks();
        window.history.pushState({}, "", "/");
        runInAction(() => {
            preferences.delete(PreferenceKeys.GLOBAL_CURSOR_POSITION);
            preferences.delete(PreferenceKeys.GLOBAL_SPECTRAL_MATCHING_TYPE);
            appStore.activeWorkspace = undefined;
            appStore.isLoadingWorkspace = false;
            appStore.workspaceRestoreReport = undefined;
        });
    });

    test("applies the preferences after the files of the URL open, without a workspace", async () => {
        startWith("?file=cube.fits");
        let isFrozenDuringLoad: boolean | undefined;
        rs.spyOn(appStore.backendService, "loadFile").mockImplementation(() => {
            isFrozenDuringLoad = appStore.isCursorFrozen;
            return Promise.reject(new Error("no backend"));
        });

        await appStore.loadDefaultFiles();

        expect(isFrozenDuringLoad).toBe(false);
        expect(session()).toEqual([true, SpectralType.FREQ]);
    });

    test("keeps the values that a workspace in the URL restored", async () => {
        startWith("?workspace=cubes");
        rs.spyOn(appStore.apiService, "getWorkspace").mockResolvedValue(workspace);
        rs.spyOn(WorkspaceRestorer.prototype, "restore").mockImplementation(function* () {
            appStore.setCursorFrozen(false);
            appStore.setSpectralMatchingType(SpectralType.VOPT);
            return [];
        });

        await appStore.loadDefaultFiles();

        expect(session()).toEqual([false, SpectralType.VOPT]);
    });

    test("applies the preferences when the workspace in the URL fails", async () => {
        startWith("?workspace=cubes");
        rs.spyOn(appStore.apiService, "getWorkspace").mockResolvedValue(workspace);
        rs.spyOn(WorkspaceRestorer.prototype, "restore").mockImplementation(function* () {
            appStore.setCursorFrozen(false);
            appStore.setSpectralMatchingType(SpectralType.VOPT);
            throw new Error("restore failed");
        });

        await appStore.loadDefaultFiles();

        expect(session()).toEqual([true, SpectralType.FREQ]);
    });

    test("leaves the values to a workspace that the user opens while the workspace in the URL is read", async () => {
        startWith("?workspace=cubes");
        const read = deferred<Workspace>();
        rs.spyOn(appStore.apiService, "getWorkspace").mockImplementation((name: string) => (name === "cubes" ? read.promise : Promise.resolve({...workspace, name})));
        rs.spyOn(WorkspaceRestorer.prototype, "restore").mockImplementation(function* () {
            appStore.setCursorFrozen(false);
            appStore.setSpectralMatchingType(SpectralType.VOPT);
            return [];
        });

        const start = appStore.loadDefaultFiles();
        await appStore.loadWorkspace("other");
        read.resolve(workspace);
        await start;

        expect(session()).toEqual([false, SpectralType.VOPT]);
    });

    test("leaves the values to a workspace that the user opened, while that workspace is still being read", async () => {
        startWith("?workspace=cubes");
        const read = deferred<Workspace>();
        const otherRead = deferred<Workspace>();
        rs.spyOn(appStore.apiService, "getWorkspace").mockImplementation((name: string) => (name === "cubes" ? read.promise : otherRead.promise));
        rs.spyOn(WorkspaceRestorer.prototype, "restore").mockImplementation(function* () {
            appStore.setCursorFrozen(false);
            appStore.setSpectralMatchingType(SpectralType.VOPT);
            return [];
        });

        const start = appStore.loadDefaultFiles();
        const otherLoad = appStore.loadWorkspace("other");
        read.resolve(workspace);
        await start;
        // The workspace in the URL was superseded, and the other one has not restored anything yet.
        const valuesWhileOtherLoads = session();
        otherRead.resolve({...workspace, name: "other"});
        await otherLoad;

        expect(valuesWhileOtherLoads).toEqual([false, SpectralType.VRAD]);
        expect(session()).toEqual([false, SpectralType.VOPT]);
    });

    test("applies the preferences when the user cancels the workspace in the URL", async () => {
        startWith("?workspace=cubes");
        const read = deferred<Workspace>();
        rs.spyOn(appStore.apiService, "getWorkspace").mockReturnValue(read.promise);

        const start = appStore.loadDefaultFiles();
        appStore.cancelLoadingWorkspace();
        read.resolve(workspace);
        await start;

        expect(session()).toEqual([true, SpectralType.FREQ]);
    });
});

describe("AppStore.loadDefaultFiles with an autosaved session", () => {
    const appStore = AppStore.Instance;
    const autosaved = (overrides: Partial<AutosavedSession> = {}, name?: string): AutosavedSession => ({
        savedAt: 0,
        pageId: "1",
        address: "",
        server: JSON.stringify([window.location.origin, window.location.pathname, "", ""]),
        workspace: {workspaceVersion: 2, frontendVersion: 0, name} as Workspace,
        ...overrides
    });
    let loadFile: ReturnType<typeof mockLoadFile>;

    const mockLoadFile = () => rs.spyOn(appStore.backendService, "loadFile").mockRejectedValue(new Error("no backend"));
    const mockFind = (session?: AutosavedSession) => rs.spyOn(SessionAutosave.prototype, "find").mockResolvedValue(session);
    const mockRestore = (issues: unknown[] = []) =>
        rs.spyOn(WorkspaceRestorer.prototype, "restore").mockImplementation(function* () {
            return issues;
        } as never);
    const setConnection = (status: ConnectionStatus) => runInAction(() => (appStore.backendService.connectionStatus = status));

    beforeEach(() => {
        window.history.pushState({}, "", "/?file=cube.fits");
        (appStore as any).hasCheckedAutosavedSession = false;
        setConnection(ConnectionStatus.ACTIVE);
        rs.spyOn(AppToaster, "show").mockImplementation(rs.fn());
        rs.spyOn(console, "error").mockImplementation(rs.fn());
        loadFile = mockLoadFile();
    });

    afterEach(() => {
        rs.restoreAllMocks();
        window.history.pushState({}, "", "/");
        appStore.alertStore.dismissAlert();
        setConnection(ConnectionStatus.CLOSED);
        appStore.alertStore.dismissAlert();
        runInAction(() => {
            appStore.activeWorkspace = undefined;
            appStore.workspaceRestoreReport = undefined;
        });
    });

    test("restores the session without asking, instead of opening the files of the URL, and only once", async () => {
        mockFind(autosaved());
        const begin = rs.spyOn(SessionAutosave.prototype, "beginRestore");
        const finish = rs.spyOn(SessionAutosave.prototype, "finishRestore");
        const restore = mockRestore([{kind: WorkspaceItemKind.Image, subject: "cube.fits", message: "Could not open the image"}]);

        await appStore.loadDefaultFiles();
        expect(restore).toHaveBeenCalledTimes(1);
        expect([begin.mock.calls.length, finish.mock.calls.length]).toEqual([1, 1]);
        expect(loadFile).not.toHaveBeenCalled();
        // The session is not a stored workspace, so nothing can be shared or written back.
        expect(appStore.activeWorkspace).toBeUndefined();
        expect(appStore.workspaceRestoreReport?.storedName).toBeUndefined();

        await appStore.loadDefaultFiles();
        expect(restore).toHaveBeenCalledTimes(1);
        expect(loadFile).toHaveBeenCalledTimes(1);
    });

    test("keeps the workspace that was open", async () => {
        mockFind(autosaved({}, "survey"));
        mockRestore();

        await appStore.loadDefaultFiles();
        expect(appStore.activeWorkspace?.name).toBe("survey");
    });

    test("opens the files of the URL when there is no session, no connection, or the restore fails", async () => {
        const find = mockFind(undefined);
        const finish = rs.spyOn(SessionAutosave.prototype, "finishRestore");
        await appStore.loadDefaultFiles();
        expect(loadFile).toHaveBeenCalledTimes(1);

        (appStore as any).hasCheckedAutosavedSession = false;
        find.mockClear();
        setConnection(ConnectionStatus.PENDING);
        await appStore.loadDefaultFiles();
        expect(find).not.toHaveBeenCalled();
        expect(loadFile).toHaveBeenCalledTimes(2);

        setConnection(ConnectionStatus.ACTIVE);
        find.mockResolvedValue(autosaved());
        mockRestore().mockImplementation(() => {
            throw new Error("broken");
        });
        await appStore.loadDefaultFiles();
        expect(loadFile).toHaveBeenCalledTimes(3);
        expect(finish).not.toHaveBeenCalled();
        expect(AppToaster.show).toHaveBeenCalledWith(expect.objectContaining({message: "Could not restore the previous session"}));
    });

    test.each([true, false])("asks first when the last restore did not finish, and the user answers %s", async shouldRestore => {
        mockFind(autosaved({isRestoring: true}));
        const discard = rs.spyOn(SessionAutosave.prototype, "discard");
        const restore = mockRestore();

        const loading = appStore.loadDefaultFiles();
        await rs.waitFor(() => expect(appStore.alertStore.interactiveAlertText).toContain("was not restored completely"));
        expect(restore).not.toHaveBeenCalled();
        appStore.alertStore.handleInteractiveAlertClosed(shouldRestore);
        await loading;

        expect(restore).toHaveBeenCalledTimes(shouldRestore ? 1 : 0);
        expect(discard).toHaveBeenCalledTimes(shouldRestore ? 0 : 1);
        expect(loadFile).toHaveBeenCalledTimes(shouldRestore ? 0 : 1);
    });
});
