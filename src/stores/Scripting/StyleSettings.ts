import {runInAction} from "mobx";

import {type WorkspaceWcsOverlayText} from "models";
import {type AppStore, describeRule, isValidSetting, OVERLAY_SETTING_RULES, OVERLAY_TEXT_RULES, type SettingRule, type WcsOverlayConfig} from "stores";

import {ScriptingError} from "./ScriptingJob";

type Rules = Readonly<Record<string, SettingRule>>;
/** A store with a setter for each of its settings, such as `setCustomColor` for `hasCustomColor`. */
type StoreWithSetters = Record<string, (value: unknown) => void>;

/** Returns the name of the setter of a setting. */
function setterOf(key: string): string {
    const name = key.replace(/^(is|has|should)(?=[A-Z])/, "");
    return `set${name[0].toUpperCase()}${name.slice(1)}`;
}

/** @throws A `ScriptingError` when the value holds no settings. */
function checkObject(value: unknown, parameter: string): asserts value is Record<string, unknown> {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
        throw new ScriptingError("invalid_settings", "Give the settings as an object", parameter);
    }
}

/** @throws A `ScriptingError` for the first setting that does not exist, or that cannot have its value. */
function checkSettings(settings: unknown, rules: Rules, parameter: string): asserts settings is Record<string, unknown> {
    checkObject(settings, parameter);
    for (const [key, value] of Object.entries(settings)) {
        if (!Object.hasOwn(rules, key)) {
            throw new ScriptingError("invalid_settings", `There is no setting ${key}. The settings are: ${Object.keys(rules).join(", ")}`, `${parameter}.${key}`);
        }
        if (!isValidSetting(rules[key], value)) {
            throw new ScriptingError("invalid_settings", `${key} must be ${describeRule(rules[key])}`, `${parameter}.${key}`);
        }
    }
}

function applySettings(store: object, settings: Record<string, unknown>) {
    Object.entries(settings).forEach(([key, value]) => (store as StoreWithSetters)[setterOf(key)](value));
}

/** The rules of each section. The coordinate system is left out, because changing it can ask the user a question. */
const OVERLAY_RULES: Readonly<Record<string, Rules>> = Object.fromEntries(
    Object.entries(OVERLAY_SETTING_RULES).map(([section, rules]) => {
        const all: Record<string, SettingRule> = {...rules, ...(OVERLAY_TEXT_RULES as Record<string, Rules>)[section]};
        if (section === "global") {
            delete all.system;
        }
        return [section, all];
    })
);

/** The settings of the WCS overlay, by section. A setting that is left out keeps its value. */
export type WcsOverlaySettings = {[S in Exclude<keyof WcsOverlayConfig, "isVisible">]?: Partial<WcsOverlayConfig[S]> & (S extends keyof WorkspaceWcsOverlayText ? Partial<WorkspaceWcsOverlayText[S]> : unknown)};

/**
 * Changes settings of the WCS overlay, with the limits of the settings panel.
 *
 * @throws A `ScriptingError` for a setting that does not exist, or that cannot have its value. Then nothing has changed.
 */
export function setWcsOverlay({overlaySettings}: AppStore, settings: WcsOverlaySettings): void {
    checkObject(settings, "settings");
    const sections = Object.entries(settings);
    for (const [section, values] of sections) {
        if (!Object.hasOwn(OVERLAY_RULES, section)) {
            throw new ScriptingError("invalid_settings", `The WCS overlay has no ${section}. It has: ${Object.keys(OVERLAY_RULES).join(", ")}`, `settings.${section}`);
        }
        checkSettings(values, OVERLAY_RULES[section], `settings.${section}`);
    }
    runInAction(() => sections.forEach(([section, values]) => applySettings(overlaySettings[section as keyof WcsOverlaySettings], values as Record<string, unknown>)));
}
