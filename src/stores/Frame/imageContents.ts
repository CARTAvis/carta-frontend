import {CARTA} from "carta-protobuf";

import type {WorkspaceImageContents} from "models/Workspace";
import {isAstBad} from "utilities";

import * as AST from "../../ast_wrapper/wrapper";

import type {FrameStore} from "./index";

type ImageSize = {[K in "width" | "height" | "depth" | "stokes"]?: number | null};
type FileVersion = Pick<CARTA.FileInfo.$Properties, "type" | "size" | "date">;

/** Whether a file is not the same as before. One that has the same size and date is. The size of a Zarr image is an estimate, so only its date counts. */
export function isOtherFile(before: FileVersion | null | undefined, now: FileVersion | null | undefined): boolean {
    const hasOtherSize = now?.type !== CARTA.FileType.ZARR && Number(before?.size ?? 0) !== Number(now?.size ?? 0);
    return hasOtherSize || Number(before?.date ?? 0) !== Number(now?.date ?? 0);
}

/** Whether two images do not have the same numbers of pixels, channels or polarizations. Those that are not known are not compared. */
export function hasOtherSize(before: ImageSize, now: ImageSize): boolean {
    return (["width", "height", "depth", "stokes"] as const).some(size => before[size] != null && now[size] != null && before[size] !== now[size]);
}

/** Returns the ICRS longitudes and latitudes of three corners in degrees, or undefined if the two drawn axes are not the sky. */
function skyPositionsOf({astFrameSet, width, height}: CARTA.FileInfoExtended, drawnAxes: number[]): WorkspaceImageContents["skyPositions"] {
    const wcs = AST.readFrameSet(astFrameSet, drawnAxes, undefined, true);
    if (!wcs) {
        return undefined;
    }
    try {
        AST.set(wcs, "System=ICRS");
        const isLatitudeFirst = AST.getString(wcs, "IsLonAxis(1)") !== "1";
        const {x, y} = AST.transformPointArrays(wcs, new Float64Array([0, width - 1, width - 1]), new Float64Array([0, height - 1, 0]));
        const [longitudes, latitudes] = isLatitudeFirst ? [y, x] : [x, y];
        const degrees = (radians: number) => (radians * 180) / Math.PI;
        return Array.from(longitudes, (longitude, i) => (isAstBad(longitude) || isAstBad(latitudes[i]) ? null : [(degrees(longitude) + 360) % 360, degrees(latitudes[i])]));
    } finally {
        AST.deleteObject(wcs);
    }
}

function spectralRangeOf({astFrameSet, axesNumbers, description}: CARTA.FileInfoExtended): WorkspaceImageContents["spectralRange"] {
    const number = axesNumbers?.spectral ?? 0;
    const axis = number > 0 ? description?.axes?.[number - 1] : undefined;
    const wcs = axis ? AST.readFrameSet(astFrameSet, [number]) : null;
    if (!axis || !wcs) {
        return undefined;
    }
    try {
        const [first, last] = AST.transformValues(wcs, new Float64Array([0, Math.max(axis.length ?? 1, 1) - 1]));
        return isAstBad(first) || isAstBad(last) ? undefined : {first, last, type: axis.type ?? "", unit: axis.unit ?? ""};
    } finally {
        AST.deleteObject(wcs);
    }
}

/** What was read from each file. A copy of the session is saved often, and the file info of an image does not change. */
const KNOWN_CONTENTS = new WeakMap<CARTA.FileInfoExtended, WorkspaceImageContents>();

/** Returns what an image has, to find out later whether another image has its name. */
export function imageContentsOf(frame: Pick<FrameStore, "frameInfo" | "renderedAxesNumbers">): WorkspaceImageContents {
    const {fileInfo, fileInfoExtended, lelExpr: isExpression} = frame.frameInfo;
    const known = KNOWN_CONTENTS.get(fileInfoExtended);
    if (known) {
        return known;
    }
    const {width, height, depth, stokes, description} = fileInfoExtended;
    const fileSize = isExpression || fileInfo?.type === CARTA.FileType.ZARR ? 0 : Number(fileInfo?.size ?? 0);
    const date = isExpression ? 0 : Number(fileInfo?.date ?? 0);
    const contents: WorkspaceImageContents = {
        ...Object.fromEntries(Object.entries({width, height, depth, stokes}).filter(([, size]) => size >= 1)),
        ...(description ? {unit: description.unit ?? ""} : {}),
        ...(fileSize ? {fileSize} : {}),
        ...(date ? {date} : {})
    };
    const skyPositions = skyPositionsOf(fileInfoExtended, frame.renderedAxesNumbers ?? []);
    const spectralRange = spectralRangeOf(fileInfoExtended);
    Object.assign(contents, skyPositions && {skyPositions}, spectralRange && {spectralRange});
    KNOWN_CONTENTS.set(fileInfoExtended, contents);
    return contents;
}

/** The distance of two positions in degrees */
function separationOf([longitude1, latitude1]: number[], [longitude2, latitude2]: number[]): number {
    const radians = Math.PI / 180;
    const [dLongitude, dLatitude] = [(longitude2 - longitude1) * radians, (latitude2 - latitude1) * radians];
    const a = Math.sin(dLatitude / 2) ** 2 + Math.cos(latitude1 * radians) * Math.cos(latitude2 * radians) * Math.sin(dLongitude / 2) ** 2;
    return (2 * Math.asin(Math.min(1, Math.sqrt(a)))) / radians;
}

/** How far a position can move, in pixels or channels, and still be the same: a newer version can calculate the last digits otherwise. */
const TOLERANCE = 0.1;

function hasOtherSky(before: WorkspaceImageContents, now: WorkspaceImageContents): boolean {
    const [saved, shown] = [before.skyPositions, now.skyPositions];
    if (!saved || !shown) {
        return !saved !== !shown;
    }
    const [first, , corner] = shown;
    // The corners of an all-sky image can be outside the sky.
    const pixel = first && corner && (now.width ?? 1) > 1 ? separationOf(first, corner) / (now.width! - 1) : 0;
    const tolerance = Math.max(pixel * TOLERANCE, 1e-7);
    return shown.some((position, i) => {
        const old = saved[i];
        return position && old ? separationOf(position, old) > tolerance : !position !== !old;
    });
}

function hasOtherSpectralAxis(before: WorkspaceImageContents, now: WorkspaceImageContents): boolean {
    const [saved, shown] = [before.spectralRange, now.spectralRange];
    if (!saved || !shown) {
        return !saved !== !shown;
    }
    // The spectral axis can also be one of the drawn axes.
    const channelCount = (now.depth ?? 1) > 1 ? now.depth! : Math.max(now.width ?? 1, now.height ?? 1);
    const channel = Math.abs(shown.last - shown.first) / Math.max(channelCount - 1, 1);
    const tolerance = Math.max(channel * TOLERANCE, Math.abs(shown.first) * 1e-9);
    return (saved.type ?? "") !== (shown.type ?? "") || saved.unit !== shown.unit || Math.abs(saved.first - shown.first) > tolerance || Math.abs(saved.last - shown.last) > tolerance;
}

/** Returns what makes an image another one than the saved one, such as "another size", or undefined if it is the same. */
export function describeOtherImage(before: WorkspaceImageContents, now: WorkspaceImageContents): string | undefined {
    const isOtherUnit = before.unit !== undefined && now.unit !== undefined && before.unit !== now.unit;
    const differences = [...(hasOtherSize(before, now) ? ["another size"] : []), ...(hasOtherSky(before, now) || hasOtherSpectralAxis(before, now) ? ["other coordinates"] : []), ...(isOtherUnit ? ["another unit"] : [])];
    return differences.length > 1 ? `${differences.slice(0, -1).join(", ")} and ${differences.at(-1)}` : differences[0];
}

/** Whether the file of an image that is still the same was written again. */
export function isFileChanged(before: WorkspaceImageContents, now: WorkspaceImageContents): boolean {
    return (["fileSize", "date"] as const).some(field => before[field] !== undefined && now[field] !== undefined && before[field] !== now[field]);
}
