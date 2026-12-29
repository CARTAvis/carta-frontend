import React from "react";
import {HotkeysProvider} from "@blueprintjs/core";
import {rs} from "@rstest/core";
import {act, cleanup, render} from "@testing-library/react";

import {AppStore} from "stores";

import {HotkeyService, HotkeysRegistrar} from "./HotkeyWrapper";

const MockSelection = (text: string) => ({isCollapsed: text.length === 0, toString: () => text}) as unknown as Selection;

const MakeKeyboardEvent = () => {
    const event = new KeyboardEvent("keydown", {key: "c", metaKey: true, cancelable: true});
    rs.spyOn(event, "preventDefault");
    rs.spyOn(event, "stopPropagation");
    return event;
};

describe("HotkeyService.copyRegion", () => {
    const copySelectedRegion = rs.fn();

    beforeEach(() => {
        copySelectedRegion.mockReset();
        copySelectedRegion.mockReturnValue(true);
        // copySelectedRegion is a non-writable MobX action field, so stub the store instance rather than the method
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({copySelectedRegion} as unknown as AppStore);
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("copies the focused region when no text is highlighted", () => {
        rs.spyOn(window, "getSelection").mockReturnValue(MockSelection(""));
        const event = MakeKeyboardEvent();

        HotkeyService.copyRegion(event);

        expect(copySelectedRegion).toHaveBeenCalledTimes(1);
        expect(event.preventDefault).toHaveBeenCalled();
        expect(event.stopPropagation).toHaveBeenCalled();
    });

    test("copies the focused region when getSelection is unavailable", () => {
        rs.spyOn(window, "getSelection").mockReturnValue(null);

        HotkeyService.copyRegion(MakeKeyboardEvent());

        expect(copySelectedRegion).toHaveBeenCalledTimes(1);
    });

    test("leaves the event to the browser when text is highlighted (issue #2892)", () => {
        rs.spyOn(window, "getSelection").mockReturnValue(MockSelection("NAXIS2 = 800"));
        const event = MakeKeyboardEvent();

        HotkeyService.copyRegion(event);

        expect(copySelectedRegion).not.toHaveBeenCalled();
        expect(event.preventDefault).not.toHaveBeenCalled();
        expect(event.stopPropagation).not.toHaveBeenCalled();
    });

    test("does not prevent the default copy when there is no region to copy", () => {
        copySelectedRegion.mockReturnValue(false);
        rs.spyOn(window, "getSelection").mockReturnValue(MockSelection(""));
        const event = MakeKeyboardEvent();

        HotkeyService.copyRegion(event);

        expect(copySelectedRegion).toHaveBeenCalledTimes(1);
        expect(event.preventDefault).not.toHaveBeenCalled();
    });
});

describe("HotkeyService.regionHiddenHotkeys", () => {
    const moveSelectedRegion = rs.fn();

    beforeEach(() => {
        moveSelectedRegion.mockReset();
        rs.spyOn(HotkeyService, "moveSelectedRegion").mockImplementation(moveSelectedRegion);
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({modifierString: "mod + "} as unknown as AppStore);
    });

    afterEach(() => {
        rs.restoreAllMocks();
        document.body.innerHTML = "";
    });

    const pressRightOn = (html: string) => {
        document.body.innerHTML = html;
        const event = new KeyboardEvent("keydown", {key: "ArrowRight", bubbles: true, cancelable: true});
        document.body.firstElementChild?.dispatchEvent(event);
        HotkeyService.regionHiddenHotkeys()
            .find(({combo}) => combo === "right")
            ?.onKeyDown(event);
        return event;
    };

    test("moves the region when no control has the focus", () => {
        const event = pressRightOn("<div></div>");
        expect(moveSelectedRegion).toHaveBeenCalledTimes(1);
        expect(event.defaultPrevented).toBe(true);
    });

    test.each(["<select><option>1</option></select>", "<span role='slider' tabindex='0'></span>", "<input type='radio'>"])("leaves the arrow key to %s", html => {
        const event = pressRightOn(html);
        expect(moveSelectedRegion).not.toHaveBeenCalled();
        expect(event.defaultPrevented).toBe(false);
    });
});

describe("HotkeysRegistrar", () => {
    const originalTarget = process.env.PUBLIC_REACT_APP_TARGET;
    beforeEach(() => {
        delete process.env.PUBLIC_REACT_APP_TARGET;
    });
    afterEach(() => {
        cleanup();
        rs.restoreAllMocks();
        if (originalTarget === undefined) delete process.env.PUBLIC_REACT_APP_TARGET;
        else process.env.PUBLIC_REACT_APP_TARGET = originalTarget;
    });

    test("handles macOS dead-key events for Alt+E", () => {
        const exportImage = rs.spyOn(AppStore.Instance, "exportImage").mockResolvedValue(undefined);
        render(React.createElement(HotkeysProvider, null, React.createElement(HotkeysRegistrar)));

        document.dispatchEvent(new KeyboardEvent("keydown", {altKey: true, bubbles: true, cancelable: true, code: "KeyE", key: "Dead"}));

        expect(exportImage).toHaveBeenCalledWith(1);
    });

    describe("with a keyboard layout that moves the letter E", () => {
        // Dvorak types "e" with the physical key D, and "." with the physical key E.
        const dvorak = new Map([
            ["KeyD", "e"],
            ["KeyE", "."]
        ]);
        beforeEach(() => {
            Object.defineProperty(navigator, "keyboard", {configurable: true, value: {getLayoutMap: () => Promise.resolve(dvorak)}});
        });
        afterEach(() => {
            delete (navigator as {keyboard?: unknown}).keyboard;
        });

        test.each([
            ["KeyD", true],
            ["KeyE", false]
        ])("exports with Alt and the physical key %s: %s", async (code, isExporting) => {
            const exportImage = rs.spyOn(AppStore.Instance, "exportImage").mockResolvedValue(undefined);
            render(React.createElement(HotkeysProvider, null, React.createElement(HotkeysRegistrar)));
            await act(async () => {});

            document.dispatchEvent(new KeyboardEvent("keydown", {altKey: true, bubbles: true, cancelable: true, code, key: "Dead"}));

            expect(exportImage).toHaveBeenCalledTimes(isExporting ? 1 : 0);
        });
    });

    test.each(["linux", "darwin"])("does not register the Alt+E fallback for the %s target", target => {
        process.env.PUBLIC_REACT_APP_TARGET = target;
        const exportImage = rs.spyOn(AppStore.Instance, "exportImage").mockResolvedValue(undefined);
        render(React.createElement(HotkeysProvider, null, React.createElement(HotkeysRegistrar)));
        document.dispatchEvent(new KeyboardEvent("keydown", {altKey: true, bubbles: true, code: "KeyE", key: "Dead"}));
        expect(exportImage).not.toHaveBeenCalled();
    });

    test.each(["", "true", "plaintext-only"])("preserves Alt+E when typing inside contenteditable=%s", value => {
        const exportImage = rs.spyOn(AppStore.Instance, "exportImage").mockResolvedValue(undefined);
        const {container} = render(React.createElement(HotkeysProvider, null, React.createElement(HotkeysRegistrar)));
        const editable = document.createElement("div");
        editable.setAttribute("contenteditable", value);
        const child = document.createElement("span");
        editable.appendChild(child);
        container.appendChild(editable);
        child.dispatchEvent(new KeyboardEvent("keydown", {altKey: true, bubbles: true, code: "KeyE", key: "Dead"}));
        expect(exportImage).not.toHaveBeenCalled();
    });
});
