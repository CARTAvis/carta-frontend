import {CARTA} from "carta-protobuf";

import {histogramOf} from "utilities/histogram/histogram";

import {
    basicSpectrum,
    basicStatistic,
    type BasicValues,
    basicValuesOf,
    basicValuesOfChannel,
    IsQuantileType,
    quantileSpectrum,
    quantileStatistic,
    type QuantileValues,
    quantileValuesOf,
    quantileValuesOfChannel,
    spectralQuantileValuesOf,
    spectralValuesOf
} from "./regionStatistics";

/** NaN is a text in the file, because JSON has no NaN. */
const CASES = JSON.parse(JSON.stringify(require("./regionStatistics.cases.json")), (_key, value) => (value === "NaN" ? NaN : value)).cases as {
    name: string;
    isPolarizationAngle?: boolean;
    basic: BasicValues;
    expected: Record<string, number>;
    histogramStdDev: number;
    quantiles: QuantileValues;
    expectedQuantiles: Record<string, number>;
}[];

function expectClose(value: number, expected: number) {
    if (isNaN(expected)) {
        expect(value).toBeNaN();
    } else {
        expect(Math.abs(value - expected)).toBeLessThanOrEqual(1e-14 * Math.abs(expected));
    }
}

function bytesOf(values: number[], ArrayType: Float64ArrayConstructor | Float32ArrayConstructor) {
    return new Uint8Array(new ArrayType(values).buffer);
}

describe("statistics of a region", () => {
    test.each(CASES)("$name", ({isPolarizationAngle, basic, expected, histogramStdDev, quantiles, expectedQuantiles}) => {
        const values = basicValuesOf(CARTA.BasicStatistics.decode(CARTA.BasicStatistics.encode(basic).finish()));
        for (const [type, value] of Object.entries(expected)) {
            expectClose(basicStatistic(CARTA.StatsType[type], values, isPolarizationAngle), value);
            expect(IsQuantileType(CARTA.StatsType[type])).toBe(false);
        }
        expectClose(histogramOf({statistics: basic}).stdDev ?? 0, histogramStdDev);

        const quantileValues = quantileValuesOf(CARTA.QuantileStatistics.decode(CARTA.QuantileStatistics.encode(quantiles).finish()));
        for (const [type, value] of Object.entries(expectedQuantiles)) {
            expectClose(quantileStatistic(CARTA.StatsType[type], quantileValues), value);
            expect(IsQuantileType(CARTA.StatsType[type])).toBe(true);
        }
    });

    test("a spectrum gives the same in each channel", () => {
        const numbers = (key: keyof BasicValues) => CASES.map(({basic}) => basic[key] ?? NaN);
        const spectrum = spectralValuesOf(
            CARTA.SpectralStatistics.decode(
                CARTA.SpectralStatistics.encode({
                    regionPixelCount: 4,
                    validPixelCountsFp64: bytesOf(numbers("validPixelCount"), Float64Array),
                    sumsFp64: bytesOf(numbers("sum"), Float64Array),
                    squaresFp64: bytesOf(numbers("squares"), Float64Array),
                    minsFp32: bytesOf(numbers("min"), Float32Array),
                    maxsFp32: bytesOf(numbers("max"), Float32Array),
                    fluxFactorsFp64: bytesOf(numbers("fluxFactor"), Float64Array)
                }).finish()
            )
        );
        for (const type of ["Sum", "FluxDensity", "RMS", "Sigma", "SumSq", "NumPixels"]) {
            basicSpectrum(CARTA.StatsType[type], spectrum).forEach((value, channel) => expectClose(value, CASES[channel].expected[type]));
        }
        // An image without a flux density in this channel has none there.
        expect(basicValuesOfChannel(spectrum, 0)).toMatchObject({fluxFactor: 0.5, regionPixelCount: 4});
        expect(basicValuesOfChannel(spectrum, 2)).not.toHaveProperty("fluxFactor");
    });

    test("the angle of a polarization uses the mean components in a spectrum too", () => {
        const spectrum = {regionPixelCount: 2, validPixelCounts: Float64Array.of(2), sums: Float64Array.of(0), squares: Float64Array.of(1), mins: Float32Array.of(-80), maxs: Float32Array.of(80), polarizationsOfMeans: Float64Array.of(90)};
        expect(Array.from(basicSpectrum(CARTA.StatsType.Mean, spectrum, true))).toEqual([90]);
        expect(Array.from(basicSpectrum(CARTA.StatsType.Mean, spectrum))).toEqual([0]);
        expect(Array.from(basicSpectrum(CARTA.StatsType.MeanOfComponents, spectrum))).toEqual([90]);
    });

    test("a single pixel has only its values and the flux factors", () => {
        const spectrum = spectralValuesOf({regionPixelCount: 1, valuesFp32: bytesOf([1.5, NaN, -2], Float32Array), fluxFactorsFp64: bytesOf([2, 2, NaN], Float64Array)});
        expect(Array.from(basicSpectrum(CARTA.StatsType.Sum, spectrum))).toEqual([1.5, NaN, -2]);
        expect(Array.from(basicSpectrum(CARTA.StatsType.FluxDensity, spectrum))).toEqual([3, NaN, NaN]);
        expect(basicStatistic(CARTA.StatsType.NanCount, basicValuesOfChannel(spectrum, 1))).toBe(1);
    });

    test("keeps the digits of images with 64-bit pixels", () => {
        const [low, high] = [59000.499775, 59000.500225];
        const point = spectralValuesOf({regionPixelCount: 1, valuesFp64: bytesOf([low, high], Float64Array)});
        expect(Array.from(basicSpectrum(CARTA.StatsType.Sum, point))).toEqual([low, high]);
        const spectrum = spectralValuesOf({
            regionPixelCount: 2,
            validPixelCountsFp64: bytesOf([2], Float64Array),
            sumsFp64: bytesOf([low + high], Float64Array),
            squaresFp64: bytesOf([1e-7], Float64Array),
            minsFp64: bytesOf([low], Float64Array),
            maxsFp64: bytesOf([high], Float64Array)
        });
        expect(basicValuesOfChannel(spectrum, 0)).toMatchObject({min: low, max: high});
    });

    test("quantiles of a spectrum", () => {
        const spectrum = spectralQuantileValuesOf({mediansFp64: bytesOf([2, 5], Float64Array), q1Fp64: bytesOf([1, 4], Float64Array), q3Fp64: bytesOf([4, 9], Float64Array), madsFp64: bytesOf([0.5, 1], Float64Array)});
        expect(Array.from(quantileSpectrum(CARTA.StatsType.Quartile, spectrum))).toEqual([3, 5]);
        expect(quantileValuesOfChannel(spectrum, 1)).toEqual({median: 5, q1: 4, q3: 9, mad: 1});
    });
});
