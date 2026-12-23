import {rs} from "@rstest/core";
import {forwardPopoutKeyboardEvents} from "HotkeyWrapper";

import {forwardPopoutPointingEvents} from "./PopoutEventForwarder";

describe("popout event forwarding", () => {
    let popoutWindow: Window & typeof globalThis;
    const listener = rs.fn();
    // jsdom refuses the global window of the tests as the view of an event.
    class MouseEventWithoutView extends MouseEvent {
        constructor(type: string, init?: MouseEventInit) {
            super(type, {...init, view: null});
        }
    }

    beforeEach(() => {
        const iframe = document.createElement("iframe");
        document.body.appendChild(iframe);
        popoutWindow = iframe.contentWindow as Window & typeof globalThis;
        listener.mockReset();
        rs.stubGlobal("MouseEvent", MouseEventWithoutView);
    });

    afterEach(() => {
        document.removeEventListener("mousedown", listener);
        document.removeEventListener("keydown", listener);
        document.body.replaceChildren();
        rs.unstubAllGlobals();
    });

    test("forwards a mousedown with its own target, until it is stopped", () => {
        const button = popoutWindow.document.body.appendChild(popoutWindow.document.createElement("button"));
        document.addEventListener("mousedown", listener);
        const stop = forwardPopoutPointingEvents(popoutWindow);

        button.dispatchEvent(new popoutWindow.MouseEvent("mousedown", {bubbles: true, clientX: 7}));
        expect(listener).toHaveBeenCalledTimes(1);
        expect(listener.mock.calls[0][0].target).toBe(button);
        expect(listener.mock.calls[0][0].clientX).toBe(7);

        stop();
        button.dispatchEvent(new popoutWindow.MouseEvent("mousedown", {bubbles: true}));
        expect(listener).toHaveBeenCalledTimes(1);
    });

    test("forwards a key unless a widget of the window handles it or the user types", () => {
        const body = popoutWindow.document.body;
        const button = body.appendChild(popoutWindow.document.createElement("button"));
        const input = body.appendChild(popoutWindow.document.createElement("input"));
        const press = (target: Element) => target.dispatchEvent(new popoutWindow.KeyboardEvent("keydown", {key: "c", bubbles: true}));
        document.addEventListener("keydown", listener);
        const stop = forwardPopoutKeyboardEvents(popoutWindow);

        press(button);
        expect(listener).toHaveBeenCalledTimes(1);
        press(input);
        expect(listener).toHaveBeenCalledTimes(1);
        button.addEventListener("keydown", event => event.stopPropagation());
        press(button);
        expect(listener).toHaveBeenCalledTimes(1);
        stop();
    });
});
