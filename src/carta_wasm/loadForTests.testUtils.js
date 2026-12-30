import {readFile} from "node:fs/promises";
import {resolve} from "node:path";

/** Lets a test load the WebAssembly module from the disk. Call it before the import. */
export function serveWasmFromDisk() {
    globalThis.fetch = async () => {
        const bytes = await readFile(resolve("vendor/carta-wasm/carta_wasm.wasm"));
        return {ok: true, arrayBuffer: async () => bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength)};
    };
}
