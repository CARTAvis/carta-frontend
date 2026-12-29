import {FittingContinuum, FittingFunction, SmoothingType} from "enums";
import {fitProfileData, freeParameterCountOf, isProfileFitReady, type ProfileFitComponentInput, type ProfileFitInput, profileFittingDataOf, profileFittingLogOf} from "stores/ProfileFittingStore/ProfileFittingStore";
import {ProfileSmoothingStore} from "stores/ProfileSmoothingStore/ProfileSmoothingStore";
import {autoDetecting, gaussian, lorentzian} from "utilities";

import {finiteOrNull} from "./AnalysisJobs";
import {ScriptingError} from "./ScriptingJob";

/** A profile that a script gives. A null value of `y` is NaN. */
export interface ScriptingProfile {
    x: number[];
    y: (number | null)[];
}

/** The settings of `smoothProfile`. Each method uses only its own parameters. The defaults are those of the Spectral Profiler. */
export interface ProfileSmoothingSettings {
    /** "boxcar", "gaussian", "hanning", "decimation", "binning" or "savitzkyGolay". */
    method: string;
    /** The kernel size of boxcar smoothing, at least 2. The default is 2. */
    boxcarSize?: number;
    /** The sigma of Gaussian smoothing, in channels, at least 1. The default is 1. */
    gaussianSigma?: number;
    /** The kernel size of Hanning smoothing, an odd number of at least 3. The default is 3. */
    hanningSize?: number;
    /** The width of decimation, at least 2. The default is 3. */
    decimationWidth?: number;
    /** The width of binning, at least 2. The default is 2. */
    binWidth?: number;
    /** The kernel size of Savitzky-Golay smoothing, an odd number of at least 5. The default is 5. */
    savitzkyGolaySize?: number;
    /** The order of Savitzky-Golay smoothing: 0, 1, 2, 3 or 4. The default is 0. */
    savitzkyGolayOrder?: number;
}

/** One component of `fitProfile`: its initial values, and which of them are fixed. */
export interface ProfileFitComponentSettings {
    center: number;
    amplitude: number;
    fwhm: number;
    fixedCenter?: boolean;
    fixedAmplitude?: boolean;
    fixedFwhm?: boolean;
}

/** The continuum of `fitProfile`. */
export interface ProfileFitContinuumSettings {
    /** "none", "constant" or "linear". The default is "none". */
    order?: string;
    /** The initial y intercept. The default is 0. */
    yIntercept?: number;
    /** The initial slope. The default is 0. */
    slope?: number;
    fixedYIntercept?: boolean;
    fixedSlope?: boolean;
}

/** The settings of `fitProfile`. */
export interface ProfileFitSettings {
    /** "gaussian" or "lorentzian". The default is "gaussian". */
    function?: string;
    /** The components. Give them, or set `autoDetect`. */
    components?: ProfileFitComponentSettings[];
    /**
     * Guesses the components as the Auto detect button of the Spectral Profiler does. With
     * `{withContinuum: true}`, it guesses the continuum too. Otherwise it keeps the given continuum.
     */
    autoDetect?: boolean | {withContinuum?: boolean};
    continuum?: ProfileFitContinuumSettings;
    /** The x range to fit, [min, max], in the units of `x`. The default is the whole profile. */
    range?: number[];
    /** The units of x and y, for the result and the log. The defaults are "". */
    xUnit?: string;
    yUnit?: string;
}

const SMOOTHING_METHODS: Record<string, SmoothingType> = {
    boxcar: SmoothingType.BOXCAR,
    gaussian: SmoothingType.GAUSSIAN,
    hanning: SmoothingType.HANNING,
    decimation: SmoothingType.DECIMATION,
    binning: SmoothingType.BINNING,
    savitzkyGolay: SmoothingType.SAVITZKY_GOLAY
};

const FITTING_FUNCTIONS: Record<string, FittingFunction> = {gaussian: FittingFunction.GAUSSIAN, lorentzian: FittingFunction.LORENTZIAN};

const CONTINUUM_ORDERS: Record<string, FittingContinuum> = {none: FittingContinuum.NONE, constant: FittingContinuum.ZEROTH_ORDER, linear: FittingContinuum.FIRST_ORDER};

/** Returns the array as plain JSON numbers, with null for NaN. */
function jsonArrayOf(values: ArrayLike<number>): (number | null)[] {
    return Array.from(values, finiteOrNull);
}

/**
 * Returns the x and y values of a profile.
 *
 * @throws A `ScriptingError` when the profile is not valid.
 */
function profileOf(profile: ScriptingProfile, minLength: number): {x: number[]; y: Float64Array} {
    if (!profile || typeof profile !== "object" || !Array.isArray(profile.x) || !Array.isArray(profile.y) || profile.x.length !== profile.y.length) {
        throw new ScriptingError("invalid_settings", "Give the profile as {x, y}, two lists of the same length", "profile");
    }
    if (profile.x.length < minLength) {
        throw new ScriptingError("invalid_settings", `The profile needs at least ${minLength} values`, "profile");
    }
    if (!profile.x.every(value => Number.isFinite(value))) {
        throw new ScriptingError("invalid_settings", "Every x value must be a finite number", "profile.x");
    }
    if (!profile.y.every(value => value === null || typeof value === "number")) {
        throw new ScriptingError("invalid_settings", "Every y value must be a number or null", "profile.y");
    }
    return {x: profile.x.slice(), y: Float64Array.from(profile.y, value => (value === null ? NaN : value))};
}

/**
 * Returns `value`, or `fallback` when it is not given.
 *
 * @throws A `ScriptingError` when `value` is not a whole number from `min`, or not odd when `isOdd` is set.
 */
function integerOf(value: number | undefined, fallback: number, name: string, min: number, isOdd = false): number {
    if (value === undefined || value === null) {
        return fallback;
    }
    if (!Number.isInteger(value) || value < min || (isOdd && value % 2 === 0)) {
        throw new ScriptingError("invalid_settings", `${name} must be ${isOdd ? "an odd" : "a"} whole number of at least ${min}`, `settings.${name}`);
    }
    return value;
}

/**
 * Smooths a profile as the Spectral Profiler does.
 *
 * @throws A `ScriptingError` when the profile or the settings are not valid.
 */
export function smoothProfile(profile: ScriptingProfile, settings: ProfileSmoothingSettings) {
    if (!settings || typeof settings !== "object" || !Object.hasOwn(SMOOTHING_METHODS, String(settings.method))) {
        throw new ScriptingError("invalid_settings", `The method must be ${Object.keys(SMOOTHING_METHODS).join(", ")}`, "settings.method");
    }
    const {x, y} = profileOf(profile, 1);
    const store = new ProfileSmoothingStore();
    store.setType(SMOOTHING_METHODS[settings.method]);
    store.setBoxcarSize(integerOf(settings.boxcarSize, store.boxcarSize, "boxcarSize", 2));
    const sigma = settings.gaussianSigma ?? store.gaussianSigma;
    if (!Number.isFinite(sigma) || sigma < 1) {
        throw new ScriptingError("invalid_settings", "gaussianSigma must be a number of at least 1", "settings.gaussianSigma");
    }
    store.setGaussianSigma(sigma);
    store.setHanningSize(integerOf(settings.hanningSize, store.hanningSize, "hanningSize", 3, true));
    store.setDecimationWidth(integerOf(settings.decimationWidth, store.decimationWidth, "decimationWidth", 2));
    store.setBinWidth(integerOf(settings.binWidth, store.binWidth, "binWidth", 2));
    store.setSavitzkyGolaySize(integerOf(settings.savitzkyGolaySize, store.savitzkyGolaySize, "savitzkyGolaySize", 5, true));
    const order = integerOf(settings.savitzkyGolayOrder, store.savitzkyGolayOrder, "savitzkyGolayOrder", 0);
    if (order > 4) {
        throw new ScriptingError("invalid_settings", "savitzkyGolayOrder must be from 0 to 4", "settings.savitzkyGolayOrder");
    }
    store.setSavitzkyGolayOrder(order);

    const smoothed = store.getSmoothingValues(x, y);
    const usedSettings: Record<string, string | number> = {method: settings.method};
    if (store.type === SmoothingType.BOXCAR) {
        usedSettings.boxcarSize = store.boxcarSize;
    } else if (store.type === SmoothingType.GAUSSIAN) {
        usedSettings.gaussianSigma = store.gaussianSigma;
    } else if (store.type === SmoothingType.HANNING) {
        usedSettings.hanningSize = store.hanningSize;
    } else if (store.type === SmoothingType.DECIMATION) {
        usedSettings.decimationWidth = store.decimationWidth;
    } else if (store.type === SmoothingType.BINNING) {
        usedSettings.binWidth = store.binWidth;
    } else {
        usedSettings.savitzkyGolaySize = store.savitzkyGolaySize;
        usedSettings.savitzkyGolayOrder = store.savitzkyGolayOrder;
    }
    return {x: jsonArrayOf(smoothed.x), y: jsonArrayOf(smoothed.y ?? []), settings: usedSettings};
}

/** Returns the value of a flag, which is false when it is not given. */
function flagOf(value: unknown, name: string): boolean {
    if (value !== undefined && value !== null && typeof value !== "boolean") {
        throw new ScriptingError("invalid_settings", `${name} must be true or false`, `settings.${name}`);
    }
    return value === true;
}

/** Returns a finite number, or `fallback` when it is not given. */
function numberOf(value: unknown, fallback: number, name: string): number {
    if (value === undefined || value === null) {
        return fallback;
    }
    if (typeof value !== "number" || !Number.isFinite(value)) {
        throw new ScriptingError("invalid_settings", `${name} must be a finite number`, `settings.${name}`);
    }
    return value;
}

/**
 * Fits Gaussian or Lorentzian components, and a continuum, to a profile, with the code of the
 * Spectral Profiler.
 *
 * @throws A `ScriptingError` when the profile or the settings are not valid, or when no component is
 *         found or the fit fails.
 */
export function fitProfile(profile: ScriptingProfile, settings: ProfileFitSettings = {}) {
    if (!settings || typeof settings !== "object") {
        throw new ScriptingError("invalid_settings", "Give the fit settings as an object", "settings");
    }
    const functionName = settings.function ?? "gaussian";
    if (!Object.hasOwn(FITTING_FUNCTIONS, functionName)) {
        throw new ScriptingError("invalid_settings", "The function must be gaussian or lorentzian", "settings.function");
    }
    const continuumSettings = settings.continuum ?? {};
    const orderName = continuumSettings.order ?? "none";
    if (!Object.hasOwn(CONTINUUM_ORDERS, orderName)) {
        throw new ScriptingError("invalid_settings", "The continuum order must be none, constant or linear", "settings.continuum.order");
    }
    const xUnit = typeof settings.xUnit === "string" ? settings.xUnit : "";
    const yUnit = typeof settings.yUnit === "string" ? settings.yUnit : "";
    const input: ProfileFitInput = {
        function: FITTING_FUNCTIONS[functionName],
        components: [],
        continuum: CONTINUUM_ORDERS[orderName],
        yIntercept: numberOf(continuumSettings.yIntercept, 0, "continuum.yIntercept"),
        slope: numberOf(continuumSettings.slope, 0, "continuum.slope"),
        isLockedYIntercept: flagOf(continuumSettings.fixedYIntercept, "continuum.fixedYIntercept"),
        isLockedSlope: flagOf(continuumSettings.fixedSlope, "continuum.fixedSlope")
    };

    let {x, y} = profileOf(profile, 3);
    if (settings.range !== undefined && settings.range !== null) {
        const range = settings.range;
        if (!Array.isArray(range) || range.length !== 2 || !range.every(value => Number.isFinite(value)) || range[0] >= range[1]) {
            throw new ScriptingError("invalid_settings", "Give the range as [min, max], with min below max", "settings.range");
        }
        const indexes = x.map((value, i) => (value >= range[0] && value <= range[1] ? i : -1)).filter(i => i >= 0);
        if (indexes.length < 3) {
            throw new ScriptingError("invalid_settings", "The range has fewer than 3 values of the profile", "settings.range");
        }
        x = indexes.map(i => x[i]);
        y = Float64Array.from(indexes, i => y[i]);
    }
    const data = profileFittingDataOf(x, y);

    const autoDetect = settings.autoDetect;
    const isAutoDetect = autoDetect === true || (typeof autoDetect === "object" && autoDetect !== null);
    if (isAutoDetect === (settings.components !== undefined && settings.components !== null)) {
        throw new ScriptingError("invalid_settings", "Give either the components or autoDetect");
    }
    let detectedCount: number | null = null;
    if (isAutoDetect) {
        const isWithContinuum = typeof autoDetect === "object" && flagOf(autoDetect.withContinuum, "autoDetect.withContinuum");
        const detected = autoDetecting(data.x, Array.from(data.y), isWithContinuum ? null : {order: input.continuum, yIntercept: input.yIntercept, slope: input.slope});
        detectedCount = detected.components?.length ?? 0;
        if (detectedCount === 0) {
            throw new ScriptingError("fit_failed", "Auto detection found no component");
        }
        input.components = detected.components.map(component => ({center: component.center, amp: component.amp, fwhm: component.fwhm, isLockedCenter: false, isLockedAmp: false, isLockedFwhm: false}));
        input.continuum = detected.order;
        input.yIntercept = detected.yIntercept;
        input.slope = detected.slope;
    } else {
        if (!Array.isArray(settings.components) || settings.components.length === 0) {
            throw new ScriptingError("invalid_settings", "Give the components as a list of at least one", "settings.components");
        }
        input.components = settings.components.map((component, i): ProfileFitComponentInput => {
            if (!component || typeof component !== "object") {
                throw new ScriptingError("invalid_settings", `Component ${i} must be an object`, `settings.components[${i}]`);
            }
            return {
                center: numberOf(component.center, NaN, `components[${i}].center`),
                amp: numberOf(component.amplitude, NaN, `components[${i}].amplitude`),
                fwhm: numberOf(component.fwhm, NaN, `components[${i}].fwhm`),
                isLockedCenter: flagOf(component.fixedCenter, `components[${i}].fixedCenter`),
                isLockedAmp: flagOf(component.fixedAmplitude, `components[${i}].fixedAmplitude`),
                isLockedFwhm: flagOf(component.fixedFwhm, `components[${i}].fixedFwhm`)
            };
        });
    }
    if (!isProfileFitReady(input.components)) {
        throw new ScriptingError("invalid_settings", "Each component needs a center, a nonzero amplitude and a nonzero FWHM, and not every value can be fixed", "settings.components");
    }

    const parameterCount = freeParameterCountOf(input);
    if (data.x.length < parameterCount) {
        throw new ScriptingError("invalid_settings", `The fit has ${parameterCount} free parameters, but the profile has only ${data.x.length} values`);
    }

    let result: ReturnType<typeof fitProfileData>;
    try {
        result = fitProfileData(data.x, data.y, input);
    } catch (err) {
        throw new ScriptingError("fit_failed", `The fit failed: ${err instanceof Error ? err.message : String(err)}`);
    }
    const shape = input.function === FittingFunction.GAUSSIAN ? gaussian : lorentzian;
    const components = input.components.map((_, i) => ({
        center: finiteOrNull(result.center[2 * i]),
        centerError: finiteOrNull(result.center[2 * i + 1]),
        amplitude: finiteOrNull(result.amp[2 * i]),
        amplitudeError: finiteOrNull(result.amp[2 * i + 1]),
        fwhm: finiteOrNull(result.fwhm[2 * i]),
        fwhmError: finiteOrNull(result.fwhm[2 * i + 1]),
        integral: finiteOrNull(result.integral[2 * i]),
        integralError: finiteOrNull(result.integral[2 * i + 1])
    }));
    const model = data.x.map(xi => {
        let yi = result.slope * xi + result.yIntercept;
        input.components.forEach((_, i) => (yi += shape(xi, result.amp[2 * i], result.center[2 * i], result.fwhm[2 * i])));
        return yi;
    });
    const orderNameOf = Object.keys(CONTINUUM_ORDERS).find(key => CONTINUUM_ORDERS[key] === input.continuum) ?? "none";
    return {
        function: functionName,
        components,
        continuum: {
            order: orderNameOf,
            yIntercept: finiteOrNull(result.yIntercept),
            yInterceptError: finiteOrNull(result.yInterceptError),
            slope: finiteOrNull(result.slope),
            slopeError: finiteOrNull(result.slopeError)
        },
        units: {
            center: xUnit,
            amplitude: yUnit,
            fwhm: xUnit,
            integral: yUnit && xUnit ? `${yUnit} * ${xUnit}` : "",
            yIntercept: yUnit,
            slope: yUnit && xUnit ? `${yUnit} / ${xUnit}` : ""
        },
        detectedComponents: detectedCount,
        initialComponents: input.components.map(component => ({
            center: component.center,
            amplitude: component.amp,
            fwhm: component.fwhm,
            fixedCenter: component.isLockedCenter,
            fixedAmplitude: component.isLockedAmp,
            fixedFwhm: component.isLockedFwhm
        })),
        x: jsonArrayOf(data.x),
        model: jsonArrayOf(model),
        residual: jsonArrayOf(result.residual),
        log: profileFittingLogOf(result.log, xUnit, yUnit)
    };
}
