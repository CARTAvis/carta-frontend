import {rs} from "@rstest/core";

import {getOwnerWindow, PendingElementFrame, requestElementFrame} from "./window";

describe("getOwnerWindow and requestElementFrame", () => {
    let iframe: HTMLIFrameElement;

    beforeEach(() => {
        iframe = document.body.appendChild(document.createElement("iframe"));
    });

    afterEach(() => {
        iframe.remove();
        rs.restoreAllMocks();
    });

    test("use the window that shows the element, also after the element moves", () => {
        const otherWindow = iframe.contentWindow!;
        const mainFrame = rs.spyOn(window, "requestAnimationFrame").mockReturnValue(1);
        const otherFrame = rs.fn(() => 2);
        otherWindow.requestAnimationFrame = otherFrame;
        const canvas = document.body.appendChild(document.createElement("canvas"));
        const draw = rs.fn();

        expect(getOwnerWindow(canvas)).toBe(window);
        expect(requestElementFrame(canvas, draw)).toBe(1);
        expect(otherFrame).not.toHaveBeenCalled();

        iframe.contentDocument!.body.appendChild(canvas);

        expect(getOwnerWindow(canvas)).toBe(otherWindow);
        expect(requestElementFrame(canvas, draw)).toBe(2);
        expect(otherFrame).toHaveBeenCalledWith(draw);
        expect(mainFrame).toHaveBeenCalledTimes(1);
    });

    test("use the main window without an element", () => {
        expect(getOwnerWindow(null)).toBe(window);
        expect(getOwnerWindow(undefined)).toBe(window);
    });
});

describe("PendingElementFrame", () => {
    const makeWindow = () => {
        const callbacks = new Map<number, () => void>();
        let id = 0;
        return {
            requestAnimationFrame: (callback: () => void) => {
                callbacks.set(++id, callback);
                return id;
            },
            cancelAnimationFrame: (canceledId: number) => callbacks.delete(canceledId),
            giveFrame: () => {
                const waiting = Array.from(callbacks.values());
                callbacks.clear();
                waiting.forEach(callback => callback());
            }
        };
    };
    const elementIn = (ownerWindow: object) => ({ownerDocument: {defaultView: ownerWindow}}) as unknown as Element;

    test("runs once for the requests of one frame, and can be requested again after it", () => {
        const popout = makeWindow();
        const frame = new PendingElementFrame();
        const callback = rs.fn();

        frame.request(elementIn(popout), callback);
        frame.request(elementIn(popout), callback);
        popout.giveFrame();
        expect(callback).toHaveBeenCalledTimes(1);

        frame.request(elementIn(popout), callback);
        popout.giveFrame();
        expect(callback).toHaveBeenCalledTimes(2);
    });

    test("does not wait for the frame of a window that the element left", () => {
        const [main, popout] = [makeWindow(), makeWindow()];
        const frame = new PendingElementFrame();
        const callback = rs.fn();

        frame.request(elementIn(main), callback);
        frame.request(elementIn(popout), callback);
        popout.giveFrame();
        main.giveFrame();
        expect(callback).toHaveBeenCalledTimes(1);
    });

    test("does not run after it is canceled", () => {
        const popout = makeWindow();
        const frame = new PendingElementFrame();
        const callback = rs.fn();

        frame.request(elementIn(popout), callback);
        frame.cancel();
        popout.giveFrame();
        expect(callback).not.toHaveBeenCalled();
    });
});
