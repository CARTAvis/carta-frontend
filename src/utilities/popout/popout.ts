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

/** A rectangle on the desktop, which can have more than one screen, in pixels. */
interface DesktopArea {
    x: number;
    y: number;
    width: number;
    height: number;
}

/** The part of a screen that windows can use. TypeScript does not know its position, which Chromium, Firefox and Safari all give. */
function usableArea(screen: Screen): DesktopArea {
    const {availLeft = 0, availTop = 0} = screen as Screen & {availLeft?: number; availTop?: number};
    return {x: availLeft, y: availTop, width: screen.availWidth, height: screen.availHeight};
}

/** Moves an area the least that puts it on the screen of a window, and shrinks an area that is larger than the screen. */
export function keepOnScreenOf(target: Window, area: DesktopArea): DesktopArea {
    const screen = usableArea(target.screen);
    const width = Math.min(area.width, screen.width);
    const height = Math.min(area.height, screen.height);
    return {
        x: Math.min(Math.max(area.x, screen.x), screen.x + screen.width - width),
        y: Math.min(Math.max(area.y, screen.y), screen.y + screen.height - height),
        width,
        height
    };
}

/** Returns whether two windows are on the same screen. */
export function areOnSameScreen(first: Window, second: Window): boolean {
    const [a, b] = [usableArea(first.screen), usableArea(second.screen)];
    // Two screens never have the same place, and an emulated window can report another size for the same screen.
    return a.x === b.x && a.y === b.y;
}

/** Returns the area of a new window next to another one: on its right if there is room, or else on its left. */
function areaBeside(owner: Window, {width, height}: {width: number; height: number}): DesktopArea {
    const screen = usableArea(owner.screen);
    const right = owner.screenX + owner.outerWidth;
    const x = right + width <= screen.x + screen.width ? right : owner.screenX - width;
    return {x, y: owner.screenY, width, height};
}

/** What to tell the user when `openPopoutWindow` gives back undefined. */
export const POPOUT_BLOCKED_MESSAGE = "The browser blocked the new window. Allow pop-ups for CARTA, and try again.";

/**
 * Opens a browser window where an element of the main window is, at the size of the element, with the styles of the app.
 * The window is on the screen of the main window, or of its owner.
 *
 * @param getElement - finds the element. A dialog or a panel that has just opened takes a moment to be drawn.
 * @param isCurrent - whether the original dialog or panel is still open, even if its ID has been reused
 * @param owner - a pop-out window to open this one beside, and the size to open it at, instead of the element
 * @returns the window, null for cancellation, or undefined when the browser blocked it
 */
export async function openPopoutWindow(getElement: () => HTMLElement | null | undefined, isCurrent: () => boolean, owner?: {window: Window; width: number; height: number}): Promise<Window | null | undefined> {
    let area = owner ? areaBeside(owner.window, owner) : {x: window.screenX, y: window.screenY, width: 800, height: 600};
    for (let i = 0; i < 20 && !owner; i++) {
        if (!isCurrent()) {
            return null;
        }
        const element = getElement();
        if (element?.offsetWidth) {
            const {left, top} = element.getBoundingClientRect();
            area = {x: window.screenX + left, y: window.screenY + window.outerHeight - window.innerHeight + top, width: element.offsetWidth, height: element.offsetHeight};
            break;
        }
        await new Promise(resolve => setTimeout(resolve, 50));
    }

    // A browser opens a window on the screen of the window that asks for it.
    const opener = owner?.window ?? window;
    area = keepOnScreenOf(opener, area);
    const popoutWindow = opener.open("popout.html", "_blank", `popup,left=${Math.round(area.x)},top=${Math.round(area.y)},width=${Math.round(area.width)},height=${Math.round(area.height)}`);
    if (!popoutWindow) {
        return undefined;
    }
    // Keep watching for cancellation through stylesheet loading. A closed window may never fire load.
    const hasLoaded = await new Promise<boolean>(resolve => {
        const finish = (isReady: boolean) => {
            clearInterval(timer);
            window.removeEventListener("pagehide", cancel);
            popoutWindow.removeEventListener("load", onLoad);
            resolve(isReady);
        };
        const cancel = () => {
            popoutWindow.close();
            finish(false);
        };
        const onLoad = async () => {
            if (!popoutWindow.closed && isCurrent()) {
                acceptPopoutElements();
                await copyStylesToPopoutWindow(popoutWindow);
                finish(true);
            } else {
                cancel();
            }
        };
        const timer = setInterval(() => {
            if (popoutWindow.closed || !isCurrent()) {
                cancel();
            }
        }, 200);
        window.addEventListener("pagehide", cancel);
        popoutWindow.addEventListener("load", onLoad, {once: true});
    });
    if (!hasLoaded) {
        return null;
    }
    return popoutWindow;
}

/** How often, and how many times, `fitPopoutWindow` corrects the size of a new window, in milliseconds. */
const FIT_INTERVAL = 100;
const FIT_TIMES = 5;

/**
 * Resizes a new pop-out window until an element that fills it, but for a tab strip, has a size.
 *
 * The browser adds a title bar whose height is not known before the window is open, and resizes a window some time after
 * the call. So this function corrects the size a few times, and stops when the browser does not follow. A size that the
 * screen has no room for shrinks and keeps its width-to-height ratio.
 */
export async function fitPopoutWindow(popoutWindow: Window, getElement: () => HTMLElement | null, size: {width: number; height: number}): Promise<void> {
    let sizeBeforeResize: string | undefined;
    for (let i = 0; i < FIT_TIMES && !popoutWindow.closed; i++) {
        const element = getElement();
        if (element?.offsetWidth && element.offsetHeight) {
            const currentSize = `${element.offsetWidth}x${element.offsetHeight}`;
            if (currentSize === sizeBeforeResize) {
                break;
            }
            // The title bar and the tab strip.
            const extraWidth = popoutWindow.outerWidth - element.offsetWidth;
            const extraHeight = popoutWindow.outerHeight - element.offsetHeight;
            const {availWidth, availHeight} = window.screen;
            const scale = Math.min(1, (availWidth - extraWidth) / size.width, (availHeight - extraHeight) / size.height);
            const width = Math.round(size.width * scale) + extraWidth;
            const height = Math.round(size.height * scale) + extraHeight;
            if (width !== popoutWindow.outerWidth || height !== popoutWindow.outerHeight) {
                sizeBeforeResize = currentSize;
                popoutWindow.resizeTo(width, height);
            }
        }
        await new Promise(resolve => setTimeout(resolve, FIT_INTERVAL));
    }
    if (popoutWindow.closed) {
        return;
    }
    // The larger window can go past the edge of the screen.
    const {screenX, screenY, outerWidth, outerHeight} = popoutWindow;
    const {x, y} = keepOnScreenOf(window, {x: screenX, y: screenY, width: outerWidth, height: outerHeight});
    if (x !== screenX || y !== screenY) {
        popoutWindow.moveTo(x, y);
    }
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
