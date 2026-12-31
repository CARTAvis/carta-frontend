import {type CurveFitRequest, fitCurve} from "./curve_fit";
import {findPeriods, type PeriodRequest} from "./curve_periods";
import {onReady} from "./module";

const WORKER = self as unknown as Worker;

/** A search of periods has no model. */
function isFit(request: CurveFitRequest | PeriodRequest): request is CurveFitRequest {
    return "model" in request;
}

WORKER.onmessage = async event => {
    const {id, request}: {id: number; request: CurveFitRequest | PeriodRequest} = event.data;
    try {
        await onReady;
        if (isFit(request)) {
            WORKER.postMessage({id, answer: fitCurve(request)});
        } else {
            const answer = findPeriods(request, progress => WORKER.postMessage({id, progress}));
            WORKER.postMessage({id, answer}, "refusal" in answer ? [] : [answer.power.buffer]);
        }
    } catch (err) {
        console.error(err);
        WORKER.postMessage({id, error: err instanceof Error ? err.message : `${err}`});
    }
};
