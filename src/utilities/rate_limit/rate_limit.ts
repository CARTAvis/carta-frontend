/** A function that {@link limitRate} made. */
export interface RateLimited<Args extends unknown[]> {
    (...args: Args): void;
    /** Drops the call that waits. */
    cancel: () => void;
}

/**
 * Limits how often a function runs. A call runs at once if the last run is at least `interval` ago. Otherwise the
 * newest call waits until then.
 *
 * The throttle of lodash counts from the last call instead. A call after a pause then runs right after a run that had
 * to wait, and other calls wait longer than the interval.
 *
 * @param interval - the shortest time between two runs, in milliseconds
 */
export function limitRate<Args extends unknown[]>(run: (...args: Args) => void, interval: number): RateLimited<Args> {
    let lastRun = -Infinity;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let newestArgs: Args;

    const runNow = () => {
        timer = undefined;
        lastRun = performance.now();
        run(...newestArgs);
    };
    const limited = (...args: Args) => {
        newestArgs = args;
        if (timer !== undefined) {
            return;
        }
        const wait = lastRun + interval - performance.now();
        if (wait <= 0) {
            runNow();
        } else {
            timer = setTimeout(runNow, wait);
        }
    };
    const cancel = () => {
        clearTimeout(timer);
        timer = undefined;
    };
    return Object.assign(limited, {cancel});
}
