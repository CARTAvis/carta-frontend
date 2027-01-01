import type {AxisPositions} from "../AxisPlaces/axisPositions";
import type {FrameStore} from "../FrameStore";
import type {ImageMask} from "../ImageMask/imageMask";

/** What the pixels of an image depend on, besides its file */
export interface PixelState {
    /** At most one mask for each Stokes */
    masks: readonly ImageMask[];
    /** The places on the axes that the image neither shows nor steps through, such as time */
    axisPositions: AxisPositions;
}

/**
 * The pixels of an image: one version of its file, with these masks, at these places. The same content is always the same object. It is a
 * class, because MobX makes copies of plain objects in its collections.
 */
export class Pixels implements Readonly<PixelState> {
    private static lastTag = 0;
    /** A number that no other pixels have, for the keys of caches */
    readonly tag = ++Pixels.lastTag;

    constructor(
        readonly frame: FrameStore,
        /** A number that no other version of any file has */
        readonly fileVersion: number,
        readonly masks: readonly ImageMask[],
        readonly axisPositions: AxisPositions
    ) {}
}

/** A plane by its channel and its Stokes */
export interface PlaneNumbers {
    readonly channel: number;
    /** The index in the file, or the type of a computed polarization */
    readonly stokes: number;
}

/** A plane with the pixels that it is of */
export interface Plane extends PlaneNumbers {
    readonly pixels: Pixels;
}

export function isSamePlane(a: Plane, b: Plane): boolean {
    return a.channel === b.channel && a.stokes === b.stokes && a.pixels === b.pixels;
}

/** The pixels that one version of the file of an image has had */
export class PixelsOfImage {
    private static lastVersion = 0;
    private readonly known = new Map<string, Pixels>();

    constructor(
        private readonly frame: FrameStore,
        readonly fileVersion = ++PixelsOfImage.lastVersion
    ) {}

    of({masks, axisPositions}: PixelState): Pixels {
        const key = keyOf({masks, axisPositions});
        const pixels = this.known.get(key) ?? new Pixels(this.frame, this.fileVersion, masks, axisPositions);
        this.known.set(key, pixels);
        return pixels;
    }

    /** Makes the same content another object the next time. */
    forget(pixels: Pixels) {
        this.known.delete(keyOf(pixels));
    }
}

/** A limit that is missing or not finite keeps its name, which JSON would lose. */
function keyOf({masks, axisPositions}: PixelState): string {
    return JSON.stringify([Array.from(axisPositions), masks.map(({stokes, min, max, isInsideHidden}) => [stokes, String(min), String(max), isInsideHidden])]);
}
