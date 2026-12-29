import {CARTA} from "carta-protobuf";

import {formatChannelAxisValue, otherChannelAxisOf} from "utilities/axis/channelAxis";

/** What an axis is used for. An axis without another use stays at one place. */
export type AxisRole = "x" | "y" | "channel" | "polarization" | "fixed";

export const ROLE_LABELS: Readonly<Record<AxisRole, string>> = {x: "Horizontal (X)", y: "Vertical (Y)", channel: "Channel", polarization: "Polarization", fixed: "Slider"};

/** The uses of the axes of a file, in its order, and the places on the axes that are fixed. */
export interface AxisUse {
    role: AxisRole;
    /** The place on the axis, from 0. It only matters while the axis is fixed. */
    index: number;
}

export interface AxisPreset {
    label: string;
    uses: AxisUse[];
    /** Whether it shows the sky with its usual channels */
    isSky: boolean;
}

type Axes = readonly CARTA.ImageAxis.$Properties[];

function lengthOf(axis: CARTA.ImageAxis.$Properties | undefined): number {
    return axis?.length ?? 0;
}

/** Returns the short name of an axis, such as "RA" for "RA---SIN". An axis without a name has its number in the file, from 1. */
export function axisLabelOf(axes: Axes, index: number): string {
    return axes[index]?.type?.trim().replace(/-+\w*$/, "") || `Axis ${index + 1}`;
}

/** Whether a file has more than the usual axes, so that the user can want to choose them before it is opened. */
export function hasUnusualAxes(axes: Axes): boolean {
    const long = axes.filter(axis => lengthOf(axis) > 1);
    const [first, second] = long.map(({kind}) => kind);
    const hasSkyFirst = first === CARTA.AxisKind.AXIS_LONGITUDE && second === CARTA.AxisKind.AXIS_LATITUDE;
    const others = long.slice(2).filter(({kind}) => kind !== CARTA.AxisKind.AXIS_STOKES);
    return long.length > 2 && (others.length > 1 || others.some(({kind}) => kind !== CARTA.AxisKind.AXIS_SPECTRAL) || !hasSkyFirst);
}

/** Whether an image has an axis that could be shown in place of another one. */
export function hasOtherUses(axes: Axes): boolean {
    return axes.filter(axis => lengthOf(axis) > 1).length > 2;
}

/** Returns the use of each axis. An axis of the sky that gets fixed starts at the center of the image, because its first pixel often has no data. */
export function usesOfSelection(axes: Axes, selection: CARTA.ImageAxesSelection.$Properties | null | undefined): AxisUse[] {
    const positions = new Map((selection?.positions ?? []).map(({axis, index}) => [axis ?? 0, index ?? 0]));
    const {x = 0, y = 1, channel, stokes} = selection ?? {};
    const roleOf = (i: number): AxisRole => (i === x ? "x" : i === y ? "y" : i === channel ? "channel" : i === stokes ? "polarization" : "fixed");
    return axes.map((axis, i) => ({role: roleOf(i), index: positions.get(i) ?? (axis.kind === CARTA.AxisKind.AXIS_LONGITUDE || axis.kind === CARTA.AxisKind.AXIS_LATITUDE ? Math.floor(lengthOf(axis) / 2) : 0)}));
}

export function selectionOfUses(axes: Axes, uses: readonly AxisUse[]): CARTA.ImageAxesSelection.$Properties {
    const axisOf = (role: AxisRole) => uses.findIndex(use => use.role === role);
    const [channel, stokes] = [axisOf("channel"), axisOf("polarization")];
    return {
        x: axisOf("x"),
        y: axisOf("y"),
        ...(channel < 0 ? {} : {channel}),
        ...(stokes < 0 ? {} : {stokes}),
        positions: uses.flatMap(({role, index}, axis) => (role === "fixed" && lengthOf(axes[axis]) > 1 ? [{axis, index}] : []))
    };
}

/** Whether an axis can get a use. The two shown axes always have to be there, and only a polarization axis can be one. */
export function canHaveRole(axes: Axes, uses: readonly AxisUse[], axis: number, role: AxisRole): boolean {
    const own = uses[axis].role;
    if (role === own) {
        return true;
    }
    const holder = uses.findIndex(use => use.role === role);
    const isAllowed = (index: number, wanted: AxisRole) => (wanted === "x" || wanted === "y" ? lengthOf(axes[index]) > 1 : wanted !== "polarization" || axes[index]?.kind === CARTA.AxisKind.AXIS_STOKES);
    if (!isAllowed(axis, role)) {
        return false;
    }
    if (own !== "x" && own !== "y") {
        return true;
    }
    // The other axis takes the place of this one on the screen.
    return role !== "fixed" && holder >= 0 && isAllowed(holder, own);
}

/** Gives an axis another use. The axis that had it takes the use that this one had, or is fixed if it cannot have it. */
export function withRole(axes: Axes, uses: readonly AxisUse[], axis: number, role: AxisRole): AxisUse[] {
    if (!canHaveRole(axes, uses, axis, role)) {
        return [...uses];
    }
    const own = uses[axis].role;
    return uses.map((use, i) => {
        if (i === axis) {
            return {...use, role};
        }
        if (role !== "fixed" && use.role === role) {
            return {...use, role: own === "polarization" && axes[i].kind !== CARTA.AxisKind.AXIS_STOKES ? "fixed" : own};
        }
        return use;
    });
}

/** Returns the usual uses that fit the axes, without those that would be the same. */
export function presetsOf(axes: Axes): AxisPreset[] {
    const kinds = CARTA.AxisKind;
    const find = (kind: CARTA.AxisKind) => axes.findIndex(axis => axis.kind === kind && lengthOf(axis) > 1);
    const [longitude, latitude, spectral, time, stokes] = [kinds.AXIS_LONGITUDE, kinds.AXIS_LATITUDE, kinds.AXIS_SPECTRAL, kinds.AXIS_TIME, kinds.AXIS_STOKES].map(find);
    const hasSky = longitude >= 0 && latitude >= 0;
    const name = (index: number) => axisLabelOf(axes, index);
    const presets: AxisPreset[] = [];
    const add = (label: string, x: number, y: number, channel: number) => {
        const isUsed = [x, y, channel].includes(stokes);
        const uses = usesOfSelection(axes, {x, y, channel: channel < 0 ? undefined : channel, stokes: stokes < 0 || isUsed ? undefined : stokes});
        if (!presets.some(preset => preset.uses.every(({role}, i) => role === uses[i].role))) {
            presets.push({label, uses, isSky: label.startsWith("Sky (")});
        }
    };
    /** The axis to step through: the first of these that has no other use, or else the first long one in the file */
    const channelBeside = (x: number, y: number, preferred: number[]) => [...preferred, ...axes.keys()].find(index => index >= 0 && ![x, y, stokes].includes(index) && lengthOf(axes[index]) > 1) ?? -1;
    if (hasSky) {
        add(`Sky (${name(longitude)} and ${name(latitude)})`, longitude, latitude, channelBeside(longitude, latitude, [spectral, time]));
        if (time >= 0) {
            add("Sky over time", longitude, latitude, time);
        }
    }
    if (spectral >= 0 && time >= 0) {
        add("Waterfall (frequency and time)", spectral, time, -1);
    }
    const usual = usualSelectionOf(axes);
    if (lengthOf(axes[usual.x]) > 1 && lengthOf(axes[usual.y]) > 1) {
        add("As in the file", usual.x, usual.y, usual.channel);
    }
    return presets;
}

/** Returns the value at a place of an axis for the user, such as "2020-05-31 00:00:00 UTC" or "30 s", or nothing if the file has none. */
export function valueAtPlace(axis: CARTA.ImageAxis.$Properties, index: number): string {
    const channels = otherChannelAxisOf(axis);
    if (channels.isDate) {
        return `${formatChannelAxisValue(channels, channels.values[index]).replace("T", " ")} UTC`;
    }
    return channels.unit ? formatChannelAxisValue(channels, channels.values[index]) : "";
}

/** Tells in a short sentence what the image will show, such as "Shows RA by DEC (1024 × 1024), with 128 channels of FREQ, at TIME 3." */
export function describeUses(axes: Axes, uses: readonly AxisUse[]): string {
    const axisOf = (role: AxisRole) => uses.findIndex(use => use.role === role);
    const [x, y, channel] = [axisOf("x"), axisOf("y"), axisOf("channel")];
    const name = (index: number) => axisLabelOf(axes, index);
    const channelCount = lengthOf(axes[channel]);
    const fixed = uses.flatMap(({role, index}, i) => (role === "fixed" && lengthOf(axes[i]) > 1 ? [`${name(i)} ${index}`] : []));
    const places = fixed.length > 1 ? `${fixed.slice(0, -1).join(", ")} and ${fixed[fixed.length - 1]}` : fixed[0];
    return `Shows ${name(x)} by ${name(y)} (${lengthOf(axes[x])} × ${lengthOf(axes[y])}), ${channelCount > 1 ? `with ${channelCount} channels of ${name(channel)}` : "without channels"}${places ? `, at ${places}` : ""}.`;
}

/** Returns the axes that an image shows and steps through, such as "FREQ by TIME" or "RA by DEC over TIME". */
export function axesNameOf(axes: Axes, {x, y, channel}: CARTA.ImageAxesSelection.$Properties): string {
    const name = (index: number | null | undefined) => axisLabelOf(axes, index ?? 0);
    return `${name(x)} by ${name(y)}${channel != null && lengthOf(axes[channel]) > 1 ? ` over ${name(channel)}` : ""}`;
}

/**
 * The axes that an image shows if nobody chooses them, as the backend takes them: the first two that are not Stokes or time, without
 * those with one pixel that are not on the sky. The channels are the frequencies, or else the next axis.
 */
function usualSelectionOf(axes: Axes): {x: number; y: number; channel: number} {
    const {AXIS_STOKES: stokes, AXIS_TIME: time, AXIS_LONGITUDE: longitude, AXIS_LATITUDE: latitude, AXIS_SPECTRAL: spectral} = CARTA.AxisKind;
    const kindOf = (index: number) => axes[index].kind;
    const named = Array.from(axes.keys()).filter(index => kindOf(index) !== stokes);
    const withoutTime = named.filter(index => kindOf(index) !== time);
    const candidates = withoutTime.length > 1 ? withoutTime : named;
    const good = candidates.filter(index => lengthOf(axes[index]) > 1 || kindOf(index) === longitude || kindOf(index) === latitude);
    const [x = 0, y = 1] = good.length > 1 ? good : candidates;
    const long = named.filter(index => index !== x && index !== y && lengthOf(axes[index]) > 1);
    const others = [...long.filter(index => index > y), ...long.filter(index => index < y)];
    return {x, y, channel: others.find(index => kindOf(index) === spectral) ?? others.find(index => kindOf(index) !== time) ?? others[0] ?? -1};
}

/** Whether an image shows its usual axes, so that its name does not have to tell them. */
export function isUsualSelection(axes: Axes, selection: CARTA.ImageAxesSelection.$Properties): boolean {
    const usual = usualSelectionOf(axes);
    const channel = selection.channel != null && lengthOf(axes[selection.channel]) > 1 ? selection.channel : -1;
    return (selection.x ?? 0) === usual.x && (selection.y ?? 0) === usual.y && channel === usual.channel;
}

/** Returns the way to see the sky of an image that has one but shows other axes, such as a cube whose first axis is the frequency. */
export function hiddenSkyOf(axes: Axes, selection: CARTA.ImageAxesSelection.$Properties): AxisPreset | undefined {
    const isSky = (index: number | null | undefined) => [CARTA.AxisKind.AXIS_LONGITUDE, CARTA.AxisKind.AXIS_LATITUDE].includes(axes[index ?? 0]?.kind as CARTA.AxisKind);
    return isSky(selection.x) && isSky(selection.y) ? undefined : presetsOf(axes).find(({isSky}) => isSky);
}

/** Whether a file still has the axes that were chosen for it, with more than one place on those that are shown. */
export function canUseAxes(axes: Axes, {x, y, channel, stokes}: CARTA.ImageAxesSelection.$Properties): boolean {
    const used = [x, y, channel, stokes].filter((axis): axis is number => axis != null);
    const isOther = (axis: number) => axis === channel || axis === stokes;
    return new Set(used).size === used.length && used.every(axis => axis < axes.length && (isOther(axis) || lengthOf(axes[axis]) > 1)) && (stokes == null || axes[stokes].kind === CARTA.AxisKind.AXIS_STOKES);
}
