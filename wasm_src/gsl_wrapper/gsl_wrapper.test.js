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
