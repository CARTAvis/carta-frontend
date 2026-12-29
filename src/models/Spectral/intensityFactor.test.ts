import {getIntensityFactor, type PlaneIntensity} from "./intensityFactor";

const ARCSEC = Math.PI / 180 / 3600;

/** A plane at 100 GHz with a beam of 2 arcsec and pixels of 0.5 arcsec, unless the test says something else */
function plane(nativeIntensityUnit: string, {beam = 2 as number | null, freqGHz = [100], channel = 0, pixel = 0.5} = {}): PlaneIntensity {
    const beams = beam === null ? {} : {bmaj: freqGHz.map(() => beam), bmin: freqGHz.map(() => beam)};
    return {config: {nativeIntensityUnit, ...beams, freqGHz, cdelta1: pixel * ARCSEC, cdelta2: pixel * ARCSEC}, channel};
}

/** The usual formula: T/K = 1.222e6 I/(Jy/beam) / (nu/GHz)^2 / (bmaj bmin/arcsec^2) */
const KelvinPerJyBeam = (freqGHz: number, beam: number) => 1.222e6 / freqGHz ** 2 / beam ** 2;
const Relative = (value: number | undefined, expected: number) => (value ?? NaN) / expected;

describe("getIntensityFactor", () => {
    test.each([
        ["Jy/beam", "Jy/beam", 1],
        ["Jy/beam", "JY / BEAM", 1],
        ["Jy/beam", "mJy/beam", 1000],
        ["mJy/beam", "uJy/beam", 1000],
        ["K", "mK", 1000],
        ["count", "count", 1],
        ["", "Jy/beam", 1],
        ["K", " ", 1]
    ])("from %s to %s is %d", (from, to, expected) => {
        expect(getIntensityFactor(plane(from), plane(to))).toBeCloseTo(expected);
    });

    test.each([
        ["Jy/beam", "count"],
        ["km/s", "K"],
        ["count", "adu"]
    ])("from %s to %s does not exist, in both directions", (from, to) => {
        expect(getIntensityFactor(plane(from), plane(to))).toBeUndefined();
        expect(getIntensityFactor(plane(to), plane(from))).toBeUndefined();
    });

    test("uses the beam of the image in Jy/beam, and not that of the other one", () => {
        const expected = KelvinPerJyBeam(100, 2);
        expect(Relative(getIntensityFactor(plane("Jy/beam"), plane("K", {beam: 5})), expected)).toBeCloseTo(1, 3);
        expect(Relative(getIntensityFactor(plane("K", {beam: 5}), plane("Jy/beam")), 1 / expected)).toBeCloseTo(1, 3);
        expect(Relative(getIntensityFactor(plane("Jy/beam"), plane("K", {beam: null})), expected)).toBeCloseTo(1, 3);
    });

    test("uses the channel that is shown", () => {
        const cube = (channel: number) => plane("Jy/beam", {freqGHz: [100, 200], channel});
        const ratio = (getIntensityFactor(cube(0), plane("K")) ?? NaN) / (getIntensityFactor(cube(1), plane("K")) ?? NaN);
        expect(ratio).toBeCloseTo(4);
    });

    test("converts between a beam and a pixel, each of its own image", () => {
        const beamArea = (Math.PI * 2 * 2) / (4 * Math.LN2);
        const factor = getIntensityFactor(plane("Jy/beam", {pixel: 3}), plane("Jy/pixel", {beam: 7}));
        expect(Relative(factor, 0.25 / beamArea)).toBeCloseTo(1, 3);
        expect(Relative(getIntensityFactor(plane("Jy/pixel", {beam: 7}), plane("Jy/beam", {pixel: 3})), beamArea / 0.25)).toBeCloseTo(1, 3);
    });

    test("needs a beam", () => {
        expect(getIntensityFactor(plane("Jy/beam", {beam: null}), plane("K"))).toBeUndefined();
    });
});
