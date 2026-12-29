import {runInAction} from "mobx";

import {type AppStore} from "stores";
import {BEAM_SETTING_RULES, type FrameStore, getScaleBarGeometry, type OverlayBeamStore, type OverlayScaleBarStore, SCALE_BAR_SETTING_RULES} from "stores/Frame";
import {isAngularScaleBarUnit} from "utilities";

import {imageOf} from "./ImageSettings";
import {ScriptingError} from "./ScriptingJob";
import {applySettings, checkObject, checkSettings} from "./StyleSettings";

/** The space between a scale bar and the edges of its panel, in pixels. */
const PADDING = 10;

/** The settings of the beam of an image. A setting that is left out keeps its value. */
export type BeamSettings = Partial<Pick<OverlayBeamStore, keyof typeof BEAM_SETTING_RULES>>;
type ScaleBarValues = Omit<Pick<OverlayScaleBarStore, keyof typeof SCALE_BAR_SETTING_RULES>, "distance"> & {
    /** The distance to the source, or null for none. */
    distance: number | null;
};
/** The settings of the scale bar of an image. A setting that is left out keeps its value. */
export type ScaleBarSettings = Partial<ScaleBarValues>;

/** A scale bar as it is drawn now. In the automatic mode, the length follows the zoom and the size of the panel. */
export interface DrawnScaleBar {
    length: number;
    unit: OverlayScaleBarStore["unit"];
    /** The text of the label. It is empty when the label is off. */
    label: string;
}

/** Why no scale bar is drawn. */
export type ScaleBarHiddenReason = "off" | "unsupported_image" | "no_distance" | "longer_than_panel";

export interface ScaleBarState {
    settings: ScaleBarValues;
    /** What is drawn, with the length of the bar in pixels on the screen, or null. */
    drawn: (DrawnScaleBar & {widthPixels: number}) | null;
    /** Null when the scale bar is drawn. */
    hiddenReason: ScaleBarHiddenReason | null;
}

function drawingOf(frame: FrameStore): Pick<ScaleBarState, "drawn" | "hiddenReason"> {
    const settings = frame.overlayScaleBarSettings;
    const hidden = (hiddenReason: ScaleBarHiddenReason) => ({drawn: null, hiddenReason});
    if (!settings.isVisible) {
        return hidden("off");
    }
    if (!frame.hasScaleBarSupport) {
        return hidden("unsupported_image");
    }
    if (settings.isDistanceMissing) {
        return hidden("no_distance");
    }
    const geometry = getScaleBarGeometry(frame, PADDING);
    if (!geometry?.isFitting) {
        return hidden("longer_than_panel");
    }
    const {length, unit} = geometry.length;
    return {drawn: {length, unit, label: settings.isLabelVisible ? settings.getLabel(geometry.length) : "", widthPixels: geometry.barWidth}, hiddenReason: null};
}

/** Returns the scale bar that an image shows now, or null. */
export function drawnScaleBarOf(frame: FrameStore): DrawnScaleBar | null {
    const {drawn} = drawingOf(frame);
    return drawn && {length: drawn.length, unit: drawn.unit, label: drawn.label};
}

/** @throws A `ScriptingError` when the image is not open. */
export function getScaleBar(appStore: AppStore, fileId: number): ScaleBarState {
    const frame = imageOf(appStore, fileId);
    const store = frame.overlayScaleBarSettings;
    const keys = Object.keys(SCALE_BAR_SETTING_RULES) as (keyof typeof SCALE_BAR_SETTING_RULES)[];
    const settings = Object.fromEntries(keys.map(key => [key, store[key] ?? null])) as unknown as ScaleBarValues;
    return {settings, ...drawingOf(frame)};
}

/**
 * Changes settings of the scale bar of an image, with the limits of the settings panel.
 *
 * @throws A `ScriptingError` when the image is not open, or for a setting that does not exist or cannot have its value. It also refuses to
 *         show a scale bar that cannot be drawn: on an image without a pixel size on the sky, or in a physical unit without a distance. Then nothing has
 *         changed.
 */
export function setScaleBar(appStore: AppStore, fileId: number, settings: ScaleBarSettings): ScaleBarState {
    const frame = imageOf(appStore, fileId);
    const store = frame.overlayScaleBarSettings;
    checkObject(settings, "settings");
    const {distance, ...others} = settings;
    checkSettings(distance === null || !("distance" in settings) ? others : settings, SCALE_BAR_SETTING_RULES, "settings");
    if ((settings.isVisible ?? store.isVisible) && (settings.isVisible || "unit" in settings || "distance" in settings)) {
        if (!frame.hasScaleBarSupport) {
            throw new ScriptingError("invalid_settings", "The image has no pixel size on the sky, so it cannot have a scale bar", "settings.isVisible");
        }
        if (!isAngularScaleBarUnit(settings.unit ?? store.unit) && (distance === undefined ? store.distance : distance) == null) {
            throw new ScriptingError("invalid_settings", "A scale bar in a physical unit needs the distance to the source", "settings.distance");
        }
    }
    runInAction(() => {
        applySettings(store, others);
        if (distance !== undefined) {
            store.setDistance(distance ?? undefined);
        }
    });
    return getScaleBar(appStore, fileId);
}

/**
 * Changes settings of the beam of an image, with the limits of the settings panel.
 *
 * @throws A `ScriptingError` when the image is not open, or for a setting that does not exist or cannot have its value. Then nothing has
 *         changed.
 */
export function setBeam(appStore: AppStore, fileId: number, settings: BeamSettings): void {
    const store = imageOf(appStore, fileId).overlayBeamSettings;
    checkSettings(settings, BEAM_SETTING_RULES, "settings");
    runInAction(() => applySettings(store, settings));
}
