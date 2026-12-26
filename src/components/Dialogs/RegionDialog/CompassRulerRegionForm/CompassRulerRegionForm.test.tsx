import {rs} from "@rstest/core";
import {fireEvent, render, screen} from "@testing-library/react";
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
        return {input, region};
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
});
