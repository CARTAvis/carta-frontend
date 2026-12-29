import {LabelType, NumberFormatType, SystemType} from "enums";
import {COLOR, FONT, type SettingRule, SWITCH, TEXT} from "utilities/settings/settingRules";

import type {WcsOverlayConfig} from "./OverlayStore";

/** The settings that say what a workspace was showing. No control sets them. */
type SavedStateKey = "isHidden" | "defaultSystem" | "defaultEquinox" | "defaultEpoch";
type SectionKey = Exclude<keyof WcsOverlayConfig, "isVisible">;
type SectionRules = {[S in SectionKey]: {[K in Exclude<keyof WcsOverlayConfig[S], SavedStateKey>]: SettingRule<WcsOverlayConfig[S][K]>}};

const FONT_SIZE = {kind: "number", min: 7, max: 96} as const;

/**
 * What each setting of the WCS overlay can be, by section, in one place: the controls take their limits from here, and so does the
 * restore of a workspace. The workspace schema follows these limits and must not be stricter. A test compares them.
 */
export const OVERLAY_SETTING_RULES = {
    global: {
        labelType: {kind: "choice", choices: Object.values(LabelType)},
        color: COLOR,
        tolerance: {kind: "number", min: 0.1},
        system: {kind: "choice", choices: Object.values(SystemType)}
    },
    title: {isVisible: SWITCH, font: FONT, fontSize: FONT_SIZE, hasCustomColor: SWITCH, color: COLOR},
    grid: {
        isVisible: SWITCH,
        hasCustomColor: SWITCH,
        color: COLOR,
        width: {kind: "number", min: 0.001},
        hasCustomGap: SWITCH,
        gapX: {kind: "number", min: 0.001},
        gapY: {kind: "number", min: 0.001}
    },
    border: {isVisible: SWITCH, hasCustomColor: SWITCH, color: COLOR, width: {kind: "number", min: 0.5, max: 30}},
    axes: {isVisible: SWITCH, hasCustomColor: SWITCH, color: COLOR, width: {kind: "number", min: 0.001}},
    ticks: {
        shouldDrawAll: SWITCH,
        hasCustomDensity: SWITCH,
        densityX: {kind: "number", min: 0},
        densityY: {kind: "number", min: 0},
        hasCustomColor: SWITCH,
        color: COLOR,
        width: {kind: "number", min: 0.001, max: 30},
        length: {kind: "number", min: 0, max: 100},
        majorLength: {kind: "number", min: 0, max: 100}
    },
    numbers: {
        isVisible: SWITCH,
        font: FONT,
        fontSize: FONT_SIZE,
        hasCustomColor: SWITCH,
        color: COLOR,
        hasCustomFormat: SWITCH,
        formatX: {kind: "choice", choices: Object.values(NumberFormatType)},
        formatY: {kind: "choice", choices: Object.values(NumberFormatType)},
        hasCustomPrecision: SWITCH,
        precision: {kind: "number", min: 0, isWhole: true}
    },
    labels: {isVisible: SWITCH, hasCustomColor: SWITCH, color: COLOR, font: FONT, fontSize: FONT_SIZE, hasRaDecReference: SWITCH},
    colorbar: {
        isVisible: SWITCH,
        isInteractive: SWITCH,
        width: {kind: "number", min: 1, max: 100},
        offset: {kind: "number", min: 0, max: 100},
        position: {kind: "choice", choices: ["right", "top", "bottom"]},
        hasCustomColor: SWITCH,
        color: COLOR,
        isBorderVisible: SWITCH,
        borderWidth: {kind: "number", min: 0.5, max: 30},
        hasBorderCustomColor: SWITCH,
        borderColor: COLOR,
        isTickVisible: SWITCH,
        tickDensity: {kind: "number", min: 0.2, max: 20},
        // The control limits the tick length to the width, but a later change of the width keeps the tick length. So a tick length
        // longer than the width, as it is shown, is valid.
        tickLen: {kind: "number", min: 0.5},
        tickWidth: {kind: "number", min: 0.5, max: 30},
        hasTickCustomColor: SWITCH,
        tickColor: COLOR,
        isNumberVisible: SWITCH,
        numberRotation: {kind: "choice", choices: [-90, 0, 90]},
        numberFont: FONT,
        numberFontSize: FONT_SIZE,
        hasNumberCustomPrecision: SWITCH,
        numberPrecision: {kind: "number", min: 0, max: 15, isWhole: true},
        hasNumberCustomColor: SWITCH,
        numberColor: COLOR,
        isLabelVisible: SWITCH,
        labelRotation: {kind: "choice", choices: [-90, 90]},
        labelFont: FONT,
        labelFontSize: FONT_SIZE,
        hasLabelCustomColor: SWITCH,
        labelColor: COLOR,
        isGradientVisible: SWITCH
    }
} as const satisfies SectionRules;

/** The custom texts and their switches. They belong to the images of a workspace, and not to the look of the overlay. */
export const OVERLAY_TEXT_RULES = {
    title: {hasCustomText: SWITCH},
    labels: {hasCustomText: SWITCH, customLabelX: TEXT, customLabelY: TEXT},
    colorbar: {hasLabelCustomText: SWITCH}
} as const;
