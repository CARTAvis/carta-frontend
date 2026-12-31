import type {CurveFitResult, FittedNumber} from "analysis_wrapper";

import {derivedRows, MODELS, numberText, reportOf, shortResult, statisticsText, transitCorners, trialName, warningsOfFit} from "./fitText";

const MJY = {unit: "mJy", factor: 1000};
const MakeNumber = (value: number, error?: number, state: FittedNumber["state"] = "free"): FittedNumber => ({value, error, state});
const MakeResult = (change: Partial<CurveFitResult>): CurveFitResult => ({
    parameters: [],
    derived: [],
    reference: 58600,
    chiSquared: 40,
    count: 46,
    freeCount: 5,
    chance: 0.5,
    errorScale: 1,
    bic: 60,
    hasConverged: true,
    isNarrow: false,
    isNearlyStraight: false,
    isRiseUnresolved: false,
    hasNoPeak: false,
    isRiseUncertain: false,
    isPlateauUncertain: false,
    isBreakUncertain: false,
    ...change
});

test("the short result has the unit of the plot, and a time as MJD", () => {
    const gaussian = MakeResult({parameters: [MakeNumber(0, 1e-5), MakeNumber(0.00814, 0.00014), MakeNumber(58617.8612, 0.32), MakeNumber(12.34, 0.56)]});
    expect(shortResult("gaussian", 2, gaussian, MJY)).toBe("peak at MJD 58617.86 ± 0.32 · FWHM 12.34 ± 0.56 d");
    expect(shortResult("gaussian", 2, gaussian, MJY, true)).toBe("peak at MJD 58617.86");
    expect(shortResult("line", 2, MakeResult({parameters: [MakeNumber(0.004, 1e-5), MakeNumber(-1.234e-4, 2e-6)], derived: [MakeNumber(-0.03, 0.001)]}), MJY)).toBe("slope -0.1234 ± 0.0020 mJy/d");
    const parabola = (...derived: FittedNumber[]) => shortResult("polynomial", 2, MakeResult({parameters: [1, 1, 1].map(value => MakeNumber(value)), derived}), MJY);
    const none = MakeNumber(NaN);
    expect(parabola(MakeNumber(58618.8, 0.2), MakeNumber(0.0081, 0.0001), none, none)).toBe("maximum 8.10 ± 0.10 mJy at MJD 58618.80 ± 0.20");
    expect(parabola(none, none, MakeNumber(58618.8, 0.2), MakeNumber(0.0081, 0.0001))).toMatch(/^minimum 8\.10/);
    expect(parabola(none, none, none, none)).toBe("degree 2");
});

test("χ² is only for values with errors", () => {
    expect(statisticsText(MakeResult({chiSquared: 857.4}))).toBe("χ² = 857 for 46 points and 5 parameters: ratio 20.9");
    expect(statisticsText(MakeResult({chance: undefined, freeCount: 1}))).toBe("46 points and 1 parameter");
});

test("warns of a model that does not follow the points, and of errors that are too large", () => {
    const of = (change: Partial<CurveFitResult>) => warningsOfFit(MakeResult(change), 46, false);
    expect(of({})).toEqual([]);
    expect(of({chiSquared: 857.4, chance: 1e-150, errorScale: 4.57})).toEqual(["The model does not follow the points within their errors (ratio 20.9, expected about 1). The errors are multiplied by 4.6, but they can still be too small."]);
    expect(of({chance: 0.9999})[0]).toMatch(/closer to the model/);
    expect(of({hasConverged: false, isNarrow: true, isNearlyStraight: true, isRiseUnresolved: true})).toHaveLength(4);
    expect(warningsOfFit({refusal: "few-times", least: 6}, 4, false)).toEqual(["This model needs at least 6 times. The curve has 4."]);
    expect(warningsOfFit({refusal: "degree"}, 4, false)).toEqual(["The degree is too high for these times."]);
});

test("the report has each number with its unit, and says which ones have no error", () => {
    const flare = MakeResult({
        parameters: [MakeNumber(0.001, 1e-4), MakeNumber(0.02, 1e-3), MakeNumber(58600.5, 0.1), MakeNumber(0.25, undefined, "fixed"), MakeNumber(12, undefined, "limit")],
        derived: [MakeNumber(8.5, 0.5), MakeNumber(0.245, 0.01)]
    });
    expect(reportOf("flare", 2, flare, MJY)).toEqual([
        "Flare",
        "Constant (mJy): 1.00 ± 0.10",
        "Amplitude (mJy): 20.0 ± 1.0",
        "Time of peak (MJD): 58600.50 ± 0.10",
        "Rise time (d): 0.25 (fixed)",
        "Decay time (d): 12 (at limit)",
        "Width at half height (d): 8.50 ± 0.50",
        "Area (mJy d): 245 ± 10",
        "χ² = 40 for 46 points and 5 parameters: ratio 1.0"
    ]);
    expect(reportOf("polynomial", 2, MakeResult({parameters: [MakeNumber(1, 0.1), MakeNumber(1, 0.1), MakeNumber(1, 0.1)], derived: [NaN, NaN, NaN, NaN].map(value => MakeNumber(value))}), {unit: "K", factor: 1})).toEqual([
        "Polynomial, degree 2",
        "Value at the reference time (K): 1.00 ± 0.10",
        "Coefficient 1 (K/d): 1.00 ± 0.10",
        "Coefficient 2 (K/d²): 1.00 ± 0.10",
        "Reference time (MJD): 58600.00000",
        expect.stringMatching(/^χ²/)
    ]);
});

test("the change of a line is for a year, or for a day if it is fast", () => {
    const textOf = (rate: number) => {
        const [{info, number}] = derivedRows("line", 1, MakeResult({derived: [MakeNumber(rate, rate / 10)]}));
        return `${numberText(info, number, MJY)} ${info.kind}`;
    };
    expect(textOf(0.0004)).toBe("14.6 ± 1.5 yearly-change");
    expect(textOf(0.05)).toBe("5.00 ± 0.50 daily-change");
});

test("the short results of transients and power laws", () => {
    const parameters = [0, 0.01, 58610, 2, 20].map(value => MakeNumber(value, value / 10));
    const bazin = (time: number) => MakeResult({parameters, derived: [MakeNumber(time, 0.32), MakeNumber(0.00814, 0.00014), MakeNumber(0.614, 0.022), MakeNumber(6.6, 0.2), MakeNumber(17.9, 0.7)]});
    expect(shortResult("bazin", 2, bazin(58617.861), MJY)).toBe("peak 8.14 ± 0.14 mJy at MJD 58617.86 ± 0.32");
    expect(shortResult("bazin", 2, bazin(58617.861), MJY, true)).toBe("peak at MJD 58617.86");
    expect(shortResult("bazin", 2, bazin(NaN), MJY)).toBe("no peak in the data");
    expect(reportOf("bazin", 2, bazin(58617.861), MJY)).toContain("Decline in 15 days (mag): 0.614 ± 0.022");
    const broken = MakeResult({start: 58285, parameters: [MakeNumber(0, undefined, "fixed"), MakeNumber(0.1, 0.01), MakeNumber(28.29, 1.41), MakeNumber(1.18, 0.26), MakeNumber(-3.92, 0.17), MakeNumber(5, undefined, "fixed")]});
    expect(shortResult("broken-power-law", 2, broken, MJY)).toBe("break after 28.3 ± 1.4 d · slopes 1.18 ± 0.26 and -3.92 ± 0.17");
    expect(shortResult("broken-power-law", 2, broken, MJY, true)).toBe("break after 28.3 d");
    expect(reportOf("broken-power-law", 2, broken, MJY).slice(0, -1)).toEqual([
        "Broken power law",
        "Constant (mJy): 0 (fixed)",
        "Value at the break (mJy): 100 ± 10",
        "Break (d): 28.3 ± 1.4",
        "Slope before: 1.18 ± 0.26",
        "Slope after: -3.92 ± 0.17",
        "Sharpness: 5 (fixed)",
        "Start time (MJD): 58285.00000"
    ]);
});

test("a model in the list says what is fixed in another way than usual", () => {
    const usual = MODELS["broken-power-law"].parameters(2).map(({fixedValue}) => ({value: fixedValue, isFixed: fixedValue !== undefined}));
    const changed = (place: number, value: number | undefined, isFixed: boolean) => trialName("broken-power-law", 2, usual.with(place, {value, isFixed}), MJY);
    expect(trialName("broken-power-law", 2, usual, MJY)).toBe("Broken power law");
    expect(changed(5, 1.2, false)).toBe("Broken power law, sharpness free");
    expect(changed(5, 3, true)).toBe("Broken power law, sharpness 3");
    expect(changed(0, 0.002, true)).toBe("Broken power law, constant 2");
    expect(trialName("polynomial", 3, Array(4).fill({isFixed: false}), MJY)).toBe("Polynomial, degree 3");
});

test("each model has different names, which a workspace can hold", () => {
    for (const {parameters} of Object.values(MODELS)) {
        const names = parameters(6).map(({label}) => label);
        expect(new Set(names).size).toBe(names.length);
        expect(names.every(name => name.length <= 40)).toBe(true);
    }
});

test("a sine is told by its period, and its coefficients are hidden", () => {
    const parameters = [1, 0.3, 0.4, 0.1, 0, 12].map(value => MakeNumber(value, value / 100));
    const sine = MakeResult({parameters, derived: [MakeNumber(0.0011, 0.0001), MakeNumber(58603.25, 0.01), MakeNumber(0.0005, 0.0001), MakeNumber(0.25, 0.01), MakeNumber(0.0001, 0.00001), MakeNumber(0.5, 0.02)]});
    expect(shortResult("sine", 2, sine, MJY)).toBe("period 12.00 ± 0.12 d · range 1.10 ± 0.10 mJy");
    expect(trialName("sine", 1, Array(4).fill({isFixed: false}), MJY)).toBe("Sine, 1 term");
    expect(reportOf("sine", 2, sine, MJY)).toEqual([
        "Sine, 2 terms",
        "Mean (mJy): 1000 ± 10",
        "Period (d): 12.00 ± 0.12",
        "Range (mJy): 1.10 ± 0.10",
        "Time of maximum (MJD): 58603.250 ± 0.010",
        "Amplitude of term 1 (mJy): 0.50 ± 0.10",
        "Phase of term 1: 0.250 ± 0.010",
        "Amplitude of term 2 (mJy): 0.100 ± 0.010",
        "Phase of term 2: 0.500 ± 0.020",
        "Reference time (MJD): 58600.00000",
        expect.stringMatching(/^χ²/)
    ]);
});

test("a transit is told by its period and its depth", () => {
    const transit = MakeResult({
        parameters: [MakeNumber(0.005, 0.0001), MakeNumber(0.0005, 0.0001), MakeNumber(58603.25, 0.01), MakeNumber(0.5, 0.02), MakeNumber(0.1, 0.02), MakeNumber(3.7, 0.01)],
        derived: [MakeNumber(0.1, 0.02)]
    });
    expect(shortResult("transit", 1, transit, MJY)).toBe("period 3.700 ± 0.010 d · depth 0.50 ± 0.10 mJy");
    expect(shortResult("transit", 1, transit, MJY, true)).toBe("period 3.700 d");
    expect(reportOf("transit", 1, transit, MJY)).toContain("Relative depth (%): 10.0 ± 2.0");
});

test("a fit of all bands says so, and has a spectral index for a power law", () => {
    const law = MakeResult({parameters: [MakeNumber(0), MakeNumber(0.1, 0.01), MakeNumber(-1.2, 0.05), MakeNumber(-0.68, 0.08)], isTogether: true});
    expect(shortResult("power-law", 1, law, MJY)).toBe("slope -1.200 ± 0.050 · spectral index -0.680 ± 0.080");
    expect(shortResult("power-law", 1, law, MJY, true)).toBe("slope -1.200");
    expect(statisticsText(law)).toContain("parameters of all bands");
    expect(reportOf("power-law", 1, law, MJY)).toContain("Spectral index: -0.680 ± 0.080");
    expect(trialName("power-law", 1, [{value: 0, isFixed: true}, {isFixed: false}, {isFixed: false}, {value: -0.7, isFixed: true}], MJY)).toBe("Power law, spectral index -0.7");
});

test("the corners of a transit are in each dip between two times", () => {
    const parameters = [5, 1, 100, 4, 1, 10].map(value => MakeNumber(value, 1));
    expect(transitCorners(parameters, 95, 111)).toEqual([98, 99, 101, 102, 108, 109]);
    expect(transitCorners(parameters, 0, 1e6)).toEqual([]);
});
