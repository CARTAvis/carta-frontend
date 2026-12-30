import {rs} from "@rstest/core";

import {getOwnerWindow, PendingFrame, requestElementFrame} from "./window";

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

describe("PendingFrame", () => {
    /** An element, and a window that gives its frames only when asked */
    const show = () => {
        const waiting = new Map<number, () => void>();
        const ownerWindow = {
            requestAnimationFrame: (callback: () => void) => {
                waiting.set(waiting.size + 1, callback);
                return waiting.size;
            },
            cancelAnimationFrame: (id: number) => waiting.delete(id)
        };
        const giveFrame = () => {
            const callbacks = [...waiting.values()];
            waiting.clear();
            callbacks.forEach(callback => callback());
        };
        return {element: {ownerDocument: {defaultView: ownerWindow}} as unknown as Element, giveFrame};
    };

    test("runs once in each frame, and not after it is canceled", () => {
        const {element, giveFrame} = show();
        const frame = new PendingFrame();
        const draw = rs.fn();
        frame.request(element, draw);
        frame.request(element, draw);
        giveFrame();
        expect(draw).toHaveBeenCalledTimes(1);

        frame.request(element, draw);
        giveFrame();
        expect(draw).toHaveBeenCalledTimes(2);

        frame.request(element, draw);
        frame.cancel();
        giveFrame();
        expect(draw).toHaveBeenCalledTimes(2);
    });

    test("does not wait for the window that the element left", () => {
        const [main, popout] = [show(), show()];
        const frame = new PendingFrame();
        const draw = rs.fn();
        frame.request(main.element, draw);
        frame.request(popout.element, draw);
        popout.giveFrame();
        main.giveFrame();
        expect(draw).toHaveBeenCalledTimes(1);
    });
});
