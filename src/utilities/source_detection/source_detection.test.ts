import {type DetectedSource, detectSources} from "./source_detection";

const FLT_MAX = 3.402823466e38;
const THRESHOLD = 5;

/** Normally distributed noise with a standard deviation of 1 that is the same in each run. */
function createNoise(width: number, height: number, seed: number = 1): Float32Array {
    let state = seed;
    const random = () => {
        state = (state + 0x6d2b79f5) | 0;
        let t = Math.imul(state ^ (state >>> 15), 1 | state);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    return new Float32Array(width * height).map(() => Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random()));
}

function addGaussian(data: Float32Array, width: number, x: number, y: number, amplitude: number, fwhmX: number, fwhmY: number = fwhmX) {
    for (let i = 0; i < data.length; i++) {
        const dx = ((i % width) - x) / fwhmX;
        const dy = (Math.floor(i / width) - y) / fwhmY;
        data[i] += amplitude * Math.exp(-4 * Math.LN2 * (dx * dx + dy * dy));
    }
}

function findAt(sources: DetectedSource[], x: number, y: number, tolerance: number = 2) {
    return sources.filter(source => Math.hypot(source.x - x, source.y - y) <= tolerance);
}

describe("detectSources", () => {
    const size = 256;

    test("finds round and elliptical sources of different sizes once each", () => {
        const data = createNoise(size, size);
        addGaussian(data, size, 40, 50, 12, 3);
        addGaussian(data, size, 150, 60, 6, 8);
        addGaussian(data, size, 90, 180, 8, 10, 4);
        const sources = detectSources({data, width: size, height: size, threshold: THRESHOLD});
        expect(findAt(sources, 40, 50)).toHaveLength(1);
        expect(findAt(sources, 150, 60, 3)).toHaveLength(1);
        expect(findAt(sources, 90, 180, 3)).toHaveLength(1);
        expect(sources).toHaveLength(3);
        expect(findAt(sources, 150, 60, 3)[0].size).toBeGreaterThan(findAt(sources, 40, 50)[0].size);
    });

    test("returns the peak and the background of a source, with the strongest source first", () => {
        const data = createNoise(size, size).map(value => value + 100);
        addGaussian(data, size, 60, 60, 20, 3);
        addGaussian(data, size, 180, 180, 60, 3);
        const sources = detectSources({data, width: size, height: size, threshold: THRESHOLD});
        expect(sources.map(source => Math.round(source.x / 10))).toEqual([18, 6]);
        expect(sources[0].background).toBeGreaterThan(99);
        expect(sources[0].background).toBeLessThan(101);
        expect(sources[0].peak).toBe(data[180 * size + 180]);
    });

    test("finds nothing in noise, on a gradient or on a wide halo", () => {
        const data = createNoise(size, size, 7).map((value, i) => value + (i % size) * 0.05);
        addGaussian(data, size, 128, 128, 4, 200);
        expect(detectSources({data, width: size, height: size, threshold: THRESHOLD})).toEqual([]);
    });

    test("does not take the gaps between bright sources for sources", () => {
        const data = createNoise(size, size, 3);
        for (let y = 28; y < size; y += 40) {
            for (let x = 28; x < size; x += 40) {
                addGaussian(data, size, x, y, 500, 3);
            }
        }
        expect(detectSources({data, width: size, height: size, threshold: THRESHOLD})).toHaveLength(36);
    });

    test("leaves out weak detections on the halo of a bright source but keeps those further away", () => {
        const data = createNoise(size, size, 5);
        addGaussian(data, size, 100, 100, 5000, 3);
        addGaussian(data, size, 108, 100, 15, 2);
        addGaussian(data, size, 180, 100, 15, 2);
        const sources = detectSources({data, width: size, height: size, threshold: THRESHOLD});
        expect(findAt(sources, 100, 100)).toHaveLength(1);
        expect(findAt(sources, 108, 100)).toHaveLength(0);
        expect(findAt(sources, 180, 100)).toHaveLength(1);
    });

    test.each([
        ["NaN", NaN],
        ["the blank value of a tile", -FLT_MAX]
    ])("ignores pixels that are %s, and finds sources next to them", (_, blank) => {
        const data = createNoise(size, size, 9).map(value => value + 50);
        addGaussian(data, size, 135, 100, 20, 3);
        for (let i = 0; i < data.length; i++) {
            if (i % size < 128) {
                data[i] = blank;
            }
        }
        const sources = detectSources({data, width: size, height: size, threshold: THRESHOLD});
        expect(findAt(sources, 135, 100)).toHaveLength(1);
        expect(sources).toHaveLength(1);
    });

    test("finds a source at the edge of the image", () => {
        const data = createNoise(size, size, 11);
        addGaussian(data, size, 1, 128, 20, 3);
        expect(findAt(detectSources({data, width: size, height: size, threshold: THRESHOLD}), 1, 128)).toHaveLength(1);
    });

    test("returns nothing for an image that is empty, constant, blank or too small", () => {
        expect(detectSources({data: new Float32Array(0), width: 0, height: 0, threshold: THRESHOLD})).toEqual([]);
        expect(detectSources({data: new Float32Array(100 * 100).fill(3), width: 100, height: 100, threshold: THRESHOLD})).toEqual([]);
        expect(detectSources({data: new Float32Array(100 * 100).fill(NaN), width: 100, height: 100, threshold: THRESHOLD})).toEqual([]);
        expect(detectSources({data: Float32Array.of(1, 2, 3), width: 3, height: 1, threshold: THRESHOLD})).toEqual([]);
    });
});
