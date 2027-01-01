import {type AppStore} from "stores";
import {type FrameStore, type ImageMask, maskProblemOf} from "stores/Frame";

import {imageOf} from "./ImageSettings";
import {ScriptingError} from "./ScriptingJob";
import {checkObject} from "./StyleSettings";

/** The range of values of a mask, in the unit of the image. Both limits belong to it. */
export interface MaskSettings {
    /** Leave out, or null, for no limit */
    min?: number | null;
    max?: number | null;
    /** Which pixels are hidden. The default is those outside the range. */
    hides?: "outside" | "inside";
}

export interface MaskState extends Required<MaskSettings> {
    /** The polarization that is masked, or null for an image without a polarization axis */
    polarization: number | null;
}

function stateOf(frame: FrameStore, {stokes, min, max, isInsideHidden}: ImageMask): MaskState {
    return {polarization: frame.polarizations[frame.stokesNumbers.indexOf(stokes)] ?? null, min: min ?? null, max: max ?? null, hides: isInsideHidden ? "inside" : "outside"};
}

/** Returns the number of a polarization in the messages, or that of the shown one. */
function stokesOf(frame: FrameStore, polarization: number | null | undefined): number {
    if (polarization === undefined || polarization === null) {
        return frame.chosen.stokes;
    }
    const index = frame.polarizations.indexOf(polarization);
    if (index < 0) {
        throw new ScriptingError("invalid_settings", "The image does not have this polarization", "polarization");
    }
    return frame.stokesNumbers[index];
}

/** Returns masks as scripts read them. The default is what a calculation gets if it is sent now. */
export function masksOf(frame: FrameStore, masks = frame.requested.pixels.masks): MaskState[] {
    return masks.map(mask => stateOf(frame, mask));
}

/** @throws A `ScriptingError` when the image is not open. */
export function getMasks(appStore: AppStore, fileId: number): MaskState[] {
    const frame = imageOf(appStore, fileId);
    return masksOf(frame, frame.chosen.pixels.masks);
}

/**
 * Replaces the mask of one polarization, or removes it with null. The other polarizations keep theirs.
 *
 * @throws A `ScriptingError` when the image is not open or a preview, when a workspace is loading, or for a range that cannot be used.
 *         Also the error of the backend. Then nothing has changed.
 */
export async function setMask(appStore: AppStore, fileId: number, polarization: number | null, settings: MaskSettings | null): Promise<MaskState[]> {
    const frame = imageOf(appStore, fileId);
    if (appStore.isLoadingWorkspace) {
        throw new ScriptingError("workspace_loading", "A workspace is loading");
    }
    if (frame.isPreview) {
        throw new ScriptingError("unsupported_image", "A preview cannot have a mask. Mask the image that it is made from");
    }
    const stokes = stokesOf(frame, polarization);
    if (!settings) {
        await appStore.applyMasks(frame, masks => (masks.some(mask => mask.stokes === stokes) ? masks.filter(mask => mask.stokes !== stokes) : masks));
        return getMasks(appStore, fileId);
    }
    checkObject(settings, "settings");
    const {hides = "outside"} = settings;
    const range: Pick<ImageMask, "min" | "max"> = {};
    for (const name of ["min", "max"] as const) {
        const limit = settings[name];
        if (typeof limit === "number") {
            range[name] = limit;
        } else if (limit !== undefined && limit !== null) {
            throw new ScriptingError("invalid_settings", `The ${name} must be a number`, `settings.${name}`);
        }
    }
    const problem = maskProblemOf(range);
    if (problem) {
        throw new ScriptingError("invalid_settings", problem, "settings.min");
    }
    if (hides !== "outside" && hides !== "inside") {
        throw new ScriptingError("invalid_settings", 'A mask hides the pixels "outside" or "inside" the range', "settings.hides");
    }
    await appStore.applyMasks(frame, masks => [...masks.filter(mask => mask.stokes !== stokes), {stokes, ...range, isInsideHidden: hides === "inside"}].sort((a, b) => a.stokes - b.stokes));
    return getMasks(appStore, fileId);
}
