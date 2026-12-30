import type * as AST from "ast_wrapper";
import type {Point2D} from "models";

import {isAstBadPoint, transformPoint} from "utilities/wcs/wcs";

/** The size and the angle of a Gaussian in pixels. `fwhm.x` is along `angle` and `fwhm.y` across it. `angle` is in degrees, counterclockwise from the y axis. */
export interface GaussianInPixels {
    fwhm: Point2D;
    angle: number;
}

/** The size and the angle of a Gaussian on the sky. `fwhm.x` is the major axis in arcsec, and `fwhm.y` the minor one. `pa` is the position angle of the major axis in degrees, from north to east. */
export interface GaussianOnSky {
    fwhm: Point2D;
    pa: number;
}

/** How far one pixel along x and along y goes on the sky, in arcsec */
interface PixelSteps {
    x: {east: number; north: number};
    y: {east: number; north: number};
}

const ARCSEC_PER_RADIAN = (180 * 3600) / Math.PI;

/** Returns null outside of the sky. */
function getPixelSteps(wcs: AST.FrameSet, center: Point2D, isLatitudeFirst: boolean): PixelSteps | null {
    const skyOf = (point: Point2D) => {
        const sky = transformPoint(wcs, point);
        if (!sky || isAstBadPoint(sky)) {
            return null;
        }
        const [longitude, latitude] = isLatitudeFirst ? [sky.y, sky.x] : [sky.x, sky.y];
        return {sinLon: Math.sin(longitude), cosLon: Math.cos(longitude), sinLat: Math.sin(latitude), cosLat: Math.cos(latitude)};
    };
    const origin = skyOf(center);
    const stepOf = (step: Point2D) => {
        const [after, before] = [0.5, -0.5].map(part => skyOf({x: center.x + part * step.x, y: center.y + part * step.y}));
        if (!origin || !after || !before) {
            return null;
        }
        // The difference of two directions, seen along the east and the north of the center. The longitude alone is of no use near a pole.
        const [x, y, z] = [after.cosLat * after.cosLon - before.cosLat * before.cosLon, after.cosLat * after.sinLon - before.cosLat * before.sinLon, after.sinLat - before.sinLat];
        const {sinLon, cosLon, sinLat, cosLat} = origin;
        return {east: (y * cosLon - x * sinLon) * ARCSEC_PER_RADIAN, north: (z * cosLat - (x * cosLon + y * sinLon) * sinLat) * ARCSEC_PER_RADIAN};
    };
    const [x, y] = [stepOf({x: 1, y: 0}), stepOf({x: 0, y: 1})];
    return x && y ? {x, y} : null;
}

function convert({fwhm, angle}: GaussianInPixels, {x, y}: PixelSteps): GaussianOnSky {
    const [sine, cosine] = [Math.sin((angle * Math.PI) / 180), Math.cos((angle * Math.PI) / 180)];
    const toSky = (dx: number, dy: number) => ({east: dx * x.east + dy * y.east, north: dx * x.north + dy * y.north});
    // The two axes of the Gaussian on the sky. They are at right angles only if the pixels are square.
    const along = toSky(-sine * fwhm.x, cosine * fwhm.x);
    const across = toSky(cosine * fwhm.y, sine * fwhm.y);
    // The axes of the ellipse are the eigenvectors of this matrix.
    const northNorth = along.north ** 2 + across.north ** 2;
    const eastEast = along.east ** 2 + across.east ** 2;
    const northEast = along.north * along.east + across.north * across.east;
    const mean = (northNorth + eastEast) / 2;
    const half = Math.hypot((northNorth - eastEast) / 2, northEast);
    const pa = (Math.atan2(northEast, (northNorth - eastEast) / 2) / 2) * (180 / Math.PI);
    return {fwhm: {x: Math.sqrt(mean + half), y: Math.sqrt(Math.max(mean - half, 0))}, pa: toHalfTurn(pa)};
}

/** Brings the angle of an axis to the range from 0 to below 180 degrees. */
export function toHalfTurn(angle: number): number {
    const turned = ((angle % 180) + 180) % 180;
    // A rounding error below 0 is 0, and not 180.
    return 180 - turned < 1e-9 ? 0 : turned;
}

/** The number of corners of a polygon in place of an ellipse. Its area is 0.16 % smaller than that of the ellipse. */
const NUM_CORNERS = 64;

/**
 * Gives the ellipse of a Gaussian for an image on which CARTA cannot rotate regions, because its pixels are not square: an upright ellipse
 * if the angle is a multiple of 90 degrees, and a polygon otherwise.
 *
 * @param radii - the radii along `rotation` and across it, in pixels
 * @param rotation - in degrees, counterclockwise from the y axis
 */
export function ellipseWithoutRotation(center: Point2D, radii: Point2D, rotation: number): {isPolygon: boolean; points: Point2D[]} {
    const quarterTurns = Math.round(rotation / 90);
    if (Math.abs(rotation - quarterTurns * 90) < 0.01) {
        return {isPolygon: false, points: [center, quarterTurns % 2 ? {x: radii.y, y: radii.x} : radii]};
    }
    const angle = (rotation * Math.PI) / 180;
    const [sine, cosine] = [Math.sin(angle), Math.cos(angle)];
    const points = Array.from({length: NUM_CORNERS}, (_, i) => {
        const along = radii.x * Math.cos((2 * Math.PI * i) / NUM_CORNERS);
        const across = radii.y * Math.sin((2 * Math.PI * i) / NUM_CORNERS);
        return {x: center.x - along * sine + across * cosine, y: center.y + along * cosine + across * sine};
    });
    return {isPolygon: true, points};
}

/**
 * Converts a Gaussian from pixels to the sky, with the directions of north and east at its center.
 *
 * @param errors - the errors of the values. Those of the result follow from them, as if the values were independent.
 * @param wcs - gives the longitude and the latitude of a pixel, in radians
 * @param isLatitudeFirst - whether the first world coordinate is the latitude
 * @returns null if the center is outside of the sky
 */
export function gaussianOnSky(shape: GaussianInPixels, errors: GaussianInPixels, wcs: AST.FrameSet, center: Point2D, isLatitudeFirst = false): {values: GaussianOnSky; errors: GaussianOnSky} | null {
    const steps = getPixelSteps(wcs, center, isLatitudeFirst);
    if (!steps) {
        return null;
    }
    const {fwhm, angle} = shape;
    const values = convert(shape, steps);
    // The change of each result for a small change of each value
    const step = 1e-6;
    const changes = [
        {change: convert({fwhm: {x: fwhm.x * (1 + step), y: fwhm.y}, angle}, steps), factor: errors.fwhm.x / (fwhm.x * step)},
        {change: convert({fwhm: {x: fwhm.x, y: fwhm.y * (1 + step)}, angle}, steps), factor: errors.fwhm.y / (fwhm.y * step)},
        {change: convert({fwhm, angle: angle + step}, steps), factor: errors.angle / step}
    ];
    const errorOf = (differenceOf: (changed: GaussianOnSky) => number) => Math.hypot(...changes.map(({change, factor}) => differenceOf(change) * factor));
    return {
        values,
        errors: {
            fwhm: {x: errorOf(changed => changed.fwhm.x - values.fwhm.x), y: errorOf(changed => changed.fwhm.y - values.fwhm.y)},
            // An axis cannot be off by more than a quarter turn. The angle of a circle has no meaning.
            pa: Math.min(
                errorOf(changed => ((changed.pa - values.pa + 270) % 180) - 90),
                90
            )
        }
    };
}
