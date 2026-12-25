import {rs} from "@rstest/core";
import {fireEvent, render, screen} from "@testing-library/react";

import {ClearableNumericInputComponent} from "./ClearableNumericInputComponent";

rs.mock("utilities", () => ({toExponential: (value: number, digits: number) => value.toExponential(digits)}));

describe("ClearableNumericInputComponent that commits only edits", () => {
    function renderInput(value: number) {
        const onValueChanged = rs.fn();
        const element = (val: number) => <ClearableNumericInputComponent label="Min" value={val} commitOnlyOnEdit={true} displayExponential={true} onValueChanged={onValueChanged} onValueCleared={rs.fn()} />;
        const {rerender} = render(element(value));
        const input = screen.getByRole("spinbutton");
        return {input, onValueChanged, setValue: (val: number) => rerender(element(val))};
    }

    test("keeps the typed text when the value changes, and commits it", () => {
        const {input, onValueChanged, setValue} = renderInput(0.25);
        fireEvent.focus(input);
        fireEvent.change(input, {target: {value: "5"}});
        setValue(0.75);
        expect(input).toHaveValue("5");

        fireEvent.keyDown(input, {key: "Enter"});
        expect(onValueChanged.mock.calls).toEqual([[5]]);

        // The committed text is dropped, so the input shows the value again and leaving it commits nothing more.
        expect(input).toHaveValue("0.75");
        fireEvent.blur(input);
        expect(onValueChanged).toHaveBeenCalledTimes(1);
    });

    test("follows the value and commits nothing when it is not edited", () => {
        const {input, onValueChanged, setValue} = renderInput(0.25);
        fireEvent.focus(input);
        setValue(0.75);
        expect(input).toHaveValue("0.75");

        fireEvent.blur(input);
        expect(onValueChanged).not.toHaveBeenCalled();
        expect(input).toHaveValue("7.500e-1");
    });

    test("shows the step of an arrow key, and commits the text shown", () => {
        const {input, onValueChanged} = renderInput(0.25);
        fireEvent.focus(input);
        fireEvent.keyDown(input, {key: "ArrowUp"});
        expect(input).toHaveValue("1.25");

        fireEvent.blur(input);
        expect(onValueChanged.mock.calls).toEqual([[1.25]]);
    });

    test("preserves precise edits when the automatic value changes", () => {
        const {input, onValueChanged, setValue} = renderInput(0.123456);
        fireEvent.focus(input);
        expect(input).toHaveValue("0.123456");
        fireEvent.change(input, {target: {value: "0.23456789"}});
        setValue(0.345678);
        expect(input).toHaveValue("0.23456789");
        fireEvent.blur(input);
        expect(onValueChanged.mock.calls).toEqual([[0.23456789]]);
    });

    test("commits an emptied input as NaN", () => {
        const {input, onValueChanged} = renderInput(0.25);
        fireEvent.focus(input);
        fireEvent.change(input, {target: {value: ""}});
        expect(input).toHaveValue("");
        fireEvent.blur(input);
        expect(onValueChanged.mock.calls).toEqual([[NaN]]);
    });
});

test.each([
    [{min: 0}, "-1"],
    [{max: 0}, "1"]
])("ClearableNumericInputComponent keeps the value inside a limit of zero (%o)", (limits, text) => {
    const onValueChanged = rs.fn();
    render(<ClearableNumericInputComponent label="Radius" value={0.5} {...limits} onValueChanged={onValueChanged} onValueCleared={rs.fn()} />);
    const input = screen.getByRole("spinbutton");

    fireEvent.change(input, {target: {value: text}});
    fireEvent.blur(input);

    expect(onValueChanged).toHaveBeenLastCalledWith(0);
});
