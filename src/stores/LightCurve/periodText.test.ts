import type {PeriodResult} from "analysis_wrapper";

import {meaningText, nearestPeak, peakLabels, periodTableOf, periodText, reducePeriodogram, roughPeriod, searchText, warningsOfPeriods} from "./periodText";

const MJY = {unit: "mJy", factor: 1000};

/** The power is 0 but for some frequencies. The frequencies are 0.01, 0.02, … 1 per day. */
const MakeResult = (powers: Record<number, number>, change: Partial<PeriodResult> = {}): PeriodResult => {
    const power = new Float64Array(100);
    for (const [i, value] of Object.entries(powers)) {
        power[Number(i)] = value;
    }
    return {grid: {first: 0.01, step: 0.01, count: 100, isCoarse: false, automatic: [1, 100]}, power, peaks: [], isBetterAtTwice: false, ...change};
};

test("writes a period with the digits that the length of the curve can tell", () => {
    expect(periodText(0.48124912, 1173)).toBe("0.481249");
    expect(periodText(536.4, 3445)).toBe("536");
    expect([0.0123456, 2.049, 1172.6, 3445.2].map(roughPeriod)).toEqual(["0.012", "2", "1173", "3445"]);
});

test("says what a peak may be", () => {
    const alias = (samplingDays: number) => meaningText({kind: "alias", samplingDays});
    expect([0.9973, 1, 0.4986, 0.5, 29.9, 364.9, 0.4993, 7.0001].map(alias)).toEqual([
        "Alias, sampling of 1 sidereal day",
        "Alias, sampling of 1 day",
        "Alias, sampling of 1/2 sidereal day",
        "Alias, sampling of 1/2 day",
        "Alias, sampling of 1 month",
        "Alias, sampling of 1 year",
        "Alias, sampling of 0.4993 d",
        "Alias, sampling of 7 d"
    ]);
    const multiple = (factor: number, isNear = false) => meaningText({kind: "multiple", factor, isNear});
    expect([multiple(2), multiple(2, true), multiple(1 / 2), multiple(3), multiple(1 / 3)]).toEqual(["Twice the period", "Near twice the period", "Half the period", "Three times the period", "A third of the period"]);
    expect(meaningText({kind: "unknown"})).toBe("");
});

test("says how sure the highest peak is", () => {
    const peaks = [{period: 10, power: 0.9, meaning: {kind: "highest"} as const}];
    expect(searchText(MakeResult({}, {peaks, falseAlarm: 1.44e-13}), MJY)).toBe("Highest peak: false alarm probability below 1.4 × 10⁻¹³ · 100 periods tried");
    expect(searchText(MakeResult({}, {peaks, falseAlarm: 0.1234}), MJY)).toBe("Highest peak: false alarm probability below 0.12 · 100 periods tried");
    expect(searchText(MakeResult({}, {peaks, falseAlarm: 0}), MJY)).toContain("below 1.0 × 10⁻⁹⁹");
    expect(searchText(MakeResult({}, {peaks}), MJY)).toBe("100 periods tried");
    const dip = {depth: 0.0123, length: 0.1234, signal: 20.64};
    expect(searchText(MakeResult({}, {peaks, dip}), MJY)).toBe("Highest peak: depth 12.3 mJy · length 0.12 d · signal 20.6 · 100 periods tried");
});

test("warns of what can mislead", () => {
    const highest = {period: 10, power: 0.9, meaning: {kind: "highest"} as const};
    const warnings = (change: Partial<PeriodResult>, span = 100) => warningsOfPeriods(MakeResult({}, {peaks: [highest], ...change}), 30, span);
    expect(warnings({})).toEqual([]);
    expect(warnings({}, 32)).toEqual(["The data cover only 3.2 cycles of the highest peak."]);
    expect(warnings({higherEnd: 100})).toEqual([expect.stringContaining("higher at the longest period, 100 d")]);
    expect(warnings({higherEnd: 1})).toEqual([expect.stringContaining("higher at the shortest period, 1 d")]);
    expect(warnings({isBetterAtTwice: true})).toEqual([expect.stringContaining("the highest peak, 20.0 d. Try × 2.")]);
    expect(warnings({peaks: [highest, {period: 1.1, power: 0.8, meaning: {kind: "alias", samplingDays: 1}}]})).toEqual([expect.stringContaining("(aliases)")]);
    const dip = {depth: 1, length: 1, signal: 5.9};
    expect(warnings({dip})).toEqual(["The dip is weak. With 100 periods tried, a signal below 6 can be noise."]);
    expect(warnings({dip: {...dip, signal: 6}})).toEqual([]);
    const grid = {first: 0.01, step: 1e-5, count: 100001, isCoarse: false, automatic: [1, 100] as [number, number]};
    expect(warnings({dip: {...dip, signal: 6.9}, grid})).toEqual([expect.stringContaining("a signal below 7 can be noise")]);
    expect(warnings({peaks: []})).toEqual(["There is no peak in this range."]);
    expect(warningsOfPeriods({refusal: "few-times", least: 5}, 4, 1)).toEqual(["The search needs at least 5 times. The curve has 4."]);
    expect(warningsOfPeriods({refusal: "range"}, 4, 1)).toHaveLength(1);
});

test("the drawn line keeps each narrow peak", () => {
    const count = 50000;
    const power = new Float64Array(count).fill(0.1);
    power[31234] = 0.9;
    const result = MakeResult({}, {grid: {first: 0.001, step: 0.0002, count, isCoarse: false, automatic: [0.1, 1000]}, power});
    const points = reducePeriodogram(result, -1, 3, 300);
    expect(points.length).toBeLessThanOrEqual(600);
    const highest = points.reduce((most, point) => (point.y > most.y ? point : most));
    expect(highest.y).toBe(0.9);
    expect(10 ** highest.x).toBeCloseTo(1 / (0.001 + 31234 * 0.0002), 10);
    expect(points.every(({x}, i) => !i || x >= points[i - 1].x)).toBe(true);
    // The ends are in the first and the last part.
    expect(points[0].x + 1).toBeLessThan(4 / 300);
    expect(points.at(-1)!.x).toBeCloseTo(3, 10);
    expect(reducePeriodogram(MakeResult({}), 0, 2, 300)).toHaveLength(100);
});

test("the pointer chooses a peak of the table, or else the highest power near it", () => {
    const result = MakeResult({9: 0.9, 49: 0.5}, {peaks: [{period: 10.03, power: 0.9, meaning: {kind: "highest"}}]});
    expect(nearestPeak(result, Math.log10(10.2), 0.02)).toBe(10.03);
    expect(nearestPeak(result, Math.log10(2.02), 0.02)).toBeCloseTo(2, 10);
});

test("saves all periods with their power", () => {
    const table = periodTableOf(MakeResult({9: 0.9}, {peaks: [{period: 10, power: 0.9, meaning: {kind: "highest"}}]}), ["Region 1"], 100).split("\n");
    expect(table.slice(0, 4)).toEqual(["# Region 1", "# Peak: 10.00 d, power 0.900. Highest peak", "# period_d\tpower", "100\t0"]);
    expect(table[12]).toBe("10\t0.9");
});

test("peaks beside each other share a label", () => {
    const peak = (period: number, power: number) => ({period, power, meaning: {kind: "unknown"} as const});
    expect(peakLabels([peak(10, 0.9), peak(1, 0.5), peak(1.01, 0.4)], 0.02)).toEqual([
        {x: 1, y: 0.9, text: "1"},
        {x: 0, y: 0.5, text: "2, 3"}
    ]);
});
