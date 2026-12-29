import {detectSources, type SourceDetectionInput} from "utilities/source_detection/source_detection";

const WORKER_CONTEXT = self as unknown as Worker;

WORKER_CONTEXT.onmessage = (event: MessageEvent<SourceDetectionInput>) => {
    WORKER_CONTEXT.postMessage(detectSources(event.data));
};
