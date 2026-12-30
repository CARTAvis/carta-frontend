import * as React from "react";
import {Intent} from "@blueprintjs/core";
import {rs} from "@rstest/core";
import {fireEvent, render, screen} from "@testing-library/react";

import {SafeNumericInput, type SafeNumericInputProps} from "./SafeNumericInput";

// Values and bounds of a size limit shown in GB, then in MB, as the PV preview cube size limit is (issue #3133)
const GB_LIMIT = {value: 0.5, min: 0.1, max: 2};
const MB_LIMIT = {value: 500, min: 100, max: 2000};

describe("SafeNumericInput", () => {
    it("shows the value it is given", () => {
        render(<SafeNumericInput {...GB_LIMIT} onValueChange={rs.fn()} />);
        expect(screen.getByRole("spinbutton")).toHaveValue("0.5");
    });

    it.each([
        ["GB to MB", GB_LIMIT, MB_LIMIT],
        ["MB to GB", {value: 750, min: 100, max: 2000}, {value: 0.75, min: 0.1, max: 2}]
    ])("does not clamp the old value to new bounds when value and bounds change together (%s)", (_name, before, after) => {
        const onValueChange = rs.fn();
        const {rerender} = render(<SafeNumericInput {...before} onValueChange={onValueChange} />);

        rerender(<SafeNumericInput {...after} onValueChange={onValueChange} />);

        expect(screen.getByRole("spinbutton")).toHaveValue(after.value.toString());
        // Blueprint may report the new value after the bounds change, but never the old value clamped to the new bounds
        for (const [value] of onValueChange.mock.calls) {
            expect(value).toBe(after.value);
        }
    });

    it("uses the converted value when the bounds change while focused", () => {
        const onValueChange = rs.fn();
        const {rerender} = render(<SafeNumericInput {...GB_LIMIT} onValueChange={onValueChange} />);
        const input = screen.getByRole("spinbutton");
        fireEvent.focus(input);

        rerender(<SafeNumericInput {...MB_LIMIT} onValueChange={onValueChange} />);

        expect(input).toHaveValue("500");
        for (const [value] of onValueChange.mock.calls) {
            expect(value).toBe(500);
        }
    });

    it("clamps the value when only the bounds change", () => {
        const onValueChange = rs.fn();
        const {rerender} = render(<SafeNumericInput {...GB_LIMIT} onValueChange={onValueChange} />);

        rerender(<SafeNumericInput value={GB_LIMIT.value} min={1} max={2} onValueChange={onValueChange} />);

        expect(onValueChange).toHaveBeenLastCalledWith(1, "1", expect.anything());
    });

    it("keeps the typed text while focused when the value changes", () => {
        const onValueChange = rs.fn();
        const {rerender} = render(<SafeNumericInput {...GB_LIMIT} onValueChange={onValueChange} />);
        const input = screen.getByRole("spinbutton");

        fireEvent.focus(input);
        fireEvent.change(input, {target: {value: "1.5"}});
        expect(onValueChange).toHaveBeenLastCalledWith(1.5, "1.5", expect.anything());

        rerender(<SafeNumericInput {...GB_LIMIT} value={1} onValueChange={onValueChange} />);
        expect(input).toHaveValue("1.5");

        fireEvent.blur(input);
        rerender(<SafeNumericInput {...GB_LIMIT} value={0.7} onValueChange={onValueChange} />);
        expect(input).toHaveValue("0.7");
    });

    it.each(["blur", "keyDown"] as const)("keeps the old text after a refused one, also when it is drawn again (%s)", event => {
        const refuse = (ev: React.SyntheticEvent<HTMLInputElement>) => void (ev.currentTarget.value = "12:30:00");
        const props = {allowNumericCharactersOnly: false, value: "12:30:00", onBlur: refuse, onKeyDown: refuse};
        const {rerender} = render(<SafeNumericInput {...props} />);
        const input = screen.getByRole("textbox");
        fireEvent.change(input, {target: {value: "1:91:00"}});
        fireEvent[event](input, {key: "Enter"});
        rerender(<SafeNumericInput {...props} placeholder="X" />);
        expect(input).toHaveValue("12:30:00");
    });

    it.each(["40", ""])("shows the value that is used after a text that is refused (%s)", text => {
        const onValueChange = rs.fn();
        render(<SafeNumericInput value={4} min={1} max={20} onValueChange={onValueChange} />);
        const input = screen.getByRole("spinbutton");
        fireEvent.focus(input);
        fireEvent.change(input, {target: {value: text}});
        expect(input).toHaveValue(text);
        fireEvent.blur(input);
        expect(input).toHaveValue("4");
        expect(onValueChange).not.toHaveBeenCalled();
    });
});

// Keeps the last value that the input reported, as a store does
const StatefulInput = ({value: initialValue, onUsed, ...props}: SafeNumericInputProps & {onUsed: (value: number) => void}) => {
    const [value, setValue] = React.useState(initialValue);
    return (
        <SafeNumericInput
            {...props}
            value={value}
            onValueChange={newValue => {
                onUsed(newValue);
                setValue(newValue);
            }}
        />
    );
};

/** Marks values up to -1 as wrong and keeps its value, as the redshift inputs do. */
const ValidatedInput = ({onUsed}: {onUsed: (value: number) => void}) => {
    const [isValid, setIsValid] = React.useState(true);
    const handleChange = (value: number) => {
        onUsed(value);
        setIsValid(value > -1);
    };
    return <SafeNumericInput value={1} intent={isValid ? Intent.NONE : Intent.DANGER} onValueChange={handleChange} />;
};

describe("SafeNumericInput after an edit", () => {
    const type = (texts: string[], props: Partial<SafeNumericInputProps> = {}) => {
        const onUsed = rs.fn();
        render(<StatefulInput value={2} min={1} max={20} {...props} onUsed={onUsed} />);
        const input = screen.getByRole("spinbutton");
        fireEvent.focus(input);
        texts.forEach(text => fireEvent.change(input, {target: {value: text}}));
        const typed = (input as HTMLInputElement).value;
        fireEvent.blur(input);
        return {input, typed, used: onUsed.mock.calls.map(([value]) => value)};
    };

    it.each([
        ["above the maximum", ["4", "40"], "40", "4", [4]],
        ["below the minimum", ["0"], "0", "2", []],
        ["that is not a number", ["abc"], "abc", "2", []],
        ["that is empty", [""], "", "2", []],
        ["within the limits", ["15"], "15", "15", [15]]
    ])("shows the value that is used for text %s", (_name, texts, typedText, shownText, usedValues) => {
        const {input, typed, used} = type(texts);
        expect(typed).toBe(typedText);
        expect(input).toHaveValue(shownText);
        expect(used).toEqual(usedValues);
    });

    it("accepts whole numbers only when they are asked for", () => {
        const {input, used} = type(["2.5"], {intOnly: true});
        expect(input).toHaveValue("3");
        expect(used).toEqual([3]);
    });

    it("shows the value that the parent keeps when the parent refuses the typed one", () => {
        render(<SafeNumericInput {...GB_LIMIT} onValueChange={rs.fn()} />);
        const input = screen.getByRole("spinbutton");
        fireEvent.focus(input);
        fireEvent.change(input, {target: {value: "1.5"}});
        fireEvent.blur(input);
        expect(input).toHaveValue("0.5");
    });

    it("keeps text that the parent marks as wrong, and reports the previous value again when it is typed", () => {
        const onUsed = rs.fn();
        render(<ValidatedInput onUsed={onUsed} />);
        const input = screen.getByRole("spinbutton");
        for (const text of ["-2", "1"]) {
            fireEvent.focus(input);
            fireEvent.change(input, {target: {value: text}});
            fireEvent.blur(input);
            expect(input).toHaveValue(text);
        }
        expect(onUsed.mock.calls.map(([value]) => value)).toEqual([-2, 1]);
    });

    it("does not change a value outside the limits that the user did not edit", () => {
        const onValueChange = rs.fn();
        render(<SafeNumericInput value={50} min={1} max={20} onValueChange={onValueChange} />);
        const input = screen.getByRole("spinbutton");
        fireEvent.focus(input);
        fireEvent.blur(input);
        expect(input).toHaveValue("50");
        expect(onValueChange).not.toHaveBeenCalled();
    });

    it("keeps the accepted text of an input without a value", () => {
        const onValueChange = rs.fn();
        render(<SafeNumericInput min={1} max={20} onValueChange={onValueChange} />);
        const input = screen.getByRole("spinbutton");
        for (const [text, shownText] of [
            ["7", "7"],
            ["40", "7"],
            ["", "7"]
        ]) {
            fireEvent.focus(input);
            fireEvent.change(input, {target: {value: text}});
            fireEvent.blur(input);
            expect(input).toHaveValue(shownText);
        }
        expect(onValueChange).toHaveBeenCalledTimes(1);
    });

    it("keeps the clamped value when clampValueOnBlur is enabled", () => {
        const onUsed = rs.fn();
        const {unmount} = render(<StatefulInput value={2} min={1} max={20} clampValueOnBlur={true} onUsed={onUsed} />);
        let input = screen.getByRole("spinbutton");
        fireEvent.focus(input);
        fireEvent.change(input, {target: {value: "40"}});
        fireEvent.blur(input);
        expect(input).toHaveValue("20");
        expect(onUsed).toHaveBeenCalledWith(20);
        unmount();

        // Already at the maximum bound: Blueprint still needs the two-step revert to clear "40"
        const {unmount: unmountBound} = render(<StatefulInput value={20} min={1} max={20} clampValueOnBlur={true} onUsed={rs.fn()} />);
        input = screen.getByRole("spinbutton");
        fireEvent.focus(input);
        fireEvent.change(input, {target: {value: "40"}});
        fireEvent.blur(input);
        expect(input).toHaveValue("20");
        unmountBound();

        // Uncontrolled with clampValueOnBlur
        const {unmount: unmountUncontrolled} = render(<SafeNumericInput min={1} max={20} clampValueOnBlur={true} onValueChange={rs.fn()} />);
        input = screen.getByRole("spinbutton");
        fireEvent.focus(input);
        fireEvent.change(input, {target: {value: "40"}});
        fireEvent.blur(input);
        expect(input).toHaveValue("20");
        unmountUncontrolled();

        // Non-numeric and empty text still revert when clampValueOnBlur is enabled
        render(<StatefulInput value={5} min={1} max={20} clampValueOnBlur={true} onUsed={rs.fn()} />);
        input = screen.getByRole("spinbutton");
        for (const text of ["abc", ""]) {
            fireEvent.focus(input);
            fireEvent.change(input, {target: {value: text}});
            fireEvent.blur(input);
            expect(input).toHaveValue("5");
        }
    });

    it("accepts further edits", () => {
        const {input, used} = type(["40"]);
        expect(used).toEqual([]);
        fireEvent.focus(input);
        fireEvent.change(input, {target: {value: "7"}});
        fireEvent.blur(input);
        expect(input).toHaveValue("7");
    });
});
