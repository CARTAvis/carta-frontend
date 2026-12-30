import {type Mock, rs} from "@rstest/core";
import Ajv from "ajv";
import * as AST from "ast_wrapper";
import {runInAction} from "mobx";

import {AstColorsIndex, LabelType, NumberFormatType, PreferenceKeys, SystemType} from "enums";
import {AlertStore, AppStore, PreferenceStore} from "stores";

import {OverlaySettings, type WcsOverlayConfig} from "./OverlayStore";

const PREFERENCE_KEYS = [
    PreferenceKeys.WCS_OVERLAY_AST_COLOR,
    PreferenceKeys.WCS_OVERLAY_AST_GRID_VISIBLE,
    PreferenceKeys.WCS_OVERLAY_AST_LABELS_VISIBLE,
    PreferenceKeys.WCS_OVERLAY_COLORBAR_VISIBLE,
    PreferenceKeys.WCS_OVERLAY_COLORBAR_INTERACTIVE,
    PreferenceKeys.WCS_OVERLAY_COLORBAR_POSITION,
    PreferenceKeys.WCS_OVERLAY_COLORBAR_WIDTH,
    PreferenceKeys.WCS_OVERLAY_COLORBAR_TICKS_DENSITY,
    PreferenceKeys.WCS_OVERLAY_COLORBAR_LABEL_VISIBLE
];

/** Every setting is different from its default. */
const CUSTOM_OVERLAY: WcsOverlayConfig = {
    isVisible: false,
    global: {labelType: LabelType.Interior, color: "auto-red", tolerance: 5, system: SystemType.Galactic},
    title: {isVisible: true, isHidden: true, font: 4, fontSize: 24, hasCustomColor: true, color: "auto-green"},
    grid: {isVisible: false, hasCustomColor: true, color: "auto-orange", width: 2, hasCustomGap: true, gapX: 0.5, gapY: 0.3},
    border: {isVisible: false, hasCustomColor: true, color: "auto-violet", width: 3},
    axes: {isVisible: true, hasCustomColor: true, color: "auto-gray", width: 1.5},
    ticks: {shouldDrawAll: false, hasCustomDensity: true, densityX: 2, densityY: 6, hasCustomColor: true, color: "auto-rose", width: 2.5, length: 3, majorLength: 5},
    numbers: {isVisible: false, isHidden: true, font: 1, fontSize: 14, hasCustomColor: true, color: "auto-lime", hasCustomFormat: true, formatX: NumberFormatType.HMS, formatY: NumberFormatType.DMS, hasCustomPrecision: true, precision: 5},
    labels: {isVisible: false, isHidden: true, hasCustomColor: true, color: "auto-cerulean", font: 3, fontSize: 20, hasRaDecReference: false},
    colorbar: {
        isVisible: false,
        isInteractive: false,
        width: 30,
        offset: 10,
        position: "top",
        hasCustomColor: true,
        color: "#112233",
        isBorderVisible: false,
        borderWidth: 2,
        hasBorderCustomColor: true,
        borderColor: "#223344",
        isTickVisible: false,
        tickDensity: 2,
        tickLen: 8,
        tickWidth: 2,
        hasTickCustomColor: true,
        tickColor: "#334455",
        isNumberVisible: false,
        numberRotation: 0,
        numberFont: 2,
        numberFontSize: 16,
        hasNumberCustomPrecision: true,
        numberPrecision: 6,
        hasNumberCustomColor: true,
        numberColor: "#445566",
        isLabelVisible: false,
        labelRotation: 90,
        labelFont: 5,
        labelFontSize: 18,
        hasLabelCustomColor: true,
        labelColor: "#556677",
        isGradientVisible: false
    }
};

const WORKSPACE_SCHEMA = require("carta-schemas/workspace_schema_100.json");

let mockAppStore: {frames: any[]; activeFrame: null; imageRatio: number; imageViewConfigStore: {visibleFrames: any[]}};

function createOverlay(): OverlaySettings {
    return new (OverlaySettings as any)();
}

function setPreference(key: PreferenceKeys, value: unknown) {
    runInAction(() => PreferenceStore.Instance.preferences.set(key, value));
}

describe("the tolerance of the overlay curves", () => {
    beforeEach(() => {
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({overlaySettings: {}} as any);
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test.each([0.1, 0.4, 0.5, 1.4, 2])("passes %s%% to AST as a fraction, without rounding it", tolerance => {
        const overlay = createOverlay();

        overlay.global.setTolerance(tolerance);

        const fraction = overlay.global.styleString().match(/Tol=([^,]+)/)?.[1];
        expect(Number(fraction)).toBeCloseTo(tolerance / 100, 10);
    });
});

describe("the WCS overlay in the layout copy of a workspace", () => {
    beforeEach(() => {
        mockAppStore = {frames: [], activeFrame: null, imageRatio: 1, imageViewConfigStore: {visibleFrames: []}};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue(mockAppStore as any);
        runInAction(() => PREFERENCE_KEYS.forEach(key => PreferenceStore.Instance.preferences.delete(key)));
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("saves every setting and applies it again", () => {
        const overlay = createOverlay();

        overlay.applyConfig(CUSTOM_OVERLAY);

        expect(overlay.toConfig()).toEqual(CUSTOM_OVERLAY);
        const other = createOverlay();
        other.applyConfig(JSON.parse(JSON.stringify(overlay.toConfig())));
        expect(other.toConfig()).toEqual(CUSTOM_OVERLAY);
    });

    test("writes settings the workspace schema accepts, with every setting changed", () => {
        const overlay = createOverlay();
        overlay.applyConfig(CUSTOM_OVERLAY);
        const validateWidget = new Ajv({strictTypes: false}).compile({$ref: "#/definitions/layout-carta-widget", definitions: WORKSPACE_SCHEMA.definitions});

        const widget = JSON.parse(JSON.stringify({type: "component", id: "image-view", widgetSettings: {wcsOverlay: overlay.toConfig()}}));

        expect(validateWidget(widget)).toBe(true);
    });

    test("sets every setting back to its default or to the user's preference when the workspace saved no overlay", () => {
        const defaults = createOverlay().toConfig();
        const missingConfigs: Parameters<OverlaySettings["applyConfig"]>[0][] = [null, undefined];
        for (const config of missingConfigs) {
            const overlay = createOverlay();
            overlay.applyConfig(CUSTOM_OVERLAY);

            overlay.applyConfig(config);

            expect(overlay.toConfig()).toEqual(defaults);
        }
    });

    test("sets every setting back to its default or to the user's preference when the workspace saved an empty overlay", () => {
        const defaults = createOverlay().toConfig();
        const overlay = createOverlay();
        overlay.applyConfig(CUSTOM_OVERLAY);

        overlay.applyConfig({});

        expect(overlay.toConfig()).toEqual(defaults);
    });

    test("uses the default or the user's preference for each value that the controls do not accept", () => {
        const defaults = createOverlay().toConfig();
        const overlay = createOverlay();
        overlay.applyConfig(CUSTOM_OVERLAY);

        overlay.applyConfig({
            isVisible: "no",
            global: {labelType: "Inside", color: "", tolerance: 0, system: "J2000"},
            title: {font: 99, fontSize: 200},
            grid: {isVisible: "yes", width: -1, gapX: 0},
            border: {width: 0.1},
            ticks: {length: 101, densityX: -1},
            numbers: {formatX: "hours", precision: 2.5},
            labels: {isVisible: 1, fontSize: 6, font: 1.5},
            colorbar: {width: 0, position: "left", tickDensity: 30, numberRotation: 45, labelRotation: 0, numberPrecision: 16, tickLen: 0.4}
        });

        expect(overlay.toConfig()).toEqual(defaults);
    });

    test("keeps a colorbar tick length longer than the colorbar is wide, as it is shown", () => {
        const overlay = createOverlay();
        overlay.colorbar.setWidth(20);
        overlay.colorbar.setTickLen(15);
        overlay.colorbar.setWidth(10);

        const other = createOverlay();
        other.applyConfig(overlay.toConfig());

        expect(other.colorbar.tickLen).toBe(15);
    });

    test("uses the user's preference for each setting that has one when the workspace leaves it out, not what the session showed", () => {
        const overlay = createOverlay();
        overlay.global.setColor("auto-green");
        overlay.grid.setVisible(false);
        overlay.labels.setVisible(true);
        overlay.colorbar.setPosition("bottom");
        overlay.colorbar.setWidth(25);
        setPreference(PreferenceKeys.WCS_OVERLAY_AST_COLOR, "auto-red");
        setPreference(PreferenceKeys.WCS_OVERLAY_AST_GRID_VISIBLE, true);
        setPreference(PreferenceKeys.WCS_OVERLAY_AST_LABELS_VISIBLE, false);
        setPreference(PreferenceKeys.WCS_OVERLAY_COLORBAR_POSITION, "top");
        setPreference(PreferenceKeys.WCS_OVERLAY_COLORBAR_WIDTH, 40);

        overlay.applyConfig({});

        expect(overlay.global.color).toBe("auto-red");
        expect(overlay.grid.isVisible).toBe(true);
        expect(overlay.labels.isVisible).toBe(false);
        expect(overlay.colorbar.position).toBe("top");
        expect(overlay.colorbar.width).toBe(40);
    });

    test("saves the overlay that the toolbar button hid, and shows the same sections after a restore", () => {
        const overlay = createOverlay();
        overlay.title.setVisible(true);
        overlay.labels.setVisible(false);
        overlay.toggleLabels();

        const config = JSON.parse(JSON.stringify(overlay.toConfig()));

        expect(config.title).toEqual(expect.objectContaining({isVisible: true, isHidden: true}));
        expect(config.labels).toEqual(expect.objectContaining({isVisible: false, isHidden: true}));
        expect(config.numbers).toEqual(expect.objectContaining({isVisible: true, isHidden: true}));
        const other = createOverlay();
        other.applyConfig(config);
        expect(other.isLabelsHidden).toBe(true);
        other.toggleLabels();
        expect(other.title.isVisible).toBe(true);
        expect(other.labels.isVisible).toBe(false);
        expect(other.numbers.isVisible).toBe(true);
    });

    test("saves the nine settings that have a preference as they are shown, not as the preferences give them", () => {
        const preferences = PreferenceStore.Instance;
        const overlay = createOverlay();
        overlay.global.setColor(preferences.astColor === "auto-red" ? "auto-green" : "auto-red");
        overlay.grid.setVisible(!preferences.isAstGridVisible);
        overlay.labels.setVisible(!preferences.isAstLabelsVisible);
        overlay.colorbar.setVisible(!preferences.isColorbarVisible);
        overlay.colorbar.setInteractive(!preferences.isColorbarInteractive);
        overlay.colorbar.setWidth(preferences.colorbarWidth + 5);
        overlay.colorbar.setPosition(preferences.colorbarPosition === "top" ? "bottom" : "top");
        overlay.colorbar.setTickDensity(preferences.colorbarTicksDensity + 1);
        overlay.colorbar.setLabelVisible(!preferences.isColorbarLabelVisible);
        const shown = {
            color: overlay.global.color,
            isGridVisible: overlay.grid.isVisible,
            isLabelsVisible: overlay.labels.isVisible,
            colorbar: {
                isVisible: overlay.colorbar.isVisible,
                isInteractive: overlay.colorbar.isInteractive,
                width: overlay.colorbar.width,
                position: overlay.colorbar.position,
                tickDensity: overlay.colorbar.tickDensity,
                isLabelVisible: overlay.colorbar.isLabelVisible
            }
        };

        const config = overlay.toConfig();

        expect(config.global.color).toBe(shown.color);
        expect(config.grid.isVisible).toBe(shown.isGridVisible);
        expect(config.labels.isVisible).toBe(shown.isLabelsVisible);
        expect(config.colorbar).toMatchObject(shown.colorbar);
        // Each saved value differs from what the preferences give.
        expect(config.global.color).not.toBe(preferences.astColor);
        expect(config.grid.isVisible).not.toBe(preferences.isAstGridVisible);
        expect(config.labels.isVisible).not.toBe(preferences.isAstLabelsVisible);
        expect(config.colorbar.isVisible).not.toBe(preferences.isColorbarVisible);
        expect(config.colorbar.isInteractive).not.toBe(preferences.isColorbarInteractive);
        expect(config.colorbar.width).not.toBe(preferences.colorbarWidth);
        expect(config.colorbar.position).not.toBe(preferences.colorbarPosition);
        expect(config.colorbar.tickDensity).not.toBe(preferences.colorbarTicksDensity);
        expect(config.colorbar.isLabelVisible).not.toBe(preferences.isColorbarLabelVisible);
    });

    test("accepts grid and axis widths above 30, as the settings panel does", () => {
        const overlay = createOverlay();

        overlay.applyConfig({grid: {width: 40}, axes: {width: 45}});

        expect(overlay.grid.width).toBe(40);
        expect(overlay.axes.width).toBe(45);
    });

    test("does not change the user's preferences", () => {
        const preferences = [...PreferenceStore.Instance.preferences.entries()];
        const overlay = createOverlay();

        overlay.applyConfig(CUSTOM_OVERLAY);

        expect([...PreferenceStore.Instance.preferences.entries()]).toEqual(preferences);
    });

    test("passes the colors to AST", () => {
        const overlay = createOverlay();
        (AST.setColor as Mock).mockClear();

        overlay.applyConfig(CUSTOM_OVERLAY);
        expect(AST.setColor).toHaveBeenCalledWith(expect.anything(), AstColorsIndex.GLOBAL);
        expect(AST.setColor).toHaveBeenCalledWith(expect.anything(), AstColorsIndex.GRID);
        expect(AST.setColor).toHaveBeenCalledWith(expect.anything(), AstColorsIndex.LABEL);
    });

    test("sets the coordinate system at once, without asking the user and without turning off spatial matching", () => {
        const overlay = createOverlay();
        overlay.applyConfig({global: {system: SystemType.Image}});
        const reference = {spatialReference: null, clearSpatialReference: rs.fn()};
        mockAppStore.frames = [reference, {spatialReference: reference, clearSpatialReference: rs.fn()}];

        const problems = overlay.applyConfig({global: {system: SystemType.FK5}});

        expect(problems).toEqual([]);
        expect(overlay.global.system).toBe(SystemType.FK5);
        expect(AlertStore.Instance.isAlertVisible).toBe(false);
        mockAppStore.frames.forEach(frame => expect(frame.clearSpatialReference).not.toHaveBeenCalled());
    });

    test("shows automatic coordinates instead of image coordinates while the images are matched spatially, and says so", () => {
        const reference = {spatialReference: null};
        mockAppStore.frames = [reference, {spatialReference: reference}];
        const overlay = createOverlay();

        const problems = overlay.applyConfig({global: {system: SystemType.Image}});

        expect(overlay.global.system).toBe(SystemType.Auto);
        expect(problems).toEqual(["Showed the WCS overlay in automatic coordinates instead of image coordinates, because the images are matched spatially"]);
    });

    test("keeps image coordinates when the images were matched in image coordinates, as a workspace restore matches them", () => {
        const reference = {spatialReference: null};
        mockAppStore.frames = [reference, {spatialReference: reference}];
        const overlay = createOverlay();
        overlay.global.system = SystemType.Image;

        const problems = overlay.applyConfig({global: {system: SystemType.Image}});

        expect(overlay.global.system).toBe(SystemType.Image);
        expect(problems).toEqual([]);
    });

    test("keeps a custom number format when the system that the workspace saved gives other formats", () => {
        const overlay = createOverlay();
        overlay.global.setValidWcs(true);
        overlay.numbers.setValidWcs(true);

        overlay.applyConfig({global: {system: SystemType.Galactic}, numbers: {hasCustomFormat: true, formatX: NumberFormatType.HMS, formatY: NumberFormatType.DMS}});

        expect(overlay.numbers.formatTypeX).toBe(NumberFormatType.HMS);
        expect(overlay.numbers.formatTypeY).toBe(NumberFormatType.DMS);
    });

    test("gives a custom format that the workspace left out the default format of the system that the workspace saved", () => {
        const overlay = createOverlay();
        overlay.global.setValidWcs(true);
        overlay.numbers.setValidWcs(true);
        overlay.applyConfig({global: {system: SystemType.FK5}});
        expect(overlay.numbers.formatTypeX).toBe(NumberFormatType.HMS);

        overlay.applyConfig({global: {system: SystemType.Galactic}, numbers: {hasCustomFormat: true}});

        expect(overlay.numbers.formatTypeX).toBe(NumberFormatType.Degrees);
        expect(overlay.numbers.formatTypeY).toBe(NumberFormatType.Degrees);
    });

    test("shows the formats of the system when the workspace saved no custom format", () => {
        const overlay = createOverlay();
        overlay.global.setValidWcs(true);
        overlay.numbers.setValidWcs(true);

        overlay.applyConfig({global: {system: SystemType.Galactic}, numbers: {hasCustomFormat: false, formatX: NumberFormatType.HMS}});

        expect(overlay.numbers.formatX).toBe(NumberFormatType.Degrees);
    });

    test("keeps the number formats that the workspace showed when the WCS type of the user gives other formats, without changing the preference", () => {
        setPreference(PreferenceKeys.WCS_OVERLAY_WCS_TYPE, "degrees");
        const overlay = createOverlay();
        overlay.global.setValidWcs(true);
        overlay.numbers.setValidWcs(true);

        // The user who saved the workspace saw the sexagesimal formats of FK5.
        overlay.applyConfig({global: {system: SystemType.FK5}, numbers: {hasCustomFormat: false, formatX: NumberFormatType.HMS, formatY: NumberFormatType.DMS}});

        expect([overlay.numbers.hasCustomFormat, overlay.numbers.formatTypeX, overlay.numbers.formatTypeY]).toEqual([true, NumberFormatType.HMS, NumberFormatType.DMS]);
        expect(PreferenceStore.Instance.wcsType).toBe("degrees");

        // The same formats as the ones of this user stay the default formats.
        overlay.applyConfig({global: {system: SystemType.FK5}, numbers: {hasCustomFormat: false, formatX: NumberFormatType.Degrees, formatY: NumberFormatType.Degrees}});
        expect(overlay.numbers.hasCustomFormat).toBe(false);

        // In AUTO, the formats are kept with the system that AUTO showed. Without that system, they follow the system of this session.
        mockAppStore.frames = [{isValidWcs: true, updateWcsSystem: rs.fn()}];
        overlay.global.setDefaultSystem(SystemType.Galactic);
        overlay.applyConfig({global: {system: SystemType.Auto, defaultSystem: SystemType.FK5}, numbers: {hasCustomFormat: false, formatX: NumberFormatType.HMS, formatY: NumberFormatType.DMS}});
        expect([overlay.global.explicitSystem, overlay.numbers.hasCustomFormat, overlay.numbers.formatTypeX]).toEqual([SystemType.FK5, true, NumberFormatType.HMS]);
        overlay.global.setDefaultSystem(SystemType.Galactic);
        overlay.applyConfig({global: {system: SystemType.Auto}, numbers: {hasCustomFormat: false, formatX: NumberFormatType.HMS, formatY: NumberFormatType.DMS}});
        expect([overlay.global.explicitSystem, overlay.numbers.hasCustomFormat, overlay.numbers.formatTypeX]).toEqual([SystemType.Galactic, false, NumberFormatType.Degrees]);
        runInAction(() => PreferenceStore.Instance.preferences.delete(PreferenceKeys.WCS_OVERLAY_WCS_TYPE));
    });

    test("saves the system that AUTO shows, with its equinox and epoch, only when an open image has world coordinates", () => {
        const overlay = createOverlay();
        overlay.global.setDefaultSystem(SystemType.FK4);
        overlay.global.setDefaultEquinox("1950.0");
        overlay.global.setDefaultEpoch("B1950.0");
        mockAppStore.frames = [{isValidWcs: true}];
        expect(overlay.toConfig().global).not.toHaveProperty("defaultSystem");

        // The overlay keeps the system of an earlier image when only a PV image is open.
        overlay.global.setValidWcs(true);
        mockAppStore.frames = [{isValidWcs: false}];
        expect(overlay.toConfig().global).not.toHaveProperty("defaultSystem");

        mockAppStore.frames = [{isValidWcs: false}, {isValidWcs: true}];
        const global = overlay.toConfig().global;
        expect(global).toMatchObject({defaultSystem: SystemType.FK4, defaultEquinox: "1950.0", defaultEpoch: "B1950.0"});
        const validateWidget = new Ajv({strictTypes: false}).compile({$ref: "#/definitions/layout-carta-widget", definitions: WORKSPACE_SCHEMA.definitions});
        expect(validateWidget({type: "component", id: "image-view", widgetSettings: {wcsOverlay: overlay.toConfig()}})).toBe(true);

        // A system of the header that the overlay cannot select, and values that AST would not take, are left out.
        overlay.global.setDefaultSystem("SUPERGALACTIC" as SystemType);
        expect(overlay.toConfig().global).not.toHaveProperty("defaultSystem");
        overlay.global.setDefaultSystem(SystemType.FK5);
        overlay.global.setDefaultEquinox("2000.0, System=GALACTIC");
        expect(overlay.toConfig().global).toEqual(expect.not.objectContaining({defaultEquinox: expect.anything()}));
    });

    test("shows the system that AUTO showed in the workspace, whichever image was loaded last, and sets it on the WCS of each image", () => {
        const frame = {isValidWcs: true, updateWcsSystem: rs.fn()};
        mockAppStore.frames = [frame];
        const overlay = createOverlay();
        overlay.global.setValidWcs(true);
        overlay.numbers.setValidWcs(true);
        overlay.global.setDefaultSystem(SystemType.ICRS);
        overlay.global.setDefaultEquinox("2000.0");
        overlay.global.setDefaultEpoch("2000.0");

        overlay.applyConfig({global: {system: SystemType.Auto, defaultSystem: SystemType.FK4, defaultEquinox: "B1950.0", defaultEpoch: "B1950.0"}});

        expect([overlay.global.explicitSystem, overlay.global.defaultEquinox, overlay.global.defaultEpoch]).toEqual([SystemType.FK4, "B1950.0", "B1950.0"]);
        expect(frame.updateWcsSystem).toHaveBeenLastCalledWith(overlay.numbers.formatStringX, overlay.numbers.formatStringY, SystemType.FK4);

        // Saving the same system again does not set the WCS of the images again.
        frame.updateWcsSystem.mockClear();
        expect(overlay.applySavedDefaults({defaultSystem: SystemType.FK4, defaultEquinox: "B1950.0", defaultEpoch: "B1950.0"})).toBe(true);
        expect(frame.updateWcsSystem).not.toHaveBeenCalled();
    });

    test("takes the equinox and the epoch of the saved system when the workspace saved none or one that is not valid", () => {
        mockAppStore.frames = [{isValidWcs: true, updateWcsSystem: rs.fn()}];
        const overlay = createOverlay();
        overlay.global.setValidWcs(true);
        overlay.global.setDefaultSystem(SystemType.FK4);
        overlay.global.setDefaultEquinox("1950.0");
        overlay.global.setDefaultEpoch("1950.0");

        // Another system does not take the equinox of FK4.
        overlay.applySavedDefaults({defaultSystem: SystemType.FK5, defaultEquinox: "J2000, Epoch=0"});
        expect([overlay.global.explicitSystem, overlay.global.defaultEquinox, overlay.global.defaultEpoch]).toEqual([SystemType.FK5, "J2000.0", "J2000.0"]);
        overlay.applySavedDefaults({defaultSystem: SystemType.FK4, defaultEquinox: "0"});
        expect([overlay.global.defaultEquinox, overlay.global.defaultEpoch]).toEqual(["B1950.0", "B1950.0"]);

        // The same system keeps the equinox of the image.
        overlay.global.setDefaultEquinox("1975.0");
        overlay.applySavedDefaults({defaultSystem: SystemType.FK4});
        expect(overlay.global.defaultEquinox).toBe("1975.0");
    });

    test("shows the saved system when an image without world coordinates was opened last", () => {
        mockAppStore.frames = [
            {isValidWcs: true, updateWcsSystem: rs.fn()},
            {isValidWcs: false, updateWcsSystem: rs.fn()}
        ];
        const overlay = createOverlay();
        overlay.global.setDefaultSystem(SystemType.ICRS);

        overlay.applyConfig({global: {system: SystemType.Auto, defaultSystem: SystemType.FK5, defaultEquinox: "2000.0"}});

        expect([overlay.global.isValidWcs, overlay.numbers.isValidWcs, overlay.global.explicitSystem]).toEqual([true, true, SystemType.FK5]);
        expect(overlay.numbers.formatTypeX).toBe(NumberFormatType.HMS);
    });

    test("does not keep formats saved in image coordinates when the images are matched and AUTO is shown instead", () => {
        mockAppStore.frames = [
            {isValidWcs: true, spatialReference: null, updateWcsSystem: rs.fn()},
            {isValidWcs: true, spatialReference: {}, updateWcsSystem: rs.fn()}
        ];
        const overlay = createOverlay();
        overlay.global.setValidWcs(true);
        overlay.numbers.setValidWcs(true);

        overlay.applyConfig({global: {system: SystemType.Image, defaultSystem: SystemType.FK5}, numbers: {hasCustomFormat: false, formatX: NumberFormatType.Degrees, formatY: NumberFormatType.Degrees}});

        expect([overlay.global.system, overlay.numbers.hasCustomFormat, overlay.numbers.formatTypeX]).toEqual([SystemType.Auto, false, NumberFormatType.HMS]);
    });

    test("keeps the system of the images when no open image has world coordinates or the workspace saved no valid system", () => {
        const overlay = createOverlay();
        overlay.global.setDefaultSystem(SystemType.ICRS);

        // Only a PV image is open. The overlay still has the system of an earlier image.
        overlay.global.setValidWcs(true);
        mockAppStore.frames = [{isValidWcs: false, updateWcsSystem: rs.fn()}];
        overlay.applyConfig({global: {system: SystemType.Auto, defaultSystem: SystemType.FK5}});
        expect(overlay.global.defaultSystem).toBe(SystemType.ICRS);

        mockAppStore.frames = [{isValidWcs: true, updateWcsSystem: rs.fn()}];
        overlay.applyConfig({global: {system: SystemType.Auto, defaultSystem: SystemType.Image}});
        expect(overlay.global.explicitSystem).toBe(SystemType.ICRS);
    });

    test("leaves the custom texts and their switches alone, because a workspace saves them", () => {
        const overlay = createOverlay();
        overlay.applyTextConfig({labels: {hasCustomText: true, customLabelX: "RA", customLabelY: "Dec"}, title: {hasCustomText: true}, colorbar: {hasLabelCustomText: true}});

        overlay.applyConfig(null);

        expect(overlay.toTextConfig()).toEqual({labels: {hasCustomText: true, customLabelX: "RA", customLabelY: "Dec"}, title: {hasCustomText: true}, colorbar: {hasLabelCustomText: true}});
    });
});

describe("the custom texts of the WCS overlay in a workspace", () => {
    beforeEach(() => {
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({frames: [], activeFrame: null, imageRatio: 1, imageViewConfigStore: {visibleFrames: []}} as any);
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("saves the texts and their switches, and applies them again", () => {
        const texts = {labels: {hasCustomText: true, customLabelX: "RA (deg)", customLabelY: ""}, title: {hasCustomText: true}, colorbar: {hasLabelCustomText: true}};
        const overlay = createOverlay();

        overlay.applyTextConfig(texts);

        expect(overlay.toTextConfig()).toEqual(texts);
        expect(overlay.labels.hasCustomText).toBe(true);
    });

    test("turns the custom texts off when the workspace saved none, or saved values of the wrong type", () => {
        const overlay = createOverlay();
        overlay.applyTextConfig({labels: {hasCustomText: true, customLabelX: "RA", customLabelY: "Dec"}, title: {hasCustomText: true}, colorbar: {hasLabelCustomText: true}});

        overlay.applyTextConfig({labels: {hasCustomText: "yes", customLabelX: 3}});

        expect(overlay.toTextConfig()).toEqual({labels: {hasCustomText: false, customLabelX: "", customLabelY: ""}, title: {hasCustomText: false}, colorbar: {hasLabelCustomText: false}});
    });

    test("leaves how the overlay looks alone", () => {
        const overlay = createOverlay();
        overlay.applyConfig(CUSTOM_OVERLAY);

        overlay.applyTextConfig(undefined);

        expect(overlay.toConfig()).toEqual(CUSTOM_OVERLAY);
    });
});

describe("the settings of the WCS overlay that follow the preferences when an image opens", () => {
    beforeEach(() => {
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({frames: [], activeFrame: null, imageRatio: 1, imageViewConfigStore: {visibleFrames: []}} as any);
        runInAction(() => {
            PREFERENCE_KEYS.forEach(key => PreferenceStore.Instance.preferences.delete(key));
            PreferenceStore.Instance.sessionPreferences.clear();
        });
        setPreference(PreferenceKeys.WCS_OVERLAY_AST_GRID_VISIBLE, true);
        setPreference(PreferenceKeys.WCS_OVERLAY_COLORBAR_WIDTH, 15);
    });

    afterEach(() => {
        runInAction(() => PreferenceStore.Instance.sessionPreferences.clear());
        rs.restoreAllMocks();
    });

    test("keep the values that the user set, and take a preference that changed", () => {
        const overlay = createOverlay();
        overlay.grid.setVisible(false);
        overlay.colorbar.setWidth(30);

        overlay.followPreferencesForNewImage();

        expect(overlay.grid.isVisible).toBe(false);
        expect(overlay.colorbar.width).toBe(30);

        setPreference(PreferenceKeys.WCS_OVERLAY_COLORBAR_WIDTH, 20);
        overlay.followPreferencesForNewImage();

        expect(overlay.grid.isVisible).toBe(false);
        expect(overlay.colorbar.width).toBe(20);
    });

    test("take the preferences that load after the overlay is created", () => {
        const overlay = createOverlay();
        setPreference(PreferenceKeys.WCS_OVERLAY_AST_GRID_VISIBLE, false);
        setPreference(PreferenceKeys.WCS_OVERLAY_COLORBAR_WIDTH, 25);

        overlay.followPreferencesForNewImage();

        expect(overlay.grid.isVisible).toBe(false);
        expect(overlay.colorbar.width).toBe(25);
    });

    test("keep the values that the user set when a workspace that restored nothing is given up", () => {
        const overlay = createOverlay();
        overlay.colorbar.setWidth(30);

        overlay.forgetRestoredSettings();
        overlay.followPreferencesForNewImage();

        expect(overlay.colorbar.width).toBe(30);
    });

    test("keep what a workspace restored", () => {
        const overlay = createOverlay();
        overlay.applyConfig(CUSTOM_OVERLAY);

        overlay.followPreferencesForNewImage();

        expect(overlay.toConfig()).toEqual(CUSTOM_OVERLAY);
    });

    test("keep a value that the user set after the restore", () => {
        const overlay = createOverlay();
        overlay.applyConfig(CUSTOM_OVERLAY);
        overlay.grid.setVisible(true);

        overlay.followPreferencesForNewImage();

        expect(overlay.grid.isVisible).toBe(true);
        expect(overlay.colorbar.width).toBe(30);
    });

    test("take a preference that the user changed after the restore, and leave the others", () => {
        const overlay = createOverlay();
        overlay.applyConfig(CUSTOM_OVERLAY);
        setPreference(PreferenceKeys.WCS_OVERLAY_COLORBAR_WIDTH, 20);

        overlay.followPreferencesForNewImage();

        expect(overlay.colorbar.width).toBe(20);
        expect(overlay.grid.isVisible).toBe(false);
        // The setting follows the preference from then on, also when the preference changes back.
        setPreference(PreferenceKeys.WCS_OVERLAY_COLORBAR_WIDTH, 15);
        overlay.followPreferencesForNewImage();
        expect(overlay.colorbar.width).toBe(15);
    });

    test("take the user's preferences when the user drops the preferences of the workspace", () => {
        runInAction(() => PreferenceStore.Instance.sessionPreferences.set(PreferenceKeys.WCS_OVERLAY_AST_GRID_VISIBLE, false));
        const overlay = createOverlay();
        overlay.applyConfig(CUSTOM_OVERLAY);
        runInAction(() => PreferenceStore.Instance.sessionPreferences.clear());

        overlay.followPreferencesForNewImage();

        expect(overlay.grid.isVisible).toBe(true);
        expect(overlay.colorbar.width).toBe(30);
    });

    test("keep the labels that the toolbar button hid, and show them again as the preference says", () => {
        const overlay = createOverlay();
        overlay.labels.setVisible(true);
        overlay.toggleLabels();
        setPreference(PreferenceKeys.WCS_OVERLAY_AST_LABELS_VISIBLE, false);

        overlay.followPreferencesForNewImage();

        expect(overlay.isLabelsHidden).toBe(true);
        overlay.toggleLabels();
        expect(overlay.labels.isVisible).toBe(false);
        expect(overlay.numbers.isVisible).toBe(true);
    });

    test("take the preferences again after the restored settings are forgotten", () => {
        const overlay = createOverlay();
        overlay.applyConfig(CUSTOM_OVERLAY);

        overlay.forgetRestoredSettings();
        overlay.followPreferencesForNewImage();

        expect(overlay.grid.isVisible).toBe(true);
        expect(overlay.colorbar.width).toBe(15);
    });
});

describe("the default system of the WCS overlay", () => {
    const makeFrame = (system?: SystemType, extra = {}): any => ({
        isValidWcs: system !== undefined,
        defaultWcsSystem: system,
        defaultWcsEquinox: "2000.0",
        defaultWcsEpoch: "2000.0",
        updateWcsSystem: rs.fn(),
        ...extra
    });

    beforeEach(() => {
        mockAppStore = {frames: [], activeFrame: null, imageRatio: 1, imageViewConfigStore: {visibleFrames: []}};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue(mockAppStore as any);
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("stays when another image closes", () => {
        const [fk5, galactic, pixel] = [makeFrame(SystemType.FK5), makeFrame(SystemType.Galactic), makeFrame()];
        const overlay = createOverlay();
        overlay.setDefaultsFromFrame(galactic);

        // The list can have any order, because the user can move the images.
        mockAppStore.frames = [galactic, fk5];
        overlay.updateDefaultsAfterClose(pixel);

        expect(overlay.global.explicitSystem).toBe(SystemType.Galactic);
        expect(overlay.numbers.formatTypeX).toBe(NumberFormatType.Degrees);
    });

    test("uses load order after the image list is reordered and the newest image closes", () => {
        const [first, second, third] = [makeFrame(SystemType.FK5), makeFrame(SystemType.Galactic), makeFrame(SystemType.FK4)];
        const overlay = createOverlay();
        for (const frame of [first, second, third]) {
            overlay.setDefaultsFromFrame(frame);
        }

        mockAppStore.frames = [second, first];
        overlay.updateDefaultsAfterClose(third);
        expect(overlay.global.explicitSystem).toBe(SystemType.Galactic);
        expect(overlay.numbers.formatTypeX).toBe(NumberFormatType.Degrees);

        mockAppStore.frames = [first];
        overlay.updateDefaultsAfterClose(second);
        expect(overlay.global.explicitSystem).toBe(SystemType.FK5);
    });

    test("comes from the last remaining image with world coordinates when its image closes", () => {
        const [fk5, galactic, pixel] = [makeFrame(SystemType.FK5), makeFrame(SystemType.Galactic), makeFrame()];
        const overlay = createOverlay();
        overlay.setDefaultsFromFrame(galactic);

        mockAppStore.frames = [fk5, pixel];
        overlay.updateDefaultsAfterClose(galactic);

        expect(overlay.global.explicitSystem).toBe(SystemType.FK5);
        expect(overlay.numbers.formatTypeX).toBe(NumberFormatType.HMS);
        expect(fk5.updateWcsSystem).toHaveBeenLastCalledWith("hms.*", "dms.*", SystemType.FK5);
    });

    test("is cleared when no image with world coordinates remains", () => {
        const fk5 = makeFrame(SystemType.FK5);
        const overlay = createOverlay();
        overlay.setDefaultsFromFrame(fk5);

        mockAppStore.frames = [makeFrame()];
        overlay.updateDefaultsAfterClose(fk5);

        expect(overlay.global.explicitSystem).toBeUndefined();
        expect(overlay.numbers.formatStringX).toBeUndefined();
    });

    test.each([
        ["an image without world coordinates", {}, " (pixel)"],
        ["a PV image", {isPVImage: true}, ""]
    ])("gives %s its own labels while another image has a system", (_name, extra, suffix) => {
        (AST.getString as Mock).mockImplementation((_frame: unknown, key: string) => (key.startsWith("Label") ? "X coordinate" : ""));
        const overlay = createOverlay();
        (mockAppStore as any).overlaySettings = overlay;
        overlay.setDefaultsFromFrame(makeFrame(SystemType.FK5));

        const style = overlay.global.styleString(makeFrame(undefined, {wcsInfo: 1, ...extra}));

        expect(style).toContain(`Label(1)="X coordinate${suffix}"`);
        (AST.getString as Mock).mockImplementation(() => "mock");
    });
});

describe("OverlaySettings toggleLabels", () => {
    let overlay: OverlaySettings;

    function resetVisibility() {
        overlay.title.setVisible(false);
        overlay.labels.setVisible(true);
        overlay.numbers.setVisible(true);
    }

    beforeEach(() => {
        overlay = AppStore.Instance.overlaySettings;
        resetVisibility();
    });

    afterEach(resetVisibility);

    test("hiding labels turns off the visible settings of labels and numbers", () => {
        overlay.toggleLabels();

        expect(overlay.isLabelsHidden).toBe(true);
        expect(overlay.labels.isVisible).toBe(false);
        expect(overlay.numbers.isVisible).toBe(false);
        expect(overlay.title.isVisible).toBe(false);
    });

    test("showing labels again restores the previous visible settings", () => {
        overlay.title.setVisible(true);
        overlay.numbers.setVisible(false);

        overlay.toggleLabels();
        overlay.toggleLabels();

        expect(overlay.isLabelsHidden).toBe(false);
        expect(overlay.title.isVisible).toBe(true);
        expect(overlay.labels.isVisible).toBe(true);
        expect(overlay.numbers.isVisible).toBe(false);
    });

    test("the toggle reports hidden when labels, numbers and title are turned off in the settings", () => {
        overlay.labels.setVisible(false);
        overlay.numbers.setVisible(false);

        expect(overlay.isLabelsHidden).toBe(true);

        overlay.toggleLabels();

        expect(overlay.labels.isVisible).toBe(true);
        expect(overlay.numbers.isVisible).toBe(true);
    });

    test("turning labels on in the settings after hiding them shows them", () => {
        overlay.toggleLabels();
        overlay.labels.setVisible(true);

        expect(overlay.isLabelsHidden).toBe(false);
        expect(overlay.labels.isShown).toBe(true);
    });

    test("hiding and showing preserves title-only visibility", () => {
        overlay.title.setVisible(true);
        overlay.labels.setVisible(false);
        overlay.numbers.setVisible(false);

        expect(overlay.isLabelsHidden).toBe(false);

        overlay.toggleLabels();
        expect(overlay.isLabelsHidden).toBe(true);
        expect(overlay.title.isVisible).toBe(false);

        overlay.toggleLabels();
        expect(overlay.isLabelsHidden).toBe(false);
        expect(overlay.title.isVisible).toBe(true);
        expect(overlay.labels.isVisible).toBe(false);
        expect(overlay.numbers.isVisible).toBe(false);
    });

    test("turning a setting on and back off clears the previous toggle snapshot", () => {
        overlay.title.setVisible(true);
        overlay.labels.setVisible(false);
        overlay.numbers.setVisible(false);

        overlay.toggleLabels();
        overlay.labels.setVisible(true);
        overlay.labels.setVisible(false);

        expect(overlay.isLabelsHidden).toBe(true);

        overlay.toggleLabels();
        expect(overlay.title.isVisible).toBe(false);
        expect(overlay.labels.isVisible).toBe(true);
        expect(overlay.numbers.isVisible).toBe(true);
    });

    describe("label visibility preference", () => {
        const preferenceKey = PreferenceKeys.WCS_OVERLAY_AST_LABELS_VISIBLE;

        function setLabelPreference(isVisible: boolean) {
            runInAction(() => PreferenceStore.Instance.preferences.set(preferenceKey, isVisible));
        }

        afterEach(() => {
            runInAction(() => PreferenceStore.Instance.preferences.delete(preferenceKey));
        });

        test("a preference change waits for the preference to be applied, as when a frame is created", () => {
            setLabelPreference(false);

            expect(overlay.labels.isShown).toBe(true);

            overlay.applyLabelsPreference();

            expect(overlay.labels.isShown).toBe(false);
            expect(overlay.numbers.isShown).toBe(true);

            setLabelPreference(true);
            overlay.applyLabelsPreference();

            expect(overlay.labels.isShown).toBe(true);
        });

        test("shows tick numbers if the preference hides the only overlay saved by the toolbar", () => {
            overlay.numbers.setVisible(false);
            overlay.toggleLabels();
            setLabelPreference(false);
            overlay.applyLabelsPreference();

            expect(overlay.isLabelsHidden).toBe(true);
            overlay.toggleLabels();

            expect(overlay.labels.isShown).toBe(false);
            expect(overlay.numbers.isShown).toBe(true);
        });

        test("restores newly enabled labels when showing toolbar-hidden overlays", () => {
            setLabelPreference(false);
            overlay.applyLabelsPreference();
            expect(overlay.labels.isShown).toBe(false);
            overlay.toggleLabels();
            setLabelPreference(true);
            overlay.applyLabelsPreference();

            expect(overlay.isLabelsHidden).toBe(true);
            overlay.toggleLabels();

            expect(overlay.labels.isShown).toBe(true);
            expect(overlay.numbers.isShown).toBe(true);
        });
    });
});
