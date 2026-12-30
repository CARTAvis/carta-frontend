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
