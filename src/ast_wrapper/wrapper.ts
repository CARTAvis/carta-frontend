import * as Ast from "starlink-ast";

import {CanvasGrf} from "./canvasGrf";
import {withoutHour24} from "./midnight";

export {fonts, setColor, setColors} from "./canvasGrf";

export type FrameSet = Ast.FrameSet;
export type Frame = Ast.Frame;
export type SpecFrame = Ast.Frame;
export type Mapping = Ast.Mapping | Ast.FrameSet;
export type AstObject = FrameSet | Frame | Mapping;

type Point = {x: number; y: number};
type Point3D = {x: number; y: number; z: number};

const ARCSEC_PER_RADIAN = (180 / Math.PI) * 3600;
const SECONDS_PER_DAY = 86400;

let lastErrorMessage = "";
let canvasContext: CanvasRenderingContext2D;
/** The format settings that each frame set has from getFormattedCoordinates. */
const CURRENT_FORMATS = new WeakMap<AstObject, string>();

/** Runs `action`. If AST fails, keeps the message for getLastErrorMessage and returns `fallback`. */
function attempt<T>(action: () => T, fallback: T): T {
    try {
        return action();
    } catch (error) {
        lastErrorMessage = error instanceof Error ? error.message : String(error);
        console.error(`AST: ${lastErrorMessage}`);
        return fallback;
    }
}

/** Runs `action`, and then frees all objects that it gave to `keep`. They are in the memory of the WebAssembly module. */
function scoped<T>(action: (keep: <O extends {free(): void} | null>(object: O) => O) => T): T {
    const objects: {free(): void}[] = [];
    try {
        return action(object => {
            if (object) {
                objects.push(object);
            }
            return object;
        });
    } finally {
        objects.forEach(object => object.free());
    }
}

/** AST gets settings as they are, but the settings of the frontend have "%%" for a percent sign, as in a C format string. */
function unescapePercent(settings: string): string {
    return settings.replace(/%%/g, "%");
}

export function getLastErrorMessage(): string {
    return lastErrorMessage;
}

export function clearLastErrorMessage(): void {
    lastErrorMessage = "";
}

/** Sets the canvas that the next plot is drawn on, with its y axis pointing up. */
export function setCanvas(canvas: HTMLCanvasElement): void {
    canvasContext = canvas.getContext("2d")!;
    canvasContext.imageSmoothingEnabled = false;
    canvasContext.scale(1, -1);
    canvasContext.translate(0, -canvas.height);
}

/** Draws the coordinate grid of an image that is fitted into the canvas without its padding. Returns 0, or 1 if AST fails. */
export function plot(
    frameSet: FrameSet,
    imageX1: number,
    imageX2: number,
    imageY1: number,
    imageY2: number,
    width: number,
    height: number,
    paddingLeft: number,
    paddingRight: number,
    paddingTop: number,
    paddingBottom: number,
    options: string
): number {
    if (!frameSet) {
        return 1;
    }
    const [x1, x2] = [paddingLeft, width - paddingRight];
    const [y1, y2] = [paddingBottom, height - paddingTop];
    const scale = Math.min((x2 - x1) / (imageX2 - imageX1), (y2 - y1) / (imageY2 - imageY1));
    const [halfWidth, halfHeight] = [0.5 * (imageX2 - imageX1) * scale, 0.5 * (imageY2 - imageY1) * scale];
    const [centerX, centerY] = [0.5 * (x1 + x2), 0.5 * (y1 + y2)];
    const graphBox = [centerX - halfWidth, centerY - halfHeight, centerX + halfWidth, centerY + halfHeight];

    return attempt(
        () =>
            scoped(keep => {
                const grf = new CanvasGrf(canvasContext);
                keep(new Ast.Plot(frameSet, graphBox, [imageX1, imageY1, imageX2, imageY2], unescapePercent(options))).grid(grf);
                return 0;
            }),
        1
    );
}

/**
 * Reads the coordinates that the backend sends for an image, for some of its pixel axes. The pixels of the text
 * start at 1, and those of the result at 0. Returns null if there are no coordinates, or if `isOnlySky` and they
 * are not on the sky.
 *
 * @param chosenAxes - the axes to read, from 1, in the order of the result. An axis that the text does not have is left out
 * @param otherPixels - the pixel of each other axis, by the number of the axis, both from 1. An axis that is left out is at its first pixel
 */
export function readFrameSet(text: string | null | undefined, chosenAxes: number[], otherPixels: ReadonlyMap<number, number> = new Map(), isOnlySky: boolean = false): FrameSet | null {
    if (!text) {
        return null;
    }
    return attempt(
        () =>
            scoped(keep => {
                const image = keep(Ast.fromNative(text));
                if (!(image instanceof Ast.FrameSet)) {
                    return null;
                }
                const axes = chosenAxes.filter(axis => axis >= 1 && axis <= image.nin);

                // Axes that do not depend on others can be converted back to pixels in all cases
                const split = image.mapSplit(axes);
                const splitMapping = split && keep(split.map);
                const isIndependent = split?.outAxes.length === axes.length && split.outAxes.every(axis => axes.includes(axis));
                const world = keep(image.frame("current")).pickAxes(axes);
                [world.frame, world.map].forEach(keep);
                let mapping = splitMapping;
                if (isIndependent && split.outAxes.some((axis, i) => axis !== axes[i])) {
                    const outAxes = Array.from(split.outAxes);
                    const order = keep(
                        Ast.Mapping.perm(
                            outAxes.map(axis => axes.indexOf(axis) + 1),
                            axes.map(axis => outAxes.indexOf(axis) + 1)
                        )
                    );
                    mapping = keep(Ast.Mapping.series(splitMapping!, order));
                } else if (!isIndependent) {
                    const allPixels = Array.from({length: image.nin}, (_, i) => otherPixels.get(i + 1) ?? 1);
                    const allAxes = keep(
                        Ast.Mapping.perm(
                            axes,
                            allPixels.map((_, i) => axes.indexOf(i + 1) + 1 || -(i + 1)),
                            allPixels
                        )
                    );
                    mapping = keep(Ast.Mapping.series(keep(Ast.Mapping.series(allAxes, image)), world.map));
                }
                if (isOnlySky && !world.frame.get("Domain").includes("SKY")) {
                    return null;
                }

                const fromZero = keep(Ast.Mapping.series(keep(Ast.Mapping.shift(axes.map(() => 1))), mapping!));
                const labels = ["X", "Y"].slice(0, axes.length).map((name, i) => `,Label(${i + 1})=${name} coordinate`);
                const frameSet = new Ast.FrameSet(keep(new Ast.Frame(axes.length, `Domain=GRID${labels.join("")}`)));
                frameSet.addFrame("base", keep(fromZero.simplify()), world.frame);
                return frameSet;
            }),
        null
    );
}

/**
 * Lets the longitudes along an axis, in radians, go on where they jump by a whole turn, such as after 24 hours. A table with a jump cannot be
 * converted back to pixels. Values without a position stay as they are.
 */
function removeTurns(longitudes: Float64Array) {
    const turn = 2 * Math.PI;
    let turns = 0;
    let hasJump = false;
    let previous = NaN;
    let smallest = Infinity;
    longitudes.forEach((value, i) => {
        // AST has a very large number for a position that does not exist.
        if (!(Math.abs(value) < 1e9)) {
            return;
        }
        if (Math.abs(value - previous) >= Math.PI) {
            turns -= Math.sign(value - previous);
            hasJump = true;
        }
        previous = value;
        longitudes[i] = value + turns * turn;
        smallest = Math.min(smallest, longitudes[i]);
    });
    if (hasJump) {
        // From 0 on, as people count them
        const shift = Math.ceil(-smallest / turn) * turn;
        longitudes.forEach((value, i) => (longitudes[i] = value + shift));
    }
}

/** Returns the coordinate along one axis as a table, because a direction axis alone cannot be converted back to pixels. `pixelOf` gives the pixels of the other axes. */
function tabulateAxis(frameSet: Ast.FrameSet, axis: number, sampleCount: number, pixelOf: (axis: number) => number): Ast.Mapping {
    const pixels = Array.from({length: frameSet.nin}, (_, i) => (i + 1 === axis ? new Float64Array(sampleCount).map((_, k) => k + 1) : new Float64Array(sampleCount).fill(pixelOf(i + 1))));
    const values = frameSet.tran(pixels)[axis - 1];
    // Not by its symbol, which is "RA", "l" or "Lambda"
    if (getString(frameSet, `IsLonAxis(${axis})`) === "1") {
        removeTurns(values);
    }
    return Ast.Mapping.lut(values, 1, 1);
}

/** What the dates of a time axis are counted from */
export interface TimeOrigin {
    /** The date at the value 0, as MJD in UTC */
    zeroMjd: number;
    /** The unit of the values, such as "s" */
    unit: string;
    /** The digits after the seconds */
    digits: number;
}

/**
 * Reads the coordinates of two axes that are not both on the sky, such as the frequency and the time, or the right ascension and the
 * frequency. Each axis depends only on its own pixel, and the others are at a fixed one. The pixels of the result start at 0.
 *
 * @param axes - the two axes, from 1
 * @param lengths - the numbers of pixels of the two axes
 * @param otherPixels - as for `readFrameSet`
 * @param timeOrigins - for each of the two axes, what its dates are counted from. An axis without it shows its values as they are
 */
export function readPlaneFrameSet(
    text: string | null | undefined,
    axes: [number, number],
    lengths: [number, number],
    otherPixels: ReadonlyMap<number, number> = new Map(),
    timeOrigins: readonly (TimeOrigin | undefined)[] = []
): FrameSet | null {
    if (!text) {
        return null;
    }
    return attempt(
        () =>
            scoped(keep => {
                const image = keep(Ast.fromNative(text));
                if (!(image instanceof Ast.FrameSet) || axes.some(axis => axis < 1 || axis > image.nin)) {
                    return null;
                }
                const [x, y] = axes.map((axis, i) => {
                    const split = image.mapSplit([axis]);
                    const mapping = split && keep(split.map);
                    return mapping && split.outAxes.length === 1 && split.outAxes[0] === axis ? mapping : keep(tabulateAxis(image, axis, Math.max(lengths[i], 2), other => otherPixels.get(other) ?? 1));
                });
                const current = keep(image.frame("current"));
                const pick = (picked: number[]) => {
                    const {frame, map} = current.pickAxes(picked);
                    keep(map);
                    return keep(frame);
                };
                const pickWithDates = (axis: number, origin: TimeOrigin | undefined) =>
                    origin ? keep(Ast.Frame.time(`System=MJD,TimeScale=UTC,TimeOrigin=${origin.zeroMjd},Unit(1)=${origin.unit},Format(1)=iso.${origin.digits},Label(1)=Time (UTC)`)) : pick([axis]);
                const world = timeOrigins.some(origin => origin) ? keep(Ast.Frame.compound(pickWithDates(axes[0], timeOrigins[0]), pickWithDates(axes[1], timeOrigins[1]))) : pick(axes);
                const fromZero = keep(Ast.Mapping.series(keep(Ast.Mapping.shift([1, 1])), keep(Ast.Mapping.parallel(x, y))));
                const frameSet = new Ast.FrameSet(keep(new Ast.Frame(2, "Domain=GRID,Label(1)=X coordinate,Label(2)=Y coordinate")));
                frameSet.addFrame("base", keep(fromZero.simplify()), world);
                return frameSet;
            }),
        null
    );
}

/** Whether the coordinates of other axes change with the pixel of one of these axes, which count from 1. */
export function dependsOnAxes(text: string | null | undefined, axes: number[]): boolean {
    if (!text || !axes.length) {
        return false;
    }
    return attempt(
        () =>
            scoped(keep => {
                const image = keep(Ast.fromNative(text));
                if (!(image instanceof Ast.FrameSet)) {
                    return false;
                }
                const others = Array.from({length: image.nin}, (_, i) => i + 1).filter(axis => !axes.includes(axis));
                const split = image.mapSplit(others);
                if (split) {
                    keep(split.map);
                }
                return !others.every(axis => split?.outAxes.includes(axis));
            }),
        false
    );
}

export function getSpectralFrame(frameSet: FrameSet): SpecFrame {
    return attempt(
        () =>
            scoped(keep => {
                const found = frameSet && keep(frameSet.findFrame(keep(Ast.Frame.spec("MaxAxes=100,MinAxes=0")), " "));
                return found ? found.frame("current") : null;
            }),
        null
    )!;
}

/** Makes a 2D frame set with the sky coordinates of the first two pixel axes. */
export function getSkyFrameSet(frameSet: FrameSet): FrameSet {
    return attempt(
        () =>
            scoped(keep => {
                const found = frameSet && keep(frameSet.findFrame(keep(Ast.Frame.sky("MaxAxes=100,MinAxes=0")), " "));
                const split = found && frameSet.mapSplit([1, 2]);
                if (!split) {
                    return null;
                }
                const mapping = keep(keep(split.map).simplify());
                const pixelFrame = keep(new Ast.Frame(2, "Title=Pixel Coordinates,Domain=GRID,Label(1)=X coordinate,Label(2)=Y coordinate"));
                const skyFrameSet = new Ast.FrameSet(pixelFrame);
                skyFrameSet.addFrame("current", mapping, keep(found.frame("current")));
                return skyFrameSet;
            }),
        null
    )!;
}

/** The mapping from the pixels of `source` to those of `destination`, through their coordinates. */
export function getSpatialMapping(source: FrameSet, destination: FrameSet): Mapping {
    return attempt(
        () =>
            scoped(keep => {
                const toPixels = keep(destination.mapping("base", "current"));
                toPixels.invert();
                return Ast.Mapping.series(source, toPixels);
            }),
        null
    )!;
}

export function initDummyFrame(): FrameSet {
    return scoped(keep => {
        const frameSet = new Ast.FrameSet(keep(new Ast.Frame(2)));
        frameSet.addFrame(1, keep(Ast.Mapping.shift([0, 0])), keep(new Ast.Frame(2, "Label(1)=X coordinate,Label(2)=Y coordinate,Domain=PIXEL")));
        return frameSet;
    });
}

/** Returns 0, or 1 if AST fails. */
export function set(object: AstObject, settings: string): number {
    if (!object) {
        return 1;
    }
    return attempt(() => {
        object.set(unescapePercent(settings));
        return 0;
    }, 1);
}

export function setI(object: AstObject, attribute: string, value: number): void {
    attempt(() => object.setAttr(attribute, value), undefined);
}

export function getString(object: AstObject, attribute: string): string {
    return attempt(() => (object?.has(attribute) ? object.get(attribute) : null), null)!;
}

export function geodesicDistance(frameSet: FrameSet, x1: number, y1: number, x2: number, y2: number): number {
    return attempt(() => {
        const {x, y} = transformPointArrays(frameSet, new Float64Array([x1, x2]), new Float64Array([y1, y2]));
        return frameSet.distance([x[0], y[0]], [x[1], y[1]]) * ARCSEC_PER_RADIAN;
    }, NaN);
}

export function format(frameSet: FrameSet, axis: number, value: number): string {
    return attempt(() => (frameSet ? withoutHour24(frameSet.format(axis, value)) : null), null)!;
}

export function copy<T extends AstObject>(object: T): T {
    return object && ((object as FrameSet).copy() as AstObject as T);
}

export function deleteObject(object: AstObject | null | undefined): void {
    object?.free();
}

export function invert(object: FrameSet): void {
    object.invert();
}

export function convert(from: FrameSet | Frame, to: Frame | FrameSet, domainList: string): FrameSet {
    return attempt(() => from.convert(to, domainList), null)!;
}

export function shiftMap2D(x: number, y: number): Mapping {
    return Ast.Mapping.shift([x, y]);
}

export function scaleMap2D(x: number, y: number): Mapping {
    return Ast.Mapping.diagonal([x, y]);
}

export function frame(axisCount: number, options: string): Frame {
    return new Ast.Frame(axisCount, options);
}

export function addFrame(frameSet: FrameSet, index: number, mapping: Mapping, newFrame: Frame): void {
    attempt(() => frameSet.addFrame(index, mapping, newFrame), undefined);
}

/**
 * Makes a mapping of two axes that multiplies the frequency of the spectral axis, whatever the system of
 * its frame. The other axis does not change.
 */
export function createRestFrameMapping2D(spectralFrame: SpecFrame, spectralAxis: number, frequencyFactor: number): Mapping {
    if (!spectralFrame || (spectralAxis !== 1 && spectralAxis !== 2) || !(isFinite(frequencyFactor) && frequencyFactor > 0)) {
        return null!;
    }
    return attempt(
        () =>
            scoped(keep => {
                const frequencyFrame = keep(spectralFrame.copy());
                frequencyFrame.set("System=FREQ,Unit=Hz");
                const toFrequency = keep(spectralFrame.convert(frequencyFrame, ""));
                const fromFrequency = keep(frequencyFrame.convert(spectralFrame, ""));
                if (!toFrequency || !fromFrequency) {
                    return null;
                }
                const scaled = keep(Ast.Mapping.series(toFrequency, keep(Ast.Mapping.zoom(1, frequencyFactor))));
                const spectral = keep(Ast.Mapping.series(scaled, fromFrequency));
                const unit = keep(Ast.Mapping.unit(1));
                return spectralAxis === 1 ? Ast.Mapping.parallel(spectral, unit) : Ast.Mapping.parallel(unit, spectral);
            }),
        null
    )!;
}

/** Makes a frame set whose pixels are scaled and rotated around an origin, and then shifted. */
export function createTransformedFrameset(frameSet: FrameSet, offsetX: number, offsetY: number, angle: number, originX: number, originY: number, scaleX: number, scaleY: number): FrameSet {
    return attempt(
        () =>
            scoped(keep => {
                const sin = Math.sin(angle);
                const cos = Math.cos(angle);
                const matrix = keep(Ast.Mapping.matrix(2, 2, [cos * scaleX, -sin * scaleX, sin * scaleY, cos * scaleY]));
                const toOrigin = keep(Ast.Mapping.shift([-originX, -originY]));
                const fromOrigin = keep(Ast.Mapping.shift([originX + offsetX, originY + offsetY]));
                const pixelMapping = keep(Ast.Mapping.series(keep(Ast.Mapping.series(toOrigin, matrix)), fromOrigin));
                const pixelFrame = keep(frameSet.frame("base"));
                const transformed = new Ast.FrameSet(pixelFrame);
                transformed.addFrame(1, pixelMapping, pixelFrame);
                transformed.addFrame(2, keep(frameSet.mapping("base", "current")), keep(frameSet.frame("current")));
                return transformed;
            }),
        null
    )!;
}

/** Makes a frame set with coordinates relative to a position, which is the origin, or the pole if `skyRefIs` is 1. */
export function createOffsetFrameset(frameSet: FrameSet, offsetX: number, offsetY: number, pixelOffsetX: number, pixelOffsetY: number, skyRefIs: number): FrameSet {
    if (!frameSet) {
        return null!;
    }
    return attempt(
        () =>
            scoped(keep => {
                const offset = frameSet.copy();
                try {
                    const {current, base} = offset;
                    // Use AST's built-in offset coordinate system which properly handles spherical geometry
                    // Temporarily switch to the sky frame to ensure SkyRef attributes apply correctly.
                    offset.current = 2;
                    offset.setAttr("SkyRef(1)", offsetX);
                    offset.setAttr("SkyRef(2)", offsetY);
                    if (skyRefIs === 1) {
                        offset.set("SkyRefIs=Pole");
                        offset.set("Label(1)=Offset longitude,Label(2)=Offset colatitude");
                        // Remap the sky frame so the latitude axis shows colatitude: lat' = pi/2 - lat.
                        offset.remapFrame(2, keep(Ast.Mapping.series(keep(Ast.Mapping.diagonal([1, -1])), keep(Ast.Mapping.shift([0, 0.5 * Math.PI])))));
                    } else {
                        offset.set("SkyRefIs=Origin");
                        offset.set("Label(1)=Offset coordinate,Label(2)=Offset coordinate");
                    }
                    offset.current = current;

                    const gridFrame = keep(new Ast.Frame(2, "Label(1)=X offset coordinate,Label(2)=Y offset coordinate,Domain=GRID"));
                    offset.addFrame("base", keep(Ast.Mapping.shift([-pixelOffsetX, -pixelOffsetY])), gridFrame);
                    // If the current frame was the base (image coordinates), stay at the newly-added offset image frame.
                    offset.current = current === base ? offset.nframe : offset.current;
                    return offset;
                } catch (error) {
                    offset.free();
                    throw error;
                }
            }),
        null
    )!;
}

/** Makes a 2D frame set of a spectral axis and one direction axis, for an image whose hidden axis is the other direction. */
export function makeSwappedFrameSet(frameSet: FrameSet, directionAxis: number, spectralAxis: number, pixelZ: number, sampleCount: number): FrameSet {
    return attempt(
        () =>
            scoped(keep => {
                if (frameSet.nin !== 3 || frameSet.nout !== 3) {
                    return null;
                }
                const split = frameSet.mapSplit([spectralAxis]);
                if (!split || keep(split.map).nout !== 1) {
                    return null;
                }

                const directionMapping = keep(tabulateAxis(frameSet, directionAxis, sampleCount, axis => (axis === spectralAxis ? 1 : Math.max(pixelZ, 0))));

                const isSpectralSecond = spectralAxis === 2;
                const axes = isSpectralSecond ? [directionAxis, spectralAxis] : [spectralAxis, directionAxis];
                const mapping = keep(isSpectralSecond ? Ast.Mapping.parallel(directionMapping, split.map) : Ast.Mapping.parallel(split.map, directionMapping));
                const pixelAxes = keep(frameSet.frame("base")).pickAxes(axes);
                const worldAxes = keep(frameSet.frame("current")).pickAxes(axes);
                [pixelAxes, worldAxes].forEach(picked => [picked.frame, picked.map].forEach(keep));
                const swapped = new Ast.FrameSet(pixelAxes.frame);
                swapped.addFrame("base", mapping, worldAxes.frame);
                return swapped;
            }),
        null
    )!;
}

/**
 * Reads the time as MJD. Returns NaN for text that is not a date, also if only its end is wrong.
 */
export function parseDateToMJD(dateString: string, timeScale: string): number {
    if (!dateString) {
        return NaN;
    }
    // AST cannot represent the 23:59:60 label directly in UTC MJD
    const isUtcLeapSecond = timeScale === "UTC" && /^[^T]*T23:59:60(\.\d+)?$/.test(dateString);
    const text = isUtcLeapSecond ? dateString.replace("T23:59:60", "T23:59:59") : dateString;
    const mjd = attempt(
        () =>
            scoped(keep => {
                const {value, nchars} = keep(makeTimeFrame(timeScale)).unformat(1, text);
                return nchars === text.length ? value : NaN;
            }),
        NaN
    );
    if (!isUtcLeapSecond || !isFinite(mjd)) {
        return mjd;
    }

    const dayBoundary = Math.floor(mjd) + 1;
    const taiBeforeBoundary = convertMJD(dayBoundary - 1 / SECONDS_PER_DAY, "UTC", "TAI");
    const taiAtBoundary = convertMJD(dayBoundary, "UTC", "TAI");
    if (!(Math.abs((taiAtBoundary - taiBeforeBoundary) * SECONDS_PER_DAY - 2) <= 1e-3)) {
        return NaN;
    }
    // Preserve the physical one-second transition in TAI, then project it back to AST's UTC MJD.
    return convertMJD(convertMJD(mjd, "UTC", "TAI") + 1 / SECONDS_PER_DAY, "TAI", "UTC");
}

function makeTimeFrame(timeScale: string): Frame {
    return Ast.Frame.time(`System=MJD${timeScale ? `,TimeScale=${timeScale}` : ""}`);
}

export function convertMJD(mjd: number, scaleIn: string, scaleOut: string): number {
    return attempt(
        () =>
            scoped(keep => {
                const conversion = keep(keep(makeTimeFrame(scaleIn)).convert(keep(makeTimeFrame(scaleOut || scaleIn)), ""));
                return conversion ? conversion.tranPoint([mjd])[0] : NaN;
            }),
        NaN
    );
}

export function formatMJDToDate(mjd: number, timeScale: string, digits: number): string {
    return attempt(
        () =>
            scoped(keep => {
                const timeFrame = keep(makeTimeFrame(timeScale));
                timeFrame.set(`Format(1)=iso.${Math.min(Math.max(Math.trunc(digits), 0), 9)}T`);
                return withoutHour24(timeFrame.format(1, mjd));
            }),
        null
    )!;
}

export function getFormattedCoordinates(frameSet: FrameSet, x: number | undefined, y: number | undefined, formatString?: string, isTemporary?: boolean): {x: string; y: string} {
    const previousFormat = CURRENT_FORMATS.get(frameSet);
    if (formatString && (isTemporary || previousFormat !== formatString)) {
        set(frameSet, formatString);
        if (!isTemporary) {
            CURRENT_FORMATS.set(frameSet, formatString);
        }
    }
    const result = {x: x === undefined ? undefined : format(frameSet, 1, x), y: y === undefined ? undefined : format(frameSet, 2, y)};
    if (isTemporary && previousFormat) {
        set(frameSet, previousFormat);
    }
    return result as {x: string; y: string};
}

/** Reads a formatted world coordinate. An axis that AST cannot read is NaN. */
export function getWCSValueFromFormattedString(frameSet: FrameSet, formatString: Record<"x" | "y", string>): Point {
    // AST reports no error for a string it cannot read at all, such as "banana" or "". It then reads no characters.
    // A string with text after the value, such as "269.1deg", still gives the value.
    const read = (axis: number, text: string) =>
        attempt(() => {
            const {value, nchars} = frameSet.unformat(axis, text ?? "");
            return nchars > 0 ? value : NaN;
        }, NaN);
    return {x: read(1, formatString.x), y: read(2, formatString.y)};
}

export function transformPointArrays(mapping: Mapping, xIn: Float64Array, yIn: Float64Array, isForward: boolean = true): {x: Float64Array; y: Float64Array} {
    // Return empty array if arguments are invalid
    if (!(xIn instanceof Float64Array) || !(yIn instanceof Float64Array) || xIn.length !== yIn.length) {
        return {x: new Float64Array(1), y: new Float64Array(1)};
    }
    const [x, y] = attempt(() => mapping.tran([xIn, yIn], isForward), [new Float64Array(xIn.length).fill(NaN), new Float64Array(xIn.length).fill(NaN)]);
    return {x, y};
}

export function transform3DPointArrays(mapping: Mapping, xIn: Float64Array, yIn: Float64Array, zIn: Float64Array, isForward: boolean = true): {x: Float64Array; y: Float64Array; z: Float64Array} {
    // Return empty array if arguments are invalid
    if (!(xIn instanceof Float64Array) || !(yIn instanceof Float64Array) || !(zIn instanceof Float64Array) || xIn.length !== yIn.length || yIn.length !== zIn.length) {
        return {x: new Float64Array(1), y: new Float64Array(1), z: new Float64Array(1)};
    }
    const [x, y, z] = attempt(
        () => mapping.tran([xIn, yIn, zIn], isForward),
        [xIn, yIn, zIn].map(values => new Float64Array(values.length).fill(NaN))
    );
    return {x, y, z};
}

/** Converts the values of a mapping with one axis. */
export function transformValues(mapping: Mapping, values: Float64Array): Float64Array {
    return attempt(() => mapping.tran([values])[0], new Float64Array(values.length).fill(NaN));
}

export function transformPoint(mapping: Mapping, x: number, y: number, isForward: boolean = true): Point {
    const [xOut, yOut] = attempt(() => mapping.tranPoint([x, y], isForward), [NaN, NaN]);
    return {x: xOut, y: yOut};
}

export function transform3DPoint(mapping: Mapping, x: number, y: number, z: number, isForward: boolean = true): Point3D {
    const [xOut, yOut, zOut] = attempt(() => mapping.tranPoint([x, y, z], isForward), [NaN, NaN, NaN]);
    return {x: xOut, y: yOut, z: zOut};
}

/** Gets the pixels of points along the shortest line between two positions on the sky, without its end. */
export function getGeodesicPointArray(frameSet: FrameSet, pointCount: number, start: Point, finish: Point): Float64Array {
    return attempt(
        () => {
            const [from, to] = [
                [start.x, start.y],
                [finish.x, finish.y]
            ];
            const step = frameSet.distance(from, to) / pointCount;
            return toPixelArray(
                frameSet,
                Array.from({length: pointCount}, (_, i) => frameSet.offset(from, to, step * i))
            );
        },
        new Float64Array(pointCount * 2).fill(NaN)
    );
}

/** Gets the pixels of points along one axis of the coordinates, without the end. */
export function getAxisPointArray(frameSet: FrameSet, pointCount: number, axis: number, x: number, y: number, distance: number): Float64Array {
    return attempt(
        () =>
            toPixelArray(
                frameSet,
                Array.from({length: pointCount}, (_, i) => {
                    const offset = (distance / pointCount) * i;
                    return axis === 1 ? [frameSet.axOffset(1, x, offset), y] : [x, frameSet.axOffset(2, y, offset)];
                })
            ),
        new Float64Array(pointCount * 2).fill(NaN)
    );
}

function toPixelArray(frameSet: FrameSet, points: number[][]): Float64Array {
    const [x, y] = frameSet.tran(
        [0, 1].map(i => Float64Array.from(points, point => point[i])),
        false
    );
    return Float64Array.from({length: 2 * points.length}, (_, i) => (i % 2 ? y : x)[i >> 1]);
}

export function transformSpectralPoint(spectralFrame: SpecFrame | null, type: string | null, unit: string | null, system: string | null, value: number, isForward: boolean = true): number {
    return transformSpectralPointArray(spectralFrame, type, unit, system, [value], isForward)[0];
}

/** Converts values of a spectral frame to another type, unit and rest frame, or back. A value that cannot be converted is NaN. */
export function transformSpectralPointArray(spectralFrame: SpecFrame | null, type: string | null, unit: string | null, system: string | null, values: Float64Array | Array<number> | undefined, isForward: boolean = true): Float64Array {
    if (!values?.length) {
        return new Float64Array([]);
    }
    const failed = new Float64Array(values.length).fill(NaN);
    if (!spectralFrame) {
        return failed;
    }
    return attempt(
        () =>
            scoped(keep => {
                const target = keep(spectralFrame.copy());
                Object.entries({System: type, Unit: unit, StdOfRest: system}).forEach(([name, value]) => value && target.set(`${name}=${value}`));
                const conversion = keep(spectralFrame.convert(target, ""));
                return conversion ? conversion.tran([Float64Array.from(values)], isForward)[0].map(value => (isFinite(value) ? value : NaN)) : failed;
            }),
        failed
    );
}

/** The kinds of flux density that AST converts units of: its name, the SI unit, and what the density is per. */
const FLUX_KINDS = [
    {system: "FLXDN", unit: "W/m**2/Hz", isPerWavelength: false, isPerSolidAngle: false},
    {system: "FLXDNW", unit: "W/m**2/m", isPerWavelength: true, isPerSolidAngle: false},
    {system: "SFCBR", unit: "W/m**2/Hz/sr", isPerWavelength: false, isPerSolidAngle: true},
    {system: "SFCBRW", unit: "W/m**2/m/sr", isPerWavelength: true, isPerSolidAngle: true}
];

/**
 * Reads a unit of flux density or surface brightness, such as "10**(-20)*erg/s/cm**2/Angstrom".
 *
 * @returns the factor to the SI unit, in m and not Hz for a density per wavelength, or undefined for another unit and for one that AST cannot read.
 */
export function readFluxUnit(unit: string): {factor: number; isPerWavelength: boolean; isPerSolidAngle: boolean} | undefined {
    if (!/^[\w\s.*/^()+-]+$/.test(unit)) {
        return undefined;
    }
    return scoped(keep => {
        // The package has no function that makes a FluxFrame, so read its text form.
        const spectrum = Ast.toNative(keep(Ast.Frame.spec("System=FREQ")));
        const fluxFrame = (system: string, frameUnit: string) =>
            keep(
                Ast.fromNative(
                    `Begin FluxFrame\nNaxes = 1\nDomain = "FLUX"\nSystem = "${system}"\nAx1 =\nBegin Axis\nUnit = "${frameUnit}"\nEnd Axis\nIsA Frame\nSpcVl = 1\nSpcFr =\n${spectrum}\nFlxFr =\n${spectrum}\nEnd FluxFrame\n`
                ) as Ast.Frame
            );
        for (const {system, unit: standardUnit, isPerWavelength, isPerSolidAngle} of FLUX_KINDS) {
            try {
                const factor = keep(fluxFrame(system, unit).convert(fluxFrame(system, standardUnit)))?.tran([Float64Array.of(1)])[0][0];
                if (factor && isFinite(factor)) {
                    return {factor, isPerWavelength, isPerSolidAngle};
                }
            } catch {
                // AST cannot read the unit.
                return undefined;
            }
        }
        return undefined;
    });
}

export function normalizeCoordinates(frameSet: FrameSet, x: number, y: number): Point {
    const [xOut, yOut] = attempt(() => frameSet.norm([x, y]), [x, y]);
    return {x: xOut, y: yOut};
}

/** Gets a grid of converted positions, as x and y of each, row by row. */
export function getTransformGrid(mapping: Mapping, xMin: number, xMax: number, xCount: number, yMin: number, yMax: number, yCount: number, isForward: boolean): Float32Array {
    const count = xCount * yCount;
    const deltaX = (xMax - xMin) / xCount;
    const deltaY = (yMax - yMin) / yCount;
    const xIn = Float64Array.from({length: count}, (_, i) => xMin + (i % xCount) * deltaX);
    const yIn = Float64Array.from({length: count}, (_, i) => yMin + Math.floor(i / xCount) * deltaY);
    const {x, y} = transformPointArrays(mapping, xIn, yIn, isForward);
    return Float32Array.from({length: 2 * count}, (_, i) => (i % 2 ? y : x)[i >> 1]);
}
