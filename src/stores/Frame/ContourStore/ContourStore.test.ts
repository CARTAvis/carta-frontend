import {rs} from "@rstest/core";
import * as CARTACompute from "carta_computation";

import {ContourWebGLService} from "services";

import {ContourStore, getContourSourceVertices} from "./ContourStore";

rs.mock("services", () => ({ContourWebGLService: Object.defineProperty({}, "Instance", {configurable: true, get: () => ({gl: null})})}));
rs.mock("models", () => ({}));
rs.mock("utilities", () => ({GL2: {ARRAY_BUFFER: 34962, STATIC_DRAW: 35044}}));

/**
 * Lays out vertex data as generateVertexData in carta-drawing of carta-engine does: each polyline of two or
 * more vertices writes every vertex twice, as four floats each, between half-vertex joins. The
 * normals and lengths are left as -1, as only the positions matter here.
 */
function layOutVertexData(sourceVertices: Float32Array, indexOffsets: Int32Array): Float32Array {
    const numVertices = sourceVertices.length / 2;
    const data = new Float32Array((numVertices + indexOffsets.length - 1) * 8).fill(-1);
    let dst = 0;
    for (let line = 0; line < indexOffsets.length; line++) {
        const start = indexOffsets[line] / 2;
        const end = line < indexOffsets.length - 1 ? indexOffsets[line + 1] / 2 : numVertices;
        if (end - start < 2) continue;
        if (line > 0) dst += 4;
        for (let vertex = start; vertex < end; vertex++, dst += 8) {
            data.set([sourceVertices[vertex * 2], sourceVertices[vertex * 2 + 1]], dst);
            data.set([sourceVertices[vertex * 2], sourceVertices[vertex * 2 + 1]], dst + 4);
        }
        if (line < indexOffsets.length - 1) dst += 4;
    }
    return data;
}

/** A WebGL context that keeps the data of its buffers, and reads it back. */
function fakeGl() {
    const buffers = new Map<object, Float32Array>();
    let bound: object | undefined;
    return {
        buffers,
        createBuffer: rs.fn(() => ({})),
        deleteBuffer: rs.fn((buffer: object) => buffers.delete(buffer)),
        bindBuffer: rs.fn((_target: number, buffer: object) => {
            bound = buffer;
        }),
        bufferData: rs.fn((_target: number, data: Float32Array) => buffers.set(bound!, data.slice())),
        getBufferSubData: rs.fn((_target: number, offset: number, destination: Float32Array) => destination.set(buffers.get(bound!)!.subarray(offset / 4, offset / 4 + destination.length)))
    };
}

describe("getContourSourceVertices", () => {
    test("reads the vertices of each polyline back from the vertex data", () => {
        // Three vertices, one vertex that generateVertexData skips, then two vertices.
        const vertices = new Float32Array([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
        const indexOffsets = new Int32Array([0, 6, 8]);

        const result = getContourSourceVertices(layOutVertexData(vertices, indexOffsets), indexOffsets, 6);

        expect(Array.from(result.subarray(0, 6))).toEqual([1, 2, 3, 4, 5, 6]);
        expect(result.subarray(6, 8).every(Number.isNaN)).toBe(true);
        expect(Array.from(result.subarray(8))).toEqual([9, 10, 11, 12]);
    });

    test("reads a single polyline", () => {
        const vertices = new Float32Array([0.5, 1.5, 2.5, 3.5, 4.5, 5.5, 0.5, 1.5]);
        const indexOffsets = new Int32Array([0]);

        expect(getContourSourceVertices(layOutVertexData(vertices, indexOffsets), indexOffsets, 4)).toEqual(vertices);
    });
});

describe("ContourStore", () => {
    let generate: ReturnType<typeof rs.mocked<typeof CARTACompute.GenerateVertexData>>;
    beforeEach(() => {
        generate = rs.mocked(CARTACompute.GenerateVertexData).mockImplementation(layOutVertexData);
    });
    afterEach(() => {
        generate.mockReset();
    });

    test("keeps the contour vertices only on the GPU, and reads them back for an export", () => {
        const gl = fakeGl();
        const service = rs.spyOn(ContourWebGLService, "Instance", "get").mockReturnValue({gl} as never);
        try {
            const store = new ContourStore();
            const first = new Float32Array([1, 2, 3, 4, 5, 6]);
            const second = new Float32Array([7, 8, 9, 10]);
            store.addPart({level: 1, indexOffsets: new Int32Array([0]), coordinates: first}, {}, 0.5);
            store.addPart({level: 1, indexOffsets: new Int32Array([0]), coordinates: second}, {part: 1, isLast: true}, 1);
            // The store does not hold on to the arrays it was given.
            first.fill(0);
            second.fill(0);

            const chunks = store.getExportChunks();

            expect(chunks.map(chunk => Array.from(chunk.vertices))).toEqual([
                [1, 2, 3, 4, 5, 6],
                [7, 8, 9, 10]
            ]);
            expect(chunks.map(chunk => Array.from(chunk.indexOffsets))).toEqual([[0], [0]]);
            expect(store.hasValidData).toBe(true);
            // Each source vertex is drawn as two generated vertices.
            expect(store.numGeneratedVertices).toEqual([6, 4]);
        } finally {
            service.mockRestore();
        }
    });

    test("has no export data after the data is cleared", () => {
        const gl = fakeGl();
        const service = rs.spyOn(ContourWebGLService, "Instance", "get").mockReturnValue({gl} as never);
        try {
            const store = new ContourStore();
            store.addPart({level: 1, indexOffsets: new Int32Array([0]), coordinates: new Float32Array([1, 2, 3, 4])}, {isLast: true}, 1);
            store.clearData();
            expect(store.hasValidData).toBe(false);
            expect(store.getExportChunks()).toEqual([]);
            expect(gl.buffers.size).toBe(0);
        } finally {
            service.mockRestore();
        }
    });

    test("keeps the vertices on the CPU when there is no WebGL context", () => {
        const store = new ContourStore();
        const vertices = new Float32Array([1, 2, 3, 4]);
        store.addPart({level: 1, indexOffsets: new Int32Array([0]), coordinates: vertices}, {isLast: true}, 1);
        expect(store.getExportChunks()).toEqual([{vertices, indexOffsets: new Int32Array([0])}]);
    });
});
