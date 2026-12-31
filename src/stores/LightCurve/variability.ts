export interface MeasuredValue {
    value: number;
    /** One standard deviation of the noise. Undefined if it is not known */
    error?: number;
    /** The error of the calibration, as a part of the brightness. The default is 0. */
    calibration?: number;
    /** Values with the same one, such as the times of one cube, have the same error of the calibration. */
    calibratedWith?: unknown;
}

export interface Variability {
    count: number;
    mean: number;
    /** V: the standard deviation divided by the mean. Undefined for one value, or if the mean is not clearly above 0 */
    scatter?: number;
    /** η: the changes compared with the errors. About 1 if the source does not change. Undefined with fewer than two errors */
    eta?: number;
}

/** A mean below this many of its errors is too close to 0 to divide by it. */
const LEAST_MEAN_SNR = 3;
const MAX_STEPS = 50;

/**
 * Returns the mean of some values, and how much they change. Undefined without a value.
 *
 * @param isSigned - whether the values can be negative, such as those of Stokes V. Then the scatter compared with the mean says nothing.
 */
export function variabilityOf(values: readonly MeasuredValue[], isSigned = false): Variability | undefined {
    const count = values.length;
    if (!count) {
        return undefined;
    }
    const mean = values.reduce((sum, {value}) => sum + value, 0) / count;
    const meanError = Math.sqrt(values.reduce((sum, {error = 0}) => sum + error ** 2, 0)) / count;
    const deviation = Math.sqrt(values.reduce((sum, {value}) => sum + (value - mean) ** 2, 0) / (count - 1));
    const hasScatter = count > 1 && !isSigned && mean > LEAST_MEAN_SNR * meanError;
    return {count, mean, scatter: hasScatter ? deviation / mean : undefined, eta: etaOf(values)};
}

/**
 * The reduced chi-squared of a constant brightness. The error of the calibration is a part of this brightness, not of each value: otherwise
 * low values would have smaller errors, and would pull the brightness down. An error that several values share is no change between them.
 */
function etaOf(values: readonly MeasuredValue[]): number | undefined {
    /** The sums of 1/σ², v/σ² and v²/σ² of the values that share a calibration */
    const groups = new Map<unknown, {calibration: number; weight: number; first: number; second: number}>();
    let count = 0;
    // The values can be far from 0 compared with their errors, so the sums are of the differences from one of them.
    const origin = values.find(({error}) => !!error)?.value ?? 0;
    values.forEach(({value, error, calibration = 0, calibratedWith}, index) => {
        if (!error) {
            return;
        }
        count++;
        const key = calibratedWith ?? index;
        const group = groups.get(key) ?? {calibration, weight: 0, first: 0, second: 0};
        const weight = error ** -2;
        group.weight += weight;
        group.first += weight * (value - origin);
        group.second += weight * (value - origin) ** 2;
        groups.set(key, group);
    });
    if (count < 2) {
        return undefined;
    }

    // The error of the calibration needs the brightness, and the brightness needs the errors.
    let brightness = values.reduce((sum, {value}) => sum + value, 0) / values.length;
    for (let step = 0; step < MAX_STEPS; step++) {
        let [weights, sum] = [0, 0];
        for (const {calibration, weight, first} of groups.values()) {
            const share = 1 + (calibration * brightness) ** 2 * weight;
            weights += weight / share;
            sum += first / share;
        }
        const next = origin + sum / weights;
        const isDone = Math.abs(next - brightness) <= 1e-9 * Math.abs(next);
        brightness = next;
        if (isDone) {
            break;
        }
    }

    const offset = brightness - origin;
    let chiSquared = 0;
    for (const {calibration, weight, first, second} of groups.values()) {
        const common = (calibration * brightness) ** 2;
        const residual = first - weight * offset;
        chiSquared += second - 2 * offset * first + offset ** 2 * weight - (common * residual ** 2) / (1 + common * weight);
    }
    return Math.max(0, chiSquared) / (count - 1);
}
