import {jwtDecode} from "jwt-decode";
import {action, computed, makeObservable, observable, reaction, runInAction, when} from "mobx";
import {v1 as uuidv1} from "uuid";

import {AppToaster, WarningToast} from "components/Shared";
import {LastSessionMode, PreferenceKeys} from "enums";
import {ApiService} from "services";
import type {AppStore} from "stores/AppStore/AppStore";
import {CURSOR_REGION_ID} from "stores/Frame";
import {newWindowUrl} from "stores/Workspace/WorkspaceFieldOfView";
import {WorkspaceSnapshotter} from "stores/Workspace/WorkspaceSnapshotter";

import {type SavedSession, SavedSessions} from "./SavedSessions";
import {SessionPeers} from "./SessionPeers";

/** The tab keeps the ID of its session here, also when the page loads again. */
const TAB_KEY = "cartaSessionId";
/** The time between two copies while the session changes. */
const SAVE_INTERVAL = 5000;
const NOTICE_TIMEOUT = 15000;

/** How the page was opened */
interface PageStart {
    /** The session that this tab had before */
    previousId: string | null;
    /** The browser had unloaded the tab by itself, and the user did not ask for a new page. Only some browsers tell. */
    isBrowserReload: boolean;
    /** The session that the address names: from the Recently Closed menu, or from the desktop app, where empty means a window without images */
    namedId?: string;
}

function readPageStart(): PageStart {
    let previousId: string | null = null;
    try {
        previousId = sessionStorage.getItem(TAB_KEY);
    } catch (err) {
        console.warn(err);
    }
    const namedId = new URLSearchParams(window.location.search).get("lastSession") ?? undefined;
    return {previousId, isBrowserReload: !!(document as {wasDiscarded?: boolean}).wasDiscarded, namedId};
}

/** Returns the user of a token, or empty if the server has no sign-in. Undefined if there is a sign-in, but the user is not known. */
function ownerOf(token: string | undefined): string | undefined {
    if (!ApiService.runtimeConfig.tokenRefreshAddress) {
        return "";
    }
    try {
        return jwtDecode<{username?: string}>(token ?? "").username || undefined;
    } catch {
        return undefined;
    }
}

/**
 * Keeps a copy of the session in the browser, and offers it when CARTA opens again.
 *
 * A page that the user loads again starts empty, with a notice that can bring the session back. A tab that the browser had unloaded, and
 * the desktop app, get their session back at once.
 */
export class LastSessionStore {
    /** The sessions that the dialog asks about */
    @observable.ref offeredSessions: SavedSession[] = [];
    /** The session that the notice can bring back */
    @observable.ref previousSession: SavedSession | undefined = undefined;
    /** The sessions that no window has open now, the newest first, as the menu showed them last */
    @observable.ref recentSessions: SavedSession[] = [];

    private readonly id = uuidv1();
    private readonly peers: SessionPeers;
    private owner: string | undefined;
    private answer: ((session: SavedSession | undefined) => void) | undefined;
    /** The copy that this session came from. It goes when this session has one of its own. */
    private restoredId: string | undefined;
    private hasCopy = false;
    /** The user knows that the last copy could not be stored. */
    private isFailureShown = false;
    private isKeeping = false;
    private saving: Promise<boolean> | undefined;

    constructor(
        private readonly appStore: AppStore,
        private readonly sessions = new SavedSessions(),
        peers?: SessionPeers,
        private readonly page: PageStart = readPageStart()
    ) {
        this.peers = peers ?? new SessionPeers(this.id);
        makeObservable(this);
    }

    /** Whether a script works in the page already. Another session must not replace its images. */
    @computed private get isInUse(): boolean {
        return this.appStore.frames.length > 0 || this.appStore.isFileLoading || this.appStore.isLoadingWorkspace || this.appStore.scripting.connection.isShown;
    }

    /**
     * Brings a session back or offers it, and then starts to keep copies. The caller waits for the user to answer.
     *
     * @param hasTarget - Whether the address names what to open. Then nothing is restored without a click.
     * @returns whether a session was restored.
     */
    async start(hasTarget: boolean): Promise<boolean> {
        this.owner = ownerOf(this.appStore.apiService.accessToken);
        if (this.owner === undefined) {
            return false;
        }
        try {
            const session = await this.chooseSession(hasTarget);
            const isRestored = !!session && (await this.restore(session));
            this.keepCopies();
            return isRestored;
        } catch (err) {
            // A browser can refuse to store anything for the page.
            console.warn(err);
            return false;
        }
    }

    /** Answers the dialog. Without a session, CARTA starts empty. */
    @action answerOffer = (session: SavedSession | undefined, shouldRemember: boolean) => {
        if (shouldRemember) {
            this.appStore.preferenceStore.setPreference(PreferenceKeys.GLOBAL_LAST_SESSION, session ? LastSessionMode.Always : LastSessionMode.Never);
        }
        this.offeredSessions = [];
        this.answer?.(session);
        this.answer = undefined;
    };

    restorePrevious = async () => {
        if (this.previousSession && !this.appStore.isOpenFileDisabled) {
            await this.restore(this.previousSession, true);
        }
    };

    /** Looks up the sessions for the menu. */
    loadRecentSessions = async () => {
        if (this.owner === undefined) {
            return;
        }
        try {
            const sessions = await this.listUnopened();
            runInAction(() => (this.recentSessions = sessions.filter(({id}) => id !== this.id)));
        } catch (err) {
            console.warn(err);
        }
    };

    /** Opens a session of the menu: here if this window is empty, and else in a new window, so that the work here stays. */
    reopen = async (session: SavedSession) => {
        if (!this.isInUse) {
            await this.restore(session);
            return;
        }
        const url = newWindowUrl(window.location.href);
        url.searchParams.set("lastSession", session.id);
        // The desktop app opens the window itself. Then the page gets no window back.
        if (!window.open(url.href, "_blank") && window.location.protocol !== "file:") {
            AppToaster.show(WarningToast("The browser blocked the new window. Allow pop-ups for CARTA, and try again."));
        }
    };

    /**
     * Saves the session at once: before a sign-out, and when the desktop app closes the window, because the page gets no event then.
     *
     * @param isWindowClosed - Whether the user closes only this window. Then the session does not come back by itself.
     * @returns the ID of the session, empty if the window has no images, or undefined if the session cannot be saved now.
     */
    saveBeforeClose = async (isWindowClosed: boolean): Promise<string | undefined> => {
        // The user can open an image while the page still looks for the last session.
        if (this.owner === undefined || !(this.isKeeping || this.isInUse)) {
            return undefined;
        }
        await this.saving;
        const copy = this.takeCopy();
        // An older copy does not have the last work, so it does not count.
        if (!(await this.save(copy))) {
            return undefined;
        }
        if (this.hasCopy && isWindowClosed) {
            await this.sessions.update(this.id, session => ((session.isClosed = true), true));
        }
        if (this.hasCopy) {
            return this.id;
        }
        return copy === null ? "" : undefined;
    };

    private async listUnopened(): Promise<SavedSession[]> {
        const [all, open] = await Promise.all([this.sessions.list(this.owner!), this.peers.findOpen()]);
        // An open window also has the copy that it was restored from, until it makes its own.
        return all.filter(({id, claimedBy}) => !open.has(id) && !(claimedBy && open.has(claimedBy)));
    }

    private showNotice(session: SavedSession): void {
        runInAction(() => (this.previousSession = session));
        AppToaster.show({icon: "history", message: "Your previous session is still available.", timeout: NOTICE_TIMEOUT, action: {text: "Restore", onClick: this.restorePrevious}});
    }

    private async chooseSession(hasTarget: boolean): Promise<SavedSession | undefined> {
        const {previousId, isBrowserReload, namedId} = this.page;
        const free = await this.listUnopened();
        const named = free.find(({id}) => id === namedId);
        if (named) {
            if (!this.isInUse && (await this.claim(named))) {
                return named;
            }
            // Its last restore did not finish, or a script works here already.
            this.showNotice(named);
            return undefined;
        }
        // A copied tab has the ID of a session that is still open in the other tab.
        const ofTab = free.find(({id}) => id === previousId);
        if (namedId && !ofTab) {
            AppToaster.show(WarningToast("The session cannot be opened. It is open in another window, or it does not exist any more."));
            return undefined;
        }
        const left = free.filter(({isClosed}) => !isClosed);

        const mode = this.appStore.preferenceStore.lastSessionMode;
        if (mode === LastSessionMode.Never) {
            return undefined;
        }
        if (ofTab) {
            if (isBrowserReload && !ofTab.claimedBy && !hasTarget) {
                return ofTab;
            }
            this.showNotice(ofTab);
            return undefined;
        }
        if (hasTarget || this.isInUse || !left.length) {
            return undefined;
        }
        if (mode === LastSessionMode.Always) {
            if (namedId === "") {
                return undefined;
            }
            // The windows of the desktop app start at the same time, and each takes another session. One that failed before is not tried again.
            for (const session of left) {
                if (!session.claimedBy && (await this.claim(session))) {
                    return session;
                }
            }
        }
        const answer = new Promise<SavedSession | undefined>(resolve => (this.answer = resolve));
        runInAction(() => (this.offeredSessions = left));
        const dispose = when(
            () => this.isInUse,
            () => this.answerOffer(undefined, false)
        );
        return answer.finally(dispose);
    }

    private claim({id}: SavedSession): Promise<boolean> {
        return this.sessions.update(id, session => {
            if (session.claimedBy) {
                return false;
            }
            session.claimedBy = this.id;
            return true;
        });
    }

    /** @param canReplace - Whether the user has just asked for this session instead of what is open here */
    private async restore(session: SavedSession, canReplace: boolean = false): Promise<boolean> {
        // The claim stays if the page does not get to the end of the restore. Then the next page asks first.
        await this.sessions.update(session.id, saved => ((saved.claimedBy = this.id), true));
        if (!canReplace && this.isInUse) {
            // A script has opened an image in the meantime.
            await this.release(session);
            this.showNotice(session);
            return false;
        }
        runInAction(() => (this.previousSession = undefined));
        // It is not a workspace of the user, so nothing can be written back to it.
        const isRestored = await this.appStore.restoreSavedSession({...session.workspace, name: "", editable: false});
        const hasIssues = !!this.appStore.lastWorkspaceLoad?.report?.issues.length;
        if (isRestored && !hasIssues) {
            this.restoredId = session.id;
        } else {
            // Something is missing, such as a file. Keep the copy for another try.
            await this.release(session);
        }
        return isRestored;
    }

    /** Lets another try take the session. */
    private release({id}: SavedSession): Promise<boolean> {
        return this.sessions.update(id, session => (delete session.claimedBy, true));
    }

    private keepCopies(): void {
        this.isKeeping = true;
        this.peers.watch(id => this.sessions.update(id, session => ((session.isClosed = true), true)).catch(console.warn));
        // Reading the session here makes the reaction follow every setting that a workspace has.
        reaction(
            () => this.takeCopy(),
            copy => this.save(copy),
            {delay: SAVE_INTERVAL, fireImmediately: true}
        );
        document.addEventListener("visibilitychange", () => {
            if (document.visibilityState === "hidden") {
                this.save(this.takeCopy());
            }
        });
    }

    /** Returns null for a session without images, and undefined while the session cannot be copied, such as during an animation. */
    private takeCopy(): SavedSession | null | undefined {
        const {appStore} = this;
        if (appStore.isLoadingWorkspace || appStore.isResumingSession) {
            return undefined;
        }
        if (!appStore.frames.length) {
            return null;
        }
        if (appStore.workspaceCaptureBlocker) {
            return undefined;
        }
        const {workspace} = new WorkspaceSnapshotter().capture();
        const numRegions = [...new Set(appStore.frames.map(frame => frame.regionSet))].reduce((sum, {regions}) => sum + regions.filter(({regionId}) => regionId !== CURSOR_REGION_ID).length, 0);
        return {id: this.id, owner: this.owner!, time: Date.now(), images: appStore.frames.map(({filename}) => filename), numRegions, workspace};
    }

    /** Returns false if the browser could not store the copy. */
    private async save(copy: SavedSession | null | undefined): Promise<boolean> {
        if (copy === undefined || (copy === null && !this.hasCopy) || this.saving) {
            return true;
        }
        this.saving = this.write(copy);
        const isSaved = await this.saving;
        this.saving = undefined;
        if (!isSaved && !this.isFailureShown) {
            AppToaster.show(WarningToast("The browser could not keep a copy of this session. It may have no room left. Save a workspace to keep your work."));
        }
        this.isFailureShown = !isSaved;
        return isSaved;
    }

    private async write(copy: SavedSession | null): Promise<boolean> {
        try {
            if (copy) {
                await this.sessions.put(copy);
                sessionStorage.setItem(TAB_KEY, this.id);
                if (this.restoredId) {
                    await this.sessions.remove(this.restoredId);
                    this.restoredId = undefined;
                }
            } else {
                // The user has closed all images.
                await this.sessions.remove(this.id);
            }
            this.hasCopy = !!copy;
            return true;
        } catch (err) {
            console.warn(err);
            return false;
        }
    }
}
