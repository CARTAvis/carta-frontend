import {copyOf, withArrays} from "./module";

type Samples = ArrayLike<number>;

function blank(count: number): Float64Array {
    return new Float64Array(count).fill(NaN);
}

/** Y = intercept + slope * X, with the covariance of the two and the sum of the squares of the residual */
export function getFittingParameters(x: Float64Array, y: Float64Array) {
    const [intercept, slope, cov00, cov01, cov11, rss] = withArrays([x, y], (wasm, ...addresses) => copyOf(Float64Array, wasm.line_through(addresses[0], addresses[1], x.length)));
    return {intercept, slope, cov00, cov01, cov11, rss};
}

// Each filter checks the size of its window first, because WebAssembly narrows a number to 32 bits.

export function boxcarSmooth(y: Samples, kernelSize: number): Float64Array {
    if (!Number.isFinite(kernelSize) || kernelSize < 1 || kernelSize > y.length) {
        return blank(y.length);
    }
    return withArrays([new Float64Array(y)], (wasm, address) => copyOf(Float64Array, wasm.boxcar(address, y.length, kernelSize)));
}

export function gaussianSmooth(y: Samples, kernelSize: number, alpha: number): Float64Array {
    if (!Number.isFinite(kernelSize) || !Number.isFinite(alpha) || kernelSize < 1 || alpha <= 0 || kernelSize > y.length + 1) {
        return blank(y.length);
    }
    return withArrays([new Float64Array(y)], (wasm, address) => copyOf(Float64Array, wasm.gaussian(address, y.length, kernelSize, alpha)));
}

export function hanningSmooth(y: Samples, kernelSize: number): Float64Array {
    if (!Number.isFinite(kernelSize) || kernelSize < 1 || kernelSize > y.length + 1) {
        return blank(y.length);
    }
    return withArrays([new Float64Array(y)], (wasm, address) => copyOf(Float64Array, wasm.hanning(address, y.length, kernelSize)));
}

export function savitzkyGolaySmooth(x: Samples, y: Samples, kernelSize: number, order: number): Float64Array {
    if (!Number.isFinite(order) || order < 0 || kernelSize < 1 || Math.floor(order) >= Math.floor(kernelSize)) {
        return new Float64Array(1);
    }
    if (x.length !== y.length || !Number.isFinite(kernelSize) || kernelSize > y.length + 1) {
        return blank(y.length);
    }
    return withArrays([new Float64Array(x), new Float64Array(y)], (wasm, ...addresses) => copyOf(Float64Array, wasm.savitzky_golay(addresses[0], addresses[1], y.length, kernelSize, order)));
}

/** The smallest and the largest sample of each `width` samples */
export function decimation(x: Samples, y: Samples, width: number): {x: Float64Array; y: Float64Array} {
    const places = withArrays([new Float64Array(y)], (wasm, address) => copyOf(Uint32Array, wasm.extremes(address, y.length, width)));
    return {x: Float64Array.from(places, place => x[place]), y: Float64Array.from(places, place => y[place])};
}

/** The mean of each `width` samples */
export function binning(values: Samples, width: number): Float64Array {
    return withArrays([new Float64Array(values)], (wasm, address) => copyOf(Float64Array, wasm.binned(address, values.length, width)));
}

export interface ProfileFittingResult {
    yIntercept: number;
    yInterceptError: number;
    slope: number;
    slopeError: number;
    /** The value and the error of each component */
    center: Float64Array;
    amp: Float64Array;
    fwhm: Float64Array;
    integral: Float64Array;
    residual: Float64Array;
    log: string;
}

/** As `%.12e` of C, which writes at least two digits of the exponent */
function scientific(value: number, digits: number): string {
    return value.toExponential(digits).replace(/e([+-])(\d)$/, "e$10$2");
}

/** As `%.3g` of C */
function short(value: number): string {
    const exponent = Number(value.toExponential(2).split("e")[1]);
    if (exponent < -4 || exponent >= 3) {
        return scientific(value, 2).replace(/\.?0+e/, "e");
    }
    return String(Number(value.toPrecision(3)));
}

function lineOfLog(name: string, unit: string, value: number, error: number, isFixed: boolean): string {
    const label = isFixed ? `${name.padEnd(12)} (fixed)` : name;
    const uncertainty = isFixed ? "" : ` ± ${scientific(error, 12)} (${short((100 * error) / Math.abs(value))}%)`;
    return ` ${label.padEnd(20)} = ${scientific(value, 12)} @${unit}${uncertainty}\n`;
}

/**
 * Fits lines on a straight baseline.
 * @param shape - 0 for Gaussians, 1 for Lorentzians
 * @param guess - the amplitude, center and full width at half maximum of each component
 * @param locked - 1 for each number of `guess` that does not change
 * @param baseline - the intercept and the slope
 * @param lockedBaseline - 1 for each number of `baseline` that does not change
 */
export function fitting(shape: number, x: Samples, y: Samples, guess: number[], locked: number[], baseline: number[], lockedBaseline: number[]): ProfileFittingResult {
    const count = guess.length / 3;
    const isLocked = [...lockedBaseline, ...locked].map(Boolean);
    const starts = Float64Array.from([...baseline, ...guess].flatMap((value, i) => [value, Number(isLocked[i])]));
    const found = withArrays([new Float64Array(x), new Float64Array(y), starts], (wasm, ...addresses) => {
        const address = wasm.fit(addresses[0], addresses[1], x.length, shape, addresses[2], count);
        return address ? copyOf(Float64Array, address) : undefined;
    });
    const name = shape ? "Lorentzian" : "Gaussian";
    const title = ` ${name} function fitting with ${count} component(s)\n`;
    if (!found) {
        const none = blank(2 * count);
        return {yIntercept: NaN, yInterceptError: NaN, slope: NaN, slopeError: NaN, center: none, amp: none, fwhm: none, integral: none, residual: blank(x.length), log: `${title} no fit was found\n`};
    }

    const [iterations, hasConverged, firstCost, lastCost, yIntercept, yInterceptError, slope, slopeError] = found;
    const residualStart = 8 + 8 * count;
    // The amplitude, the center, the width and the integral
    const column = (part: number) => Float64Array.from({length: 2 * count}, (_, i) => found[8 + 8 * (i >> 1) + 2 * part + (i % 2)]);
    const [amp, center, fwhm, integral] = [0, 1, 2, 3].map(column);

    let log = title;
    log += " summary from method 'Levenberg-Marquardt'\n";
    log += ` number of iterations = ${iterations}\n`;
    log += ` reason for stopping  = ${hasConverged ? "converged" : "too many iterations"}\n`;
    log += ` initial |f(x)|       = ${Math.sqrt(firstCost).toFixed(6)}\n`;
    log += ` final |f(x)|         = ${Math.sqrt(lastCost).toFixed(6)}\n`;
    log += ` initial cost         = ${scientific(firstCost, 12)}\n`;
    log += ` final cost           = ${scientific(lastCost, 12)}\n`;
    log += "\n baseline\n";
    log += lineOfLog("y intercept", "yUnit", yIntercept, yInterceptError, isLocked[0]);
    log += lineOfLog("slope", "slopeUnit", slope, slopeError, isLocked[1]);
    for (let i = 0; i < count; i++) {
        const [isAmpLocked, isCenterLocked, isFwhmLocked] = isLocked.slice(2 + 3 * i);
        const number = i + 1;
        log += ` component #${number}\n`;
        log += lineOfLog(`amp${number}`, "yUnit", amp[2 * i], amp[2 * i + 1], isAmpLocked);
        log += lineOfLog(`center${number}`, "xUnit", center[2 * i], center[2 * i + 1], isCenterLocked);
        log += lineOfLog(`fwhm${number}`, "xUnit", fwhm[2 * i], fwhm[2 * i + 1], isFwhmLocked);
        if (isAmpLocked && isFwhmLocked) {
            log += ` integral of function = ${scientific(integral[2 * i], 12)} @integralUnit\n`;
        } else {
            const percent = short((100 * integral[2 * i + 1]) / Math.abs(integral[2 * i]));
            log += ` integral of function ~= ${scientific(integral[2 * i], 12)} @integralUnit ± ${scientific(integral[2 * i + 1], 12)} (${percent}%)\n`;
        }
    }
    return {yIntercept, yInterceptError, slope, slopeError, center, amp, fwhm, integral, residual: found.slice(residualStart), log};
}
