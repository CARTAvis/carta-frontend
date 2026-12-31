import type {PhotometrySample} from "stores/Photometry/measurement";

import "stores";

import {columnTextsOf, levelOf} from "./quantities";

describe("columnTextsOf", () => {
    test("puts the unit in the name of the column if all numbers have the same", () => {
        const quantities = [{value: 0.0123, error: 0.0004, unit: "Jy"}, undefined, {value: 0.5, unit: "Jy"}];
        expect(columnTextsOf("Value", quantities)).toEqual({header: "Value (mJy)", texts: ["12.30 ± 0.40", "", "500"]});
        expect(columnTextsOf("Value", [{value: 7, unit: ""}])).toEqual({header: "Value", texts: ["7"]});
        expect(columnTextsOf("Value", [undefined])).toEqual({header: "Value", texts: [""]});
    });

    test("gives each number its own unit if they differ", () => {
        const {header, texts} = columnTextsOf("Value", [
            {value: 0.002, unit: "Jy"},
            {value: 3, unit: "K"}
        ]);
        expect([header, texts]).toEqual(["Value", ["2 mJy", "3 K"]]);
    });
});

test("the noise is in the unit of the image, and only a value has one", () => {
    const sample = {value: 1, unit: "Jy", info: {imageUnit: "mJy/beam"}, point: {pointSource: {rms: 2}}} as unknown as PhotometrySample;
    expect(levelOf(sample, "rms")).toEqual({value: 0.002, unit: "Jy/beam"});
    expect(levelOf(sample, "background")).toBeUndefined();
    expect(levelOf({...sample, value: undefined}, "rms")).toBeUndefined();
    const ofAperture = {...sample, point: {aperture: {rms: 2, background: 5, backgroundError: 1}}} as unknown as PhotometrySample;
    expect([levelOf(ofAperture, "rms"), levelOf(ofAperture, "background")]).toEqual([
        {value: 0.002, unit: "Jy/beam"},
        {value: 0.005, error: 0.001, unit: "Jy/beam"}
    ]);
});
