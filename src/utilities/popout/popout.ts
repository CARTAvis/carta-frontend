import {Classes} from "@blueprintjs/core";

/** The open pop-out windows, with the number of users of each. A window can show more than one widget. */
const POPOUT_WINDOWS = new Map<Window, {users: number; disconnect: () => void}>();

/**
 * Connects a pop-out window to the app while at least one widget in it is mounted.
 *
 * @param popoutWindow - the window of the widget. The main window needs no connection.
 * @param connect - adds the listeners of the window, and returns a function that removes them. It runs once for each
 *                  window, so that two widgets in a window do not handle an event twice.
 * @returns a function that ends the use of the window by this widget.
 */
export function connectPopoutWindow(popoutWindow: Window, connect: (popoutWindow: Window) => () => void): () => void {
    if (popoutWindow === window) {
        return () => {};
    }
    const connection = POPOUT_WINDOWS.get(popoutWindow) ?? {users: 0, disconnect: connect(popoutWindow)};
    connection.users++;
    POPOUT_WINDOWS.set(popoutWindow, connection);

    let isReleased = false;
    return () => {
        if (isReleased) {
            return;
        }
        isReleased = true;
        connection.users--;
        if (connection.users === 0) {
            POPOUT_WINDOWS.delete(popoutWindow);
            connection.disconnect();
        }
    };
}

/** Returns the pop-out window that has the focus, or else the main window. */
export function getFocusedWindow(): Window {
    for (const popoutWindow of POPOUT_WINDOWS.keys()) {
        if (!popoutWindow.closed && popoutWindow.document.hasFocus()) {
            return popoutWindow;
        }
    }
    return window;
}

/** Copies the styles of the main window to a pop-out window once, and waits until its style sheets have loaded. */
export async function copyStylesToPopoutWindow(popoutWindow: Window): Promise<void> {
    const popoutDocument = popoutWindow.document;
    if (popoutDocument.documentElement.dataset.stylesCopied === "true") {
        return;
    }
    popoutDocument.documentElement.dataset.stylesCopied = "true";
    const loads: Promise<void>[] = [];
    document.head.querySelectorAll("style, link[rel='stylesheet']").forEach(node => {
        const copy = node.cloneNode(true);
        if (node.nodeName === "LINK") {
            loads.push(
                new Promise(resolve => {
                    copy.addEventListener("load", () => resolve());
                    copy.addEventListener("error", () => resolve());
                })
            );
        }
        popoutDocument.head.appendChild(copy);
    });
    await Promise.all(loads);
}

/** Gives the page of a pop-out window the classes of the theme, so that the style rules of the app match. */
export function applyPopoutTheme(popoutWindow: Window, isDarkTheme: boolean) {
    const {classList} = popoutWindow.document.body;
    classList.add("layout-container");
    classList.toggle(Classes.DARK, isDarkTheme);
    classList.toggle("dark-theme", isDarkTheme);
}

let isAcceptingPopoutElements = false;

/**
 * Makes `instanceof Node`, `Element` and `HTMLElement` accept the elements of pop-out windows.
 *
 * Each window has its own copy of these classes, so `instanceof` of the main window refuses an element that a pop-out
 * window created. Blueprint makes that check before it attaches the drag of a table, observes a size or keeps the focus
 * in a popover, and does nothing when it fails.
 */
export function acceptPopoutElements() {
    if (isAcceptingPopoutElements) {
        return;
    }
    isAcceptingPopoutElements = true;

    // The getter of a DOM property throws unless it reads a real DOM object of that class, from any window.
    const classes: [new () => Node, string][] = [
        [Node, "nodeType"],
        [Element, "tagName"],
        [HTMLElement, "title"]
    ];
    classes.forEach(([domClass, property]) => {
        const getter = Object.getOwnPropertyDescriptor(domClass.prototype, property)?.get;
        Object.defineProperty(domClass, Symbol.hasInstance, {
            configurable: true,
            value: function (this: unknown, value: unknown): boolean {
                if (Function.prototype[Symbol.hasInstance].call(this, value)) {
                    return true;
                }
                // A subclass, such as HTMLInputElement, inherits this function and keeps the normal check.
                if (this !== domClass || !getter || typeof value !== "object" || value === null) {
                    return false;
                }
                try {
                    getter.call(value);
                    return true;
                } catch {
                    return false;
                }
            }
        });
    });
}
