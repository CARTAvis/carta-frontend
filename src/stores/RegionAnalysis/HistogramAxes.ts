import {type CARTA} from "carta-protobuf";
import {action, makeObservable, observable, runInAction} from "mobx";
import type {BasicValues, QuantileValues} from "utilities";

import type {FrameStore, Plane} from "stores/Frame";
import {planeToSend} from "stores/ImageGeneration/CalculationInput";
import {type AsinhSettings, createAsinhAxis, getAsinhSettings, type NonlinearAxis} from "utilities/histogram/asinhAxis";

import type {RegionAnalysisStore} from "./RegionAnalysisStore";
import {DEFAULT_HISTOGRAM} from "./RegionRequirements";

/** A logarithmic axis, and what the backend needs for its bins */
export interface HistogramAxis extends NonlinearAxis {
    settings: AsinhSettings;
}

/** The histogram of a whole cube on a logarithmic axis */
export interface CubeHistogram {
    /** From 0 to 1 */
    progress: number;
    /** Undefined until it is complete */
    histogram?: CARTA.Histogram.$Properties;
}

/**
 * The logarithmic axes of the histograms. Each polarization of the pixels of an image has one axis for all channels and regions, so that it does not
 * move while the user goes through the channels or drags a region.
 */
export class HistogramAxes {
    /** Null for an image without a range, which has only a linear axis */
    private readonly axes = observable.map<string, HistogramAxis | null>([], {deep: false});
    private readonly cancels = new Map<string, () => void>();
    /** The cubes that the user has asked for. They take another pass over the file. */
    private readonly cubes = observable.map<string, CubeHistogram>([], {deep: false});
    private readonly cubeCancels = new Map<string, () => void>();

    constructor(private readonly analyses: Pick<RegionAnalysisStore, "calculate" | "refresh">) {
        makeObservable(this);
    }

    /** Returns the axis, or undefined until it is known. */
    find(frame: FrameStore, stokes: number): HistogramAxis | undefined {
        return this.axes.get(keyOf(frame, stokes)) ?? undefined;
    }

    /** Returns the axis, and calculates it if it is not known yet. */
    require(frame: FrameStore, stokes: number): HistogramAxis | undefined {
        const key = keyOf(frame, stokes);
        if (!this.axes.has(key) && !this.cancels.has(key)) {
            let cancel = () => {};
            this.cancels.set(key, () => cancel());
            this.calculate({...frame.requested, stokes}, stop => (cancel = stop)).then(
                settings => {
                    // The image can be closed by now, or changed.
                    if (this.cancels.delete(key)) {
                        if (settings !== "outdated") {
                            runInAction(() => this.axes.set(key, settings ? {settings, ...createAsinhAxis(settings)} : null));
                        }
                        this.analyses.refresh();
                    }
                },
                err => {
                    console.error(err);
                    if (this.cancels.delete(key)) {
                        runInAction(() => this.axes.set(key, null));
                    }
                }
            );
        }
        return this.find(frame, stokes);
    }

    findCube(frame: FrameStore, stokes: number): CubeHistogram | undefined {
        return this.cubes.get(keyOf(frame, stokes));
    }

    /** Calculates the histogram of all channels. It needs the axis, which is there when the user can ask for it. */
    @action startCube(frame: FrameStore, stokes: number) {
        const key = keyOf(frame, stokes);
        const axis = this.find(frame, stokes);
        if (!axis || this.cubes.has(key)) {
            return;
        }
        this.cubes.set(key, {progress: 0});
        const histogram = {...DEFAULT_HISTOGRAM, asinh: axis.settings, isCube: true};
        const isCurrent = () => this.cubeCancels.get(key) === cancel;
        const {result, cancel} = this.analyses.calculate({kind: "histogram", plane: planeToSend(frame, {channel: 0, stokes}), histogram}, progress => isCurrent() && runInAction(() => this.cubes.set(key, {progress})));
        this.cubeCancels.set(key, cancel);
        result.then(
            value => isCurrent() && runInAction(() => this.cubes.set(key, {progress: 1, histogram: value.result as CARTA.Histogram.$Properties})),
            err => {
                console.error(err);
                if (isCurrent()) {
                    this.endCube(key);
                }
            }
        );
    }

    cancelCube(frame: FrameStore, stokes: number) {
        this.endCube(keyOf(frame, stokes));
    }

    @action private endCube(key: string) {
        this.cubeCancels.get(key)?.();
        this.cubeCancels.delete(key);
        this.cubes.delete(key);
    }

    /** Stops the calculations of an image that has other pixels now. What is complete stays for when it has the old ones again. */
    @action stop({frameInfo: {fileId}, requested}: FrameStore, isClosed: boolean = false) {
        const isStopped = (key: string) => key.startsWith(`${fileId}|`) && (isClosed || !key.startsWith(`${fileId}|${requested.pixels.tag}|`));
        for (const [key, cancel] of Array.from(this.cancels)) {
            if (isStopped(key)) {
                this.cancels.delete(key);
                cancel();
            }
        }
        for (const [key, {progress}] of Array.from(this.cubes)) {
            if (isStopped(key) && progress < 1) {
                this.endCube(key);
            }
        }
    }

    /** Forgets an image that is closed, or whose file has changed. */
    @action forget(frame: FrameStore) {
        this.stop(frame, true);
        for (const map of [this.axes, this.cubes, this.cubeCancels]) {
            Array.from(map.keys())
                .filter(key => key.startsWith(`${frame.frameInfo.fileId}|`))
                .forEach(key => map.delete(key));
        }
    }

    /** Starts anew after a reconnect. The calculations of the old connection do not end. */
    @action reset() {
        this.cancels.clear();
        this.cubeCancels.clear();
        this.axes.clear();
        this.cubes.clear();
    }

    /**
     * Takes the noise of the middle channel, or that of the given one if the middle channel is empty.
     *
     * @returns "outdated" if the backend was told other pixels meanwhile, so that the rest would be of these
     */
    private async calculate({channel: shown, stokes, pixels}: Plane, onStart: (cancel: () => void) => void): Promise<AsinhSettings | "outdated" | undefined> {
        const {frame} = pixels;
        const middle = Math.floor((frame.frameInfo.fileInfoExtended.depth || 1) / 2);
        const get = async <T>(kind: "quantiles" | "statistics", channel: number): Promise<T> => {
            const {result, cancel} = this.analyses.calculate({kind, plane: {channel, stokes, pixels}});
            onStart(cancel);
            return (await result).result as T;
        };
        for (const channel of new Set([middle, shown])) {
            const quantiles = await get<QuantileValues>("quantiles", channel);
            if (frame.requested.pixels !== pixels) {
                return "outdated";
            }
            const settings = getAsinhSettings(quantiles, await get<BasicValues>("statistics", channel));
            if (settings) {
                return settings;
            }
        }
        return undefined;
    }
}

/** The backend calculates with what it was told last. */
function keyOf({frameInfo, requested}: FrameStore, stokes: number): string {
    return `${frameInfo.fileId}|${requested.pixels.tag}|${stokes}`;
}
