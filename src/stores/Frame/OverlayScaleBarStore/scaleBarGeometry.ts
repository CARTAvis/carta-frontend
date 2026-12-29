import {AppStore} from "stores";

import type {FrameStore} from "../FrameStore";

import {AUTO_SCALE_BAR_WIDTH_FRACTION, type ScaleBarLength} from "./OverlayScaleBarStore";

export interface ScaleBarGeometry {
    length: ScaleBarLength;
    /** The length of the bar on the screen, in pixels. */
    barWidth: number;
    /** Whether the bar fits in the panel. */
    isFitting: boolean;
}

/**
 * Returns the length of the scale bar of a frame and its size on the screen.
 * Returns undefined if the frame has no scale bar support or no length can be drawn.
 */
export function getScaleBarGeometry(frame: FrameStore, padding: number = 0): ScaleBarGeometry | undefined {
    const pixelSize = frame.pixelUnitSizeArcsec;
    if (!frame.hasScaleBarSupport || !pixelSize) {
        return undefined;
    }
    // Use the zoom of the spatial reference and the scale of the spatial transform, as the beam does
    const zoomFrame = frame.spatialReference ?? frame;
    const transformScale = frame.spatialTransform?.scale ?? 1;
    const zoom = (zoomFrame.effectiveZoomLevel.x * transformScale) / AppStore.Instance.imageRatio / devicePixelRatio;
    const pixelsPerArcsec = zoom / pixelSize.x;
    if (!isFinite(pixelsPerArcsec) || pixelsPerArcsec <= 0) {
        return undefined;
    }

    const availableWidth = frame.renderWidth - 2 * padding;
    const length = frame.overlayScaleBarSettings.getLength((availableWidth * AUTO_SCALE_BAR_WIDTH_FRACTION) / pixelsPerArcsec);
    if (!length) {
        return undefined;
    }
    const barWidth = length.arcsec * pixelsPerArcsec;
    return {length, barWidth, isFitting: barWidth > 0 && barWidth <= availableWidth};
}
