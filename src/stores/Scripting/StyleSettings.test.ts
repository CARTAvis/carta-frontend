import {AppStore, OVERLAY_SETTING_RULES, OVERLAY_TEXT_RULES, ScriptingStore, type SettingRule} from "stores";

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
