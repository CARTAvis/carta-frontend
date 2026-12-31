// The tests have no workers, so the fits and the searches run in the page. The module is loaded with the first fit, because most tests do not need it.
let isLoading = false;

function load() {
    if (!isLoading) {
        isLoading = true;
        require("../carta_wasm/loadForTests.testUtils").serveWasmFromDisk();
    }
    return {...require("../carta_wasm/curve_fit"), ...require("../carta_wasm/curve_periods"), onReady: require("../carta_wasm/module").onReady};
}

export const NUMBERS_PER_TIME = 5;
export const REFERENCE_GHZ = 100;
const READY = Promise.resolve();
export {READY as onReady};

export function curveValues(...values) {
    return load().curveValues(...values);
}

export function resultOfBand(...values) {
    return load().resultOfBand(...values);
}

export function frequencyGridOf(...values) {
    try {
        return load().frequencyGridOf(...values);
    } catch {
        // The module is not loaded yet.
        return undefined;
    }
}

export function startAnalysisWorker() {
    let isTerminated = false;
    const worker = {
        postMessage: async ({id, request}) => {
            const {onReady: isLoaded, fitCurve, findPeriods} = load();
            await isLoaded;
            if (!isTerminated) {
                worker.onmessage({data: {id, answer: "model" in request ? fitCurve(request) : findPeriods(request, progress => worker.onmessage({data: {id, progress}}))}});
            }
        },
        terminate: () => (isTerminated = true)
    };
    return worker;
}
