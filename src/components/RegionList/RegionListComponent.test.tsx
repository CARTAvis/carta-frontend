import {act, render} from "@testing-library/react";
import {observable, runInAction} from "mobx";

import type {RegionStore} from "stores/Frame";

import {RegionPixelCenter} from "./RegionListComponent";

describe("RegionPixelCenter", () => {
    test("follows the center of a region that moves without the Region List rendering again, as the cursor region of a PV preview does", () => {
        const region = observable({center: {x: 1, y: 54.5}});
        const {container} = render(<RegionPixelCenter region={region as unknown as RegionStore} />);
        expect(container.textContent).toBe("(1.0, 54.5)");

        act(() => runInAction(() => (region.center = {x: 12, y: 30})));

        expect(container.textContent).toBe("(12.0, 30.0)");
    });

    test("shows Invalid when the center stops being a number, as the row does", () => {
        const region = observable({center: {x: 1, y: 2}});
        const {container} = render(<RegionPixelCenter region={region as unknown as RegionStore} />);

        act(() => runInAction(() => (region.center = {x: NaN, y: 2})));

        expect(container.textContent).toBe("Invalid");
    });
});
