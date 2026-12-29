import {createAsinhAxis, getAsinhSettings, getRoundValue} from "./asinhAxis";

describe("getAsinhSettings", () => {
    test("takes the center and the width from the noise", () => {
        const settings = getAsinhSettings({median: 10, q1: 10 - 0.6745 * 2}, {min: 0, max: 500});
        expect(settings?.center).toBe(10);
        expect(settings?.width).toBeCloseTo(2);
    });

    test("uses a part of the longer side when half of the pixels are the same", () => {
        expect(getAsinhSettings({median: 0, q1: 0}, {min: -3, max: 50})).toEqual({center: 0, width: 50 * 1e-4});
    });

    test.each([
        ["one value", {median: 3, q1: 3}, {min: 3, max: 3}],
        ["no pixels", {median: 0, q1: 0}, {min: 0, max: 0}],
        ["NaN", {median: NaN, q1: NaN}, {min: NaN, max: NaN}],
        ["an infinite value", {median: 0, q1: 0}, {min: 0, max: Infinity}]
    ])("gives nothing for %s", (_, quantiles, range) => {
        expect(getAsinhSettings(quantiles, range)).toBeUndefined();
    });
});

test.each([
    [-1, 2, 0],
    [6e-5, 3e-4, 1e-4],
    [230, 870, 500],
    [-870, -230, -500],
    [1012, 1019, 1015],
    [1012, 1014, 1012],
    [0.99, 1.02, 1],
    [99, 101, 100],
    [0.2, 0.35, 0.2],
    [5, 5, 5]
])("the roundest value from %d to %d is %d", (min, max, expected) => {
    expect(getRoundValue(min, max)).toBeCloseTo(expected, 10);
});

describe("createAsinhAxis", () => {
    const ticksOf = (center: number, width: number, min: number, max: number) => {
        const axis = createAsinhAxis({center, width});
        return axis.getTicks(axis.toPosition(min), axis.toPosition(max));
    };

    test("goes from a value to its position and back", () => {
        const axis = createAsinhAxis({center: -4, width: 0.1});
        for (const value of [-1e4, -4, 0, 3e5]) {
            expect(axis.toValue(axis.toPosition(value))).toBeCloseTo(value, 6);
        }
        expect(axis.toPosition(-4)).toBe(0);
    });

    test("has round ticks, also at negative values, in rising order", () => {
        const labels = ticksOf(0, 1e-5, -4e-5, 0.014).map(({label}) => label);
        expect(labels).toEqual(["-1e-5", "0", "5e-5", "2e-4", "0.001", "0.01"]);
        const positions = ticksOf(0, 1e-5, -4e-5, 0.014).map(({value}) => value);
        expect(positions).toEqual([...positions].sort((a, b) => a - b));
    });

    test("has round ticks near a background far from zero, and in a narrow range", () => {
        expect(
            ticksOf(1000, 12, 950, 60000)
                .map(({label}) => Number(label))
                .every(label => label % 10 === 0)
        ).toBe(true);
        expect(new Set(ticksOf(0, 1, 230, 231).map(({label}) => label)).size).toBe(6);
        expect(ticksOf(0, 1, 5, 5)).toEqual([]);
    });
});
