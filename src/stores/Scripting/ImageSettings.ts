import {runInAction} from "mobx";

import {type AppStore, ChannelMapStore} from "stores";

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
