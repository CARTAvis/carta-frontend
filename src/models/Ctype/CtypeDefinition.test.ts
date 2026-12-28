import {CARTA} from "carta-protobuf";

import {FileCtypeInfo} from "./CtypeDefinition";

const RA = {kind: CARTA.AxisKind.AXIS_LONGITUDE, type: "RA---SIN", length: 10};
const DEC = {kind: CARTA.AxisKind.AXIS_LATITUDE, type: "DEC--SIN", length: 10};
const FREQ = {kind: CARTA.AxisKind.AXIS_SPECTRAL, type: "FREQ", length: 10};
const STOKES = {kind: CARTA.AxisKind.AXIS_STOKES, type: "STOKES", length: 4};

describe("FileCtypeInfo", () => {
    test.each([
        ["an image", [RA, DEC], {ctype: "XY,XY", rank: 0}],
        ["a cube with Stokes", [RA, DEC, FREQ, STOKES], {ctype: "XY,XY,Z,P", rank: 2}],
        ["a cube with Stokes before the spectral axis", [RA, DEC, STOKES, FREQ], {ctype: "XY,XY,Z,P", rank: 2}],
        ["an old name of a spectral axis", [RA, DEC, {...FREQ, type: "VELO-LSR"}], {ctype: "XY,XY,Z", rank: 1}],
        ["a PV image", [{kind: CARTA.AxisKind.AXIS_LINEAR, type: "OFFSET", length: 10}, FREQ], {ctype: "XY,Z", rank: 1}],
        ["axes of length 1", [RA, DEC, {...FREQ, length: 1}, {...STOKES, length: 1}], {ctype: "XY,XY", rank: 0}],
        [
            "a single pixel",
            [
                {...RA, length: 1},
                {...DEC, length: 1}
            ],
            {ctype: "SinglePixelXY", rank: 0}
        ],
        ["axes without a type", [{length: 10}, {length: 10}], {ctype: "", rank: 0}]
    ])("describes %s", (_name, axes, expected) => {
        expect(FileCtypeInfo({axes})).toEqual(expected);
    });

    test("describes an image without a description", () => {
        expect(FileCtypeInfo(undefined)).toEqual({ctype: "", rank: 0});
    });
});
