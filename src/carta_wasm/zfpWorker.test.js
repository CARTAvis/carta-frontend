import {serveWasmFromDisk} from "./loadForTests.testUtils";

/** 8 x 4 pixels, which are 0, 0.25, 0.5 and so on */
const TILE = Uint8Array.from([5, 109, 81, 196, 4, 0, 0, 0, 0, 0, 0, 0, 64, 65, 91, 4, 49, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
const PIXELS = Array.from({length: 32}, (_, i) => i / 4);

let answers;

beforeEach(() => {
    rs.resetModules();
    answers = [];
    rs.spyOn(globalThis, "postMessage").mockImplementation((message, transfer) => answers.push({message, transfer}));
    rs.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
    self.onmessage = null;
    rs.restoreAllMocks();
});

function send(change = {}, name = "decompress") {
    const tile = {width: 8, subsetHeight: 4, subsetLength: TILE.length, compression: 24, nanEncodings: [32], tileCoordinate: 5, connectionNumber: 3, requestId: 9, fileId: 1, channel: 2, stokes: 0, layer: 4, ...change};
    const buffer = new ArrayBuffer(Math.max(tile.width * tile.subsetHeight * 4, TILE.length));
    new Uint8Array(buffer).set(TILE);
    const expected = {...tile};
    delete expected.nanEncodings;
    return {buffer, expected, done: self.onmessage({data: [name, buffer, tile]})};
}

function pixelsOf({message}) {
    return Array.from(new Float32Array(message[1], 0, 32));
}

test.each(["decompress", "preview decompress"])("gives the pixels in the same buffer, and all that the page needs to know the tile (%s)", async name => {
    serveWasmFromDisk();
    require("./zfpWorker");
    await rs.waitFor(() => expect(answers.map(({message}) => message)).toEqual([["ready"]]));

    const {buffer, expected, done} = send({nanEncodings: [0, 2, 28, 1, 1]}, name);
    await done;
    expect(answers[1].message).toEqual([name, buffer, expected, false]);
    expect(answers[1].message[1]).toBe(buffer);
    expect(answers[1].transfer).toEqual([buffer]);
    const nan = new Float32Array([-3.402823466e38])[0];
    expect(pixelsOf(answers[1])).toEqual([nan, nan, ...PIXELS.slice(2, 30), nan, PIXELS[31]]);
});

test("reads a tile after one of no size, one without values and a damaged one that needs more memory", async () => {
    serveWasmFromDisk();
    require("./zfpWorker");
    const tiles = [send({width: 0}), send({subsetLength: 0, nanEncodings: [0, 32]}), send({width: 3000, subsetHeight: 2000, nanEncodings: [6e6]}), send()];
    await Promise.all(tiles.map(({done}) => done));
    const messages = answers.filter(({message}) => message[0] !== "ready");
    // In the order of the requests, although the module had not loaded yet
    expect(messages.map(({message}) => message[2].width)).toEqual([0, 8, 3000, 8]);
    expect(messages.map(({message}) => message[3])).toEqual([true, false, true, false]);
    expect(new Set(pixelsOf(messages[1])).size).toBe(1);
    expect(pixelsOf(messages[3])).toEqual(PIXELS);
});

test("says that every tile failed if the module cannot load", async () => {
    globalThis.fetch = async () => ({ok: false, status: 404, url: "carta_wasm.wasm"});
    require("./zfpWorker");
    await send().done;
    expect(answers.length).toBe(1);
    expect(answers[0].message[3]).toBe(true);
    expect(console.error).toHaveBeenCalledWith(new Error("Cannot load carta_wasm.wasm: 404"));
});
