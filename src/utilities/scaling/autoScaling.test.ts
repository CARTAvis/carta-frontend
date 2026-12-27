import {FrameScaling} from "enums";

import {type AutoScaling, getAutoScaling, type NoiseEstimate, NoiseEstimator} from "./autoScaling";

const WIDTH = 300;

/** Returns the same normal noise in every run. */
function createNoise(sigma: number, offset: number = 0): number[] {
    let seed = 1;
    const random = () => {
        seed = (seed * 16807) % 2147483647;
        return seed / 2147483647;
    };
    return Array.from({length: WIDTH * WIDTH}, () => offset + sigma * Math.sqrt(-2 * Math.log(random())) * Math.cos(2 * Math.PI * random()));
}

function addSource(pixels: number[], peak: number, size: number, center: number = WIDTH / 2) {
    return pixels.map((value, i) => value + peak * Math.exp(-(((i % WIDTH) - center) ** 2 + (Math.floor(i / WIDTH) - center) ** 2) / (2 * size * size)));
}

/** Makes a histogram as the backend does. */
function createHistogram(pixels: number[], range?: {min: number; max: number; numBins: number}) {
    const min = range?.min ?? pixels.reduce((a, b) => Math.min(a, b));
    const max = range?.max ?? pixels.reduce((a, b) => Math.max(a, b));
    const numBins = range?.numBins ?? WIDTH;
    const binWidth = (max - min) / numBins;
    const bins = new Array<number>(numBins).fill(0);
    for (const value of pixels) {
        if (value >= min && value <= max) {
            bins[Math.min(numBins - 1, Math.floor((value - min) / binWidth))]++;
        }
    }
    return {numBins, binWidth, firstBinCenter: min + binWidth / 2, bins};
}

function measure(pixels: number[]): {noise: NoiseEstimate | null; numRequests: number; result: AutoScaling | null} {
    const histogram = createHistogram(pixels);
    const estimator = new NoiseEstimator(histogram);
    let numRequests = 0;
    while (estimator.nextRange) {
        numRequests++;
        estimator.addHistogram(createHistogram(pixels, estimator.nextRange));
    }
    const noise = estimator.estimate;
    return {noise, numRequests, result: noise && getAutoScaling(histogram, noise)};
}

describe("auto scaling", () => {
    test("shows an image of noise with a linear scaling, without another histogram", () => {
        const {noise, numRequests, result} = measure(createNoise(2, 50));
        expect(numRequests).toBe(0);
        expect(noise!.median).toBeCloseTo(50, 1);
        expect(noise!.sigma).toBeCloseTo(2, 1);
        expect(result).toMatchObject({kind: "faint", scaling: FrameScaling.LINEAR});
        expect(result!.min).toBeGreaterThan(43);
        expect(result!.max).toBeGreaterThan(56);
        expect(result!.max).toBeLessThan(61);
    });

    test("does not saturate a faint source of a few pixels", () => {
        const {result} = measure(addSource(createNoise(1), 9, 2.5));
        expect(result).toMatchObject({kind: "faint", scaling: FrameScaling.LINEAR});
        // The source covers less than 0.1% of the image, so the 99.9 percentile is far below its peak.
        expect(result!.max).toBeGreaterThan(6);
    });

    test("shows bright sources with asinh that is linear up to 3 sigma", () => {
        const {noise, result} = measure(addSource(createNoise(1), 200, 20));
        expect(result).toMatchObject({kind: "bright", scaling: FrameScaling.ASINH});
        expect(result!.max).toBeGreaterThan(100);
        expect(result!.alpha! * (result!.max - result!.min)).toBeCloseTo(3 * noise!.sigma);
    });

    test.each([1, 1e-6])("measures noise of %s that one bin holds", scale => {
        const pixels = addSource(createNoise(1), 100_000, 4).map(value => value * scale);
        const {noise, numRequests, result} = measure(pixels);
        expect(numRequests).toBeGreaterThan(0);
        expect(noise!.sigma / scale).toBeCloseTo(1, 1);
        expect(result!.kind).toBe("bright");
    });

    test("uses a symmetric range for bright values of both signs", () => {
        const {noise, result} = measure(addSource(addSource(createNoise(1), 200, 20, 80), -150, 20, 220));
        expect(result).toMatchObject({kind: "signed", scaling: FrameScaling.LINEAR});
        expect((result!.min + result!.max) / 2).toBeCloseTo(noise!.median);
    });

    test("keeps deep absorption in the range", () => {
        expect(measure(addSource(createNoise(1), -100, 20)).result!.min).toBeLessThan(-50);
    });

    test.each([0.3, 0.7])("leaves out blank pixels that cover %s of the image", fraction => {
        const pixels = addSource(createNoise(1, 5), 200, 20).map((value, i) => (i < fraction * WIDTH * WIDTH ? 0 : value));
        const {noise} = measure(pixels);
        expect(noise!.hasBlankPixels).toBe(true);
        expect(noise!.median).toBeGreaterThan(4.8);
        expect(noise!.median).toBeLessThan(5.7);
        expect(noise!.sigma).toBeGreaterThan(0.8);
        expect(noise!.sigma).toBeLessThan(1.3);
    });

    test("does not ask for the same range again when it starts again without blank pixels", () => {
        const pixels = addSource(createNoise(1, 5), 100_000, 4).map((value, i) => (i < 0.3 * WIDTH * WIDTH ? 0 : value));
        const estimator = new NoiseEstimator(createHistogram(pixels));
        const ranges: string[] = [];
        while (estimator.nextRange) {
            ranges.push(JSON.stringify(estimator.nextRange));
            estimator.addHistogram(createHistogram(pixels, estimator.nextRange));
        }
        expect(ranges.length).toBeGreaterThan(0);
        expect(new Set(ranges).size).toBe(ranges.length);
        expect(estimator.estimate!.hasBlankPixels).toBe(true);
        expect(estimator.estimate!.sigma).toBeCloseTo(1, 0);
    });

    test("gives no noise for an image of a few counts, a constant image and an empty histogram", () => {
        expect(measure(createNoise(1).map(value => (value > 2 ? 1 : 0))).noise).toBeNull();
        expect(new NoiseEstimator({numBins: 2, binWidth: 0, firstBinCenter: 1, bins: [4, 0]})).toMatchObject({estimate: null, nextRange: null});
        expect(new NoiseEstimator({})).toMatchObject({estimate: null, nextRange: null});
    });

    test("keeps the given kind for another channel", () => {
        const {noise} = measure(createNoise(1));
        const brightChannel = createHistogram(addSource(createNoise(1), 200, 20));
        expect(getAutoScaling(brightChannel, noise!, "faint")!.scaling).toBe(FrameScaling.LINEAR);
        expect(getAutoScaling(brightChannel, noise!)!.scaling).toBe(FrameScaling.ASINH);
    });
});
