import type {FrameStore} from "stores/Frame";

import "stores";

import {inputCommentsOf, pixelCommentsOf} from "./pixelComments";
import {withPlanes} from "./planes.fixture";

const CUBE = {
    filename: "cube.fits",
    stokesNumbers: [0, 1],
    polarizationInfo: ["Stokes I", "Stokes Q"],
    unitOf: () => "Jy/beam",
    placeAxes: [{axis: 3, name: "TIME", length: 5}],
    getRegionProperties: () => ["circle"]
};
const MASKS = [{stokes: 1, min: 0.1, isInsideHidden: false}];

describe("the lines of an exported file", () => {
    test("say which masks and places its results have, and nothing for an image without them", () => {
        const plain = withPlanes({...CUBE}) as unknown as FrameStore;
        expect(inputCommentsOf(plain, 1, {profile: plain.chosen.pixels})).toEqual(["circle"]);

        const frame = withPlanes({...CUBE}, {masks: MASKS, axisPositions: new Map([[3, 2]])}) as unknown as FrameStore;
        const {pixels} = frame.chosen;
        const lines = ["circle", "TIME: 2", "masked pixels: below 0.1 Jy/beam (Stokes Q)"];
        // The image can have other pixels by now.
        frame.pixelChanges.choose({masks: []});
        frame.pixelChanges.confirm({masks: []});
        expect(inputCommentsOf(frame, 1, {profile: pixels})).toEqual(lines);
        expect(inputCommentsOf(frame, 1, {"Stokes Q": pixels, "Stokes U": pixels})).toEqual(lines);
        expect(inputCommentsOf(frame, 1, {profile: undefined})).toEqual(["circle"]);
    });

    test("say which result they are of, while the results are of different pixels", () => {
        const frame = withPlanes({...CUBE}, {masks: MASKS}) as unknown as FrameStore;
        const others = frame.pixelChanges.of({masks: [], axisPositions: new Map()});
        expect(inputCommentsOf(frame, 1, {"Stokes Q": frame.chosen.pixels, "Stokes U": others})).toEqual(["circle", "Stokes Q: masked pixels: below 0.1 Jy/beam (Stokes Q)", "Stokes U: no masked pixels"]);
    });

    test("name the image if the file has several, and leave out the axis that the results go along", () => {
        const {chosen} = withPlanes({...CUBE}, {masks: MASKS, axisPositions: new Map([[3, 2]])}) as unknown as FrameStore;
        expect(pixelCommentsOf(chosen.pixels, {isImageNamed: true})).toEqual(["TIME of cube.fits: 2", "masked pixels of cube.fits: below 0.1 Jy/beam (Stokes Q)"]);
        expect(pixelCommentsOf(chosen.pixels, {axisOfResults: 3})).toEqual(["masked pixels: below 0.1 Jy/beam (Stokes Q)"]);
    });
});
