import type {CARTA} from "carta-protobuf";

/** Returns a histogram of the backend with its mean and standard deviation. The standard deviation of a single pixel is NaN. */
export function histogramOf({binWidth, firstBinCenter, bins, statistics}: CARTA.LargeHistogram.$Properties): CARTA.Histogram.$Properties {
    const count = statistics?.validPixelCount ?? 0;
    return {
        numBins: bins?.length ?? 0,
        binWidth,
        firstBinCenter,
        bins,
        mean: count > 0 ? (statistics?.sum ?? 0) / count : NaN,
        stdDev: count > 1 ? Math.sqrt((statistics?.squares ?? 0) / (count - 1)) : NaN
    };
}
