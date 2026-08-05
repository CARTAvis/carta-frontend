import * as AST from "ast_wrapper";
import {CARTA} from "carta-protobuf";

import {NumberFormatType, type SpectralSystem, SpectralType, SpectralUnit, SystemType} from "enums";
import {type Point2D, SPECTRAL_DEFAULT_UNIT, SPECTRAL_TYPE_STRING, type WCSPoint2D, WCSType} from "models";
import {OverlaySettings} from "stores";
import {type FrameStore} from "stores/Frame";
import {add2D, magDir2D, polygonPerimeter, rotate2D, scale2D, subtract2D, trimFitsComment} from "utilities";

export const NUMBER_FORMAT_LABEL = new Map<NumberFormatType, string>([
    [NumberFormatType.HMS, "H:M:S"],
    [NumberFormatType.DMS, "D:M:S"],
    [NumberFormatType.Degrees, "Degrees"]
]);

export interface SwappedDirAxisInfo {
    dirAxis: number;
    dirAxisSize: number;
    dirAxisFormat: string;
    depthAxisFormat: string;
}

export interface SwappedZWcsSettings {
    dirAxis: number;
    dirAxisFormat: string;
    spectralAxis: number;
    spectralType: SpectralType | null | undefined;
    spectralUnit: SpectralUnit | null | undefined;
    spectralSystem: SpectralSystem | null | undefined;
    restFreqInHz: number | undefined;
    dirX: number;
    dirXLabel: string;
    dirY: number;
    dirYLabel: string;
}

function transformSpectralValue(
    spectralFrame: AST.SpecFrame | null,
    spectralType: SpectralType | null,
    spectralUnit: SpectralUnit | null,
    spectralSystem: SpectralSystem | null,
    value: number,
    isForward: boolean = true
): number | undefined {
    if (!spectralFrame || !isFinite(value)) {
        return undefined;
    }

    const transformedValue = isForward ? AST.transformSpectralPoint(spectralFrame, spectralType, spectralUnit, spectralSystem, value) : AST.transformSpectralPoint(spectralFrame, spectralType, spectralUnit, spectralSystem, value, false);
    return isFinite(transformedValue) ? transformedValue : undefined;
}

function transformSpectralValues(
    spectralFrame: AST.SpecFrame | null,
    spectralType: SpectralType | null,
    spectralUnit: SpectralUnit | null,
    spectralSystem: SpectralSystem | null,
    values: number[] | Float64Array,
    isForward: boolean = true
): Float64Array | undefined {
    if (!spectralFrame || !values.length || !values.every(value => isFinite(value))) {
        return undefined;
    }

    const transformedValues = isForward
        ? AST.transformSpectralPointArray(spectralFrame, spectralType, spectralUnit, spectralSystem, values)
        : AST.transformSpectralPointArray(spectralFrame, spectralType, spectralUnit, spectralSystem, values, false);
    return transformedValues.length === values.length && transformedValues.every(value => isFinite(value)) ? transformedValues : undefined;
}

function convertSpectralValue(
    spectralFrame: AST.SpecFrame | null,
    sourceType: SpectralType | null,
    sourceUnit: SpectralUnit | null,
    targetType: SpectralType | null,
    targetUnit: SpectralUnit | null,
    spectralSystem: SpectralSystem | null,
    value: number
): number | undefined {
    if (!spectralFrame || !sourceType || !sourceUnit || !targetType || !targetUnit || !isFinite(value)) {
        return undefined;
    }
    if (sourceType === targetType && sourceUnit === targetUnit) {
        return value;
    }

    const nativeValue = transformSpectralValue(spectralFrame, sourceType, sourceUnit, spectralSystem, value, false);
    return nativeValue === undefined ? undefined : transformSpectralValue(spectralFrame, targetType, targetUnit, spectralSystem, nativeValue);
}

function convertSpectralValues(
    spectralFrame: AST.SpecFrame | null,
    sourceType: SpectralType | null,
    sourceUnit: SpectralUnit | null,
    targetType: SpectralType | null,
    targetUnit: SpectralUnit | null,
    spectralSystem: SpectralSystem | null,
    values: number[]
): number[] | undefined {
    if (!spectralFrame || !values?.length || !values.every(value => isFinite(value)) || !sourceType || !sourceUnit || !targetType || !targetUnit) {
        return undefined;
    }
    if (sourceType === targetType && sourceUnit === targetUnit) {
        return values.slice();
    }

    const nativeValues = transformSpectralValues(spectralFrame, sourceType, sourceUnit, spectralSystem, values, false);
    if (!nativeValues) {
        return undefined;
    }

    const transformedValues = transformSpectralValues(spectralFrame, targetType, targetUnit, spectralSystem, nativeValues);
    return transformedValues ? Array.from(transformedValues) : undefined;
}

export function convertToNativeWCS(spectralFrame: AST.SpecFrame | null, spectralType: SpectralType | null, spectralUnit: SpectralUnit | null, spectralSystem: SpectralSystem | null, value: number): number | undefined {
    return transformSpectralValue(spectralFrame, spectralType, spectralUnit, spectralSystem, value, false);
}

export function convertFreqMHzToSettingWCS(spectralFrame: AST.SpecFrame | null, spectralType: SpectralType | null, spectralUnit: SpectralUnit | null, spectralSystem: SpectralSystem | null, value: number): number | undefined {
    return convertSpectralValue(spectralFrame, SpectralType.FREQ, SpectralUnit.MHZ, spectralType, spectralUnit, spectralSystem, value);
}

export function convertFreqMHzToSettingWCSArray(spectralFrame: AST.SpecFrame | null, spectralType: SpectralType | null, spectralUnit: SpectralUnit | null, spectralSystem: SpectralSystem | null, values: number[]): number[] | undefined {
    return convertSpectralValues(spectralFrame, SpectralType.FREQ, SpectralUnit.MHZ, spectralType, spectralUnit, spectralSystem, values);
}

export function convertSettingWCSToFreqMHz(spectralFrame: AST.SpecFrame | null, spectralType: SpectralType | null, spectralUnit: SpectralUnit | null, spectralSystem: SpectralSystem | null, value: number): number | undefined {
    return convertSpectralValue(spectralFrame, spectralType, spectralUnit, SpectralType.FREQ, SpectralUnit.MHZ, spectralSystem, value);
}

export function convertSettingWCSToFreqMHzArray(spectralFrame: AST.SpecFrame | null, spectralType: SpectralType | null, spectralUnit: SpectralUnit | null, spectralSystem: SpectralSystem | null, values: number[]): number[] | undefined {
    return convertSpectralValues(spectralFrame, spectralType, spectralUnit, SpectralType.FREQ, SpectralUnit.MHZ, spectralSystem, values);
}

export function getSwappedDirAxisInfo(dirX: number, dirY: number, width: number, height: number, headerEntries: CARTA.HeaderEntry.$Properties[], wcsPrecision: number): SwappedDirAxisInfo {
    const dirAxis = dirX < dirY ? dirX : dirY;
    const dirAxisSize = dirAxis === 1 ? width : height;
    const axisName = headerEntries.find(entry => entry.name?.includes(`CTYPE${dirAxis}`));
    const axisValue = axisName?.value ?? "Unknown";
    if (axisValue.match(/^GLON/) || axisValue.match(/^GLAT/)) {
        return {
            dirAxis,
            dirAxisSize,
            dirAxisFormat: "d.*",
            depthAxisFormat: `d.${wcsPrecision}`
        };
    }

    return {
        dirAxis,
        dirAxisSize,
        dirAxisFormat: dirX < dirY ? "hms.*" : "dms.*",
        depthAxisFormat: dirX < dirY ? `dms.${wcsPrecision}` : `hms.${wcsPrecision}`
    };
}

export function buildSwappedZWcsSettings({dirAxis, dirAxisFormat, spectralAxis, spectralType, spectralUnit, spectralSystem, restFreqInHz, dirX, dirXLabel, dirY, dirYLabel}: SwappedZWcsSettings): string {
    const settings = [`Format(${dirAxis})=${dirAxisFormat}`, `Unit(${dirAxis})=""`];
    if (spectralType) {
        settings.push(`System(${spectralAxis})=${spectralType}`);
    }
    if (spectralUnit) {
        settings.push(`Unit(${spectralAxis})=${spectralUnit}`);
    }
    if (spectralSystem) {
        settings.push(`StdOfRest=${spectralSystem}`);
    }
    if (restFreqInHz) {
        settings.push(`RestFreq=${restFreqInHz} Hz`);
    }
    if (spectralType && spectralSystem) {
        const spectralLabel = SPECTRAL_TYPE_STRING.get(spectralType);
        if (spectralLabel) {
            settings.push(`Label(${spectralAxis})=[${spectralSystem}] ${spectralLabel}`);
        }
    }
    // In a swapped-Z frame, exactly one of dirX/dirY equals dirAxis (≤ 2, the visible direction
    // axis in the 2D frameset) while the other is ≥ 3 (the depth axis, not in the 2D display).
    // The ≤ 2 check identifies the visible axis so we only emit a label for the axis that exists
    // in the 2D frameset.
    if (dirX <= 2 && dirXLabel !== "") {
        settings.push(`Label(${dirX})=${dirXLabel}`);
    }
    if (dirY <= 2 && dirYLabel !== "") {
        settings.push(`Label(${dirY})=${dirYLabel}`);
    }
    return settings.join(",");
}

export function isWCSStringFormatValid(wcsString: string | null, format: NumberFormatType | undefined): boolean {
    if (!wcsString || !format) {
        return false;
    }
    const hmsRegExp = /^-?\d{0,2}:\d{0,2}:(\d{1,2}(\.\d+)?)?$/;
    const dmsRegExp = /^-?\d*:\d{0,2}:(\d{1,2}(\.\d+)?)?$/;
    const decimalRegExp = /^-?\d+(\.\d+)?$/;
    if (format === NumberFormatType.HMS) {
        return hmsRegExp.test(wcsString);
    } else if (format === NumberFormatType.DMS) {
        return dmsRegExp.test(wcsString);
    }
    return decimalRegExp.test(wcsString);
}

export function getHeaderNumericValue(headerEntry: CARTA.HeaderEntry.$Properties | undefined): number {
    if (!headerEntry) {
        return NaN;
    }

    if (headerEntry.entryType === CARTA.EntryType.FLOAT || headerEntry.entryType === CARTA.EntryType.INT) {
        return headerEntry.numericValue ?? NaN;
    } else {
        return parseFloat(trimFitsComment(headerEntry.value));
    }
}

export function getPixelScale(headerEntries: CARTA.HeaderEntry.$Properties[], axisNumber: number): number | null {
    const unitHeader = headerEntries.find(entry => entry.name?.indexOf(`CUNIT${axisNumber}`) !== -1);
    const deltaHeader = headerEntries.find(entry => entry.name?.indexOf(`CDELT${axisNumber}`) !== -1);
    const unit = unitHeader?.value?.trim() || "deg";
    const delta = deltaHeader ? getHeaderNumericValue(deltaHeader) : NaN;
    if (!isFinite(delta) || delta === 0 || (unit !== "deg" && unit !== "rad")) {
        return null;
    }
    return Math.abs(delta) * (unit === "deg" ? 3600 : (180 * 3600) / Math.PI);
}

export function transformPoint(astTransform: AST.FrameSet | AST.Mapping, point: Point2D, isForward: boolean = true) {
    return AST.transformPoint(astTransform, point.x, point.y, isForward);
}

export function getReferencePixel(frame: FrameStore): Point2D {
    const x = getHeaderNumericValue(frame?.frameInfo?.fileInfoExtended?.headerEntries?.find(entry => entry.name === "CRPIX1"));
    const y = getHeaderNumericValue(frame.frameInfo?.fileInfoExtended?.headerEntries?.find(entry => entry.name === "CRPIX2"));
    return {x, y};
}

/**
 * Calculates the pixel sizes (in arcseconds per pixel) along the rendered X and Y axes by
 * measuring WCS geodesic distances around the reference pixel (CRPIX).
 *
 * @param frame - The `FrameStore` providing WCS transform (`frame.wcsInfo`) and FITS headers
 * @param rounding - Optional number of decimal places to round the pixel size in arcseconds.
 *                   If omitted, raw (unrounded) arcsecond values are returned.
 * @returns An object with `{ x, y }` pixel sizes in arcseconds; `NaN` values if they cannot be determined
 */
export function getPixelSizes(frame: FrameStore, rounding?: number): {x: number; y: number} {
    const crpixX = frame?.frameInfo?.fileInfoExtended?.headerEntries.find(entry => entry.name === `CRPIX${frame.dirXNumber}`);
    const crpixY = frame?.frameInfo?.fileInfoExtended?.headerEntries.find(entry => entry.name === `CRPIX${frame.dirYNumber}`);

    if (crpixX && crpixY) {
        const crpixXVal = getHeaderNumericValue(crpixX);
        const crpixYVal = getHeaderNumericValue(crpixY);
        const xPixelSizeArcsec = AST.geodesicDistance(frame.wcsInfo, crpixXVal - 0.5, crpixYVal, crpixXVal + 0.5, crpixYVal);
        const yPixelSizeArcsec = AST.geodesicDistance(frame.wcsInfo, crpixXVal, crpixYVal - 0.5, crpixXVal, crpixYVal + 0.5);

        if (!isFinite(xPixelSizeArcsec) || !isFinite(yPixelSizeArcsec)) {
            return {x: NaN, y: NaN};
        }

        if (isFinite(rounding as number)) {
            const factor = Math.pow(10, rounding as number);
            return {
                x: Math.round(xPixelSizeArcsec * factor) / factor,
                y: Math.round(yPixelSizeArcsec * factor) / factor
            };
        }
        return {x: xPixelSizeArcsec, y: yPixelSizeArcsec};
    }
    return {x: NaN, y: NaN};
}

export function getDefaultWcsFormats(wcsType: string, system: SystemType | undefined): {x: NumberFormatType; y: NumberFormatType} {
    switch (wcsType) {
        case WCSType.DEGREES:
            return {x: NumberFormatType.Degrees, y: NumberFormatType.Degrees};
        case WCSType.SEXAGESIMAL:
            return {x: NumberFormatType.HMS, y: NumberFormatType.DMS};
        case WCSType.AUTOMATIC:
        default:
            return system && [SystemType.FK4, SystemType.FK5, SystemType.ICRS].includes(system) ? {x: NumberFormatType.HMS, y: NumberFormatType.DMS} : {x: NumberFormatType.Degrees, y: NumberFormatType.Degrees};
    }
}

export function getFormattedWCSPoint(astTransform: AST.FrameSet, pixelCoords: Point2D) {
    if (astTransform) {
        const pointWCS = transformPoint(astTransform, pixelCoords);
        const normVals = AST.normalizeCoordinates(astTransform, pointWCS.x, pointWCS.y);
        const wcsCoords = AST.getFormattedCoordinates(astTransform, normVals.x, normVals.y);
        if (wcsCoords) {
            return wcsCoords;
        }
    }
    return null;
}

/**
 * Converts an image coordinate to a formatted world coordinate, like `getFormattedWCSPoint`.
 *
 * @returns null when there is no transform, when the pixel or its world coordinate is not finite, or when AST cannot
 * format the point. For example, a pixel at x = 1e308 can overflow, and AST would format it as "INF".
 */
export function getValidFormattedWCSPoint(astTransform: AST.FrameSet, pixelCoords: Point2D): WCSPoint2D | null {
    if (!astTransform || isAstBadPoint(pixelCoords)) {
        return null;
    }
    const pointWCS = transformPoint(astTransform, pixelCoords);
    if (isAstBadPoint(pointWCS)) {
        return null;
    }
    const normVals = AST.normalizeCoordinates(astTransform, pointWCS.x, pointWCS.y);
    const wcsCoords = AST.getFormattedCoordinates(astTransform, normVals.x, normVals.y);
    return isAstBadWCSPoint(wcsCoords) ? null : wcsCoords;
}

export function getUnformattedWCSPoint(astTransform: AST.FrameSet, pixelCoords: Point2D) {
    if (astTransform) {
        if (OverlaySettings.Instance.isImgCoordinates) {
            // need second frame(WCS frame) in the frame to get WCS point
            AST.setI(astTransform, "Current", 2);
        }

        const pointWCS = transformPoint(astTransform, pixelCoords);
        const normVals = AST.normalizeCoordinates(astTransform, pointWCS.x, pointWCS.y);

        if (OverlaySettings.Instance.isImgCoordinates) {
            AST.setI(astTransform, "Current", 1);
        }

        if (normVals) {
            return normVals;
        }
    }
    return null;
}

/**
 * Converts a formatted world coordinate to image coordinates.
 *
 * @returns null when there is no transform, when AST cannot read the formatted value, or when AST cannot convert the
 * point. For example, a SIN projection cannot show the far side of the sky. AST then returns -Number.MAX_VALUE, which
 * `isFinite` does not catch.
 */
export function getPixelValueFromWCS(astTransform: AST.FrameSet, formattedWCSPoint: WCSPoint2D): Point2D | null {
    // A script can send back the null point of getWCSFromImagePos
    if (formattedWCSPoint?.x == null || formattedWCSPoint?.y == null) {
        return null;
    }
    if (astTransform) {
        const pointWCS = AST.getWCSValueFromFormattedString(astTransform, formattedWCSPoint);
        // An axis that AST cannot read is NaN
        if (isAstBadPoint(pointWCS)) {
            return null;
        }
        const point = transformPoint(astTransform, pointWCS, false);
        return isAstBadPoint(point) ? null : point;
    }
    return null;
}

export function getTransformedChannel(srcTransform: AST.FrameSet, destTransform: AST.FrameSet, matchingType: SpectralType, srcChannel: number) {
    if (matchingType === SpectralType.CHANNEL) {
        return srcChannel;
    }

    const defaultUnit = SPECTRAL_DEFAULT_UNIT.get(matchingType);
    if (!defaultUnit) {
        return NaN;
    }

    // Set common spectral
    const copySrc = AST.copy(srcTransform);
    const copyDest = AST.copy(destTransform);
    AST.set(copySrc, `System=${matchingType}, Unit=${defaultUnit}`);
    AST.set(copyDest, `System=${matchingType}, Unit=${defaultUnit}`);

    // Get spectral value from forward transform
    const sourceSpectralValue = AST.transform3DPoint(copySrc, 0, 0, srcChannel, true);
    if (!sourceSpectralValue || !isFinite(sourceSpectralValue.z)) {
        return NaN;
    }

    // Get a sensible pixel coordinate for the reverse transform by forward transforming first pixel in image
    const dummySpectralValue = AST.transform3DPoint(copyDest, 0, 0, 0, true);
    // Get pixel value from destination transform (reverse)
    const destPixelValue = AST.transform3DPoint(copyDest, dummySpectralValue.x, dummySpectralValue.y, sourceSpectralValue.z, false);

    AST.deleteObject(copySrc);
    AST.deleteObject(copyDest);

    if (!destPixelValue || !isFinite(destPixelValue.z)) {
        return NaN;
    }

    return destPixelValue.z;
}

export function getTransformedChannelList(srcTransform: AST.FrameSet, destTransform: AST.FrameSet, matchingType: SpectralType, firstChannel: number, lastChannel: number) {
    if (matchingType === SpectralType.CHANNEL || firstChannel > lastChannel) {
        return [];
    }

    const defaultUnit = SPECTRAL_DEFAULT_UNIT.get(matchingType);
    if (!defaultUnit) {
        return [];
    }

    // Set common spectral
    const copySrc = AST.copy(srcTransform);
    const copyDest = AST.copy(destTransform);
    AST.set(copySrc, `System=${matchingType}, Unit=${defaultUnit}`);
    AST.set(copyDest, `System=${matchingType}, Unit=${defaultUnit}`);

    // Get a sensible pixel coordinate for the reverse transform by forward transforming first pixel in image
    const dummySpectralValue = AST.transform3DPoint(copyDest, 1, 1, 1, true);

    const N = lastChannel - firstChannel + 1;
    const destChannels = new Array<number>(N);
    for (let i = 0; i < N; i++) {
        // Get spectral value from forward transform
        const sourceSpectralValue = AST.transform3DPoint(copySrc, 1, 1, firstChannel + i, true);
        if (!sourceSpectralValue || !isFinite(sourceSpectralValue.z) || isAstBad(sourceSpectralValue.z)) {
            destChannels[i] = NaN;
            continue;
        }

        // Get pixel value from destination transform (reverse)
        const destPixelValue = AST.transform3DPoint(copyDest, dummySpectralValue.x, dummySpectralValue.y, sourceSpectralValue.z, false);
        if (!destPixelValue || !isFinite(destPixelValue.z) || isAstBad(sourceSpectralValue.z)) {
            destChannels[i] = NaN;
            continue;
        }

        destChannels[i] = destPixelValue.z;
    }

    AST.deleteObject(copySrc);
    AST.deleteObject(copyDest);
    return destChannels;
}

/** Returns whether two frames use the same spectral coordinate reference. */
export function shareSpectralReference(frameA: FrameStore, frameB: FrameStore): boolean {
    return frameA === frameB || frameA.spectralReference === frameB || frameB.spectralReference === frameA || (!!frameA.spectralReference && frameA.spectralReference === frameB.spectralReference);
}

/** Converts a channel from the base frame's coordinate space to the target frame's. */
export function transformChannelToFrame(baseFrame: FrameStore, targetFrame: FrameStore, channel: number, matchingType: SpectralType): number {
    if (targetFrame === baseFrame) {
        return channel;
    }
    if (baseFrame.spectralReference && targetFrame.spectralReference && baseFrame.spectralReference === targetFrame.spectralReference) {
        const referenceChannel = Math.round(getTransformedChannel(baseFrame.wcsInfo3D, baseFrame.spectralReference.wcsInfo3D, matchingType, channel));
        return Math.round(getTransformedChannel(targetFrame.spectralReference.wcsInfo3D, targetFrame.wcsInfo3D, matchingType, referenceChannel));
    }
    if (targetFrame.spectralReference) {
        return Math.round(getTransformedChannel(targetFrame.spectralReference.wcsInfo3D, targetFrame.wcsInfo3D, matchingType, channel));
    }
    if (baseFrame.spectralReference) {
        return Math.round(getTransformedChannel(baseFrame.wcsInfo3D, baseFrame.spectralReference.wcsInfo3D, matchingType, channel));
    }
    return channel;
}

/** Whether a value is not a finite number, or is AST's bad value. A null value, which a scripting client sends for NaN, is bad too. */
export function isAstBad(value: number) {
    return !Number.isFinite(value) || value === -Number.MAX_VALUE;
}

export function isAstBadPoint(point: Point2D) {
    return !point || isAstBad(point.x) || isAstBad(point.y);
}

/**
 * Whether a formatted world coordinate is missing, or is AST's text for a point it cannot convert, such as a pixel
 * outside the sky. AST gives an empty string when it cannot format a value.
 */
export function isAstBadWCSPoint(point: WCSPoint2D | null | undefined) {
    return !point || !point.x || !point.y || point.x === "<bad>" || point.y === "<bad>";
}

export function getApproximateEllipsePoints(astTransform: AST.FrameSet, centerReferenceImage: Point2D, radA: number, radB: number, rotation: number, targetVertexCount: number): Point2D[] {
    const dTheta = (2.0 * Math.PI) / targetVertexCount;
    const xCoords = new Float64Array(targetVertexCount);
    const yCoords = new Float64Array(targetVertexCount);

    for (let i = 0; i < targetVertexCount; i++) {
        const theta = i * dTheta;
        const p = add2D(centerReferenceImage, rotate2D({x: radA * Math.cos(theta), y: radB * Math.sin(theta)}, (rotation * Math.PI) / 180.0));
        xCoords[i] = p.x;
        yCoords[i] = p.y;
    }

    const results = AST.transformPointArrays(astTransform, xCoords, yCoords, false);
    const approximatePoints = new Array<Point2D>(targetVertexCount);
    for (let i = 0; i < targetVertexCount; i++) {
        approximatePoints[i] = {x: results.x[i], y: results.y[i]};
    }
    return approximatePoints;
}

export function getApproximatePolygonPoints(astTransform: AST.FrameSet, controlPoints: Point2D[], targetVertexCount: number, isClosed: boolean = true): Point2D[] {
    const totalLength = polygonPerimeter(controlPoints, isClosed);
    const idealSubdivisionLength = totalLength / targetVertexCount;

    const M = controlPoints.length + (isClosed ? 1 : 0);
    const approxPointsOriginalSpace = new Array<Point2D>();
    for (let i = 1; i < M; i++) {
        const p1 = controlPoints[i % controlPoints.length];
        const p0 = controlPoints[i - 1];
        const {mag, dir} = magDir2D(subtract2D(p1, p0));
        const subdivisionCount = Math.round(mag / idealSubdivisionLength);
        const segmentSubdivisionLength = mag / subdivisionCount;
        approxPointsOriginalSpace.push(p0);
        for (let j = 1; j < subdivisionCount; j++) {
            const p = add2D(p0, scale2D(dir, j * segmentSubdivisionLength));
            approxPointsOriginalSpace.push(p);
        }
        if (i === M - 1 && !closed) {
            approxPointsOriginalSpace.push(p1);
        }
    }

    const N = approxPointsOriginalSpace.length;

    if (N) {
        const xCoords = new Float64Array(N);
        const yCoords = new Float64Array(N);
        for (let i = 0; i < N; i++) {
            xCoords[i] = approxPointsOriginalSpace[i].x;
            yCoords[i] = approxPointsOriginalSpace[i].y;
        }

        const results = AST.transformPointArrays(astTransform, xCoords, yCoords, false);
        const approximatePoints = new Array<Point2D>(N);
        for (let i = 0; i < N; i++) {
            approximatePoints[i] = {x: results.x[i], y: results.y[i]};
        }
        return approximatePoints;
    } else {
        return [];
    }
}
