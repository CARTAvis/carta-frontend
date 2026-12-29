import {NumberNotation} from "enums";

import {formatNumber, getTickDigits, setNumberFormatSource} from "./numberFormat";

function format(value: number, automaticDigits: number, digits = 0, notation = NumberNotation.Automatic) {
    setNumberFormatSource(() => ({digits, notation, extraCoordinateDigits: 0}));
    return formatNumber(value, automaticDigits);
}

describe("formatNumber", () => {
    test.each([
        [0.159476, 6, "0.159476"],
        [2.209017538673e-10, 13, "2.209017538673e-10"],
        [1.5e-20, 6, "1.5e-20"],
        [-0.00123, 3, "-0.00123"],
        [0.00012, 3, "1.2e-4"],
        [200000, 13, "200000"],
        [100, 6, "100"],
        // A pixel of 64 bits keeps all digits, and one of 32 bits shows no digits that it does not have.
        [9007199254740991, 6, "9007199254740991"],
        [1234567890123, 6, "1234567890123"],
        [Math.fround(1590000025600), 9, "1.59000009e+12"],
        [Math.fround(16777216), 6, "16777216"],
        [-0, 6, "0"],
        [123456.7, 6, "1.23457e+5"],
        [0, 6, "0"],
        [NaN, 6, "NaN"],
        [Infinity, 6, "Infinity"]
    ])("automatic: %d with %d digits is %s", (value, digits, expected) => {
        expect(format(value, digits)).toBe(expected);
    });

    test.each<[number, number, NumberNotation, string]>([
        [0.1, 3, NumberNotation.Automatic, "0.100"],
        [9.996, 3, NumberNotation.Automatic, "10.0"],
        [1234.5, 3, NumberNotation.Decimal, "1235"],
        [1.5e-7, 3, NumberNotation.Decimal, "0.000000150"],
        [0.159476, 3, NumberNotation.Scientific, "1.59e-1"],
        [0, 3, NumberNotation.Scientific, "0.00e+0"]
    ])("%d with %d digits, %s, is %s", (value, digits, notation, expected) => {
        expect(format(value, 6, digits, notation)).toBe(expected);
    });
});

test("ticks have as many digits as they need to differ", () => {
    const ticksOf = (first: number, step: number) => Array.from({length: 5}, (_, i) => format(first + i * step, getTickDigits(first + i * step, step)));
    expect(ticksOf(0, 0.05)).toEqual(["0", "0.05", "0.1", "0.15", "0.2"]);
    expect(ticksOf(59000.1, 0.025)).toEqual(["59000.1", "59000.125", "59000.15", "59000.175", "59000.2"]);
    expect(ticksOf(-2e-7, 1e-7)).toEqual(["-2e-7", "-1e-7", "0", "1e-7", "2e-7"]);
});

test("values that must differ keep their digits, whatever number the user has chosen", () => {
    setNumberFormatSource(() => ({digits: 2, notation: NumberNotation.Automatic, extraCoordinateDigits: 0}));
    expect([formatNumber(59000.125, 8), formatNumber(59000.125, 8, 8)]).toEqual(["59000", "59000.125"]);
});
