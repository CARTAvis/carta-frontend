import {IntensityUnitType, SpectralType, SpectralUnit} from "../../enums";

import {
    FindIntensityUnitType,
    GetComputedEntriesForDisplay,
    GetFluxDensityFromSum,
    GetInitialSpectralUnit,
    GetIntensityConversion,
    GetIntensityOptions,
    GetSpectralTypeCode,
    HasNonlinearSpectralAlgorithm,
    HasNonlinearSpectralAxis,
    type IntensityConfig,
    IsFrequencyDensityUnit,
    IsWavelengthDensityUnit,
    NONLINEAR_SPECTRAL_AXIS_MESSAGE,
    ShouldUseSumForFluxDensity
} from "./SpectralDefinition";

const MakeFileInfo = (ctype3: string | undefined, spectral: number = 3) => ({
    axesNumbers: {spatialX: 1, spatialY: 2, spectral, stokes: 0, depth: 3},
    headerEntries: [{name: "CTYPE1", value: "RA---TAN"}, {name: "CTYPE2", value: "DEC--TAN"}, ...(ctype3 === undefined ? [] : [{name: "CTYPE3", value: ctype3}])],
    computedEntries: [
        {name: "Name", value: "cube.fits"},
        {name: "Frequency range", value: "[100.0000, 200.0000] (GHz)"},
        {name: "Velocity range", value: "[-10.0000, 10.0000] (km/s)"},
        {name: "Pixel unit", value: "Jy/beam"}
    ]
});

describe("nonlinear spectral axis of a file", () => {
    test("is detected from the CTYPE of the spectral axis", () => {
        expect(HasNonlinearSpectralAxis(MakeFileInfo("WAVE-LOG"))).toBe(true);
        expect(HasNonlinearSpectralAxis(MakeFileInfo("FREQ"))).toBe(false);
        expect(HasNonlinearSpectralAxis(MakeFileInfo(undefined))).toBe(false);
        expect(HasNonlinearSpectralAxis(MakeFileInfo("WAVE-LOG", 0))).toBe(false);
        expect(HasNonlinearSpectralAxis(undefined)).toBe(false);
    });

    test("replaces the backend-derived spectral ranges of the computed entries", () => {
        const entries = GetComputedEntriesForDisplay(MakeFileInfo("WAVE-LOG"));
        expect(entries.map(entry => [entry.name, entry.value])).toEqual([
            ["Name", "cube.fits"],
            ["Frequency range", NONLINEAR_SPECTRAL_AXIS_MESSAGE],
            ["Velocity range", NONLINEAR_SPECTRAL_AXIS_MESSAGE],
            ["Pixel unit", "Jy/beam"]
        ]);
    });

    test("keeps the computed entries of a linear spectral axis", () => {
        const fileInfo = MakeFileInfo("FREQ");
        expect(GetComputedEntriesForDisplay(fileInfo)).toBe(fileInfo.computedEntries);
        expect(GetComputedEntriesForDisplay(undefined)).toEqual([]);
    });

    test("prefers the frame's nonlinear-axis decision over the header when one is given", () => {
        const linearHeader = MakeFileInfo("FREQ");
        const fromFrame = GetComputedEntriesForDisplay(linearHeader, true);
        expect(fromFrame.find(entry => entry.name === "Frequency range")?.value).toBe(NONLINEAR_SPECTRAL_AXIS_MESSAGE);
        expect(fromFrame.find(entry => entry.name === "Pixel unit")?.value).toBe("Jy/beam");

        const nonlinearHeader = MakeFileInfo("WAVE-LOG");
        expect(GetComputedEntriesForDisplay(nonlinearHeader, false)).toBe(nonlinearHeader.computedEntries);
    });
});

describe("nonlinear spectral algorithm codes", () => {
    test.each([
        ["WAVE-LOG", true],
        [" wave-log ", true],
        ["FREQ-F2W", true],
        ["WAVE-TAB", true],
        ["AWAV-GRI", true],
        ["FREQ", false],
        ["WAVE", false],
        ["VELO-LSR", false],
        ["RA---TAN", false],
        ["", false],
        [undefined, false]
    ])("classifies CTYPE %j as nonlinear: %s", (ctype, isNonlinear) => {
        expect(HasNonlinearSpectralAlgorithm(ctype)).toBe(isNonlinear);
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
        ["VELO-LSR", "VELO-LSR"],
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

describe("flux density per unit wavelength", () => {
    const mangaUnit = "1E-17 erg/s/cm^2/Angstrom/spaxel";
    // Vacuum wavelengths of 5000 and 10000 Angstrom
    const freqGHz = [599584.916, 299792.458];
    // 1E-17 erg/s/cm^2/Angstrom in Jy, from F_nu = 3.33564095E4 * lambda^2 * F_lambda
    const jy = [8.33910238e-6, 3.33564095e-5];
    const getConfig = (nativeIntensityUnit: string) => ({nativeIntensityUnit, cdelta1: 0.5 * ARCSEC_TO_RAD, cdelta2: 0.5 * ARCSEC_TO_RAD, freqGHz});
    const convert = (config: IntensityConfig, unitTo: string, values = [1, 1]) => Array.from(GetIntensityConversion(config, unitTo)?.(new Float32Array(values)) ?? []);
    const expectClose = (values: number[], expected: number[]) => {
        expect(values).toHaveLength(expected.length);
        values.forEach((value, i) => expect(value / expected[i]).toBeCloseTo(1, 6));
    };

    test.each([
        mangaUnit,
        "1e-17 erg/s/cm2/A/pixel",
        "10**(-17)*erg/s/cm**2/Angstrom",
        // As the backend writes the unit above
        "10(-17).erg/s/cm2/Angstrom",
        "10-17 erg/s/cm2/Angstrom",
        "10^-17 erg s^-1 cm^-2 Angstrom^-1",
        "1E-17 erg/(s cm^2 Angstrom)",
        "1E-17 erg/s/(cm2.Angstrom)/pix",
        "1E-17 erg s-1 cm-2 A-1 spaxel-1",
        "1E-17 ergs/s/cm^2/Angstrom",
        "1E-16 erg/s/cm^2/nm",
        "1E-13 erg/s/cm^2/um/spaxel"
    ])("converts %s to Jy/pixel with the wavelength of each channel", unit => {
        expect(FindIntensityUnitType(unit)).toBe(IntensityUnitType.WavelengthDensityPixel);
        expectClose(convert(getConfig(unit), "Jy/pixel"), jy);
    });

    test.each([
        "erg/s/cm^2/Hz",
        "erg/s/cm^2",
        "erg/s/cm^2/Angstrom/beam",
        "erg/s cm^2/Angstrom",
        "erg/(s cm^2 Angstrom",
        "1E-17",
        "Angstrom",
        "",
        "km/s",
        "0 erg/s/cm^2/Angstrom",
        "1E999 erg/s/cm^2/Angstrom",
        "erg/s/cm2/Angstrom/",
        "erg//s/cm2/Angstrom",
        "erg ergs/s/cm2/Angstrom",
        "erg/(s cm2 Angstrom*)",
        "erg/s/cm2/Angstrom()"
    ])("does not take %s as flux density per unit wavelength", unit => {
        expect(IsWavelengthDensityUnit(unit)).toBe(false);
        expect(FindIntensityUnitType(unit)).toBe(IntensityUnitType.Unsupported);
        expect(GetIntensityOptions(getConfig(unit))).toEqual([]);
    });

    test("offers the unit of the header first, then Jy", () => {
        const options = GetIntensityOptions(getConfig(mangaUnit));
        expect(options).toEqual([mangaUnit, "MJy/pixel", "Jy/pixel", "mJy/pixel", "uJy/pixel", "MJy/sr", "Jy/arcsec^2", "mJy/arcsec^2", "uJy/arcsec^2"]);
        options.slice(1).forEach(option => expect(convert(getConfig(mangaUnit), option).every(isFinite)).toBe(true));
    });

    test.each([
        ["the image has no frequencies", undefined],
        ["there is no channel", []],
        ["a channel has no frequency", [freqGHz[0], NaN]]
    ])("offers only the unit of the header when %s", (_, freqGHz) => {
        expect(GetIntensityOptions({...getConfig(mangaUnit), freqGHz})).toEqual([mangaUnit]);
    });

    test("offers no other area when the pixel size is unknown", () => {
        const config = {nativeIntensityUnit: mangaUnit, freqGHz};
        expect(GetIntensityOptions(config)).toEqual([mangaUnit, "MJy/pixel", "Jy/pixel", "mJy/pixel", "uJy/pixel"]);
    });

    test("does not convert between areas for a zero pixel width", () => {
        const config = {...getConfig(mangaUnit), cdelta1: 0};
        expect(GetIntensityOptions(config)).toEqual([mangaUnit, "MJy/pixel", "Jy/pixel", "mJy/pixel", "uJy/pixel"]);
        expect(GetIntensityConversion(config, "Jy/arcsec^2")).toBeUndefined();
    });

    test("converts to other areas", () => {
        // A pixel is 0.25 arcsec^2
        const perArcsec2 = jy.map(value => value * 4);
        expectClose(
            convert(getConfig(mangaUnit), "uJy/arcsec^2"),
            perArcsec2.map(value => value * 1e6)
        );
        expectClose(
            convert(getConfig(mangaUnit), "MJy/sr"),
            perArcsec2.map(value => value / 2.350443e-11 / 1e6)
        );
        const surfaceBrightness = getConfig("1E-17 erg/s/cm^2/Angstrom/arcsec^2");
        expectClose(convert(surfaceBrightness, "Jy/arcsec^2"), jy);
        expectClose(
            convert(surfaceBrightness, "Jy/pixel"),
            jy.map(value => value / 4)
        );
    });

    test("scales between two units of flux density per unit wavelength", () => {
        expectClose(convert(getConfig(mangaUnit), "1E-20 erg/s/cm^2/Angstrom"), [1000, 1000]);
        expect(GetIntensityConversion(getConfig("Jy/pixel"), mangaUnit)).toBeUndefined();
    });

    test("integrates a region from its sum", () => {
        const config = getConfig(mangaUnit);
        expect(ShouldUseSumForFluxDensity(config, "Jy/pixel")).toBe(true);
        for (const unit of ["Jy/pixel", "Jy/arcsec^2"]) {
            expectClose(
                Array.from(GetFluxDensityFromSum(new Float64Array([10, 10]), config, {x: 0.5, y: 0.5}, unit) ?? []),
                jy.map(value => value * 10)
            );
        }
    });

    test("integrates a region in Jy/pixel without a pixel size, and does not scale per-pixel wavelength density by pixel area", () => {
        const config = {nativeIntensityUnit: mangaUnit, freqGHz};
        expectClose(
            Array.from(GetFluxDensityFromSum(new Float64Array([10, 10]), config, null, "Jy/pixel") ?? []),
            jy.map(value => value * 10)
        );
        expect(Array.from(GetFluxDensityFromSum(new Float64Array([10, 10]), getConfig(mangaUnit), {x: 0.5, y: 0.5}, mangaUnit) ?? [])).toEqual([10, 10]);
    });
});
