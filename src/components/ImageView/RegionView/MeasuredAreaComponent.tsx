import React from "react";
import {Line} from "react-konva";
import * as AST from "ast_wrapper";
import {observer} from "mobx-react";
import type {Point2D} from "models";

import {AppStore} from "stores";
import type {FrameStore} from "stores/Frame";
import {PhotometryMethod} from "stores/Photometry/measurement";
import {getColorForTheme, transformPoint} from "utilities";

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

/** Returns the points at some FWHM of the beam from a position, in the pixels of the image. The position angle is from the north of `wcs` to its east. */
export function ellipseOfBeam(wcs: AST.FrameSet, center: Point2D, {majorAxis, minorAxis, pa}: BeamShape, radius: number): Point2D[] {
    const sky = transformPoint(wcs, center);
    const angle = ((pa ?? 0) * Math.PI) / 180;
    return Array.from({length: POINT_COUNT}, (_, i) => {
        const phase = (2 * Math.PI * i) / POINT_COUNT;
        const along = radius * (majorAxis ?? 0) * ARCSEC * Math.cos(phase);
        const across = radius * (minorAxis ?? 0) * ARCSEC * Math.sin(phase);
        const north = along * Math.cos(angle) - across * Math.sin(angle);
        const east = along * Math.sin(angle) + across * Math.cos(angle);
        return transformPoint(wcs, {x: sky.x + east / Math.cos(sky.y), y: sky.y + north}, false);
    });
}

/** Shows where a photometry or light curve widget fits a point source and those near it, and the ring around it whose noise gives the error. It is no region, and pictures do not have it. */
@observer
export class MeasuredAreaComponent extends React.Component<MeasuredAreaComponentProps> {
    render() {
        const {frame} = this.props;
        const appStore = AppStore.Instance;
        if (appStore.isExportingImage || frame.isDisposed || !frame.isValidWcs) {
            return null;
        }
        const wcs = frame.copyDefaultSkyFrameSet();
        if (!wcs) {
            return null;
        }
        try {
            return this.renderAreas(wcs);
        } finally {
            AST.deleteObject(wcs);
        }
    }

    private renderAreas(wcs: AST.FrameSet) {
        const {frame, width, height, stageRef} = this.props;
        const {lightCurveWidgets, photometryWidgets} = AppStore.Instance.widgetsStore ?? {};
        // Several widgets can show the same source.
        const sources = new Set([...Array.from(photometryWidgets?.values() ?? [], ({source}) => source), ...Array.from(lightCurveWidgets?.values() ?? [], ({selectedCurve}) => selectedCurve.source)]);
        return Array.from(sources, source => {
            if (source.method !== PhotometryMethod.PointSource) {
                return null;
            }
            const sample = source.samples.find(({element}) => element.frame === frame && (element.timeIndex === undefined || element.timeIndex === frame.requiredTimeIndex));
            const position = sample?.point?.pointSource?.position;
            const beam = sample?.point?.beam;
            if (!position || !beam?.majorAxis || !beam.minorAxis) {
                return null;
            }
            const center = {x: position.x ?? 0, y: position.y ?? 0};
            const color = getColorForTheme(source.color);
            const {fitRadius, noiseRing} = source;
            const others = sample.info?.nearbyPositions ?? [];
            const areas = [
                {at: center, radius: fitRadius, width: 2},
                ...noiseRing.map(radius => ({at: center, radius, width: 1, dash: [4, 4]})),
                ...others.map(({x, y}) => ({at: {x: x ?? 0, y: y ?? 0}, radius: fitRadius, width: 1, dash: undefined}))
            ];
            return areas.map(({at, radius, width: strokeWidth, ...rest}, i) => {
                const points = ellipseOfBeam(wcs, at, beam, radius).map(point => transformedImageToCanvasPos(point, frame, width, height, stageRef.current));
                const isShown = points.every(({x, y}) => isFinite(x) && isFinite(y));
                return (
                    isShown && (
                        <Line key={`${source.id}-${i}`} points={points.flatMap(({x, y}) => [x, y])} closed={true} stroke={color} strokeWidth={strokeWidth} strokeScaleEnabled={false} {...rest} listening={false} perfectDrawEnabled={false} />
                    )
                );
            });
        });
    }
}
