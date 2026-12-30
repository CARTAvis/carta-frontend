import type {CARTA} from "carta-protobuf";
import {runInAction} from "mobx";

import {type WorkspaceWcsOverlayText} from "models";
import {type AppStore, OVERLAY_SETTING_RULES, OVERLAY_TEXT_RULES, type WcsOverlayConfig} from "stores";
import {type PointAnnotationStore, type RegionStore, regionStyleRulesOf, ROTATION_UNSUPPORTED_MESSAGE} from "stores/Frame";
import {describeRule, isValidSetting, type SettingRule} from "utilities/settings/settingRules";

import {imageOf} from "./ImageSettings";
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
export function checkObject(value: unknown, parameter: string): asserts value is Record<string, unknown> {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
        throw new ScriptingError("invalid_settings", "Give the settings as an object", parameter);
    }
}

/** @throws A `ScriptingError` for the first setting that does not exist, or that cannot have its value. */
export function checkSettings(settings: unknown, rules: Rules, parameter: string): asserts settings is Record<string, unknown> {
    checkObject(settings, parameter);
    for (const [key, value] of Object.entries(settings)) {
        if (!Object.hasOwn(rules, key)) {
            throw new ScriptingError("invalid_settings", `There is no setting ${key}. The settings are: ${Object.keys(rules).join(", ")}`, `${parameter}.${key}`);
        }
        const rule = rules[key];
        if (!isValidSetting(rule, value)) {
            // Name the coordinate of an offset that is wrong.
            const wrongPart = rule.kind === "offset" && value && typeof value === "object" ? Object.entries(value).find(([axis, coordinate]) => !isValidSetting(rule, {[axis]: coordinate}))?.[0] : undefined;
            throw new ScriptingError("invalid_settings", `${key} must be ${describeRule(rule)}`, `${parameter}.${key}${wrongPart ? `.${wrongPart}` : ""}`);
        }
    }
}

/** Gives each setting to the setter of its store. */
export function applySettings(store: object, settings: Record<string, unknown>) {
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

/** The styles whose setter does not take the value alone. */
const REGION_SETTERS: Record<string, (region: any, value: any) => void> = {
    northLabel: (region, label: string) => region.setLabel(label, true),
    eastLabel: (region, label: string) => region.setLabel(label, false)
};

function applyOffset(region: RegionStore, key: string, {x, y}: {x?: number; y?: number}) {
    const setter = (region as unknown as Record<string, (offset: number, isX: boolean) => void>)[setterOf(key)];
    if (x !== undefined) {
        setter(x, true);
    }
    if (y !== undefined) {
        setter(y, false);
    }
}

/**
 * Rotates a region.
 *
 * @throws A `ScriptingError` when the image has no such region, or when CARTA cannot rotate it, because the pixels are not square.
 */
export function setRegionRotation(appStore: AppStore, fileId: number, regionId: number, rotation: number): void {
    const frame = imageOf(appStore, fileId);
    const region = frame.getRegion(regionId);
    if (!region) {
        throw new ScriptingError("unsupported_region", `Image ${fileId} has no region with the ID ${regionId}`);
    }
    if (!Number.isFinite(rotation)) {
        throw new ScriptingError("invalid_settings", "The rotation must be a number", "rotation");
    }
    if (!(frame.spatialReference ?? frame).hasSquarePixels && rotation % 360 !== 0) {
        throw new ScriptingError("rotation_unsupported", ROTATION_UNSUPPORTED_MESSAGE, "rotation");
    }
    region.setRotation(rotation);
}

/**
 * Changes styles of a region or an annotation, with the limits of the Region dialog.
 *
 * @throws A `ScriptingError` when the image has no such region, for a style that this kind of region does not have, or for one that cannot
 *         have its value. Then nothing has changed.
 */
export function setRegionStyle(appStore: AppStore, fileId: number, regionId: number, settings: Record<string, unknown>): void {
    const region = imageOf(appStore, fileId).getRegion(regionId);
    if (!region) {
        throw new ScriptingError("unsupported_region", `Image ${fileId} has no region with the ID ${regionId}`);
    }
    const rules = regionStyleRulesOf(region.regionType);
    checkSettings(settings, rules, "settings");
    runInAction(() => {
        for (const [key, value] of Object.entries(settings)) {
            if (rules[key].kind === "offset") {
                applyOffset(region, key, value as {x?: number; y?: number});
            } else if (key === "pointShape" && settings.pointWidth === undefined) {
                (region as PointAnnotationStore).changePointShape(value as CARTA.PointAnnotationShape, appStore.preferenceStore);
            } else if (REGION_SETTERS[key]) {
                REGION_SETTERS[key](region, value);
            } else {
                applySettings(region, {[key]: value});
            }
        }
    });
}
