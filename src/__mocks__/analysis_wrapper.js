// The tests have no workers, so the fits run in the page. The module is loaded with the first fit, because most tests do not need it.
let isLoading = false;

function load() {
    if (!isLoading) {
        isLoading = true;
        require("../carta_wasm/loadForTests.testUtils").serveWasmFromDisk();
    }
    return {...require("../carta_wasm/curve_fit"), onReady: require("../carta_wasm/module").onReady};
}

export const NUMBERS_PER_TIME = 5;
const READY = Promise.resolve();
export {READY as onReady};

export function curveValues(...values) {
    return load().curveValues(...values);
}

export function startAnalysisWorker() {
    let isTerminated = false;
    const worker = {
        postMessage: async ({id, request}) => {
            const {onReady: isLoaded, fitCurve} = load();
            await isLoaded;
            if (!isTerminated) {
                worker.onmessage({data: {id, answer: fitCurve(request)}});
            }
        },
        terminate: () => (isTerminated = true)
    };
    return worker;
}
