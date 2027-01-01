import type {FrameStore} from "stores/Frame";

import "stores";

import {inputCommentsOf} from "./pixelComments";
import {withPlanes} from "./planes.fixture";

const CUBE = {
    stokesNumbers: [0, 1],
    polarizationInfo: ["Stokes I", "Stokes Q"],
    unitOf: () => "Jy/beam",
    placeAxes: [{axis: 3, name: "TIME", length: 5}],
    getRegionProperties: () => ["circle"]
};

test("an exported file says which masks and places were used, and nothing for an image without them", () => {
    expect(inputCommentsOf(withPlanes({...CUBE}) as unknown as FrameStore, 1)).toEqual(["circle"]);

    const masks = [{stokes: 1, min: 0.1, isInsideHidden: false}];
    const frame = withPlanes({...CUBE}, {masks, axisPositions: new Map([[3, 2]])}) as unknown as FrameStore;
    expect(inputCommentsOf(frame, 1)).toEqual(["circle", "TIME: 2", "masked pixels: below 0.1 Jy/beam (Stokes Q)"]);

    // A mask that the backend did not get yet was not used.
    frame.pixelChanges.choose({masks: []});
    expect(inputCommentsOf(frame, 1)).toHaveLength(3);
});
