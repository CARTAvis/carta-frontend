import {isValidSetting, limitsOf, type NumberRule, type SettingRule} from "utilities/settings/settingRules";

import {OVERLAY_SETTING_RULES} from "./overlaySettingRules";

const WORKSPACE_SCHEMA = require("carta-schemas/workspace_schema_100.json");

/** The settings of a workspace that no control sets. Only older versions saved the equinox and the epoch. */
const SAVED_STATE = ["isHidden", "defaultSystem", "defaultEquinox", "defaultEpoch"];

/** Returns what the workspace schema says about a setting, without the description. */
function schemaOf(property: Record<string, any>): Record<string, any> {
    const {$ref: ref, ...rest} = property;
    delete rest.description;
    return ref ? {...schemaOf(WORKSPACE_SCHEMA.definitions[ref.split("/").pop()]), ...rest} : rest;
}

/** Returns what the workspace schema should say about a setting with this rule. */
function expectedSchemaOf(rule: SettingRule): Record<string, any> {
    switch (rule.kind) {
        case "switch":
            return {type: "boolean"};
        case "color":
            return {type: "string"};
        case "font":
            return {type: "integer", minimum: 0};
        case "choice":
            return {enum: [...rule.choices].sort()};
        case "text":
        case "offset":
            throw new Error("The look of the overlay has no such setting");
        case "number":
            return {type: rule.isWhole ? "integer" : "number", minimum: rule.min, ...(rule.max === undefined ? {} : {maximum: rule.max})};
    }
}

test("the workspace schema allows what the rules allow", () => {
    // The switch of the whole overlay is no section.
    const sections = Object.entries<any>(WORKSPACE_SCHEMA.definitions["layout-wcs-overlay"].properties).filter(([, {properties}]) => properties);
    const fromSchema = sections.map(([section, {properties}]) => [
        section,
        Object.fromEntries(
            Object.entries<any>(properties)
                .filter(([key]) => !SAVED_STATE.includes(key))
                .map(([key, property]) => {
                    const schema = schemaOf(property);
                    return [key, schema.enum ? {enum: [...schema.enum].sort()} : schema];
                })
        )
    ]);
    const fromRules = Object.entries(OVERLAY_SETTING_RULES).map(([section, rules]) => [section, Object.fromEntries(Object.entries<SettingRule>(rules).map(([key, rule]) => [key, expectedSchemaOf(rule)]))]);
    expect(Object.fromEntries(fromRules)).toEqual(Object.fromEntries(fromSchema));
});

test("a setting takes only the values of its rule", () => {
    const {colorbar, labels, numbers, title} = OVERLAY_SETTING_RULES;
    const accepted: [SettingRule, unknown[], unknown[]][] = [
        [title.isVisible, [true, false], [1, null, undefined]],
        [title.color, ["auto-blue"], ["", 3]],
        [title.font, [0], [-1, 0.5, 1000, "0"]],
        [title.fontSize, [7, 20.5, 96], [6.9, 97, NaN, "20"]],
        [labels.hasRaDecReference, [true], ["true"]],
        [numbers.precision, [0, 40], [-1, 1.5, Infinity]],
        [colorbar.tickLen, [0.5, 1e6], [0.4, Infinity]],
        [colorbar.labelRotation, [-90, 90], [0, "90"]]
    ];
    accepted.forEach(([rule, valid, invalid]) => {
        expect(valid.filter(value => !isValidSetting(rule, value))).toEqual([]);
        expect(invalid.filter(value => isValidSetting(rule, value))).toEqual([]);
    });
});

test("an input gets only the limits that its setting has", () => {
    expect(limitsOf(OVERLAY_SETTING_RULES.border.width)).toEqual({min: 0.5, max: 30});
    expect(limitsOf(OVERLAY_SETTING_RULES.grid.width as NumberRule)).toEqual({min: 0.001});
});
