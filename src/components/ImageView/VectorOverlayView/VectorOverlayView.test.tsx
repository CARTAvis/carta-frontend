import {rs} from "@rstest/core";

const MOCK_APP_STORE = rs.hoisted(() => ({vectorOverlayFrames: new Map()}));

// Loading the models barrel also initializes frame stores through a circular dependency.
rs.mock("models", () => ({}));
rs.mock("stores", () => ({AppStore: {Instance: MOCK_APP_STORE}}));
rs.mock("services", () => ({VectorOverlayWebGLService: {Instance: {gl: null}}}));

import {VectorOverlayViewComponent} from "./VectorOverlayView";

describe("VectorOverlayViewComponent", () => {
    test("rendering keeps the automatic intensity range out of the config", () => {
        // Angle-only data has the automatic range 0 to 0.
        const frame = {
            requiredFrameView: {},
            renderWidth: 100,
            renderHeight: 100,
            overlayStore: {padding: {top: 0, left: 0}},
            vectorOverlayConfig: {intensityMin: undefined, intensityMax: undefined},
            vectorOverlayStore: {intensityMin: 0, intensityMax: 0, intensityRange: {min: 0, max: 0}, tiles: []}
        } as any;
        MOCK_APP_STORE.vectorOverlayFrames = new Map([[frame, [frame]]]);

        new VectorOverlayViewComponent({docked: false, frame, row: 0, column: 0}).render();

        expect(frame.vectorOverlayConfig.intensityMin).toBeUndefined();
        expect(frame.vectorOverlayConfig.intensityMax).toBeUndefined();
    });
});
