import {PointShape} from "enums";

import {halfHeightOf, type PlotStrip, roundMark} from "./plotStrip";

test("the mark is a round number below the edge", () => {
    expect([0.8, 0.5, 0.49, 1, 23, 7e-6].map(roundMark)).toEqual([0.5, 0.5, 0.2, 1, 20, 5 * 10 ** -6]);
});

test("the strip shows the farthest point in the range, at both sides of the middle", () => {
    const points = [
        {x: 1, y: 0.8, color: ""},
        {x: 2, y: 1.1, color: ""},
        {x: 3, y: 9, color: ""},
        {x: 2, y: NaN, color: ""}
    ];
    const strip: PlotStrip = {height: 62, label: "", middle: 1, series: [{shape: PointShape.Circle, radius: 2, points}]};
    expect(halfHeightOf(strip, 0, 2.5)).toBeCloseTo(0.23);
    expect(halfHeightOf({...strip, series: []}, 0, 2.5)).toBe(1);
});
