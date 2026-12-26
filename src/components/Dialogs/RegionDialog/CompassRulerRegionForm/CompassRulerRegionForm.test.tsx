import {rs} from "@rstest/core";
import {fireEvent, render, screen} from "@testing-library/react";
import {CARTA} from "carta-protobuf";

import {CoordinateMode} from "enums";

import "stores";

import {CompassRulerRegionForm} from "./CompassRulerRegionForm";

describe("CompassRulerRegionForm compass length", () => {
    const enterLength = (value: string) => {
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
            setLength: rs.fn()
        };
        render(<CompassRulerRegionForm region={region as any} wcsInfo={0 as any} />);
        const input = screen.getByDisplayValue("100");
        fireEvent.change(input, {target: {value}});
        fireEvent.keyDown(input, {key: "Enter"});
        return {input, region};
    };

    test("sets a positive length", () => {
        expect(enterLength("80").region.setLength).toHaveBeenCalledWith(80);
    });

    test.each(["-50", "0", ""])("keeps the length when '%s' is entered", value => {
        const {input, region} = enterLength(value);

        expect(region.setLength).not.toHaveBeenCalled();
        expect(input).toHaveValue("100");
    });
});
