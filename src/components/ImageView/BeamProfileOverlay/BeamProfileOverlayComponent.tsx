import * as React from "react";
import {Ellipse, Group, Layer, Line, Stage} from "react-konva";
import {Colors} from "@blueprintjs/core";
import classNames from "classnames";
import {observer} from "mobx-react";

import {BeamType} from "enums";
import {type Point2D} from "models";
import {AppStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {getColorForTheme} from "utilities";

import {getCornerPosition, type ScreenBox} from "../overlayPlacement";

import "./BeamProfileOverlayComponent.scss";

interface BeamProfileOverlayComponentProps {
    docked: boolean;
    frame: FrameStore;
    top: number;
    left: number;
    channel?: number;
    padding?: number;
    /** The height that the cursor information covers at the top of the panel. */
    coveredTop?: number;
}

export interface BeamPlotProps {
    id: number;
    /** The center of the beam on the screen. */
    position: Point2D;
    /** The bounding box of the beam on the screen. */
    box: ScreenBox;
    a: number;
    b: number;
    scale: Point2D;
    theta: number;
    type: BeamType;
    color: string;
    axisColor: string;
    strokeWidth: number;
}

/**
 * Returns how the beam of a frame is drawn, or null if it is hidden.
 * @param frame - The frame.
 * @param padding - The space between the beam and the edges of the panel, in pixels.
 * @param channel - The channel of the beam. It is the current channel if undefined.
 * @param basePosition - The center to use instead of the corner of the panel.
 * @param coveredTop - The height that the cursor information covers at the top of the panel.
 * @param isOverlaid - Whether the frame is drawn as contours over another image.
 */
export function getBeamPlotProps(frame: FrameStore, padding: number, channel?: number, basePosition?: Point2D, coveredTop: number = 0, isOverlaid: boolean = false): BeamPlotProps | null {
    const id = frame.frameInfo.fileId;
    const zoomFrame = frame.spatialReference ?? frame;
    const transformScale = frame.spatialTransform?.scale ?? 1;
    const zoom = {x: (zoomFrame.effectiveZoomLevel.x * transformScale) / AppStore.Instance.imageRatio, y: (zoomFrame.effectiveZoomLevel.y * transformScale) / AppStore.Instance.imageRatio};
    const beamSettings = frame.overlayBeamSettings;
    const color = getColorForTheme(beamSettings.color);
    const axisColor = beamSettings.type === BeamType.Solid ? Colors.WHITE : color;
    const type = beamSettings.type;
    const strokeWidth = beamSettings.width;
    const paddingOffset = padding * devicePixelRatio;

    const beamProperties = frame.beamOf({channel: channel ?? frame.chosen.channel, stokes: frame.chosenStokes});
    if (!beamProperties || !beamProperties.overlayBeamSettings.isVisible) {
        return null;
    }

    const a = beamProperties.x / 2.0;
    const b = beamProperties.y / 2.0;
    const scale = {x: zoom.x / devicePixelRatio, y: zoom.y / devicePixelRatio};
    // The Y axis of the screen goes down. The other end of the axis is as good.
    const theta = Math.PI - frame.getDirectionOfPositionAngle(beamProperties.angle, isOverlaid);

    // Bounding box of a rotated ellipse: https://math.stackexchange.com/questions/91132/how-to-get-the-limits-of-rotated-ellipse
    const sinTheta = Math.sin(theta);
    const cosTheta = Math.cos(theta);
    const boundingBox = {
        x: 2 * scale.x * Math.sqrt(a * a * cosTheta * cosTheta + b * b * sinTheta * sinTheta),
        y: 2 * scale.y * Math.sqrt(a * a * sinTheta * sinTheta + b * b * cosTheta * cosTheta)
    };

    // Place the beam at its corner, inside the panel
    const size = {width: boundingBox.x, height: boundingBox.y};
    const topLeft = basePosition ? {x: basePosition.x - size.width / 2, y: basePosition.y - size.height / 2} : getCornerPosition(beamSettings, size, {width: frame.renderWidth, height: frame.renderHeight}, paddingOffset, coveredTop);
    const position = {x: topLeft.x + size.width / 2, y: topLeft.y + size.height / 2};
    const box = {left: topLeft.x, top: topLeft.y, ...size};

    return {id, position, box, a, b, scale, theta, type, color, axisColor, strokeWidth};
}

@observer
export class BeamProfileOverlayComponent extends React.Component<BeamProfileOverlayComponentProps> {
    private layerRef = React.createRef<any>();

    componentDidUpdate() {
        AppStore.Instance.resetImageRatio();
    }

    private getPlotProps = (frame: FrameStore, basePosition?: Point2D): BeamPlotProps | null => {
        return getBeamPlotProps(frame, this.props.padding ?? 0, frame === this.props.frame ? this.props.channel : undefined, basePosition, this.props.coveredTop, frame !== this.props.frame);
    };

    private plotBeam(plotProps: BeamPlotProps | null): React.JSX.Element | null {
        if (!plotProps) {
            return null;
        }

        let ellipse;
        switch (plotProps.type) {
            case BeamType.Open:
            default:
                ellipse = <Ellipse radiusX={plotProps.a} radiusY={plotProps.b} stroke={plotProps.color} strokeWidth={plotProps.strokeWidth} strokeScaleEnabled={false} />;
                break;
            case BeamType.Solid:
                ellipse = <Ellipse radiusX={plotProps.a} radiusY={plotProps.b} fill={plotProps.color} stroke={plotProps.color} strokeWidth={plotProps.strokeWidth} strokeScaleEnabled={false} />;
                break;
        }
        return (
            <Group x={plotProps.position.x} y={plotProps.position.y} key={plotProps.id}>
                <Group scaleX={plotProps.scale.x} scaleY={plotProps.scale.y}>
                    <Group rotation={(plotProps.theta * 180.0) / Math.PI}>
                        {plotProps.a > 0 && plotProps.b > 0 && ellipse}
                        <Line points={[-plotProps.a, 0, plotProps.a, 0]} stroke={plotProps.axisColor} strokeWidth={plotProps.strokeWidth} strokeScaleEnabled={false} />
                        <Line points={[0, -plotProps.b, 0, plotProps.b]} stroke={plotProps.axisColor} strokeWidth={plotProps.strokeWidth} strokeScaleEnabled={false} />
                    </Group>
                </Group>
            </Group>
        );
    }

    render() {
        const appStore = AppStore.Instance;
        const baseFrame = this.props.frame;
        const contourFrames = appStore.contourFrames.get(baseFrame)?.filter(frame => frame !== baseFrame && frame.hasVisibleBeam);
        const baseBeamPlotProps = this.getPlotProps(baseFrame);

        if (!baseBeamPlotProps && !contourFrames?.length) {
            return null;
        }

        appStore.updateLayerPixelRatio(this.layerRef);

        const contourBeams: React.JSX.Element[] = [];
        contourFrames?.forEach(contourFrame => {
            const plotProps = this.getPlotProps(contourFrame, baseBeamPlotProps?.position);
            if (plotProps) {
                const beamElement = this.plotBeam(plotProps);
                if (beamElement) {
                    contourBeams.push(beamElement);
                }
            }
        });

        const className = classNames("beam-profile-stage", {docked: this.props.docked});

        return (
            <Stage className={className} width={baseFrame.renderWidth} height={baseFrame.renderHeight} style={{left: this.props.left, top: this.props.top}}>
                <Layer listening={false} ref={this.layerRef}>
                    {baseBeamPlotProps && this.plotBeam(baseBeamPlotProps)}
                    {contourBeams}
                </Layer>
            </Stage>
        );
    }
}
