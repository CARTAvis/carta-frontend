import {rs} from "@rstest/core";
import {runInAction} from "mobx";

import {PreferenceKeys} from "enums";
import {type Workspace} from "models";
import {ApiService} from "services";
import {AppStore, PreferenceStore, SessionAutosave, WorkspaceSnapshotter} from "stores";

// The schema has the version as text.
const WORKSPACE = {workspaceVersion: 2, frontendVersion: "6.1.0", files: [], references: {}, preferences: {[PreferenceKeys.REGION_COLOR]: "#000000"}} as unknown as Workspace;

describe("SessionAutosave", () => {
    /** What the autosave reads from the app. */
    let appStore: {frames: object[]; sessionCaptureBlocker?: string; activeWorkspace?: Workspace; logStore: {addWarning: ReturnType<typeof rs.fn>}};
    let autosave: SessionAutosave;

    const parse = (storage: Storage) => JSON.parse(storage.getItem(SessionAutosave.STORAGE_KEY) ?? "null");
    const stored = () => parse(sessionStorage);
    const last = () => parse(localStorage);
    /** Finds the session as a new page does. A new tab has no copy of its own. */
    const find = (isNewTab = false) => {
        if (isNewTab) {
            sessionStorage.clear();
        }
        return new SessionAutosave().find();
    };
    const open = (search: string) => window.history.replaceState(null, "", `/${search}`);
    const setVisibility = (state: DocumentVisibilityState) => {
        rs.spyOn(document, "visibilityState", "get").mockReturnValue(state);
        document.dispatchEvent(new Event("visibilitychange"));
    };

    beforeEach(() => {
        sessionStorage.clear();
        localStorage.clear();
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
        localStorage.clear();
        window.history.replaceState(null, "", "/");
        runInAction(() => {
            PreferenceStore.Instance.sessionPreferences.clear();
        });
    });

    test("saves when the tab is hidden and when the page is left, and not when the tab is shown", async () => {
        autosave.start();
        setVisibility("visible");
        expect(stored()).toBeNull();

        setVisibility("hidden");
        expect(stored()).not.toBeNull();
        expect(last()).toEqual(stored());

        // A tab in the background is closed. The user worked in another one last.
        sessionStorage.clear();
        localStorage.clear();
        window.dispatchEvent(new Event("pagehide"));
        expect(stored()).not.toBeNull();
        expect(last()).toBeNull();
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
        autosave.save(true);
        const before = stored();
        appStore.sessionCaptureBlocker = "An animation is playing";
        rs.spyOn(WorkspaceSnapshotter.prototype, "capture").mockReturnValue({workspace: {...WORKSPACE, description: "later"}, issues: []});
        autosave.save(true);
        expect(stored()).toEqual(before);
    });

    test("removes the copy after the user closes the images, but not before this page has had any", () => {
        autosave.save(true);
        const nextPage = new SessionAutosave();
        appStore.frames = [];
        nextPage.save(true);
        expect(stored()).not.toBeNull();

        autosave.save(true);
        expect(stored()).toBeNull();
    });

    test("finds the session of the tab at the same address with another token", async () => {
        autosave.save(false);
        expect(JSON.stringify(stored())).not.toContain("first");
        open("?file=cube.fits&token=second");
        await expect(find()).resolves.toMatchObject({workspace: {workspaceVersion: 2}});
        open("?file=other.fits&token=second");
        await expect(find()).resolves.toBeUndefined();
    });

    test.each(["?file=a.fits", "?files=a.fits,b.fits", "?folder=data", "?workspace=survey", "?key=5"])("finds the last session in a new tab, but not when the address is %s", async search => {
        autosave.save(true);
        open("?token=second");
        await expect(find(true)).resolves.toMatchObject({workspace: {workspaceVersion: 2}});
        open(search);
        await expect(find(true)).resolves.toBeUndefined();
    });

    test("finds the last session of a local backend on another port, but not of another backend", async () => {
        open("?socketUrl=ws://localhost:3002");
        autosave.save(true);
        open("?socketUrl=ws://localhost:51234");
        await expect(find(true)).resolves.toBeDefined();
        open("?socketUrl=wss://carta.example:3002");
        await expect(find(true)).resolves.toBeUndefined();
    });

    test.each([
        ["the tab", false],
        ["the last session", true]
    ])("restores the copy of %s only for the user who saved it", async (_, isNewTab) => {
        const user = rs.spyOn(ApiService.Instance, "signedInUser", "get").mockReturnValue("alice");
        open("");
        autosave.save(true);
        // Alice logs out, and Bob signs in at the same address.
        user.mockReturnValue("bob");
        await expect(find(isNewTab)).resolves.toBeUndefined();
        user.mockReturnValue(undefined);
        await expect(find()).resolves.toBeUndefined();
        user.mockReturnValue("alice");
        await expect(find()).resolves.toBeDefined();
    });

    test("keeps no copy when the user is not known, and leaves the copies from before", () => {
        const user = rs.spyOn(ApiService.Instance, "signedInUser", "get").mockReturnValue(undefined);
        autosave.save(true);
        expect([stored(), last()]).toEqual([null, null]);

        // The sign-in expires while CARTA is open.
        user.mockReturnValue("alice");
        autosave.save(true);
        const before = stored();
        user.mockReturnValue(undefined);
        autosave.save(true);
        expect([stored(), last()]).toEqual([before, before]);
    });

    test("does not find the last session while another window shows it", async () => {
        open("");
        autosave.start();
        autosave.save(true);
        // jsdom sends no storage events in the window that writes, so send them to both windows here.
        const setItem = Storage.prototype.setItem;
        rs.spyOn(Storage.prototype, "setItem").mockImplementation(function (this: Storage, key: string, newValue: string) {
            setItem.call(this, key, newValue);
            window.dispatchEvent(new StorageEvent("storage", {key, newValue}));
        });
        await expect(find(true)).resolves.toBeUndefined();

        autosave.stop();
        await expect(find(true)).resolves.toBeDefined();
    });

    test("marks a session while it is restored, and takes it over after", async () => {
        open("");
        autosave.save(true);
        const nextPage = new SessionAutosave();
        const session = (await nextPage.find())!;
        nextPage.beginRestore(session);
        await expect(find()).resolves.toMatchObject({isRestoring: true});

        nextPage.finishRestore(session);
        expect((await find())?.isRestoring).toBeUndefined();
        // The user closes the images of the restored session before the first save.
        appStore.frames = [];
        nextPage.save(true);
        expect([stored(), last()]).toEqual([null, null]);
    });

    test("does not remove the last session of another window", () => {
        autosave.save(true);
        const otherWindow = new SessionAutosave();
        otherWindow.save(true);
        appStore.frames = [];
        autosave.save(true);
        expect(last()).not.toBeNull();
    });

    test("keeps a session that is too large only in the tab", () => {
        rs.spyOn(WorkspaceSnapshotter.prototype, "capture").mockReturnValue({workspace: {...WORKSPACE, description: "x".repeat(SessionAutosave.MAX_LAST_SESSION_SIZE)}, issues: []});
        autosave.save(true);
        expect(stored()).not.toBeNull();
        expect(last()).toBeNull();
        expect(appStore.logStore.addWarning).toHaveBeenCalledTimes(1);
    });

    test("ignores a copy that is damaged or is not a valid workspace", async () => {
        rs.spyOn(console, "error").mockImplementation(rs.fn());
        autosave.save(false);
        const copy = stored();
        await expect(find()).resolves.toBeDefined();
        sessionStorage.setItem(SessionAutosave.STORAGE_KEY, JSON.stringify({...copy, workspace: {...copy.workspace, files: "none"}}));
        await expect(find()).resolves.toBeUndefined();
        sessionStorage.setItem(SessionAutosave.STORAGE_KEY, "{");
        await expect(find()).resolves.toBeUndefined();
    });

    test("keeps the name of the open workspace, and the preferences only when they are from a workspace", () => {
        autosave.save(true);
        expect(stored().workspace.preferences).toBeUndefined();
        expect(stored().workspace.name).toBeUndefined();

        runInAction(() => {
            appStore.activeWorkspace = {...WORKSPACE, id: "5", name: "survey", editable: true};
            PreferenceStore.Instance.sessionPreferences.set(PreferenceKeys.REGION_COLOR, "#000000");
        });
        autosave.save(true);
        expect(stored().workspace).toMatchObject({id: "5", name: "survey", editable: true, preferences: WORKSPACE.preferences});
    });

    test("does not save an open session under another account after a token refresh", async () => {
        const user = rs.spyOn(ApiService.Instance, "signedInUser", "get").mockReturnValue("alice");
        await autosave.find();
        user.mockReturnValue("bob");
        autosave.save(true);
        expect([stored(), last()]).toEqual([null, null]);
    });

    test("does not assign an unidentified session to a later sign-in", async () => {
        const user = rs.spyOn(ApiService.Instance, "signedInUser", "get").mockReturnValue(undefined);
        await autosave.find();
        user.mockReturnValue("bob");
        autosave.save(true);
        expect([stored(), last()]).toEqual([null, null]);
    });

    test("restores the newer local copy of this page when the tab store is full", async () => {
        rs.spyOn(console, "error").mockImplementation(rs.fn());
        autosave.save(true);
        rs.spyOn(Date, "now").mockReturnValue(stored().savedAt + 100);
        rs.spyOn(WorkspaceSnapshotter.prototype, "capture").mockReturnValue({workspace: {...WORKSPACE, description: "later"}, issues: []});
        const setItem = Storage.prototype.setItem;
        rs.spyOn(Storage.prototype, "setItem").mockImplementation(function (this: Storage, key: string, value: string) {
            if (this === sessionStorage) {
                throw new DOMException("full", "QuotaExceededError");
            }
            setItem.call(this, key, value);
        });
        autosave.save(true);
        await expect(find()).resolves.toMatchObject({workspace: {description: "later"}});
    });

    test("updates the tab copy when local storage is full", () => {
        rs.spyOn(console, "error").mockImplementation(rs.fn());
        const setItem = Storage.prototype.setItem;
        rs.spyOn(Storage.prototype, "setItem").mockImplementation(function (this: Storage, key: string, value: string) {
            if (this === localStorage) {
                throw new DOMException("full", "QuotaExceededError");
            }
            setItem.call(this, key, value);
        });
        autosave.save(true);
        expect(stored()).not.toBeNull();
        expect(last()).toBeNull();
        expect(appStore.logStore.addWarning).toHaveBeenCalledTimes(1);
    });

    test("keeps the last copy and warns once when the storage is full", () => {
        rs.spyOn(console, "error").mockImplementation(rs.fn());
        autosave.save(true);
        const before = stored();
        rs.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
            throw new DOMException("full", "QuotaExceededError");
        });
        autosave.save(true);
        autosave.save(true);
        expect(stored()).toEqual(before);
        expect(appStore.logStore.addWarning).toHaveBeenCalledTimes(1);
    });
});
