import {rs} from "@rstest/core";
import {fireEvent, render, screen} from "@testing-library/react";

import {SafeNumericInput} from "./SafeNumericInput";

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

    it("shows the last value that was accepted while typing", () => {
        const onValueChange = rs.fn();
        render(<SafeNumericInput value={4} min={1} max={20} onValueChange={onValueChange} />);
        const input = screen.getByRole("spinbutton");
        fireEvent.focus(input);
        fireEvent.change(input, {target: {value: "5"}});
        fireEvent.change(input, {target: {value: "50"}});
        fireEvent.blur(input);
        expect(input).toHaveValue("5");
        expect(onValueChange).toHaveBeenCalledTimes(1);
    });
});
