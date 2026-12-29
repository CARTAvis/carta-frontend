import {HotkeysProvider} from "@blueprintjs/core";
import {rs} from "@rstest/core";
import {render} from "@testing-library/react";

import {AppStore} from "stores";

import {HotkeysRegistrar} from "./HotkeyWrapper";

describe("hotkeys with Option on macOS", () => {
    const press = (init: KeyboardEventInit, target: EventTarget = document.body) => {
        const event = new KeyboardEvent("keydown", {altKey: true, bubbles: true, cancelable: true, ...init});
        target.dispatchEvent(event);
        return event;
    };

    test.each([
        {name: "a letter with an accent", init: {key: "´", code: "KeyE"}, isExported: true},
        {name: "a dead key", init: {key: "Dead", code: "KeyE"}, isExported: true},
        {name: "the dead key of another letter", init: {key: "Dead", code: "KeyU"}, isExported: false},
        {name: "a dead key that is no letter", init: {key: "Dead", code: "Backquote"}, isExported: false}
    ])("export the image for $name: $isExported", ({init, isExported}) => {
        const exportImage = rs.spyOn(AppStore.Instance, "exportImage").mockImplementation(() => {});
        render(
            <HotkeysProvider>
                <HotkeysRegistrar />
            </HotkeysProvider>
        );

        const event = press(init);

        expect(exportImage).toHaveBeenCalledTimes(isExported ? 1 : 0);
        expect(event.defaultPrevented).toBe(isExported);
    });

    test("leave a dead key to an input, to write an accent", () => {
        const exportImage = rs.spyOn(AppStore.Instance, "exportImage").mockImplementation(() => {});
        const {container} = render(
            <HotkeysProvider>
                <HotkeysRegistrar />
                <input />
            </HotkeysProvider>
        );
        const event = press({key: "Dead", code: "KeyE"}, container.querySelector("input")!);
        expect(exportImage).not.toHaveBeenCalled();
        expect(event.defaultPrevented).toBe(false);
    });
});
