import * as React from "react";
import type Konva from "konva";
import {observer} from "mobx-react";

import {RegionMode, SelectionType} from "enums";
import {type Point2D} from "models";
import {AppStore} from "stores";
import {type FrameStore, type PointAnnotationStore, type RegionStore} from "stores/Frame";
import {subtract2D} from "utilities";

import {Point} from "./InvariantShapes";
import {adjustPosToUnityStage, canvasToRegionImagePos, getEffectiveZoomLevel, regionImageToCanvasPos} from "./shared";

interface PointRegionComponentProps {
    region: RegionStore;
    frame: FrameStore;
    layerWidth: number;
    layerHeight: number;
    selected: boolean;
    isFocused: boolean;
    stageRef: any;
    /** Not read. A change draws the region again with the new stage scale. */
    stageScale?: Point2D;
    onSelect?: (region: RegionStore, evt?: MouseEvent) => void;
    onDoubleClick?: (region: RegionStore) => void;
}

@observer
export class PointRegionComponent extends React.Component<PointRegionComponentProps> {
    componentDidUpdate() {
        AppStore.Instance.resetImageRatio();
    }

    private handleDoubleClick = () => {
        this.props.onDoubleClick?.(this.props.region);
    };

    private handleClick = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        const mouseEvent = konvaEvent.evt;
        if (mouseEvent.button === 0) {
            this.props.onSelect?.(this.props.region, mouseEvent);
        }
    };

    private handleDragStart = () => {
        this.props.frame.regionSet.beginRegionDrag(this.props.region);
    };

    private handleDragEnd = () => {
        this.props.frame.regionSet.endRegionDrag(this.props.region);
    };

    private handleDrag = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        if (konvaEvent.target) {
            const frame = this.props.frame;
            const position = adjustPosToUnityStage(konvaEvent.target.position(), this.props.stageRef.current);
            const positionImageSpace = canvasToRegionImagePos(position.x, position.y, frame, this.props.layerWidth, this.props.layerHeight);
            if (positionImageSpace) {
                this.props.frame.regionSet.translateRegionDrag(this.props.region, subtract2D(positionImageSpace, this.props.region.center));
            } else {
                const currentCanvasPos = regionImageToCanvasPos(this.props.region.center, frame, this.props.layerWidth, this.props.layerHeight, this.props.stageRef.current);
                if (currentCanvasPos) {
                    konvaEvent.target.position(currentCanvasPos);
                }
            }
        }
    };

    public render() {
        const region = this.props.region as PointAnnotationStore;
        const frame = this.props.frame;

        // trigger re-render when exporting images and  changing devicePixelRatio (switching monitor)
        /* eslint-disable @typescript-eslint/no-unused-vars */
        const pixelRatio = AppStore.Instance.pixelRatio;
        const zoom = getEffectiveZoomLevel(frame);
        /* eslint-enable @typescript-eslint/no-unused-vars */

        const centerPixelSpace = regionImageToCanvasPos(region.center, frame, this.props.layerWidth, this.props.layerHeight, this.props.stageRef.current);
        if (!centerPixelSpace) {
            return null;
        }
        const rotation = frame.spatialReference && frame.spatialTransform ? (-frame.spatialTransform.rotation * 180.0) / Math.PI : 0;

        return (
            <Point
                x={centerPixelSpace.x}
                y={centerPixelSpace.y}
                rotation={rotation}
                color={region.color}
                opacity={region.visualOpacity}
                selectionOpacity={region.isLocked ? 0 : this.props.selected ? region.visualOpacity : 0}
                listening={!region.isLocked && frame.regionSet.mode !== RegionMode.CREATING}
                onDragStart={this.handleDragStart}
                onDragEnd={this.handleDragEnd}
                onDragMove={this.handleDrag}
                onClick={this.handleClick}
                onDblClick={this.handleDoubleClick}
                pointShape={region.pointShape}
                pointWidth={region.pointWidth}
                pointGap={region.pointGap}
                lineWidth={region.lineWidth}
                selectionType={this.props.isFocused ? SelectionType.Active : SelectionType.Secondary}
                zoom={zoom}
            />
        );
    }
}
