import type {CARTA} from "carta-protobuf";
import {action, computed, makeObservable, observable, type ObservableMap} from "mobx";

import {ContourStore} from "stores/Frame/ContourStore/ContourStore";
import type {FrameStore} from "stores/Frame/FrameStore";
import {VectorOverlayStore} from "stores/Frame/VectorOverlayStore/VectorOverlayStore";
import {ProtobufProcessing} from "utilities";

/** The contour levels of one channel. */
type Levels = ObservableMap<number, ContourStore>;

/**
 * The contours and the vectors of an image in the channels of the channel map. A channel is here as soon as the backend was asked for its
 * lines. Those that the map does not show any more are removed, because their lines take the memory of the graphics card.
 */
export class MapLines {
    private readonly contours = observable.map<number, Levels>({}, {deep: false});
    private readonly vectors = observable.map<number, VectorOverlayStore>({}, {deep: false});
    /** Undefined before the map has asked for lines */
    @observable private stokes: number | undefined;

    constructor(private readonly frame: FrameStore) {
        makeObservable(this);
    }

    /**
     * Sets the channels whose lines the map shows, and forgets all others.
     * @returns the channels whose lines the backend has to be asked for.
     */
    @action show(stokes: number, contourChannels: number[], vectorChannels: number[]): {contours: number[]; vectors: number[]} {
        if (stokes !== this.stokes) {
            this.clear();
            this.stokes = stokes;
        }
        for (const [channel, levels] of Array.from(this.contours)) {
            if (!contourChannels.includes(channel)) {
                levels.forEach(level => level.clearData());
                this.contours.delete(channel);
            }
        }
        for (const [channel, store] of Array.from(this.vectors)) {
            if (!vectorChannels.includes(channel)) {
                store.clearData();
                this.vectors.delete(channel);
            }
        }
        const contours = Array.from(new Set(contourChannels)).filter(channel => !this.contours.has(channel));
        const vectors = Array.from(new Set(vectorChannels)).filter(channel => !this.vectors.has(channel));
        contours.forEach(channel => this.contours.set(channel, observable.map({}, {deep: false})));
        vectors.forEach(channel => this.vectors.set(channel, new VectorOverlayStore(this.frame)));
        return {contours, vectors};
    }

    @action clearContours() {
        this.contours.forEach(levels => levels.forEach(level => level.clearData()));
        this.contours.clear();
    }

    @action clearVectors() {
        this.vectors.forEach(store => store.clearData());
        this.vectors.clear();
    }

    @action clear() {
        this.clearContours();
        this.clearVectors();
    }

    /** Marks that the backend calculates all lines again, such as with another mask. */
    @action expectNew() {
        this.contours.forEach(levels => levels.forEach(level => level.expectNew()));
        this.vectors.forEach(store => store.expectNew());
    }

    /** Marks that the backend calculates the contours of these channels with new settings. The lines that are here stay until the new ones come. */
    @action expectContours(stokes: number, channels: number[]) {
        this.show(stokes, channels, Array.from(this.vectors.keys()));
        const {levels: wanted} = this.frame.contourConfig;
        for (const levels of this.contours.values()) {
            for (const [level, store] of Array.from(levels)) {
                if (wanted.includes(level)) {
                    store.expectNew();
                } else {
                    store.clearData();
                    levels.delete(level);
                }
            }
        }
    }

    /** The same for vectors. */
    @action expectVectors(stokes: number, channels: number[]) {
        this.show(stokes, Array.from(this.contours.keys()), channels);
        this.vectors.forEach(store => store.expectNew());
    }

    /** Adds a part of the contours of a channel, unless the map does not show it any more. */
    @action addContours(channel: number, {contourSets, progress}: CARTA.ContourImageData.$Properties) {
        const levels = this.contours.get(channel);
        for (const contourSet of levels ? (contourSets ?? []) : []) {
            const level = contourSet.level ?? 0;
            if (!this.frame.contourConfig.levels.includes(level)) {
                continue;
            }
            const store = levels!.get(level) ?? new ContourStore();
            levels!.set(level, store);
            store.addPart(ProtobufProcessing.processContourSet(contourSet), contourSet.part ?? {}, progress);
        }
    }

    @action addVectors(channel: number, data: CARTA.VectorOverlayTileData.$Properties) {
        this.vectors.get(channel)?.addPart(data);
    }

    contoursOf(channel: number): ReadonlyMap<number, ContourStore> {
        return this.contours.get(channel) ?? new Map<number, ContourStore>();
    }

    vectorsOf(channel: number): VectorOverlayStore | undefined {
        return this.vectors.get(channel);
    }

    private planeOf(channel: number) {
        return {fileId: this.frame.frameInfo.fileId, channel, stokes: this.stokes ?? 0};
    }

    /** The progress over all channels. It is 0 before the map has asked for lines, and 1 when the image has none of the channels of the map. */
    private meanProgress(progress: number[]): number {
        return progress.length ? progress.reduce((sum, value) => sum + value, 0) / progress.length : this.stokes === undefined ? 0 : 1;
    }

    /** The progress of each contour level */
    contourProgressOf(level: number): number {
        const channels = Array.from(this.contours);
        return this.meanProgress(channels.map(([channel, levels]) => levels.get(level)?.progressFor(this.planeOf(channel)) ?? 0));
    }

    /** The number of vertices of a contour level in all channels, and why it is missing in one of them. */
    contourResultOf(level: number): {vertices: number; failure: CARTA.Outcome.$Properties | undefined} {
        const stores = Array.from(this.contours.values(), levels => levels.get(level)).filter((store): store is ContourStore => !!store);
        return {vertices: stores.reduce((sum, {vertexCount}) => sum + vertexCount, 0), failure: stores.find(({failure}) => failure)?.failure};
    }

    @computed get vectorProgress(): number {
        return this.meanProgress(Array.from(this.vectors, ([channel, store]) => store.progressFor(this.planeOf(channel))));
    }

    @computed get vectorFailure(): CARTA.Outcome.$Properties | undefined {
        return Array.from(this.vectors.values()).find(({failure}) => failure)?.failure;
    }

    /** The intensities of the shortest and the longest vector. They are the same in all channels, so that the panels can be compared. */
    @computed get intensityRange(): {min: number | undefined; max: number | undefined} {
        const ranges = Array.from(this.vectors.values(), store => store.intensityRange);
        const [mins, maxs] = [ranges.map(({min}) => min), ranges.map(({max}) => max)].map(values => values.filter((value): value is number => Number.isFinite(value)));
        return {min: mins.length ? Math.min(...mins) : undefined, max: maxs.length ? Math.max(...maxs) : undefined};
    }
}
