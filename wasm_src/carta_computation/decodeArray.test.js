const {zstdCompressSync} = require("node:zlib");
const computation = require("./build/index.js");

beforeAll(async () => {
    await computation.onReady;
});

test.each([4, 6])("decodes a closed contour with decimation factor %i", decimationFactor => {
    // A closed loop in integer coordinates. The last XY pair is outside the four-value shuffle blocks.
    const vertices = [1800, -1800, 1801, -1799, 1802, -1800, 1800, -1801, 1800, -1800];
    const deltas = vertices.map((value, index) => value - (vertices[index - 2] ?? 0));
    const unshuffled = Buffer.alloc(deltas.length * 4);
    deltas.forEach((value, index) => unshuffled.writeInt32LE(value, index * 4));

    const shuffled = Buffer.from(unshuffled);
    for (let offset = 0; offset + 16 <= unshuffled.length; offset += 16) {
        for (let byte = 0; byte < 4; byte++) {
            for (let value = 0; value < 4; value++) {
                shuffled[offset + 4 * byte + value] = unshuffled[offset + 4 * value + byte];
            }
        }
    }

    const decoded = computation.Decode(zstdCompressSync(shuffled), shuffled.length, decimationFactor);
    expect(decoded.slice(-2)).toEqual(decoded.slice(0, 2));
    expect(decoded).toEqual(Float32Array.from(vertices, value => value / decimationFactor));
});
