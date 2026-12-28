import {rs} from "@rstest/core";
import {act, fireEvent, render, screen} from "@testing-library/react";
import {CARTA} from "carta-protobuf";

import {CoordinateMode} from "enums";

import "stores";

import {CompassRulerRegionForm} from "./CompassRulerRegionForm";

describe("CompassRulerRegionForm compass length", () => {
    const enterLength = (value: string, length = 100) => {
        const region = {
            regionType: CARTA.RegionType.ANNCOMPASS,
            coordinate: CoordinateMode.Image,
            name: "",
            northLabel: "N",
            eastLabel: "E",
            length,
            controlPoints: [
                {x: 7, y: 7},
                {x: length, y: length}
            ],
            setLength: rs.fn((value: number) => {
                region.length = Math.max(0.001, value);
            })
        };
        render(<CompassRulerRegionForm region={region as any} wcsInfo={0 as any} />);
        const input = screen.getByDisplayValue(String(length));
        fireEvent.change(input, {target: {value}});
        fireEvent.keyDown(input, {key: "Enter"});
        return {input: screen.getAllByRole("spinbutton")[0], region};
    };

    test("sets a positive length", () => {
        const {input, region} = enterLength("80");
        expect(region.setLength).toHaveBeenCalledWith(80);
        expect(input).toHaveValue("80");
    });

    test("shows the stored minimum when another smaller length is entered", () => {
        const {input, region} = enterLength("0.0002", 0.001);
        expect(region.setLength).toHaveBeenCalledWith(0.0002);
        expect(input).toHaveValue("0.001");
    });

    test.each(["-50", "0", ""])("keeps the length when '%s' is entered", value => {
        const {input, region} = enterLength(value);

        expect(region.setLength).not.toHaveBeenCalled();
        expect(input).toHaveValue("100");
    });

    test.each([
        ["-50", 100, "100"],
        ["0", 100, "100"],
        ["", 100, "100"],
        ["0.0002", 0.001, "0.001"]
    ])("keeps displaying the stored length after focusing, entering '%s', blurring, and refocusing", (value, initialLength, expected) => {
        const region = {
            regionType: CARTA.RegionType.ANNCOMPASS,
            coordinate: CoordinateMode.Image,
            name: "",
            northLabel: "N",
            eastLabel: "E",
            length: initialLength,
            controlPoints: [
                {x: 7, y: 7},
                {x: initialLength, y: initialLength}
            ],
            setLength: rs.fn((next: number) => {
                region.length = Math.max(0.001, next);
            })
        };
        const {rerender} = render(<CompassRulerRegionForm region={region as any} wcsInfo={0 as any} />);
        const input = screen.getByDisplayValue(String(initialLength));
        fireEvent.focus(input);
        fireEvent.change(input, {target: {value}});
        fireEvent.blur(input);
        rerender(<CompassRulerRegionForm region={region as any} wcsInfo={0 as any} />);
        const lengthInput = screen.getAllByRole("spinbutton")[0];
        fireEvent.focus(lengthInput);

        expect(lengthInput).toHaveValue(expected);
        // Verify React's controlled value itself was reset, not only the raw DOM property.
        expect(lengthInput).toHaveAttribute("value", expected);
    });

    test.each([
        ["-50", 100, "100"],
        ["0", 100, "100"],
        ["", 100, "100"],
        ["0.0002", 0.001, "0.001"]
    ])("keeps focus on the length input when pressing Enter on '%s'", (value, initialLength, expected) => {
        const region = {
            regionType: CARTA.RegionType.ANNCOMPASS,
            coordinate: CoordinateMode.Image,
            name: "",
            northLabel: "N",
            eastLabel: "E",
            length: initialLength,
            controlPoints: [
                {x: 7, y: 7},
                {x: initialLength, y: initialLength}
            ],
            setLength: rs.fn((next: number) => {
                region.length = Math.max(0.001, next);
            })
        };
        render(<CompassRulerRegionForm region={region as any} wcsInfo={0 as any} />);
        const input = screen.getByDisplayValue(String(initialLength));
        act(() => input.focus());
        fireEvent.change(input, {target: {value}});
        fireEvent.keyDown(input, {key: "Enter"});
        const lengthInput = screen.getAllByRole("spinbutton")[0];

        expect(document.activeElement).toBe(lengthInput);
        expect(lengthInput).toHaveValue(expected);
        expect(lengthInput).toHaveAttribute("value", expected);
    });

    test("does not steal focus back to length when blurring to another input", () => {
        const region = {
            regionType: CARTA.RegionType.ANNCOMPASS,
            coordinate: CoordinateMode.Image,
            name: "",
            northLabel: "N",
            eastLabel: "E",
            length: 100,
            controlPoints: [
                {x: 7, y: 7},
                {x: 100, y: 100}
            ],
            setLength: rs.fn((next: number) => {
                region.length = Math.max(0.001, next);
            })
        };
        render(<CompassRulerRegionForm region={region as any} wcsInfo={0 as any} />);
        const nameInput = screen.getByPlaceholderText("Enter an annotation name");
        const input = screen.getByDisplayValue("100");
        act(() => input.focus());
        fireEvent.change(input, {target: {value: "-50"}});
        act(() => nameInput.focus());
        fireEvent.blur(input);
        const lengthInput = screen.getAllByRole("spinbutton")[0];

        expect(document.activeElement).toBe(nameInput);
        expect(lengthInput).toHaveValue("100");
        expect(lengthInput).toHaveAttribute("value", "100");
    });
});
