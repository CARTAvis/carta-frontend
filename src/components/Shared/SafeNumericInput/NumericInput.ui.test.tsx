import {rs} from "@rstest/core";
import {fireEvent, render, screen} from "@testing-library/react";

import {ClearableNumericInputComponent} from "../ClearableNumericInput/ClearableNumericInputComponent";

import {SafeNumericInput} from "./SafeNumericInput";

rs.mock("utilities", () => ({toExponential: (value: number, digits: number) => value.toExponential(digits)}));

describe("Numeric input precision", () => {
    afterEach(() => rs.restoreAllMocks());

    test("preserves precise plot limits on mount and update", () => {
        const warn = rs.spyOn(console, "warn");
        const {rerender} = render(<SafeNumericInput buttonPosition="none" value={-0.0000123456789} onBlur={rs.fn()} />);
        const input = screen.getByRole("spinbutton");
        expect(input).toHaveValue("-0.0000123456789");

        rerender(<SafeNumericInput buttonPosition="none" value={1 / 3} onBlur={rs.fn()} />);
        expect(input).toHaveValue(String(1 / 3));
        expect(warn).not.toHaveBeenCalledWith(expect.stringContaining("[Blueprint] <NumericInput> controlled value"));
    });

    test("retains the configured arrow step when a field needs additional precision", () => {
        const warn = rs.spyOn(console, "warn");
        const onValueChange = rs.fn();
        render(<SafeNumericInput buttonPosition="none" value={0.123456} stepSize={0.1} minorStepSize={0.01} onValueChange={onValueChange} />);
        const input = screen.getByRole("spinbutton");
        fireEvent.keyDown(input, {key: "ArrowUp"});
        expect(onValueChange).toHaveBeenCalledWith(0.223456, "0.223456", input);
        expect(warn).not.toHaveBeenCalledWith(expect.stringContaining("[Blueprint] <NumericInput> controlled value"));
    });

    test("shows exponential contour limits and allows editing the full value", () => {
        const warn = rs.spyOn(console, "warn");
        const value = 1.23456789e-8;
        const onValueChanged = rs.fn();
        render(<ClearableNumericInputComponent label="Minimum" value={value} displayExponential onValueChanged={onValueChanged} onValueCleared={rs.fn()} />);
        const input = screen.getByRole("spinbutton");
        expect(input).toHaveValue(value.toExponential(3));
        fireEvent.focus(input);
        expect(input).toHaveValue(String(value));
        fireEvent.blur(input);
        expect(onValueChanged).toHaveBeenCalledWith(value);
        expect(warn).not.toHaveBeenCalledWith(expect.stringContaining("[Blueprint] <NumericInput> controlled value"));
    });
});
