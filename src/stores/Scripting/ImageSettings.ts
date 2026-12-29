import {runInAction} from "mobx";

import {FrameScaling} from "enums";
import {type AppStore, ChannelMapStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {getScalingParameterConfig, SUPPORTED_SCALING_TYPES} from "utilities";

import {ScriptingError} from "./ScriptingJob";

// The setters of the stores, which the GUI uses, ignore or clamp a value that is not valid. The functions here take all values of one
// action, refuse it before anything changes, and then use those setters.

/** The settings of the channel map. A setting that is left out keeps its value. */
export interface ChannelMapSettings {
    /** The channel in the top-left corner. */
    startChannel?: number;
    /** The step between the channels. */
    step?: number;
    columns?: number;
    rows?: number;
}

/** @throws A `ScriptingError` when the settings are not an object. */
function checkSettingsGiven(settings: unknown) {
    if (!settings || typeof settings !== "object" || Array.isArray(settings)) {
        throw new ScriptingError("invalid_settings", "Give the settings as an object", "settings");
    }
}

function isWholeNumberIn(value: unknown, min: number, max: number): boolean {
    return Number.isInteger(value) && (value as number) >= min && (value as number) <= max;
}

/**
 * Sets the channels and the grid of the channel map, also while the map is not shown.
 *
 * @throws A `ScriptingError` when a setting is not valid for the displayed image. Then nothing has changed.
 */
export function setChannelMap({channelMapStore: map}: AppStore, settings: ChannelMapSettings): void {
    checkSettingsGiven(settings);
    const {startChannel, step, columns, rows} = settings;
    if (startChannel !== undefined) {
        if (!map.displayedFrame) {
            throw new ScriptingError("image_not_open", "No image is open, so there is no channel to start with", "settings.startChannel");
        }
        const last = map.totalChannelNum - 1;
        if (!isWholeNumberIn(startChannel, 0, last)) {
            throw new ScriptingError("invalid_settings", `${startChannel} is not a channel of the image, which has the channels 0 to ${last}`, "settings.startChannel");
        }
    }
    if (step !== undefined && !isWholeNumberIn(step, 1, map.maxChannelStep)) {
        const reason = map.displayedFrame ? "from the first channel of the image to its last one" : "because no image is open";
        throw new ScriptingError("invalid_settings", `The step must be a whole number from 1 to ${map.maxChannelStep}, ${reason}`, "settings.step");
    }
    for (const [name, value] of Object.entries({columns, rows})) {
        if (value !== undefined && !isWholeNumberIn(value, 1, ChannelMapStore.MAX_GRID_SIZE)) {
            throw new ScriptingError("invalid_settings", `The number of ${name} must be a whole number from 1 to ${ChannelMapStore.MAX_GRID_SIZE}`, `settings.${name}`);
        }
    }
    runInAction(() => {
        if (step !== undefined) {
            map.setChannelStep(step);
        }
        if (columns !== undefined) {
            map.setNumColumns(columns);
        }
        if (rows !== undefined) {
            map.setNumRows(rows);
        }
        if (startChannel !== undefined) {
            map.setStartChannel(startChannel);
        }
    });
}

/** The settings of the raster scaling. A setting that is left out keeps its value. */
export interface RasterScalingSettings {
    scaling?: FrameScaling;
    /** The alpha of `scaling`, or of the scaling that the image has. Only some scalings use one. */
    alpha?: number;
    /** The gamma of the gamma scaling. It can be set while another scaling is used. */
    gamma?: number;
}

/** @throws A `ScriptingError` when no image has the file ID `fileId`. */
function imageOf(appStore: AppStore, fileId: number): FrameStore {
    const frame = appStore.frames.find(f => f.frameInfo.fileId === fileId);
    if (!frame) {
        throw new ScriptingError("image_not_open", `No image with the file ID ${fileId} is open`);
    }
    return frame;
}

/** @throws A `ScriptingError` when the value is not in the range that the GUI has for the parameter of the scaling. */
function checkScalingParameter(name: "alpha" | "gamma", scaling: FrameScaling, value: unknown) {
    const config = getScalingParameterConfig(scaling);
    if (config && !(typeof value === "number" && value >= config.min && value <= config.max)) {
        throw new ScriptingError("invalid_settings", `The ${name} of the ${FrameScaling[scaling]} scaling must be a number from ${config.min} to ${config.max}`, `settings.${name}`);
    }
}

/**
 * Sets the scaling of the raster image, with its parameter.
 *
 * @throws A `ScriptingError` when the image is not open, or when a setting is not valid. Then nothing has changed.
 */
export function setRasterScaling(appStore: AppStore, fileId: number, settings: RasterScalingSettings): void {
    const {renderConfig} = imageOf(appStore, fileId);
    checkSettingsGiven(settings);
    const {scaling, alpha, gamma} = settings;
    if (scaling !== undefined && !SUPPORTED_SCALING_TYPES.has(scaling)) {
        throw new ScriptingError("invalid_settings", `CARTA has no scaling ${scaling}`, "settings.scaling");
    }
    if (alpha !== undefined) {
        const usedScaling = scaling ?? renderConfig.scaling;
        if (usedScaling === FrameScaling.GAMMA || !getScalingParameterConfig(usedScaling)) {
            throw new ScriptingError("invalid_settings", `The ${FrameScaling[usedScaling]} scaling does not use an alpha value. Only LOG, POWER, SINH and ASINH do`, "settings.alpha");
        }
        checkScalingParameter("alpha", usedScaling, alpha);
    }
    if (gamma !== undefined) {
        checkScalingParameter("gamma", FrameScaling.GAMMA, gamma);
    }
    runInAction(() => {
        if (scaling !== undefined) {
            renderConfig.setScaling(scaling);
        }
        if (alpha !== undefined) {
            renderConfig.setAlpha(alpha);
        }
        if (gamma !== undefined) {
            renderConfig.setGamma(gamma);
        }
    });
}
