import {getLogTicks} from "./logTicks";

const LabelsOf = (from: number, to: number) => getLogTicks(Math.log10(from), Math.log10(to)).map(({label}) => label);

test("the marks are round values at the places of their logarithms", () => {
    expect(getLogTicks(0.5, 2)).toEqual([5, 10, 20, 50, 100].map(value => ({value: Math.log10(value), label: `${value}`})));
    expect(LabelsOf(0.004, 0.3)).toEqual(["0.005", "0.01", "0.02", "0.05", "0.1", "0.2"]);
    expect(LabelsOf(0.5, 2e4)).toEqual(["1", "10", "100", "1000", "10000"]);
});

test("a short or a very long axis has a few marks too", () => {
    expect(LabelsOf(20.5, 27.2)).toEqual(["22", "24", "26"]);
    expect(LabelsOf(100.01, 100.06)).toEqual(["100.02", "100.04", "100.06"]);
    expect(LabelsOf(1e-10, 1e10).length).toBeLessThanOrEqual(8);
    expect(LabelsOf(0.9e6, 1.1e8)).toContain("1e+7");
    expect(getLogTicks(1, 1)).toEqual([]);
    expect(getLogTicks(-Infinity, 1)).toEqual([]);
});
