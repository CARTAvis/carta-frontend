import type {Point2D} from "models";

/** The size and the angle of a Gaussian. `fwhm.x` is along `pa` and `fwhm.y` across it. `pa` is in degrees, counterclockwise from the y axis. */
export interface GaussianShape {
    fwhm: Point2D;
    pa: number;
}

function convert({fwhm, pa}: GaussianShape, pixelSize: Point2D): GaussianShape {
    const angle = (pa * Math.PI) / 180;
    // The two axes of the Gaussian in arcsec. They are not at right angles any more.
    const along = {x: -Math.sin(angle) * fwhm.x * pixelSize.x, y: Math.cos(angle) * fwhm.x * pixelSize.y};
    const across = {x: Math.cos(angle) * fwhm.y * pixelSize.x, y: Math.sin(angle) * fwhm.y * pixelSize.y};
    // The axes of the ellipse are the eigenvectors of this matrix.
    const xx = along.x ** 2 + across.x ** 2;
    const yy = along.y ** 2 + across.y ** 2;
    const xy = along.x * along.y + across.x * across.y;
    const mean = (xx + yy) / 2;
    const half = Math.hypot((xx - yy) / 2, xy);
    const [major, minor] = [Math.sqrt(mean + half), Math.sqrt(Math.max(mean - half, 0))];
    const majorAngle = (Math.atan2(xy, (xx - yy) / 2) / 2) * (180 / Math.PI) - 90;
    // Each axis keeps its place: the first one stays the one that is nearer to the first axis in the image.
    const alongAngle = Math.atan2(-along.x, along.y) * (180 / Math.PI);
    const turnsTo = (candidate: number) => candidate + 180 * Math.round((alongAngle - candidate) / 180);
    const [first, second] = [turnsTo(majorAngle), turnsTo(majorAngle + 90)];
    const isMajorFirst = Math.abs(first - alongAngle) <= Math.abs(second - alongAngle);
    const skyAngle = isMajorFirst ? first : second;
    return {
        fwhm: isMajorFirst ? {x: major, y: minor} : {x: minor, y: major},
        pa: skyAngle + 360 * Math.round((pa - skyAngle) / 360)
    };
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
 * Converts a Gaussian from pixels to arcsec. If the pixels are not square, a tilted Gaussian has another shape and another angle on the
 * sky, which is also what the image view shows.
 *
 * @param errors - the errors of the values. Those of the result follow from them, as if the values were independent.
 */
export function gaussianOnSky(shape: GaussianShape, errors: GaussianShape, pixelSize: Point2D): {values: GaussianShape; errors: GaussianShape} {
    const {fwhm, pa} = shape;
    if (Math.abs(pixelSize.x) === Math.abs(pixelSize.y)) {
        const scale = Math.abs(pixelSize.x);
        const scaled = ({fwhm, pa}: GaussianShape) => ({fwhm: {x: fwhm.x * scale, y: fwhm.y * scale}, pa});
        return {values: scaled(shape), errors: scaled(errors)};
    }
    const values = convert(shape, pixelSize);
    const step = 1e-4;
    const changes = [
        {change: convert({fwhm: {x: fwhm.x * (1 + step), y: fwhm.y}, pa}, pixelSize), factor: errors.fwhm.x / (fwhm.x * step)},
        {change: convert({fwhm: {x: fwhm.x, y: fwhm.y * (1 + step)}, pa}, pixelSize), factor: errors.fwhm.y / (fwhm.y * step)},
        {change: convert({fwhm, pa: pa + step}, pixelSize), factor: errors.pa / step}
    ];
    const errorOf = (read: (shape: GaussianShape) => number) => Math.hypot(...changes.map(({change, factor}) => (read(change) - read(values)) * factor));
    return {values, errors: {fwhm: {x: errorOf(({fwhm}) => fwhm.x), y: errorOf(({fwhm}) => fwhm.y)}, pa: errorOf(({pa}) => pa)}};
}
