import {type Mock} from "@rstest/core";
import * as AST from "ast_wrapper";

import {TimeScale} from "enums";

import {parseOptionalNumber, parseTime} from "./typedNumbers";

test("a limit is any number, or nothing", () => {
    expect(["5", " -2.5 ", "1e-3", ""].map(text => parseOptionalNumber(text)?.value)).toEqual([5, -2.5, 0.001, undefined]);
    expect(parseOptionalNumber(" ")).toEqual({value: undefined});
    expect(["five", "5,5", "Infinity"].map(parseOptionalNumber)).toEqual(Array(3).fill(undefined));
});

test("a start time is a date, an MJD or a JD", () => {
    (AST.parseDateToMJD as Mock).mockImplementation((text: string) => Date.parse(`${text}Z`) / 86400e3 + 40587);
    (AST.convertMJD as Mock).mockImplementation(mjd => mjd);
    const mjdOf = (text: string) => parseTime(text, TimeScale.UTC)?.value;
    for (const text of ["2018-06-16", "2018-06-16 00:00", "2018-06-16T00:00:00", " 58285 ", "2458285.5"]) {
        expect(mjdOf(text)).toBeCloseTo(58285, 9);
    }
    expect(mjdOf("2018-06-16 10:35:02")).toBeCloseTo(58285 + 38102 / 86400, 9);
    expect(parseTime(" ", TimeScale.UTC)).toEqual({value: undefined});
    for (const text of ["2018", "2018-13-01", "June 2018", "-5", "2018-06-16 25:00"]) {
        expect(parseTime(text, TimeScale.UTC)).toBeUndefined();
    }
});
