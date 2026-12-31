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
        store.setData([tile([0.5, 3, 1])], [tile([0, 0, 0])], 1);

        expect(store.intensityRange).toEqual({min: 0.5, max: 3});
    });

    test("uses the limits that the user set, and the data for a limit left empty", () => {
        const {config, store} = createStores();
        store.setData([tile([0.5, 3, 1])], [tile([0, 0, 0])], 1);

        config.setIntensityRange(1, 2);
        expect(store.intensityRange).toEqual({min: 1, max: 2});

        config.setIntensityRange(undefined, 2);
        expect(store.intensityRange).toEqual({min: 0.5, max: 2});
    });

    test("the range follows new data after angle-only data, and the config keeps no range", () => {
        const {config, store} = createStores();

        // Angle-only data has no intensity, so its range is 0 to 0.
        store.setData([], [tile([0.1, 0.2, 0.3])], 1);
        expect(store.intensityRange).toEqual({min: 0, max: 0});

        store.setData([tile([0.5, 3, 1])], [tile([0.1, 0.2, 0.3])], 1);
        expect(store.intensityRange).toEqual({min: 0.5, max: 3});
        expect(config.intensityMin).toBeUndefined();
        expect(config.intensityMax).toBeUndefined();
    });

    test("data without vectors, such as when the threshold removes every pixel, leaves the range empty", () => {
        const {store} = createStores();

        store.setData([tile([NaN, NaN])], [tile([0.1, 0.2])], 0.5);
        expect(store.intensityRange).toEqual({min: undefined, max: undefined});

        store.addData([tile([0.5, 3])], [tile([0.1, 0.2])], 1);
        expect(store.intensityRange).toEqual({min: 0.5, max: 3});
    });
});

describe("VectorOverlayStore requests", () => {
    const parameters = {fileId: 1, stokesIntensity: 0, stokesAngle: -1, threshold: NaN};

    test("awaits the data of a new request until its first data comes", () => {
        const store = new VectorOverlayStore({} as FrameStore);
        expect(store.isAwaitingData).toBe(false);

        store.setRequested(parameters);
        expect(store.isAwaitingData).toBe(true);
        // The answer to an overlay that was cleared before the request.
        store.setDataReceived({stokesIntensity: -1, stokesAngle: -1});
        expect(store.isAwaitingData).toBe(true);
        store.setDataReceived({stokesIntensity: 0, stokesAngle: -1});
        expect(store.isAwaitingData).toBe(false);
    });

    test("awaits no data for the same request, because the backend sends none, until the overlay is cleared", () => {
        const store = new VectorOverlayStore({} as FrameStore);
        store.setRequested(parameters);
        store.setDataReceived(parameters);

        store.setRequested({...parameters});
        expect(store.isAwaitingData).toBe(false);
        store.setRequested({...parameters, stokesAngle: 0});
        expect(store.isAwaitingData).toBe(true);

        store.clearRequest();
        expect(store.isAwaitingData).toBe(false);
        store.setRequested({...parameters});
        expect(store.isAwaitingData).toBe(true);
    });
});
