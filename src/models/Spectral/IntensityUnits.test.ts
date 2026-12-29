import * as AST_MOCK from "ast_wrapper";

import {SpectralType, SpectralUnit} from "enums";

import {loadAst} from "../../ast_wrapper/readCards.testUtils";
import {readFluxUnit} from "../../ast_wrapper/wrapper";

import {
    FormatIntensityUnit,
    GetFluxDensityFromSum,
    GetInitialSpectralUnit,
    GetIntensityConversion,
    GetIntensityOptions,
    type IntensityConfig,
    IsIntensitySupported,
    IsSpectralCtype,
    IsWavelengthDensityUnit,
    ShouldUseSumForFluxDensity
} from "./SpectralDefinition";

const MANGA_UNIT = "1E-17 erg/s/cm^2/Angstrom/spaxel";
const MUSE_UNIT = "10**(-20)*erg/s/cm**2/Angstrom";
const PIXEL_SIZE = (0.5 / 3600) * (Math.PI / 180);
const JY_PIXEL_OPTIONS = ["MJy/pixel", "Jy/pixel", "mJy/pixel", "uJy/pixel"];

const ConfigOf = (nativeIntensityUnit: string, extra: Partial<IntensityConfig> = {}): IntensityConfig => ({nativeIntensityUnit, cdelta1: PIXEL_SIZE, cdelta2: PIXEL_SIZE, wavelengths: [5e-7, 1e-6], ...extra});
const Convert = (config: IntensityConfig, unitTo: string) => Array.from(GetIntensityConversion(config, unitTo)?.(new Float64Array([1, 1])) ?? []);
const ExpectClose = (values: number[], expected: number[]) => {
    expect(values).toHaveLength(expected.length);
    values.forEach((value, i) => expect(value / expected[i]).toBeCloseTo(1, 5));
};

// 1E-17 erg/s/cm^2/Angstrom at 5000 and 10000 Angstrom in Jy, from F_nu = F_lambda * lambda^2 / c
const JY = [8.33910238e-6, 3.33564095e-5];

beforeAll(() => {
    loadAst();
    rs.mocked(AST_MOCK.readFluxUnit).mockImplementation(readFluxUnit);
});

describe("flux density per wavelength", () => {
    test.each([
        [MANGA_UNIT, 1],
        ["1e-17 erg/s/cm2/A/pixel", 1],
        ["10^-17 erg s^-1 cm^-2 Angstrom^-1 spaxel^-1", 1],
        ["10**(-16) erg /s /cm**2 /angstrom /pixel", 10],
        ["1E-16 erg/s/cm^2/nm/pix", 1],
        ["1E-17 ergs/s/cm^2/Angstrom/pixel", 1]
    ])("converts %s with the wavelength of each channel", (unit, factor) => {
        expect(IsWavelengthDensityUnit(unit)).toBe(true);
        ExpectClose(
            Convert(ConfigOf(unit), "Jy/pixel"),
            JY.map(value => value * factor)
        );
    });

    test("stays without an area if the unit has none", () => {
        expect(GetIntensityOptions(ConfigOf(MUSE_UNIT))).toEqual([MUSE_UNIT, "Jy", "mJy", "uJy"]);
        ExpectClose(
            Convert(ConfigOf(MUSE_UNIT), "uJy"),
            JY.map(value => value * 1e3)
        );
    });

    test("converts to surface brightness with the size of a pixel", () => {
        expect(GetIntensityOptions(ConfigOf(MANGA_UNIT))).toEqual([MANGA_UNIT, ...JY_PIXEL_OPTIONS, "MJy/sr", "Jy/arcsec^2", "mJy/arcsec^2", "uJy/arcsec^2"]);
        // A pixel has 0.25 square arcseconds.
        ExpectClose(
            Convert(ConfigOf(MANGA_UNIT), "Jy/arcsec^2"),
            JY.map(value => value * 4)
        );
        ExpectClose(Convert(ConfigOf("1E-17 erg/s/cm^2/Angstrom/arcsec^2"), "Jy/arcsec^2"), JY);
    });

    test.each([
        ["the wavelengths are not known", undefined],
        ["there is no channel", []],
        ["a channel has no wavelength", [5e-7, NaN]]
    ])("offers only the unit of the header when %s", (_, wavelengths) => {
        const config = ConfigOf(MANGA_UNIT, {wavelengths});
        expect(GetIntensityOptions(config)).toEqual([MANGA_UNIT]);
        expect(GetIntensityConversion(config, "Jy/pixel")).toBeUndefined();
    });

    test("gives the flux density of a region from the sum of its pixels", () => {
        const config = ConfigOf(MANGA_UNIT);
        expect(ShouldUseSumForFluxDensity(config, "Jy/pixel")).toBe(true);
        expect(ShouldUseSumForFluxDensity(config, MANGA_UNIT)).toBe(false);
        for (const unit of ["Jy/pixel", "Jy/arcsec^2"]) {
            ExpectClose(Array.from(GetFluxDensityFromSum(new Float64Array([1, 1]), config, {x: 0.5, y: 0.5}, unit) ?? []), JY);
        }
        ExpectClose(
            Array.from(GetFluxDensityFromSum(new Float64Array([1, 1]), ConfigOf(MUSE_UNIT), {x: 0.5, y: 0.5}, "Jy") ?? []),
            JY.map(value => value / 1e3)
        );
    });
});

describe("other units", () => {
    test.each([
        ["mJy/arcsec2", "mJy/arcsec^2", 1],
        ["MJy sr-1", "MJy/sr", 1],
        ["W/m2/Hz/sr", "MJy/sr", 1e20],
        ["Jy/pix", "mJy/pixel", 1000],
        ["erg/s/cm^2/Hz", "Jy", 1e23]
    ])("%s is converted without wavelengths", (unit, unitTo, factor) => {
        expect(IsWavelengthDensityUnit(unit)).toBe(false);
        ExpectClose(Convert(ConfigOf(unit, {wavelengths: undefined}), unitTo), [factor, factor]);
    });

    test.each(["counts", "erg/s/cm^2", "km/s", "Angstrom", "", "erg/s/cm2/Angstrom/", 'Jy"\nEnd', "electron/s"])("%s is not converted", unit => {
        expect(IsIntensitySupported(unit)).toBe(false);
        expect(GetIntensityOptions(ConfigOf(unit))).toEqual([]);
        expect(FormatIntensityUnit(unit)).toBe(unit);
    });
});

test.each([
    [MANGA_UNIT, "×10⁻¹⁷ erg/s/cm²/Å/spaxel"],
    [MUSE_UNIT, "×10⁻²⁰ erg/s/cm²/Å"],
    ["10**(-16) erg /s /cm**2 /angstrom /pixel", "×10⁻¹⁶ erg/s/cm²/Å/pixel"],
    ["erg s-1 cm-2 Angstrom-1", "erg s⁻¹ cm⁻² Å⁻¹"],
    [`(${MUSE_UNIT})^2`, "(×10⁻²⁰ erg/s/cm²/Å)²"],
    ["Jy/beam", "Jy/beam"],
    ["Jy/arcsec^2", "Jy/arcsec^2"]
])("shows %s as %s", (unit, shown) => {
    expect(FormatIntensityUnit(unit)).toBe(shown);
});

test.each([
    [5e-7, SpectralUnit.ANGSTROM],
    [2.2e-6, SpectralUnit.UM],
    [1.3e-3, SpectralUnit.MM]
])("a wavelength of %d m is shown in %s", (value, unit) => {
    expect(GetInitialSpectralUnit(SpectralType.WAVE, "m", value)).toBe(unit);
});

test("a spectral CTYPE can have a lookup table", () => {
    expect(["WAVE-TAB", "WAVE-LOG", "FREQ", "VELO-LSR"].every(IsSpectralCtype)).toBe(true);
    expect(["FDEP", "", undefined, "RA---TAN", "RA---TAB"].some(IsSpectralCtype)).toBe(false);
});
