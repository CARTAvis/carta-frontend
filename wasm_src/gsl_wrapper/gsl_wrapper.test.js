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
