import type React from "react";

/** How serious a notice is. */
export type NoticeLevel = "info" | "success" | "warning" | "error";

/** An alert or a toast that the frontend showed, or would have shown, to the user. */
export interface Notice {
    /** The number of the notice. It grows by one for each notice. */
    id: number;
    /** When the notice was shown, as milliseconds since 1970. */
    time: number;
    /** "alert" is a dialog. "toast" is a message at the bottom of the window. */
    kind: "alert" | "toast";
    level: NoticeLevel;
    text: string;
    /**
     * Whether the user saw the notice. It is false when alerts are not shown, for example in a
     * headless browser that a script drives.
     */
    isShown: boolean;
}

/** How many notices are kept. Older ones are removed first. */
const MAX_NOTICES = 200;

/** How long alerts stay hidden for a script that does not ask again. carta-python asks every 20 s. */
const HIDING_MS = 60000;

/** Returns the text of a message, also when the message is a React element. */
export function textOf(node: React.ReactNode): string {
    if (node === null || node === undefined || typeof node === "boolean") {
        return "";
    }
    if (typeof node === "string" || typeof node === "number") {
        return String(node);
    }
    if (Array.isArray(node)) {
        return node.map(textOf).join("");
    }
    const props = (node as {props?: {children?: React.ReactNode}}).props;
    return props ? textOf(props.children) : "";
}

/**
 * The alerts and toasts of the session, so that a script can read what went wrong. It imports
 * nothing from the stores, so that the toaster and the alert store can use it.
 */
export class NoticeLog {
    private static staticInstance: NoticeLog;

    static get Instance(): NoticeLog {
        if (!NoticeLog.staticInstance) {
            NoticeLog.staticInstance = new NoticeLog();
        }
        return NoticeLog.staticInstance;
    }

    /** Whether alerts are hidden until this changes again, such as in a headless browser that a script drives */
    private isHiding = false;
    /** The scripts that hide alerts for a time, and until when, as `performance.now` counts. A script that is gone does not renew it. */
    private readonly hidingScripts = new Map<string, number>();

    private nextId = 1;
    private notices: Notice[] = [];

    /** Whether alerts are shown as dialogs. If not, an alert is only kept here, and an alert that asks a question is answered with No. */
    get areAlertsShown(): boolean {
        return !this.isHiding && !Array.from(this.hidingScripts.values()).some(end => end > performance.now());
    }

    set areAlertsShown(areShown: boolean) {
        this.isHiding = !areShown;
    }

    /** Hides the alerts for a script. It has to ask for it again before `HIDING_MS` are over. */
    hideAlertsFor(script: string) {
        this.hidingScripts.set(script, performance.now() + HIDING_MS);
    }

    /** Ends the hiding of one script, or of all. */
    endHidingFor(script?: string) {
        if (script === undefined) {
            this.hidingScripts.clear();
        } else {
            this.hidingScripts.delete(script);
        }
    }

    /** Keeps a notice. Returns it. */
    add(kind: Notice["kind"], level: NoticeLevel, message: React.ReactNode, isShown = true): Notice {
        const notice: Notice = {id: this.nextId++, time: Date.now(), kind, level, text: textOf(message), isShown};
        this.notices.push(notice);
        if (this.notices.length > MAX_NOTICES) {
            this.notices.shift();
        }
        return notice;
    }

    /** Returns the notices with an ID larger than `afterId`, the oldest first. */
    since(afterId = 0): Notice[] {
        return this.notices.filter(notice => notice.id > afterId).map(notice => ({...notice}));
    }

    /** Returns the ID of the latest notice, or 0. */
    get lastId(): number {
        return this.nextId - 1;
    }
}
