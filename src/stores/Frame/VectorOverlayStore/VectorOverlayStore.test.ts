import {rs} from "@rstest/core";
import {reaction} from "mobx";

import {VectorOverlayWebGLService} from "services";

import {VectorOverlayStore} from "./VectorOverlayStore";

rs.mock("services", () => ({
    TILE_SIZE: 256,
    VectorOverlayWebGLService: Object.defineProperty({}, "Instance", {configurable: true, get: () => ({gl: null})})
}));
rs.mock("utilities", () => ({equalIfBothFinite: rs.requireActual("utilities/math/math").equalIfBothFinite, createTextureFromArray: rs.fn()}));

test("retains only the valid vector vertices in sparse tile buffers", () => {
    const service = rs.spyOn(VectorOverlayWebGLService, "Instance", "get").mockReturnValue({gl: null} as never);
    try {
        const store = new VectorOverlayStore({} as never);
        const values = new Float32Array([1, NaN, NaN, 4]);
        const tile = {width: 2, height: 2, x: 0, y: 0, mip: 1, imageData: new Uint8Array(values.buffer)};
        store.addData([tile], [], 1);
        expect(store.tiles).toHaveLength(1);
        expect(store.tiles[0].numVertices).toBe(2);
        expect(store.tiles[0].vertexData).toEqual(new Float32Array([0, 0, 1, 0, 1, 1, 4, 0]));
        expect(store.tiles[0].vertexData!.buffer.byteLength).toBe(2 * 4 * Float32Array.BYTES_PER_ELEMENT);
        expect(store.getExportVertexData(store.tiles[0])).toBe(store.tiles[0].vertexData);
        expect(store.intensityMin).toBe(1);
        expect(store.intensityMax).toBe(4);
    } finally {
        service.mockRestore();
    }
});

test("retains dense source planes and rebuilds interleaved export points on demand", () => {
    const service = rs.spyOn(VectorOverlayWebGLService, "Instance", "get").mockReturnValue({gl: null} as never);
    try {
        const store = new VectorOverlayStore({} as never);
        const intensity = new Float32Array([1, 2, 3, 4]);
        const angle = new Float32Array([5, 6, 7, 8]);
        const tile = {width: 2, height: 2, x: 1, y: 2, mip: 3, imageData: new Uint8Array(intensity.buffer)};
        const angleTile = {...tile, imageData: new Uint8Array(angle.buffer)};
        store.addData([tile], [angleTile], 1);

        expect(store.tiles[0].vertexData).toBeUndefined();
        expect(store.tiles[0].sourceIntensityData).toEqual(intensity);
        expect(store.getExportVertexData(store.tiles[0])).toEqual(new Float32Array([769, 1537, 1, 5, 772, 1537, 2, 6, 769, 1540, 3, 7, 772, 1540, 4, 8]));
    } finally {
        service.mockRestore();
    }
});

test("a dense intensity-only tile keeps at most two floats per pixel", () => {
    const store = new VectorOverlayStore({} as never);
    const values = new Float32Array([1, 2, 3, 4]);
    store.addData([{width: 2, height: 2, imageData: new Uint8Array(values.buffer)}], [], 1);
    const tile = store.tiles[0];
    const bytes = (tile.vertexData?.byteLength ?? 0) + (tile.sourceIntensityData?.byteLength ?? 0) + (tile.sourceAngleData?.byteLength ?? 0);
    expect(bytes).toBeLessThanOrEqual(2 * values.byteLength);
    expect(store.getExportVertexData(tile)).toEqual(new Float32Array([0, 0, 1, 0, 1, 0, 2, 0, 0, 1, 3, 0, 1, 1, 4, 0]));
});

test("tells observers when a streamed overlay completes", async () => {
    const service = rs.spyOn(VectorOverlayWebGLService, "Instance", "get").mockReturnValue({gl: null} as never);
    try {
        const store = new VectorOverlayStore({} as never);
        expect(store.isComplete).toBe(false);
        const values = new Float32Array([1, 2, 3, 4]);
        const tile = {width: 2, height: 2, x: 0, y: 0, mip: 1, imageData: new Uint8Array(values.buffer)};
        store.setData([tile], [tile], 0.5);
        const completed = rs.fn();
        const dispose = reaction(() => store.isComplete, completed);
        try {
            store.addData([tile], [tile], 1);
            expect(completed).toHaveBeenCalledWith(true, false, expect.anything());
            expect(store.isComplete).toBe(true);
        } finally {
            dispose();
        }
    } finally {
        service.mockRestore();
    }
});
