import {onReady, viewOf, withArrays} from "./module";

const FLT_MAX = 3.402823466e38;

const WORKER = self as unknown as Worker;

function decompress(name: string, buffer: ArrayBuffer, tile: any) {
    const {subsetLength, width, subsetHeight, compression, nanEncodings, ...answer} = tile;
    const output = new Float32Array(buffer, 0, width * subsetHeight);
    let hasFailed = false;
    try {
        const bytes = new Uint8Array(buffer, 0, subsetLength);
        withArrays([bytes], (wasm, address) => output.set(viewOf(Float32Array, wasm.tile(address, subsetLength, width, subsetHeight, Math.floor(compression)))));
    } catch (err) {
        console.error(err);
        // The pixels are undefined, and the last item of the answer says so.
        hasFailed = true;
    }

    // Some shader compilers have trouble with NaN checks, so -FLT_MAX stands for NaN.
    let place = 0;
    let isNaNs = false;
    for (const length of nanEncodings) {
        if (isNaNs) {
            output.fill(-FLT_MAX, place, place + length);
        }
        isNaNs = !isNaNs;
        place += length;
    }
    WORKER.postMessage([name, buffer, {...answer, width, subsetHeight, subsetLength, compression}, hasFailed], [buffer]);
}

WORKER.onmessage = event => {
    const [name, data, tile] = event.data;
    if (name === "decompress" || name === "preview decompress") {
        decompress(name, data, tile);
    }
};

onReady.then(() => WORKER.postMessage(["ready"]));
