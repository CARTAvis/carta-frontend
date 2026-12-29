import {rs} from "@rstest/core";
import * as AST from "ast_wrapper";

import "stores";

import {SpatialProfilerComponent} from "./SpatialProfilerComponent";

describe("SpatialProfilerComponent WCS axis labels", () => {
    const badText = {x: "<bad>", y: "<bad>"};

    // The sky ends before pixel 10
    beforeEach(() => {
        const bad = {x: -Number.MAX_VALUE, y: -Number.MAX_VALUE};
        rs.spyOn(AST, "transformPoint").mockImplementation((_transform: unknown, x: number, y: number) => (x >= 10 && y >= 10 ? {x, y} : bad));
        rs.spyOn(AST, "normalizeCoordinates").mockImplementation((_transform: unknown, x: number, y: number) => ({x, y}));
        rs.spyOn(AST, "getFormattedCoordinates").mockImplementation((_transform: unknown, x: number, y: number) => ({x: x < 0 ? badText.x : x.toFixed(6), y: y < 0 ? badText.y : y.toFixed(6)}));
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    const getLabels = (isXProfile: boolean, ticks: number[], position = 50): string[] => {
        const component = Object.create(SpatialProfilerComponent.prototype);
        const values = {frame: {wcsInfo: 1}, profileStore: {}, profilePoint: {x: position, y: position}, widgetStore: {isXProfile}, pointInfo: {precision: {x: 1, y: 1}}};
        for (const [key, value] of Object.entries(values)) {
            Object.defineProperty(component, key, {value});
        }
        component.calculateFormattedValues(ticks.map(value => ({value})));
        return component.cachedFormattedCoordinates;
    };

    test.each([true, false])("are empty outside the sky and short on the sky (x profile: %s)", isXProfile => {
        expect(getLabels(isXProfile, [0, 5, 10, 15, 20])).toEqual(["", "", "10.00", "15.00", "20.00"]);
    });

    test("are all empty when the whole profile is outside the sky", () => {
        expect(getLabels(true, [0, 10, 20], 5)).toEqual(["", "", ""]);
    });
});
