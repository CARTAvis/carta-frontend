import {type CARTA} from "carta-protobuf";
import {runInAction, when} from "mobx";

import {type ClipRule, ConnectionStatus, FrameScaling, type SpectralSystem, SpectralType, type SpectralUnit} from "enums";
import {type Point2D, SPECTRAL_DEFAULT_UNIT} from "models";
import {type AppStore, ChannelMapStore} from "stores";
import {type FrameStore, RenderConfigStore} from "stores/Frame";
import {planeToSend} from "stores/ImageGeneration/CalculationInput";
import {requestShapeOf} from "stores/ImageGeneration/ImageGenerationRequests";
import {hasPixels} from "stores/RegionAnalysis/ClipRegionFollower";
import {DEFAULT_HISTOGRAM} from "stores/RegionAnalysis/RegionRequirements";
import {CLIP_RULE_TEXTS, getScalingParameterConfig, isClipRule, SUPPORTED_SCALING_TYPES} from "utilities";
import {messageOf} from "utilities/scripting/errors";

import {isAnalysisRegion} from "./AnalysisJobs";
import {watchImage} from "./JobWatch";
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
export function imageOf(appStore: AppStore, fileId: number): FrameStore {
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

/** How the clip range is chosen: by a rule or a percentile, from the pixels of a region or of the image. */
export interface ClipSettings {
    /** Chooses the scaling as well */
    rule?: ClipRule;
    /** From 0 to 100. The range follows the shown plane only for the percentiles that the GUI has. */
    percentile?: number;
    /** A closed region of the image. The default, or null, is the whole image. */
    regionId?: number | null;
}

/**
 * Chooses the clip range of the raster image, also for the planes that it shows later, and for the region when it moves.
 *
 * @returns after the range is applied. An image that is not shown yet, or that is in an animation, gets its range later.
 * @throws A `ScriptingError` when the image is not open, or when a setting is not valid. Then nothing has changed. Also when the pixels of
 *         the region cannot be read.
 */
export async function setClip(appStore: AppStore, fileId: number, settings: ClipSettings): Promise<void> {
    const frame = imageOf(appStore, fileId);
    checkSettingsGiven(settings);
    const {rule, percentile, regionId = null} = settings;
    if ((rule === undefined) === (percentile === undefined)) {
        throw new ScriptingError("invalid_settings", "Give either a clip rule or a percentile");
    }
    if (rule !== undefined && !isClipRule(rule)) {
        throw new ScriptingError("invalid_settings", `CARTA has no clip rule ${rule}. It has: ${[...CLIP_RULE_TEXTS.keys()].join(", ")}`, "settings.rule");
    }
    if (percentile !== undefined && !(typeof percentile === "number" && percentile >= 0 && percentile <= 100)) {
        throw new ScriptingError("invalid_settings", "The percentile must be a number from 0 to 100", "settings.percentile");
    }
    if (regionId !== null && !isAnalysisRegion(frame.getRegion(regionId))) {
        throw new ScriptingError("unsupported_region", `Image ${fileId} has no closed region with the ID ${regionId}`, "settings.regionId");
    }

    const {renderConfig} = frame;
    const isShown = () => !!renderConfig.histogram && appStore.imageViewConfigStore.visibleFrames.includes(frame) && !appStore.animatorStore.isAnimationActive && appStore.backendService.connectionStatus === ConnectionStatus.ACTIVE;
    if (regionId !== null) {
        await when(() => frame.isChosenPlaneShown || !isShown());
    }
    // A region that cannot be used is refused here, before anything changes.
    const histogram = regionId !== null && isShown() ? await histogramOfRegion(appStore, frame, regionId) : undefined;
    imageOf(appStore, fileId);
    runInAction(() => {
        renderConfig.setClipRegion(regionId);
        if (rule !== undefined) {
            renderConfig.setClipRule(rule);
        } else {
            renderConfig.setPercentileRank(percentile as number);
        }
        if (histogram && frame.shownChannel === histogram.channel && frame.shownStokes === histogram.stokes) {
            renderConfig.setClipRegionHistogram(histogram.values);
        }
    });
    await when(() => frame.isRangeKnown || renderConfig.clipRule !== (rule ?? null) || renderConfig.clipRegionId !== regionId || !isShown());
    if (percentile !== undefined && !RenderConfigStore.isPercentileValid(percentile) && renderConfig.clipRule === null) {
        // The GUI shows it as a custom range.
        renderConfig.setPercentileRank(-1);
    }
}

/** Returns the histogram of a region as it is now. The one that is shown can be from before the last change of the region. */
async function histogramOfRegion(appStore: AppStore, frame: FrameStore, regionId: number) {
    const {shownChannel: channel, shownStokes: stokes} = frame;
    let values: CARTA.Histogram.$Properties;
    let disposeWatch = () => {};
    const {result, cancel} = appStore.regionAnalyses.calculate({kind: "histogram", plane: planeToSend(frame, {channel, stokes}), region: requestShapeOf(frame, regionId), histogram: DEFAULT_HISTOGRAM});
    try {
        const lost = new Promise<never>((_, reject) => {
            disposeWatch = watchImage(appStore, frame, (reason, message) => reject(new ScriptingError(reason, message)));
        });
        values = (await Promise.race([result, lost])).result as CARTA.Histogram.$Properties;
    } catch (err) {
        cancel();
        throw err instanceof ScriptingError ? err : new ScriptingError("request_failed", `The pixels of region ${regionId} could not be read: ${messageOf(err)}`);
    } finally {
        disposeWatch();
    }
    if (!hasPixels(values)) {
        throw new ScriptingError("unsupported_region", `Region ${regionId} has no pixels with a value`, "settings.regionId");
    }
    return {values, channel, stokes};
}

/**
 * Sets the spectral system of an image, and of the images that are spectrally matched to it.
 *
 * @throws A `ScriptingError` when the image is not open, or when it cannot be shown in the system.
 */
export function setSpectralSystem(appStore: AppStore, fileId: number, system: SpectralSystem): void {
    const frame = imageOf(appStore, fileId);
    const systems = frame.spectralSystemsSupported ?? [];
    if (!systems.includes(system)) {
        const message = systems.length ? `The image cannot use the spectral system ${system}. It can use: ${systems.join(", ")}` : "The image has no spectral system that CARTA can convert";
        throw new ScriptingError("invalid_settings", message, "system");
    }
    frame.setSpectralSystem(system);
}

/**
 * Sets the type and the unit of the spectral coordinate of an image, and of the images that are spectrally matched to it.
 *
 * @param unit - The default is the default unit of the type.
 * @throws A `ScriptingError` when the image is not open, or when it cannot be shown in the coordinate.
 */
export function setSpectralCoordinate(appStore: AppStore, fileId: number, type: SpectralType, unit?: SpectralUnit | null): void {
    const frame = imageOf(appStore, fileId);
    const coordinates = Array.from(frame.spectralCoordsSupported ?? []);
    const typesOf = (items: typeof coordinates) => [...new Set(items.map(([, coordinate]) => coordinate.type))];
    const types = typesOf(coordinates);
    if (!types.includes(type)) {
        // Every image can show its channels, but that is no conversion.
        const converted = types.filter(other => other && other !== SpectralType.CHANNEL);
        const message = converted.length ? `The image cannot use the spectral type ${type}. It can use: ${converted.join(", ")}` : "The image has no spectral axis that CARTA can convert";
        throw new ScriptingError("invalid_settings", message, "type");
    }
    const ofType = coordinates.filter(([, coordinate]) => coordinate.type === type);
    const usedUnit = unit ?? (frame.spectralAxis?.type.code === type ? frame.initialSpectralUnit : SPECTRAL_DEFAULT_UNIT.get(type)) ?? null;
    const label = ofType.find(([, coordinate]) => coordinate.unit === usedUnit)?.[0];
    if (!label) {
        throw new ScriptingError("invalid_settings", `The spectral type ${type} cannot have the unit ${usedUnit}. It can have: ${ofType.map(([, coordinate]) => coordinate.unit).join(", ")}`, "unit");
    }
    frame.setSpectralCoordinate(label);
}

/** The settings of the offset coordinates. */
export interface OffsetCoordinateSettings {
    /** Whether the axes show offsets from the center, and not world coordinates. */
    isShown: boolean;
    /** The center, in pixels. The default is the last center, and at first the center of the view. */
    center?: Point2D;
}

/**
 * Shows offset coordinates on an image and on the images that are spatially matched to it, or world coordinates again.
 *
 * @throws A `ScriptingError` when the image is not open, when it cannot have offset coordinates, or when the center is not on the sky.
 *         Then nothing has changed. Turning them off always works.
 */
export function setOffsetCoordinates(appStore: AppStore, fileId: number, settings: OffsetCoordinateSettings): void {
    const frame = imageOf(appStore, fileId);
    checkSettingsGiven(settings);
    const {isShown, center} = settings;
    if (typeof isShown !== "boolean") {
        throw new ScriptingError("invalid_settings", "isShown must be true or false", "settings.isShown");
    }
    if (isShown && !frame.isValidWcs) {
        throw new ScriptingError("invalid_settings", "Offset coordinates need an image with valid WCS information", "settings.isShown");
    }
    if (isShown && (frame.isPVImage || frame.isSwappedZ || frame.isUVImage || frame.isMixedPlane)) {
        throw new ScriptingError("invalid_settings", "Offset coordinates are not available for PV, UV or swapped-axis images", "settings.isShown");
    }
    if (center !== undefined) {
        if (!isShown) {
            throw new ScriptingError("invalid_settings", "Give a center only to show offset coordinates");
        }
        if (!Number.isFinite(center?.x) || !Number.isFinite(center?.y)) {
            throw new ScriptingError("invalid_settings", "Give the center as {x, y} in pixels", "settings.center");
        }
        if (!frame.setOffsetCenter(center.x, center.y)) {
            throw new ScriptingError("invalid_settings", `The offset center (${center.x}, ${center.y}) is not on the sky`, "settings.center");
        }
    } else if (isShown && !frame.isOffsetCoord) {
        // The button of the GUI shows a toast in this case. Offset coordinates that are on already keep their center.
        const {x, y} = frame.offsetCenter ?? frame.center;
        if (!frame.setOffsetCenter(x, y)) {
            throw new ScriptingError("center_not_on_sky", "The center of the view is not on the sky. Move the view onto the sky, or give a center");
        }
    }
    if (frame.isOffsetCoord !== isShown) {
        frame.toggleOffsetCoord();
    }
}
