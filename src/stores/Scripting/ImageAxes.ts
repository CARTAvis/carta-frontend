import {CARTA} from "carta-protobuf";

import {type AppStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {timesOfAxis} from "utilities/time/timeAxis";

import {imageOf} from "./ImageSettings";
import {ScriptingError} from "./ScriptingJob";
import {checkObject} from "./StyleSettings";

const ROLES = ["x", "y", "channel", "polarization"] as const;
type AxisRole = (typeof ROLES)[number];

/** An axis of an image file */
export interface ImageAxisState {
    /** Such as "ra", "frequency" or "time". The other functions take it. */
    name: string;
    /** The name in the file, such as "RA---TAN" */
    fileName: string;
    length: number;
    unit: string | null;
    /** What the image uses the axis for. Null if it shows only one place on it. */
    role: AxisRole | null;
    /** The place that is shown, from 0. Null for the two shown axes, and for a computed polarization. */
    index: number | null;
}

export interface OpenWithAxesSettings {
    /** Whether the open images stay open. The default is false. */
    append?: boolean;
    /** The default is true. */
    makeActive?: boolean;
    /** Whether the file browser starts in the folder of the image from now on. The default is false. */
    updateDirectory?: boolean;
    /** The name of the axis for each use. One that is missing keeps its usual axis, if that has no other use. Null uses no axis. */
    axes?: Partial<Record<AxisRole, string | null>>;
    /** The places on the axes that have no use, by their names */
    axisIndices?: Record<string, number>;
}

export interface AxisValues {
    unit: string | null;
    values: (number | null)[];
    /** For a time axis: the time at the value 0, as MJD in UTC. Null if the file does not say it. */
    zeroMjd: number | null;
}

type Description = CARTA.ImageDescription.$Properties;
type RoleAxes = Partial<Record<AxisRole, number>>;

/** Types of the FITS standard. The others keep the name in the file. */
const SPECTRAL_NAMES: Readonly<Record<string, string>> = {
    FREQ: "frequency",
    AFRQ: "frequency",
    VRAD: "velocity",
    VOPT: "velocity",
    VELO: "velocity",
    FELO: "velocity",
    WAVE: "wavelength",
    AWAV: "wavelength",
    ENER: "energy"
};

/** The part of a type before the projection, such as "RA" of "RA---TAN" */
function codeOf(axis: CARTA.ImageAxis.$Properties): string {
    return (axis.type ?? "").trim().split("-")[0];
}

function baseNameOf(axis: CARTA.ImageAxis.$Properties, index: number): string {
    const code = codeOf(axis).toUpperCase();
    switch (axis.kind) {
        case CARTA.AxisKind.AXIS_LONGITUDE:
            return code.endsWith("LON") ? code.toLowerCase() : "ra";
        case CARTA.AxisKind.AXIS_LATITUDE:
            return code.endsWith("LAT") ? code.toLowerCase() : "dec";
        case CARTA.AxisKind.AXIS_SPECTRAL:
            return SPECTRAL_NAMES[code] ?? (code.toLowerCase() || "spectral");
        case CARTA.AxisKind.AXIS_STOKES:
            return "polarization";
        case CARTA.AxisKind.AXIS_TIME:
            return "time";
        default:
            return code === "ENER" ? "energy" : (axis.type ?? "").trim().toLowerCase() || `axis ${index + 1}`;
    }
}

/** Returns the names of all axes, in the order of the file. No two are the same. */
function namesOf({axes}: Description): string[] {
    const names: string[] = [];
    (axes ?? []).forEach((axis, index) => {
        const name = baseNameOf(axis, index);
        let unique = name;
        for (let number = 2; names.includes(unique); number++) {
            unique = `${name} ${number}`;
        }
        names.push(unique);
    });
    return names;
}

/** @throws A `ScriptingError` if no axis has the name. */
function axisNumberOf(description: Description, name: unknown, parameter: string): number {
    const names = namesOf(description);
    const axes = description.axes ?? [];
    if (typeof name === "string") {
        const given = name.trim().toLowerCase();
        const finders: ((axis: CARTA.ImageAxis.$Properties, index: number) => boolean)[] = [
            (_, index) => names[index] === given,
            ({type}) => !!given && type?.trim().toLowerCase() === given,
            axis => !!given && codeOf(axis).toLowerCase() === given,
            ({kind}) => given === "spectral" && kind === CARTA.AxisKind.AXIS_SPECTRAL
        ];
        for (const isWanted of finders) {
            const index = axes.findIndex(isWanted);
            if (index >= 0) {
                return index;
            }
        }
    }
    throw new ScriptingError("invalid_settings", `There is no axis "${String(name)}". The axes are: ${names.join(", ")}`, parameter);
}

function roleAxesOf({selectedAxes}: Description): RoleAxes {
    if (!selectedAxes) {
        return {};
    }
    const {x, y, channel, stokes} = selectedAxes;
    return {x: x ?? 0, y: y ?? 0, channel: channel ?? undefined, polarization: stokes ?? undefined};
}

function roleOf(roleAxes: RoleAxes, axis: number): AxisRole | null {
    return ROLES.find(role => roleAxes[role] === axis) ?? null;
}

function statesOf(description: Description, indexOf: (axis: number, role: AxisRole | null) => number | null): ImageAxisState[] {
    const roleAxes = roleAxesOf(description);
    const names = namesOf(description);
    return (description.axes ?? []).map((axis, number) => {
        const role = roleOf(roleAxes, number);
        const isShown = role === "x" || role === "y";
        return {name: names[number], fileName: (axis.type ?? "").trim(), length: axis.length ?? 1, unit: axis.unit || null, role, index: isShown ? null : indexOf(number, role)};
    });
}

/** @throws A `ScriptingError` if the backend does not describe the axes. */
function descriptionOf(info: CARTA.FileInfoExtended.$Properties | null | undefined): Description {
    const description = info?.description;
    if (!description?.axes?.length || !description.selectedAxes) {
        throw new ScriptingError("unsupported_image", "The backend does not say what the axes of the image are used for");
    }
    return description;
}

/** @throws A `ScriptingError` if the axis is longer than the index, or if the index is not a whole number. */
function checkIndex(index: unknown, length: number, name: string, parameter: string): number {
    if (typeof index !== "number" || !Number.isInteger(index) || index < 0 || index >= length) {
        throw new ScriptingError("invalid_settings", `The index on the axis ${name} must be a whole number from 0 to ${length - 1}`, parameter);
    }
    return index;
}

/** @throws A `ScriptingError` if the image uses the axis. */
function checkIsFixed(description: Description, axis: number, parameter: string) {
    const role = roleOf(roleAxesOf(description), axis);
    if (role) {
        const use = {x: "shows it", y: "shows it", channel: "uses it for the channels", polarization: "uses it for the polarizations"}[role];
        throw new ScriptingError("invalid_settings", `The index on the axis ${namesOf(description)[axis]} cannot be chosen, because the image ${use}`, parameter);
    }
}

/** @throws A `ScriptingError` if the image is not open. */
export function getImageAxes(appStore: AppStore, fileId: number): ImageAxisState[] {
    const frame = imageOf(appStore, fileId);
    return statesOf(descriptionOf(frame.frameInfo.fileInfoExtended), (axis, role) => {
        if (role === "channel") {
            return frame.requiredChannel;
        }
        if (role === "polarization") {
            return frame.requiredStokes < frame.frameInfo.fileInfoExtended.stokes ? frame.requiredStokes : null;
        }
        return frame.axisPlaces.required.get(axis) ?? 0;
    });
}

async function fileDescriptionOf(appStore: AppStore, directory: string, file: string, hdu: string): Promise<Description> {
    const {fileInfoExtended} = await appStore.backendService.getFileInfo(directory, file, hdu);
    return descriptionOf(fileInfoExtended?.[hdu] ?? Object.values(fileInfoExtended ?? {})[0]);
}

/** Returns the axes of a file that does not have to be open, as an image uses them that is opened without a choice. */
export async function getFileAxes(appStore: AppStore, directory: string, file: string, hdu: string): Promise<ImageAxisState[]> {
    const description = await fileDescriptionOf(appStore, directory, file, hdu);
    const places = new Map((description.selectedAxes?.positions ?? []).map(({axis, index}) => [axis ?? 0, index ?? 0]));
    return statesOf(description, axis => places.get(axis) ?? 0);
}

/** @throws A `ScriptingError` for a choice that cannot be made. */
function selectionOf(description: Description, {axes = {}, axisIndices = {}}: OpenWithAxesSettings): CARTA.ImageAxesSelection.$Properties {
    checkObject(axes, "settings.axes");
    checkObject(axisIndices, "settings.axisIndices");
    const names = namesOf(description);
    const chosen: RoleAxes = {};
    for (const [role, name] of Object.entries(axes)) {
        const parameter = `settings.axes.${role}`;
        if (!ROLES.includes(role as AxisRole)) {
            throw new ScriptingError("invalid_settings", `An axis can be used as ${ROLES.join(", ")}, but not as ${role}`, parameter);
        }
        if (name === null || name === undefined) {
            continue;
        }
        const axis = axisNumberOf(description, name, parameter);
        const other = roleOf(chosen, axis);
        if (other) {
            throw new ScriptingError("invalid_settings", `The axis ${names[axis]} cannot be used as ${other} and as ${role}`, parameter);
        }
        if (role === "polarization" && description.axes?.[axis].kind !== CARTA.AxisKind.AXIS_STOKES) {
            throw new ScriptingError("invalid_settings", `The axis ${names[axis]} has no polarizations`, parameter);
        }
        chosen[role as AxisRole] = axis;
    }
    const used: RoleAxes = {...chosen};
    for (const [role, axis] of Object.entries(roleAxesOf(description)) as [AxisRole, number | undefined][]) {
        if (axes[role] === undefined && axis !== undefined && !roleOf(chosen, axis)) {
            used[role] = axis;
        }
    }
    const {x, y, channel, polarization} = used;
    if (x === undefined || y === undefined) {
        const missing = x === undefined ? "x" : "y";
        throw new ScriptingError("invalid_settings", `Choose an axis for ${missing} too`, `settings.axes.${missing}`);
    }
    const positions = Object.entries(axisIndices).map(([name, value]) => {
        const parameter = `settings.axisIndices.${name}`;
        const axis = axisNumberOf(description, name, parameter);
        const role = roleOf(used, axis);
        if (role) {
            throw new ScriptingError("invalid_settings", `The axis ${names[axis]} is used as ${role}, so it cannot have an index`, parameter);
        }
        return {axis, index: checkIndex(value, description.axes?.[axis].length ?? 1, names[axis], parameter)};
    });
    return {x, y, channel, stokes: polarization, positions};
}

/**
 * Opens an image with other uses of its axes than usual. The open images are closed only after the choice was found to be possible.
 *
 * @throws A `ScriptingError` for a choice that cannot be made, or the error of the backend.
 */
export async function openImageWithAxes(appStore: AppStore, directory: string, file: string, hdu: string, settings: OpenWithAxesSettings): Promise<{fileId: number}> {
    checkObject(settings, "settings");
    const selection = selectionOf(await fileDescriptionOf(appStore, directory, file, hdu), settings);
    const shouldUpdateDirectory = settings.updateDirectory === true;
    // Both are flows, which return a promise.
    const opened: unknown =
        settings.append === true ? appStore.appendFile(directory, file, hdu, false, settings.makeActive !== false, shouldUpdateDirectory, selection) : appStore.openFile(directory, file, hdu, false, shouldUpdateDirectory, selection);
    const frame = await (opened as Promise<FrameStore | null | undefined>);
    if (!frame) {
        throw new ScriptingError("request_failed", `The image ${file} could not be opened`);
    }
    return {fileId: frame.frameInfo.fileId};
}

/**
 * Shows another place on an axis that the image does not use, such as another time. The answer comes when the image has the place.
 *
 * @returns the index that the image has now.
 * @throws A `ScriptingError` for a place that cannot be chosen. Also the error of the backend. Then nothing has changed.
 */
export async function setAxisIndex(appStore: AppStore, fileId: number, name: string, index: number): Promise<number> {
    const frame = imageOf(appStore, fileId);
    if (appStore.isLoadingWorkspace) {
        throw new ScriptingError("workspace_loading", "A workspace is loading");
    }
    const description = descriptionOf(frame.frameInfo.fileInfoExtended);
    const axis = axisNumberOf(description, name, "axis");
    checkIsFixed(description, axis, "axis");
    checkIndex(index, description.axes?.[axis].length ?? 1, namesOf(description)[axis], "index");
    if (!frame.axisPlaces.axes.has(axis)) {
        // It has only one place.
        return index;
    }
    if (!appStore.isImageAvailable(frame)) {
        throw new ScriptingError("connection_lost", "The image is not on the backend, because the connection was lost");
    }
    await appStore.setAxisPositions(frame, new Map([[axis, index]]));
    return frame.axisPlaces.shown.get(axis) ?? index;
}

/** @throws A `ScriptingError` if the image is not open, or for an axis whose pixels have no value of their own. */
export function getAxisValues(appStore: AppStore, fileId: number, name: string): AxisValues {
    const description = descriptionOf(imageOf(appStore, fileId).frameInfo.fileInfoExtended);
    const number = axisNumberOf(description, name, "axis");
    const axis = description.axes?.[number] ?? {};
    if (axis.kind === CARTA.AxisKind.AXIS_LONGITUDE || axis.kind === CARTA.AxisKind.AXIS_LATITUDE) {
        throw new ScriptingError("invalid_settings", "A pixel of a sky axis has no coordinate of its own, because it depends on both sky axes", "axis");
    }
    if (axis.kind === CARTA.AxisKind.AXIS_STOKES) {
        throw new ScriptingError("invalid_settings", "The polarization axis has names and no values", "axis");
    }
    const values = timesOfAxis(axis).map(({value}) => (value !== undefined && isFinite(value) ? value : null));
    return {unit: axis.unit || null, values, zeroMjd: axis.kind === CARTA.AxisKind.AXIS_TIME ? (axis.zeroMjd ?? null) : null};
}

/** Returns places by the names of the axes, which have more than one place. The default is what a calculation gets if it is sent now. */
export function axisIndicesOf({axisPlaces, frameInfo}: FrameStore, places = axisPlaces?.sent): Record<string, number> {
    const description = frameInfo.fileInfoExtended.description;
    if (!places?.size || !description) {
        return {};
    }
    const names = namesOf(description);
    return Object.fromEntries(Array.from(places, ([axis, index]) => [names[axis], index]));
}

/** Returns the name of an axis by its number, from 0. */
export function axisNameOf({frameInfo}: FrameStore, axis: number): string | undefined {
    return namesOf(frameInfo.fileInfoExtended.description ?? {})[axis];
}

/** Returns the number of an axis, from 0, that has a slider in the animator. */
export function sliderAxisOf(frame: FrameStore, name: unknown, parameter: string): number {
    const description = descriptionOf(frame.frameInfo.fileInfoExtended);
    const axis = axisNumberOf(description, name, parameter);
    const role = roleOf(roleAxesOf(description), axis);
    if (role) {
        const hint = role === "channel" || role === "polarization" ? `it is used for the ${role}s. Use the mode of the ${role}s` : "it is shown";
        throw new ScriptingError("invalid_settings", `The axis ${namesOf(description)[axis]} has no slider, because ${hint}`, parameter);
    }
    return axis;
}

/**
 * Returns the places to save of each axis that the image does not use.
 *
 * @param ranges - by the name of the axis: [first, last], [first, last, step] with both ends, or "current" for the shown place.
 * @throws A `ScriptingError` for a range that cannot be saved.
 */
export function axisRangesOf(frame: FrameStore, ranges: unknown): CARTA.AxisRange.$Properties[] {
    if (ranges === undefined || ranges === null) {
        return [];
    }
    checkObject(ranges, "settings.axisRanges");
    const entries = Object.entries(ranges);
    if (!entries.length) {
        return [];
    }
    const description = descriptionOf(frame.frameInfo.fileInfoExtended);
    const taken = new Set<number>();
    return entries.map(([name, range]) => {
        const parameter = `settings.axisRanges.${name}`;
        const axis = axisNumberOf(description, name, parameter);
        checkIsFixed(description, axis, parameter);
        if (taken.has(axis)) {
            throw new ScriptingError("invalid_settings", `The axis ${namesOf(description)[axis]} has two ranges`, parameter);
        }
        taken.add(axis);
        if (range === "current") {
            const index = frame.axisPlaces.required.get(axis) ?? 0;
            return {axis, bounds: {min: index, max: index}, stride: 1};
        }
        const length = description.axes?.[axis].length ?? 1;
        const [first, last, stride = 1] = Array.isArray(range) ? (range as unknown[]) : [];
        const isWhole = [first, last, stride].every(value => Number.isInteger(value));
        const [min, max, step] = [first, last, stride] as number[];
        if (!isWhole || (range as unknown[]).length > 3 || min < 0 || max >= length || min > max || step < 1) {
            throw new ScriptingError("invalid_settings", `Give the places to save on the axis ${namesOf(description)[axis]} as [first, last] or [first, last, step], from 0 to ${length - 1}, or as "current"`, parameter);
        }
        return {axis, bounds: {min, max}, stride: step};
    });
}

/** Returns ranges as a script gives them: [first, last, step] by the name of the axis. */
export function axisRangeSettingsOf({frameInfo}: FrameStore, ranges: readonly CARTA.AxisRange.$Properties[]): Record<string, number[]> {
    const names = namesOf(frameInfo.fileInfoExtended.description ?? {});
    return Object.fromEntries(ranges.map(({axis, bounds, stride}) => [names[axis ?? 0], [bounds?.min ?? 0, bounds?.max ?? 0, stride ?? 1]]));
}
