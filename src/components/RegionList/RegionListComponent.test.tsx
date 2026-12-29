import {act, render} from "@testing-library/react";
import {observable, runInAction} from "mobx";

import {SystemType} from "enums";
import {AppStore} from "stores";
import {CURSOR_REGION_ID, type FrameStore, type RegionStore} from "stores/Frame";

import {RegionCenter} from "./RegionListComponent";

describe("RegionCenter", () => {
    // Loading "stores" first keeps the import cycle of "stores/Frame" in order
    beforeAll(() => void AppStore.Instance);

    const regionOf = (regionId: number) => observable({regionId, center: {x: 1, y: 54.5}});
    const frameOf = (infoWCS: {x: string; y: string} | null) => observable({isValidWcs: false, isNormalImage: infoWCS === null, cursorInfo: {infoWCS}});
    const renderCenter = (region: ReturnType<typeof regionOf>, frame: ReturnType<typeof frameOf>) => render(<RegionCenter region={region as unknown as RegionStore} frame={frame as unknown as FrameStore} />).container;

    test("shows the world coordinates of the cursor in an image without celestial coordinates, and follows them, as in a PV preview", () => {
        const frame = frameOf({x: "0.5", y: "3.2"});
        const container = renderCenter(regionOf(CURSOR_REGION_ID), frame);
        expect(container.innerHTML).toBe("0.5<br>3.2");

        act(() => runInAction(() => (frame.cursorInfo.infoWCS = {x: "0.5", y: "4.1"})));

        expect(container.innerHTML).toBe("0.5<br>4.1");
    });

    test("shows the pixel center when the image has no world coordinates, and follows it without the Region List rendering again", () => {
        const region = regionOf(CURSOR_REGION_ID);
        const container = renderCenter(region, frameOf(null));
        expect(container.textContent).toBe("(1.0, 54.5)");

        act(() => runInAction(() => (region.center = {x: 12, y: 30})));

        expect(container.textContent).toBe("(12.0, 30.0)");
    });

    test("shows another region of such an image in pixels, with the unit", () => {
        expect(renderCenter(regionOf(1), frameOf({x: "0.5", y: "3.2"})).textContent).toBe("(1.0, 54.5) px");
    });

    test("shows pixels in an image with world coordinates when the overlay shows image coordinates", () => {
        const {global} = AppStore.Instance.overlaySettings;
        const system = global.system;
        const frame = {isValidWcs: true, isNormalImage: true, wcsInfoForTransformation: 1, cursorInfo: {infoWCS: null}};
        act(() => runInAction(() => (global.system = SystemType.Image)));
        expect(renderCenter(regionOf(1), frame as never).textContent).toBe("(1.0, 54.5)");
        act(() => runInAction(() => (global.system = system)));
    });

    test("shows Invalid when the center stops being a number", () => {
        const region = regionOf(CURSOR_REGION_ID);
        const container = renderCenter(region, frameOf({x: "0.5", y: "3.2"}));

        act(() => runInAction(() => (region.center = {x: NaN, y: 2})));

        expect(container.textContent).toBe("Invalid");
    });
});
