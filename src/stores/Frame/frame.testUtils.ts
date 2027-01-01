import {CARTA} from "carta-protobuf";
import type {Point2D} from "models";

// Load the stores first, because of circular imports
import {OverlaySettings} from "stores";
import {configureAstOverlayWcs, getAstOverlayStyle} from "utilities/ast/overlay";

import {nativeFrameSetOf} from "../../ast_wrapper/realAst.testUtils";
import * as AST from "../../ast_wrapper/wrapper";
import {type FrameInfo, FrameStore} from "../index";

const SIZE = 101;
export const PIXEL_ARCSEC = 2;

export interface SkyImageOptions {
    declination?: number;
    /** From 0. The middle of the image if it is left out */
    referencePixel?: Point2D;
    /** The sizes of the pixels in arcsec. The east is to the left if the first one is negative. */
    steps?: [number, number];
    isDeclinationFirst?: boolean;
    unit?: string;
    depth?: number;
    beamTable?: CARTA.Beam.$Properties[];
    sky?: Sky;
    fileId?: number;
}

/** The system of the header, and the position of the reference pixel in it */
interface Sky {
    types: [string, string];
    cards: string[];
    position?: [number, number];
}

export const ICRS: Sky = {types: ["RA---TAN", "DEC--TAN"], cards: ["RADESYS = 'ICRS'"]};
/** The next ones have about the same place as 40 and 30 degrees in ICRS. */
export const GALACTIC: Sky = {types: ["GLON-TAN", "GLAT-TAN"], cards: [], position: [149.316, -27.2511]};
export const FK4_1975: Sky = {types: ["RA---TAN", "DEC--TAN"], cards: ["RADESYS = 'FK4'", "EQUINOX = 1975.0", "MJD-OBS = 42413.0"], position: [39.62, 29.89]};

export const FK5_1975: Sky = {types: ["RA---TAN", "DEC--TAN"], cards: ["RADESYS = 'FK5'", "EQUINOX = 1975.0"], position: [39.6284, 29.8931]};

export function openSkyImage({
    declination = 30,
    referencePixel = {x: 50, y: 50},
    steps = [-PIXEL_ARCSEC, PIXEL_ARCSEC],
    isDeclinationFirst = false,
    unit = "Jy/beam",
    depth = 1,
    beamTable = [],
    sky: {types, cards: skyCards, position} = ICRS,
    fileId = 0
}: SkyImageOptions = {}): FrameStore {
    const pixels = [referencePixel.x, referencePixel.y];
    const sky = [
        {type: types[0], value: position?.[0] ?? 40, kind: CARTA.AxisKind.AXIS_LONGITUDE},
        {type: types[1], value: position?.[1] ?? declination, kind: CARTA.AxisKind.AXIS_LATITUDE}
    ];
    const axes = [
        ...(isDeclinationFirst ? sky.reverse() : sky).map((axis, i) => ({...axis, unit: "deg", pixel: pixels[i], step: steps[i] / 3600, length: SIZE})),
        ...(depth > 1 ? [{type: "FREQ", value: 1e11, kind: CARTA.AxisKind.AXIS_SPECTRAL, unit: "Hz", pixel: 0, step: 1e9, length: depth}] : [])
    ];
    const cards = [
        `NAXIS   = ${axes.length}`,
        ...axes.flatMap(({type, unit: axisUnit, pixel, value, step, length}, i) => [
            `NAXIS${i + 1}  = ${length}`,
            `CTYPE${i + 1}  = '${type}'`,
            `CUNIT${i + 1}  = '${axisUnit}'`,
            `CRPIX${i + 1}  = ${pixel + 1}`,
            `CRVAL${i + 1}  = ${value}`,
            `CDELT${i + 1}  = ${step}`
        ]),
        ...skyCards
    ];
    return new FrameStore({
        fileId,
        directory: "",
        hdu: "",
        fileInfo: {name: "", type: CARTA.FileType.FITS},
        fileInfoExtended: {
            dimensions: axes.length,
            width: SIZE,
            height: SIZE,
            depth,
            stokes: 1,
            axesNumbers: {spatialX: isDeclinationFirst ? 2 : 1, spatialY: isDeclinationFirst ? 1 : 2, spectral: depth > 1 ? 3 : 0, stokes: 0, depth: depth > 1 ? 3 : 0},
            astFrameSet: nativeFrameSetOf(cards),
            description: {
                axes: axes.map(axis => ({kind: axis.kind, type: axis.type, unit: axis.unit, length: axis.length, referencePixel: axis.pixel, referenceValue: axis.value})),
                unit,
                isSpectralAxisLinear: true
            }
        },
        fileFeatureFlags: 0,
        renderMode: 0,
        beamTable,
        lelExpr: false,
        generated: false
    } as unknown as FrameInfo);
}

/** What the overlay draws: the labels of the pixel (4, 5), and the style */
export function drawnOverlay(frame: FrameStore) {
    const settings = OverlaySettings.Instance;
    const wcs = AST.copy(frame.wcsInfo!)!;
    try {
        configureAstOverlayWcs(wcs, frame, settings, frame.hasSquarePixels ? 1 : 2);
        const position = AST.transformPoint(wcs, 4, frame.hasSquarePixels ? 5 : 2.5);
        const style = getAstOverlayStyle(settings.global.styleString(frame), frame, settings, {filename: ""});
        return {
            ticks: [AST.format(wcs, 1, position.x), AST.format(wcs, 2, position.y)],
            titles: [1, 2].map(axis => new RegExp(`Label\\(${axis}\\)="([^"]*)"`).exec(style)?.[1]),
            style
        };
    } finally {
        AST.deleteObject(wcs);
    }
}
