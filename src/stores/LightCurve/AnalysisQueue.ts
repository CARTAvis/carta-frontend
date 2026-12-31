import {type CurveFitAnswer, type CurveFitRequest, onReady, type PeriodAnswer, type PeriodRequest, startAnalysisWorker} from "analysis_wrapper";

type Answer = CurveFitAnswer | PeriodAnswer;

interface Job {
    id: number;
    key: string;
    request: CurveFitRequest | PeriodRequest;
    resolve: (answer: Answer | undefined) => void;
    reject: (error: Error) => void;
    onProgress?: (part: number) => void;
}

/** A fit of more times can take long, so it is stopped when nobody waits for it any more. */
const LONG_JOB = 5000;

/** Runs fits or searches of periods one after the other in a worker, so that they never block the page. */
export class AnalysisQueue {
    private static fitQueue: AnalysisQueue;
    private static periodQueue: AnalysisQueue;

    static get Fits() {
        AnalysisQueue.fitQueue ||= new AnalysisQueue();
        return AnalysisQueue.fitQueue;
    }

    /** A search can be long, so the fits do not wait for it. */
    static get Periods() {
        AnalysisQueue.periodQueue ||= new AnalysisQueue();
        return AnalysisQueue.periodQueue;
    }

    private worker: Worker | undefined;
    private running: Job | undefined;
    private waiting: Job[] = [];
    private count = 0;

    /** Returns the answer, or undefined if the job was cancelled. A new job with the same key cancels the last one. */
    run(key: string, request: CurveFitRequest): Promise<CurveFitAnswer | undefined>;
    run(key: string, request: PeriodRequest, onProgress: (part: number) => void): Promise<PeriodAnswer | undefined>;
    run(key: string, request: CurveFitRequest | PeriodRequest, onProgress?: (part: number) => void): Promise<any> {
        this.drop(key, "model" in request && request.measured.length < LONG_JOB);
        return new Promise((resolve, reject) => {
            this.waiting.push({id: ++this.count, key, request, resolve, reject, onProgress});
            this.next();
        });
    }

    cancel(key: string) {
        this.drop(key, false);
        this.next();
    }

    private drop(key: string, isRunningKept: boolean) {
        this.waiting.filter(job => job.key === key).forEach(({resolve}) => resolve(undefined));
        this.waiting = this.waiting.filter(job => job.key !== key);
        if (this.running?.key === key) {
            this.running.resolve(undefined);
            if (!isRunningKept) {
                // WebAssembly cannot be interrupted in another way.
                this.stopWorker();
            }
        }
    }

    private stopWorker() {
        this.worker?.terminate();
        this.worker = undefined;
        this.running = undefined;
    }

    private start(): Worker {
        const worker = startAnalysisWorker();
        worker.onmessage = ({data: {id, answer, error, progress}}) => {
            const {running} = this;
            if (!running || running.id !== id) {
                return;
            }
            if (progress !== undefined) {
                running.onProgress?.(progress);
                return;
            }
            this.running = undefined;
            if (answer) {
                // The page needs its own module to draw the model.
                onReady.then(() => running.resolve(answer), running.reject);
            } else {
                running.reject(new Error(error));
            }
            this.next();
        };
        worker.onerror = () => {
            const {running} = this;
            this.stopWorker();
            running?.reject(new Error("The worker for the analysis failed"));
            this.next();
        };
        return worker;
    }

    private next() {
        if (this.running || !this.waiting.length) {
            return;
        }
        this.running = this.waiting.shift()!;
        this.worker ??= this.start();
        const {id, request} = this.running;
        this.worker.postMessage({id, request});
    }
}
