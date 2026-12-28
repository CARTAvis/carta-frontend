import {CARTA} from "carta-protobuf";

import {Polarizations} from "enums";

// From FITS standard (Table 29 of V4.0 of "Definition of the Flexible Image Transport System")
export const STANDARD_POLARIZATIONS = new Map<number, string>([
    [-8, "YX"],
    [-7, "XY"],
    [-6, "YY"],
    [-5, "XX"],
    [-4, "LR"],
    [-3, "RL"],
    [-2, "LL"],
    [-1, "RR"],
    [1, "I"],
    [2, "Q"],
    [3, "U"],
    [4, "V"]
]);

export const COMPUTED_POLARIZATIONS = new Map<number, string>([
    [13, "Ptotal"],
    [14, "Plinear"],
    [15, "PFtotal"],
    [16, "PFlinear"],
    [17, "Pangle"]
]);

export const FULL_POLARIZATIONS = new Map<number, string>([...STANDARD_POLARIZATIONS, ...COMPUTED_POLARIZATIONS]);

/** Stands for a Stokes of a file that has no known name. */
export const UNNAMED_POLARIZATION = 0;

/**
 * Returns the polarization of a type in the messages, or undefined if a file cannot have it. The two enums have
 * different numbers: RR is -1 in `Polarizations`, as in FITS, and 5 in `PolarizationType`.
 */
export const PolarizationOfType = (type: CARTA.PolarizationType): Polarizations | undefined => {
    const polarization: Polarizations | undefined = Polarizations[CARTA.PolarizationType[type] as keyof typeof Polarizations];
    return STANDARD_POLARIZATIONS.has(polarization) ? polarization : undefined;
};

export const POLARIZATION_LABELS = new Map<string, string>([
    ["", "Current"],
    ["I", "Stokes I"],
    ["Q", "Stokes Q"],
    ["U", "Stokes U"],
    ["V", "Stokes V"],
    ["YX", "YX"],
    ["XY", "XY"],
    ["YY", "YY"],
    ["XX", "XX"],
    ["LR", "LR"],
    ["RL", "RL"],
    ["LL", "LL"],
    ["RR", "RR"],
    ["Ptotal", "Ptotal"],
    ["Plinear", "Plinear"],
    ["PFtotal", "PFtotal"],
    ["PFlinear", "PFlinear"],
    ["Pangle", "Pangle"]
]);

export const VALID_COORDINATES: string[] = ["z", ...Array.from(FULL_POLARIZATIONS.values()).map(val => `${val}z`)];
export const VALID_XY_COORDINATES: string[] = ["x", "y", ...Array.from(FULL_POLARIZATIONS.values()).map(val => `${val}x`), ...Array.from(FULL_POLARIZATIONS.values()).map(val => `${val}y`)];
