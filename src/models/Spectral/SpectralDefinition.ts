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
const SUPPORTED_INTENSITY_UNITS_MAP = new Map<IntensityUnitType, string[]>([
    [IntensityUnitType.Kelvin, Object.values(Kelvin).map(unit => unit.toLowerCase())],
    [IntensityUnitType.JyBeam, Jys.map(jy => `${jy}/beam`.toLowerCase())],
    [IntensityUnitType.JySr, Jys.map(jy => `${jy}/sr`.toLowerCase())],
    [IntensityUnitType.JyArcsec2, Jys.map(jy => `${jy}/arcsec^2`.toLowerCase())],
    [IntensityUnitType.JyPixel, Jys.map(jy => `${jy}/pixel`.toLowerCase())]
]);
const INTENSITY_OPTIONS_MAP = new Map<IntensityUnitType, string[]>([
    [IntensityUnitType.Kelvin, Object.values(Kelvin)],
    [IntensityUnitType.JyBeam, Jys.filter(jy => jy !== Jansky.MJy).map(jy => `${jy}/beam`)],
    [IntensityUnitType.JySr, Jys.filter(jy => jy === Jansky.MJy).map(jy => `${jy}/sr`)],
    [IntensityUnitType.JyArcsec2, Jys.filter(jy => jy !== Jansky.MJy).map(jy => `${jy}/arcsec^2`)],
    [IntensityUnitType.JyPixel, Jys.map(jy => `${jy}/pixel`)]
]);

export const FindIntensityUnitType = (unitStr: string): IntensityUnitType => {
    // The backend sends the unit without the caret
    const lowercaseUnitStr = unitStr?.toLowerCase().replace("/arcsec2", "/arcsec^2");

    if (SUPPORTED_INTENSITY_UNITS_MAP.get(IntensityUnitType.JyBeam)?.includes(lowercaseUnitStr)) {
        return IntensityUnitType.JyBeam;
    } else if (SUPPORTED_INTENSITY_UNITS_MAP.get(IntensityUnitType.JySr)?.includes(lowercaseUnitStr)) {
        return IntensityUnitType.JySr;
    } else if (SUPPORTED_INTENSITY_UNITS_MAP.get(IntensityUnitType.JyArcsec2)?.includes(lowercaseUnitStr)) {
        return IntensityUnitType.JyArcsec2;
    } else if (SUPPORTED_INTENSITY_UNITS_MAP.get(IntensityUnitType.JyPixel)?.includes(lowercaseUnitStr)) {
        return IntensityUnitType.JyPixel;
    } else if (SUPPORTED_INTENSITY_UNITS_MAP.get(IntensityUnitType.Kelvin)?.includes(lowercaseUnitStr)) {
        return IntensityUnitType.Kelvin;
    } else {
        return IntensityUnitType.Unsupported;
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
        }
    }
    return options;
};

/** Whether two supported intensity units are the same unit, however they are written (such as Jy/arcsec2 and Jy/arcsec^2). */
const IsSameIntensityUnit = (unitA: string, unitB: string): boolean => {
    return unitA === unitB || (IsIntensitySupported(unitA) && FindIntensityUnitType(unitA) === FindIntensityUnitType(unitB) && GetUnitScale(unitA) === GetUnitScale(unitB));
};

/** Get the units that the intensity can be shown in. The native unit is always one of them, as it is written in the header. */
export const GetIntensityOptions = (config: IntensityConfig): string[] => {
    const nativeUnit = config?.nativeIntensityUnit;
    const nativeType = FindIntensityUnitType(nativeUnit);
    return FindConvertibleIntensityTypes(config).flatMap(type => {
        const options = INTENSITY_OPTIONS_MAP.get(type) ?? [];
        if (type !== nativeType) {
            return options;
        }
        return options.some(option => IsSameIntensityUnit(option, nativeUnit)) ? options.map(option => (IsSameIntensityUnit(option, nativeUnit) ? nativeUnit : option)) : [nativeUnit, ...options];
    });
};

export const FindMatchingIntensityOption = (options: string[], unit: string): string | undefined => {
    return options.find(option => IsSameIntensityUnit(option, unit));
};

export const HasIntensityOption = (config: IntensityConfig, unit: string): boolean => {
    return GetIntensityOptions(config).some(option => IsSameIntensityUnit(option, unit));
};

export const GetCommonIntensityOptions = (intensityConfigs: IntensityConfig[]): string[] => {
    if ((intensityConfigs as IntensityConfig[]).length !== undefined && intensityConfigs[0]) {
        const intensityOptionsArray = intensityConfigs.map(intensityConfig => GetIntensityOptions(intensityConfig));
        return intensityOptionsArray.reduce((prevFrameOptions, currentFrameOptions) => prevFrameOptions.filter(option => currentFrameOptions.some(currentOption => IsSameIntensityUnit(option, currentOption))));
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
    } else {
        return FindIntensityConversion(unitFromType, unitToType, scale, config);
    }
};

export const ShouldUseSumForFluxDensity = (config: IntensityConfig, unitTo: string): boolean => {
    const unitFromType = FindIntensityUnitType(config.nativeIntensityUnit);
    const unitToType = FindIntensityUnitType(unitTo);
    return unitFromType !== IntensityUnitType.Unsupported && unitToType !== IntensityUnitType.Unsupported && unitFromType !== unitToType;
};

export const GetFluxDensityFromSum = (values: Float32Array | Float64Array, config: IntensityConfig, pixelSizesArcsec: {x: number; y: number}, unitTo: string): Float32Array | Float64Array | undefined => {
    const unitToType = FindIntensityUnitType(unitTo);
    if (unitToType === IntensityUnitType.Unsupported) {
        return undefined;
    }

    const intensityConversion = GetIntensityConversion(config, unitTo);
    if (ShouldUseSumForFluxDensity(config, unitTo) && !intensityConversion) {
        return undefined;
    }

    const intensityValues = intensityConversion ? intensityConversion(values) : values;
    const pixelAreaArcsec2 = Math.abs(pixelSizesArcsec.x * pixelSizesArcsec.y);
    return intensityValues.map((value, index) => {
        if (unitToType === IntensityUnitType.JyPixel) {
            return value;
        } else if (unitToType === IntensityUnitType.JySr) {
            return value * pixelAreaArcsec2 * JySrToJyArcsec2();
        } else if (unitToType === IntensityUnitType.JyBeam) {
            return value * pixelAreaArcsec2 * JyBeamToJySr(config.bmaj?.[index] ?? NaN, config.bmin?.[index] ?? NaN) * JySrToJyArcsec2();
        }
        return value * pixelAreaArcsec2;
    });
};
