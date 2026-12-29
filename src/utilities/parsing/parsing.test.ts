import {CARTA} from "carta-protobuf";

import {getComparisonOperatorAndValue} from "./parsing";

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

    test("gives the exact values of large whole numbers", () => {
        expect(getComparisonOperatorAndValue("== 5853498713190525697").wholeValues).toEqual([BigInt("5853498713190525697")]);
        expect(getComparisonOperatorAndValue("1 .. +9007199254740993").wholeValues).toEqual([BigInt("1"), BigInt("9007199254740993")]);
        expect(getComparisonOperatorAndValue("1.5 .. 9007199254740993").wholeValues).toBeUndefined();
        expect(getComparisonOperatorAndValue("== 5e18").wholeValues).toBeUndefined();
    });

    test.each(["", "5", ">", ">1,000", "> 1e", "<5Jy", "a..b", "1..", "1..2..3", "1>2", "5<", "> 1 2", ">=1e999", "1..2e999"])("refuses '%s'", filter => {
        expect(getComparisonOperatorAndValue(filter).values).toEqual([]);
    });
});
