import type {LightCurveSample} from "stores/LightCurve/measurement";

import {parseOptionalNumber, parsePercent, signalOf, sortSamples} from "./samplesTable";

function sample(label: string, value?: number, error?: number) {
    return {element: {label}, unit: "Jy", value, error} as unknown as LightCurveSample;
}

function labels(samples: LightCurveSample[]) {
    return samples.map(({element}) => element.label).join("");
}

function valueIn({value}: LightCurveSample) {
    return value;
}

describe("sortSamples", () => {
    const samples = [sample("a", 2, 1), sample("b"), sample("c", 3, 0.1), sample("d", 1, 0.1)];

    test("sorts by time", () => {
        expect(labels(sortSamples(samples, undefined, false))).toBe("abcd");
        expect(labels(sortSamples(samples, undefined, true))).toBe("dcba");
    });

    test("sorts by a value, with those without one at the end in both directions", () => {
        expect(labels(sortSamples(samples, valueIn, false))).toBe("dacb");
        expect(labels(sortSamples(samples, valueIn, true))).toBe("cadb");
        expect(labels(sortSamples(samples, signalOf, false))).toBe("adcb");
    });
});

test("a percentage is a number from 0 to 100, or nothing", () => {
    expect(["5", " 2.5 % ", ".5", "0", "100", ""].map(text => parsePercent(text)?.value)).toEqual([5, 2.5, 0.5, 0, 100, undefined]);
    expect(parsePercent(" ")).toEqual({value: undefined});
    expect(["-1", "101", "1e2", "five", "5,5", "0x10"].map(parsePercent)).toEqual(Array(6).fill(undefined));
});

test("a limit is any number, or nothing", () => {
    expect(["5", " -2.5 ", "1e-3", ""].map(text => parseOptionalNumber(text)?.value)).toEqual([5, -2.5, 0.001, undefined]);
    expect(parseOptionalNumber(" ")).toEqual({value: undefined});
    expect(["five", "5,5", "Infinity"].map(parseOptionalNumber)).toEqual(Array(3).fill(undefined));
});
