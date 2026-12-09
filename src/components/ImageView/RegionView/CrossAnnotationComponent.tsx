import * as React from "react";
import {Group, Line} from "react-konva";
import type Konva from "konva";
import {action} from "mobx";
import {observer} from "mobx-react";

import {SelectionType} from "enums";
import {type Point2D} from "models";
import {AppStore} from "stores";
import {type FrameStore, type RegionStore} from "stores/Frame";
import {add2D, angle2D, clamp, dot2D, getCrossArmEndpoints, isAstBadPoint, length2D, MIN_EDITED_REGION_DIMENSION, rotate2D, scale2D, subtract2D, transformPoint} from "utilities";

import {Anchor} from "./InvariantShapes";
import {adjustPosToUnityStage, canvasToTransformedImagePos, getEffectiveZoomLevel, transformedImageToCanvasPos} from "./shared";

interface CrossAnnotationComponentProps {
    region: RegionStore;
    frame: FrameStore;
    layerWidth: number;
    layerHeight: number;
    listening: boolean;
    selected: boolean;
    isFocused: boolean;
    isRegionCornerMode: boolean;
    stageRef: any;
    /** Not read. A change draws the region again with the new stage scale. */
    stageScale?: Point2D;
    onSelect?: (region: RegionStore, evt?: MouseEvent) => void;
    onDoubleClick?: (region: RegionStore) => void;
}

const MATCHED_ARM_SAMPLES = 20;
const ARM_HIT_STROKE_WIDTH = 12;

const CROSS_OUTER_ANCHOR_OFFSETS: Array<{anchor: string; dir: Point2D}> = [
    {anchor: "outer-right", dir: {x: 1, y: 0}},
    {anchor: "outer-top", dir: {x: 0, y: 1}},
    {anchor: "outer-left", dir: {x: -1, y: 0}},
    {anchor: "outer-bottom", dir: {x: 0, y: -1}}
];

@observer
export class CrossAnnotationComponent extends React.Component<CrossAnnotationComponentProps> {
    private previousCursorStyle: string = "default";

    componentDidUpdate() {
        AppStore.Instance.resetImageRatio();
    }

    private handleContextMenu = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        konvaEvent.evt.preventDefault();
    };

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
            let positionImageSpace = canvasToTransformedImagePos(position.x, position.y, frame, this.props.layerWidth, this.props.layerHeight);
            if (frame.spatialReference && frame.spatialTransformAST) {
                positionImageSpace = transformPoint(frame.spatialTransformAST, positionImageSpace, true);
            }
            this.props.frame.regionSet.translateRegionDrag(this.props.region, subtract2D(positionImageSpace, this.props.region.center));
        }
    };

    private static getAnchorCursor(anchorName: string): string {
        if (anchorName === "rotator") {
            return "all-scroll";
        }
        return "pointer";
    }

    private handleAnchorMouseEnter = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        const target = konvaEvent.target;
        const stage = target?.getStage();
        if (stage) {
            this.previousCursorStyle = stage.container().style.cursor;
            stage.container().style.cursor = CrossAnnotationComponent.getAnchorCursor(target.id());
        }
    };

    private handleAnchorMouseOut = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        const stage = konvaEvent.target?.getStage();
        if (stage) {
            stage.container().style.cursor = this.previousCursorStyle;
        }
    };

    @action private selectAnchorPoint = (anchorName: string) => {
        if (anchorName === "rotator") {
            this.props.region.selectPoint(this.props.region.rotationPointIndex);
        } else if (anchorName === "inner-right") {
            this.props.region.selectPoint(1);
        } else if (anchorName.startsWith("outer-")) {
            this.props.region.selectPoint(0);
        }
    };

    private handleAnchorDragStart = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        if (konvaEvent.target) {
            this.props.onSelect?.(this.props.region, konvaEvent.evt);
            this.selectAnchorPoint(konvaEvent.target.id());
            this.props.region.beginEditing();
        }
    };

    @action private handleAnchorClick = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        this.props.onSelect?.(this.props.region, konvaEvent.evt);
        this.selectAnchorPoint(konvaEvent.target.id());
    };

    private handleAnchorDragEnd = () => {
        this.props.region.endEditing();
    };

    private imagePosToCanvas = (imagePos: Point2D): Point2D => {
        const frame = this.props.frame;
        const pos = frame.spatialReference && frame.spatialTransformAST ? transformPoint(frame.spatialTransformAST, imagePos, false) : imagePos;
        return transformedImageToCanvasPos(pos, frame, this.props.layerWidth, this.props.layerHeight, this.props.stageRef.current);
    };

    @action private handleAnchorDrag = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        if (!konvaEvent.currentTarget) {
            return;
        }
        const frame = this.props.frame;
        const region = this.props.region;
        const anchor = konvaEvent.target;
        const anchorName = anchor.id();
        const offsetPoint = adjustPosToUnityStage(anchor.position(), this.props.stageRef.current);
        let newAnchorPoint = canvasToTransformedImagePos(offsetPoint.x, offsetPoint.y, frame, this.props.layerWidth, this.props.layerHeight);
        if (frame.spatialReference && frame.spatialTransformAST) {
            newAnchorPoint = transformPoint(frame.spatialTransformAST, newAnchorPoint, true);
        }

        if (anchorName === "rotator") {
            const delta = subtract2D(newAnchorPoint, region.center);
            const topAnchorPosition = rotate2D({x: 0, y: 1}, (region.rotation * Math.PI) / 180.0);
            const angle = (180.0 / Math.PI) * angle2D(topAnchorPosition, delta);
            region.setRotation(region.rotation + angle);
        } else if (anchorName === "inner-right") {
            const unitRight = rotate2D({x: 1, y: 0}, (region.rotation * Math.PI) / 180.0);
            const projection = dot2D(subtract2D(newAnchorPoint, region.center), unitRight);
            const newGap = clamp(projection, 0, Math.max(0, region.size.x - MIN_EDITED_REGION_DIMENSION));
            region.setSize({x: region.size.x, y: newGap});
            const clampedImagePos = add2D(region.center, scale2D(unitRight, newGap));
            anchor.position(this.imagePosToCanvas(clampedImagePos));
        } else if (anchorName.startsWith("outer-")) {
            const distance = length2D(subtract2D(newAnchorPoint, region.center));
            const newOuter = Math.max(MIN_EDITED_REGION_DIMENSION, region.size.y + MIN_EDITED_REGION_DIMENSION, distance);
            region.setSize({x: newOuter, y: region.size.y});
            const anchorConfig = CROSS_OUTER_ANCHOR_OFFSETS.find(item => item.anchor === anchorName);
            if (anchorConfig) {
                const dir = rotate2D(anchorConfig.dir, (region.rotation * Math.PI) / 180.0);
                const clampedImagePos = add2D(region.center, scale2D(dir, newOuter));
                anchor.position(this.imagePosToCanvas(clampedImagePos));
            }
        }
    };

    private genAnchors = (isInteractive: boolean): React.ReactNode[] => {
        const region = this.props.region;
        const frame = this.props.frame;
        const zoom = getEffectiveZoomLevel(frame);
        const rad = (region.rotation * Math.PI) / 180.0;
        const anchorRotation = frame.spatialReference && frame.spatialTransform ? (-frame.spatialTransform.rotation * 180) / Math.PI - region.rotation : -region.rotation;

        const anchorConfigs: Array<{anchor: string; offset: Point2D; isSelected: boolean; isRotator: boolean}> = CROSS_OUTER_ANCHOR_OFFSETS.map(item => ({
            anchor: item.anchor,
            offset: scale2D(item.dir, region.size.x),
            isSelected: region.selectedPointIndex === 0,
            isRotator: false
        }));

        anchorConfigs.push({
            anchor: "inner-right",
            offset: {x: region.size.y, y: 0},
            isSelected: region.selectedPointIndex === 1,
            isRotator: false
        });

        if (frame.hasSquarePixels) {
            anchorConfigs.push({
                anchor: "rotator",
                offset: {x: 0, y: region.size.x},
                isSelected: region.hasSelectedRotationPoint,
                isRotator: true
            });
        }

        return anchorConfigs.map(config => {
            const posImage = add2D(region.center, rotate2D(config.offset, rad));
            const posCanvas = this.imagePosToCanvas(posImage);
            return (
                <Anchor
                    key={config.anchor}
                    anchor={config.anchor}
                    x={posCanvas.x}
                    y={posCanvas.y}
                    rotation={anchorRotation}
                    isRotator={config.isRotator}
                    isSelected={config.isSelected}
                    interactive={isInteractive}
                    opacity={region.visualOpacity}
                    selectionType={this.props.isFocused ? SelectionType.Active : SelectionType.Secondary}
                    zoom={zoom}
                    onMouseEnter={this.handleAnchorMouseEnter}
                    onMouseOut={this.handleAnchorMouseOut}
                    onDragStart={this.handleAnchorDragStart}
                    onDragEnd={this.handleAnchorDragEnd}
                    onDragMove={this.handleAnchorDrag}
                    onClick={this.handleAnchorClick}
                />
            );
        });
    };

    private getArmPointArrays(centerPixelSpace: Point2D): number[][] {
        const region = this.props.region;
        const frame = this.props.frame;

        if (frame.spatialReference && frame.spatialTransformAST) {
            const rad = (region.rotation * Math.PI) / 180.0;
            const outer = region.size.x;
            const inner = region.size.y;
            return CROSS_OUTER_ANCHOR_OFFSETS.map(({dir}) => {
                const rotatedDir = rotate2D(dir, rad);
                const points: number[] = [];
                for (let i = 0; i < MATCHED_ARM_SAMPLES; i++) {
                    const t = i / (MATCHED_ARM_SAMPLES - 1);
                    const radius = inner + t * (outer - inner);
                    const imgPoint = add2D(region.center, scale2D(rotatedDir, radius));
                    const secondaryPoint = transformPoint(frame.spatialTransformAST!, imgPoint, false);
                    if (!isAstBadPoint(secondaryPoint)) {
                        const canvasPoint = transformedImageToCanvasPos(secondaryPoint, frame, this.props.layerWidth, this.props.layerHeight, this.props.stageRef.current);
                        points.push(canvasPoint.x - centerPixelSpace.x, canvasPoint.y - centerPixelSpace.y);
                    }
                }
                return points;
            });
        }

        const endpoints = getCrossArmEndpoints(region.center, region.size.x, region.size.y, region.rotation);
        const armArrays: number[][] = [];
        for (let i = 0; i < 4; i++) {
            const startCanvas = transformedImageToCanvasPos(endpoints[i * 2], frame, this.props.layerWidth, this.props.layerHeight, this.props.stageRef.current);
            const endCanvas = transformedImageToCanvasPos(endpoints[i * 2 + 1], frame, this.props.layerWidth, this.props.layerHeight, this.props.stageRef.current);
            armArrays.push([startCanvas.x - centerPixelSpace.x, startCanvas.y - centerPixelSpace.y, endCanvas.x - centerPixelSpace.x, endCanvas.y - centerPixelSpace.y]);
        }
        return armArrays;
    }

    public render() {
        const region = this.props.region;
        const frame = this.props.frame;

        // Trigger re-render when exporting images, switching monitor DPR, or zooming
        /* eslint-disable @typescript-eslint/no-unused-vars */
        const pixelRatio = AppStore.Instance.pixelRatio;
        const zoom = getEffectiveZoomLevel(frame);
        /* eslint-enable @typescript-eslint/no-unused-vars */

        const centerPixelSpace = this.imagePosToCanvas(region.center);
        const armArrays = this.getArmPointArrays(centerPixelSpace);

        return (
            <Group>
                <Group
                    x={centerPixelSpace.x}
                    y={centerPixelSpace.y}
                    opacity={region.visualOpacity}
                    draggable={true}
                    listening={this.props.listening && !region.isLocked}
                    onClick={this.handleClick}
                    onDblClick={this.handleDoubleClick}
                    onContextMenu={this.handleContextMenu}
                    onDragStart={this.handleDragStart}
                    onDragEnd={this.handleDragEnd}
                    onDragMove={this.handleDrag}
                >
                    {armArrays.map((points, index) => (
                        <Line key={index} points={points} stroke={region.color} strokeWidth={region.lineWidth} strokeScaleEnabled={false} dash={[region.dashLength]} hitStrokeWidth={ARM_HIT_STROKE_WIDTH} perfectDrawEnabled={false} />
                    ))}
                </Group>
                {this.props.selected && this.props.listening && !region.isLocked && !AppStore.Instance.activeFrame?.regionSet.isLocked ? this.genAnchors(this.props.isFocused) : null}
            </Group>
        );
    }
}
