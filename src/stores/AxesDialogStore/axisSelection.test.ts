import {CARTA} from "carta-protobuf";

import {axisLabelOf, canHaveRole, describeUses, presetsOf, selectionOfUses, usesOfSelection, valueAtPlace, withRole} from "./axisSelection";

const KINDS = CARTA.AxisKind;
const RA = {type: "RA---SIN", kind: KINDS.AXIS_LONGITUDE, length: 100};
const DEC = {type: "DEC--SIN", kind: KINDS.AXIS_LATITUDE, length: 80};
const FREQ = {type: "FREQ", kind: KINDS.AXIS_SPECTRAL, length: 30};
const STOKES = {type: "STOKES", kind: KINDS.AXIS_STOKES, length: 4};
const TIME = {type: "TIME", kind: KINDS.AXIS_TIME, length: 10, unit: "s", referencePixel: 0, referenceValue: 0, increment: 30};
const ENERGY = {type: "ENERGY", kind: KINDS.AXIS_LINEAR, length: 5};

describe("the uses of the axes", () => {
    const axes = [RA, DEC, FREQ, STOKES, TIME];
    const selection = {x: 0, y: 1, channel: 2, stokes: 3, positions: [{axis: 4, index: 3}]};
    const uses = usesOfSelection(axes, selection);
    const rolesOf = (list: {role: string}[]) => list.map(({role}) => role);

    test("are those of a selection, and give it back", () => {
        expect(rolesOf(uses)).toEqual(["x", "y", "channel", "polarization", "fixed"]);
        expect(selectionOfUses(axes, uses)).toEqual(selection);
        // An axis with one place needs no position.
        const short = [RA, DEC, {...TIME, length: 1}];
        expect(selectionOfUses(short, usesOfSelection(short, {x: 0, y: 1}))).toEqual({x: 0, y: 1, positions: []});
    });

    test("change places when an axis gets one that another has", () => {
        const stepped = withRole(axes, uses, 4, "channel");
        expect(rolesOf(stepped)).toEqual(["x", "y", "fixed", "polarization", "channel"]);
        expect(rolesOf(withRole(axes, stepped, 4, "x"))).toEqual(["channel", "y", "fixed", "polarization", "x"]);
        expect(rolesOf(withRole(axes, uses, 0, "y"))).toEqual(["y", "x", "channel", "polarization", "fixed"]);
        // Only a polarization axis can have that use.
        expect(rolesOf(withRole(axes, uses, 3, "channel"))).toEqual(["x", "y", "fixed", "channel", "fixed"]);
    });

    test("always have two shown axes with more than one pixel", () => {
        expect(["x", "y", "channel", "fixed", "polarization"].map(role => canHaveRole(axes, uses, 0, role as never))).toEqual([true, true, true, false, false]);
        expect(withRole(axes, uses, 0, "fixed")).toEqual(uses);
        const single = [RA, DEC, {...FREQ, length: 1}];
        const singleUses = usesOfSelection(single, {x: 0, y: 1, channel: 2});
        expect(["x", "y", "fixed"].map(role => canHaveRole(single, singleUses, 2, role as never))).toEqual([false, false, true]);
        expect(canHaveRole(single, singleUses, 0, "channel")).toBe(false);
    });

    test("are told in words", () => {
        expect(describeUses(axes, uses)).toBe(
            "The image shows RA by DEC, with 100 × 80 pixels. Each of its 30 channels is one place on FREQ, and profiles and moments are made along it. It stays at TIME 3, which you can change later in the Animator."
        );
        const plane = [FREQ, TIME];
        expect(describeUses(plane, usesOfSelection(plane, {x: 0, y: 1}))).toBe("The image shows FREQ by TIME, with 30 × 10 pixels. It has one channel, so there is nothing to step through and no spectral profile.");
    });

    test.each([
        ["a usual cube", [RA, DEC, FREQ, STOKES], [["Sky (RA and DEC)", 0, 1, 2]]],
        [
            "a cube with times",
            [RA, DEC, FREQ, STOKES, TIME],
            [
                ["Sky (RA and DEC)", 0, 1, 2],
                ["Sky over time", 0, 1, 4],
                ["Waterfall (frequency and time)", 2, 4, undefined]
            ]
        ],
        [
            "a turned cube",
            [FREQ, RA, DEC],
            [
                ["Sky (RA and DEC)", 1, 2, 0],
                ["As in the file", 0, 1, 2]
            ]
        ],
        ["images of energies", [RA, DEC, ENERGY], [["Sky (RA and DEC)", 0, 1, 2]]],
        ["times of a sky without frequencies", [RA, DEC, TIME], [["Sky (RA and DEC)", 0, 1, 2]]],
        ["a table without a sky", [ENERGY, TIME], [["As in the file", 0, 1, undefined]]],
        ["one line of pixels", [FREQ, {...RA, length: 1}, {...DEC, length: 1}], []]
    ])("have presets that fit %s", (_name, list, expected) => {
        const presets = presetsOf(list).map(({label, uses}) => {
            const {x, y, channel} = selectionOfUses(list, uses);
            return [label, x, y, channel];
        });
        expect(presets).toEqual(expected);
    });

    test("have names and values", () => {
        expect([RA, {type: "GLON-CAR"}, TIME, {type: ""}].map((_, i, list) => axisLabelOf(list, i))).toEqual(["RA", "GLON", "TIME", "Axis 4"]);
        expect([valueAtPlace(TIME, 3), valueAtPlace(FREQ, 3)]).toEqual(["90 s", ""]);
    });
});
