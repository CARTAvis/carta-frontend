import * as React from "react";
import {HTMLSelect, Switch} from "@blueprintjs/core";
import {runInAction} from "mobx";

import {SafeNumericInput} from "components/Shared";
import {AppStore} from "stores";

import {PvGeneratorComponent} from "./PvGeneratorComponent";

/** Returns the props of each element of the tree that has this type. */
function propsOf(node: React.ReactNode, type: unknown, found: any[] = []): any[] {
    if (React.isValidElement(node)) {
        const element = node as React.ReactElement<any>;
        if (element.type === type) {
            found.push(element.props);
        }
        React.Children.forEach(element.props.children, child => propsOf(child, type, found));
    } else if (Array.isArray(node)) {
        node.forEach(child => propsOf(child, type, found));
    }
    return found;
}

describe("PvGeneratorComponent", () => {
    test("shows the keep setting and the preview region of the widget store, such as after a workspace restore", () => {
        const component = new PvGeneratorComponent({id: "pv-generator-0", docked: true} as any);
        const widgetStore = AppStore.Instance.widgetsStore.pvGeneratorWidgets.get("pv-generator-0")!;
        runInAction(() => widgetStore.setKeep(true));

        const tree = component.render();

        expect(propsOf(tree, Switch).map(props => props.checked)).toEqual([true]);
        runInAction(() => widgetStore.setKeep(false));
        expect(propsOf(component.render(), Switch).map(props => props.checked)).toEqual([false]);
        const previewRegionSelect = propsOf(tree, HTMLSelect).find(props => props.onChange === (component as any).handlePreviewRegionChanged);
        expect(previewRegionSelect.value).toBe(widgetStore.effectivePreviewRegionId);
    });

    test("requires whole numbers for the average width and preview rebin inputs", () => {
        const component = new PvGeneratorComponent({id: "pv-generator-0", docked: true} as any);
        const inputs = propsOf(component.render(), SafeNumericInput);
        const avgWidth = inputs.find(props => props["data-testid"] === "pv-generator-average-width-input");
        expect(avgWidth?.intOnly).toBe(true);
        const rebinInputs = inputs.filter(props => props.min === 1 && props.stepSize === 1 && props !== avgWidth);
        expect(rebinInputs).toHaveLength(2);
        expect(rebinInputs.every(props => props.intOnly === true)).toBe(true);
    });

    describe("the spectral range", () => {
        const isValid = (numChannels: number, range: {min: number; max: number}, isReversed = false) => {
            const frame = {numChannels, findChannelIndexByValue: (value: number) => (isReversed ? numChannels - 1 - value : value)};
            const getter = Object.getOwnPropertyDescriptor(PvGeneratorComponent.prototype, "isValidSpectralRange")!.get!;
            return getter.call({widgetStore: {effectiveFrame: frame, range}});
        };

        test("is checked against the image that the widget shows now", () => {
            expect(isValid(12, {min: 3, max: 3})).toBe(false);
            expect(isValid(12, {min: 0, max: 11})).toBe(true);
            expect(isValid(12, {min: 0, max: 11}, true)).toBe(true);
        });

        test("is not valid for an image with one channel", () => {
            expect(isValid(1, {min: 0, max: 0})).toBe(false);
            expect(isValid(1, {min: 0, max: 1})).toBe(false);
        });

        test("is not valid when the image, range, or channel indices are missing", () => {
            const getter = Object.getOwnPropertyDescriptor(PvGeneratorComponent.prototype, "isValidSpectralRange")!.get!;
            expect(getter.call({widgetStore: {effectiveFrame: undefined, range: {min: 0, max: 1}}})).toBe(false);
            const frame = {numChannels: 12, findChannelIndexByValue: (value: number | undefined) => (value === undefined ? undefined : value)};
            expect(getter.call({widgetStore: {effectiveFrame: frame, range: undefined}})).toBe(false);
            const nanFrame = {numChannels: 12, findChannelIndexByValue: () => NaN};
            expect(getter.call({widgetStore: {effectiveFrame: nanFrame, range: {min: 0, max: 11}}})).toBe(false);
        });
    });
});
