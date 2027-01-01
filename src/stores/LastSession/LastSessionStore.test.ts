import {observable, runInAction} from "mobx";

import {AppToaster} from "components/Shared";
import {LastSessionMode} from "enums";
import {type AppStore, PreferenceStore} from "stores";
import {WorkspaceSnapshotter} from "stores/Workspace/WorkspaceSnapshotter";

import {LastSessionStore} from "./LastSessionStore";
import type {SavedSession, SavedSessions} from "./SavedSessions";
import {SessionPeers} from "./SessionPeers";

const SESSION: SavedSession = {id: "old", owner: "", time: 2, images: ["a.fits"], numRegions: 0, workspace: {files: []} as any};

const FRAME = {filename: "b.fits", regionSet: {regions: []}};

/** Keeps the sessions in memory, as the browser does for all windows. */
class FakeSessions {
    readonly map = new Map<string, SavedSession>();

    constructor(...sessions: SavedSession[]) {
        sessions.forEach(session => this.map.set(session.id, {...session}));
    }

    list = async (owner: string) =>
        [...this.map.values()]
            .filter(session => session.owner === owner)
            .map(session => ({...session}))
            .sort((a, b) => b.time - a.time);
    put = async (session: SavedSession) => void this.map.set(session.id, session);
    remove = async (id: string) => void this.map.delete(id);
    update = async (id: string, change: (session: SavedSession) => boolean) => {
        const session = this.map.get(id);
        return !!session && change(session);
    };
}

function makeStore(
    sessions: FakeSessions,
    {
        mode = LastSessionMode.Ask,
        open = [],
        previousId = null,
        isBrowserReload = false,
        namedId,
        issues = [],
        filesId = ""
    }: {filesId?: string; namedId?: string; mode?: LastSessionMode; open?: string[]; previousId?: string | null; isBrowserReload?: boolean; issues?: any[]} = {}
) {
    const appStore = {
        apiService: {accessToken: undefined},
        backendService: {filesId},
        preferenceStore: {lastSessionMode: mode, setPreference: rs.fn()},
        restoreSavedSession: rs.fn(async () => true),
        lastWorkspaceLoad: {report: {issues}},
        frames: observable.array<unknown>([], {deep: false}),
        isCursorFrozen: false,
        isFileLoading: false,
        isLoadingWorkspace: false,
        scripting: {connection: {isShown: false}}
    };
    const peers = {findOpen: async () => new Set(open), watch: rs.fn()} as unknown as SessionPeers;
    return {appStore, store: new LastSessionStore(appStore as unknown as AppStore, sessions as unknown as SavedSessions, peers, {previousId, isBrowserReload, namedId})};
}

describe("LastSessionStore", () => {
    // The stores import each other, so load them in their usual order.
    beforeAll(() => void PreferenceStore.Instance);

    let showToast: any;
    beforeEach(() => {
        showToast = rs.spyOn(AppToaster, "show").mockImplementation(async () => {});
    });
    afterEach(() => rs.restoreAllMocks());

    test("asks in a new window, and restores what the user chooses", async () => {
        const {appStore, store} = makeStore(new FakeSessions(SESSION, {...SESSION, id: "older", time: 1}));
        const started = store.start(false);
        await rs.waitFor(() => expect(store.offeredSessions.map(({id}) => id)).toEqual(["old", "older"]));
        store.answerOffer(store.offeredSessions[1], true);
        expect(await started).toBe(true);
        expect(appStore.restoreSavedSession).toHaveBeenCalledTimes(1);
        expect(appStore.preferenceStore.setPreference).toHaveBeenCalledWith("lastSession", LastSessionMode.Always);
        expect(store.offeredSessions).toEqual([]);
    });

    test("starts empty after Start new, and the menu still has the session", async () => {
        const sessions = new FakeSessions(SESSION);
        const {appStore, store} = makeStore(sessions);
        const started = store.start(false);
        await rs.waitFor(() => expect(store.offeredSessions).toHaveLength(1));
        store.answerOffer(undefined, false);
        expect(await started).toBe(false);
        expect(appStore.restoreSavedSession).not.toHaveBeenCalled();
        expect(appStore.preferenceStore.setPreference).not.toHaveBeenCalled();
        await store.loadRecentSessions();
        expect(store.recentSessions.map(({id}) => id)).toEqual(["old"]);

        // The next start does not offer it again.
        const next = makeStore(sessions);
        expect(await next.store.start(false)).toBe(false);
        expect(next.store.offeredSessions).toEqual([]);
    });

    test("closes the question when a script opens an image, and leaves the image", async () => {
        const {appStore, store} = makeStore(new FakeSessions(SESSION));
        const started = store.start(false);
        await rs.waitFor(() => expect(store.offeredSessions).toHaveLength(1));
        runInAction(() => appStore.frames.push(FRAME));
        expect(await started).toBe(false);
        expect(store.offeredSessions).toEqual([]);
        expect(appStore.restoreSavedSession).not.toHaveBeenCalled();
        await store.loadRecentSessions();
        expect(store.recentSessions.map(({id}) => id)).toEqual(["old"]);
    });

    test("does not replace the image that a script opened during the start", async () => {
        const {appStore, store} = makeStore(new FakeSessions(SESSION), {mode: LastSessionMode.Always});
        const started = store.start(false);
        runInAction(() => appStore.frames.push(FRAME));
        expect(await started).toBe(false);
        expect(appStore.restoreSavedSession).not.toHaveBeenCalled();
    });

    test.each([
        ["a tab that the browser had unloaded", {previousId: "old", isBrowserReload: true}],
        ["the session that the address names", {namedId: "old"}],
        ["the last session", {mode: LastSessionMode.Always}]
    ])("does not replace an image that a script opens while %s is prepared", async (_name, options) => {
        const sessions = new FakeSessions(SESSION);
        const {appStore, store} = makeStore(sessions, options);
        const {update} = sessions;
        // The last step before the restore is the claim.
        sessions.update = async (id, change) => {
            const isDone = await update(id, change);
            runInAction(() => appStore.frames.push(FRAME));
            return isDone;
        };
        const started = store.start(false);
        await rs.waitFor(() => expect(appStore.frames.length).toBeGreaterThan(0));
        expect(await started).toBe(false);
        expect(appStore.restoreSavedSession).not.toHaveBeenCalled();
        // The user can still take the session instead.
        expect(sessions.map.get("old")?.claimedBy).toBeUndefined();
        expect(showToast).toHaveBeenCalledTimes(1);
        await store.restorePrevious();
        expect(appStore.restoreSavedSession).toHaveBeenCalledTimes(1);
    });

    test.each([LastSessionMode.Always, LastSessionMode.Ask, LastSessionMode.Never])("opens no other session when the one of the address is gone, and says so (%s)", async mode => {
        const {appStore, store} = makeStore(new FakeSessions(SESSION), {mode, namedId: "gone"});
        expect(await store.start(false)).toBe(false);
        expect(appStore.restoreSavedSession).not.toHaveBeenCalled();
        expect(store.offeredSessions).toEqual([]);
        expect(showToast.mock.calls).toEqual([[expect.objectContaining({message: "The session cannot be opened. It is open in another window, or it does not exist any more."})]]);
    });

    test("does not take an old copy for a new one when the browser has no room, and tells the user once", async () => {
        const sessions = new FakeSessions();
        const {appStore, store} = makeStore(sessions);
        const put = rs.fn(async (copy: SavedSession) => void sessions.map.set(copy.id, copy));
        Object.assign(sessions, {put});
        let time = 0;
        rs.spyOn(store as any, "takeCopy").mockImplementation(() => (appStore.frames.length ? {...SESSION, id: "mine", time: ++time} : null));
        await store.start(false);
        runInAction(() => appStore.frames.push(FRAME));
        const id = await store.saveBeforeClose(false);
        expect(id).toBeTruthy();

        put.mockRejectedValue(new DOMException("full", "QuotaExceededError"));
        rs.spyOn(console, "warn").mockImplementation(() => {});
        expect([await store.saveBeforeClose(false), await store.saveBeforeClose(false)]).toEqual([undefined, undefined]);
        expect(showToast.mock.calls).toEqual([[expect.objectContaining({message: expect.stringContaining("The browser could not keep a copy of this session.")})]]);

        put.mockResolvedValue(undefined);
        expect(await store.saveBeforeClose(false)).toBe(id);
    });

    test("only shows a notice after the user loads the page again", async () => {
        const {appStore, store} = makeStore(new FakeSessions(SESSION), {mode: LastSessionMode.Always, previousId: "old"});
        expect(await store.start(false)).toBe(false);
        expect(appStore.restoreSavedSession).not.toHaveBeenCalled();
        expect(showToast).toHaveBeenCalledWith(expect.objectContaining({action: expect.objectContaining({text: "Restore"})}));
    });

    test("shows no notice to a user who never wants a session back", async () => {
        const {store} = makeStore(new FakeSessions(SESSION), {mode: LastSessionMode.Never, previousId: "old"});
        expect(await store.start(false)).toBe(false);
        expect(showToast).not.toHaveBeenCalled();
        await store.loadRecentSessions();
        expect(store.recentSessions.map(({id}) => id)).toEqual(["old"]);
    });

    test("restores a tab that the browser had unloaded, also if other windows took it for closed", async () => {
        const {appStore, store} = makeStore(new FakeSessions({...SESSION, isClosed: true}), {previousId: "old", isBrowserReload: true});
        expect(await store.start(false)).toBe(true);
        expect(appStore.restoreSavedSession).toHaveBeenCalledTimes(1);
        expect(showToast).not.toHaveBeenCalled();
    });

    test("gives each window that opens at the same time another session", async () => {
        const sessions = new FakeSessions(SESSION, {...SESSION, id: "older", time: 1});
        const [first, second] = [makeStore(sessions, {mode: LastSessionMode.Always}), makeStore(sessions, {mode: LastSessionMode.Always})];
        await Promise.all([first.store.start(false), second.store.start(false)]);
        expect(first.appStore.restoreSavedSession).toHaveBeenCalledTimes(1);
        expect(second.appStore.restoreSavedSession).toHaveBeenCalledTimes(1);
        expect(new Set([...sessions.map.values()].map(({claimedBy}) => claimedBy)).size).toBe(2);
    });

    test("gives a window of the desktop app the session that it had, and an empty window none", async () => {
        const sessions = new FakeSessions(SESSION, {...SESSION, id: "older", time: 1});
        const empty = makeStore(sessions, {mode: LastSessionMode.Always, namedId: ""});
        expect(await empty.store.start(false)).toBe(false);
        expect(empty.appStore.restoreSavedSession).not.toHaveBeenCalled();
        await makeStore(sessions, {mode: LastSessionMode.Always, namedId: "older"}).store.start(false);
        expect([...sessions.map.values()].filter(({claimedBy}) => claimedBy).map(({id}) => id)).toEqual(["older"]);
    });

    test("opens a session of the menu here only if the window is empty", async () => {
        const sessions = new FakeSessions({...SESSION, isClosed: true, shouldAsk: true});
        const openWindow = rs.spyOn(window, "open").mockReturnValue(null);
        const {appStore, store} = makeStore(sessions, {mode: LastSessionMode.Never});
        await store.start(false);
        await store.loadRecentSessions();
        await store.reopen(store.recentSessions[0]);
        expect(appStore.restoreSavedSession).toHaveBeenCalledTimes(1);

        runInAction(() => appStore.frames.push(FRAME));
        await store.reopen(SESSION);
        expect(appStore.restoreSavedSession).toHaveBeenCalledTimes(1);
        // The new window does not ask about it.
        expect(sessions.map.get("old")).toMatchObject({shouldAsk: false});
        expect(openWindow).toHaveBeenCalledWith(expect.stringContaining("lastSession=old"), "_blank");
        expect(showToast).toHaveBeenCalledTimes(1);
    });

    test("restores the session that the address names, also one that the user closed", async () => {
        const {appStore, store} = makeStore(new FakeSessions(SESSION, {...SESSION, id: "closed", isClosed: true}), {mode: LastSessionMode.Never, namedId: "closed"});
        expect(await store.start(false)).toBe(true);
        expect(appStore.restoreSavedSession).toHaveBeenCalledTimes(1);
    });

    test("does not say that a window is empty before it has looked for the last session", async () => {
        const {store} = makeStore(new FakeSessions());
        expect(await store.saveBeforeClose(false)).toBeUndefined();
        await store.start(false);
        expect(await store.saveBeforeClose(false)).toBe("");
    });

    test.each([
        ["did not finish", {claimedBy: "crashed"}, {}],
        ["ended the program, or did not bring everything back", {shouldAsk: true}, {}],
        ["ended the window of the desktop app that had it", {shouldAsk: true}, {namedId: "old"}]
    ])("asks about a session whose last restore %s", async (_name, state, options) => {
        const {appStore, store} = makeStore(new FakeSessions({...SESSION, ...state}), {mode: LastSessionMode.Always, ...options});
        const started = store.start(false);
        await rs.waitFor(() => expect(store.offeredSessions).toHaveLength(1));
        expect(appStore.restoreSavedSession).not.toHaveBeenCalled();
        store.answerOffer(undefined, false);
        await started;
    });

    test.each([
        ["the address names a file", {}, true, SESSION],
        ["the user does not want it", {mode: LastSessionMode.Never}, false, SESSION],
        ["another window still shows it", {open: ["old"]}, false, SESSION],
        ["another window has just restored it", {open: ["other"]}, false, {...SESSION, claimedBy: "other"}],
        ["the user closed its window", {}, false, {...SESSION, isClosed: true}],
        ["it belongs to another user", {}, false, {...SESSION, owner: "somebody"}],
        ["it is of a server with other files", {filesId: "here"}, false, {...SESSION, filesId: "there"}]
    ])("does not offer a session if %s", async (_, options, hasTarget, session) => {
        const {appStore, store} = makeStore(new FakeSessions(session), options);
        expect(await store.start(hasTarget)).toBe(false);
        expect(store.offeredSessions).toEqual([]);
        expect(appStore.restoreSavedSession).not.toHaveBeenCalled();
    });

    test("keeps the copy if something could not be restored", async () => {
        const sessions = new FakeSessions(SESSION);
        const {store} = makeStore(sessions, {mode: LastSessionMode.Always, issues: [{message: "a.fits is missing"}]});
        await store.start(false);
        await store.loadRecentSessions();
        expect(store.recentSessions.map(({id}) => id)).toEqual(["old"]);
        expect(sessions.map.get("old")?.claimedBy).toBeUndefined();
        expect(sessions.map.get("old")?.shouldAsk).toBe(true);
    });

    test("keeps a session of a server with other files in the menu, which can open it", async () => {
        const sessions = new FakeSessions({...SESSION, filesId: "there"});
        const {store} = makeStore(sessions, {filesId: "here", mode: LastSessionMode.Always});
        expect(await store.start(false)).toBe(false);
        await store.loadRecentSessions();
        expect(store.recentSessions.map(({id}) => id)).toEqual(["old"]);

        // The menu opens a new window, whose address names the session.
        const named = makeStore(sessions, {filesId: "here", namedId: "old"});
        expect(await named.store.start(false)).toBe(true);
        expect(named.appStore.restoreSavedSession).toHaveBeenCalledTimes(1);
    });

    test("offers a session on a server with the same files, or if one of them did not tell which it has", async () => {
        for (const [filesId, savedId] of [
            ["here", "here"],
            ["here", undefined],
            ["", "here"]
        ]) {
            const {appStore, store} = makeStore(new FakeSessions({...SESSION, filesId: savedId}), {mode: LastSessionMode.Always, filesId});
            expect(await store.start(false)).toBe(true);
            expect(appStore.restoreSavedSession).toHaveBeenCalledTimes(1);
        }
    });

    describe("with copies of its own", () => {
        beforeEach(() => void rs.useFakeTimers());
        afterEach(() => void rs.useRealTimers());

        async function makeRestored(issues: object[] = []) {
            const sessions = new FakeSessions(SESSION);
            const puts: ((value?: unknown) => void)[] = [];
            Object.assign(sessions, {put: (copy: SavedSession) => new Promise<void>(resolve => puts.push(() => resolve(void sessions.map.set(copy.id, copy))))});
            const made = makeStore(sessions, {mode: LastSessionMode.Always, issues, filesId: "here"});
            const capture = rs.spyOn(WorkspaceSnapshotter.prototype, "capture").mockReturnValue({workspace: {files: []}, issues: [{message: "no script"}]} as any);
            made.appStore.restoreSavedSession.mockImplementation(async () => {
                runInAction(() => made.appStore.frames.push({filename: "a.fits", regionSet: {regions: []}}));
                return true;
            });
            await made.store.start(false);
            const finishPut = async () => {
                puts.shift()!();
                await rs.advanceTimersByTimeAsync(0);
            };
            const own = () => [...sessions.map.values()].find(({id}) => id !== "old");
            return {...made, sessions, puts, capture, finishPut, own};
        }

        test("asks at the next start until the restored session has run for a while", async () => {
            const {finishPut, own, puts, store} = await makeRestored();
            await finishPut();
            expect(own()).toMatchObject({shouldAsk: true, filesId: "here", issues: [{message: "no script"}]});
            await rs.advanceTimersByTimeAsync(60000);
            expect(puts).toHaveLength(1);
            await finishPut();
            expect(own()).toMatchObject({shouldAsk: false});
            store.saveBeforeClose(false);
        });

        test("does not ask when the user closed the window soon after the restore", async () => {
            const {finishPut, own, capture} = await makeRestored();
            await finishPut();
            // The cursor is saved only when the user leaves.
            expect(capture).toHaveBeenLastCalledWith(false);
            rs.spyOn(document, "visibilityState", "get").mockReturnValue("hidden");
            document.dispatchEvent(new Event("visibilitychange"));
            await finishPut();
            expect(own()).toMatchObject({shouldAsk: false});
            expect(capture).toHaveBeenLastCalledWith(true);
        });

        test("saves the last copy after one that is being saved", async () => {
            const {appStore, finishPut, own} = await makeRestored();
            runInAction(() => appStore.frames.push({filename: "b.fits", regionSet: {regions: []}}));
            rs.spyOn(document, "visibilityState", "get").mockReturnValue("hidden");
            document.dispatchEvent(new Event("visibilitychange"));
            await finishPut();
            await finishPut();
            expect(own()?.images).toEqual(["a.fits", "b.fits"]);
        });

        test("replaces the old copy only if nothing but a note is in the report", async () => {
            const noted = await makeRestored([{message: "The file has changed", isNote: true}]);
            await noted.finishPut();
            expect(noted.sessions.map.has("old")).toBe(false);
            const missing = await makeRestored([{message: "a.fits is missing"}]);
            await missing.finishPut();
            expect(missing.sessions.map.get("old")).toMatchObject({shouldAsk: true});
        });
    });
});

describe("The wait for the other windows", () => {
    beforeEach(() => {
        rs.useFakeTimers();
        rs.spyOn(AppToaster, "show").mockImplementation(() => "");
    });
    afterEach(() => {
        rs.useRealTimers();
        rs.restoreAllMocks();
    });

    /** A store that really waits for the answers of other windows. */
    function makeWaiting(sessions: FakeSessions) {
        const {appStore} = makeStore(sessions, {mode: LastSessionMode.Never});
        const peers = new SessionPeers("1", {postMessage: rs.fn(), close: rs.fn(), onmessage: null});
        return new LastSessionStore(appStore as unknown as AppStore, sessions as unknown as SavedSessions, peers, {previousId: null, isBrowserReload: false});
    }

    test("is left out without a saved session", async () => {
        const onStarted = rs.fn();
        makeWaiting(new FakeSessions()).start(false).then(onStarted);
        await rs.advanceTimersByTimeAsync(0);
        expect(onStarted).toHaveBeenCalledWith(false);
    });

    test("runs while CARTA connects", async () => {
        const sessions = new FakeSessions(SESSION);
        const list = rs.spyOn(sessions, "list");
        const store = makeWaiting(sessions);
        store.prepare();
        await rs.advanceTimersByTimeAsync(300);
        const onStarted = rs.fn();
        store.start(false).then(onStarted);
        await rs.advanceTimersByTimeAsync(99);
        expect(onStarted).not.toHaveBeenCalled();
        await rs.advanceTimersByTimeAsync(1);
        expect(onStarted).toHaveBeenCalledWith(false);
        expect(list).toHaveBeenCalledTimes(1);

        // The menu looks again.
        store.loadRecentSessions();
        expect(list).toHaveBeenCalledTimes(2);
    });
});

describe("SessionPeers", () => {
    beforeEach(() => void rs.useFakeTimers());
    afterEach(() => void rs.useRealTimers());

    test("notices a window that closes while another one stays open", async () => {
        const channels = new Set<any>();
        const makeChannel = () => {
            const channel: any = {onmessage: null, postMessage: (data: unknown) => channels.forEach(other => other !== channel && other.onmessage?.({data})), close: () => channels.delete(channel)};
            channels.add(channel);
            return channel;
        };
        const [first, second] = [new SessionPeers("1", makeChannel()), new SessionPeers("2", makeChannel())];
        const onClosed = rs.fn();
        first.watch(onClosed);
        await rs.advanceTimersByTimeAsync(11000);
        expect(onClosed).not.toHaveBeenCalled();
        second.dispose();
        await rs.advanceTimersByTimeAsync(16000);
        expect(onClosed.mock.calls).toEqual([["2"]]);
        first.dispose();
    });

    test("gives the answers to each question that waits", async () => {
        const channel: any = {postMessage: rs.fn(), close: rs.fn()};
        const peers = new SessionPeers("1", channel);
        const first = peers.findOpen();
        channel.onmessage({data: {type: "here", from: "2", id: "1"}});
        const second = peers.findOpen();
        channel.onmessage({data: {type: "here", from: "3", id: "1"}});
        await rs.advanceTimersByTimeAsync(1000);
        expect([await first, await second]).toEqual([new Set(["2", "3"]), new Set(["3"])]);
    });
});
