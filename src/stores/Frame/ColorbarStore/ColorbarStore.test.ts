import {describe, expect, test} from "@rstest/core";

import {OverlaySettings} from "stores";
import type {FrameStore} from "stores/Frame";

import {ColorbarStore} from "./ColorbarStore";

function numbersOf(scaleMinVal: number, scaleMaxVal: number) {
    const frame = {renderConfig: {scaleMinVal, scaleMaxVal}, overlayStore: {padding: {top: 0, left: 0}, renderHeight: 500, renderWidth: 500}};
    return new ColorbarStore(frame as unknown as FrameStore).roundedNumbers?.numbers;
}

describe("the numbers of a colorbar", () => {
    test("are in the clip range", () => {
        expect(OverlaySettings.Instance.colorbar.tickDensity).toBe(1);
        expect(numbersOf(0, 1)).toEqual([0.2, 0.4, 0.6, 0.8]);
    });

    test.each([
        [1, 1 + 4 * Number.EPSILON],
        [-1 - 4 * Number.EPSILON, -1],
        [1e20, 1e20 + 65536],
        [0.1, 0.1 + 3e-17]
    ])("come to an end if the range from %s to %s has only a few numbers", (min, max) => {
        expect(numbersOf(min, max)?.length ?? 0).toBeLessThan(20);
    });
});
