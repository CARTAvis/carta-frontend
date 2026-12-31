import {rs} from "@rstest/core";

import {getOwnerWindow, requestElementFrame} from "./window";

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
