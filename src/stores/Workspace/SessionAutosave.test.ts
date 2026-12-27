import {rs} from "@rstest/core";
import {runInAction} from "mobx";

import {PreferenceKeys} from "enums";
import {type Workspace} from "models";
import {AppStore, PreferenceStore, SessionAutosave, WorkspaceSnapshotter} from "stores";

// The schema has the version as text.
const WORKSPACE = {workspaceVersion: 2, frontendVersion: "6.1.0", files: [], references: {}, preferences: {[PreferenceKeys.REGION_COLOR]: "#000000"}} as unknown as Workspace;

describe("SessionAutosave", () => {
    /** What the autosave reads from the app. */
    let appStore: {frames: object[]; sessionCaptureBlocker?: string; activeWorkspace?: Workspace; logStore: {addWarning: ReturnType<typeof rs.fn>}};
    let autosave: SessionAutosave;

    const stored = () => JSON.parse(sessionStorage.getItem(SessionAutosave.STORAGE_KEY) ?? "null");
    const setVisibility = (state: DocumentVisibilityState) => {
        rs.spyOn(document, "visibilityState", "get").mockReturnValue(state);
        document.dispatchEvent(new Event("visibilitychange"));
    };

    beforeEach(() => {
        sessionStorage.clear();
        window.history.replaceState(null, "", "/?file=cube.fits&token=first");
        appStore = {frames: [{}], logStore: {addWarning: rs.fn()}};
        rs.spyOn(AppStore, "Instance", "get").mockImplementation(() => appStore as unknown as AppStore);
        rs.spyOn(WorkspaceSnapshotter.prototype, "capture").mockImplementation(() => ({workspace: {...WORKSPACE}, issues: []}));
        autosave = new SessionAutosave();
    });

    afterEach(() => {
        autosave.stop();
        rs.useRealTimers();
        rs.restoreAllMocks();
        sessionStorage.clear();
        window.history.replaceState(null, "", "/");
        runInAction(() => {
            PreferenceStore.Instance.sessionPreferences.clear();
        });
    });

    test("saves when the tab is hidden and when the page is left, and not when the tab is shown", () => {
        autosave.start();
        setVisibility("visible");
        expect(stored()).toBeNull();

        setVisibility("hidden");
        expect(SessionAutosave.read()?.workspace.workspaceVersion).toBe(2);

        sessionStorage.clear();
        window.dispatchEvent(new Event("pagehide"));
        expect(SessionAutosave.read()).toBeDefined();
    });

    test("saves at an interval, and waits longer after a slow save", () => {
        rs.useFakeTimers();
        let duration = 0;
        const capture = rs.spyOn(WorkspaceSnapshotter.prototype, "capture").mockImplementation(() => {
            rs.setSystemTime(Date.now() + duration);
            now += duration;
            return {workspace: {...WORKSPACE}, issues: []};
        });
        let now = 0;
        rs.spyOn(performance, "now").mockImplementation(() => now);
        autosave.start();
        rs.advanceTimersByTime(SessionAutosave.INTERVAL);
        expect(capture).toHaveBeenCalledTimes(1);

        duration = 1000;
        rs.advanceTimersByTime(SessionAutosave.INTERVAL);
        expect(capture).toHaveBeenCalledTimes(2);
        rs.advanceTimersByTime(99_000);
        expect(capture).toHaveBeenCalledTimes(2);
        rs.advanceTimersByTime(1000);
        expect(capture).toHaveBeenCalledTimes(3);
    });

    test("keeps the last copy while the session cannot be captured", () => {
        autosave.save();
        const before = stored();
        appStore.sessionCaptureBlocker = "An animation is playing";
        rs.spyOn(WorkspaceSnapshotter.prototype, "capture").mockReturnValue({workspace: {...WORKSPACE, description: "later"}, issues: []});
        autosave.save();
        expect(stored()).toEqual(before);
    });

    test("removes the copy after the user closes the images, but not before this page has had any", () => {
        autosave.save();
        const nextPage = new SessionAutosave();
        appStore.frames = [];
        nextPage.save();
        expect(stored()).not.toBeNull();

        autosave.save();
        expect(stored()).toBeNull();
    });

    test("gives the copy back at the same address with another token, and not at another address", () => {
        autosave.save();
        expect(JSON.stringify(stored())).not.toContain("first");
        window.history.replaceState(null, "", "/?file=cube.fits&token=second");
        expect(SessionAutosave.read()).toBeDefined();
        window.history.replaceState(null, "", "/?file=other.fits&token=second");
        expect(SessionAutosave.read()).toBeUndefined();
    });

    test("ignores a copy that is damaged or is not a valid workspace", () => {
        rs.spyOn(console, "error").mockImplementation(rs.fn());
        autosave.save();
        const copy = stored();
        sessionStorage.setItem(SessionAutosave.STORAGE_KEY, JSON.stringify({...copy, workspace: {...copy.workspace, files: "none"}}));
        expect(SessionAutosave.read()).toBeUndefined();
        sessionStorage.setItem(SessionAutosave.STORAGE_KEY, "{");
        expect(SessionAutosave.read()).toBeUndefined();
    });

    test("keeps the name of the open workspace, and the preferences only when they are from a workspace", () => {
        autosave.save();
        expect(stored().workspace.preferences).toBeUndefined();
        expect(stored().workspace.name).toBeUndefined();

        runInAction(() => {
            appStore.activeWorkspace = {...WORKSPACE, id: "5", name: "survey", editable: true};
            PreferenceStore.Instance.sessionPreferences.set(PreferenceKeys.REGION_COLOR, "#000000");
        });
        autosave.save();
        expect(stored().workspace).toMatchObject({id: "5", name: "survey", editable: true, preferences: WORKSPACE.preferences});
    });

    test("keeps the last copy and warns once when the storage is full", () => {
        rs.spyOn(console, "error").mockImplementation(rs.fn());
        autosave.save();
        const before = stored();
        rs.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
            throw new DOMException("full", "QuotaExceededError");
        });
        autosave.save();
        autosave.save();
        expect(stored()).toEqual(before);
        expect(appStore.logStore.addWarning).toHaveBeenCalledTimes(1);
    });
});
