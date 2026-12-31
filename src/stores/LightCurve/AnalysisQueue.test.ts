import {rs} from "@rstest/core";
import * as Analysis from "analysis_wrapper";

import {AnalysisQueue} from "./AnalysisQueue";

const MakeRequest = (count = 10) => ({model: "constant" as const, degree: 2, measured: new Float64Array(5 * count), starts: []});
const ANSWER = {refusal: "degree" as const};

describe("AnalysisQueue", () => {
    let workers: {postMessage: ReturnType<typeof rs.fn>; terminate: ReturnType<typeof rs.fn>; onmessage: (event: unknown) => void; onerror: () => void}[];

    beforeEach(() => {
        workers = [];
        rs.spyOn(Analysis, "startAnalysisWorker").mockImplementation(() => {
            workers.push({postMessage: rs.fn(), terminate: rs.fn(), onmessage: () => {}, onerror: () => {}});
            return workers.at(-1) as any;
        });
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    const sentTo = (worker: number) => workers[worker].postMessage.mock.calls.map(([message]) => (message as any).id);
    const answer = (worker: number, id: number) => workers[worker].onmessage({data: {id, answer: ANSWER}});

    test("runs one fit after the other, and only the last one of each key", async () => {
        const queue = new AnalysisQueue();
        const [first, second, third] = [queue.run("a", MakeRequest()), queue.run("b", MakeRequest()), queue.run("b", MakeRequest())];
        expect(sentTo(0)).toEqual([1]);
        await expect(second).resolves.toBeUndefined();
        answer(0, 1);
        await expect(first).resolves.toBe(ANSWER);
        expect(sentTo(0)).toEqual([1, 3]);
        answer(0, 3);
        await expect(third).resolves.toBe(ANSWER);
        expect(workers).toHaveLength(1);
    });

    test("tells how far a search is, and stops its worker when another one replaces it", async () => {
        const queue = new AnalysisQueue();
        const parts: number[] = [];
        const request = {measured: new Float64Array(50), terms: 1};
        const first = queue.run("a", request, part => parts.push(part));
        workers[0].onmessage({data: {id: 1, progress: 0.5}});
        const second = queue.run("a", request, part => parts.push(part));
        await expect(first).resolves.toBeUndefined();
        expect(workers[0].terminate).toHaveBeenCalled();
        workers[0].onmessage({data: {id: 1, progress: 0.7}});
        workers[1].onmessage({data: {id: 2, progress: 0.1}});
        expect(parts).toEqual([0.5, 0.1]);
        workers[1].onmessage({data: {id: 2, answer: {refusal: "range"}}});
        await expect(second).resolves.toEqual({refusal: "range"});
    });

    test("stops the worker of a cancelled fit, and goes on with a new one", async () => {
        const queue = new AnalysisQueue();
        const [first, second] = [queue.run("a", MakeRequest()), queue.run("b", MakeRequest())];
        queue.cancel("a");
        await expect(first).resolves.toBeUndefined();
        expect(workers[0].terminate).toHaveBeenCalled();
        expect(sentTo(1)).toEqual([2]);
        // A late message of the old worker
        answer(0, 1);
        answer(1, 2);
        await expect(second).resolves.toBe(ANSWER);
    });

    test("a long fit is stopped when there are new points, and a short one is not", async () => {
        const queue = new AnalysisQueue();
        queue.run("a", MakeRequest());
        queue.run("a", MakeRequest());
        expect(workers).toHaveLength(1);
        expect(sentTo(0)).toEqual([1]);
        answer(0, 1);
        expect(sentTo(0)).toEqual([1, 2]);
        answer(0, 2);
        queue.run("a", MakeRequest(1e5));
        queue.run("a", MakeRequest(1e5));
        expect(workers[0].terminate).toHaveBeenCalled();
        expect(sentTo(1)).toEqual([4]);
    });

    test("tells the error of a fit, and goes on after a worker that failed", async () => {
        const queue = new AnalysisQueue();
        const [first, second, third] = [queue.run("a", MakeRequest()), queue.run("b", MakeRequest()), queue.run("c", MakeRequest())];
        workers[0].onmessage({data: {id: 1, error: "No memory"}});
        await expect(first).rejects.toThrow("No memory");
        workers[0].onerror();
        await expect(second).rejects.toThrow("failed");
        answer(1, 3);
        await expect(third).resolves.toBe(ANSWER);
    });
});
