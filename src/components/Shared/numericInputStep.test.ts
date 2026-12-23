import {Utils} from "@blueprintjs/core";

import {numericInputIncrement, numericInputStep} from "./numericInputStep";

function preservesWithBlueprint(value: number, step: number): boolean {
    const precision = Utils.countDecimalPlaces(step);
    const scale = 10 ** precision;
    return Math.round(value * scale) / scale === value;
}

describe("numericInputStep", () => {
    test("preserves scientific values where 1 / 10**digits differs from 1e-digits", () => {
        const value = 1.23456789e-17;
        const step = numericInputStep(value);
        expect(step).toBeLessThanOrEqual(0.001);
        expect(preservesWithBlueprint(value, step)).toBe(true);
    });

    test("preserves scientific values smaller than 1e-100", () => {
        const value = 1.234e-150;
        const step = numericInputStep(value);
        expect(step).toBeLessThanOrEqual(0.001);
        expect(preservesWithBlueprint(value, step)).toBe(true);
    });

    test("chooses the cleanest step when minorStepSize has excess precision", () => {
        const step = numericInputStep(123026.877081, 1230.2687708123829, 12302.687708123829);
        expect(step).toBe(1e-6);
    });

    test("clamps the default minorStepSize to stepSize when stepSize is smaller", () => {
        expect(numericInputStep(115.2, 0.001, 1e-5)).toBe(1e-5);
        expect(numericInputStep(115.271234, 0.001, 1e-5)).toBe(1e-6);
    });

    test("handles extreme, non-finite, empty, and integer values without hanging", () => {
        expect(numericInputStep(1e-308)).toBe(0.001);
        expect(numericInputStep(Number.MIN_VALUE)).toBe(0.001);
        expect(numericInputStep(NaN)).toBe(0.001);
        expect(numericInputStep(Infinity)).toBe(0.001);
        expect(numericInputStep("")).toBe(0.001);
        expect(numericInputStep(42, 0.01)).toBe(0.01);
        expect(numericInputStep(0.5, 1e-300)).toBe(1e-300);
    });
});

describe("numericInputIncrement", () => {
    test("steps by delta and keeps the digits of the value", () => {
        expect(numericInputIncrement(0.123456, 0.01, 1e-6)).toBe(0.133456);
        expect(numericInputIncrement("0.123456", -0.01, 1e-6)).toBe(0.113456);
        expect(numericInputIncrement(0.30000000000000004, 0.001, 1e-17)).toBeCloseTo(0.301, 15);
    });

    test("clamps to the bounds", () => {
        expect(numericInputIncrement(0.123456, -0.2, 1e-6, 0)).toBe(0);
        expect(numericInputIncrement(0.993456, 0.01, 1e-6, 0, 1)).toBe(1);
    });

    test("starts from zero when empty and gives up on values that are not numbers", () => {
        expect(numericInputIncrement("", 0.01, 0.01)).toBe(0.01);
        expect(numericInputIncrement(undefined, -0.01, 0.01)).toBe(-0.01);
        expect(numericInputIncrement("abc", 0.01, 0.01)).toBeUndefined();
        expect(numericInputIncrement(0.5, 0.01, 0)).toBeUndefined();
    });
});
