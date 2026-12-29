import {NumberNotation} from "enums";

import {formatFittedValue, formatLabel, formatNumber, formatTicks, setNumberFormatSource, withUnit} from "./numberFormat";

function format(value: number, automaticDigits: number, digits = 0, notation = NumberNotation.Automatic) {
    setNumberFormatSource(() => ({digits, notation, extraCoordinateDigits: 0}));
    return formatNumber(value, automaticDigits);
}

afterEach(() => setNumberFormatSource(() => ({digits: 0, notation: NumberNotation.Automatic, extraCoordinateDigits: 0})));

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
        [3e15, 6, "3e+15"],
        [10000000000, 6, "10000000000"],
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
    const ticksOf = (first: number, step: number) => formatTicks(Array.from({length: 5}, (_, i) => first + i * step));
    expect(ticksOf(0, 0.05)).toEqual(["0", "0.05", "0.1", "0.15", "0.2"]);
    // All of them have the same notation.
    expect(ticksOf(0, 0.0005)).toEqual(["0", "0.0005", "0.001", "0.0015", "0.002"]);
    expect(ticksOf(0, 5e7)).toEqual(["0", "5e+7", "1e+8", "1.5e+8", "2e+8"]);
    expect(ticksOf(460700, 100)).toEqual(["460700", "460800", "460900", "461000", "461100"]);
    // A logarithmic axis
    expect(formatTicks([0.1, 1, 10, 1000000])).toEqual(["0.1", "1", "10", "1000000"]);
    expect(ticksOf(59000.1, 0.025)).toEqual(["59000.1", "59000.125", "59000.15", "59000.175", "59000.2"]);
    expect(ticksOf(-2e-7, 1e-7)).toEqual(["-2e-7", "-1e-7", "0", "1e-7", "2e-7"]);
});

test("values that must differ keep their digits, whatever number the user has chosen", () => {
    setNumberFormatSource(() => ({digits: 2, notation: NumberNotation.Automatic, extraCoordinateDigits: 0}));
    expect([formatNumber(59000.125, 8), formatLabel(59000.125, 8)]).toEqual(["59000", "59000.125"]);
});

test("a small value of a fit keeps its digits", () => {
    setNumberFormatSource(() => ({digits: 0, notation: NumberNotation.Automatic, extraCoordinateDigits: 0}));
    expect([230.5380001, 2, 1.23456789e-8, 0, NaN].map(formatFittedValue)).toEqual(["230.538", "2", "1.23457e-8", "0", "NaN"]);
});

test("a factor of the unit does not run into an exponent", () => {
    const unit = "×10⁻¹⁷ erg/s/cm²/Å";
    expect([withUnit("1.2e-5", unit), withUnit("0.12", unit), withUnit("1.2e-5", "Jy/beam"), withUnit("3", undefined)]).toEqual([`(1.2e-5) ${unit}`, `0.12 ${unit}`, "1.2e-5 Jy/beam", "3"]);
});
