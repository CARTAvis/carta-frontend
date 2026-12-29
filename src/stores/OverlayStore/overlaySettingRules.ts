import * as AST from "ast_wrapper";

import {LabelType, NumberFormatType, SystemType} from "enums";

import type {WcsOverlayConfig} from "./OverlayStore";

/** The limits of a number. */
export interface NumberRule {
    readonly kind: "number";
    readonly min: number;
    /** There is no upper limit without it. */
    readonly max?: number;
    readonly isWhole?: boolean;
}

interface ChoiceRule<T> {
    readonly kind: "choice";
    readonly choices: readonly T[];
}

/** What a setting of the WCS overlay can be. A font is the index of an AST font. */
export type SettingRule<T = unknown> = NumberRule | ChoiceRule<T> | {readonly kind: "switch" | "color" | "font" | "text"};

/** The settings that say what a workspace was showing. No control sets them. */
type SavedStateKey = "isHidden" | "defaultSystem" | "defaultEquinox" | "defaultEpoch";
type SectionKey = Exclude<keyof WcsOverlayConfig, "isVisible">;
type SectionRules = {[S in SectionKey]: {[K in Exclude<keyof WcsOverlayConfig[S], SavedStateKey>]: SettingRule<WcsOverlayConfig[S][K]>}};

const SWITCH = {kind: "switch"} as const;
const COLOR = {kind: "color"} as const;
const FONT = {kind: "font"} as const;
const TEXT = {kind: "text"} as const;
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

/** Returns whether a setting can have the value. */
export function isValidSetting(rule: SettingRule, value: unknown): boolean {
    switch (rule.kind) {
        case "switch":
            return typeof value === "boolean";
        case "color":
            return typeof value === "string" && value.length > 0;
        case "text":
            return typeof value === "string";
        case "font":
            return Number.isInteger(value) && (value as number) >= 0 && (value as number) < AST.fonts.length;
        case "choice":
            return rule.choices.includes(value);
        case "number":
            return typeof value === "number" && (rule.isWhole ? Number.isInteger(value) : Number.isFinite(value)) && value >= rule.min && value <= (rule.max ?? Infinity);
    }
}

/** Returns what a setting can be, for a message such as "The width must be a number from 0.5 to 30". */
export function describeRule(rule: SettingRule): string {
    switch (rule.kind) {
        case "switch":
            return "true or false";
        case "color":
            return "a color";
        case "text":
            return "text";
        case "font":
            return `the index of a font, from 0 to ${AST.fonts.length - 1}`;
        case "choice":
            return `one of: ${rule.choices.join(", ")}`;
        case "number":
            return `a ${rule.isWhole ? "whole " : ""}number ${rule.max === undefined ? `of at least ${rule.min}` : `from ${rule.min} to ${rule.max}`}`;
    }
}

/** Returns the limits of a number as the properties of its input. */
export function limitsOf({min, max}: NumberRule): {min: number; max?: number} {
    return max === undefined ? {min} : {min, max};
}
