import Ajv from "ajv";
import {CARTA} from "carta-protobuf";
import {comparer, flowResult} from "mobx";

import {AppToaster} from "components/Shared/toaster";
import {type FrameScaling, PreferenceKeys} from "enums";
import {type AppStore} from "stores";
import type {PreferenceStore} from "stores/PreferenceStore/PreferenceStore";
import {SESSION_PREFERENCES} from "stores/PreferenceStore/SessionPreferences";
import {getScalingForParameterPreference, getScalingParameterConfig} from "utilities/scaling/scaling";

import {ScriptingError} from "./ScriptingJob";

const SCHEMA: {properties: Record<string, SchemaProperty>} = require("carta-schemas/preferences_schema_2.json");

const PreferencesValidator = new Ajv({strictTypes: false}).compile(SCHEMA);

interface SchemaProperty {
    type?: string;
    enum?: unknown[];
    minimum?: number;
    maximum?: number;
    exclusiveMinimum?: number;
    multipleOf?: number;
}

/** What a preference can be, where the schema does not say it. */
const DESCRIPTIONS: Partial<Record<PreferenceKeys, string>> = {
    [PreferenceKeys.GLOBAL_AUTO_WCS_MATCHING]: "the sum of 1 for the sky, 2 for the spectral axis and 4 for the color scale, or 0 for no matching",
    [PreferenceKeys.SILENT_FILE_SORTING_STRING]: "+ or - and one of date, filename, type and size, such as -date",
    [PreferenceKeys.LAYOUT]: "the name of a layout",
    [PreferenceKeys.REGION_TYPE]: `one of: ${[CARTA.RegionType.POINT, CARTA.RegionType.LINE, CARTA.RegionType.POLYLINE, CARTA.RegionType.RECTANGLE, CARTA.RegionType.ELLIPSE, CARTA.RegionType.ANNULUS, CARTA.RegionType.POLYGON].map(type => `${type} (${CARTA.RegionType[type].toLowerCase()})`).join(", ")}`,
    [PreferenceKeys.STATISTICS]: "a list of the numbers of extra statistics: 19 (median), 20 (median absolute deviation), 21 (interquartile range), 22 (first quartile), 23 (third quartile)",
    [PreferenceKeys.RENDER_CONFIG_FAVORITE_COLORMAPS]: 'a list of names of colormaps, such as viridis. A colormap with settings is an object, such as {"colormap": "gray", "inverted": true, "numSteps": 8}',
    [PreferenceKeys.RENDER_CONFIG_CUSTOM_COLORMAPS]: 'a list of colormaps, such as {"name": "velocity", "start": "#0000ff", "middle": "#ffffff", "end": "#ff0000"}. The middle, gamma, numSteps and favorite can be left out',
    [PreferenceKeys.CATALOG_TABLE_SEPARATOR_POSITION]: "a percentage of the height, such as 60%"
};

const MAX_SHOWN_CHANGES = 5;
const NOTICE_MS = 10_000;

/** The names of the preferences that a session cannot have a value of its own for, and how they are read. */
const USER_PREFERENCES: Partial<Record<PreferenceKeys, {label: string; valueOf: (preferences: PreferenceStore) => unknown}>> = {
    [PreferenceKeys.GLOBAL_THEME]: {label: "Global: theme", valueOf: p => p.theme},
    [PreferenceKeys.GLOBAL_AUTOLAUNCH]: {label: "Global: auto-launch file browser", valueOf: p => p.shouldAutoLaunch},
    [PreferenceKeys.GLOBAL_LAST_SESSION]: {label: "Global: last session", valueOf: p => p.lastSessionMode},
    [PreferenceKeys.GLOBAL_NUMBER_DIGITS]: {label: "Global: digits of values", valueOf: p => p.numberDigits},
    [PreferenceKeys.GLOBAL_NUMBER_NOTATION]: {label: "Global: notation of values", valueOf: p => p.numberNotation},
    [PreferenceKeys.GLOBAL_EXTRA_COORDINATE_DIGITS]: {label: "Global: digits of coordinates", valueOf: p => p.extraCoordinateDigits},
    [PreferenceKeys.GLOBAL_FILE_FILTER_MODE]: {label: "Global: file list", valueOf: p => p.fileFilterMode},
    [PreferenceKeys.GLOBAL_CURSOR_POSITION]: {label: "Global: initial cursor position", valueOf: p => p.cursorPosition},
    [PreferenceKeys.GLOBAL_ZOOM_POINT]: {label: "Global: zoom to", valueOf: p => p.zoomPoint},
    [PreferenceKeys.GLOBAL_DRAG_PANNING]: {label: "Global: drag-to-pan", valueOf: p => p.isDragPanning},
    [PreferenceKeys.GLOBAL_SPECTRAL_MATCHING_TYPE]: {label: "Global: spectral matching", valueOf: p => p.spectralMatchingType},
    [PreferenceKeys.GLOBAL_KEEP_LAST_USED_FOLDER]: {label: "Global: save last used directory", valueOf: p => p.shouldKeepLastUsedFolder},
    [PreferenceKeys.SILENT_FILE_SORTING_STRING]: {label: "File browser: sorting", valueOf: p => p.fileSortingString},
    [PreferenceKeys.SILENT_FILE_FILTERING_TYPE]: {label: "File browser: type of the filter", valueOf: p => p.fileFilteringType},
    [PreferenceKeys.LAYOUT]: {label: "Layouts: initial layout", valueOf: p => p.layout},
    [PreferenceKeys.LAYOUT_DYNAMIC_LAYOUT_ENABLE]: {label: "Layouts: dynamic layout", valueOf: p => p.isDynamicLayoutEnabled},
    [PreferenceKeys.LAYOUT_IS_HIGH_DIM_PRIORITY]: {label: "Layouts: higher dimension priority", valueOf: p => p.isHighDimPriority},
    [PreferenceKeys.PERFORMANCE_IMAGE_COMPRESSION_QUALITY]: {label: "Performance: compression quality of images", valueOf: p => p.imageCompressionQuality},
    [PreferenceKeys.PERFORMANCE_ANIMATION_COMPRESSION_QUALITY]: {label: "Performance: compression quality of animations", valueOf: p => p.animationCompressionQuality},
    [PreferenceKeys.PERFORMANCE_GPU_TILE_CACHE]: {label: "Performance: GPU tile cache size", valueOf: p => p.gpuTileCache},
    [PreferenceKeys.PERFORMANCE_SYSTEM_TILE_CACHE]: {label: "Performance: system tile cache size", valueOf: p => p.systemTileCache},
    [PreferenceKeys.PERFORMANCE_CONTOUR_COMPRESSION_LEVEL]: {label: "Performance: contour compression level", valueOf: p => p.contourCompressionLevel},
    [PreferenceKeys.PERFORMANCE_CONTOUR_CHUNK_SIZE]: {label: "Performance: contour chunk size", valueOf: p => p.contourChunkSize},
    [PreferenceKeys.PERFORMANCE_STREAM_CONTOURS_WHILE_ZOOMING]: {label: "Performance: stream image tiles while zooming", valueOf: p => p.shouldStreamContoursWhileZooming},
    [PreferenceKeys.PERFORMANCE_LOW_BAND_WIDTH_MODE]: {label: "Performance: low bandwidth mode", valueOf: p => p.isLowBandwidthMode},
    [PreferenceKeys.PERFORMANCE_STOP_ANIMATION_PLAYBACK_MINUTES]: {label: "Performance: minutes until animation playback stops", valueOf: p => p.stopAnimationPlaybackMinutes},
    [PreferenceKeys.PERFORMANCE_LIMIT_OVERLAY_REDRAW]: {label: "Performance: limit overlay redraw", valueOf: p => p.shouldLimitOverlayRedraw},
    [PreferenceKeys.PERFORMANCE_PV_PREVIEW_CUBE_SIZE_LIMIT]: {label: "Performance: PV preview cube size limit", valueOf: p => p.pvPreviewCubeSizeLimit},
    [PreferenceKeys.STATS_PANEL_ENABLED]: {label: "Performance: statistics panel", valueOf: p => p.isStatsPanelEnabled},
    [PreferenceKeys.STATS_PANEL_MODE]: {label: "Performance: mode of the statistics panel", valueOf: p => p.statsPanelMode},
    [PreferenceKeys.RENDER_CONFIG_FAVORITE_COLORMAPS]: {label: "Render: favorite colormaps", valueOf: p => [...p.favoriteColormaps, ...p.favoriteColormapStyles]},
    [PreferenceKeys.RENDER_CONFIG_CUSTOM_COLORMAPS]: {label: "Render: custom colormaps", valueOf: p => p.customColormaps},
    [PreferenceKeys.STATISTICS]: {label: "Statistics: extra quantities", valueOf: p => p.extraStatistics},
    [PreferenceKeys.CATALOG_TABLE_SEPARATOR_POSITION]: {label: "Catalog: position of the table separator", valueOf: p => p.catalogTableSeparatorPosition},
    [PreferenceKeys.CHECK_NEW_RELEASE]: {label: "Check for new releases", valueOf: p => p.shouldCheckNewRelease}
};

/** The preferences that are a permission or a consent of the user. A script can read them, and only the user can change them. */
const PERMISSIONS: Partial<Record<PreferenceKeys, (preferences: PreferenceStore) => unknown>> = {
    [PreferenceKeys.GLOBAL_CODE_SNIPPETS_ENABLED]: p => p.isCodeSnippetsEnabled,
    [PreferenceKeys.TELEMETRY_MODE]: p => p.telemetryMode,
    [PreferenceKeys.TELEMETRY_LOGGING]: p => p.isTelemetryLogging,
    [PreferenceKeys.TELEMETRY_CONSENT_SHOWN]: p => p.hasTelemetryConsentShown
};

export interface ScriptingPreference {
    /** The name as the user knows it, such as "Render: NaN color". */
    label?: string;
    /** What the preference can be, such as "a number of at least 0.5, of at most 10". */
    accepts: string;
    /** The value in effect. */
    value: unknown;
    /** Whether the value is for this session only, in place of the value that the user has stored. */
    isSessionOnly: boolean;
    /** Whether the user has stored a value, also when one for this session hides it. Otherwise the default of CARTA applies. */
    isStored: boolean;
    /** Whether a script can set the preference: for the user, for this session too, or not at all. */
    scope: "user" | "session" | "none";
}

export interface SetPreferenceOptions {
    /** Changes this session only, and leaves what the user has stored. */
    isSessionOnly?: boolean;
}

function readerOf(name: string): ((preferences: PreferenceStore) => unknown) | undefined {
    const table = [SESSION_PREFERENCES, USER_PREFERENCES].find(preferences => Object.hasOwn(preferences, name));
    if (table) {
        return table[name as PreferenceKeys]?.valueOf;
    }
    return Object.hasOwn(PERMISSIONS, name) ? PERMISSIONS[name as PreferenceKeys] : undefined;
}

function labelOf(key: PreferenceKeys): string | undefined {
    return (SESSION_PREFERENCES[key] ?? USER_PREFERENCES[key])?.label;
}

function textOf(value: unknown): string | undefined {
    if (typeof value === "boolean") {
        return value ? "on" : "off";
    }
    return typeof value === "string" || typeof value === "number" ? `${value}` : undefined;
}

/** Tells the user which stored preferences a script changed, with the old and the new values. Changes for the session only need no notice. */
function showChanges(preferenceStore: PreferenceStore, keys: PreferenceKeys[], before: unknown[]) {
    const changes = keys.flatMap((key, i) => {
        const after = readerOf(key)?.(preferenceStore);
        if (comparer.structural(before[i], after)) {
            return [];
        }
        const label = labelOf(key) ?? key;
        // The number of a WCS matching means nothing to the user.
        const [from, to] = key === PreferenceKeys.GLOBAL_AUTO_WCS_MATCHING ? [] : [textOf(before[i]), textOf(after)];
        return [from && to ? `${label}, from ${from} to ${to}` : label];
    });
    if (changes.length) {
        const rest = changes.length - MAX_SHOWN_CHANGES;
        const text = [...changes.slice(0, MAX_SHOWN_CHANGES), ...(rest > 0 ? [`and ${rest} more`] : [])].join("; ");
        AppToaster.show({icon: "cog", message: `A script changed your preferences. ${text}`, timeout: NOTICE_MS});
    }
}

/** @throws A `ScriptingError` when CARTA has no such preference for scripts. */
function keyOf(name: unknown, parameter: string): PreferenceKeys {
    if (typeof name !== "string" || !readerOf(name)) {
        throw new ScriptingError("unknown_preference", `CARTA has no preference "${name}" that a script can use`, parameter);
    }
    return name as PreferenceKeys;
}

/** @throws A `ScriptingError` when the user has to decide on the preference. */
function checkPermission(key: PreferenceKeys) {
    if (Object.hasOwn(PERMISSIONS, key)) {
        throw new ScriptingError("preference_protected", `Only the user can change the preference ${key}, in the Preferences dialog`);
    }
}

/** @throws A `ScriptingError` when a session cannot have a value of its own for the preference. */
function checkSession(key: PreferenceKeys, parameter: string) {
    if (!Object.hasOwn(SESSION_PREFERENCES, key)) {
        throw new ScriptingError("invalid_settings", `The preference ${key} cannot be set for one session only`, parameter);
    }
}

/** Returns what a preference can be, for a message such as "a number from 0.5 to 10". */
function describe(key: PreferenceKeys): string {
    const scaling = getScalingForParameterPreference(key);
    const config = scaling === undefined ? undefined : getScalingParameterConfig(scaling as FrameScaling);
    const {
        type,
        enum: choices = SESSION_PREFERENCES[key]?.isValid?.choices,
        minimum,
        maximum,
        exclusiveMinimum,
        multipleOf
    } = {...SCHEMA.properties[key], ...(config && {minimum: config.min, maximum: config.max, exclusiveMinimum: undefined})};
    const special = DESCRIPTIONS[key];
    if (special) {
        return special;
    }
    if (type === "boolean" || choices?.every(choice => typeof choice === "boolean")) {
        return "true or false";
    }
    if (choices) {
        return `one of: ${choices.join(", ")}`;
    }
    if (type !== "integer" && type !== "number") {
        const isAllowed = SESSION_PREFERENCES[key]?.isValid;
        if (isAllowed?.("#808080")) {
            return `a color, such as #808080${isAllowed("auto-blue") ? " or auto-blue, which fits the theme" : ""}`;
        }
        return isAllowed?.("viridis") ? "the name of a color map, such as viridis" : "a value that the Preferences dialog offers";
    }
    const limits = [
        minimum === undefined ? "" : `of at least ${minimum}`,
        exclusiveMinimum === undefined ? "" : `above ${exclusiveMinimum}`,
        maximum === undefined ? "" : `of at most ${maximum}`,
        multipleOf === undefined ? "" : `a multiple of ${multipleOf}`
    ].filter(Boolean);
    return [`a ${type === "integer" ? "whole " : ""}number`, limits.join(", ")].filter(Boolean).join(" ");
}

function isValid({layoutStore}: AppStore, key: PreferenceKeys, value: unknown): boolean {
    if (value === undefined || value === null || (key in SCHEMA.properties && !PreferencesValidator({version: 2, [key]: value})) || SESSION_PREFERENCES[key]?.isValid?.(value) === false) {
        return false;
    }
    const scaling = getScalingForParameterPreference(key);
    if (scaling !== undefined) {
        const config = getScalingParameterConfig(scaling);
        return typeof value === "number" && (!config || (value >= config.min && value <= config.max));
    }
    return key !== PreferenceKeys.LAYOUT || layoutStore.layoutExists(value as string);
}

/** Lists the preferences that a script can read, by name, or only the given ones. */
export function getPreferences({preferenceStore}: AppStore, names?: string[] | null): Record<string, ScriptingPreference> {
    if (names !== undefined && names !== null && !Array.isArray(names)) {
        throw new ScriptingError("invalid_settings", "Give the names as a list", "names");
    }
    const keys = names?.map((name, i) => keyOf(name, `names[${i}]`)) ?? ([SESSION_PREFERENCES, USER_PREFERENCES, PERMISSIONS].flatMap(table => Object.keys(table)) as PreferenceKeys[]);
    return Object.fromEntries(
        keys.map(key => [
            key,
            {
                label: labelOf(key),
                accepts: describe(key),
                value: readerOf(key)?.(preferenceStore) ?? null,
                isSessionOnly: preferenceStore.sessionPreferences.has(key),
                isStored: preferenceStore.preferences.has(key),
                scope: Object.hasOwn(PERMISSIONS, key) ? "none" : Object.hasOwn(SESSION_PREFERENCES, key) ? "session" : "user"
            }
        ])
    );
}

/**
 * Sets a preference: for the user, who keeps it after the session, or for this session only.
 *
 * @throws A `ScriptingError` when the preference does not exist, when only the user can change it, or when it cannot have the value. Then
 *         nothing has changed. Also when the storage refuses the value.
 */
export async function setPreference(appStore: AppStore, name: string, value: unknown, {isSessionOnly = false}: SetPreferenceOptions = {}): Promise<void> {
    const {preferenceStore} = appStore;
    const key = keyOf(name, "name");
    checkPermission(key);
    if (isSessionOnly) {
        checkSession(key, "name");
    }
    if (!isValid(appStore, key, value)) {
        throw new ScriptingError("invalid_settings", key === PreferenceKeys.LAYOUT ? `There is no layout "${value}"` : `The preference ${key} must be ${describe(key)}`, "value");
    }
    if (isSessionOnly) {
        preferenceStore.setSessionValue(key, value);
        return;
    }
    const before = [readerOf(key)?.(preferenceStore)];
    let next = value;
    if (key === PreferenceKeys.GLOBAL_AUTO_WCS_MATCHING) {
        // The store switches the given types on or off, so give it the ones that differ.
        preferenceStore.clearSessionValues([key]);
        next = (value as number) ^ preferenceStore.autoWCSMatching;
    }
    const isStored = await flowResult(preferenceStore.setPreference(key, next));
    showChanges(preferenceStore, [key], before);
    if (!isStored) {
        throw new ScriptingError("storage_failed", `The preference ${key} could not be stored. It has its new value in this session only`);
    }
}

/**
 * Sets preferences back to their defaults, or, for this session only, to the values that the user has stored.
 *
 * @throws A `ScriptingError` for a preference that does not exist or that only the user can change. Then nothing has changed. Also when
 *         the storage fails.
 */
export async function resetPreferences({preferenceStore}: AppStore, names: string[], {isSessionOnly = false}: SetPreferenceOptions = {}): Promise<void> {
    if (!Array.isArray(names)) {
        throw new ScriptingError("invalid_settings", "Give the names as a list", "names");
    }
    const keys = names.map((name, i) => {
        const key = keyOf(name, `names[${i}]`);
        checkPermission(key);
        if (isSessionOnly) {
            checkSession(key, `names[${i}]`);
        }
        return key;
    });
    if (isSessionOnly) {
        preferenceStore.clearSessionValues(keys);
        return;
    }
    const before = keys.map(key => readerOf(key)?.(preferenceStore));
    const isStored = !keys.length || (await flowResult(preferenceStore.clearPreferences(keys)));
    showChanges(preferenceStore, keys, before);
    if (!isStored) {
        throw new ScriptingError("storage_failed", "The preferences could not be reset in the storage. They have their defaults in this session only");
    }
}
