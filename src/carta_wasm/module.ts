/** The functions of the WebAssembly module, from the crate carta-wasm of carta-engine. An address of 0 says that a function failed. */
interface Exports {
    memory: WebAssembly.Memory;
    allocate(bytes: number): number;
    release(address: number, bytes: number): void;
    length(): number;
    tile(bytes: number, count: number, width: number, height: number, precision: number): number;
    contours(bytes: number, count: number, decodedSize: number, decimationFactor: number): number;
    triangles(coordinates: number, count: number, starts: number, lineCount: number): number;
    catalog_column(values: number, count: number, kind: number, scaling: number, min: number, max: number, alpha: number, gamma: number, from: number, to: number, pixelRatio: number, isInverted: number): void;
    whole_numbers(bytes: number, count: number, isSigned: number): number;
    boxcar(y: number, count: number, kernel: number): number;
    gaussian(y: number, count: number, kernel: number, alpha: number): number;
    hanning(y: number, count: number, kernel: number): number;
    savitzky_golay(x: number, y: number, count: number, kernel: number, order: number): number;
    binned(values: number, count: number, width: number): number;
    extremes(y: number, count: number, width: number): number;
    line_through(x: number, y: number, count: number): number;
    fit(x: number, y: number, count: number, isLorentzian: number, starts: number, components: number): number;
    curve_fit(measured: number, count: number, model: number, order: number, start: number, reference: number, starts: number, parameters: number, together: number, members: number): number;
    curve_values(times: number, count: number, model: number, order: number, start: number, reference: number, parameters: number, parameterCount: number): number;
    curve_frequencies(times: number, count: number, method: number, shortest: number, longest: number): number;
    curve_power(measured: number, count: number, method: number, first: number, step: number, from: number, to: number): number;
    curve_peaks(measured: number, count: number, method: number, first: number, step: number, power: number, frequencies: number): number;
}

type NumberArray = Uint8Array | Int32Array | Uint32Array | Float32Array | Float64Array;

let wasm: Exports;

async function load(): Promise<void> {
    const url = new URL("../../vendor/carta-wasm/carta_wasm.wasm", import.meta.url);
    // Not compileStreaming, because some servers send another content type.
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Cannot load ${response.url}: ${response.status}`);
    }
    const bytes = await response.arrayBuffer();
    const {instance} = await WebAssembly.instantiate(bytes);
    wasm = instance.exports as unknown as Exports;
}

/** Every other function fails until this has resolved. */
const READY: Promise<void> = load();

export {READY as onReady};

/** WebAssembly gives a number of 32 bits with a sign. */
function addressOf(value: number): number {
    if (!value) {
        throw new Error("WebAssembly cannot read the data");
    }
    return value >>> 0;
}

/** Runs a function with the addresses of copies of arrays. */
export function withArrays<T>(arrays: NumberArray[], run: (wasm: Exports, ...addresses: number[]) => T): T {
    const copies: {address: number; size: number}[] = [];
    try {
        for (const {byteLength: size} of arrays) {
            copies.push({address: addressOf(wasm.allocate(size)), size});
        }
        // Memory can move with each allocation, so take its buffer after the last one.
        arrays.forEach((array, i) => new Uint8Array(wasm.memory.buffer, copies[i].address, copies[i].size).set(new Uint8Array(array.buffer, array.byteOffset, array.byteLength)));
        return run(wasm, ...copies.map(({address}) => address));
    } finally {
        copies.forEach(({address, size}) => wasm.release(address, size));
    }
}

type ArrayType<T extends NumberArray> = new (buffer: ArrayBuffer, offset: number, length: number) => T;

/** Numbers in the memory of the module, until its next function runs. Without a count, these are the numbers that the last function returned. */
export function viewOf<T extends NumberArray>(type: ArrayType<T>, address: number, count: number = wasm.length()): T {
    return new type(wasm.memory.buffer as ArrayBuffer, addressOf(address), count >>> 0);
}

/** As `viewOf`, to keep */
export function copyOf<T extends NumberArray>(type: ArrayType<T>, address: number, count?: number): T {
    return viewOf(type, address, count).slice() as T;
}
