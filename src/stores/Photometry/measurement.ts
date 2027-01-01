import {CARTA} from "carta-protobuf";

import {Polarizations} from "enums";
import {FULL_POLARIZATIONS} from "models/PolarizationDefinition/PolarizationDefinition";
import type {FrameStore, Pixels, RegionStore} from "stores/Frame";
import {regionShapeMessageOf, stokesSelectionOf} from "stores/ImageGeneration/ImageSelections";
import type {TimeSeriesElement} from "stores/TimeSeriesStore/TimeSeriesStore";
import {basicStatistic, type BasicValues, basicValuesOf} from "utilities/statistics/regionStatistics";

export enum PhotometryMethod {
    PointSource = "point-source",
    /** The sum in the region, with errors and a background */
    Aperture = "aperture",
    Statistics = "statistics"
}

/** Point source if all images have a beam, and else Aperture */
export const AUTOMATIC_METHOD = "automatic";

export const METHOD_LABELS: Record<PhotometryMethod.PointSource | PhotometryMethod.Aperture, string> = {
    [PhotometryMethod.PointSource]: "Point source",
    [PhotometryMethod.Aperture]: "Aperture"
};

/** Whether the values of a method have errors */
export function hasErrors(method: PhotometryMethod): boolean {
    return method !== PhotometryMethod.Statistics;
}

/** What can be drawn of the statistics of a region. The method Aperture gives the sum. */
export const REGION_STATISTICS: readonly {value: CARTA.StatsType; label: string}[] = [
    {value: CARTA.StatsType.Mean, label: "Mean"},
    {value: CARTA.StatsType.Max, label: "Maximum"}
];

/** The radius in which a point source is fitted, in FWHM of the beam */
export const DEFAULT_FIT_RADIUS = 1.5;
export const MIN_FIT_RADIUS = 0.5;
/** Farther out, there is nothing of the source left, but more of its neighbours. */
export const MAX_FIT_RADIUS = 2;

/** Where the ring for the noise begins and ends, in FWHM of the beam */
export type NoiseRing = readonly [inner: number, outer: number];
export const DEFAULT_NOISE_RING: NoiseRing = [2, 5];
export const MAX_NOISE_RADIUS = 20;

/** Where the background of an aperture comes from. Without one, the ring gives only the noise. */
export type ApertureBackground = "ring" | "region" | "none";
export const APERTURE_BACKGROUNDS: readonly ApertureBackground[] = ["ring", "region", "none"];

/** Where the ring around an aperture begins and ends, in sizes of the region. The backend makes this one wider if it needs that for the area of 20 beams. */
export const DEFAULT_BACKGROUND_RING: NoiseRing = [1.5, 2.5];
export const MAX_BACKGROUND_RADIUS = 20;

export function isBackgroundRing([inner, outer]: NoiseRing): boolean {
    return inner >= 1 && inner < outer && outer <= MAX_BACKGROUND_RADIUS;
}

/** Whether all images have a beam. The usual method and the usual background depend on it. */
export function haveBeams(elements: readonly TimeSeriesElement[]): boolean {
    return elements.every(({frame}) => !!frame.frameInfo.beamTable?.length);
}

/** What only the method Aperture has */
export interface ApertureSettings {
    /** Undefined for the usual ring */
    ring?: NoiseRing;
    /** The background that the user drew, in place of a ring */
    region?: RegionOfImage;
    statistic: CARTA.BackgroundStatistic;
    isSubtracted: boolean;
    /** Electrons for one unit of the image */
    gain?: number;
}

/** The radius of the aperture of a point, in FWHM of the beam */
export const POINT_APERTURE_RADIUS = 1.5;

/** The backend takes no more regions near a source. */
export const MAX_NEARBY_REGIONS = 50;

/** A region with the image whose pixels it is in */
export interface RegionOfImage {
    region: RegionStore;
    owner: FrameStore;
}

/** Whether the ring is outside of the fitted pixels, so that the source is not in the noise */
export function isNoiseRing([inner, outer]: NoiseRing, fitRadius: number): boolean {
    return inner >= fitRadius && inner < outer && outer <= MAX_NOISE_RADIUS;
}

/** Frequencies that differ by more than this part can make a source of constant brightness look variable. */
const MAX_FREQUENCY_DIFFERENCE = 0.01;
/** What is left after the fit is more than the noise, and more than a small part of the source. The last one is for bright sources, where the errors of the beam are always more than the noise. */
const MAX_RESIDUAL_RATIO = 1.5;
const MAX_RESIDUAL_PART = 0.02;
const NO_SINGLE_POINT = "source does not look like a single point, so its value can be wrong. There may be another source nearby, which you can choose in the settings, the position may be wrong, or the source may be extended.";
/** A level that is farther from 0, in its errors, is more than noise. */
const MAX_LEVEL_SIGMA = 3;
/** Rounding makes a whole aperture a little smaller. */
const WHOLE_COVERAGE = 1 - 1e-6;
const CUT_APERTURE = "a part of the aperture is outside of the image or has no values, so the sum is too low.";
const SAME_VALUES = "most pixels of the background have the same value, so their median can be wrong. Choose the statistic Mean in the settings.";
/** A warning names so many times at most. */
const MAX_LISTED_TIMES = 3;
/** The backend takes the position from times with this S/N or more. */
const LEAST_POSITION_SNR = 5;

export type LightCurveImageInfo = CARTA.LightCurveImageInfo.$Properties;
export type LightCurvePosition = CARTA.LightCurvePosition.$Properties;

/** The measurement of one image at one time */
export interface PhotometrySample {
    element: TimeSeriesElement;
    /** In `unit`. Undefined if it could not be measured */
    value?: number;
    /** One standard deviation. Undefined if the method has none */
    error?: number;
    unit: string;
    /** Why there is no value, for the user. Undefined while it is not calculated yet */
    problem?: string;
    info?: LightCurveImageInfo;
    point?: CARTA.LightCurvePoint.$Properties;
    statistics?: BasicValues;
    /** What was measured, apart from the place on the axis of the times */
    pixels?: Pixels;
    /** Whether it was measured before the last change of the region or the settings, and is measured again now */
    isOutdated?: boolean;
}

const JANSKY_PREFIXES: Record<string, number> = {"": 1, m: 1e-3, u: 1e-6, µ: 1e-6, μ: 1e-6, n: 1e-9, k: 1e3, M: 1e6};

/** Returns a value in Jy if its unit is Jy with a prefix, also if something follows, such as in "mJy/beam". Then epochs with other prefixes agree. */
export function withoutJanskyPrefix(value: number, unit: string): {value: number; unit: string} {
    const [, prefix, rest] = unit.match(/^([munkMµμ]?)Jy(?![a-z])(.*)$/) ?? [];
    return prefix === undefined ? {value, unit} : {value: value * JANSKY_PREFIXES[prefix], unit: `Jy${rest}`};
}

/** The key of an element that stays the same while images are opened and closed */
export function keyOfElement({frame, timeIndex}: Pick<TimeSeriesElement, "frame" | "timeIndex">): string {
    return `${frame.id}:${timeIndex ?? 0}`;
}

export interface ImageOfRequest {
    frame: FrameStore;
    /** What the image had when the request was made */
    pixels: Pixels;
    message: CARTA.LightCurveImage.$Properties;
}

/** What the backend says about one time of one image */
export interface Measurement {
    pixels: Pixels;
    info?: LightCurveImageInfo;
    point?: CARTA.LightCurvePoint.$Properties;
    problem?: string;
}

export interface PhotometrySettings {
    region: Pick<RegionStore, "regionType" | "controlPoints" | "rotation">;
    /** The image whose pixels the region is in */
    owner: FrameStore;
    /** The polarization, such as "Iz". "z" is that of an image without any. */
    coordinate: string;
    method: PhotometryMethod;
    fitRadius: number;
    noiseRing: NoiseRing;
    /** What is near a point source: points are other sources, and the pixels of the others are left out. */
    nearbyRegions: readonly RegionOfImage[];
    isBackgroundFitted: boolean;
    /** Whether the backend finds the position of the source in the region. If not, it is the center of the region. */
    isPositionFitted: boolean;
    /** Needed for the method Aperture */
    aperture?: ApertureSettings;
}

/**
 * Returns the request for the light curve of some images. An image without the polarization is left out.
 *
 * @param channelOf - the channel of an image whose times are not its channels. The default is the one that it shows.
 * @returns also a key: the same text means the same result.
 */
export function calculationOf(
    elements: readonly TimeSeriesElement[],
    {region, owner, coordinate, method: chosenMethod, fitRadius, noiseRing, nearbyRegions, isBackgroundFitted, isPositionFitted, aperture}: PhotometrySettings,
    channelOf: (frame: FrameStore) => number = frame => frame.chosen.channel
): {images: ImageOfRequest[]; message: CARTA.LightCurveCalculation.$Properties; key: string} {
    const images: ImageOfRequest[] = [];
    const keys: string[] = [];
    for (const frame of new Set(elements.map(element => element.frame))) {
        const stokes = stokesOfName(frame, coordinate);
        // The image has no points then. `sampleOf` says why.
        if (stokes === undefined) {
            continue;
        }
        const {timeAxis} = frame;
        const {axisPositions} = frame.chosen.pixels;
        const {fileVersion, masks} = frame.requested.pixels;
        const positions = Array.from(axisPositions, ([axis, index]) => ({axis, index})).filter(({axis}) => axis !== timeAxis?.axis);
        const times = timeAxis && {axis: timeAxis.axis, bounds: {min: 0, max: timeAxis.times.length - 1}};
        const channel = timeAxis?.isChannelAxis ? 0 : channelOf(frame);
        images.push({frame, pixels: frame.pixelChanges.of({masks, axisPositions}), message: {plane: {fileId: frame.frameInfo.fileId, channel, stokes: stokesSelectionOf(frame, stokes)}, positions, ...(times ? {times} : {})}});
        keys.push(JSON.stringify([fileVersion, channel, stokes, positions, times, masks]));
    }
    const shape = regionShapeMessageOf(region, owner);
    const [min, max] = noiseRing;
    // The nearby points are found too, also if the source is at a known point.
    const isSearched = isPositionFitted && (canFitPosition(region) || nearbyRegions.some(nearby => !canFitPosition(nearby.region)));
    const nearby = nearbyRegions.map(({region, owner}) => regionShapeMessageOf(region, owner));
    const method: Pick<CARTA.LightCurveCalculation.$Properties, "pointSource" | "aperture" | "statistics"> =
        chosenMethod === PhotometryMethod.PointSource
            ? {pointSource: {fitRadius, noiseRing: {min, max}, isBackgroundFitted, isPositionFitted: isSearched, nearbyRegions: nearby}}
            : chosenMethod === PhotometryMethod.Aperture && aperture
              ? {
                    aperture: {
                        ...(aperture.region ? {backgroundRegion: regionShapeMessageOf(aperture.region.region, aperture.region.owner)} : aperture.ring ? {backgroundRing: {min: aperture.ring[0], max: aperture.ring[1]}} : {}),
                        backgroundStatistic: aperture.statistic,
                        isBackgroundSubtracted: aperture.isSubtracted,
                        isPositionFitted: isPositionFitted && canFitPosition(region),
                        // A point has no pixels to leave out.
                        leftOutRegions: nearbyRegions.filter(({region}) => canFitPosition(region)).map(({region, owner}) => regionShapeMessageOf(region, owner)),
                        ...(aperture.gain === undefined ? {} : {gain: aperture.gain})
                    }
                }
              : {statistics: {}};
    return {images, message: {images: images.map(({message}) => message), region: shape, ...method}, key: JSON.stringify([keys, shape, method])};
}

/** The time of an element for the user, without zeros at the end */
export function timeTextOf({isoUtc, label}: Pick<TimeSeriesElement, "isoUtc" | "label">): string {
    return isoUtc.replace("T", " ").replace(/\.(\d*?)0+$/, (_, digits) => (digits ? `.${digits}` : "")) || label || "";
}

/** Writes the time of an element for the user */
export type TimeWriter = (element: TimeSeriesElement) => string;

/** Whether a source can be looked for in a region. A point is the position itself. */
export function canFitPosition({regionType}: Pick<RegionStore, "regionType">): boolean {
    return regionType !== CARTA.RegionType.POINT;
}

/** Takes the messages of one request, and gives a measurement for each time by its `keyOfElement`. */
export class PhotometryReceiver {
    private readonly infos = new Map<number, LightCurveImageInfo>();

    constructor(
        private readonly images: readonly ImageOfRequest[],
        private readonly onMeasured: (key: string, measurement: Measurement) => void
    ) {}

    /** Why no time of an image was measured, of the images for which this is so */
    get failures(): CARTA.Outcome.$Properties[] {
        return Array.from(this.infos.values()).flatMap(({outcome}) => (outcome?.code ? [outcome] : []));
    }

    handleInfo(info: LightCurveImageInfo) {
        const index = info.image ?? 0;
        const image = this.images[index];
        if (!image) {
            return;
        }
        this.infos.set(index, info);
        if (info.outcome?.code) {
            const lastTime = image.message.times?.bounds?.max ?? 0;
            for (let timeIndex = 0; timeIndex <= lastTime; timeIndex++) {
                this.onMeasured(keyOfElement({frame: image.frame, timeIndex}), {pixels: image.pixels, info, problem: info.outcome.message || "The image could not be measured"});
            }
        }
    }

    handlePoints({image: given, points}: CARTA.LightCurvePoints.$Properties) {
        const index = given ?? 0;
        const image = this.images[index];
        if (!image) {
            return;
        }
        for (const point of points ?? []) {
            const problem = point.outcome?.code ? point.outcome.message || "It could not be measured" : undefined;
            this.onMeasured(keyOfElement({frame: image.frame, timeIndex: point.timeIndex ?? 0}), {pixels: image.pixels, info: this.infos.get(index), point, problem});
        }
    }
}

/** The unit of a computed polarization that has not that of the image */
function ownUnitOf(coordinate: string): string | undefined {
    const name = coordinate.slice(0, -1);
    const isMeant = (polarization: Polarizations) => FULL_POLARIZATIONS.get(polarization) === name;
    return isMeant(Polarizations.Pangle) ? "degree" : isMeant(Polarizations.PFtotal) || isMeant(Polarizations.PFlinear) ? "%" : undefined;
}

/** Returns the value of one time with its error and unit, or why it has none. */
export function sampleOf(element: TimeSeriesElement, measurement: Measurement | undefined, {coordinate, statistic}: {coordinate: string; statistic: CARTA.StatsType}): PhotometrySample {
    const {pixels, info, point, problem} = measurement ?? {};
    const sample = {element, pixels, info, point, unit: ""};
    if (problem || !point) {
        return {...sample, problem: problem ?? (stokesOfName(element.frame, coordinate) === undefined ? "The image does not have this polarization" : undefined)};
    }
    if (point.pointSource) {
        const {flux, fluxError, peak, peakError} = point.pointSource;
        if (flux != null) {
            return {...sample, value: flux, error: fluxError ?? undefined, unit: "Jy"};
        }
        const scaled = withoutJanskyPrefix(1, info?.imageUnit ?? "");
        return {...sample, value: (peak ?? NaN) * scaled.value, error: peakError == null ? undefined : peakError * scaled.value, unit: scaled.unit};
    }
    if (point.aperture) {
        const {flux, fluxError, sum, sumError} = point.aperture;
        if (flux != null) {
            return {...sample, value: flux, error: fluxError ?? undefined, unit: "Jy"};
        }
        const scaled = withoutJanskyPrefix(1, info?.imageUnit ?? "");
        return {...sample, value: (sum ?? NaN) * scaled.value, error: sumError == null ? undefined : sumError * scaled.value, unit: scaled.unit};
    }
    const ownUnit = ownUnitOf(coordinate);
    const isFlux = statistic === CARTA.StatsType.FluxDensity;
    const statistics = point.statistics ? basicValuesOf(point.statistics as CARTA.BasicStatistics) : undefined;
    const value = statistics && basicStatistic(statistic, statistics, ownUnit === "degree");
    if (value === undefined || !isFinite(value)) {
        return {...sample, statistics, problem: isFlux && statistics?.validPixelCount ? "The image has no unit of a flux density" : "No pixel of the region has a value"};
    }
    const unit = (isFlux ? info?.fluxUnit : (ownUnit ?? info?.imageUnit)) ?? "";
    return {...sample, statistics, ...withoutJanskyPrefix(value, unit)};
}

/** How the measurements are divided into bands */
export interface BandReader {
    /** In GHz. Undefined if it is not known */
    frequencyOf: (sample: PhotometrySample) => number | undefined;
    /** The name of the band, and whether it is the one of measurements without a frequency or another value */
    bandOf: (sample: PhotometrySample) => {name: string; isUnknown: boolean};
}

const ONE_BAND: BandReader = {
    frequencyOf: ({info}) => (info?.frequencyHz == null ? undefined : info.frequencyHz / 1e9),
    bandOf: sample => ({name: "", isUnknown: sample.info?.frequencyHz == null})
};

/**
 * Returns what can make the measured values wrong or misleading, for the user.
 *
 * @param position - of the source, if the backend looked for it
 * @param textOf - writes the times in the text
 * @param bands - the default is one band for all
 * @param aperture - needed for the method Aperture
 */
export function measurementWarningsOf(
    method: PhotometryMethod,
    samples: readonly PhotometrySample[],
    position?: LightCurvePosition,
    textOf: TimeWriter = timeTextOf,
    {frequencyOf, bandOf}: BandReader = ONE_BAND,
    aperture?: ApertureSettings
): string[] {
    const measured = samples.filter(({value}) => value !== undefined);
    const warnings: string[] = [];
    const warn = (samplesOfWarning: readonly PhotometrySample[], text: (times: string) => string) => samplesOfWarning.length && warnings.push(text(listTimes(samplesOfWarning, textOf)));
    const frequencies = new Map<string, number[]>();
    for (const sample of measured) {
        const frequency = frequencyOf(sample);
        if (frequency !== undefined) {
            const {name} = bandOf(sample);
            const ofBand = frequencies.get(name) ?? [];
            ofBand.push(frequency);
            frequencies.set(name, ofBand);
        }
    }
    for (const [name, ofBand] of frequencies) {
        const [lowest, highest] = rangeOf(ofBand);
        if (highest > (1 + MAX_FREQUENCY_DIFFERENCE) * lowest) {
            warnings.push(
                name
                    ? `${name}: the images have different frequencies. A change can come from the frequency, not from the source.`
                    : "The images have different frequencies. A source can be brighter at one frequency than at another, even if it does not change in time."
            );
        }
    }
    warn(frequencies.size ? measured.filter(sample => bandOf(sample).isUnknown) : [], times => `The frequency of ${times} is unknown.`);
    warn(
        measured.filter(({info}) => !!info?.hasValueMask),
        times => `${times} with a mask by value. It hides faint pixels, so a faint source seems brighter.`
    );
    // One image has the region itself.
    const isInOtherImages = new Set(samples.map(({element}) => element.frame)).size > 1;
    warn(
        measured.filter(({info}) => isInOtherImages && !!info?.isPlacedByPixels),
        times => `${times} without coordinates of the sky. The same pixels are measured.`
    );
    if (hasErrors(method)) {
        // It has no position if the region is a point. Without a value, another warning says why.
        if (measured.length && position?.position && !position.usedCount) {
            warnings.push(`No source in the region is bright enough to find its position, with S/N of ${LEAST_POSITION_SNR} at one time or more. The center of the region is used.`);
        }
        const faintCount = position?.nearbySources?.filter(({usedCount}) => !usedCount).length;
        if (faintCount) {
            warnings.push(`${faintCount === 1 ? "A nearby source is" : `${faintCount} nearby sources are`} too faint to be found. ${faintCount === 1 ? "Its point is" : "Their points are"} used.`);
        }
        // The backend gives only their number.
        if (position?.otherCount) {
            warnings.push(`${timesText(position.otherCount)} with the brightest source at another place in the region. The curve is that of the common position.`);
        }
        warn(measured.filter(hasMuchLeft), times => `At ${times}, the ${NO_SINGLE_POINT}`);
        warn(measured.filter(isApertureCut), times => `At ${times}, ${CUT_APERTURE}`);
        if (aperture?.statistic === CARTA.BackgroundStatistic.BACKGROUND_MEDIAN) {
            warn(
                measured.filter(({point}) => !!point?.aperture?.hasSameValues),
                times => `At ${times}, ${SAME_VALUES}`
            );
        }
        if (aperture && !aperture.isSubtracted) {
            const sigmaOf = ({point}: PhotometrySample) => (point?.aperture?.backgroundError ? (point.aperture.background ?? 0) / point.aperture.backgroundError : 0);
            const levelText = (side: string, meaning: string) => (times: string) => `At ${times}, the level around the aperture is ${side} 0 by more than ${MAX_LEVEL_SIGMA} times its error, and is still in the sum. ${meaning}`;
            warn(
                measured.filter(sample => sigmaOf(sample) > MAX_LEVEL_SIGMA),
                levelText("above", "Take a background out in the settings, unless it belongs to the source.")
            );
            warn(
                measured.filter(sample => sigmaOf(sample) < -MAX_LEVEL_SIGMA),
                levelText("below", "Some of the brightness can be missing, as in an image of an interferometer without short baselines.")
            );
        }
        warn(
            measured.filter(({error, point}) => error === undefined && !(point?.aperture?.rms === 0)),
            times => `${times} without an error, because there are too few pixels around the source.`
        );
        // In images with a beam, the noise is not that of photons.
        if (aperture && aperture.gain === undefined && measured.some(({point}) => !point?.beam?.majorAxis)) {
            warnings.push("Without a gain, the errors do not have the noise of the photons of the source, so they are too small for a bright source. Type the gain in the settings.");
        }
    }
    if (method !== PhotometryMethod.PointSource) {
        const beams = measured.flatMap(({point}) => (point?.beam?.majorAxis ? [point.beam.majorAxis * (point.beam.minorAxis ?? 0)] : []));
        const [smallest, largest] = rangeOf(beams);
        if (largest > 1.2 * smallest) {
            warnings.push("The beams differ. A region has another part of a point source in each image. Use the method Point source for one.");
        }
    }
    return warnings;
}

/** Such as "2 times" */
export function timesText(number: number): string {
    return number === 1 ? "1 time" : `${number} times`;
}

/** Such as "1 time (2019-06-06 01:02:03)". It names only the first ones of many. */
export function listTimes(samples: readonly PhotometrySample[], textOf: TimeWriter = timeTextOf): string {
    const names = samples.slice(0, MAX_LISTED_TIMES).map(({element}) => textOf(element));
    const more = samples.length - names.length;
    return `${timesText(samples.length)} (${names.join(", ")}${more ? `, and ${more} more` : ""})`;
}

/** Returns the lowest and the highest value. There can be too many for the arguments of `Math.min`. */
export function rangeOf(values: readonly number[]): [number, number] {
    return values.reduce<[number, number]>(([low, high], value) => [Math.min(low, value), Math.max(high, value)], [Infinity, -Infinity]);
}

/** Whether more than noise is left after the fit of a point source */
export function hasMuchLeft({point}: PhotometrySample): boolean {
    const {residualRatio, rms, peak} = point?.pointSource ?? {};
    return residualRatio != null && rms != null && residualRatio > MAX_RESIDUAL_RATIO && residualRatio * rms > MAX_RESIDUAL_PART * Math.abs(peak ?? 0);
}

/** Whether some pixels of an aperture have no value */
function isApertureCut({point}: PhotometrySample): boolean {
    return (point?.aperture?.coverage ?? 1) < WHOLE_COVERAGE;
}

/** What the user should know about one value, or why there is none. Undefined if it is as it should be */
export function noteOf(sample: PhotometrySample): string | undefined {
    if (sample.value === undefined) {
        return sample.problem;
    }
    if (sample.isOutdated) {
        return "This value is from before the last change, until the new measurement is done.";
    }
    return hasMuchLeft(sample) ? `The ${NO_SINGLE_POINT}` : isApertureCut(sample) ? `A${CUT_APERTURE.slice(1)}` : undefined;
}

/** Whether a region has an inside, or is a point. The backend measures no annotation. */
export function isMeasurable(region: RegionStore): boolean {
    return !region.isTemporary && !region.isAnnotation && region.regionId > 0 && (region.isClosedRegion || region.regionType === CARTA.RegionType.POINT);
}

/** Returns the number of a polarization such as "Iz" in an image. An image without polarizations counts as Stokes I, unless the file names the only one that it has. Undefined if the image has not got it. */
export function stokesOfName(frame: FrameStore, coordinate: string): number | undefined {
    if (!frame.hasStokes) {
        return coordinate === "z" || coordinate === `${FULL_POLARIZATIONS.get(frame.polarizations[0]) ?? "I"}z` ? 0 : undefined;
    }
    const name = coordinate === "z" ? "I" : coordinate.slice(0, -1);
    const index = frame.polarizations.findIndex(polarization => FULL_POLARIZATIONS.get(polarization) === name);
    if (index === -1) {
        return undefined;
    }
    return index < frame.frameInfo.fileInfoExtended.stokes ? index : frame.polarizations[index];
}
