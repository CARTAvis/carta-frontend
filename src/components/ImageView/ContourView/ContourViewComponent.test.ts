import {getContourZoomParameters, normalViewContourChannel} from "./ContourViewComponent";

describe("contour zoom parameters", () => {
    test("preserves screen-space thickness for independent axis zoom", () => {
        expect(getContourZoomParameters({x: 2, y: 4}, 1.5)).toEqual({pixelAspectRatio: 0.75, zoomY: 4});
    });

    test("includes the spatial transform scale in the screen-space zoom", () => {
        expect(getContourZoomParameters({x: 2, y: 4}, 1.5, 0.5)).toEqual({pixelAspectRatio: 0.75, zoomY: 2});
    });
});

describe("normalViewContourChannel", () => {
    test("draws the contours of the channel on screen", () => {
        expect(normalViewContourChannel({channel: 4, hasCurrentContours: true, contourProgress: 0.5}, false)).toBe(4);
    });

    test("draws nothing while the image holds the contours of another channel or Stokes", () => {
        // The contours of a new channel can arrive before its tiles, and old contours stay until new ones arrive.
        expect(normalViewContourChannel({channel: 4, hasCurrentContours: false, contourProgress: 1}, false)).toBeUndefined();
    });

    test("draws only complete contours during playback", () => {
        expect(normalViewContourChannel({channel: 4, hasCurrentContours: true, contourProgress: 0.5}, true)).toBeUndefined();
        expect(normalViewContourChannel({channel: 4, hasCurrentContours: true, contourProgress: 1}, true)).toBe(4);
    });
});
