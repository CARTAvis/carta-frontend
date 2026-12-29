import * as AST from "ast_wrapper";

/** The limits of a number. */
export interface NumberRule {
    readonly kind: "number";
    readonly min: number;
    /** Whether the value must be larger than `min`. */
    readonly isMinExcluded?: boolean;
    /** There is no upper limit without it. */
    readonly max?: number;
    readonly isWhole?: boolean;
}

interface ChoiceRule<T> {
    readonly kind: "choice";
    readonly choices: readonly T[];
}

/** An offset from the default place, in pixels. It can give only one of its coordinates. */
export interface OffsetRule {
    readonly kind: "offset";
    readonly min: number;
    readonly max: number;
}

/** What a setting can be. A font is the index of an AST font. */
export type SettingRule<T = unknown> = NumberRule | OffsetRule | ChoiceRule<T> | {readonly kind: "switch" | "color" | "font" | "text"};

export const SWITCH = {kind: "switch"} as const;
export const COLOR = {kind: "color"} as const;
export const FONT = {kind: "font"} as const;
export const TEXT = {kind: "text"} as const;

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
        case "offset": {
            const coordinates = value && typeof value === "object" ? Object.entries(value) : [];
            return coordinates.length > 0 && coordinates.every(([key, coordinate]) => (key === "x" || key === "y") && isValidSetting({...rule, kind: "number"}, coordinate));
        }
        case "number":
            return typeof value === "number" && (rule.isWhole ? Number.isInteger(value) : Number.isFinite(value)) && (rule.isMinExcluded ? value > rule.min : value >= rule.min) && value <= (rule.max ?? Infinity);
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
        case "offset":
            return `{x, y}, with numbers from ${rule.min} to ${rule.max}`;
        case "number":
            return `a ${rule.isWhole ? "whole " : ""}number ${rule.isMinExcluded ? `above ${rule.min}${rule.max === undefined ? "" : `, up to ${rule.max}`}` : rule.max === undefined ? `of at least ${rule.min}` : `from ${rule.min} to ${rule.max}`}`;
    }
}

/** Returns the limits of a number as the properties of its input. */
export function limitsOf({min, max}: NumberRule | OffsetRule): {min: number; max?: number} {
    return max === undefined ? {min} : {min, max};
}
