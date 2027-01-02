const GSL = require("./build/index.js");

beforeAll(async () => {
    while (!GSL.filterGaussian) {
        await new Promise(resolve => setTimeout(resolve, 5));
    }
});

describe("smoothing with a window wider than the data", () => {
    const N = 5;
    const KERNEL = 21;
    const GUARD = 10;
    const SENTINEL = -999;

    test("a Gaussian window wider than a 32-bit integer cannot wrap to a small window", () => {
        const samples = new Float32Array(N).fill(1);
        const result = GSL.gaussianSmooth(samples, 2 ** 32 + 3, 4);
        expect(Array.from(result)).toEqual(Array(N).fill(NaN));
    });

    test("oversized windows above 32 bits cannot wrap to a small window in any smoothing filter", () => {
        const samples = new Float32Array(N).fill(1);
        const x = Float64Array.from({length: N}, (_, i) => i);
        expect(Array.from(GSL.gaussianSmooth(samples, 2 ** 32 + 3, 4))).toEqual(Array(N).fill(NaN));
        expect(Array.from(GSL.hanningSmooth(samples, 2 ** 32 + 3))).toEqual(Array(N).fill(NaN));
        expect(Array.from(GSL.boxcarSmooth(samples, 2 ** 32 + 3))).toEqual(Array(N).fill(NaN));
        expect(Array.from(GSL.savitzkyGolaySmooth(x, samples, 2 ** 32 + 5, 0))).toEqual(Array(N).fill(NaN));
        expect(Array.from(GSL.boxcarSmooth(new Float64Array([10, 20]), 4))).toEqual([NaN, NaN]);
        expect(Array.from(GSL.hanningSmooth(samples, 6))).toEqual(Array(N).fill(NaN));
    });

    test("even kernels blank all H = kernel / 2 zero-padded edge samples", () => {
        const samples = new Float64Array(10).fill(1);
        const hanning = Array.from(GSL.hanningSmooth(samples, 6));
        expect(hanning.slice(0, 3)).toEqual([NaN, NaN, NaN]);
        expect(hanning.slice(3, 7)).toEqual([1, 1, 1, 1]);
        expect(hanning.slice(7)).toEqual([NaN, NaN, NaN]);

        const gaussian = Array.from(GSL.gaussianSmooth(samples, 6, 2.5));
        expect(gaussian.slice(0, 3)).toEqual([NaN, NaN, NaN]);
        expect(gaussian.slice(7)).toEqual([NaN, NaN, NaN]);
    });

    test.each(["filterGaussian", "filterHanning"])("%s writes only inside the output", name => {
        const input = GSL._malloc(N * 8);
        const buffer = GSL._malloc((N + 2 * GUARD) * 8);
        GSL.HEAPF64.set([1, 2, 3, 4, 5], input / 8);
        GSL.HEAPF64.fill(SENTINEL, buffer / 8, buffer / 8 + N + 2 * GUARD);

        GSL[name](input, N, buffer + GUARD * 8, KERNEL, 2.5);

        const values = Array.from(GSL.HEAPF64.subarray(buffer / 8, buffer / 8 + N + 2 * GUARD));
        const guard = Array(GUARD).fill(SENTINEL);
        expect(values.slice(0, GUARD)).toEqual(guard);
        expect(values.slice(GUARD, GUARD + N)).toEqual(Array(N).fill(NaN));
        expect(values.slice(GUARD + N)).toEqual(guard);
        GSL._free(input);
        GSL._free(buffer);
    });
});

test("filterSavitzkyGolay writes only inside its window with an even kernel", () => {
    const N = 20;
    const kernel = 6;
    const samples = Array.from({length: N}, (_, i) => i + 1);
    const [x, y, output] = [0, 1, 2].map(() => GSL._malloc(N * 8));
    GSL.HEAPF64.set(samples, x / 8);
    GSL.HEAPF64.set(samples, y / 8);

    // The filter takes the memory of the first block again for its window. The header of the second block follows it.
    const freed = GSL._malloc(kernel * 8);
    const neighbor = GSL._malloc(kernel * 8);
    const headerStart = neighbor / 8 - 1;
    const getHeader = () => Array.from(new Uint32Array(GSL.HEAPF64.buffer, headerStart * 8, 2));
    // The low bits of the size are the flags of the allocator.
    const getSize = () => getHeader()[1] >>> 3;
    const size = getSize();
    GSL._free(freed);

    GSL.filterSavitzkyGolay(x, y, N, output, kernel, 1);

    expect(getSize()).toBe(size);
});

test("savitzkyGolaySmooth rejects mismatched x and y lengths", () => {
    expect(Array.from(GSL.savitzkyGolaySmooth(new Float64Array(20), new Float64Array(5).fill(1), 6, 2))).toEqual(Array(5).fill(NaN));
    expect(Array.from(GSL.savitzkyGolaySmooth(new Float64Array(5), new Float64Array(20).fill(1), 3, 1))).toEqual(Array(20).fill(NaN));
});

test("smoothing filters reject non-positive kernels, non-finite order/alpha, and fractional kernel truncation", () => {
    const samples = new Float64Array(10).fill(1);
    const x = Float64Array.from({length: 10}, (_, i) => i);
    expect(Array.from(GSL.boxcarSmooth(samples, -5))).toEqual(Array(10).fill(NaN));
    expect(Array.from(GSL.boxcarSmooth(samples, 0))).toEqual(Array(10).fill(NaN));
    expect(Array.from(GSL.gaussianSmooth(samples, -5, 1))).toEqual(Array(10).fill(NaN));
    expect(Array.from(GSL.gaussianSmooth(samples, 5, 0))).toEqual(Array(10).fill(NaN));
    expect(Array.from(GSL.hanningSmooth(samples, -5))).toEqual(Array(10).fill(NaN));
    expect(Array.from(GSL.savitzkyGolaySmooth(x, samples, 5, NaN))).toEqual([0]);
    expect(Array.from(GSL.savitzkyGolaySmooth(x, samples, -5, NaN))).toEqual([0]);
    expect(Array.from(GSL.savitzkyGolaySmooth(x, samples, 3.5, 3))).toEqual([0]);
});

describe("Savitzky-Golay smoothing", () => {
    // A line of 40 channels of 1 MHz, with a peak of 10 at channel 20
    const line = Float64Array.from({length: 40}, (_, i) => 10 * Math.exp(-((i - 20) ** 2) / 18));

    // The values are from the published coefficients of a window of 9 samples: (-21, 14, 39, 54, 59, 54, 39, 14, -21) / 231
    // for order 2 and (15, -55, 30, 135, 179, 135, 30, -55, 15) / 429 for order 4
    test.each([
        [2, 9.668281],
        [4, 9.978282]
    ])("fits order %i to a profile in GHz", (order, expected) => {
        const x = Float64Array.from({length: 40}, (_, i) => 100 + i * 0.001);
        expect(GSL.savitzkyGolaySmooth(x, line, 9, order)[20]).toBeCloseTo(expected, 5);
    });

    test("gives the same result for any unit and direction of the axis", () => {
        const smooth = toX =>
            Array.from(
                GSL.savitzkyGolaySmooth(
                    Float64Array.from({length: 40}, (_, i) => toX(i)),
                    line,
                    9,
                    4
                )
            ).slice(4, 36);
        const inChannels = smooth(i => i);
        for (const other of [smooth(i => 1e11 + i * 1e6), smooth(i => -i * 0.5)]) {
            other.forEach((value, i) => expect(value).toBeCloseTo(inChannels[i], 8));
        }
    });

    test("keeps a cubic polynomial", () => {
        const x = Float64Array.from({length: 20}, (_, i) => 100 + i);
        const cubic = x.map(value => (value - 110) ** 3 - 4 * (value - 110) + 2);
        const smoothed = GSL.savitzkyGolaySmooth(x, cubic, 7, 3);
        for (let i = 3; i < 17; i++) {
            expect(smoothed[i]).toBeCloseTo(cubic[i], 6);
        }
    });

    test("avoids cancellation for order 1 with large x offsets", () => {
        const xChannels = Float64Array.from({length: 40}, (_, i) => i);
        // Exact integers in IEEE 754 double (< 2^53), so any difference comes from fit cancellation
        const xLarge = Float64Array.from({length: 40}, (_, i) => 1e14 + i);
        const expected = GSL.savitzkyGolaySmooth(xChannels, line, 9, 1);
        const actual = GSL.savitzkyGolaySmooth(xLarge, line, 9, 1);
        for (let i = 4; i < 36; i++) {
            expect(actual[i]).toBeCloseTo(expected[i], 8);
        }
    });

    test("handles constant x values and non-uniform spacing", () => {
        const constX = Float64Array.from({length: 15}, () => 42);
        const constY = Float64Array.from({length: 15}, (_, i) => i);
        expect(Number.isFinite(GSL.savitzkyGolaySmooth(constX, constY, 5, 2)[7])).toBe(true);

        const nonUniformX = Float64Array.from({length: 15}, (_, i) => i + (i % 2 === 0 ? 0 : 0.3));
        const quadratic = nonUniformX.map(v => 0.5 * v * v - 2 * v + 3);
        const smoothed = GSL.savitzkyGolaySmooth(nonUniformX, quadratic, 7, 2);
        for (let i = 3; i < 12; i++) {
            expect(smoothed[i]).toBeCloseTo(quadratic[i], 6);
        }
    });
});

/** Repeatable normal noise, by Box-Muller on a linear congruential generator */
const createNoise = () => {
    let seed = 1;
    const uniform = () => {
        seed = (seed * 16807) % 2147483647;
        return seed / 2147483647;
    };
    return () => Math.sqrt(-2 * Math.log(uniform())) * Math.cos(2 * Math.PI * uniform());
};

describe("noise map", () => {
    const width = 256;
    const height = 192;
    const createImage = getValue => Float32Array.from({length: width * height}, (_, i) => getValue(i % width, Math.floor(i / width)));

    test("follows noise and background that vary across the image", () => {
        const noise = createNoise();
        const {background, rms} = GSL.noiseMap(createImage((x, y) => (x < 128 ? 1 : 4) * noise() + y / 100), width, height);
        const row = 96 * width;
        expect(rms[row + 32]).toBeGreaterThan(0.85);
        expect(rms[row + 32]).toBeLessThan(1.15);
        expect(rms[row + 224]).toBeGreaterThan(3.4);
        expect(rms[row + 224]).toBeLessThan(4.6);
        expect(Math.abs(background[16 * width + 32] - 0.16)).toBeLessThan(0.3);
        expect(Math.abs(background[176 * width + 32] - 1.76)).toBeLessThan(0.3);
    });

    test("bright sources and blank areas don't change the noise around them", () => {
        const noise = createNoise();
        const image = createImage((x, y) => (x > 200 ? NaN : noise() + 1000 * Math.exp(-((x - 100) ** 2 + (y - 96) ** 2) / 30)));
        const {background, rms} = GSL.noiseMap(image, width, height);
        expect(rms.every(value => value > 0.6 && value < 1.5)).toBe(true);
        expect(background.every(value => Math.abs(value) < 0.6)).toBe(true);
    });

    test("a block that is full of emission gets the noise of its neighbours", () => {
        const noise = createNoise();
        const isInBlock = (x, y) => x >= 96 && x < 128 && y >= 64 && y < 96;
        const {background, rms} = GSL.noiseMap(createImage((x, y) => noise() + (isInBlock(x, y) ? 100 + 50 * Math.sin(x) : 0)), width, height);
        expect(rms[80 * width + 112]).toBeLessThan(1.5);
        expect(Math.abs(background[80 * width + 112])).toBeLessThan(0.6);
    });

    test.each([
        ["columns", x => x],
        ["rows", (_, y) => y],
        ["squares", (x, y) => x + y]
    ])("alternating %s are not taken for a constant image", (_, getIndex) => {
        const image = Float32Array.from({length: 32 * 32}, (_, i) => (getIndex(i % 32, Math.floor(i / 32)) % 2 ? 1 : -1));
        const {background, rms} = GSL.noiseMap(image, 32, 32);
        expect(rms[0]).toBeCloseTo(1);
        expect(background[0]).toBeCloseTo(0);
    });

    test("there is no map of a blank or constant image", () => {
        expect(GSL.noiseMap(createImage(() => NaN), width, height)).toBeNull();
        expect(GSL.noiseMap(createImage(() => 3), width, height)).toBeNull();
    });
});

describe("2D Gaussian fit", () => {
    const FWHM_TO_SIGMA = 1 / Math.sqrt(8 * Math.log(2));
    /** The model of the backend's image fitting, with the angle from the y axis, counterclockwise */
    const getValue = ({amp, center, fwhm, pa}, x, y) => {
        const angle = (pa * Math.PI) / 180;
        const [dx, dy] = [x - center.x, y - center.y];
        const along = -dx * Math.sin(angle) + dy * Math.cos(angle);
        const across = dx * Math.cos(angle) + dy * Math.sin(angle);
        return amp * Math.exp(-0.5 * ((along / (fwhm.x * FWHM_TO_SIGMA)) ** 2 + (across / (fwhm.y * FWHM_TO_SIGMA)) ** 2));
    };
    const createPixels = (components, noise = () => 0) => {
        const [x, y, values] = [[], [], []];
        for (let i = 0; i < 40 * 30; i++) {
            x.push(i % 40);
            y.push(Math.floor(i / 40));
            values.push(components.reduce((sum, component) => sum + getValue(component, x[i], y[i]), noise()));
        }
        return [x, y, values];
    };
    const expectComponent = (actual, expected, tolerance) => {
        expect(Math.abs(actual.amp - expected.amp)).toBeLessThan(tolerance);
        expect(Math.abs(actual.center.x - expected.center.x)).toBeLessThan(tolerance);
        expect(Math.abs(actual.center.y - expected.center.y)).toBeLessThan(tolerance);
        expect(Math.abs(actual.fwhm.x - expected.fwhm.x)).toBeLessThan(tolerance);
        expect(Math.abs(actual.fwhm.y - expected.fwhm.y)).toBeLessThan(tolerance);
        expect(Math.abs(actual.pa - expected.pa)).toBeLessThan(tolerance);
    };

    test.each([0, 30, 90, 150])("recovers two blended sources at a position angle of %d degrees", pa => {
        const truth = [
            {amp: 10, center: {x: 15.2, y: 14.6}, fwhm: {x: 9, y: 5}, pa},
            {amp: 6, center: {x: 23.7, y: 15.9}, fwhm: {x: 7, y: 4}, pa: 60}
        ];
        const start = truth.map(({amp, center}) => ({amp: amp * 0.8, center: {x: center.x + 0.7, y: center.y - 0.5}, fwhm: {x: 6, y: 6}, pa: 0}));
        const {components, residual, hasConverged} = GSL.fitGaussians2D(...createPixels(truth), start);
        expect(hasConverged).toBe(true);
        // An angle of 0 is the same as one of 180
        components[0].pa = pa === 0 && components[0].pa > 90 ? components[0].pa - 180 : components[0].pa;
        components.forEach((component, i) => expectComponent(component, truth[i], 1e-3));
        expect(Math.max(...residual.map(Math.abs))).toBeLessThan(1e-3);
    });

    test("the errors match the scatter of repeated fits", () => {
        const noise = createNoise();
        const truth = {amp: 20, center: {x: 20, y: 15}, fwhm: {x: 9, y: 5}, pa: 30};
        const toValues = ({amp, center, fwhm, pa}) => [amp, center.x, center.y, fwhm.x, fwhm.y, pa];
        const fits = Array.from({length: 200}, () => GSL.fitGaussians2D(...createPixels([truth], noise), [truth]));
        toValues(truth).forEach((expected, k) => {
            const scatter = Math.sqrt(fits.reduce((sum, {components}) => sum + (toValues(components[0])[k] - expected) ** 2, 0) / fits.length);
            const error = fits.reduce((sum, {errors}) => sum + toValues(errors[0])[k], 0) / fits.length;
            expect(error / scatter).toBeGreaterThan(0.8);
            expect(error / scatter).toBeLessThan(1.25);
        });
    });

    test.each([0, 0.4])("the errors of values that a single row of pixels doesn't constrain are NaN, with the center at %d", centerY => {
        const x = Array.from({length: 121}, (_, i) => i - 60);
        const values = x.map((value, i) => Math.exp(-0.1 * value ** 2) + 0.01 * Math.sin(i));
        const row = x.map(() => 0);
        const start = {amp: 0.8, center: {x: 0.3, y: centerY}, fwhm: {x: 4, y: 4}, pa: 0};
        const [free] = GSL.fitGaussians2D(x, row, values, [start]).errors;
        expect([free.amp, free.center.y, free.fwhm.x, free.fwhm.y, free.pa]).toEqual(Array(5).fill(NaN));
        const [fixed] = GSL.fitGaussians2D(x, row, values, [start], true).errors;
        expect([fixed.amp, fixed.center.y]).toEqual([NaN, NaN]);
        expect(fixed.center.x).toBeGreaterThan(0);
    });

    test("a source without enough pixels doesn't hide the errors of the others", () => {
        const truth = {amp: 10, center: {x: 15, y: 14}, fwhm: {x: 9, y: 5}, pa: 30};
        const outside = {amp: 1, center: {x: 500, y: 500}, fwhm: {x: 5, y: 5}, pa: 0};
        const noise = createNoise();
        const {errors} = GSL.fitGaussians2D(...createPixels([truth], noise), [truth, outside]);
        expect(errors[0].amp).toBeGreaterThan(0);
        expect(errors[0].fwhm.x).toBeGreaterThan(0);
        expect(errors[1].center).toEqual({x: NaN, y: NaN});
    });

    test("very small values are fitted as well as others", () => {
        const truth = {amp: 1, center: {x: 15.2, y: 14.6}, fwhm: {x: 9, y: 5}, pa: 30};
        const [x, y, values] = createPixels([truth]);
        const start = {amp: 0.8e-17, center: {x: 16, y: 14}, fwhm: {x: 6, y: 6}, pa: 0};
        const {components, residual} = GSL.fitGaussians2D(x, y, values.map(value => value * 1e-17), [start]);
        expectComponent({...components[0], amp: components[0].amp * 1e17}, truth, 1e-3);
        expect(Math.max(...residual.map(Math.abs))).toBeLessThan(1e-20);
    });

    test("a fit that does not fit in memory gives null, and the next fit still works", () => {
        const truth = {amp: 10, center: {x: 15, y: 14}, fwhm: {x: 9, y: 5}, pa: 30};
        const [x, y, values] = createPixels([truth]);
        const large = new Float64Array(400_000).fill(1);
        expect(GSL.fitGaussians2D(large, large, large, new Array(150).fill(truth))).toBeNull();
        expectComponent(GSL.fitGaussians2D(x, y, values, [truth]).components[0], truth, 1e-3);
    });

    test("a fixed shape is kept", () => {
        const truth = {amp: 10, center: {x: 15.2, y: 14.6}, fwhm: {x: 9, y: 5}, pa: 30};
        const {components, errors} = GSL.fitGaussians2D(...createPixels([truth]), [{...truth, amp: 5, center: {x: 16, y: 14}}], true);
        expectComponent(components[0], truth, 1e-3);
        expect(errors[0].fwhm).toEqual({x: 0, y: 0});
    });

    test("input that can't be fitted gives null, and the next fit still works", () => {
        const truth = {amp: 10, center: {x: 15, y: 14}, fwhm: {x: 9, y: 5}, pa: 30};
        const [x, y, values] = createPixels([truth]);
        expect(GSL.fitGaussians2D(x.slice(0, 5), y.slice(0, 5), values.slice(0, 5), [truth])).toBeNull();
        expect(GSL.fitGaussians2D(x, y, values.with(3, NaN), [truth])).toBeNull();
        expect(GSL.fitGaussians2D(x, y, values, [{...truth, fwhm: {x: 0, y: 5}}])).toBeNull();
        expect(GSL.fitGaussians2D(x, y, values, [])).toBeNull();
        expect(GSL.fitGaussians2D(x, y, values, [truth])).not.toBeNull();
    });
});

describe("polynomial fit", () => {
    const x = [-1, -0.5, -0.1, 0.2, 0.6, 1, 1.5, 2];
    const truth = [0.5, -0.8, -0.1];
    const middle = 0.5;
    const exact = x.map(value => truth[0] + truth[1] * (value - middle) + truth[2] * (value - middle) ** 2);

    test("gives the coefficients from the constant up, and what is left of each point", () => {
        const y = exact.map((value, i) => value + (i === 3 ? 0.1 : 0));
        const {center, coefficients, residual} = GSL.fitPolynomial(x, y, 2, x.map((_, i) => (i === 3 ? 1e4 : 1)));
        expect(center).toBe(middle);
        truth.forEach((value, k) => expect(coefficients[k]).toBeCloseTo(value, 6));
        expect(residual[3]).toBeCloseTo(0.1, 6);
    });

    test.each([
        ["given uncertainties", true],
        ["the scatter of the points", false]
    ])("the errors from %s match the spread of repeated fits", (_, isWeighted) => {
        const noise = createNoise();
        const sigmas = x.map((_, i) => (isWeighted && i % 2 ? 0.2 : 0.05));
        const fits = Array.from({length: 2000}, () =>
            GSL.fitPolynomial(
                x,
                exact.map((value, i) => value + sigmas[i] * noise()),
                2,
                isWeighted ? sigmas : undefined
            )
        );
        truth.forEach((value, k) => {
            const spread = Math.sqrt(fits.reduce((sum, {coefficients}) => sum + (coefficients[k] - value) ** 2, 0) / fits.length);
            const error = Math.sqrt(fits.reduce((sum, {errors}) => sum + errors[k] ** 2, 0) / fits.length);
            expect(error / spread).toBeGreaterThan(0.93);
            expect(error / spread).toBeLessThan(1.07);
        });
    });

    test("frequencies with a narrow range far from 0 are fitted precisely", () => {
        const truth = [1, 2e-7, 3e-14, 4e-21];
        const offsets = Array.from({length: 1001}, (_, i) => (i - 500) * 1e4);
        const y = offsets.map(offset => truth.reduce((sum, value, k) => sum + value * offset ** k, 0));
        const frequencies = offsets.map(offset => 1e11 + offset);
        const {center, coefficients, residual} = GSL.fitPolynomial(frequencies, y, 3);
        expect(center).toBe(1e11);
        truth.forEach((value, k) => expect(coefficients[k] / value).toBeCloseTo(1, 10));
        expect(Math.max(...residual.map(Math.abs))).toBeLessThan(1e-12);
    });

    test("input that can't be fitted gives null", () => {
        expect(GSL.fitPolynomial([1, 1, 2], [1, 2, 3], 2)).toBeNull();
        // The logarithm of a flux that is not positive
        expect(GSL.fitPolynomial([1, 2, 3], [1, Math.log10(0), Math.log10(-1)], 1)).toBeNull();
        expect(GSL.fitPolynomial([1, 2, 3], [1, 2, 3], 1, [1, 0, 1])).toBeNull();
        // Catalogs use a negative error for a missing one
        expect(GSL.fitPolynomial([1, 2, 3], [1, 2, 3], 1, [1, -1, 1])).toBeNull();
        expect(GSL.fitPolynomial([1, 2, 3], [1, 2, 3], 1, [1, 1])).toBeNull();
        expect(GSL.fitPolynomial([1, 2, 3], [1, 2, 3], 1.5)).toBeNull();
        expect(Array.from(GSL.fitPolynomial([1, 2], [1, 2], 1).errors)).toEqual([NaN, NaN]);
    });
});
