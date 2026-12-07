import * as React from "react";
import {Group, Layer, Line, Stage, Text} from "react-konva";
import classNames from "classnames";
import {observer} from "mobx-react";

import {ScaleBarCorner} from "enums";
import {AppStore} from "stores";
import {AUTO_SCALE_BAR_WIDTH_FRACTION, type FrameStore, type ScaleBarLength} from "stores/Frame";
import {getColorForTheme} from "utilities";

import "./ScaleBarOverlayComponent.scss";

interface ScaleBarOverlayComponentProps {
    docked: boolean;
    frame: FrameStore;
    top: number;
    left: number;
    padding?: number;
}

export interface ScaleBarGeometry {
    length: ScaleBarLength;
    /** The length of the bar on the screen, in pixels. */
    barWidth: number;
    /** Whether the bar fits in the panel. */
    isFitting: boolean;
}

/** The space between the label and the bar, in screen pixels. */
const LABEL_GAP = 2;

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

@observer
export class ScaleBarOverlayComponent extends React.Component<ScaleBarOverlayComponentProps> {
    private layerRef = React.createRef<any>();

    componentDidMount() {
        this.updatePixelRatio();
    }

    componentDidUpdate() {
        this.updatePixelRatio();
    }

    /** Draws the layer at the pixel ratio of an export. The layer does not exist yet during the first render. */
    private updatePixelRatio() {
        const canvas = this.layerRef.current?.getCanvas();
        if (canvas && canvas.pixelRatio !== AppStore.Instance.pixelRatio) {
            AppStore.Instance.updateLayerPixelRatio(this.layerRef);
            this.layerRef.current.batchDraw();
        }
    }

    render() {
        const frame = this.props.frame;
        const settings = frame.overlayScaleBarSettings;
        if (!settings.isVisible) {
            return null;
        }
        const padding = this.props.padding ?? 0;
        const geometry = getScaleBarGeometry(frame, padding);
        if (!geometry || !geometry.isFitting) {
            return null;
        }

        AppStore.Instance.updateLayerPixelRatio(this.layerRef);

        const width = frame.renderWidth;
        const height = frame.renderHeight;
        const color = getColorForTheme(settings.color);
        const label = settings.isLabelVisible ? settings.getLabel(geometry.length) : "";
        const labelHeight = label ? settings.fontSize + LABEL_GAP : 0;
        const capHeight = Math.max(settings.fontSize / 2, settings.width * 2);
        const totalHeight = labelHeight + capHeight;
        const barWidth = geometry.barWidth;

        const isRight = settings.corner === ScaleBarCorner.BottomRight || settings.corner === ScaleBarCorner.TopRight;
        const isBottom = settings.corner === ScaleBarCorner.BottomRight || settings.corner === ScaleBarCorner.BottomLeft;
        // Keep the whole scale bar inside the panel, whatever the shift
        const xMin = Math.max(0, Math.min(isRight ? width - padding - settings.shiftX - barWidth : padding + settings.shiftX, width - barWidth));
        const yMin = Math.max(0, Math.min(isBottom ? height - padding - settings.shiftY - totalHeight : padding + settings.shiftY, height - totalHeight));
        const barY = yMin + labelHeight + capHeight / 2;
        const xCenter = xMin + barWidth / 2;
        // A wide text box lets a label that is longer than the bar stay centered on it
        const labelBoxWidth = Math.max(barWidth, width);

        const className = classNames("scale-bar-stage", {docked: this.props.docked});

        return (
            <Stage className={className} width={width} height={height} style={{left: this.props.left, top: this.props.top}}>
                <Layer listening={false} ref={this.layerRef}>
                    <Group>
                        <Line points={[xMin, barY, xMin + barWidth, barY]} stroke={color} strokeWidth={settings.width} />
                        <Line points={[xMin, barY - capHeight / 2, xMin, barY + capHeight / 2]} stroke={color} strokeWidth={settings.width} />
                        <Line points={[xMin + barWidth, barY - capHeight / 2, xMin + barWidth, barY + capHeight / 2]} stroke={color} strokeWidth={settings.width} />
                        {label && <Text x={xCenter - labelBoxWidth / 2} y={yMin} width={labelBoxWidth} align="center" wrap="none" text={label} fontSize={settings.fontSize} fill={color} />}
                    </Group>
                </Layer>
            </Stage>
        );
    }
}
