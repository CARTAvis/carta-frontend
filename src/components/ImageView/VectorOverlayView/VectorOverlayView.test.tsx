import {rs} from "@rstest/core";

const MOCK_APP_STORE = rs.hoisted(() => ({vectorOverlayFrames: new Map()}));

// Loading the models barrel also initializes frame stores through a circular dependency.
rs.mock("models", () => ({}));
rs.mock("stores", () => ({AppStore: {Instance: MOCK_APP_STORE}}));
rs.mock("services", () => ({VectorOverlayWebGLService: {Instance: {gl: null}}}));

import {getVectorOverlayIntensityRange, VectorOverlayViewComponent} from "./VectorOverlayView";

function createFrame(storeRange: {intensityMin: number | undefined; intensityMax: number | undefined}, configRange = {intensityMin: undefined as number | undefined, intensityMax: undefined as number | undefined}) {
    return {
        requiredFrameView: {},
        renderWidth: 100,
        renderHeight: 100,
        overlayStore: {padding: {top: 0, left: 0}},
        vectorOverlayConfig: {...configRange},
        vectorOverlayStore: {...storeRange, tiles: []}
    } as any;
}

describe("vector overlay intensity range", () => {
    test("follows the data when the user set no limits", () => {
        const frame = createFrame({intensityMin: 0.1, intensityMax: 2});
        expect(getVectorOverlayIntensityRange(frame)).toEqual({intensityMin: 0.1, intensityMax: 2});
    });

    test("uses the limits that the user set", () => {
        const frame = createFrame({intensityMin: 0.1, intensityMax: 2}, {intensityMin: 0.5, intensityMax: 1});
        expect(getVectorOverlayIntensityRange(frame)).toEqual({intensityMin: 0.5, intensityMax: 1});
    });

    test("rendering keeps the automatic range out of the config", () => {
        const frame = createFrame({intensityMin: 0, intensityMax: 0});
        MOCK_APP_STORE.vectorOverlayFrames = new Map([[frame, [frame]]]);

        new VectorOverlayViewComponent({docked: false, frame, row: 0, column: 0}).render();

        expect(frame.vectorOverlayConfig.intensityMin).toBeUndefined();
        expect(frame.vectorOverlayConfig.intensityMax).toBeUndefined();
    });

    test("an angle-only overlay does not fix the range of a later overlay with intensity", () => {
        // An angle-only overlay has no intensity data, so its automatic range is 0 to 0.
        const frame = createFrame({intensityMin: 0, intensityMax: 0});
        MOCK_APP_STORE.vectorOverlayFrames = new Map([[frame, [frame]]]);
        new VectorOverlayViewComponent({docked: false, frame, row: 0, column: 0}).render();

        // The next overlay streams polarized intensity.
        frame.vectorOverlayStore.intensityMin = 0.1;
        frame.vectorOverlayStore.intensityMax = 2;

        expect(getVectorOverlayIntensityRange(frame)).toEqual({intensityMin: 0.1, intensityMax: 2});
    });
});
