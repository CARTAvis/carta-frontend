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

    /**
     * Whether alerts are shown as dialogs. A script that drives a headless browser turns this off.
     * Then an alert is only kept here, and an alert that asks a question is answered with No.
     */
    areAlertsShown = true;

    private nextId = 1;
    private notices: Notice[] = [];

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
