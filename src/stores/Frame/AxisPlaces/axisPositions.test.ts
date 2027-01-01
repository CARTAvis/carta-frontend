import type {CARTA} from "carta-protobuf";

import {checkPositions, openedPositionsOf, placeAxesOf} from "./axisPositions";

describe("the axes of an image with places to choose", () => {
    // RA, DEC, FREQ, STOKES, an axis with one pixel, TIME and BEAM
    const description = {axes: [9, 8, 5, 4, 1, 10, 3].map(length => ({length})), selectedAxes: {x: 0, y: 1, channel: 2, stokes: 3, positions: [{axis: 5, index: 2}]}};

    test("are those with more than one place that have no other use, at the places that the image was opened at", () => {
        expect(Array.from(openedPositionsOf(description))).toEqual([
            [5, 2],
            [6, 0]
        ]);
        const {x, y, channel, stokes} = description.selectedAxes;
        for (const other of [undefined, {axes: description.axes}, {axes: description.axes.slice(0, 4), selectedAxes: {x, y, channel, stokes}}] as CARTA.ImageDescription.$Properties[]) {
            expect([placeAxesOf(other).size, openedPositionsOf(other).size]).toEqual([0, 0]);
        }
    });

    test.each([
        [2, 1, "Axis 2 of the image has no other places"],
        [9, 0, "Axis 9 of the image has no other places"],
        [5, 10, "Axis 5 of the image has the places 0 to 9, but not 10"],
        [5, 1.5, "but not 1.5"]
    ])("do not include axis %d at %d", (axis, index, message) => {
        expect(() => checkPositions(new Map([[axis, index]]), placeAxesOf(description))).toThrow(message);
    });
});
