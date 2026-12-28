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

    test("preserves very small exponential values without Blueprint warnings or errors", () => {
        const warn = rs.spyOn(console, "warn");
        const error = rs.spyOn(console, "error");
        const value = 1.23456789e-17;
        const onValueChanged = rs.fn();
        render(<ClearableNumericInputComponent label="Minimum" value={value} displayExponential onValueChanged={onValueChanged} onValueCleared={rs.fn()} />);
        const input = screen.getByRole("spinbutton");
        expect(input).toHaveValue(value.toExponential(3));
        fireEvent.focus(input);
        expect(input).toHaveValue(String(value));
        fireEvent.blur(input);
        expect(onValueChanged).toHaveBeenCalledWith(value);
        expect(warn).not.toHaveBeenCalledWith(expect.stringContaining("[Blueprint] <NumericInput>"));
        expect(error).not.toHaveBeenCalledWith(expect.stringContaining("[Blueprint] <NumericInput>"));
    });

    test("clamps minorStepSize to small stepSize without Blueprint errors", () => {
        const warn = rs.spyOn(console, "warn");
        const error = rs.spyOn(console, "error");
        render(<SafeNumericInput buttonPosition="none" stepSize={1e-5} minorStepSize={null} value={115.2} onValueChange={rs.fn()} />);
        const input = screen.getByRole("spinbutton");
        expect(input).toHaveValue("115.2");
        expect(warn).not.toHaveBeenCalledWith(expect.stringContaining("[Blueprint] <NumericInput>"));
        expect(error).not.toHaveBeenCalledWith(expect.stringContaining("[Blueprint] <NumericInput>"));
    });

    test("keeps integer and step-button inputs on their configured minorStepSize", () => {
        const onIntChange = rs.fn();
        const {unmount} = render(<SafeNumericInput buttonPosition="none" intOnly={true} value={2.5} stepSize={1} minorStepSize={1} onValueChange={onIntChange} />);
        const intInput = screen.getByRole("spinbutton");
        fireEvent.keyDown(intInput, {key: "ArrowUp", altKey: true});
        expect(onIntChange).toHaveBeenCalledWith(4, "4", intInput);
        unmount();

        const onBtnChange = rs.fn();
        render(<SafeNumericInput value={0.123456} stepSize={0.1} minorStepSize={0.01} onValueChange={onBtnChange} />);
        const btnInput = screen.getByRole("spinbutton");
        fireEvent.keyDown(btnInput, {key: "ArrowUp", altKey: true});
        expect(onBtnChange).toHaveBeenCalledWith(0.13, "0.13", btnInput);
    });

    describe("Alt+Arrow when the field needs a finer step than its minor step", () => {
        const altArrow = (value: number | string, key: "ArrowUp" | "ArrowDown", props: Partial<React.ComponentProps<typeof SafeNumericInput>> = {}) => {
            const onValueChange = rs.fn();
            render(<SafeNumericInput buttonPosition="none" value={value} onValueChange={onValueChange} {...props} />);
            const input = screen.getByRole("spinbutton");
            fireEvent.keyDown(input, {key, altKey: true});
            return {onValueChange, input};
        };

        test("steps by the configured minor step and keeps the digits", () => {
            const {onValueChange, input} = altArrow(0.123456, "ArrowUp", {stepSize: 0.1, minorStepSize: 0.01});
            expect(onValueChange).toHaveBeenCalledTimes(1);
            expect(onValueChange).toHaveBeenCalledWith(0.133456, "0.133456", input);
        });

        test("steps by the default minor step for a value with many digits", () => {
            const {onValueChange} = altArrow(1 / 3, "ArrowDown");
            expect(onValueChange).toHaveBeenCalledTimes(1);
            expect(onValueChange.mock.calls[0][0]).toBeCloseTo(1 / 3 - 0.001, 15);
        });

        test("changes a value whose last digit is floating-point noise", () => {
            const {onValueChange} = altArrow(0.30000000000000004, "ArrowUp");
            expect(onValueChange).toHaveBeenCalledTimes(1);
            expect(onValueChange.mock.calls[0][0]).toBeCloseTo(0.301, 15);
        });

        test("clamps to the bounds", () => {
            const {onValueChange} = altArrow(0.123456, "ArrowDown", {min: 0.12, minorStepSize: 0.01});
            expect(onValueChange).toHaveBeenCalledWith(0.12, "0.12", expect.anything());
        });

        test("still calls onKeyDown", () => {
            const onKeyDown = rs.fn();
            altArrow(0.123456, "ArrowUp", {minorStepSize: 0.01, onKeyDown});
            expect(onKeyDown).toHaveBeenCalledTimes(1);
        });

        test("leaves Alt+Arrow to Blueprint when the minor step keeps the digits", () => {
            const {onValueChange} = altArrow(0.5, "ArrowUp", {minorStepSize: 0.01});
            expect(onValueChange).toHaveBeenCalledWith(0.51, "0.51", expect.anything());
        });

        test("leaves Shift+Alt+Arrow on the major step", () => {
            const onValueChange = rs.fn();
            render(<SafeNumericInput buttonPosition="none" value={0.123456} majorStepSize={1} minorStepSize={0.01} onValueChange={onValueChange} />);
            fireEvent.keyDown(screen.getByRole("spinbutton"), {key: "ArrowUp", altKey: true, shiftKey: true});
            expect(onValueChange).toHaveBeenCalledWith(1.123456, "1.123456", expect.anything());
        });
    });
});
