import {describeMask, maskProblemOf} from "./imageMask";

describe("a mask by value", () => {
    test.each([
        [{}, "at least one"],
        [{min: NaN}, "must be a number"],
        [{min: 2, max: 1}, "must not be larger"],
        [{min: 1, max: 1}, undefined],
        [{max: 0}, undefined]
    ])("%j has the problem: %s", (range, problem) => {
        if (problem) {
            expect(maskProblemOf(range)).toContain(problem);
        } else {
            expect(maskProblemOf(range)).toBeUndefined();
        }
    });

    test.each([
        [{min: 0.1}, "below 0.1 Jy", "0.1 Jy and above"],
        [{max: 3}, "above 3 Jy", "3 Jy and below"],
        [{min: 0.1, max: 3}, "outside 0.1 – 3 Jy", "from 0.1 to 3 Jy"]
    ])("%j says what it hides", (range, outside, inside) => {
        expect(describeMask({stokes: 0, isInsideHidden: false, ...range}, "Jy")).toBe(outside);
        expect(describeMask({stokes: 0, isInsideHidden: true, ...range}, "Jy")).toBe(inside);
    });
});
