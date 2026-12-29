import {runInAction} from "mobx";

import {formatNumber, NUMBER_FORMAT, type NumberNotation} from "./numberFormat";

function format(value: number, automaticDigits: number, digits = 0, notation: NumberNotation = "automatic") {
    runInAction(() => Object.assign(NUMBER_FORMAT, {digits, notation}));
    return formatNumber(value, automaticDigits);
}

describe("formatNumber", () => {
    afterEach(() => runInAction(() => Object.assign(NUMBER_FORMAT, {digits: 0, notation: "automatic"})));

    test.each([
        [0.159476, 6, "0.159476"],
        [2.209017538673e-10, 13, "2.209017538673e-10"],
        [1.5e-20, 6, "1.5e-20"],
        [-0.00123, 3, "-0.00123"],
        [0.00012, 3, "1.2e-4"],
        [200000, 13, "200000"],
        [100, 6, "100"],
        [123456.7, 6, "1.23457e+5"],
        [0, 6, "0"],
        [NaN, 6, "NaN"],
        [Infinity, 6, "Infinity"]
    ])("automatic: %d with %d digits is %s", (value, digits, expected) => {
        expect(format(value, digits)).toBe(expected);
    });

    test.each<[number, number, NumberNotation, string]>([
        [0.1, 3, "automatic", "0.100"],
        [9.996, 3, "automatic", "10.0"],
        [1234.5, 3, "decimal", "1235"],
        [1.5e-7, 3, "decimal", "0.000000150"],
        [0.159476, 3, "scientific", "1.59e-1"],
        [0, 3, "scientific", "0.00e+0"]
    ])("%d with %d digits, %s, is %s", (value, digits, notation, expected) => {
        expect(format(value, 6, digits, notation)).toBe(expected);
    });
});
