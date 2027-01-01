import {CARTA} from "carta-protobuf";

import type {Pixels} from "stores/Frame";
import {stokesNumberOf} from "stores/ImageGeneration/ImageSelections";

/** A channel and Stokes of an image. The Stokes is the index in the file, or the type of a computed polarization. */
export interface PlaneOfImage {
    fileId: number;
    channel: number;
    stokes: number;
    /** Those that the backend has now if this is left out */
    pixels?: Pixels;
}

export interface PlaneOfFrame extends PlaneOfImage {
    /** Why the plane has no pixels. Left out if all is well. */
    failure?: CARTA.Outcome.$Properties;
    /** Whether some pixels of a plane with a `failure` are there. */
    isPartial?: boolean;
    histogram?: CARTA.LargeHistogram.$Properties;
}

/** One step of an animation, one channel of a channel map, or the tiles of one view, when all of it is there. */
export interface CompleteFrame {
    frameId: number;
    /** The request that asked for the frame. */
    requestId: number;
    planes: PlaneOfFrame[];
    /** Whether the frame has only the contours or the vectors of a channel of the channel map. */
    hasOnlyLines: boolean;
}

interface OpenFrame {
    requestId: number;
    hasEnded: boolean;
    hasOnlyLines: boolean;
    planes: PlaneOfFrame[];
    histograms: Map<string, CARTA.LargeHistogram.$Properties>;
    held: (() => void)[];
}

export function planeKeyOf({fileId, channel, stokes}: PlaneOfImage): string {
    return `${fileId}_${stokes}_${channel}`;
}

export function planeOf(plane: CARTA.ImagePlane.$Properties | null | undefined): PlaneOfImage {
    return {fileId: plane?.fileId ?? 0, channel: plane?.channel ?? 0, stokes: stokesNumberOf(plane?.stokes)};
}

/**
 * The frames that the backend has started, and that are not complete yet. A frame is complete when the backend has ended it and
 * all tiles of its planes are decompressed. The frames of one request become complete in the order in which they started.
 */
export class PlaneFrames {
    private readonly frames = new Map<number, OpenFrame>();

    /**
     * @param isDecompressed - whether no worker has a tile of the plane any more.
     * @param onComplete - called once for each frame. `showHeld` shows the contours and vectors of the frame.
     */
    constructor(
        private readonly isDecompressed: (plane: PlaneOfImage) => boolean,
        private readonly onComplete: (frame: CompleteFrame, showHeld: () => void) => void
    ) {}

    /** Handles the start or the end of a frame. Its planes have the pixels that `pixelsOf` gives at the start. */
    sync(requestId: number, {frameId, planes, isEnd}: CARTA.FrameSync.$Properties, pixelsOf: (fileId: number) => Pixels | undefined = () => undefined) {
        const id = frameId ?? 0;
        const frame: OpenFrame = this.frames.get(id) ?? {requestId, hasEnded: false, hasOnlyLines: false, planes: [], histograms: new Map(), held: []};
        const known = new Map(frame.planes.map(plane => [planeKeyOf(plane), plane.pixels]));
        frame.planes = (planes ?? []).map(({plane: message, outcome}) => {
            const plane = planeOf(message);
            return {...plane, pixels: known.get(planeKeyOf(plane)) ?? pixelsOf(plane.fileId), ...(outcome?.code ? {failure: outcome} : {})};
        });
        frame.hasOnlyLines = !!planes?.length && planes.every(({content}) => !!content);
        frame.hasEnded = !!isEnd;
        this.frames.set(id, frame);
        this.update();
    }

    addHistogram({frameId, plane, histogram}: CARTA.PlaneHistogram.$Properties) {
        const frame = this.frames.get(frameId ?? 0);
        if (frame && histogram) {
            frame.histograms.set(planeKeyOf(planeOf(plane)), histogram);
        }
    }

    /** Keeps a change of the screen until the frame is complete. Returns false if there is no such frame. */
    hold(frameId: number, show: () => void): boolean {
        const frame = this.frames.get(frameId);
        frame?.held.push(show);
        return !!frame;
    }

    /** Looks for frames that have become complete, such as after a tile is decompressed. */
    update() {
        const waiting = new Set<number>();
        for (const [frameId, frame] of Array.from(this.frames)) {
            const {requestId, planes, histograms, held, hasOnlyLines} = frame;
            if (waiting.has(requestId) || !this.frames.has(frameId)) {
                continue;
            }
            if (!frame.hasEnded || !planes.every(this.isDecompressed)) {
                waiting.add(requestId);
                continue;
            }
            this.frames.delete(frameId);
            this.onComplete({frameId, requestId, hasOnlyLines, planes: planes.map(plane => ({...plane, histogram: histograms.get(planeKeyOf(plane))}))}, () => held.forEach(show => show()));
        }
    }

    /** The image has left the place that its open frames are of, so they are not shown. The backend still gets an answer to them. */
    cancelImage(fileId: number) {
        for (const frame of this.frames.values()) {
            frame.planes = frame.planes.map(plane => (plane.fileId === fileId ? {...plane, failure: {code: CARTA.ErrorCode.ERROR_CANCELLED}} : plane));
        }
    }

    /** Forgets the planes of a closed image. The backend does not end its frames. */
    closeImage(fileId: number) {
        for (const [frameId, frame] of Array.from(this.frames)) {
            const others = frame.planes.filter(plane => plane.fileId !== fileId);
            if (!others.length && frame.planes.length) {
                this.frames.delete(frameId);
            } else {
                frame.planes = others;
            }
        }
        this.update();
    }

    clear() {
        this.frames.clear();
    }
}
