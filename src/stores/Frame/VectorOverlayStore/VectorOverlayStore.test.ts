import {rs} from "@rstest/core";
import {type CARTA} from "carta-protobuf";
import {reaction} from "mobx";

import {VectorOverlayWebGLService} from "services";
import {type FrameStore} from "stores/Frame/FrameStore";
import {type PreferenceStore} from "stores/PreferenceStore/PreferenceStore";
import {createTextureFromArray} from "utilities";

import {VectorOverlayConfigStore} from "./VectorOverlayConfigStore";
import {VectorOverlayStore} from "./VectorOverlayStore";

// Loading the models barrel also initializes frame stores through a circular dependency.
rs.mock("models", () => ({}));
rs.mock("services", () => ({
    TILE_SIZE: 256,
    VectorOverlayWebGLService: Object.defineProperty({}, "Instance", {configurable: true, get: () => ({gl: null})})
}));
rs.mock("utilities", () => ({equalIfBothFinite: rs.requireActual("utilities/math/math").equalIfBothFinite, createTextureFromArray: rs.fn()}));

function tile(values: number[]): CARTA.TileData.$Properties {
    return {x: 0, y: 0, mip: 1, width: values.length, height: 1, imageData: new Uint8Array(new Float32Array(values).buffer)};
}

function createStores() {
    const frame = {hasLinearStokes: true} as FrameStore & {vectorOverlayConfig: VectorOverlayConfigStore};
    frame.vectorOverlayConfig = new VectorOverlayConfigStore({} as PreferenceStore, frame);
    const store = new VectorOverlayStore(frame);
    return {config: frame.vectorOverlayConfig, store};
}

test("retains only the valid vector vertices in sparse tile buffers", () => {
    const service = rs.spyOn(VectorOverlayWebGLService, "Instance", "get").mockReturnValue({gl: null} as never);
    try {
        const store = new VectorOverlayStore({} as never);
        const values = new Float32Array([1, NaN, NaN, 4]);
        const tile = {width: 2, height: 2, x: 0, y: 0, mip: 1, imageData: new Uint8Array(values.buffer)};
        store.addPart({intensityTiles: [tile], angleTiles: [], part: {isLast: true}, progress: 1});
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
        store.addPart({intensityTiles: [tile], angleTiles: [angleTile], part: {isLast: true}, progress: 1});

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
    store.addPart({intensityTiles: [{width: 2, height: 2, imageData: new Uint8Array(values.buffer)}], angleTiles: [], part: {isLast: true}, progress: 1});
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
        store.addPart({intensityTiles: [tile], angleTiles: [tile], part: {}, progress: 0.5});
        const completed = rs.fn();
        const dispose = reaction(() => store.isComplete, completed);
        try {
            store.addPart({intensityTiles: [tile], angleTiles: [tile], part: {part: 1, isLast: true}, progress: 1});
            expect(completed).toHaveBeenCalledWith(true, false, expect.anything());
            expect(store.isComplete).toBe(true);
        } finally {
            dispose();
        }
    } finally {
        service.mockRestore();
    }
});

describe("with float textures that can be read back", () => {
    // jsdom has no WebGL. addData names the texture unit through it.
    beforeAll(() => {
        (globalThis as any).WebGLRenderingContext ??= {TEXTURE0: 33984};
    });
    const textures = new Map<object, Float32Array>();
    function fakeGl(canReadFloat: boolean) {
        let attached: object | undefined;
        return {
            FRAMEBUFFER: 1,
            FRAMEBUFFER_BINDING: 2,
            FRAMEBUFFER_COMPLETE: 3,
            COLOR_ATTACHMENT0: 4,
            TEXTURE_2D: 5,
            RGBA: 6,
            FLOAT: 7,
            getExtension: rs.fn((name: string) => (canReadFloat && name === "EXT_color_buffer_float" ? {} : null)),
            getParameter: rs.fn(() => null),
            createFramebuffer: rs.fn(() => ({})),
            deleteFramebuffer: rs.fn(),
            bindFramebuffer: rs.fn(),
            framebufferTexture2D: rs.fn((_target: number, _attachment: number, _textarget: number, texture: object) => {
                attached = texture;
            }),
            checkFramebufferStatus: rs.fn(() => 3),
            readPixels: rs.fn((_x: number, _y: number, width: number, height: number, _format: number, _type: number, destination: Float32Array) => destination.set(textures.get(attached!)!.subarray(0, width * height * 4))),
            deleteTexture: rs.fn()
        };
    }
    beforeEach(() => {
        textures.clear();
        // As createTextureFromArray, pad the vertices to a square texture.
        rs.mocked(createTextureFromArray).mockImplementation((_gl, data) => {
            const width = Math.ceil(Math.sqrt(data.length / 4));
            const padded = new Float32Array(width * Math.ceil(data.length / 4 / width) * 4);
            padded.set(data);
            // A class instance, as a WebGLTexture is, so that MobX keeps it as it is.
            const texture = new (class FakeTexture {})();
            textures.set(texture, padded);
            return texture;
        });
    });

    test("keeps the vertices only on the GPU, and reads them back for an export", () => {
        const service = rs.spyOn(VectorOverlayWebGLService, "Instance", "get").mockReturnValue({gl: fakeGl(true)} as never);
        try {
            const store = new VectorOverlayStore({} as never);
            const intensity = new Float32Array([1, 2, 3, NaN, 5, 6]);
            const angle = new Float32Array([7, 8, 9, 10, 11, 12]);
            const tile = {width: 3, height: 2, x: 0, y: 0, mip: 1, imageData: new Uint8Array(intensity.buffer)};
            store.addPart({intensityTiles: [tile], angleTiles: [{...tile, imageData: new Uint8Array(angle.buffer)}], part: {isLast: true}, progress: 1});

            const [stored] = store.tiles;
            expect([stored.vertexData, stored.sourceIntensityData, stored.sourceAngleData]).toEqual([undefined, undefined, undefined]);
            expect(Array.from(store.getExportVertexData(stored))).toEqual([0, 0, 1, 7, 1, 0, 2, 8, 2, 0, 3, 9, 1, 1, 5, 11, 2, 1, 6, 12]);
        } finally {
            service.mockRestore();
        }
    });

    // The export then fails with a message, instead of leaving out the vectors.
    test("fails to read the vertices back when the texture cannot be read", () => {
        const gl = fakeGl(true);
        gl.checkFramebufferStatus.mockReturnValue(0);
        const service = rs.spyOn(VectorOverlayWebGLService, "Instance", "get").mockReturnValue({gl} as never);
        try {
            const store = new VectorOverlayStore({} as never);
            const values = new Float32Array([1, 2]);
            const tile = {width: 2, height: 1, x: 0, y: 0, mip: 1, imageData: new Uint8Array(values.buffer)};
            store.addPart({intensityTiles: [tile], angleTiles: [{...tile}], part: {isLast: true}, progress: 1});

            expect(() => store.getExportVertexData(store.tiles[0])).toThrow("Could not read the vector overlay back from the GPU");
            expect(gl.bindFramebuffer).toHaveBeenLastCalledWith(gl.FRAMEBUFFER, null);
            expect(gl.deleteFramebuffer).toHaveBeenCalledOnce();
        } finally {
            service.mockRestore();
        }
    });

    test("keeps the vertices on the CPU when float textures cannot be read", () => {
        const service = rs.spyOn(VectorOverlayWebGLService, "Instance", "get").mockReturnValue({gl: fakeGl(false)} as never);
        try {
            const store = new VectorOverlayStore({} as never);
            const values = new Float32Array([1, NaN, NaN, 4]);
            const tile = {width: 2, height: 2, x: 0, y: 0, mip: 1, imageData: new Uint8Array(values.buffer)};
            store.addPart({intensityTiles: [tile], angleTiles: [], part: {isLast: true}, progress: 1});
            expect(store.tiles[0].vertexData).toEqual(new Float32Array([0, 0, 1, 0, 1, 1, 4, 0]));
            expect(store.getExportVertexData(store.tiles[0])).toBe(store.tiles[0].vertexData);
        } finally {
            service.mockRestore();
        }
    });
});

describe("VectorOverlayStore intensity range", () => {
    test("follows the data when the user set no limits", () => {
        const {store} = createStores();
        store.addPart({intensityTiles: [tile([0.5, 3, 1])], angleTiles: [tile([0, 0, 0])], part: {isLast: true}});

        expect(store.intensityRange).toEqual({min: 0.5, max: 3});
    });

    test("uses the limits that the user set, and the data for a limit left empty", () => {
        const {config, store} = createStores();
        store.addPart({intensityTiles: [tile([0.5, 3, 1])], angleTiles: [tile([0, 0, 0])], part: {isLast: true}});

        config.setIntensityRange(1, 2);
        expect(store.intensityRange).toEqual({min: 1, max: 2});

        config.setIntensityRange(undefined, 2);
        expect(store.intensityRange).toEqual({min: 0.5, max: 2});
    });

    test("the range follows new data after angle-only data, and the config keeps no range", () => {
        const {config, store} = createStores();

        // Angle-only data has no intensity, so its range is 0 to 0.
        store.addPart({intensityTiles: [], angleTiles: [tile([0.1, 0.2, 0.3])], part: {isLast: true}});
        expect(store.intensityRange).toEqual({min: 0, max: 0});

        store.addPart({intensityTiles: [tile([0.5, 3, 1])], angleTiles: [tile([0.1, 0.2, 0.3])], part: {isLast: true}});
        expect(store.intensityRange).toEqual({min: 0.5, max: 3});
        expect(config.intensityMin).toBeUndefined();
        expect(config.intensityMax).toBeUndefined();
    });

    test("data without vectors, such as when the threshold removes every pixel, leaves the range empty", () => {
        const {store} = createStores();

        store.addPart({intensityTiles: [tile([NaN, NaN])], angleTiles: [tile([0.1, 0.2])], part: {}, progress: 0.5});
        expect(store.intensityRange).toEqual({min: undefined, max: undefined});

        store.addPart({intensityTiles: [tile([0.5, 3])], angleTiles: [tile([0.1, 0.2])], part: {part: 1, isLast: true}});
        expect(store.intensityRange).toEqual({min: 0.5, max: 3});
    });
});

describe("VectorOverlayStore parts", () => {
    const send = (store: VectorOverlayStore, channel: number, part: number, more: CARTA.PartOfResult.$Properties = {}) =>
        store.addPart({intensityTiles: [tile([1])], angleTiles: [tile([0])], part: {plane: {fileId: 1, channel}, part, ...more}, progress: 1});

    test("adds the parts of a plane, and starts anew with the first part of the next plane", () => {
        const {store} = createStores();
        send(store, 0, 0);
        send(store, 0, 1);
        expect([store.tiles.length, store.isComplete]).toEqual([2, false]);
        send(store, 1, 0);
        expect(store.tiles).toHaveLength(1);
        // A late part of the last plane does not mix with the new one.
        send(store, 0, 2);
        expect(store.tiles).toHaveLength(1);
        send(store, 1, 1, {isLast: true, outcome: {}});
        expect([store.tiles.length, store.isComplete]).toEqual([2, true]);
    });

    test("removes all parts after a failure, and waits for nothing", () => {
        const {store} = createStores();
        send(store, 0, 0);
        send(store, 0, 1, {isLast: true, outcome: {code: 6}});
        expect([store.tiles.length, store.isComplete]).toEqual([0, true]);
    });
});
