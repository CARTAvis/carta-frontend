import type {CARTA} from "carta-protobuf";

import type {CalculationInput} from "stores/ImageGeneration/CalculationInput";

import {openedPositionsOf, type PlaceAxes, placeAxesOf} from "../AxisPlaces/axisPositions";
import type {FrameStore} from "../FrameStore";

import {type Pixels, type PixelState, type Plane} from "./imagePixels";
import {PixelChanges} from "./PixelChanges";

/** What an image has in place of a `FrameStore` in a test, and its planes */
interface FakePlanes {
    chosen: Plane;
    requested: Plane;
    backendPixels: Pixels;
    readonly pixelChanges: PixelChanges;
    readonly chosenStokes: number;
    readonly chosenPixels: Pixels;
    readonly requestedPixels: Pixels;
    readonly isChangingPixels: boolean;
    readonly axesWithPlaces: PlaceAxes;
}

interface FakePlaneSettings extends Partial<PixelState> {
    channel?: number;
    stokes?: number;
    description?: CARTA.ImageDescription.$Properties;
}

/** Gives an image of a test, which is not a `FrameStore`, the planes of one. */
export function withPlanes<T extends object>(image: T, {channel = 0, stokes = 0, description, masks = [], axisPositions = openedPositionsOf(description)}: FakePlaneSettings = {}): T & FakePlanes {
    const frame = image as T & FakePlanes;
    const pixelChanges = new PixelChanges(frame as unknown as FrameStore);
    const pixels = pixelChanges.of({masks, axisPositions});
    Object.assign(frame, {chosen: {channel, stokes, pixels}, requested: {channel, stokes, pixels}, backendPixels: pixels});
    return Object.defineProperties(frame, {
        pixelChanges: {value: pixelChanges, configurable: true, enumerable: true},
        chosenStokes: {get: () => frame.chosen.stokes, configurable: true},
        requestedPixels: {get: () => frame.requested.pixels, configurable: true},
        chosenPixels: {get: () => frame.chosen.pixels, configurable: true},
        isChangingPixels: {get: () => frame.chosen.pixels !== frame.backendPixels, configurable: true},
        axesWithPlaces: {value: placeAxesOf(description), configurable: true, enumerable: true}
    });
}

/** Returns what a saved request of a test was made from. What is not given is that of the image now. */
export function inputOf(source: object, {channel, stokes, masks, axisPositions, channels, region}: Omit<FakePlaneSettings, "description"> & Omit<CalculationInput, "plane"> = {}): CalculationInput {
    const {chosen} = source as Partial<FakePlanes>;
    const pixels = {frame: source, masks: masks ?? chosen?.pixels.masks ?? [], axisPositions: axisPositions ?? chosen?.pixels.axisPositions ?? new Map()} as unknown as Pixels;
    return {plane: {channel: channel ?? chosen?.channel ?? 0, stokes: stokes ?? chosen?.stokes ?? 0, pixels}, channels, region};
}
