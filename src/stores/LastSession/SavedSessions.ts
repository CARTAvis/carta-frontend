import {type DBSchema, type IDBPDatabase, openDB} from "idb";
import type {Workspace, WorkspaceIssue} from "models";

/** A copy of a session that the browser keeps. It is not one of the workspaces that the user saved. */
export interface SavedSession {
    /** Each load of the page has an ID of its own. */
    id: string;
    /** The user who signed in, or empty for a server without sign-in */
    owner: string;
    /** When the copy was made, in ms */
    time: number;
    images: string[];
    numRegions: number;
    workspace: Workspace;
    /** The files that the server showed, as `RegisterViewerAck.files_id`. Empty if it did not tell. */
    filesId?: string;
    /** What the copy does not have */
    issues?: WorkspaceIssue[];
    /** The user closed the window of the session while other windows stayed open, or did not want the session back. Only the menu has it then. */
    isClosed?: boolean;
    /** The session was restored a moment ago, or not everything in it came back. It can fail again, so it does not come back without a question. */
    shouldAsk?: boolean;
    /** The page that restores the session now, or that failed to do so */
    claimedBy?: string;
}

interface SavedSessionDb extends DBSchema {
    sessions: {key: string; value: SavedSession};
}

/** The copies are for the last sessions, and not an archive. */
const MAX_SESSIONS = 10;
const MAX_AGE = 30 * 24 * 3600 * 1000;

/** Keeps the copies of the sessions in the browser, for all windows of CARTA at this address. The local storage has too little room for them. */
export class SavedSessions {
    private db: Promise<IDBPDatabase<SavedSessionDb>> | undefined;

    private open(): Promise<IDBPDatabase<SavedSessionDb>> {
        this.db ??= openDB<SavedSessionDb>("carta-sessions", 1, {upgrade: db => void db.createObjectStore("sessions", {keyPath: "id"})});
        return this.db;
    }

    async get(id: string): Promise<SavedSession | undefined> {
        return (await this.open()).get("sessions", id);
    }

    /** Returns the sessions of a user, the newest first, and removes those that are too old. */
    async list(owner: string): Promise<SavedSession[]> {
        const db = await this.open();
        const own = (await db.getAll("sessions")).filter(session => session.owner === owner).sort((a, b) => b.time - a.time);
        const isKept = (session: SavedSession, i: number) => i < MAX_SESSIONS && session.time > Date.now() - MAX_AGE;
        await Promise.all(own.filter((session, i) => !isKept(session, i)).map(({id}) => db.delete("sessions", id)));
        return own.filter(isKept);
    }

    async put(session: SavedSession): Promise<void> {
        await (await this.open()).put("sessions", session);
    }

    async remove(id: string): Promise<void> {
        await (await this.open()).delete("sessions", id);
    }

    /** Changes a session in one step, so that two windows cannot both claim it. `change` returns false to leave it as it is. */
    async update(id: string, change: (session: SavedSession) => boolean): Promise<boolean> {
        const transaction = (await this.open()).transaction("sessions", "readwrite");
        const session = await transaction.store.get(id);
        const isChanged = !!session && change(session);
        if (session && isChanged) {
            await transaction.store.put(session);
        }
        await transaction.done;
        return isChanged;
    }
}
