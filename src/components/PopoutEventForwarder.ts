function getBasePointingEventInit(event: MouseEvent | PointerEvent): MouseEventInit {
    return {
        bubbles: true,
        cancelable: true,
        view: window,
        detail: event.detail,
        screenX: event.screenX,
        screenY: event.screenY,
        clientX: event.clientX,
        clientY: event.clientY,
        ctrlKey: event.ctrlKey,
        altKey: event.altKey,
        shiftKey: event.shiftKey,
        metaKey: event.metaKey,
        button: event.button,
        buttons: event.buttons,
        relatedTarget: null
    };
}

/** Forwards an event with its original target, which a listener needs to tell a click in a popover from one outside it. */
function dispatchWithTarget(forwardedEvent: Event, target: EventTarget | null) {
    Object.defineProperty(forwardedEvent, "target", {value: target});
    document.dispatchEvent(forwardedEvent);
}

/**
 * Forwards mouse, pointer, and touch events from a popout window's document to the main window's
 * document. This allows third-party libraries (Blueprint.js Slider, react-split-pane, the color
 * picker, etc.) that attach their drag-tracking listeners to the main `document` to work correctly
 * when a widget is in a FlexLayout popout window.
 *
 * Of the down events only `mousedown` is forwarded: Blueprint.js closes a popover on a `mousedown`
 * outside it that reaches the main `document`. The other down events reach the correct listeners
 * through React's synthetic event system without any forwarding.
 *
 * @returns a function that stops forwarding.
 */
export function forwardPopoutPointingEvents(popoutWindow: Window): () => void {
    const popoutDoc = popoutWindow.document;

    const forwardMouseDown = (event: MouseEvent) => {
        dispatchWithTarget(new MouseEvent(event.type, getBasePointingEventInit(event)), event.target);
    };

    const forwardMouseEvent = (event: MouseEvent) => {
        document.dispatchEvent(new MouseEvent(event.type, getBasePointingEventInit(event)));
    };

    const forwardPointerEvent = (event: PointerEvent) => {
        document.dispatchEvent(
            new PointerEvent(event.type, {
                ...getBasePointingEventInit(event),
                pointerId: event.pointerId,
                width: event.width,
                height: event.height,
                pressure: event.pressure,
                tangentialPressure: event.tangentialPressure,
                tiltX: event.tiltX,
                tiltY: event.tiltY,
                twist: event.twist,
                pointerType: event.pointerType,
                isPrimary: event.isPrimary
            })
        );
    };

    const forwardTouchEvent = (event: TouchEvent) => {
        try {
            document.dispatchEvent(
                new TouchEvent(event.type, {
                    bubbles: true,
                    cancelable: true,
                    view: window,
                    ctrlKey: event.ctrlKey,
                    altKey: event.altKey,
                    shiftKey: event.shiftKey,
                    metaKey: event.metaKey,
                    touches: Array.from(event.touches),
                    targetTouches: Array.from(event.targetTouches),
                    changedTouches: Array.from(event.changedTouches)
                })
            );
        } catch {
            // TouchEvent constructor not supported on all platforms (e.g. desktop Firefox)
        }
    };

    const mouseEventTypes = ["mousemove", "mouseup"] as const;
    const pointerEventTypes = ["pointermove", "pointerup", "pointercancel"] as const;
    const touchEventTypes = ["touchmove", "touchend", "touchcancel"] as const;

    popoutDoc.addEventListener("mousedown", forwardMouseDown);
    mouseEventTypes.forEach(eventType => popoutDoc.addEventListener(eventType, forwardMouseEvent));
    pointerEventTypes.forEach(eventType => popoutDoc.addEventListener(eventType, forwardPointerEvent));
    touchEventTypes.forEach(eventType => popoutDoc.addEventListener(eventType, forwardTouchEvent));

    return () => {
        popoutDoc.removeEventListener("mousedown", forwardMouseDown);
        mouseEventTypes.forEach(eventType => popoutDoc.removeEventListener(eventType, forwardMouseEvent));
        pointerEventTypes.forEach(eventType => popoutDoc.removeEventListener(eventType, forwardPointerEvent));
        touchEventTypes.forEach(eventType => popoutDoc.removeEventListener(eventType, forwardTouchEvent));
    };
}

function getForwardedKeyboardEventInit(event: KeyboardEvent): KeyboardEventInit {
    return {
        bubbles: true,
        cancelable: true,
        key: event.key,
        code: event.code,
        location: event.location,
        repeat: event.repeat,
        ctrlKey: event.ctrlKey,
        shiftKey: event.shiftKey,
        altKey: event.altKey,
        metaKey: event.metaKey,
        isComposing: event.isComposing
    };
}

export function isEditableTarget(target: EventTarget | null): boolean {
    const element = target as Element | null;
    return Boolean(element && (element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement || element.closest?.("input, textarea, [contenteditable]")));
}

/**
 * Forwards the key events of a popout window to the main window's document, where the hotkeys listen.
 * It listens in the bubble phase, so that a widget that handles a key first, such as the copy of a
 * table, can stop it as it does in the main window.
 *
 * @returns a function that stops forwarding.
 */
export function forwardPopoutKeyboardEvents(popoutWindow: Window): () => void {
    const popoutDoc = popoutWindow.document;

    const forwardKeyboardEvent = (event: KeyboardEvent) => {
        if (isEditableTarget(event.target)) {
            return;
        }

        const forwardedEvent = new KeyboardEvent(event.type, getForwardedKeyboardEventInit(event));
        const shouldContinueDefaultHandling = document.dispatchEvent(forwardedEvent);
        if (!shouldContinueDefaultHandling) {
            event.preventDefault();
        }
    };

    const keyboardEventTypes = ["keydown", "keyup"] as const;
    keyboardEventTypes.forEach(eventType => popoutDoc.addEventListener(eventType, forwardKeyboardEvent));

    return () => {
        keyboardEventTypes.forEach(eventType => popoutDoc.removeEventListener(eventType, forwardKeyboardEvent));
    };
}
