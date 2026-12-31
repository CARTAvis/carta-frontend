import React from "react";
import {Line} from "react-konva";
import * as AST from "ast_wrapper";
import {CARTA} from "carta-protobuf";
import {observer} from "mobx-react";
import type {Point2D} from "models";

import {AppStore} from "stores";
import type {FrameStore} from "stores/Frame";
import {pointsInImage} from "stores/ImageGeneration/ImageGenerationRequests";
import type {ShapeInPixels} from "stores/ImageGeneration/ImageSelections";
import {PhotometryMethod, type PhotometrySample, POINT_APERTURE_RADIUS} from "stores/Photometry/measurement";
import type {PhotometrySource} from "stores/Photometry/PhotometrySource";
import {add2D, getColorForTheme, getRegionCenterFromPoints, getSkyDirections, rotate2D, scale2D, subtract2D} from "utilities";

import {transformedImageToCanvasPos} from "./shared";

interface MeasuredAreaComponentProps {
    frame: FrameStore;
    width: number;
    height: number;
    stageRef: any;
}

const POINT_COUNT = 60;
const ARCSEC = Math.PI / 648000;

interface BeamShape {
    majorAxis?: number | null;
    minorAxis?: number | null;
    pa?: number | null;
}

/** Returns the points at some FWHM of the beam from a position, in the pixels of the image. The position angle is from the north of `wcs` to its east. There are none at a pole. */
export function ellipseOfBeam(wcs: AST.FrameSet, center: Point2D, {majorAxis, minorAxis, pa}: BeamShape, radius: number, isLatitudeFirst: boolean = false): Point2D[] {
    const directions = getSkyDirections(wcs, center, isLatitudeFirst);
    if (!directions) {
        return [];
    }
    const angle = ((pa ?? 0) * Math.PI) / 180;
    return Array.from({length: POINT_COUNT}, (_, i) => {
        const phase = (2 * Math.PI * i) / POINT_COUNT;
        const along = radius * (majorAxis ?? 0) * ARCSEC * Math.cos(phase);
        const across = radius * (minorAxis ?? 0) * ARCSEC * Math.sin(phase);
        const north = along * Math.cos(angle) - across * Math.sin(angle);
        const east = along * Math.sin(angle) + across * Math.cos(angle);
        return add2D(center, add2D(scale2D(directions.north, north), scale2D(directions.east, east)));
    });
}

/** Returns the outlines of a region at some size, with the same middle: one, or two for an annulus at its own size. As in the backend, a ring around an annulus has no regard to its hole. */
export function outlinesOf({regionType, controlPoints, rotation}: ShapeInPixels, factor = 1): Point2D[][] {
    const [center, size, innerSize] = controlPoints;
    const angle = (rotation * Math.PI) / 180;
    const around = (offsets: Point2D[]) => offsets.map(offset => add2D(center, rotate2D(scale2D(offset, factor), angle)));
    const ellipse = (radii: Point2D) =>
        around(
            Array.from({length: POINT_COUNT}, (_, i) => {
                const phase = (2 * Math.PI * i) / POINT_COUNT;
                // The first radius of an ellipse is the one along y.
                return {x: radii.y * Math.cos(phase), y: radii.x * Math.sin(phase)};
            })
        );
    switch (regionType) {
        case CARTA.RegionType.ELLIPSE:
            return [ellipse(size)];
        case CARTA.RegionType.ANNULUS:
            return factor === 1 ? [ellipse(size), ellipse(innerSize)] : [ellipse(size)];
        case CARTA.RegionType.RECTANGLE:
            return [around([-1, 1, 1, -1].map((side, i) => ({x: (side * size.x) / 2, y: ((i < 2 ? -1 : 1) * size.y) / 2})))];
        case CARTA.RegionType.POLYGON:
            const middle = getRegionCenterFromPoints(controlPoints, regionType);
            return [controlPoints.map(point => add2D(middle, scale2D(subtract2D(point, middle), factor)))];
        default:
            return [];
    }
}

/** A line around an area, in the pixels of the image */
interface Outline {
    points: Point2D[];
    width: number;
    dash?: number[];
}

const DASH = [4, 4];

/**
 * Shows where a photometry or light curve widget measures a source: the fit of a point source and of those near it, or the aperture, and the
 * dashed area around it that gives the noise and the background. It is no region, and pictures do not have it.
 */
@observer
export class MeasuredAreaComponent extends React.Component<MeasuredAreaComponentProps> {
    render() {
        const {frame} = this.props;
        const appStore = AppStore.Instance;
        if (appStore.isExportingImage || frame.isDisposed) {
            return null;
        }
        // An image without coordinates of the sky can have apertures too.
        const wcs = frame.isValidWcs ? frame.copyDefaultSkyFrameSet() : undefined;
        try {
            return this.renderAreas(wcs);
        } finally {
            if (wcs) {
                AST.deleteObject(wcs);
            }
        }
    }

    private outlinesOfPointSource(wcs: AST.FrameSet, {fitRadius, noiseRing}: PhotometrySource, {point, info}: PhotometrySample): Outline[] {
        const position = point?.pointSource?.position;
        const beam = point?.beam;
        if (!position || !beam?.majorAxis || !beam.minorAxis) {
            return [];
        }
        const around = ({x, y}: CARTA.DoublePoint.$Properties, radius: number) => ellipseOfBeam(wcs, {x: x ?? 0, y: y ?? 0}, beam, radius, this.props.frame.isYX);
        return [
            {points: around(position, fitRadius), width: 2},
            ...noiseRing.map(radius => ({points: around(position, radius), width: 1, dash: DASH})),
            ...(info?.nearbyPositions ?? []).map(nearby => ({points: around(nearby, fitRadius), width: 1}))
        ];
    }

    private outlinesOfAperture(wcs: AST.FrameSet | undefined, {region, backgroundRegion}: PhotometrySource, {point}: PhotometrySample): Outline[] {
        const {frame} = this.props;
        const {position, backgroundRing} = point?.aperture ?? {};
        if (!region || !position) {
            return [];
        }
        const center = {x: position.x ?? 0, y: position.y ?? 0};
        const ends = backgroundRing ? [backgroundRing.min ?? 1, backgroundRing.max ?? 1] : [];
        const drawn = backgroundRegion ? outlinesOf(backgroundRegion.region).map(points => pointsInImage(points, backgroundRegion.owner, frame) ?? []) : [];
        const background = drawn.map(points => ({points, width: 1, dash: DASH}));
        const beam = point?.beam;
        if (region.region.regionType === CARTA.RegionType.POINT) {
            const around = (factor: number) => (wcs && beam?.majorAxis ? ellipseOfBeam(wcs, center, beam, factor * POINT_APERTURE_RADIUS, frame.isYX) : []);
            return [{points: around(1), width: 2}, ...ends.map(end => ({points: around(end), width: 1, dash: DASH})), ...background];
        }
        const [middle] = pointsInImage([region.region.center], region.owner, frame) ?? [];
        if (!middle) {
            return [];
        }
        // The region moves with its middle to the position that was found.
        const shift = subtract2D(center, middle);
        const around = (factor: number) => outlinesOf(region.region, factor).map(points => (pointsInImage(points, region.owner, frame) ?? []).map(at => add2D(at, shift)));
        return [
            ...around(1).map(points => ({points, width: 2})),
            ...ends.flatMap(end =>
                around(end)
                    .slice(0, 1)
                    .map(points => ({points, width: 1, dash: DASH}))
            ),
            ...background
        ];
    }

    private renderAreas(wcs: AST.FrameSet | undefined) {
        const {frame, width, height, stageRef} = this.props;
        const {lightCurveWidgets, photometryWidgets} = AppStore.Instance.widgetsStore ?? {};
        // Several widgets can show the same source.
        const sources = new Set([...Array.from(photometryWidgets?.values() ?? [], ({source}) => source), ...Array.from(lightCurveWidgets?.values() ?? [], ({selectedCurve}) => selectedCurve.source)]);
        return Array.from(sources, source => {
            const sample = source.samples.find(({element}) => element.frame === frame && (element.timeIndex === undefined || element.timeIndex === frame.requiredTimeIndex));
            if (!sample) {
                return null;
            }
            const outlines = source.method === PhotometryMethod.Aperture ? this.outlinesOfAperture(wcs, source, sample) : wcs ? this.outlinesOfPointSource(wcs, source, sample) : [];
            const color = getColorForTheme(source.color);
            return outlines.map(({points, width: strokeWidth, dash}, i) => {
                const shown = points.map(point => transformedImageToCanvasPos(point, frame, width, height, stageRef.current));
                const isShown = shown.length > 0 && shown.every(({x, y}) => isFinite(x) && isFinite(y));
                return (
                    isShown && (
                        <Line key={`${source.id}-${i}`} points={shown.flatMap(({x, y}) => [x, y])} closed={true} stroke={color} strokeWidth={strokeWidth} strokeScaleEnabled={false} dash={dash} listening={false} perfectDrawEnabled={false} />
                    )
                );
            });
        });
    }
}
