import {CARTA} from "carta-protobuf";

import {axesNameOf, axisLabelOf, canHaveRole, canUseAxes, describeUses, hiddenSkyOf, isUsualSelection, presetsOf, selectionOfUses, usesOfSelection, valueAtPlace, withRole} from "./axisSelection";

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
        expect(describeUses(axes, uses)).toBe("Shows RA by DEC (100 × 80), with 30 channels of FREQ, at TIME 3.");
        const plane = [FREQ, TIME];
        expect(describeUses(plane, usesOfSelection(plane, {x: 0, y: 1}))).toBe("Shows FREQ by TIME (30 × 10), without channels.");
        const many = [...axes, ENERGY];
        expect(describeUses(many, usesOfSelection(many, selection))).toBe("Shows RA by DEC (100 × 80), with 30 channels of FREQ, at TIME 3 and ENERGY 0.");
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

    test("are in the name of an image that does not show the usual ones", () => {
        const nameOf = (list: object[], selection: object) => (isUsualSelection(list, selection) ? undefined : axesNameOf(list, selection));
        expect(nameOf(axes, selection)).toBeUndefined();
        expect(nameOf(axes, {x: 0, y: 1, channel: 4})).toBe("RA by DEC over TIME");
        expect(nameOf(axes, {x: 2, y: 4})).toBe("FREQ by TIME");
        const turned = [FREQ, RA, DEC];
        expect(nameOf(turned, {x: 0, y: 1, channel: 2})).toBeUndefined();
        expect(nameOf(turned, {x: 1, y: 2, channel: 0})).toBe("RA by DEC over FREQ");
        // The frequencies are the usual channels, also behind another axis. Axes with one place do not count.
        expect(nameOf([{...TIME, length: 1}, RA, DEC, ENERGY, FREQ], {x: 1, y: 2, channel: 4})).toBeUndefined();
        expect(nameOf([RA, DEC, STOKES], {x: 0, y: 1, stokes: 2})).toBeUndefined();
        expect(nameOf([FREQ, TIME], {x: 1, y: 0})).toBe("TIME by FREQ");
        // A slit has one pixel on a sky axis, which the backend shows all the same.
        expect(nameOf([RA, {...DEC, length: 1}, FREQ, STOKES], {x: 0, y: 1, channel: 2, stokes: 3})).toBeUndefined();
        expect(nameOf([TIME, RA, DEC, FREQ], {x: 1, y: 2, channel: 3})).toBeUndefined();
    });

    test("can be used for a file that still has them", () => {
        const canUse = (list: object[], selection: object) => canUseAxes(list, selection);
        expect(canUse(axes, {x: 2, y: 4, stokes: 3})).toBe(true);
        expect(canUse(axes.slice(0, 3), {x: 2, y: 4})).toBe(false);
        expect(canUse([RA, DEC, FREQ, {...TIME, length: 1}], {x: 2, y: 3})).toBe(false);
        expect(canUse([RA, DEC, FREQ, {...TIME, length: 1}], {x: 0, y: 1, channel: 3})).toBe(true);
        expect(canUse(axes, {x: 0, y: 1, stokes: 2})).toBe(false);
        expect(canUse(axes, {x: 0, y: 0})).toBe(false);
    });

    test("can hide a sky that the file has", () => {
        const turned = [FREQ, RA, DEC];
        const sky = hiddenSkyOf(turned, {x: 0, y: 1, channel: 2});
        expect([sky?.label, sky && selectionOfUses(turned, sky.uses)]).toEqual(["Sky (RA and DEC)", {x: 1, y: 2, channel: 0, positions: []}]);
        expect(hiddenSkyOf(turned, {x: 1, y: 2, channel: 0})).toBeUndefined();
        expect(hiddenSkyOf([FREQ, TIME, ENERGY], {x: 0, y: 1, channel: 2})).toBeUndefined();
    });

    test("have names and values", () => {
        expect([RA, {type: "GLON-CAR"}, TIME, {type: ""}].map((_, i, list) => axisLabelOf(list, i))).toEqual(["RA", "GLON", "TIME", "Axis 4"]);
        expect([valueAtPlace(TIME, 3), valueAtPlace(FREQ, 3)]).toEqual(["90 s", ""]);
    });
});
