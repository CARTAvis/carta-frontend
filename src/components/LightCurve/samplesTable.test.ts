import type {LightCurveSample} from "stores/LightCurve/measurement";

import {signalOf, sortSamples} from "./samplesTable";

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
