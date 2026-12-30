import {serveWasmFromDisk} from "./loadForTests.testUtils";

let gsl, computation;

beforeAll(async () => {
    serveWasmFromDisk();
    // Relative paths, because the other names are mocks in tests
    gsl = require("./gsl_wrapper");
    computation = require("./carta_computation");
    await computation.onReady;
});

function blank(count) {
    return Array(count).fill(NaN);
}

test("a window wider than the data gives no value, also one of more than 32 bits", () => {
    const y = new Float32Array(5).fill(1);
    const x = Float64Array.from({length: 5}, (_, i) => i);
    for (const size of [21, 2 ** 32 + 3]) {
        expect(Array.from(gsl.gaussianSmooth(y, size, 4))).toEqual(blank(5));
        expect(Array.from(gsl.hanningSmooth(y, size))).toEqual(blank(5));
        expect(Array.from(gsl.boxcarSmooth(y, size))).toEqual(blank(5));
        expect(Array.from(gsl.savitzkyGolaySmooth(x, y, size, 0))).toEqual(blank(5));
    }
    expect(Array.from(gsl.hanningSmooth(y, 6))).toEqual(blank(5));
});

test("an even kernel leaves half of it without a value at both ends", () => {
    const smooth = Array.from(gsl.hanningSmooth(new Float64Array(10).fill(1), 6));
    expect(smooth).toEqual([...blank(3), 1, 1, 1, 1, ...blank(3)]);
});

test("filters refuse wrong kernels, orders and lengths", () => {
    const y = new Float64Array(10).fill(1);
    const x = Float64Array.from({length: 10}, (_, i) => i);
    expect(Array.from(gsl.boxcarSmooth(y, -5))).toEqual(blank(10));
    expect(Array.from(gsl.boxcarSmooth(y, 0))).toEqual(blank(10));
    expect(Array.from(gsl.gaussianSmooth(y, 5, 0))).toEqual(blank(10));
    expect(Array.from(gsl.hanningSmooth(y, -5))).toEqual(blank(10));
    expect(Array.from(gsl.savitzkyGolaySmooth(x, y, 5, NaN))).toEqual([0]);
    expect(Array.from(gsl.savitzkyGolaySmooth(x, y, 3.5, 3))).toEqual([0]);
    expect(Array.from(gsl.savitzkyGolaySmooth(x, new Float64Array(5), 3, 1))).toEqual(blank(5));
});

test("Savitzky-Golay smoothing of order 4 is exact with a frequency in GHz", () => {
    // A polynomial of the order stays as it is.
    const steps = Array.from({length: 40}, (_, i) => i - 20);
    const x = Float64Array.from(steps, step => 100 + step * 1e-3);
    const y = Float64Array.from(steps, step => 3 + 0.2 * step - 0.05 * step ** 2 + 0.002 * step ** 3 + 0.0004 * step ** 4);
    const smooth = gsl.savitzkyGolaySmooth(x, y, 9, 4);
    for (let i = 4; i < 36; i++) {
        expect(smooth[i]).toBeCloseTo(y[i], 6);
    }
    const line = Float64Array.from(steps, step => 10 * Math.exp(-(step ** 2) / 18));
    expect(gsl.savitzkyGolaySmooth(x, line, 9, 4)[20]).toBeCloseTo(9.978, 3);
});

test("decimation keeps the smallest and the largest sample, and binning the mean", () => {
    const x = [0, 1, 2, 3, 4, 5, 6];
    const y = [5, 9, 1, 4, 4, 8, 3];
    const kept = gsl.decimation(x, y, 3);
    expect([Array.from(kept.x), Array.from(kept.y)]).toEqual([
        [1, 2, 3, 5, 6],
        [9, 1, 4, 8, 3]
    ]);
    expect(Array.from(gsl.binning(y, 3))).toEqual([5, 16 / 3, 3]);
});

test("a fit with a fixed number, and its log", () => {
    const x = Float64Array.from({length: 60}, (_, i) => i);
    const y = x.map(v => 1 + 5 * Math.exp(-4 * Math.LN2 * ((v - 30) / 8) ** 2) + (v % 2 ? 0.01 : -0.01));
    const result = gsl.fitting(0, x, y, [4, 28, 6], [0, 0, 0], [0.5, 0], [0, 1]);
    expect(result.amp[0]).toBeCloseTo(5, 1);
    expect(result.center[0]).toBeCloseTo(30, 2);
    expect(result.fwhm[0]).toBeCloseTo(8, 1);
    expect(result.integral[0]).toBeCloseTo((5 * 8 * Math.sqrt(Math.PI / Math.LN2)) / 2, 0);
    expect(result.slope).toBe(0);
    expect(result.slopeError).toBeNaN();
    expect(result.residual.length).toBe(60);
    expect(result.log).toContain(" Gaussian function fitting with 1 component(s)\n");
    expect(result.log).toContain(" slope        (fixed) = 0.000000000000e+00 @slopeUnit\n");
    expect(result.log).toMatch(/ center1 {14}= [23]\.\d{12}e\+01 @xUnit ± \d\.\d{12}e-0\d \(\d[.\de-]*%\)\n/);
});

test("two Lorentzians, one of them below the baseline", () => {
    const x = Float64Array.from({length: 200}, (_, i) => 1.4e9 + i * 1e5);
    const truth = [4, 1.4e9 + 6e6, 8e5, -2, 1.4e9 + 1.4e7, 1.2e6];
    const at = (v, k) => truth[k] / (1 + 4 * ((v - truth[k + 1]) / truth[k + 2]) ** 2);
    const y = x.map(v => 0.5 + at(v, 0) + at(v, 3));
    const result = gsl.fitting(1, x, y, [3, truth[1] + 2e5, 1e6, -1, truth[4] - 3e5, 1e6], Array(6).fill(0), [0, 0], [0, 0]);
    [0, 1].forEach(i => {
        expect(result.amp[2 * i]).toBeCloseTo(truth[3 * i], 5);
        expect(result.center[2 * i] - truth[3 * i + 1]).toBeCloseTo(0, 0);
        expect(result.fwhm[2 * i] / truth[3 * i + 2]).toBeCloseTo(1, 5);
        expect(result.integral[2 * i] / ((Math.PI / 2) * truth[3 * i] * truth[3 * i + 2])).toBeCloseTo(1, 5);
        expect(result.integral[2 * i + 1]).toBeGreaterThanOrEqual(0);
    });
    expect(result.log).toContain("reason for stopping  = converged");
});

test("an error that the data do not tell is unknown", () => {
    const result = gsl.fitting(0, [0, 1, 2], [1, 0.5, 0.0625], [1, 0, 2], [0, 0, 0], [0, 0], [1, 1]);
    expect(result.amp[1]).toBeNaN();
    expect(result.log).toMatch(/ amp1 .*@yUnit ± unknown\n/);
});

test("fits and lines refuse data that do not belong together", () => {
    const x = new Float64Array(10);
    expect(() => gsl.fitting(1, x, x, [4, 5, 2], [1, 1, 1], [0, 0], [1, 1])).toThrow("allow no fit");
    expect(() => gsl.fitting(0, x, x.subarray(1), [4, 5, 2], [0, 0, 0], [0, 0], [1, 1])).toThrow("There are 10 x and 9 y");
    expect(() => gsl.fitting(0, x, x, [4, 5, 2], [0, 0, 0], [], [])).toThrow("the baseline two");
    expect(() => gsl.getFittingParameters(x, x.subarray(1))).toThrow("There are 10 x and 9 y");
});

test("a straight line, also through more data than the memory had room for", () => {
    const x = Float64Array.from({length: 400_000}, (_, i) => i);
    const {intercept, slope, rss} = gsl.getFittingParameters(
        x,
        x.map(v => 1 + 2 * v)
    );
    expect([intercept, slope, rss].map(v => Math.round(v * 1e6) / 1e6)).toEqual([1, 2, 0]);
});

test("bins that are wider than the data", () => {
    const y = [1, 2, 3, 4, 5, 6, 7, 8];
    for (const width of [8, 9, 2 ** 32 + 2]) {
        expect(Array.from(gsl.binning(y, width))).toEqual([4.5]);
        expect(Array.from(gsl.decimation(y, y, width).y)).toEqual([1, 8]);
    }
});

test("the sizes and the angles of a catalog", () => {
    const values = new Float32Array([0, 2.5, 10, NaN]);
    const sizes = (kind, ratio) => Array.from(computation.CalculateCatalogSize(values, 0, 10, 2, 6, 0, kind, ratio));
    expect(sizes(0, 2)).toEqual([4, 6, 12, 4]);
    expect(sizes(1, 1)).toEqual([2, 4, 6, 2]);
    expect(sizes(4, 2)).toEqual([0, 5, 20, NaN]);
    expect(Array.from(computation.CalculateCatalogOrientation(values, 0, 10, 0, 360, 0))).toEqual([0, 90, 360, 0]);
    // The shader takes the size without a column then.
    expect(Array.from(computation.CalculateCatalogSize(values, 5, 5, 2, 6, 0, 0, 1))).toEqual([NaN, NaN, NaN, NaN]);
    expect(Array.from(computation.ConvertInt64Array(new Uint8Array(8).fill(255), false))).toEqual([2 ** 64]);
});

test("numbers of 64 bits, the colors of a catalog, and contours that cannot be read", () => {
    const numbers = new BigInt64Array([-3n, 2n ** 53n]);
    expect(Array.from(computation.ConvertInt64Array(new Uint8Array(numbers.buffer), true))).toEqual([-3, 2 ** 53]);
    expect(Array.from(computation.CalculateCatalogColor(new Float32Array([0, 5, 10, NaN]), true, 0, 10, 0))).toEqual([1, 0.5, 0, 1]);
    expect(() => computation.Decode(new Uint8Array([1, 2, 3]), 12, 4)).toThrow("WebAssembly cannot read the data");
});

test("an array that begins inside another one", () => {
    const coordinates = new Float32Array([9, 9, 0, 0, 2, 0]).subarray(2);
    const corners = computation.GenerateVertexData(coordinates, new Int32Array([0]));
    expect([corners[0], corners[8], corners[10]]).toEqual([0, 2, 2]);
});
