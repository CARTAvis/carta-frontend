import {CARTA} from "carta-protobuf";

import {getComparisonOperatorAndExactValue, getComparisonOperatorAndValue, parseExactInteger} from "./parsing";

describe("getComparisonOperatorAndValue", () => {
    test.each([
        ["== 5", CARTA.ComparisonOperator.Equal, [5]],
        ["!=-2.5", CARTA.ComparisonOperator.NotEqual, [-2.5]],
        ["< 1e-5", CARTA.ComparisonOperator.Lesser, [1e-5]],
        ["<=+.5", CARTA.ComparisonOperator.LessorOrEqual, [0.5]],
        ["> 1e5", CARTA.ComparisonOperator.Greater, [1e5]],
        [">= 1.4E9", CARTA.ComparisonOperator.GreaterOrEqual, [1.4e9]],
        ["1e-3 .. 2.E+3", CARTA.ComparisonOperator.RangeOpen, [1e-3, 2e3]],
        ["-1...1", CARTA.ComparisonOperator.RangeClosed, [-1, 1]]
    ])("reads %s", (filter, operator, values) => {
        expect(getComparisonOperatorAndValue(filter)).toEqual({operator, values});
    });

    test.each(["", "5", ">", ">1,000", "> 1e", "<5Jy", "a..b", "1..", "1..2..3", "1>2", "5<", "> 1 2", ">=1e999", "1..2e999"])("refuses '%s'", filter => {
        expect(getComparisonOperatorAndValue(filter).values).toEqual([]);
    });
});

describe("getComparisonOperatorAndExactValue", () => {
    test.each([
        ["== 3462352802052894085", CARTA.ComparisonOperator.Equal, [BigInt("3462352802052894085")]],
        ["-9007199254740993..5", CARTA.ComparisonOperator.RangeOpen, [BigInt("-9007199254740993"), 5]],
        ["== 3462352802052894085.0", CARTA.ComparisonOperator.Equal, [BigInt("3462352802052894085")]],
        ["<= -9.007199254740993e15", CARTA.ComparisonOperator.LessorOrEqual, [BigInt("-9007199254740993")]],
        ["> 1.5e18", CARTA.ComparisonOperator.Greater, [1.5e18]]
    ])("reads %s", (filter, operator, values) => {
        expect(getComparisonOperatorAndExactValue(filter)).toEqual({operator, values});
    });

    test.each(["", "5", "> 3462352802052894085x", "1..2..3"])("refuses '%s'", filter => {
        expect(getComparisonOperatorAndExactValue(filter).values).toEqual([]);
    });
});

describe("parseExactInteger", () => {
    test.each(["42", " -7 ", "+5", "12.9", "0x1F", "9007199254740991", "", "n/a"])("reads '%s' as parseInt does", text => {
        expect(parseExactInteger(text)).toBe(parseInt(text));
    });

    test.each([
        ["9007199254740993", "9007199254740993"],
        [" 3462352802052894085 ", "3462352802052894085"],
        ["-9223372036854775808", "-9223372036854775808"],
        ["+9007199254740993", "9007199254740993"],
        ["0x20000000000001", "9007199254740993"]
    ])("keeps every digit of '%s'", (text, expected) => {
        expect(parseExactInteger(text)).toBe(BigInt(expected));
    });
});
