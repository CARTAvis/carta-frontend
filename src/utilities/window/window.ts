/**
 * The window that shows an element. A popped-out widget runs in the code of the main window, but its
 * elements belong to the popout window.
 */
export function getOwnerWindow(element: Element | null | undefined): Window {
    return element?.ownerDocument.defaultView ?? window;
}

/**
 * Requests an animation frame from the window that shows an element. The browser gives a hidden window
 * no frames, so a popped-out widget must not wait for one from the main window.
 */
export function requestElementFrame(element: Element | null | undefined, callback: FrameRequestCallback): number {
    return getOwnerWindow(element).requestAnimationFrame(callback);
}

/** Runs a function once in the next animation frame of the window that shows an element, however often it is asked. */
export class PendingFrame {
    private pending: {id: number; window: Window} | undefined;

    /**
     * An element moves to another window when its widget is popped out or put back. The window that it left may be hidden
     * or closed, and never give the frame. So a request from the new window replaces the waiting one.
     */
    request(element: Element | null | undefined, callback: () => void): void {
        const ownerWindow = getOwnerWindow(element);
        if (this.pending?.window === ownerWindow) {
            return;
        }
        this.cancel();
        const id = ownerWindow.requestAnimationFrame(() => {
            this.pending = undefined;
            callback();
        });
        this.pending = {id, window: ownerWindow};
    }

    cancel(): void {
        this.pending?.window.cancelAnimationFrame(this.pending.id);
        this.pending = undefined;
    }
}
