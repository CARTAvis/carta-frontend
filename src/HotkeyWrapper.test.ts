import {rs} from "@rstest/core";

import {AppStore, type FrameStore} from "stores";

import {HotkeyService} from "./HotkeyWrapper";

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

describe("HotkeyService.getImageDeltaForKeyboardMove", () => {
    const renderSize = {renderWidth: 200, renderHeight: 100};
    const reference = {...renderSize, zoomLevel: 2, requiredFrameView: {xMin: 0, xMax: 100, yMin: 10, yMax: 60}};
    const matched = {
        ...renderSize,
        zoomLevel: 2,
        // The view of a rotated image is the box around the view of the reference
        requiredFrameView: {xMin: 0, xMax: 300, yMin: 0, yMax: 300},
        spatialReference: reference,
        spatialTransform: {scale: 0.5, rotation: Math.PI / 6, isFlipped: true}
    };

    test.each([
        ["an image without matching", reference, true, {x: 2, y: 1}],
        ["a matched image", matched, true, {x: 2, y: 1}],
        ["an image without matching, for a fine step", reference, false, {x: 4, y: 2}],
        ["a matched image, for a fine step of one of its own pixels", matched, false, {x: 2, y: 1}],
        ["a matched image without a size", {...matched, renderWidth: 0}, true, {x: 4, y: 2}]
    ])("gives the direction on the screen on %s", (_case, frame, shouldScaleWithZoom, expectedDelta) => {
        expect(HotkeyService.getImageDeltaForKeyboardMove(frame as unknown as FrameStore, 2, 1, 2, shouldScaleWithZoom)).toEqual(expectedDelta);
    });
});
