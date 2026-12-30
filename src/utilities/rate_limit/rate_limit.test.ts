import {limitRate} from "./rate_limit";

describe("limitRate", () => {
    let runs: [number, string][];
    let start: number;
    let limited: ReturnType<typeof limitRate<[string]>>;

    beforeEach(() => {
        rstest.useFakeTimers();
        runs = [];
        start = performance.now();
        limited = limitRate((name: string) => runs.push([Math.round(performance.now() - start), name]), 500);
    });

    afterEach(() => {
        rstest.useRealTimers();
    });

    const callAt = (time: number, name: string) => {
        rstest.advanceTimersByTime(time - (performance.now() - start));
        limited(name);
    };

    test("runs at a steady rate, with the newest call", () => {
        for (let time = 0; time <= 1100; time += 100) {
            callAt(time, `${time}`);
        }
        rstest.advanceTimersByTime(1000);
        expect(runs.map(([time]) => time)).toEqual([0, 500, 1000, 1500]);
        expect(runs.at(-1)![1]).toBe("1100");
    });

    test("does not run twice in a short time when a call comes after a pause", () => {
        callAt(0, "a");
        callAt(100, "b"); // runs at 500
        callAt(700, "c"); // more than 500 ms after the last call, but 200 ms after the last run
        rstest.advanceTimersByTime(1000);
        expect(runs).toEqual([
            [0, "a"],
            [500, "b"],
            [1000, "c"]
        ]);
    });

    test("does not wait longer than the interval after a run that waited", () => {
        callAt(0, "a");
        callAt(100, "b"); // runs at 500
        callAt(650, "c");
        rstest.advanceTimersByTime(1000);
        expect(runs.at(-1)).toEqual([1000, "c"]);
    });

    test("drops a call that waits, and keeps the interval", () => {
        callAt(0, "a");
        callAt(100, "b");
        limited.cancel();
        callAt(200, "c");
        rstest.advanceTimersByTime(1000);
        expect(runs).toEqual([
            [0, "a"],
            [500, "c"]
        ]);
    });
});
