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

/** Waits for at most one animation frame of the window that shows an element. */
export class PendingElementFrame {
    private pending: {id: number; window: Window} | undefined;

    /**
     * Requests a frame, unless one is pending already. A frame of a window that the element has left may never come,
     * so it is replaced.
     */
    public request(element: Element | null | undefined, callback: () => void) {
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

    public cancel() {
        this.pending?.window.cancelAnimationFrame(this.pending.id);
        this.pending = undefined;
    }
}
