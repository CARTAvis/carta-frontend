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
