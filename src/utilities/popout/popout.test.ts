import {rs} from "@rstest/core";

import {acceptPopoutElements, connectPopoutWindow, getFocusedWindow} from "./popout";

describe("popout", () => {
    let popoutWindow: Window & typeof globalThis;

    beforeEach(() => {
        // An iframe has its own document and its own DOM classes, as a pop-out window does.
        const iframe = document.createElement("iframe");
        document.body.appendChild(iframe);
        popoutWindow = iframe.contentWindow as Window & typeof globalThis;
    });

    afterEach(() => {
        document.body.replaceChildren();
        rs.restoreAllMocks();
    });

    test("connects a window once for all its widgets, until the last one is gone", () => {
        const disconnect = rs.fn();
        const connect = rs.fn(() => disconnect);
        const releaseFirst = connectPopoutWindow(popoutWindow, connect);
        const releaseSecond = connectPopoutWindow(popoutWindow, connect);
        expect(connect).toHaveBeenCalledTimes(1);

        releaseFirst();
        releaseFirst();
        expect(disconnect).not.toHaveBeenCalled();
        releaseSecond();
        expect(disconnect).toHaveBeenCalledTimes(1);

        connectPopoutWindow(popoutWindow, connect)();
        expect(connect).toHaveBeenCalledTimes(2);
    });

    test("does not connect the main window", () => {
        const connect = rs.fn(() => () => {});
        connectPopoutWindow(window, connect)();
        expect(connect).not.toHaveBeenCalled();
    });

    test("finds the connected window that has the focus", () => {
        rs.spyOn(popoutWindow.document, "hasFocus").mockReturnValue(true);
        expect(getFocusedWindow()).toBe(window);
        const release = connectPopoutWindow(popoutWindow, () => () => {});
        expect(getFocusedWindow()).toBe(popoutWindow);
        release();
        expect(getFocusedWindow()).toBe(window);
    });

    test("accepts the elements of another window as elements, and nothing else", () => {
        const div = popoutWindow.document.createElement("div");
        const svg = popoutWindow.document.createElementNS("http://www.w3.org/2000/svg", "svg");
        const text = popoutWindow.document.createTextNode("text");
        expect(div instanceof HTMLElement).toBe(false);

        acceptPopoutElements();

        expect([div instanceof Node, div instanceof Element, div instanceof HTMLElement]).toEqual([true, true, true]);
        expect([svg instanceof Element, svg instanceof HTMLElement]).toEqual([true, false]);
        expect([text instanceof Node, text instanceof Element]).toEqual([true, false]);
        expect(div instanceof HTMLInputElement).toBe(false);
        expect(document.createElement("input") instanceof HTMLInputElement).toBe(true);
        for (const value of [null, undefined, "div", {nodeType: 1, tagName: "DIV"}, window]) {
            expect((value as unknown) instanceof Node).toBe(false);
        }
    });
});
