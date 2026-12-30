import {CARTA} from "carta-protobuf";

import {Font, FontStyle} from "enums";
import {COLOR, type SettingRule, SWITCH, TEXT} from "utilities/settings/settingRules";

const LENGTH = {kind: "number", min: 0, max: 50} as const;
const OFFSET = {kind: "offset", min: -50, max: 50} as const;

const LINE_RULES = {color: COLOR, lineWidth: {kind: "number", min: 0.5, max: 10}, dashLength: LENGTH} as const;

const FONT_RULES = {
    font: {kind: "choice", choices: Object.values(Font)},
    fontSize: {kind: "number", min: 0.5, max: 100},
    fontStyle: {kind: "choice", choices: Object.values(FontStyle)}
} as const;

const POINTER_RULES = {pointerWidth: LENGTH, pointerLength: LENGTH} as const;

function valuesOf(numericEnum: object): number[] {
    return Object.values(numericEnum).filter(value => typeof value === "number");
}

/**
 * What each style of a region can be, by the kind of region: the Region dialog and scripts take their limits from here. The preferences
 * schema has the limits of the styles that have a preference, and a test compares them.
 */
export const REGION_STYLE_RULES = {
    /** Every region that is not one of the annotations below */
    region: LINE_RULES,
    point: {...LINE_RULES, pointShape: {kind: "choice", choices: valuesOf(CARTA.PointAnnotationShape)}, pointWidth: {kind: "number", min: 0.5, max: 200}, pointGap: {kind: "number", min: 10, max: 90}},
    text: {...LINE_RULES, ...FONT_RULES, text: TEXT, position: {kind: "choice", choices: valuesOf(CARTA.TextAnnotationPosition)}},
    vector: {...LINE_RULES, ...POINTER_RULES},
    compass: {
        ...LINE_RULES,
        ...FONT_RULES,
        ...POINTER_RULES,
        northLabel: TEXT,
        eastLabel: TEXT,
        northTextOffset: OFFSET,
        eastTextOffset: OFFSET,
        hasNorthArrowhead: SWITCH,
        hasEastArrowhead: SWITCH
    },
    ruler: {
        ...LINE_RULES,
        ...FONT_RULES,
        decimals: {kind: "number", min: 0, max: 6, isWhole: true},
        isAuxiliaryLineVisible: SWITCH,
        auxiliaryLineDashLength: LENGTH,
        isAuxiliaryTextVisible: SWITCH,
        textOffset: OFFSET,
        xTextOffset: OFFSET,
        yTextOffset: OFFSET
    }
} as const satisfies Record<string, Record<string, SettingRule>>;

const KINDS = new Map<CARTA.RegionType, keyof typeof REGION_STYLE_RULES>([
    [CARTA.RegionType.ANNPOINT, "point"],
    [CARTA.RegionType.ANNTEXT, "text"],
    [CARTA.RegionType.ANNVECTOR, "vector"],
    [CARTA.RegionType.ANNCOMPASS, "compass"],
    [CARTA.RegionType.ANNRULER, "ruler"]
]);

/** Returns what the styles of a region of this type can be. */
export function regionStyleRulesOf(type: CARTA.RegionType): Readonly<Record<string, SettingRule>> {
    return REGION_STYLE_RULES[KINDS.get(type) ?? "region"];
}
