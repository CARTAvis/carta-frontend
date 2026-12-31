import {fitCurve} from "./curve_fit";
import {onReady} from "./module";

const WORKER = self as unknown as Worker;

WORKER.onmessage = async event => {
    const {id, request} = event.data;
    try {
        await onReady;
        WORKER.postMessage({id, answer: fitCurve(request)});
    } catch (err) {
        console.error(err);
        WORKER.postMessage({id, error: err instanceof Error ? err.message : `${err}`});
    }
};
