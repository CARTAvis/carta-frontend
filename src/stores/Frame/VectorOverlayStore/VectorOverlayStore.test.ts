import {rs} from "@rstest/core";

import {equalIfBothFinite} from "utilities/math/math" with {rstest: "importActual"};

// Loading the models barrel also initializes frame stores through a circular dependency.
rs.mock("models", () => ({}));
rs.mock("services", () => ({VectorOverlayWebGLService: {Instance: {gl: null}}}));
// The utilities barrel loads the stores. Without WebGL the store makes no textures.
rs.mock("utilities", () => ({equalIfBothFinite, createTextureFromArray: rs.fn()}));

import {type CARTA} from "carta-protobuf";

import {type FrameStore} from "stores/Frame/FrameStore";
import {type PreferenceStore} from "stores/PreferenceStore/PreferenceStore";

import {VectorOverlayConfigStore} from "./VectorOverlayConfigStore";
import {VectorOverlayStore} from "./VectorOverlayStore";

function tile(values: number[]): CARTA.TileData.$Properties {
    return {x: 0, y: 0, mip: 1, width: values.length, height: 1, imageData: new Uint8Array(new Float32Array(values).buffer)};
}

function createStores() {
    const frame = {hasLinearStokes: true} as FrameStore & {vectorOverlayConfig: VectorOverlayConfigStore};
    frame.vectorOverlayConfig = new VectorOverlayConfigStore({} as PreferenceStore, frame);
    const store = new VectorOverlayStore(frame);
    return {config: frame.vectorOverlayConfig, store};
}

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
