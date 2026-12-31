import {type MeasuredValue, variabilityOf} from "./variability";

const TRIALS = 4000;

/** Random numbers that are the same in each run, with a normal distribution */
function makeNoise(seed = 1) {
    let state = seed;
    const uniform = () => (state = (state * 48271) % 2147483647) / 2147483647;
    return () => Math.sqrt(-2 * Math.log(uniform())) * Math.cos(2 * Math.PI * uniform());
}

/** The mean of η of many simulated curves */
function meanEta(simulate: (noise: () => number) => MeasuredValue[]): number {
    const noise = makeNoise();
    let sum = 0;
    for (let i = 0; i < TRIALS; i++) {
        sum += variabilityOf(simulate(noise))!.eta!;
    }
    return sum / TRIALS;
}

const MakeIndices = (count: number) => Array.from({length: count}, (_, i) => i);

describe("variabilityOf", () => {
    test("has the mean, and the standard deviation divided by it", () => {
        const {count, mean, scatter, eta} = variabilityOf([{value: 1}, {value: 2}, {value: 6}])!;
        expect([count, mean]).toEqual([3, 3]);
        expect(scatter).toBeCloseTo(Math.sqrt(7) / 3);
        expect(eta).toBeUndefined();
    });

    test("one value has a mean only, and none has nothing", () => {
        expect(variabilityOf([{value: 2, error: 0.1}])).toEqual({count: 1, mean: 2, scatter: undefined, eta: undefined});
        expect(variabilityOf([])).toBeUndefined();
    });

    test("has no scatter if the mean is close to 0, or if the values can be negative", () => {
        const faint = [0.1, -0.1, 0.05].map(value => ({value, error: 0.1}));
        expect(variabilityOf(faint)!.scatter).toBeUndefined();
        expect(variabilityOf(faint)!.eta).toBeGreaterThan(0);
        const bright = [1, 2].map(value => ({value, error: 0.1}));
        expect(variabilityOf(bright)!.scatter).toBeGreaterThan(0);
        expect(variabilityOf(bright, true)!.scatter).toBeUndefined();
        // A source that changes much has a scatter, also if the scatter is larger than its mean.
        expect(variabilityOf([0.2, 0.2, 10].map(value => ({value, error: 0.01})))!.scatter).toBeGreaterThan(1);
    });

    test("η is 1 for a source that does not change, with errors of any size", () => {
        const eta = meanEta(noise => MakeIndices(12).map(i => ({value: 5 + 0.1 * (1 + i) * noise(), error: 0.1 * (1 + i)})));
        expect(eta).toBeCloseTo(1, 1);
    });

    test("η is 1 also with a large error of the calibration, which is a part of the brightness", () => {
        for (const calibration of [0.05, 0.2]) {
            const eta = meanEta(noise => MakeIndices(20).map(() => ({value: 5 * (1 + calibration * noise()) + 0.1 * noise(), error: 0.1, calibration})));
            expect(Math.abs(eta - 1)).toBeLessThan(0.03);
        }
    });

    test("η is above 1 for a source that changes by more than its errors", () => {
        // The variance of the changes is 9 times that of the noise.
        const eta = meanEta(noise => MakeIndices(20).map(() => ({value: 5 + 0.3 * noise() + 0.1 * noise(), error: 0.1})));
        expect(eta).toBeGreaterThan(9.5);
        expect(eta).toBeLessThan(10.5);
    });

    test("the times of one cube share the error of the calibration, so it does not hide their changes", () => {
        const cube = (amplitude: number) => (noise: () => number) => {
            const scale = 1 + 0.1 * noise();
            return MakeIndices(20).map(() => ({value: scale * (5 + amplitude * noise()) + 0.1 * noise(), error: 0.1, calibration: 0.1, calibratedWith: "cube"}));
        };
        expect(meanEta(cube(0))).toBeCloseTo(1, 1);
        expect(meanEta(cube(0.3))).toBeGreaterThan(9);
    });

    test("η is 1 for several cubes, each with its own error of the calibration", () => {
        const eta = meanEta(noise =>
            ["a", "b", "c", "d", "e"].flatMap(calibratedWith => {
                const scale = 1 + 0.1 * noise();
                return MakeIndices(4).map(() => ({value: 5 * scale + 0.1 * noise(), error: 0.1, calibration: 0.1, calibratedWith}));
            })
        );
        expect(Math.abs(eta - 1)).toBeLessThan(0.05);
    });

    test("is exact for a bright source with tiny errors, and leaves out values without an error", () => {
        const values: MeasuredValue[] = [1e6, 1e6 + 1e-3, 1e6 - 1e-3].map(value => ({value, error: 1e-3}));
        expect(variabilityOf(values)!.eta).toBeCloseTo(1, 5);
        expect(variabilityOf([...values, {value: 0}])!.eta).toBeCloseTo(1, 5);
    });
});
