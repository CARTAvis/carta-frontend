import {IntensityUnitType, SpectralType, SpectralUnit} from "../../enums";

import {
    FindIntensityUnitType,
    GetComputedEntriesForDisplay,
    GetFluxDensityFromSum,
    GetInitialSpectralUnit,
    GetIntensityConversion,
    GetIntensityOptions,
    GetSpectralTypeCode,
    HasNonlinearSpectralAxis,
    IsFrequencyDensityUnit,
    NONLINEAR_SPECTRAL_AXIS_MESSAGE,
    ShouldUseSumForFluxDensity
} from "./SpectralDefinition";

const MakeFileInfo = (isSpectralAxisLinear: boolean, spectral: number = 3) => ({
    axesNumbers: {spatialX: 1, spatialY: 2, spectral, stokes: 0, depth: 3},
    description: {isSpectralAxisLinear},
    computedEntries: [
        {name: "Name", value: "cube.fits"},
        {name: "Frequency range", value: "[100.0000, 200.0000] (GHz)"},
        {name: "Velocity range", value: "[-10.0000, 10.0000] (km/s)"},
        {name: "Pixel unit", value: "Jy/beam"}
    ]
});

describe("nonlinear spectral axis of a file", () => {
    test("is read from the description of the image", () => {
        expect(HasNonlinearSpectralAxis(MakeFileInfo(false))).toBe(true);
        expect(HasNonlinearSpectralAxis(MakeFileInfo(true))).toBe(false);
        expect(HasNonlinearSpectralAxis(MakeFileInfo(false, 0))).toBe(false);
        expect(HasNonlinearSpectralAxis(undefined)).toBe(false);
    });

    test("replaces the backend-derived spectral ranges of the computed entries", () => {
        const entries = GetComputedEntriesForDisplay(MakeFileInfo(false));
        expect(entries.map(entry => [entry.name, entry.value])).toEqual([
            ["Name", "cube.fits"],
            ["Frequency range", NONLINEAR_SPECTRAL_AXIS_MESSAGE],
            ["Velocity range", NONLINEAR_SPECTRAL_AXIS_MESSAGE],
            ["Pixel unit", "Jy/beam"]
        ]);
    });

    test("keeps the computed entries of a linear spectral axis", () => {
        const fileInfo = MakeFileInfo(true);
        expect(GetComputedEntriesForDisplay(fileInfo)).toBe(fileInfo.computedEntries);
        expect(GetComputedEntriesForDisplay(undefined)).toEqual([]);
    });
});

describe("initial spectral unit", () => {
    test.each([
        [SpectralType.WAVE, "Angstrom", SpectralUnit.ANGSTROM],
        [SpectralType.AWAV, "um", SpectralUnit.UM],
        [SpectralType.WAVE, "m", SpectralUnit.MM],
        [SpectralType.FREQ, "Hz", SpectralUnit.GHZ],
        [SpectralType.FREQ, "MHz", SpectralUnit.MHZ],
        [SpectralType.VRAD, "m/s", SpectralUnit.KMS],
        [SpectralType.VOPT, "km/s", SpectralUnit.KMS],
        [SpectralType.WAVE, "micron", SpectralUnit.MM],
        [SpectralType.VRAD, "Hz", SpectralUnit.KMS],
        [SpectralType.FREQ, "km/s", SpectralUnit.GHZ],
        [SpectralType.FREQ, undefined, SpectralUnit.GHZ]
    ])("opens a %s axis in %j as %s", (type, headerUnit, expected) => {
        expect(GetInitialSpectralUnit(type, headerUnit)).toBe(expected);
    });
});

describe("spectral type codes", () => {
    test.each([
        ["WAVE-LOG", "WAVE"],
        [" wave-log ", "WAVE"],
        ["FREQ-F2W", "FREQ"],
        ["AWAV-GRA", "AWAV"],
        ["FREQ", "FREQ"],
        ["VELO-LSR", "VELO"],
        ["FREQ-OBS", "FREQ"],
        ["WAVE-TAB", "WAVE-TAB"],
        ["RA---TAN", "RA---TAN"]
    ])("resolves the coordinate type code of CTYPE %j as %s", (ctype, code) => {
        expect(GetSpectralTypeCode(ctype)).toBe(code);
    });

    test("returns an empty code for a missing CTYPE", () => {
        expect(GetSpectralTypeCode(undefined)).toBe("");
    });
});

const PIXEL_SIZES_ARCSEC = {x: 2, y: 3};
const ARCSEC_TO_RAD = Math.PI / 648000;

const GetConfig = (nativeIntensityUnit: string) => ({
    nativeIntensityUnit,
    bmaj: [2],
    bmin: [3],
    cdelta1: PIXEL_SIZES_ARCSEC.x * ARCSEC_TO_RAD,
    cdelta2: PIXEL_SIZES_ARCSEC.y * ARCSEC_TO_RAD,
    freqGHz: [100]
});

describe("GetFluxDensityFromSum", () => {
    it.each([
        ["Jy/arcsec^2", 6],
        ["K", 6],
        ["MJy/sr", 6 * 2.350443e-11],
        ["Jy/pixel", 1],
        ["Jy/beam", (4 * Math.LN2) / Math.PI]
    ])("integrates %s values with the correct pixel factor", (unitTo, expected) => {
        const result = GetFluxDensityFromSum(new Float64Array([1]), GetConfig(unitTo), PIXEL_SIZES_ARCSEC, unitTo);
        expect(result[0] / expected).toBeCloseTo(1, 7);
    });

    it.each([
        ["Jy/pixel", 6],
        ["MJy/sr", 6e-6]
    ])("converts Jy/arcsec^2 sums to integrated %s values", (unitTo, expected) => {
        const result = GetFluxDensityFromSum(new Float64Array([1]), GetConfig("Jy/arcsec^2"), PIXEL_SIZES_ARCSEC, unitTo);
        expect(result[0] / expected).toBeCloseTo(1, 7);
    });

    it("converts K sums to integrated Jy/beam values", () => {
        const result = GetFluxDensityFromSum(new Float64Array([1]), GetConfig("K"), PIXEL_SIZES_ARCSEC, "Jy/beam");
        const expected = ((100 * 100 * 2 * 3) / 1.222e6) * ((4 * Math.LN2) / Math.PI);
        expect(result[0] / expected).toBeCloseTo(1, 7);
    });
});

describe("ShouldUseSumForFluxDensity", () => {
    it("uses backend flux density for equivalent unit types", () => {
        expect(ShouldUseSumForFluxDensity(GetConfig("Jy/beam"), "mJy/beam")).toBe(false);
    });

    it("uses sum values for different supported unit types", () => {
        expect(ShouldUseSumForFluxDensity(GetConfig("Jy/beam"), "K")).toBe(true);
    });

    it("does not derive flux density for unsupported units", () => {
        expect(ShouldUseSumForFluxDensity(GetConfig("Jy/beam"), "counts")).toBe(false);
    });
});

describe("spectral intensity units", () => {
    test.each(["Jy", "JY", "jy", "mJy", "MJY", "uJY"])("recognizes bare Jansky unit %s regardless of case", unit => {
        expect(IsFrequencyDensityUnit(unit)).toBe(true);
    });

    test("trims bare Jansky units before classifying them", () => {
        expect(IsFrequencyDensityUnit(" JY ")).toBe(true);
    });

    test("does not classify unrelated units as frequency density", () => {
        expect(FindIntensityUnitType("erg")).toBe(IntensityUnitType.Unsupported);
        expect(IsFrequencyDensityUnit("erg")).toBe(false);
    });
});

describe("intensity options", () => {
    const config = {bmaj: [4], bmin: [2], freqGHz: [100]};

    test("begin with a unit of the image that is not one of the usual ones", () => {
        const options = GetIntensityOptions({...config, nativeIntensityUnit: "MJy/beam"});
        expect(options.slice(0, 2)).toEqual(["MJy/beam", "Jy/beam"]);
        expect(GetIntensityOptions({...config, nativeIntensityUnit: "Jy/beam"})[0]).toBe("Jy/beam");
        expect(GetIntensityOptions({...config, nativeIntensityUnit: "unknown"})).toEqual([]);
    });

    test.each(["Jy/arcsec2", "Jy/arcsec**2"])("know %s, and do not list it twice", unit => {
        const options = GetIntensityOptions({...config, nativeIntensityUnit: unit});
        expect(options).toContain("Jy/beam");
        expect(options.filter(option => option.startsWith("Jy/arcsec"))).toEqual([unit]);
        expect(GetIntensityConversion({...config, nativeIntensityUnit: unit}, "mJy/arcsec^2")?.(new Float64Array([2]))[0]).toBeCloseTo(2000);
    });
});
