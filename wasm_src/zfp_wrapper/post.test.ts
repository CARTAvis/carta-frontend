import {rs} from "@rstest/core";

const PAGE_SIZE = 65536;

/** Loads post.ts on a memory that is as large as the first buffers need, so that the next allocation grows it. */
const loadPostModule = () => {
    const memory = new WebAssembly.Memory({initial: Math.ceil(5e6 / PAGE_SIZE) + 1});
    let nextPointer = 8;
    const module: any = {
        HEAPU8: new Uint8Array(memory.buffer),
        _free: rs.fn(),
        _malloc: (size: number) => {
            const pointer = nextPointer;
            nextPointer += Math.ceil(size / 8) * 8;
            const missingBytes = nextPointer - memory.buffer.byteLength;
            if (missingBytes > 0) {
                memory.grow(Math.ceil(missingBytes / PAGE_SIZE));
                module.HEAPU8 = new Uint8Array(memory.buffer);
            }
            return pointer;
        },
        // Writes the first compressed byte to every pixel
        cwrap: () => (_precision: number, dataPointer: number, nx: number, ny: number, compressedPointer: number) => {
            new Float32Array(memory.buffer, dataPointer, nx * ny).fill(module.HEAPU8[compressedPointer]);
        }
    };
    Object.assign(globalThis, {Module: module, addOnPostRun: (callback: () => void) => callback()});
    rs.spyOn(globalThis, "postMessage").mockImplementation(() => {});
    rs.resetModules();
    require("./post");
    return module;
};

afterEach(() => {
    self.onmessage = null;
    rs.restoreAllMocks();
});

test("decompresses a tile after a larger tile grows the memory", () => {
    const module = loadPostModule();

    const large = module.zfpDecompressUint8WASM(new Uint8Array([7]), 1, 2000, 1000, 11);
    expect([large.length, large[0], large[large.length - 1]]).toEqual([2_000_000, 7, 7]);
    expect(module._free).toHaveBeenCalledWith(8);

    const small = module.zfpDecompressUint8WASM(new Uint8Array([9]), 1, 2, 2, 11);
    expect(Array.from(small)).toEqual([9, 9, 9, 9]);
});

test.each(["decompress", "preview decompress"])("gives back the quality of a tile and which connection it belongs to (%s)", eventName => {
    loadPostModule();
    const eventArgs = {width: 1, subsetHeight: 1, subsetLength: 1, compression: 11, nanEncodings: [], tileCoordinate: 5, connectionNumber: 3};

    self.onmessage?.({data: [eventName, new Uint8Array([7, 0, 0, 0]).buffer, eventArgs]} as MessageEvent);

    expect(postMessage).toHaveBeenLastCalledWith([eventName, expect.any(ArrayBuffer), expect.objectContaining({tileCoordinate: 5, connectionNumber: 3, compression: 11}), false], expect.anything());
});

test("says that a tile could not be read, and reads the next one", () => {
    const module = loadPostModule();
    rs.spyOn(console, "error").mockImplementation(() => {});
    const eventArgs = {width: 1, subsetHeight: 1, subsetLength: 1, compression: 11, nanEncodings: [], tileCoordinate: 5, connectionNumber: 3};
    const send = () => self.onmessage?.({data: ["decompress", new Uint8Array([7, 0, 0, 0]).buffer, eventArgs]} as MessageEvent);

    const decompress = module.zfpDecompressUint8WASM;
    module.zfpDecompressUint8WASM = () => {
        throw new Error("ZFP cannot read the data");
    };
    send();
    expect(postMessage).toHaveBeenLastCalledWith(["decompress", expect.any(ArrayBuffer), expect.objectContaining({tileCoordinate: 5}), true], expect.anything());

    module.zfpDecompressUint8WASM = decompress;
    send();
    expect(postMessage).toHaveBeenLastCalledWith(["decompress", expect.any(ArrayBuffer), expect.objectContaining({tileCoordinate: 5}), false], expect.anything());
});
