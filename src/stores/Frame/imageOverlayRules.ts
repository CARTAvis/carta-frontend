import {BeamOverlayMode, BeamType, DistanceUnit, OverlayCorner, ScaleBarLengthMode, ScaleBarUnit} from "enums";
import {COLOR, type NumberRule, type SettingRule, SWITCH, TEXT} from "utilities/settings/settingRules";

import type {OverlayBeamStore} from "./OverlayBeamStore/OverlayBeamStore";
import type {OverlayScaleBarStore} from "./OverlayScaleBarStore/OverlayScaleBarStore";

type RulesOf<Store, Key extends keyof Store> = {readonly [K in Key]: SettingRule<Store[K]>};

const POSITIVE: NumberRule = {kind: "number", min: 0, isMinExcluded: true};
const LINE_WIDTH: NumberRule = {kind: "number", min: 0.5, max: 10};

/** The place of an overlay in its panel. The shift is in screen pixels from the corner, toward the center. */
const PLACEMENT_RULES = {
    corner: {kind: "choice", choices: Object.values(OverlayCorner)},
    shiftX: {kind: "number", min: 0},
    shiftY: {kind: "number", min: 0},
    channelMapMode: {kind: "choice", choices: Object.values(BeamOverlayMode)}
} as const;

type PlacementKey = keyof typeof PLACEMENT_RULES;

/** What each setting of the beam of an image can be. */
export const BEAM_SETTING_RULES = {
    isVisible: SWITCH,
    color: COLOR,
    type: {kind: "choice", choices: Object.values(BeamType)},
    width: LINE_WIDTH,
    ...PLACEMENT_RULES
} as const satisfies RulesOf<OverlayBeamStore, "isVisible" | "color" | "type" | "width" | PlacementKey>;

/** What each setting of the scale bar of an image can be. The distance can also be missing. */
export const SCALE_BAR_SETTING_RULES = {
    isVisible: SWITCH,
    lengthMode: {kind: "choice", choices: Object.values(ScaleBarLengthMode)},
    length: POSITIVE,
    unit: {kind: "choice", choices: Object.values(ScaleBarUnit)},
    distance: POSITIVE,
    distanceUnit: {kind: "choice", choices: Object.values(DistanceUnit)},
    isLabelVisible: SWITCH,
    customLabel: TEXT,
    color: COLOR,
    width: LINE_WIDTH,
    fontSize: {kind: "number", min: 6, max: 40},
    ...PLACEMENT_RULES
} as const satisfies RulesOf<OverlayScaleBarStore, "isVisible" | "lengthMode" | "length" | "unit" | "distance" | "distanceUnit" | "isLabelVisible" | "customLabel" | "color" | "width" | "fontSize" | PlacementKey>;
