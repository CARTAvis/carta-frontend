import {AppStore, type FrameStore} from "stores";

import {ColorbarStore} from "./ColorbarStore";

const CreateColorbar = (scaleMinVal: number, scaleMaxVal: number) => {
    // The colorbar reads the overlay settings of the app.
    void AppStore.Instance;
    const overlayStore = {padding: {top: 0, left: 0}, renderHeight: 500, renderWidth: 500};
    return new ColorbarStore({renderConfig: {scaleMinVal, scaleMaxVal}, overlayStore} as unknown as FrameStore);
};

describe("ColorbarStore numbers", () => {
    test("divides the clip range into round steps", () => {
        const colorbar = CreateColorbar(0, 1);

        expect(colorbar.roundedNumbers).toEqual({numbers: [0.2, 0.4, 0.6, 0.8], precision: 1});
        expect(colorbar.texts).toEqual(["0.2", "0.4", "0.6", "0.8"]);
        expect(colorbar.positions).toHaveLength(4);
    });

    test.each([
        [1, 1.0000000000000004],
        [1, 1.0000000000000002],
        [-1.0000000000000004, -1],
        [1e15, 1e15 + 0.25],
        [1e-300, 1.0000000000000004e-300]
    ])("has only a few numbers, all inside the range, for a clip range from %s to %s", (min, max) => {
        const colorbar = CreateColorbar(min, max);

        const numbers = colorbar.roundedNumbers?.numbers ?? [];
        expect(numbers.length).toBeLessThan(10);
        expect(numbers.every(value => value > min && value < max)).toBe(true);
        expect(colorbar.texts).toHaveLength(numbers.length);
        expect(colorbar.positions).toHaveLength(numbers.length);
    });
});
