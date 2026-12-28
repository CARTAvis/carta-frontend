import {type CARTA} from "carta-protobuf";

import {FrequencyUnit, IntensityUnitType, SpectralSystem, SpectralType, SpectralUnit} from "enums";

export interface SpectralTypeSet {
    code: string;
    unit: string;
    name: string;
}

// From FITS standard (Table 25 of V4.0 of "Definition of the Flexible Image Transport System")
export const STANDARD_SPECTRAL_TYPE_SETS: SpectralTypeSet[] = [
    {code: "FREQ", name: "Frequency", unit: "Hz"},
    {code: "ENER", name: "Energy", unit: "J"},
    {code: "WAVN", name: "Wavenumber", unit: "1/m"},
    {code: "VRAD", name: "Radio velocity", unit: "m/s"},
    {code: "WAVE", name: "Vacuum wavelength", unit: "m"},
    {code: "VOPT", name: "Optical velocity", unit: "m/s"},
    {code: "ZOPT", name: "Redshift", unit: ""},
    {code: "AWAV", name: "Air wavelength", unit: "m"},
    {code: "VELO", name: "Apparent radial velocity", unit: "m/s"},
    {code: "BETA", name: "Beta", unit: ""}
];

// Non-linear spectral algorithm codes (Table 26 of V4.0 of "Definition of the Flexible Image Transport System"), e.g. WAVE-LOG or FREQ-F2W.
// "TAB" is left out: the lookup table of such an axis is not available to the frontend, so it cannot be converted.
const SPECTRAL_ALGORITHM_CODES = ["LOG", "F2W", "F2V", "F2A", "W2F", "W2V", "W2A", "V2F", "V2W", "V2A", "A2F", "A2W", "A2V", "GRI", "GRA"];

/**
 * Get the spectral coordinate type code of a CTYPE value, without its non-linear algorithm code (e.g. "WAVE" for "WAVE-LOG")
 * @param ctype - CTYPE value of the spectral axis
 */
export const GetSpectralTypeCode = (ctype: string | undefined): string => {
    const value = ctype?.trim().toUpperCase() ?? "";
    const match = value.match(/^([A-Z]{4})-([A-Z0-9]{3})$/);
    return match && SPECTRAL_ALGORITHM_CODES.includes(match[2]) ? match[1] : value;
};

const NONLINEAR_SPECTRAL_ALGORITHM_CODES = [...SPECTRAL_ALGORITHM_CODES, "TAB"];

export const HasNonlinearSpectralAlgorithm = (ctype: string | undefined): boolean => {
    const match = ctype
        ?.trim()
        .toUpperCase()
        .match(/^([A-Z]{4})-([A-Z0-9]{3})$/);
    return !!match && NONLINEAR_SPECTRAL_ALGORITHM_CODES.includes(match[2]);
};

export const NONLINEAR_SPECTRAL_AXIS_MESSAGE = "Not available for nonlinear spectral axes";

export const HasNonlinearSpectralAxis = (fileInfoExtended: CARTA.FileInfoExtended.$Properties | null | undefined): boolean => {
    const spectralNumber = fileInfoExtended?.axesNumbers?.spectral ?? 0;
    if (spectralNumber <= 0) {
        return false;
    }
    const ctype = fileInfoExtended?.headerEntries?.find(entry => entry.name?.trim() === `CTYPE${spectralNumber}`)?.value;
    return HasNonlinearSpectralAlgorithm(ctype ?? undefined);
};

const BACKEND_SPECTRAL_INFO_ENTRIES = ["Frequency", "Frequency range", "Velocity", "Velocity range"];

export const GetComputedEntriesForDisplay = (fileInfoExtended: CARTA.FileInfoExtended.$Properties | null | undefined, isSpectralAxisNonlinear?: boolean): CARTA.HeaderEntry.$Properties[] => {
    const entries = fileInfoExtended?.computedEntries ?? [];
    if (!(isSpectralAxisNonlinear ?? HasNonlinearSpectralAxis(fileInfoExtended))) {
        return entries;
    }
    return entries.map(entry => (BACKEND_SPECTRAL_INFO_ENTRIES.includes(entry.name ?? "") ? {...entry, value: NONLINEAR_SPECTRAL_AXIS_MESSAGE} : entry));
};

// Channel is not a valid standalone spectral type
export const IsSpectralTypeSupported = (typeStr: string): boolean => {
    const normalizedStr = typeStr?.toUpperCase();
    return Object.values(SpectralType).includes(normalizedStr as SpectralType) && normalizedStr !== SpectralType.CHANNEL;
};

/** The coordinates that images can be matched in. "Native" only shows the values of one image, and has no unit that two images share. */
export const SPECTRAL_MATCHING_TYPES: SpectralType[] = Object.values(SpectralType).filter(type => type !== SpectralType.NATIVE);

export const IsSpectralMatchingTypeValid = (type: SpectralType) => {
    return type && SPECTRAL_MATCHING_TYPES.includes(type);
};

export const IsSpectralUnitSupported = (unit: string): boolean => {
    return Object.values(SpectralUnit).includes(unit as SpectralUnit);
};

export const IsSpectralSystemSupported = (systemStr: string): boolean => {
    const normalizedStr = systemStr?.toUpperCase();
    return Object.values(SpectralSystem).includes(normalizedStr as SpectralSystem);
};

export const GetFreqInGHz = (unit: string | undefined, value: number): number => {
    if (unit && Object.values(FrequencyUnit).includes(unit as FrequencyUnit) && isFinite(value)) {
        if (unit === FrequencyUnit.GHZ) {
            return value;
        } else if (unit === FrequencyUnit.MHZ) {
            return value / 1e3;
        } else if (unit === FrequencyUnit.KHZ) {
            return value / 1e6;
        } else {
            return value / 1e9;
        }
    }
    return NaN;
};

export const SPECTRAL_TYPE_STRING = new Map<SpectralType, string>([
    [SpectralType.VRAD, "Radio velocity"],
    [SpectralType.VOPT, "Optical velocity"],
    [SpectralType.FREQ, "Frequency"],
    [SpectralType.WAVE, "Vacuum wavelength"],
    [SpectralType.AWAV, "Air wavelength"],
    [SpectralType.CHANNEL, "Channel"],
    [SpectralType.NATIVE, "Native"]
]);

export const SPECTRAL_DEFAULT_UNIT = new Map<SpectralType, SpectralUnit>([
    [SpectralType.VRAD, SpectralUnit.KMS],
    [SpectralType.VOPT, SpectralUnit.KMS],
    [SpectralType.FREQ, SpectralUnit.GHZ],
    [SpectralType.WAVE, SpectralUnit.MM],
    [SpectralType.AWAV, SpectralUnit.MM]
]);

export const GenCoordinateLabel = (type: SpectralType | null, unit: SpectralUnit | null): string => {
    return `${type ? SPECTRAL_TYPE_STRING.get(type) : ""}${unit ? " (" + unit + ")" : ""}`;
};

export const SPECTRAL_COORDS_SUPPORTED = new Map<string, {type: SpectralType; unit: SpectralUnit | null}>([
    [GenCoordinateLabel(SpectralType.VRAD, SpectralUnit.KMS), {type: SpectralType.VRAD, unit: SpectralUnit.KMS}],
    [GenCoordinateLabel(SpectralType.VRAD, SpectralUnit.MS), {type: SpectralType.VRAD, unit: SpectralUnit.MS}],
    [GenCoordinateLabel(SpectralType.VOPT, SpectralUnit.KMS), {type: SpectralType.VOPT, unit: SpectralUnit.KMS}],
    [GenCoordinateLabel(SpectralType.VOPT, SpectralUnit.MS), {type: SpectralType.VOPT, unit: SpectralUnit.MS}],
    [GenCoordinateLabel(SpectralType.FREQ, SpectralUnit.GHZ), {type: SpectralType.FREQ, unit: SpectralUnit.GHZ}],
    [GenCoordinateLabel(SpectralType.FREQ, SpectralUnit.MHZ), {type: SpectralType.FREQ, unit: SpectralUnit.MHZ}],
    [GenCoordinateLabel(SpectralType.FREQ, SpectralUnit.KHZ), {type: SpectralType.FREQ, unit: SpectralUnit.KHZ}],
    [GenCoordinateLabel(SpectralType.FREQ, SpectralUnit.HZ), {type: SpectralType.FREQ, unit: SpectralUnit.HZ}],
    [GenCoordinateLabel(SpectralType.WAVE, SpectralUnit.M), {type: SpectralType.WAVE, unit: SpectralUnit.M}],
    [GenCoordinateLabel(SpectralType.WAVE, SpectralUnit.MM), {type: SpectralType.WAVE, unit: SpectralUnit.MM}],
    [GenCoordinateLabel(SpectralType.WAVE, SpectralUnit.UM), {type: SpectralType.WAVE, unit: SpectralUnit.UM}],
    [GenCoordinateLabel(SpectralType.WAVE, SpectralUnit.NM), {type: SpectralType.WAVE, unit: SpectralUnit.NM}],
    [GenCoordinateLabel(SpectralType.WAVE, SpectralUnit.ANGSTROM), {type: SpectralType.WAVE, unit: SpectralUnit.ANGSTROM}],
    [GenCoordinateLabel(SpectralType.WAVE, SpectralUnit.M_SQUARE), {type: SpectralType.WAVE, unit: SpectralUnit.M_SQUARE}],
    [GenCoordinateLabel(SpectralType.WAVE, SpectralUnit.MM_SQUARE), {type: SpectralType.WAVE, unit: SpectralUnit.MM_SQUARE}],
    [GenCoordinateLabel(SpectralType.WAVE, SpectralUnit.UM_SQUARE), {type: SpectralType.WAVE, unit: SpectralUnit.UM_SQUARE}],
    [GenCoordinateLabel(SpectralType.WAVE, SpectralUnit.NM_SQUARE), {type: SpectralType.WAVE, unit: SpectralUnit.NM_SQUARE}],
    [GenCoordinateLabel(SpectralType.WAVE, SpectralUnit.ANGSTROM_SQUARE), {type: SpectralType.WAVE, unit: SpectralUnit.ANGSTROM_SQUARE}],
    [GenCoordinateLabel(SpectralType.AWAV, SpectralUnit.M), {type: SpectralType.AWAV, unit: SpectralUnit.M}],
    [GenCoordinateLabel(SpectralType.AWAV, SpectralUnit.MM), {type: SpectralType.AWAV, unit: SpectralUnit.MM}],
    [GenCoordinateLabel(SpectralType.AWAV, SpectralUnit.UM), {type: SpectralType.AWAV, unit: SpectralUnit.UM}],
    [GenCoordinateLabel(SpectralType.AWAV, SpectralUnit.NM), {type: SpectralType.AWAV, unit: SpectralUnit.NM}],
    [GenCoordinateLabel(SpectralType.AWAV, SpectralUnit.ANGSTROM), {type: SpectralType.AWAV, unit: SpectralUnit.ANGSTROM}],
    [GenCoordinateLabel(SpectralType.AWAV, SpectralUnit.M_SQUARE), {type: SpectralType.AWAV, unit: SpectralUnit.M_SQUARE}],
    [GenCoordinateLabel(SpectralType.AWAV, SpectralUnit.MM_SQUARE), {type: SpectralType.AWAV, unit: SpectralUnit.MM_SQUARE}],
    [GenCoordinateLabel(SpectralType.AWAV, SpectralUnit.UM_SQUARE), {type: SpectralType.AWAV, unit: SpectralUnit.UM_SQUARE}],
    [GenCoordinateLabel(SpectralType.AWAV, SpectralUnit.NM_SQUARE), {type: SpectralType.AWAV, unit: SpectralUnit.NM_SQUARE}],
    [GenCoordinateLabel(SpectralType.AWAV, SpectralUnit.ANGSTROM_SQUARE), {type: SpectralType.AWAV, unit: SpectralUnit.ANGSTROM_SQUARE}],
    ["Channel", {type: SpectralType.CHANNEL, unit: null}]
]);

/**
 * Get the initial unit of a spectral coordinate: the header unit if it is a supported unit of the type and not the standard base
 * unit of the type (e.g. Angstrom for a wavelength axis), otherwise the default unit of the type (e.g. GHz for a frequency axis in Hz)
 * @param type - spectral type of the axis
 * @param headerUnit - CUNIT value of the axis
 */
export const GetInitialSpectralUnit = (type: SpectralType, headerUnit: string | undefined): SpectralUnit | null => {
    const standardUnit = STANDARD_SPECTRAL_TYPE_SETS.find(set => set.code === type)?.unit;
    if (headerUnit && headerUnit !== standardUnit && SPECTRAL_COORDS_SUPPORTED.has(GenCoordinateLabel(type, headerUnit as SpectralUnit))) {
        return headerUnit as SpectralUnit;
    }
    return SPECTRAL_DEFAULT_UNIT.get(type) ?? null;
};

enum Jansky {
    MJy = "MJy",
    Jy = "Jy",
    mJy = "mJy",
    uJy = "uJy"
}

enum Kelvin {
    K = "K",
    mK = "mK"
}

const Jys = Object.values(Jansky);
const INTENSITY_OPTIONS_MAP = new Map<IntensityUnitType, string[]>([
    [IntensityUnitType.Kelvin, Object.values(Kelvin)],
    [IntensityUnitType.JyBeam, Jys.filter(jy => jy !== Jansky.MJy).map(jy => `${jy}/beam`)],
    [IntensityUnitType.JySr, Jys.filter(jy => jy === Jansky.MJy).map(jy => `${jy}/sr`)],
    [IntensityUnitType.JyArcsec2, Jys.filter(jy => jy !== Jansky.MJy).map(jy => `${jy}/arcsec^2`)],
    [IntensityUnitType.JyPixel, Jys.map(jy => `${jy}/pixel`)]
]);

/** The size of each accepted wavelength unit in Angstrom. */
const WAVELENGTH_UNITS_IN_ANGSTROM = new Map<string, number>([
    ["angstrom", 1],
    ["angstroms", 1],
    ["ang", 1],
    ["a", 1],
    ["nm", 10],
    ["um", 1e4],
    ["micron", 1e4]
]);
const PIXEL_UNITS = ["spaxel", "pixel", "pix"];

/** Splits a unit such as "erg/s/(cm^2 Angstrom)" into the power of each part, in lower case, or returns undefined. */
const ParseUnitPowers = (unitStr: string): Map<string, number> | undefined => {
    const powers = new Map<string, number>();
    const tokens = unitStr.toLowerCase().match(/[a-z]+(?:(?:\*\*|\^)?(?:\([+-]?\d+\)|[+-]?\d+))?|[/*.()]|\S/g) ?? [];
    // The sign of the powers in each open parenthesis
    const signs = [1];
    let isDivisor = false;
    let isOperandRequired = true;
    for (const token of tokens) {
        const part = token.match(/^([a-z]+)[*^(]*([+-]?\d+)?\)?$/);
        if (part) {
            const power = Number(part[2] ?? 1) * signs[signs.length - 1] * (isDivisor ? -1 : 1);
            powers.set(part[1], (powers.get(part[1]) ?? 0) + power);
            isOperandRequired = false;
            isDivisor = false;
        } else if (token === "(") {
            signs.push(signs[signs.length - 1] * (isDivisor ? -1 : 1));
            isOperandRequired = true;
            isDivisor = false;
        } else if (isOperandRequired) {
            return undefined;
        } else if (token === ")" && signs.length > 1) {
            signs.pop();
        } else if (token === "/" || token === "*" || token === ".") {
            isOperandRequired = true;
            isDivisor = token === "/";
        } else {
            return undefined;
        }
    }
    return !isOperandRequired && signs.length === 1 ? powers : undefined;
};

type WavelengthDensityUnit = {type: IntensityUnitType.WavelengthDensityPixel | IntensityUnitType.WavelengthDensityArcsec2; scale: number};

/**
 * Parses a unit of flux density per unit wavelength, such as "1E-17 erg/s/cm^2/Angstrom/spaxel".
 * The backend can drop the "**" of a power, as in "10(-20).erg/s/cm2/Angstrom".
 * The scale is the size of the unit in erg/s/cm^2/Angstrom. A unit without an area is the flux density of each pixel.
 */
const ParseWavelengthDensityUnit = (unitStr: string | undefined): WavelengthDensityUnit | undefined => {
    const [, base, exponentInParentheses, exponent, factor, unit] = unitStr?.trim().match(/^(?:(?:(10)(?:(?:\*\*|\^)?\(([+-]?\d+)\)|(?:\*\*|\^|(?=[+-]))([+-]?\d+))|(\d*\.?\d+(?:[eE][+-]?\d+)?))\s*[*.]?\s*)?([a-zA-Z(].*)$/) ?? [];
    const powers = unit ? ParseUnitPowers(unit) : undefined;
    if (!powers) {
        return undefined;
    }

    const takePower = (name: string, power: number): boolean => powers.get(name) === power && powers.delete(name);
    const wavelengthUnit = Array.from(powers.keys()).find(name => WAVELENGTH_UNITS_IN_ANGSTROM.has(name));
    if (!wavelengthUnit || !takePower(wavelengthUnit, -1) || !(takePower("erg", 1) || takePower("ergs", 1)) || !takePower("s", -1) || !takePower("cm", -2)) {
        return undefined;
    }
    const isPerArcsec2 = takePower("arcsec", -2);
    if (!isPerArcsec2) {
        PIXEL_UNITS.some(name => takePower(name, -1));
    }
    const scale = (base ? Number(`1e${exponentInParentheses ?? exponent}`) : Number(factor ?? 1)) / (WAVELENGTH_UNITS_IN_ANGSTROM.get(wavelengthUnit) ?? NaN);
    if (powers.size || !Number.isFinite(scale) || scale <= 0) {
        return undefined;
    }
    return {type: isPerArcsec2 ? IntensityUnitType.WavelengthDensityArcsec2 : IntensityUnitType.WavelengthDensityPixel, scale};
};

export const IsWavelengthDensityUnit = (unitStr: string | undefined): boolean => ParseWavelengthDensityUnit(unitStr) !== undefined;

export const FindIntensityUnitType = (unitStr: string): IntensityUnitType => {
    const lowercaseJyBeam = INTENSITY_OPTIONS_MAP.get(IntensityUnitType.JyBeam)?.map(unit => {
        return unit.toLowerCase();
    });
    const lowercaseJySr = INTENSITY_OPTIONS_MAP.get(IntensityUnitType.JySr)?.map(unit => {
        return unit.toLowerCase();
    });
    const lowercaseJyArcsec2 = INTENSITY_OPTIONS_MAP.get(IntensityUnitType.JyArcsec2)?.map(unit => {
        return unit.toLowerCase();
    });
    const lowercaseJyPixel = INTENSITY_OPTIONS_MAP.get(IntensityUnitType.JyPixel)?.map(unit => {
        return unit.toLowerCase();
    });
    const lowercaseKelvins = INTENSITY_OPTIONS_MAP.get(IntensityUnitType.Kelvin)?.map(unit => {
        return unit.toLowerCase();
    });
    const lowercaseUnitStr = unitStr?.toLowerCase();

    if (lowercaseJyBeam?.includes(lowercaseUnitStr)) {
        return IntensityUnitType.JyBeam;
    } else if (lowercaseJySr?.includes(lowercaseUnitStr)) {
        return IntensityUnitType.JySr;
    } else if (lowercaseJyArcsec2?.includes(lowercaseUnitStr)) {
        return IntensityUnitType.JyArcsec2;
    } else if (lowercaseJyPixel?.includes(lowercaseUnitStr)) {
        return IntensityUnitType.JyPixel;
    } else if (lowercaseKelvins?.includes(lowercaseUnitStr)) {
        return IntensityUnitType.Kelvin;
    } else {
        return ParseWavelengthDensityUnit(unitStr)?.type ?? IntensityUnitType.Unsupported;
    }
};

export const IsIntensitySupported = (unitStr: string): boolean => {
    return FindIntensityUnitType(unitStr) !== IntensityUnitType.Unsupported;
};

export const IsFrequencyDensityUnit = (unitStr: string): boolean => {
    const unitType = FindIntensityUnitType(unitStr);
    const normalizedUnitStr = unitStr?.trim().toLowerCase();
    const isJansky = Jys.some(jy => jy.toLowerCase() === normalizedUnitStr);
    return isJansky || [IntensityUnitType.JyBeam, IntensityUnitType.JySr, IntensityUnitType.JyArcsec2, IntensityUnitType.JyPixel].includes(unitType);
};

export type IntensityConfig = {nativeIntensityUnit: string; bmaj?: number[]; bmin?: number[]; cdelta1?: number; cdelta2?: number; freqGHz?: number[]};
const FindConvertibleIntensityTypes = (config: IntensityConfig): IntensityUnitType[] => {
    const options: IntensityUnitType[] = [];
    const type = FindIntensityUnitType(config?.nativeIntensityUnit);
    if (type !== IntensityUnitType.Unsupported) {
        if (type === IntensityUnitType.Kelvin) {
            options.push(IntensityUnitType.Kelvin);
            if (config?.bmaj?.every(x => isFinite(x)) && config?.bmin?.every(x => isFinite(x)) && config?.freqGHz?.every(x => isFinite(x))) {
                options.push(IntensityUnitType.JyBeam);
                options.push(IntensityUnitType.JySr);
                options.push(IntensityUnitType.JyArcsec2);
            }
        } else if (type === IntensityUnitType.JyBeam) {
            options.push(IntensityUnitType.JyBeam);
            if (config?.bmaj?.every(x => isFinite(x)) && config?.bmin?.every(x => isFinite(x))) {
                options.push(IntensityUnitType.JySr);
                options.push(IntensityUnitType.JyArcsec2);
                if (config?.freqGHz?.every(x => isFinite(x))) {
                    options.push(IntensityUnitType.Kelvin);
                }
            }
        } else if (type === IntensityUnitType.JySr || type === IntensityUnitType.JyArcsec2) {
            options.push(IntensityUnitType.JySr);
            options.push(IntensityUnitType.JyArcsec2);
            if (config?.bmaj?.every(x => isFinite(x)) && config?.bmin?.every(x => isFinite(x))) {
                options.push(IntensityUnitType.JyBeam);
                if (config?.freqGHz?.every(x => isFinite(x))) {
                    options.push(IntensityUnitType.Kelvin);
                }
            }
            if (Number.isFinite(config?.cdelta1) && Number.isFinite(config?.cdelta2)) {
                options.push(IntensityUnitType.JyPixel);
            }
        } else if (type === IntensityUnitType.JyPixel) {
            options.push(IntensityUnitType.JyPixel);
            if (Number.isFinite(config?.cdelta1) && Number.isFinite(config?.cdelta2)) {
                options.push(IntensityUnitType.JySr);
                options.push(IntensityUnitType.JyArcsec2);
            }
        } else if (config.freqGHz?.length && config.freqGHz.every(x => isFinite(x) && x > 0)) {
            const pixelArea = (config.cdelta1 ?? NaN) * (config.cdelta2 ?? NaN);
            const hasPixelSize = Number.isFinite(pixelArea) && pixelArea > 0;
            if (hasPixelSize || type === IntensityUnitType.WavelengthDensityPixel) {
                options.push(IntensityUnitType.JyPixel);
            }
            if (hasPixelSize || type === IntensityUnitType.WavelengthDensityArcsec2) {
                options.push(IntensityUnitType.JySr);
                options.push(IntensityUnitType.JyArcsec2);
            }
        }
    }
    return options;
};

export const GetIntensityOptions = (config: IntensityConfig): string[] => {
    const convertibleTypes = FindConvertibleIntensityTypes(config);
    // A unit of flux density per unit wavelength has many spellings, so only the one in the header is offered
    const supportedOptions: string[] = IsWavelengthDensityUnit(config?.nativeIntensityUnit) ? [config.nativeIntensityUnit] : [];
    convertibleTypes?.forEach(type => {
        supportedOptions.push(...(INTENSITY_OPTIONS_MAP.get(type) ?? []));
    });
    return supportedOptions;
};

export const GetCommonIntensityOptions = (intensityConfigs: IntensityConfig[]): string[] => {
    if ((intensityConfigs as IntensityConfig[]).length !== undefined && intensityConfigs[0]) {
        const intensityOptionsArray = intensityConfigs.map(intensityConfig => GetIntensityOptions(intensityConfig));
        return intensityOptionsArray.reduce((prevFrameOptions, currentFrameOptions) => prevFrameOptions.filter(option => currentFrameOptions.includes(option)));
    } else {
        return [];
    }
};

const JyBeamToKelvin = (freqGHz: number, bmaj: number, bmin: number, isForward: boolean = true): number => {
    const coefficient = (1.222 * 1e6) / (freqGHz * freqGHz * bmaj * bmin);
    return isForward ? coefficient : 1 / coefficient;
};

const JyBeamToJySr = (bmaj: number, bmin: number, isForward: boolean = true): number => {
    const bmajRad = (bmaj * Math.PI) / 648000;
    const bminRad = (bmin * Math.PI) / 648000;
    const omega = (Math.PI * bmajRad * bminRad) / (4 * Math.LN2);
    return isForward ? 1 / omega : omega;
};

const JySrToJyArcsec2 = (isForward: boolean = true): number => {
    const constant = 2.350443 * 1e-11;
    return isForward ? constant : 1 / constant;
};

const JyPixelToJyArcsec2 = (cdelta1: number, cdelta2: number, isForward: boolean = true): number => {
    const coefficient = (2.350443 * 1e-11) / (cdelta1 * cdelta2);
    return isForward ? coefficient : 1 / coefficient;
};

/** The factor from erg/s/cm^2/Angstrom to Jy: F_nu = F_lambda * lambda^2 / c. */
const WavelengthDensityToJy = (freqGHz: number): number => {
    const speedOfLight = 2.99792458e18; // Angstrom/s
    const wavelength = speedOfLight / (freqGHz * 1e9);
    return (1e23 * wavelength * wavelength) / speedOfLight;
};

export type IntensityConversion = (values: Float32Array | Float64Array) => Float32Array | Float64Array;

const FindIntensityConversion = (unitFromType: IntensityUnitType, unitToType: IntensityUnitType, scale: number, config: IntensityConfig): IntensityConversion | undefined => {
    let conversion;
    if (unitFromType === IntensityUnitType.Kelvin) {
        if (unitToType === IntensityUnitType.JyBeam) {
            conversion = (value, i) => value * scale * JyBeamToKelvin(config.freqGHz?.[i] ?? NaN, config.bmaj?.[i] ?? NaN, config.bmin?.[i] ?? NaN, false);
        } else if (unitToType === IntensityUnitType.JySr) {
            conversion = (value, i) => value * scale * JyBeamToKelvin(config.freqGHz?.[i] ?? NaN, config.bmaj?.[i] ?? NaN, config.bmin?.[i] ?? NaN, false) * JyBeamToJySr(config.bmaj?.[i] ?? NaN, config.bmin?.[i] ?? NaN);
        } else if (unitToType === IntensityUnitType.JyArcsec2) {
            conversion = (value, i) => value * scale * JyBeamToKelvin(config.freqGHz?.[i] ?? NaN, config.bmaj?.[i] ?? NaN, config.bmin?.[i] ?? NaN, false) * JyBeamToJySr(config.bmaj?.[i] ?? NaN, config.bmin?.[i] ?? NaN) * JySrToJyArcsec2();
        }
    } else if (unitFromType === IntensityUnitType.JyBeam) {
        if (unitToType === IntensityUnitType.Kelvin) {
            conversion = (value, i) => value * scale * JyBeamToKelvin(config.freqGHz?.[i] ?? NaN, config.bmaj?.[i] ?? NaN, config.bmin?.[i] ?? NaN);
        } else if (unitToType === IntensityUnitType.JySr) {
            conversion = (value, i) => value * scale * JyBeamToJySr(config.bmaj?.[i] ?? NaN, config.bmin?.[i] ?? NaN);
        } else if (unitToType === IntensityUnitType.JyArcsec2) {
            conversion = (value, i) => value * scale * JyBeamToJySr(config.bmaj?.[i] ?? NaN, config.bmin?.[i] ?? NaN) * JySrToJyArcsec2();
        }
    } else if (unitFromType === IntensityUnitType.JySr) {
        if (unitToType === IntensityUnitType.Kelvin) {
            conversion = (value, i) => value * scale * JyBeamToJySr(config.bmaj?.[i] ?? NaN, config.bmin?.[i] ?? NaN, false) * JyBeamToKelvin(config.freqGHz?.[i] ?? NaN, config.bmaj?.[i] ?? NaN, config.bmin?.[i] ?? NaN);
        } else if (unitToType === IntensityUnitType.JyBeam) {
            conversion = (value, i) => value * scale * JyBeamToJySr(config.bmaj?.[i] ?? NaN, config.bmin?.[i] ?? NaN, false);
        } else if (unitToType === IntensityUnitType.JyArcsec2) {
            conversion = value => value * scale * JySrToJyArcsec2();
        } else if (unitToType === IntensityUnitType.JyPixel) {
            conversion = value => value * scale * JySrToJyArcsec2() * JyPixelToJyArcsec2(config.cdelta1 ?? NaN, config.cdelta2 ?? NaN, false);
        }
    } else if (unitFromType === IntensityUnitType.JyArcsec2) {
        if (unitToType === IntensityUnitType.Kelvin) {
            conversion = (value, i) =>
                value * scale * JySrToJyArcsec2(false) * JyBeamToJySr(config.bmaj?.[i] ?? NaN, config.bmin?.[i] ?? NaN, false) * JyBeamToKelvin(config.freqGHz?.[i] ?? NaN, config.bmaj?.[i] ?? NaN, config.bmin?.[i] ?? NaN);
        } else if (unitToType === IntensityUnitType.JyBeam) {
            conversion = (value, i) => value * scale * JySrToJyArcsec2(false) * JyBeamToJySr(config.bmaj?.[i] ?? NaN, config.bmin?.[i] ?? NaN, false);
        } else if (unitToType === IntensityUnitType.JySr) {
            conversion = value => value * scale * JySrToJyArcsec2(false);
        } else if (unitToType === IntensityUnitType.JyPixel) {
            conversion = value => value * scale * JyPixelToJyArcsec2(config.cdelta1 ?? NaN, config.cdelta2 ?? NaN, false);
        }
    } else if (unitFromType === IntensityUnitType.JyPixel) {
        if (unitToType === IntensityUnitType.JySr) {
            conversion = value => value * scale * JyPixelToJyArcsec2(config.cdelta1 ?? NaN, config.cdelta2 ?? NaN) * JySrToJyArcsec2(false);
        } else if (unitToType === IntensityUnitType.JyArcsec2) {
            conversion = value => value * scale * JyPixelToJyArcsec2(config.cdelta1 ?? NaN, config.cdelta2 ?? NaN);
        }
    }
    return conversion
        ? (values: Float32Array | Float64Array): Float32Array | Float64Array => {
              return values.map(conversion);
          }
        : undefined;
};

const GetUnitScale = (unitStr: string): number => {
    const wavelengthDensityUnit = ParseWavelengthDensityUnit(unitStr);
    if (wavelengthDensityUnit) {
        return wavelengthDensityUnit.scale;
    }
    if (unitStr.match(/^M/)) {
        return 1e6;
    } else if (unitStr.match(/^m/)) {
        return 1e-3;
    } else if (unitStr.match(/^u/)) {
        return 1e-6;
    }
    return 1;
};

export const GetIntensityConversion = (config: IntensityConfig | undefined, unitTo: string | undefined): IntensityConversion | undefined => {
    if (config === undefined || unitTo === undefined) {
        return undefined;
    }

    const unitFromType = FindIntensityUnitType(config.nativeIntensityUnit);
    const unitToType = FindIntensityUnitType(unitTo);
    if (unitFromType === IntensityUnitType.Unsupported || unitToType === IntensityUnitType.Unsupported || config.nativeIntensityUnit === unitTo) {
        return undefined;
    }

    const unitFromScale = GetUnitScale(config.nativeIntensityUnit);
    const unitToScale = GetUnitScale(unitTo);
    const scale = unitFromScale / unitToScale;
    if (unitFromType === unitToType) {
        return (values: Float32Array | Float64Array): Float32Array | Float64Array => {
            return values.map(value => value * scale);
        };
    } else if (unitFromType === IntensityUnitType.WavelengthDensityPixel || unitFromType === IntensityUnitType.WavelengthDensityArcsec2) {
        if (!FindConvertibleIntensityTypes(config).includes(unitToType)) {
            return undefined;
        }
        // Convert to Jy in the same area first, then to the area of the new unit
        const jyType = unitFromType === IntensityUnitType.WavelengthDensityPixel ? IntensityUnitType.JyPixel : IntensityUnitType.JyArcsec2;
        const convertArea = jyType === unitToType ? (values: Float32Array | Float64Array) => values : FindIntensityConversion(jyType, unitToType, 1, config);
        return convertArea && (values => convertArea(Float64Array.from(values, (value, i) => value * scale * WavelengthDensityToJy(config.freqGHz?.[i] ?? NaN))));
    } else {
        return FindIntensityConversion(unitFromType, unitToType, scale, config);
    }
};

export const ShouldUseSumForFluxDensity = (config: IntensityConfig, unitTo: string): boolean => {
    const unitFromType = FindIntensityUnitType(config.nativeIntensityUnit);
    const unitToType = FindIntensityUnitType(unitTo);
    return unitFromType !== IntensityUnitType.Unsupported && unitToType !== IntensityUnitType.Unsupported && unitFromType !== unitToType;
};

export const GetFluxDensityFromSum = (values: Float32Array | Float64Array, config: IntensityConfig, pixelSizesArcsec: {x: number; y: number} | null | undefined, unitTo: string): Float32Array | Float64Array | undefined => {
    const unitToType = FindIntensityUnitType(unitTo);
    if (unitToType === IntensityUnitType.Unsupported) {
        return undefined;
    }

    const intensityConversion = GetIntensityConversion(config, unitTo);
    if (ShouldUseSumForFluxDensity(config, unitTo) && !intensityConversion) {
        return undefined;
    }

    const intensityValues = intensityConversion ? intensityConversion(values) : values;
    if (unitToType === IntensityUnitType.JyPixel || unitToType === IntensityUnitType.WavelengthDensityPixel) {
        return intensityValues;
    }
    if (!pixelSizesArcsec || !isFinite(pixelSizesArcsec.x) || !isFinite(pixelSizesArcsec.y)) {
        return undefined;
    }
    const pixelAreaArcsec2 = Math.abs(pixelSizesArcsec.x * pixelSizesArcsec.y);
    return intensityValues.map((value, index) => {
        if (unitToType === IntensityUnitType.JySr) {
            return value * pixelAreaArcsec2 * JySrToJyArcsec2();
        } else if (unitToType === IntensityUnitType.JyBeam) {
            return value * pixelAreaArcsec2 * JyBeamToJySr(config.bmaj?.[index] ?? NaN, config.bmin?.[index] ?? NaN) * JySrToJyArcsec2();
        }
        return value * pixelAreaArcsec2;
    });
};
