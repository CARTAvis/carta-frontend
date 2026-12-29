import {type SpectralSystem, SpectralType, type SpectralUnit} from "enums";
import {type FrameStore} from "stores/Frame";

import {ScriptingError} from "./ScriptingJob";

/** A channel range, given as spectral values. */
export interface SpectralRangeSettings {
    min: number;
    max: number;
    /** The spectral type of the values. The default is the type that the image shows. */
    type?: SpectralType;
    /**
     * The unit of the values. The default is the unit that the image shows, when `type` is the type
     * that the image shows. Otherwise the default is the first unit that the image supports for
     * `type`.
     */
    unit?: SpectralUnit;
    /** The spectral system of the values. The default is the system that the image shows. */
    system?: SpectralSystem;
}

/**
 * The channels that a job uses. Give `channels` or `spectralRange`, not both. Give neither to use
 * all channels.
 */
export interface ChannelSettings {
    /** The first and last channel, as channel indices. */
    channels?: {min: number; max: number};
    spectralRange?: SpectralRangeSettings;
}

/** Returns the argument that gives the channels, for an error about them. */
export function channelParameterOf({spectralRange}: ChannelSettings): string {
    return spectralRange ? "settings.spectralRange" : "settings.channels";
}

/**
 * Returns the channel range of a job as channel indices, with the smaller index first. Returns
 * nothing when the settings give no range.
 *
 * @throws A `ScriptingError` when the settings give both channels and spectral values, or a range that the image
 *         cannot use.
 */
export function channelRangeOf(frame: FrameStore, settings: ChannelSettings): {min: number; max: number} | undefined {
    const {channels, spectralRange} = settings;
    if (channels && spectralRange) {
        throw new ScriptingError("invalid_settings", "Give either channels or a spectral range, not both");
    }
    if (channels) {
        const isChannel = (value: unknown) => Number.isInteger(value) && (value as number) >= 0 && (value as number) < frame.numChannels;
        if (!isChannel(channels.min) || !isChannel(channels.max)) {
            throw new ScriptingError("invalid_settings", `The channels must be from 0 to ${frame.numChannels - 1}`, "settings.channels");
        }
        return {min: Math.min(channels.min, channels.max), max: Math.max(channels.min, channels.max)};
    }
    if (!spectralRange) {
        return undefined;
    }
    const type = spectralRange.type ?? frame.spectralType;
    const supported = Array.from(frame.spectralCoordsSupported?.values() ?? []);
    let unit = spectralRange.unit ?? (type === frame.spectralType ? frame.spectralUnit : supported.find(coord => coord.type === type)?.unit) ?? null;
    if (type === SpectralType.CHANNEL) {
        unit = null;
    }
    if (type !== SpectralType.CHANNEL && !supported.some(coord => coord.type === type && coord.unit === unit)) {
        throw new ScriptingError(
            "invalid_settings",
            `The image does not support the spectral type ${type} with the unit ${unit}`,
            supported.some(coord => coord.type === type) ? "settings.spectralRange.unit" : "settings.spectralRange.type"
        );
    }
    const system = spectralRange.system ?? frame.spectralSystem;
    const systems = frame.spectralSystemsSupported ?? [];
    if (spectralRange.system && !systems.includes(spectralRange.system)) {
        throw new ScriptingError("invalid_settings", `The image does not support the spectral system ${spectralRange.system}`, "settings.spectralRange.system");
    }
    const start = frame.findChannelPositionInCoordinate(spectralRange.min, type, unit, system);
    const end = frame.findChannelPositionInCoordinate(spectralRange.max, type, unit, system);
    if (start === undefined || end === undefined) {
        throw new ScriptingError("invalid_settings", "The spectral range cannot be converted to channels", "settings.spectralRange");
    }
    // A range that only partly covers the channels uses the channels it covers.
    const last = frame.numChannels - 1;
    const [low, high] = [Math.min(start, end), Math.max(start, end)];
    if (high < -0.5 || low > last + 0.5) {
        throw new ScriptingError("invalid_settings", `The spectral range is outside the channels of the image, which are from 0 to ${last}`, "settings.spectralRange");
    }
    const channelOf = (position: number) => Math.min(Math.max(Math.round(position), 0), last);
    return {min: channelOf(low), max: channelOf(high)};
}
