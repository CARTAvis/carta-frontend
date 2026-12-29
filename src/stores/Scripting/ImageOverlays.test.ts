import {rs} from "@rstest/core";

import {OverlayCorner, ScaleBarLengthMode, ScaleBarUnit} from "enums";
import {AppStore, ScriptingStore} from "stores";
import {BEAM_SETTING_RULES, type FrameStore, OverlayBeamStore, OverlayScaleBarStore, SCALE_BAR_SETTING_RULES} from "stores/Frame";

import {drawnScaleBarOf} from "./ImageOverlays";

function errorOf(call: () => unknown): unknown {
    try {
        call();
    } catch (err) {
        return err;
    }
    return undefined;
}

/** An image with 10 pixels on the screen per arcsec in a panel of 520 by 300 pixels. */
function createSession(overrides: object = {}): {frame: FrameStore; store: ScriptingStore} {
    const frame = {
        frameInfo: {fileId: 7},
        hasScaleBarSupport: true,
        pixelUnitSizeArcsec: {x: 0.1, y: 0.1},
        effectiveZoomLevel: {x: devicePixelRatio, y: devicePixelRatio},
        spatialReference: null,
        renderWidth: 520,
        renderHeight: 300,
        overlayScaleBarSettings: new OverlayScaleBarStore(),
        overlayBeamSettings: new OverlayBeamStore(),
        ...overrides
    } as unknown as FrameStore;
    const appStore = {frames: [frame], imageRatio: 1} as unknown as AppStore;
    rs.spyOn(AppStore, "Instance", "get").mockReturnValue(appStore);
    return {frame, store: new ScriptingStore(appStore)};
}

afterEach(() => {
    rs.restoreAllMocks();
});

describe("setScaleBar", () => {
    test("changes all settings at once, and returns them with what is drawn", () => {
        const {frame, store} = createSession();
        const settings = {
            isVisible: true,
            lengthMode: ScaleBarLengthMode.Fixed,
            length: 1000,
            unit: ScaleBarUnit.AU,
            distance: 0.25,
            distanceUnit: "kpc" as never,
            isLabelVisible: true,
            customLabel: "",
            color: "auto-red",
            width: 3,
            fontSize: 20,
            corner: OverlayCorner.TopLeft,
            shiftX: 5,
            shiftY: 6,
            channelMapMode: "all-panels" as never
        };
        expect(Object.keys(settings).sort()).toEqual(Object.keys(SCALE_BAR_SETTING_RULES).sort());

        const state = store.setScaleBar(7, settings);

        // 1000 au at 250 pc span 4 arcsec.
        expect(state).toEqual({settings, drawn: {length: 1000, unit: "au", label: "1000 au", widthPixels: expect.closeTo(40, 6)}, hiddenReason: null});
        expect(store.getScaleBar(7)).toEqual(state);
        expect(frame.overlayScaleBarSettings.corner).toBe("top-left");
    });

    test("tells the automatic length, and why nothing is drawn", () => {
        const {frame, store} = createSession();
        expect(store.getScaleBar(7)).toMatchObject({settings: {isVisible: false, distance: null}, drawn: null, hiddenReason: "off"});
        // 20% of the 500 pixels between the paddings are 10 arcsec.
        expect(store.setScaleBar(7, {isVisible: true}).drawn).toEqual({length: 10, unit: "arcsec", label: '10"', widthPixels: expect.closeTo(100, 6)});
        expect(drawnScaleBarOf(frame)).toEqual({length: 10, unit: "arcsec", label: '10"'});
        expect(store.setScaleBar(7, {isLabelVisible: false}).drawn?.label).toBe("");
        expect(store.setScaleBar(7, {lengthMode: ScaleBarLengthMode.Fixed, length: 51})).toMatchObject({drawn: null, hiddenReason: "longer_than_panel"});
        // The user can choose a physical unit before the distance.
        frame.overlayScaleBarSettings.setUnit(ScaleBarUnit.Parsec);
        expect(store.getScaleBar(7)).toMatchObject({drawn: null, hiddenReason: "no_distance"});
        expect(drawnScaleBarOf(frame)).toBeNull();
    });

    test("removes the distance with null", () => {
        const {store} = createSession();
        store.setScaleBar(7, {distance: 140});
        expect(store.setScaleBar(7, {distance: null}).settings.distance).toBeNull();
    });

    test("refuses a value that the settings panel does not have, and changes nothing", () => {
        const {frame, store} = createSession();
        const check = (settings: unknown, parameter: string, message: string) =>
            expect(errorOf(() => store.setScaleBar(7, settings as never))).toMatchObject({reason: "invalid_settings", parameter, message: expect.stringContaining(message)});

        check({isVisible: true, width: 11}, "settings.width", "from 0.5 to 10");
        check({isVisible: true, fontSize: 5}, "settings.fontSize", "from 6 to 40");
        check({isVisible: true, length: 0}, "settings.length", "a number above 0");
        check({isVisible: true, distance: -1}, "settings.distance", "a number above 0");
        check({isVisible: true, unit: "Mpc"}, "settings.unit", "one of: mas, arcsec");
        check({isVisible: true, corner: "center"}, "settings.corner", "one of: bottom-right");
        check({isVisible: true, size: 1}, "settings.size", "There is no setting size");
        check({isVisible: true, unit: "au"}, "settings.distance", "needs the distance");
        check(undefined, "settings", "as an object");
        expect(frame.overlayScaleBarSettings.isVisible).toBe(false);
        expect(errorOf(() => store.setScaleBar(8, {}))).toMatchObject({reason: "image_not_open"});
    });

    test("does not show a scale bar on an image without a pixel size on the sky, but keeps its settings", () => {
        const {store} = createSession({hasScaleBarSupport: false});
        expect(errorOf(() => store.setScaleBar(7, {isVisible: true}))).toMatchObject({reason: "invalid_settings", parameter: "settings.isVisible"});
        expect(store.setScaleBar(7, {width: 4}).settings.width).toBe(4);
    });
});

test("setBeam changes the settings of the beam, and refuses values that the settings panel does not have", () => {
    const {frame, store} = createSession();
    const beam = frame.overlayBeamSettings;
    const settings = {isVisible: false, color: "#123456", type: "solid" as never, width: 3, corner: OverlayCorner.TopRight, shiftX: 5, shiftY: 6, channelMapMode: "all-panels" as never};
    expect(Object.keys(settings).sort()).toEqual(Object.keys(BEAM_SETTING_RULES).sort());

    store.setBeam(7, settings);

    expect(beam).toMatchObject(settings);
    expect(errorOf(() => store.setBeam(7, {width: 4, shiftX: -1}))).toMatchObject({parameter: "settings.shiftX", message: "shiftX must be a number of at least 0"});
    expect(beam.width).toBe(3);
});
