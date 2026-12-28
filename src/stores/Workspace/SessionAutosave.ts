import {type Workspace, WorkspaceConfig} from "models";
import {ApiService} from "services";
import {AppStore, PreferenceStore} from "stores";
import {WorkspaceSnapshotter} from "stores/Workspace/WorkspaceSnapshotter";

/** A copy of the session that the browser keeps. */
export interface AutosavedSession {
    /** When the copy was saved, in milliseconds since the epoch. */
    savedAt: number;
    /** The page load that saved the copy. */
    pageId: string;
    /** Where the copy can be restored. See {@link SessionAutosave.address} and {@link SessionAutosave.server}. */
    address: string;
    server: string;
    /** Set while the copy is being restored. It stays set when the restore does not finish, such as when it crashes the page. */
    isRestoring?: boolean;
    workspace: Workspace;
}

/**
 * Keeps the session as a workspace, so that CARTA opens again where the user left it.
 *
 * The browser keeps two copies:
 * - The copy of the tab, in the session storage. It brings back the session of this tab after a
 *   reload, such as when the browser unloaded the tab in the background.
 * - The last session, in the local storage. It brings back the session that the user worked in last,
 *   after the tab, the browser or the desktop app was closed.
 *
 * Neither copy is in the list of saved workspaces.
 */
export class SessionAutosave {
    public static readonly STORAGE_KEY = "autosavedSession";
    private static readonly PingKey = "autosavedSessionPing";
    private static readonly PongKey = "autosavedSessionPong";
    /**
     * The shortest time between two saves by the timer, in milliseconds. The desktop app closes a
     * window without telling the page, so changes since the last save by the timer are lost there.
     */
    public static readonly INTERVAL = 10_000;
    /**
     * The timer waits at least this many times as long as the last save took. Then a session that is
     * slow to save, such as one with a large online catalog, spends at most 1% of the time on it.
     */
    private static readonly MinWaitFactor = 100;
    /**
     * The largest last session to keep, in characters. The local storage holds about 5 million, and
     * also keeps the saved workspaces when there is no server for them.
     */
    public static readonly MAX_LAST_SESSION_SIZE = 2_000_000;
    /** How long to wait for another window to say that it still shows the last session, in milliseconds. */
    public static readonly PING_TIMEOUT = 300;

    private readonly pageId = `${Date.now()}-${Math.random()}`;
    private timer: ReturnType<typeof setTimeout> | undefined;
    private isStarted = false;
    /** Whether this page had an image open. */
    private hasHadImages = false;
    private hasWarned = false;
    // A refresh can pick up another account after a sign-in in a different tab.
    // null means the page started without an identifiable user.
    private owner?: string | null;

    private bindOwner(): void {
        if (this.owner === undefined) {
            this.owner = ApiService.Instance.signedInUser ?? null;
        }
    }

    /** The address of the page, without the token. The backend makes a new token each time it starts. */
    private static get address(): string {
        const url = new URL(window.location.href);
        url.searchParams.delete("token");
        return `${url.origin}${url.pathname}${url.search}`;
    }

    /**
     * The server and the user that a copy belongs to. The desktop app starts each backend on
     * another port of this computer, so the port of a local backend is left out.
     *
     * Returns undefined when the user is not known. Then no copy is kept or restored, because it could
     * be restored for another user of the same browser.
     */
    private get server(): string | undefined {
        const user = ApiService.Instance.signedInUser;
        if (user === undefined || (this.owner !== undefined && user !== this.owner)) {
            return undefined;
        }
        const url = new URL(window.location.href);
        const socketUrl = url.searchParams.get("socketUrl") ?? "";
        const backend = socketUrl.replace(/^(wss?:\/\/(?:localhost|127\.0\.0\.1)):\d+/, "$1");
        return JSON.stringify([url.origin, url.pathname, backend, user]);
    }

    /** Whether the address names what to open. Then the last session is not restored. */
    private static get isOpeningSomething(): boolean {
        const {searchParams} = new URL(window.location.href);
        return ["file", "files", "folder", "workspace", "key"].some(name => searchParams.has(name));
    }

    private static parse(getStorage: () => Storage): AutosavedSession | undefined {
        try {
            const stored: AutosavedSession | null = JSON.parse(getStorage().getItem(SessionAutosave.STORAGE_KEY) ?? "null");
            return stored?.workspace ? stored : undefined;
        } catch (err) {
            // An unavailable or damaged store must not hide the copy in the other store.
            console.error(err);
            return undefined;
        }
    }

    /**
     * Returns the session to restore: the session of this tab, or else the last session.
     *
     * Returns undefined when there is none, or when another window still shows the last session. A
     * second window then starts empty, so that two windows do not show the same session.
     */
    public async find(): Promise<AutosavedSession | undefined> {
        try {
            this.bindOwner();
            const server = this.server;
            if (server === undefined) {
                return undefined;
            }
            const ofTab = SessionAutosave.parse(() => sessionStorage);
            const last = SessionAutosave.parse(() => localStorage);
            // Another user can sign in on the tab after a logout.
            if (ofTab?.server === server && ofTab.address === SessionAutosave.address) {
                // The tab write can fail after the local write succeeds. Only compare copies of this page.
                if (last?.server === server && last.pageId === ofTab.pageId && last.address === ofTab.address && last.savedAt > ofTab.savedAt) {
                    return SessionAutosave.validate(last) ?? SessionAutosave.validate(ofTab);
                }
                return SessionAutosave.validate(ofTab);
            }
            if (SessionAutosave.isOpeningSomething) {
                return undefined;
            }
            if (last?.server !== server || (await this.isShownElsewhere(last.pageId)) || this.server !== server) {
                return undefined;
            }
            return SessionAutosave.validate(last);
        } catch (err) {
            console.error(err);
            return undefined;
        }
    }

    private static validate(session: AutosavedSession): AutosavedSession | undefined {
        const workspace = WorkspaceConfig.upgradeForRuntime(session.workspace);
        return ApiService.isValidWorkspace(workspace) ? {...session, workspace} : undefined;
    }

    /**
     * Asks the other windows whether one of them is the page `pageId`. The windows talk through the
     * local storage, because a window that shares the last session always shares it too.
     */
    private isShownElsewhere(pageId: string): Promise<boolean> {
        return new Promise(resolve => {
            const finish = (isShown: boolean) => {
                clearTimeout(timer);
                window.removeEventListener("storage", onStorage);
                localStorage.removeItem(SessionAutosave.PingKey);
                localStorage.removeItem(SessionAutosave.PongKey);
                resolve(isShown);
            };
            const onStorage = (ev: StorageEvent) => {
                if (ev.key === SessionAutosave.PongKey && ev.newValue?.startsWith(`${pageId} `)) {
                    finish(true);
                }
            };
            const timer = setTimeout(() => finish(false), SessionAutosave.PING_TIMEOUT);
            window.addEventListener("storage", onStorage);
            // The value must change for the other windows to get an event.
            localStorage.setItem(SessionAutosave.PingKey, `${pageId} ${Math.random()}`);
        });
    }

    private onStorage = (ev: StorageEvent): void => {
        if (ev.key === SessionAutosave.PingKey && ev.newValue?.startsWith(`${this.pageId} `)) {
            localStorage.setItem(SessionAutosave.PongKey, ev.newValue);
        }
    };

    /** Marks a copy as being restored. The mark is removed when the restored session is saved. */
    public beginRestore(session: AutosavedSession): boolean {
        // The retry prompt may have been open across a token refresh.
        if (this.server !== session.server) {
            return false;
        }
        this.updateCopies(session, copy => ({...copy, isRestoring: true}));
        return true;
    }

    /** Takes over a session that was restored. */
    public finishRestore(session: AutosavedSession): void {
        this.hasHadImages = true;
        this.updateCopies(session, copy => ({...copy, isRestoring: undefined, pageId: this.pageId}));
    }

    /** Removes a copy that the user does not want. */
    public discard(session: AutosavedSession): void {
        this.updateCopies(session, () => undefined);
    }

    /** Changes or removes each copy that the page `pageId` saved. */
    private updateCopies({pageId}: Pick<AutosavedSession, "pageId">, update: (copy: AutosavedSession) => AutosavedSession | undefined): void {
        for (const getStorage of [() => sessionStorage, () => localStorage]) {
            try {
                const copy = SessionAutosave.parse(getStorage);
                if (copy?.pageId !== pageId) {
                    continue;
                }
                const updated = update(copy);
                if (updated) {
                    getStorage().setItem(SessionAutosave.STORAGE_KEY, JSON.stringify(updated));
                } else {
                    getStorage().removeItem(SessionAutosave.STORAGE_KEY);
                }
            } catch (err) {
                console.error(err);
            }
        }
    }

    /** Starts to save the session: at an interval, when the tab is hidden, and when the page is left. */
    public start(): void {
        if (this.isStarted) {
            return;
        }
        this.bindOwner();
        this.isStarted = true;
        document.addEventListener("visibilitychange", this.onVisibilityChange);
        window.addEventListener("pagehide", this.onPageHide);
        window.addEventListener("storage", this.onStorage);
        this.schedule(SessionAutosave.INTERVAL);
    }

    public stop(): void {
        this.isStarted = false;
        clearTimeout(this.timer);
        document.removeEventListener("visibilitychange", this.onVisibilityChange);
        window.removeEventListener("pagehide", this.onPageHide);
        window.removeEventListener("storage", this.onStorage);
    }

    /**
     * Saves the session now. Keeps the copies when the session cannot be saved now, such as while an
     * animation plays, a file loads or the user is not known.
     *
     * @param isLastSession - whether the user works in this window now, so that this is the last session.
     */
    public save(isLastSession: boolean): void {
        const appStore = AppStore.Instance;
        const server = this.server;
        if (appStore.sessionCaptureBlocker || server === undefined) {
            return;
        }
        if (!appStore.frames.length) {
            // The user closed the images, so there is nothing to restore. When this page has had no
            // image yet, a copy is from before, and the user can still want it.
            if (this.hasHadImages) {
                this.updateCopies({pageId: this.pageId}, () => undefined);
            }
            return;
        }
        this.hasHadImages = true;
        try {
            const {workspace} = new WorkspaceSnapshotter().capture();
            // Keep these values only when they are from a workspace that the user opened. Otherwise a
            // restore would use them instead of the preferences of the user.
            if (!PreferenceStore.Instance.hasSessionPreferences) {
                delete workspace.preferences;
            }
            // Keep which saved workspace is open, so that it can still be shared.
            const activeWorkspace = appStore.activeWorkspace;
            const session: AutosavedSession = {
                savedAt: Date.now(),
                pageId: this.pageId,
                address: SessionAutosave.address,
                server,
                workspace: {...workspace, id: activeWorkspace?.id, name: activeWorkspace?.name, editable: activeWorkspace?.editable}
            };
            const text = JSON.stringify(session);
            // The two stores have separate quotas. A failed write must not prevent the other.
            if (isLastSession) {
                if (text.length > SessionAutosave.MAX_LAST_SESSION_SIZE) {
                    this.warn("The session is too large to open again after CARTA is closed. Save it as a workspace to keep it.");
                } else {
                    try {
                        localStorage.setItem(SessionAutosave.STORAGE_KEY, text);
                    } catch (err) {
                        console.error(err);
                        this.warn("Could not update the last session in the browser. Changes may be lost when this tab closes.");
                    }
                }
            }
            sessionStorage.setItem(SessionAutosave.STORAGE_KEY, text);
        } catch (err) {
            // The storage can be full or disabled.
            console.error(err);
            this.warn("Could not keep a copy of the session in the browser. The latest changes cannot be restored when CARTA opens again.");
        }
    }

    /** Warns once, not at every save. */
    private warn(message: string): void {
        if (!this.hasWarned) {
            this.hasWarned = true;
            AppStore.Instance.logStore.addWarning(message, ["workspace"]);
        }
    }

    private schedule(delay: number): void {
        this.timer = setTimeout(() => {
            const start = performance.now();
            // A window in the background must not replace the session that the user works in.
            this.save(document.visibilityState === "visible");
            this.schedule(Math.max(SessionAutosave.INTERVAL, (performance.now() - start) * SessionAutosave.MinWaitFactor));
        }, delay);
    }

    private onVisibilityChange = (): void => {
        if (document.visibilityState === "hidden") {
            this.save(true);
        }
    };

    private onPageHide = (): void => {
        this.save(document.visibilityState === "visible");
    };
}
