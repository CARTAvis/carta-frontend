import {CARTA} from "carta-protobuf";

/** What one pass over the pixels of a region gives. All statistics but the quantiles come from it. */
export interface BasicValues {
    /** Pixels with a value */
    validPixelCount: number;
    /** Pixels of the region that are in the image, also those without a value */
    regionPixelCount: number;
    sum: number;
    /** The sum of the squares of the distances from the mean */
    squares: number;
    min: number;
    max: number;
    /** From a sum to a flux density. Undefined if the image has none. */
    fluxFactor?: number;
    /** Only for a computed polarization: that of the mean I, Q, U and V */
    polarizationOfMeans?: number;
}

export interface QuantileValues {
    median: number;
    q1: number;
    q3: number;
    /** The median of the distances from the median */
    mad: number;
}

/** The basic values of each channel. A channel that has no value in a list is NaN there. */
export interface SpectralValues {
    regionPixelCount: number;
    validPixelCounts: Float64Array;
    sums: Float64Array;
    squares: Float64Array;
    mins: Float32Array | Float64Array;
    maxs: Float32Array | Float64Array;
    fluxFactors?: Float64Array;
    polarizationsOfMeans?: Float64Array;
    /** The values of a single pixel. Then only the flux factors can be there too. */
    values?: Float32Array | Float64Array;
}

export interface SpectralQuantileValues {
    medians: Float64Array;
    q1: Float64Array;
    q3: Float64Array;
    mads: Float64Array;
}

/** The statistics that come from the quantiles */
export const QUANTILE_TYPES = new Set([CARTA.StatsType.Median, CARTA.StatsType.Q1, CARTA.StatsType.Q3, CARTA.StatsType.Quartile, CARTA.StatsType.MedAbsDevMed]);

/** The statistics that the frontend calculates from the basic values, in the order of the Statistics widget */
export const BASIC_STATISTICS_TYPES = [
    CARTA.StatsType.NumPixels,
    CARTA.StatsType.NanCount,
    CARTA.StatsType.Sum,
    CARTA.StatsType.FluxDensity,
    CARTA.StatsType.Mean,
    CARTA.StatsType.MeanOfComponents,
    CARTA.StatsType.RMS,
    CARTA.StatsType.Sigma,
    CARTA.StatsType.SumSq,
    CARTA.StatsType.Min,
    CARTA.StatsType.Max,
    CARTA.StatsType.Extrema
];

/** Whether a statistic is one of the quantiles. The backend calculates them apart from the others, because they need more time. */
export const IsQuantileType = (type: CARTA.StatsType): boolean => QUANTILE_TYPES.has(type);

/**
 * Calculates a statistic from the basic values. The formulas are those of `region_analysis_data.proto`.
 *
 * @param isPolarizationAngle - the mean of an angle is that of the mean Q and U. The mean of the angles themselves is wrong near ±90 degrees.
 */
export function basicStatistic(type: CARTA.StatsType, values: BasicValues, isPolarizationAngle: boolean = false): number {
    const {validPixelCount: count, sum, squares, min, max} = values;
    if (type === CARTA.StatsType.NumPixels) {
        return count;
    }
    if (type === CARTA.StatsType.NanCount) {
        return values.regionPixelCount - count;
    }
    // Also for a channel that is not calculated
    if (!(count > 0)) {
        return NaN;
    }
    switch (type) {
        case CARTA.StatsType.Sum:
            return sum;
        case CARTA.StatsType.FluxDensity:
            return sum * (values.fluxFactor ?? NaN);
        case CARTA.StatsType.Mean:
            return isPolarizationAngle && values.polarizationOfMeans !== undefined ? values.polarizationOfMeans : sum / count;
        case CARTA.StatsType.MeanOfComponents:
            return values.polarizationOfMeans ?? NaN;
        case CARTA.StatsType.RMS:
            return Math.sqrt((squares + (sum * sum) / count) / count);
        case CARTA.StatsType.Sigma:
            return count === 1 || min === max ? 0 : Math.sqrt(squares / (count - 1));
        case CARTA.StatsType.SumSq:
            return squares + (sum * sum) / count;
        case CARTA.StatsType.Min:
            return min;
        case CARTA.StatsType.Max:
            return max;
        case CARTA.StatsType.Extrema:
            return Math.abs(min) > Math.abs(max) ? min : max;
        default:
            return NaN;
    }
}

export function quantileStatistic(type: CARTA.StatsType, {median, q1, q3, mad}: QuantileValues): number {
    switch (type) {
        case CARTA.StatsType.Median:
            return median;
        case CARTA.StatsType.Q1:
            return q1;
        case CARTA.StatsType.Q3:
            return q3;
        case CARTA.StatsType.Quartile:
            return q3 - q1;
        case CARTA.StatsType.MedAbsDevMed:
            return mad;
        default:
            return NaN;
    }
}

/** The basic values of one channel of a spectrum. For a point, the spectrum does not say that its polarization is a computed one. */
export function basicValuesOfChannel(spectrum: SpectralValues, channel: number, isComputedPolarization: boolean = false): BasicValues {
    const fluxFactor = spectrum.fluxFactors?.[channel];
    const factor = fluxFactor === undefined || isNaN(fluxFactor) ? {} : {fluxFactor};
    if (spectrum.values) {
        const value = spectrum.values[channel];
        const hasValue = !isNaN(value);
        return {
            validPixelCount: hasValue ? 1 : 0,
            regionPixelCount: spectrum.regionPixelCount,
            sum: hasValue ? value : 0,
            squares: 0,
            min: value,
            max: value,
            ...factor,
            ...(isComputedPolarization && hasValue ? {polarizationOfMeans: value} : {})
        };
    }
    return {
        validPixelCount: spectrum.validPixelCounts[channel],
        regionPixelCount: spectrum.regionPixelCount,
        sum: spectrum.sums[channel],
        squares: spectrum.squares[channel],
        min: spectrum.mins[channel],
        max: spectrum.maxs[channel],
        ...factor,
        ...(spectrum.polarizationsOfMeans ? {polarizationOfMeans: spectrum.polarizationsOfMeans[channel]} : {})
    };
}

export function quantileValuesOfChannel(spectrum: SpectralQuantileValues, channel: number): QuantileValues {
    return {median: spectrum.medians[channel], q1: spectrum.q1[channel], q3: spectrum.q3[channel], mad: spectrum.mads[channel]};
}

/** A basic statistic of all channels */
export function basicSpectrum(type: CARTA.StatsType, spectrum: SpectralValues, isPolarizationAngle: boolean = false): Float64Array | Float32Array {
    // The value of a single pixel is the same for all types that a profile of a point shows.
    if (spectrum.values && type !== CARTA.StatsType.FluxDensity) {
        return spectrum.values;
    }
    const length = (spectrum.values ?? spectrum.sums).length;
    const profile = new Float64Array(length);
    for (let channel = 0; channel < length; channel++) {
        profile[channel] = basicStatistic(type, basicValuesOfChannel(spectrum, channel), isPolarizationAngle);
    }
    return profile;
}

export function quantileSpectrum(type: CARTA.StatsType, spectrum: SpectralQuantileValues): Float64Array {
    return spectrum.medians.map((_median, channel) => quantileStatistic(type, quantileValuesOfChannel(spectrum, channel)));
}

/** Reads a list of little-endian numbers. The bytes of a message can start anywhere in memory, so they are copied. Undefined for an empty list. */
function readNumbers<T>(bytes: Uint8Array | null | undefined, ArrayType: {new (buffer: ArrayBuffer): T}): T | undefined {
    return bytes?.length ? new ArrayType(new Uint8Array(bytes).buffer) : undefined;
}

export function basicValuesOf(message: CARTA.BasicStatistics.$Properties): BasicValues {
    return {
        validPixelCount: message.validPixelCount ?? 0,
        regionPixelCount: message.regionPixelCount ?? 0,
        sum: message.sum ?? 0,
        squares: message.squares ?? 0,
        min: message.min ?? 0,
        max: message.max ?? 0,
        ...(message.fluxFactor == null ? {} : {fluxFactor: message.fluxFactor}),
        ...(message.polarizationOfMeans == null ? {} : {polarizationOfMeans: message.polarizationOfMeans})
    };
}

export function quantileValuesOf({median, q1, q3, mad}: CARTA.QuantileStatistics.$Properties): QuantileValues {
    return {median: median ?? 0, q1: q1 ?? 0, q3: q3 ?? 0, mad: mad ?? 0};
}

export function spectralValuesOf(message: CARTA.SpectralStatistics.$Properties): SpectralValues {
    const fluxFactors = readNumbers(message.fluxFactorsFp64, Float64Array);
    const polarizationsOfMeans = readNumbers(message.polarizationsOfMeansFp64, Float64Array);
    const values = readNumbers(message.valuesFp64, Float64Array) ?? readNumbers(message.valuesFp32, Float32Array);
    return {
        regionPixelCount: message.regionPixelCount ?? 0,
        validPixelCounts: readNumbers(message.validPixelCountsFp64, Float64Array) ?? new Float64Array(),
        sums: readNumbers(message.sumsFp64, Float64Array) ?? new Float64Array(),
        squares: readNumbers(message.squaresFp64, Float64Array) ?? new Float64Array(),
        mins: readNumbers(message.minsFp64, Float64Array) ?? readNumbers(message.minsFp32, Float32Array) ?? new Float32Array(),
        maxs: readNumbers(message.maxsFp64, Float64Array) ?? readNumbers(message.maxsFp32, Float32Array) ?? new Float32Array(),
        ...(fluxFactors ? {fluxFactors} : {}),
        ...(polarizationsOfMeans ? {polarizationsOfMeans} : {}),
        ...(values ? {values} : {})
    };
}

export function spectralQuantileValuesOf(message: CARTA.SpectralQuantiles.$Properties): SpectralQuantileValues {
    return {
        medians: readNumbers(message.mediansFp64, Float64Array) ?? new Float64Array(),
        q1: readNumbers(message.q1Fp64, Float64Array) ?? new Float64Array(),
        q3: readNumbers(message.q3Fp64, Float64Array) ?? new Float64Array(),
        mads: readNumbers(message.madsFp64, Float64Array) ?? new Float64Array()
    };
}
