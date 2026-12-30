import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";

import {ConnectionStatus} from "enums";
import {AppStore, OVERLAY_SETTING_RULES, OVERLAY_TEXT_RULES, ScriptingStore} from "stores";
import {CompassAnnotationStore, type FrameStore, PointAnnotationStore, RegionStore, regionStyleRulesOf, RulerAnnotationStore, TextAnnotationStore, VectorAnnotationStore} from "stores/Frame";
import {type SettingRule} from "utilities/settings/settingRules";

import RegionType = CARTA.RegionType;
import Shape = CARTA.PointAnnotationShape;

function errorOf(call: () => unknown): unknown {
    try {
        call();
    } catch (err) {
        return err;
    }
    return undefined;
}

/** A valid value of a setting that is not `current`. */
function anotherValueOf(rule: SettingRule, current: unknown): unknown {
    switch (rule.kind) {
        case "switch":
            return !current;
        case "color":
            return "#123456";
        case "text":
            return `${current}!`;
        case "font":
            return current === 1 ? 2 : 1;
        case "choice":
            return rule.choices.find(choice => choice !== current);
        case "offset":
            return {x: rule.min, y: rule.max};
        case "number":
            return current === rule.min ? rule.min + 1 : rule.min;
    }
}

describe("setWcsOverlay", () => {
    const {overlaySettings} = AppStore.Instance;
    const store = new ScriptingStore({overlaySettings} as unknown as AppStore);
    const read = (section: string, key: string) => (overlaySettings as any)[section][key];

    test("sets every setting that has a rule, in one call", () => {
        const settings: Record<string, Record<string, unknown>> = {};
        for (const rules of [OVERLAY_SETTING_RULES, OVERLAY_TEXT_RULES]) {
            for (const [section, sectionRules] of Object.entries<Record<string, SettingRule>>(rules)) {
                for (const [key, rule] of Object.entries(sectionRules).filter(([name]) => name !== "system")) {
                    settings[section] = {...settings[section], [key]: anotherValueOf(rule, read(section, key))};
                }
            }
        }
        store.setWcsOverlay(settings);
        const now = Object.fromEntries(Object.entries(settings).map(([section, values]) => [section, Object.fromEntries(Object.keys(values).map(key => [key, read(section, key)]))]));
        expect(now).toEqual(settings);
    });

    test("names the setting that is refused, and changes nothing then", () => {
        store.setWcsOverlay({title: {fontSize: 20}, border: {width: 2}});
        const check = (settings: unknown, parameter: string, message: string) => expect(errorOf(() => store.setWcsOverlay(settings as never))).toMatchObject({reason: "invalid_settings", parameter, message});
        check({title: {fontSize: 30}, border: {width: 31}}, "settings.border.width", "width must be a number from 0.5 to 30");
        check({global: {tolerance: 0}}, "settings.global.tolerance", "tolerance must be a number of at least 0.1");
        check({colorbar: {numberPrecision: 1.5}}, "settings.colorbar.numberPrecision", "numberPrecision must be a whole number from 0 to 15");
        check({colorbar: {labelRotation: 0}}, "settings.colorbar.labelRotation", "labelRotation must be one of: -90, 90");
        check({title: {isVisible: 1}}, "settings.title.isVisible", "isVisible must be true or false");
        check({title: null}, "settings.title", "Give the settings as an object");
        expect(errorOf(() => store.setWcsOverlay({title: {size: 3}} as never))).toMatchObject({parameter: "settings.title.size", message: expect.stringContaining("The settings are: isVisible, font, fontSize")});
        expect(errorOf(() => store.setWcsOverlay({beam: {}} as never))).toMatchObject({parameter: "settings.beam"});
        // Changing the system can ask the user a question.
        expect(errorOf(() => store.setWcsOverlay({global: {system: "FK5"}} as never))).toMatchObject({parameter: "settings.global.system"});
        expect([overlaySettings.title.fontSize, overlaySettings.border.width]).toEqual([20, 2]);
    });
});

describe("setRegionStyle", () => {
    const points = [
        {x: 1, y: 2},
        {x: 3, y: 4}
    ];
    const frame = {frameInfo: {fileId: 3}, isValidWcs: false} as unknown as FrameStore;

    function createSession(type: RegionType) {
        const constructors = new Map<RegionType, typeof RegionStore>([
            [RegionType.ANNPOINT, PointAnnotationStore],
            [RegionType.ANNTEXT, TextAnnotationStore],
            [RegionType.ANNVECTOR, VectorAnnotationStore],
            [RegionType.ANNCOMPASS, CompassAnnotationStore],
            [RegionType.ANNRULER, RulerAnnotationStore]
        ] as never);
        const region = new (constructors.get(type) ?? RegionStore)(3, frame, points, type, 7);
        const image = {frameInfo: {fileId: 3}, getRegion: (id: number) => (id === 7 ? region : undefined)};
        return {region: region as unknown as Record<string, unknown>, store: new ScriptingStore({frames: [image], preferenceStore: {pointAnnotationShape: CARTA.PointAnnotationShape.SQUARE, pointAnnotationWidth: 9}} as unknown as AppStore)};
    }

    test.each([RegionType.RECTANGLE, RegionType.ANNPOINT, RegionType.ANNTEXT, RegionType.ANNVECTOR, RegionType.ANNCOMPASS, RegionType.ANNRULER])("sets every style of a region of type %s in one call", type => {
        const {region, store} = createSession(type);
        const settings = Object.fromEntries(Object.entries(regionStyleRulesOf(type)).map(([key, rule]) => [key, anotherValueOf(rule, region[key])]));
        store.setRegionStyle(3, 7, settings);
        expect(Object.fromEntries(Object.keys(settings).map(key => [key, region[key]]))).toEqual(settings);
    });

    test("a crosshair gets a size that fits it, and so does the shape after it, unless the script gives a size", () => {
        const {region, store} = createSession(RegionType.ANNPOINT);
        const sizeAfter = (settings: object) => (store.setRegionStyle(3, 7, settings), region.pointWidth);
        expect(sizeAfter({pointShape: Shape.CIRCLE, pointWidth: 12})).toBe(12);
        expect(sizeAfter({pointShape: Shape.BOX})).toBe(12);
        expect(sizeAfter({pointShape: Shape.CROSSHAIR, pointGap: 50})).toBe(80);
        expect(region.pointGap).toBe(50);
        expect(sizeAfter({pointWidth: 100, pointShape: Shape.CROSSHAIR_LOWER_LEFT})).toBe(100);
        expect(sizeAfter({pointShape: Shape.CIRCLE})).toBe(9);
    });

    test("an offset can have one coordinate", () => {
        const {region, store} = createSession(RegionType.ANNCOMPASS);
        store.setRegionStyle(3, 7, {northTextOffset: {y: 5}});
        expect(region.northTextOffset).toEqual({x: 0, y: 5});
    });

    test("names the style that is refused, and changes nothing then", () => {
        const {region, store} = createSession(RegionType.ANNRULER);
        const before = region.lineWidth;
        const check = (settings: object, parameter: string, message: string) => expect(errorOf(() => store.setRegionStyle(3, 7, settings as never))).toMatchObject({parameter, message: expect.stringContaining(message)});
        check({lineWidth: 5, fontSize: 101}, "settings.fontSize", "fontSize must be a number from 0.5 to 100");
        check({textOffset: {x: 1, y: 51}}, "settings.textOffset.y", "textOffset must be {x, y}, with numbers from -50 to 50");
        check({textOffset: {}}, "settings.textOffset", "textOffset must be {x, y}");
        check({pointerWidth: 5}, "settings.pointerWidth", "There is no setting pointerWidth");
        check({font: "Arial"}, "settings.font", "one of: Helvetica, Times, Courier");
        expect(region.lineWidth).toBe(before);
        expect(errorOf(() => store.setRegionStyle(3, 8, {lineWidth: 2}))).toMatchObject({reason: "unsupported_region", parameter: undefined});
    });
});

describe("setRegionRotation", () => {
    const setRotation = rs.fn();
    const frame = {frameInfo: {fileId: 3}, hasSquarePixels: true, spatialReference: null as object | null, getRegion: (id: number) => (id === 7 ? {setRotation} : undefined)};
    const store = new ScriptingStore({frames: [frame], getFrame: () => frame, isImageAvailable: () => true, isLoadingWorkspace: false, backendService: {connectionStatus: ConnectionStatus.ACTIVE}} as unknown as AppStore);

    test("rotates a region, and refuses it when the pixels are not square", () => {
        store.setRegionRotation(3, 7, 30);
        expect(setRotation).toHaveBeenCalledWith(30);
        setRotation.mockClear();
        expect(errorOf(() => store.setRegionRotation(3, 8, 30))).toMatchObject({reason: "unsupported_region"});
        expect(errorOf(() => store.setRegionRotation(3, 7, NaN))).toMatchObject({reason: "invalid_settings", parameter: "rotation"});
        frame.hasSquarePixels = false;
        expect(errorOf(() => store.setRegionRotation(3, 7, 30))).toMatchObject({reason: "rotation_unsupported", parameter: "rotation", message: expect.stringContaining("not square")});
        expect(setRotation).not.toHaveBeenCalled();
        store.setRegionRotation(3, 7, 0);
        expect(setRotation).toHaveBeenCalledWith(0);
    });
});
