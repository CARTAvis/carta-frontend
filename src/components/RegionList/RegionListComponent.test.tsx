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

    test("shows nothing for a center that is not a number", () => {
        const region = {center: {x: NaN, y: 1}} as unknown as RegionStore;
        const {container} = render(<RegionPixelCenter region={region} />);
        expect(container.textContent).toBe("");
    });
});
