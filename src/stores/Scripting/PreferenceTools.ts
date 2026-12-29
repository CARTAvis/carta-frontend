import Ajv from "ajv";
import {flowResult} from "mobx";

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

/** How the preferences are read that a session cannot have a value of its own for. */
const USER_PREFERENCES: Partial<Record<PreferenceKeys, (preferences: PreferenceStore) => unknown>> = {
    [PreferenceKeys.GLOBAL_THEME]: p => p.theme,
    [PreferenceKeys.GLOBAL_AUTOLAUNCH]: p => p.shouldAutoLaunch,
    [PreferenceKeys.GLOBAL_LAST_SESSION]: p => p.lastSessionMode,
    [PreferenceKeys.GLOBAL_NUMBER_DIGITS]: p => p.numberDigits,
    [PreferenceKeys.GLOBAL_NUMBER_NOTATION]: p => p.numberNotation,
    [PreferenceKeys.GLOBAL_EXTRA_COORDINATE_DIGITS]: p => p.extraCoordinateDigits,
    [PreferenceKeys.GLOBAL_FILE_FILTER_MODE]: p => p.fileFilterMode,
    [PreferenceKeys.GLOBAL_CURSOR_POSITION]: p => p.cursorPosition,
    [PreferenceKeys.GLOBAL_ZOOM_POINT]: p => p.zoomPoint,
    [PreferenceKeys.GLOBAL_DRAG_PANNING]: p => p.isDragPanning,
    [PreferenceKeys.GLOBAL_SPECTRAL_MATCHING_TYPE]: p => p.spectralMatchingType,
    [PreferenceKeys.GLOBAL_KEEP_LAST_USED_FOLDER]: p => p.shouldKeepLastUsedFolder,
    [PreferenceKeys.SILENT_FILE_SORTING_STRING]: p => p.fileSortingString,
    [PreferenceKeys.SILENT_FILE_FILTERING_TYPE]: p => p.fileFilteringType,
    [PreferenceKeys.LAYOUT]: p => p.layout,
    [PreferenceKeys.LAYOUT_DYNAMIC_LAYOUT_ENABLE]: p => p.isDynamicLayoutEnabled,
    [PreferenceKeys.LAYOUT_IS_HIGH_DIM_PRIORITY]: p => p.isHighDimPriority,
    [PreferenceKeys.PERFORMANCE_IMAGE_COMPRESSION_QUALITY]: p => p.imageCompressionQuality,
    [PreferenceKeys.PERFORMANCE_ANIMATION_COMPRESSION_QUALITY]: p => p.animationCompressionQuality,
    [PreferenceKeys.PERFORMANCE_GPU_TILE_CACHE]: p => p.gpuTileCache,
    [PreferenceKeys.PERFORMANCE_SYSTEM_TILE_CACHE]: p => p.systemTileCache,
    [PreferenceKeys.PERFORMANCE_CONTOUR_COMPRESSION_LEVEL]: p => p.contourCompressionLevel,
    [PreferenceKeys.PERFORMANCE_CONTOUR_CHUNK_SIZE]: p => p.contourChunkSize,
    [PreferenceKeys.PERFORMANCE_STREAM_CONTOURS_WHILE_ZOOMING]: p => p.shouldStreamContoursWhileZooming,
    [PreferenceKeys.PERFORMANCE_LOW_BAND_WIDTH_MODE]: p => p.isLowBandwidthMode,
    [PreferenceKeys.PERFORMANCE_STOP_ANIMATION_PLAYBACK_MINUTES]: p => p.stopAnimationPlaybackMinutes,
    [PreferenceKeys.PERFORMANCE_LIMIT_OVERLAY_REDRAW]: p => p.shouldLimitOverlayRedraw,
    [PreferenceKeys.PERFORMANCE_PV_PREVIEW_CUBE_SIZE_LIMIT]: p => p.pvPreviewCubeSizeLimit,
    [PreferenceKeys.STATS_PANEL_ENABLED]: p => p.isStatsPanelEnabled,
    [PreferenceKeys.STATS_PANEL_MODE]: p => p.statsPanelMode,
    [PreferenceKeys.STATISTICS]: p => p.extraStatistics,
    [PreferenceKeys.CATALOG_TABLE_SEPARATOR_POSITION]: p => p.catalogTableSeparatorPosition,
    [PreferenceKeys.CHECK_NEW_RELEASE]: p => p.shouldCheckNewRelease
};

/** The preferences that are a permission or a consent of the user. A script can read them, and only the user can change them. */
const PERMISSIONS: Partial<Record<PreferenceKeys, (preferences: PreferenceStore) => unknown>> = {
    [PreferenceKeys.GLOBAL_CODE_SNIPPETS_ENABLED]: p => p.isCodeSnippetsEnabled,
    [PreferenceKeys.TELEMETRY_MODE]: p => p.telemetryMode,
    [PreferenceKeys.TELEMETRY_LOGGING]: p => p.isTelemetryLogging,
    [PreferenceKeys.TELEMETRY_CONSENT_SHOWN]: p => p.hasTelemetryConsentShown
};

export interface ScriptingPreference {
    /** The value in effect. */
    value: unknown;
    /** Whether the value is for this session only, in place of the value that the user has stored. */
    isSessionOnly: boolean;
    /** Whether a script can set the preference: for the user, for this session too, or not at all. */
    scope: "user" | "session" | "none";
}

export interface SetPreferenceOptions {
    /** Changes this session only, and leaves what the user has stored. */
    isSessionOnly?: boolean;
}

function readerOf(name: string): ((preferences: PreferenceStore) => unknown) | undefined {
    const tables = [USER_PREFERENCES, PERMISSIONS];
    if (Object.hasOwn(SESSION_PREFERENCES, name)) {
        return SESSION_PREFERENCES[name as PreferenceKeys]?.valueOf;
    }
    return tables.find(table => Object.hasOwn(table, name))?.[name as PreferenceKeys];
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
    const {type, enum: choices, minimum, maximum, exclusiveMinimum, multipleOf} = {...SCHEMA.properties[key], ...(config && {minimum: config.min, maximum: config.max, exclusiveMinimum: undefined})};
    if (choices) {
        return `one of: ${choices.join(", ")}`;
    }
    if (type === "boolean") {
        return "true or false";
    }
    if (type !== "integer" && type !== "number") {
        return "a value that the Preferences dialog offers";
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
                value: readerOf(key)?.(preferenceStore) ?? null,
                isSessionOnly: preferenceStore.sessionPreferences.has(key),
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
    let next = value;
    if (key === PreferenceKeys.GLOBAL_AUTO_WCS_MATCHING) {
        // The store switches the given types on or off, so give it the ones that differ.
        preferenceStore.clearSessionValues([key]);
        next = (value as number) ^ preferenceStore.autoWCSMatching;
    }
    if (!(await flowResult(preferenceStore.setPreference(key, next)))) {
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
    } else if (keys.length && !(await flowResult(preferenceStore.clearPreferences(keys)))) {
        throw new ScriptingError("storage_failed", "The preferences could not be reset in the storage. They have their defaults in this session only");
    }
}
