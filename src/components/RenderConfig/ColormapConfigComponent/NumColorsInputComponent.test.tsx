import {act, fireEvent, render, screen} from "@testing-library/react";
import {makeAutoObservable, runInAction} from "mobx";

import type {RenderConfigStore} from "stores/Frame";

import "stores";

import {NumColorsInputComponent} from "./NumColorsInputComponent";

test("the number of colors is set while it is typed, and a wrong one is put back at the end", () => {
    const renderConfig = makeAutoObservable({
        numColors: 0,
        setNumColors(numColors: number) {
            this.numColors = numColors;
        }
    });
    render(<NumColorsInputComponent renderConfig={renderConfig as unknown as RenderConfigStore} />);
    const input = screen.getByTestId<HTMLInputElement>("render-config-num-colors-input");
    const type = (value: string) => {
        fireEvent.change(input, {target: {value}});
        return [renderConfig.numColors, input.value];
    };

    expect(type("1")).toEqual([0, "1"]);
    expect(type("12")).toEqual([12, "12"]);
    expect(type("1")).toEqual([12, "1"]);
    fireEvent.blur(input);
    expect(input.value).toBe("12");
    expect(type("65")).toEqual([12, "65"]);
    fireEvent.keyDown(input, {key: "Enter"});
    expect(input.value).toBe("12");
    expect(type("")).toEqual([0, ""]);
    act(() => runInAction(() => (renderConfig.numColors = 5)));
    expect(input.value).toBe("5");
});
