import {observable, runInAction} from "mobx";

import {AppToaster} from "components/Shared";
import {LastSessionMode} from "enums";
import {type AppStore, PreferenceStore} from "stores";

import {LastSessionStore} from "./LastSessionStore";
import type {SavedSession, SavedSessions} from "./SavedSessions";
import {SessionPeers} from "./SessionPeers";

const SESSION: SavedSession = {id: "old", owner: "", time: 2, images: ["a.fits"], numRegions: 0, workspace: {files: []} as any};

/** Keeps the sessions in memory, as the browser does for all windows. */
class FakeSessions {
    readonly map = new Map<string, SavedSession>();

    constructor(...sessions: SavedSession[]) {
        sessions.forEach(session => this.map.set(session.id, {...session}));
    }

    list = async (owner: string) => [...this.map.values()].filter(session => session.owner === owner).sort((a, b) => b.time - a.time);
    removeAll = async (owner: string) => this.map.forEach((session, id) => session.owner === owner && this.map.delete(id));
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
        issues = []
    }: {namedId?: string; mode?: LastSessionMode; open?: string[]; previousId?: string | null; isBrowserReload?: boolean; issues?: any[]} = {}
) {
    const appStore = {
        apiService: {accessToken: undefined},
        preferenceStore: {lastSessionMode: mode, setPreference: rs.fn()},
        restoreSavedSession: rs.fn(async () => true),
        lastWorkspaceLoad: {report: {issues}},
        frames: observable.array<unknown>([], {deep: false}),
        isFileLoading: false,
        isLoadingWorkspace: false,
        scripting: {connection: {isShown: false}}
    };
    const peers = {findOpen: async () => new Set(open), watch: rs.fn(), tellSignOut: rs.fn()} as unknown as SessionPeers;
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
        const {appStore, store} = makeStore(new FakeSessions(SESSION));
        const started = store.start(false);
        await rs.waitFor(() => expect(store.offeredSessions).toHaveLength(1));
        store.answerOffer(undefined, false);
        expect(await started).toBe(false);
        expect(appStore.restoreSavedSession).not.toHaveBeenCalled();
        expect(appStore.preferenceStore.setPreference).not.toHaveBeenCalled();
        await store.loadRecentSessions();
        expect(store.recentSessions.map(({id}) => id)).toEqual(["old"]);
    });

    test("closes the question when a script opens an image, and leaves the image", async () => {
        const {appStore, store} = makeStore(new FakeSessions(SESSION));
        const started = store.start(false);
        await rs.waitFor(() => expect(store.offeredSessions).toHaveLength(1));
        runInAction(() => appStore.frames.push({}));
        expect(await started).toBe(false);
        expect(store.offeredSessions).toEqual([]);
        expect(appStore.restoreSavedSession).not.toHaveBeenCalled();
        await store.loadRecentSessions();
        expect(store.recentSessions.map(({id}) => id)).toEqual(["old"]);
    });

    test("does not replace the image that a script opened during the start", async () => {
        const {appStore, store} = makeStore(new FakeSessions(SESSION), {mode: LastSessionMode.Always});
        const started = store.start(false);
        runInAction(() => appStore.frames.push({}));
        expect(await started).toBe(false);
        expect(appStore.restoreSavedSession).not.toHaveBeenCalled();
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
        const openWindow = rs.spyOn(window, "open").mockReturnValue(null);
        const {appStore, store} = makeStore(new FakeSessions({...SESSION, isClosed: true}), {mode: LastSessionMode.Never});
        await store.start(false);
        await store.loadRecentSessions();
        await store.reopen(store.recentSessions[0]);
        expect(appStore.restoreSavedSession).toHaveBeenCalledTimes(1);

        runInAction(() => appStore.frames.push({}));
        await store.reopen(SESSION);
        expect(appStore.restoreSavedSession).toHaveBeenCalledTimes(1);
        expect(openWindow).toHaveBeenCalledWith(expect.stringContaining("lastSession=old"), "_blank");
        expect(showToast).toHaveBeenCalledTimes(1);
    });

    test("restores the session that the address names, also one that the user closed", async () => {
        const {appStore, store} = makeStore(new FakeSessions(SESSION, {...SESSION, id: "closed", isClosed: true}), {mode: LastSessionMode.Never, namedId: "closed"});
        expect(await store.start(false)).toBe(true);
        expect(appStore.restoreSavedSession).toHaveBeenCalledTimes(1);
    });

    test("removes only the sessions of the user who signs out", async () => {
        const sessions = new FakeSessions(SESSION, {...SESSION, id: "other", owner: "somebody"});
        const {store} = makeStore(sessions, {mode: LastSessionMode.Never});
        await store.start(false);
        await store.forgetAll();
        expect([...sessions.map.keys()]).toEqual(["other"]);
    });

    test("does not say that a window is empty before it has looked for the last session", async () => {
        const {store} = makeStore(new FakeSessions());
        expect(await store.saveBeforeClose(false)).toBeUndefined();
        await store.start(false);
        expect(await store.saveBeforeClose(false)).toBe("");
    });

    test("asks about a session whose last restore did not finish", async () => {
        const {appStore, store} = makeStore(new FakeSessions({...SESSION, claimedBy: "crashed"}), {mode: LastSessionMode.Always});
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
        ["it belongs to another user", {}, false, {...SESSION, owner: "somebody"}]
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
    });
});

describe("SessionPeers sign-out", () => {
    test("tells the other windows that the user has signed out", () => {
        const channels: any[] = [];
        const makeChannel = () => {
            const channel: any = {onmessage: null, postMessage: (data: unknown) => channels.forEach(other => other !== channel && other.onmessage?.({data})), close: () => {}};
            channels.push(channel);
            return channel;
        };
        const [first, second] = [new SessionPeers("a", makeChannel()), new SessionPeers("b", makeChannel())];
        first.onSignOut = rs.fn();
        second.onSignOut = rs.fn();
        first.tellSignOut("ann");
        expect(first.onSignOut).not.toHaveBeenCalled();
        expect(second.onSignOut).toHaveBeenCalledWith("ann");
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
});
