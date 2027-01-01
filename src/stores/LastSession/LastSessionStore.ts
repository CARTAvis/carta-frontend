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
/** A session that ends the program in this time after its restore must not do so at each start. */
const TRIAL_TIME = 60000;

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
    /** The sessions that `prepare` looks for, for the start only */
    private prepared: Promise<SavedSession[]> | undefined;
    private answer: ((session: SavedSession | undefined) => void) | undefined;
    /** The copy that this session came from. It goes when this session has one of its own. */
    private restoredId: string | undefined;
    private hasCopy = false;
    /** The user knows that the last copy could not be stored. */
    private isFailureShown = false;
    private isKeeping = false;
    private saving: Promise<boolean> | undefined;
    /** The copy to save next. Undefined if there is none. */
    private unsaved: SavedSession | null | undefined;
    private trialEnd = 0;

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

    /** Looks for the sessions before `start` needs them, because the other windows take a while to answer. */
    prepare() {
        this.owner = ownerOf(this.appStore.apiService.accessToken);
        if (this.owner !== undefined) {
            this.prepared = this.listUnopened();
            this.prepared.catch(() => {});
        }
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
        // With another session, the rest can still be for other windows, but not one that needs a question again.
        const refused = this.offeredSessions.filter(offered => offered.id !== session?.id && (!session || LastSessionStore.shouldAsk(offered)));
        refused.forEach(({id}) => this.sessions.update(id, saved => ((saved.isClosed = true), true)).catch(console.warn));
        this.closeOffer(session);
    };

    @action private closeOffer(session: SavedSession | undefined): void {
        this.offeredSessions = [];
        this.answer?.(session);
        this.answer = undefined;
    }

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
        // The user has just asked for it, so the new window does not ask again.
        this.release(session, false).catch(console.warn);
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
        const copy = this.takeCopy(true);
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
        const answers = this.peers.findOpen();
        const all = await this.sessions.list(this.owner!);
        if (!all.length) {
            return [];
        }
        const open = await answers;
        // An open window also has the copy that it was restored from, until it makes its own.
        return all.filter(session => !open.has(session.id) && !(session.claimedBy && open.has(session.claimedBy)));
    }

    /** Whether the server has the files of the session, as far as both are known. Only the menu has the sessions of other servers. */
    private isOfServer({filesId}: SavedSession): boolean {
        const {filesId: ownFilesId} = this.appStore.backendService;
        return !filesId || !ownFilesId || filesId === ownFilesId;
    }

    /** Whether the session may fail again: its last restore did not finish, ended the program soon after it, or did not bring everything back. */
    private static shouldAsk({claimedBy, shouldAsk}: SavedSession): boolean {
        return !!(claimedBy || shouldAsk);
    }

    private showNotice(session: SavedSession): void {
        runInAction(() => (this.previousSession = session));
        AppToaster.show({icon: "history", message: "Your previous session is still available.", timeout: NOTICE_TIMEOUT, action: {text: "Restore", onClick: this.restorePrevious}});
    }

    private async chooseSession(hasTarget: boolean): Promise<SavedSession | undefined> {
        const {previousId, isBrowserReload, namedId} = this.page;
        const free = await (this.prepared ?? this.listUnopened());
        this.prepared = undefined;
        const named = free.find(({id}) => id === namedId);
        const mode = this.appStore.preferenceStore.lastSessionMode;
        if (named) {
            if (!this.isInUse && LastSessionStore.shouldAsk(named) && mode !== LastSessionMode.Never) {
                return this.ask([named]);
            }
            if (!this.isInUse && !LastSessionStore.shouldAsk(named) && (await this.claim(named))) {
                return named;
            }
            // The user wants no questions, another window has just taken it, or a script works here already.
            this.showNotice(named);
            return undefined;
        }
        // A copied tab has the ID of a session that is still open in the other tab.
        const ofTab = free.find(session => session.id === previousId && this.isOfServer(session));
        if (namedId && !ofTab) {
            AppToaster.show(WarningToast("The session cannot be opened. It is open in another window, or it does not exist any more."));
            return undefined;
        }
        const left = free.filter(session => !session.isClosed && this.isOfServer(session));

        if (mode === LastSessionMode.Never) {
            return undefined;
        }
        if (ofTab) {
            if (isBrowserReload && !LastSessionStore.shouldAsk(ofTab) && !hasTarget) {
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
            // The windows of the desktop app start at the same time, and each takes another session.
            for (const session of left.some(LastSessionStore.shouldAsk) ? [] : left) {
                if (await this.claim(session)) {
                    return session;
                }
            }
        }
        return this.ask(left);
    }

    private ask(sessions: SavedSession[]): Promise<SavedSession | undefined> {
        const answer = new Promise<SavedSession | undefined>(resolve => (this.answer = resolve));
        runInAction(() => (this.offeredSessions = sessions));
        const dispose = when(
            () => this.isInUse,
            () => this.closeOffer(undefined)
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
            await this.release(session, !!session.shouldAsk);
            this.showNotice(session);
            return false;
        }
        runInAction(() => (this.previousSession = undefined));
        // It is not a workspace of the user, so nothing can be written back to it.
        const isRestored = await this.appStore.restoreSavedSession({...session.workspace, name: "", editable: false}, session.issues);
        const isMissingSomething = this.appStore.lastWorkspaceLoad?.report?.issues.some(({isNote}) => !isNote);
        if (isRestored) {
            this.trialEnd = Date.now() + TRIAL_TIME;
            setTimeout(() => this.save(this.takeCopy()), TRIAL_TIME);
        }
        if (isRestored && !isMissingSomething) {
            this.restoredId = session.id;
        } else {
            // Something is missing, such as a file. Keep the copy for another try.
            await this.release(session, true);
        }
        return isRestored;
    }

    /** Lets another try take the session. */
    private release({id}: SavedSession, shouldAsk: boolean): Promise<boolean> {
        return this.sessions.update(id, session => {
            delete session.claimedBy;
            session.shouldAsk = shouldAsk;
            return true;
        });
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
                this.save(this.takeCopy(true));
            }
        });
    }

    /**
     * Returns null for a session without images, and undefined while the session cannot be copied, such as during an animation.
     *
     * @param isLeaving - Whether the user leaves the page. Then the session did not end the program, and the place of the cursor is saved.
     *                    It is left out else, so that a copy is not made each time that the cursor moves.
     */
    private takeCopy(isLeaving: boolean = false): SavedSession | null | undefined {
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
        const {workspace, issues} = new WorkspaceSnapshotter().capture(isLeaving || appStore.isCursorFrozen);
        const numRegions = [...new Set(appStore.frames.map(frame => frame.regionSet))].reduce((sum, {regions}) => sum + regions.filter(({regionId}) => regionId !== CURSOR_REGION_ID).length, 0);
        return {
            id: this.id,
            owner: this.owner!,
            time: Date.now(),
            images: appStore.frames.map(({filename}) => filename),
            numRegions,
            workspace,
            filesId: appStore.backendService.filesId,
            issues,
            shouldAsk: !isLeaving && Date.now() < this.trialEnd
        };
    }

    /** Saves the copy, after one that is being saved. Returns false if the browser could not store it. */
    private save(copy: SavedSession | null | undefined): Promise<boolean> {
        if (copy === undefined || (copy === null && !this.hasCopy && !this.saving)) {
            return Promise.resolve(true);
        }
        this.unsaved = copy;
        this.saving ??= this.saveUnsaved();
        return this.saving;
    }

    private async saveUnsaved(): Promise<boolean> {
        let isSaved = true;
        while (this.unsaved !== undefined) {
            const copy = this.unsaved;
            this.unsaved = undefined;
            isSaved = await this.write(copy);
        }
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
