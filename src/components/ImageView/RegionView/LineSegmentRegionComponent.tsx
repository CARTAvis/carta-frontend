import * as React from "react";
import {Arrow, Group, Line} from "react-konva";
import {Colors} from "@blueprintjs/core";
import {CARTA} from "carta-protobuf";
import type Konva from "konva";
import {action, makeObservable, observable} from "mobx";
import {observer} from "mobx-react";

import {SelectionType} from "enums";
import {type Point2D} from "models";
import {AppStore} from "stores";
import {type FrameStore, type RegionStore, type VectorAnnotationStore} from "stores/Frame";
import {angle2D, average2D, closestPointOnLine, rotate2D, subtract2D} from "utilities";

import {Anchor, NonEditableAnchor, ROTATOR_ANCHOR_HEIGHT} from "./InvariantShapes";
import {adjustPosToUnityStage, canvasToRegionImagePos, getDirectionalStageScale, getEffectiveZoomLevel, regionImageToCanvasPos, transformedImageToCanvasPos} from "./shared";

function getScreenLineRotation(start: Point2D, end: Point2D, stageScale: Point2D): number {
    return (Math.atan2((end.y - start.y) * stageScale.y, (end.x - start.x) * stageScale.x) * 180) / Math.PI;
}

interface LineSegmentRegionComponentProps {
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

const NEW_ANCHOR_MAX_DISTANCE = 16;
const INVALID_POLYGON_COLOR = Colors.ROSE4;

@observer
export class LineSegmentRegionComponent extends React.Component<LineSegmentRegionComponentProps> {
    @observable hoverIndex: number = -1;
    @observable hoverIntersection: Point2D | null = null;

    private lastValidAnchorCanvasPos: Point2D | null = null;
    private previousCursorStyle: string;

    constructor(props: any) {
        super(props);
        makeObservable(this);
    }

    componentDidUpdate() {
        AppStore.Instance.resetImageRatio();
    }

    private selectPointFromAnchorNode = (node: Konva.Node) => {
        if (!this.props.region.isPointSelectionSupported) {
            return;
        }

        const index = node.index;
        const anchor = node.id();

        if (anchor.includes("rotator")) {
            this.props.region.selectPoint(this.props.region.rotationPointIndex);
        } else if (index >= 0 && index < this.props.region.controlPoints.length) {
            this.props.region.selectPoint(index);
        }
    };

    private handleContextMenu = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        konvaEvent.evt.preventDefault();
    };

    @action private handleDoubleClick = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        const region = this.props.region;

        if (
            region.regionType !== CARTA.RegionType.LINE &&
            region.regionType !== CARTA.RegionType.ANNLINE &&
            region.regionType !== CARTA.RegionType.ANNVECTOR &&
            this.hoverIntersection &&
            this.hoverIndex >= 0 &&
            this.hoverIndex < region.controlPoints.length
        ) {
            konvaEvent.cancelBubble = true;
            const currentControlPoints = region.controlPoints.slice(0);
            currentControlPoints.splice(this.hoverIndex + 1, 0, this.hoverIntersection);
            // No new results are needed, since the new control point lies on the line between two existing points.
            region.setControlPoints(currentControlPoints, true, false);
            this.hoverIntersection = null;
            return;
        }

        this.props.onDoubleClick?.(this.props.region);
    };

    private handleClick = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        const mouseEvent = konvaEvent.evt;

        if (mouseEvent.button === 0) {
            this.props.onSelect?.(this.props.region, mouseEvent);
        }
    };

    private handleAnchorDragStart = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        if (konvaEvent.target) {
            this.lastValidAnchorCanvasPos = konvaEvent.target.position();
        }
        this.props.onSelect?.(this.props.region);
        this.props.region.beginEditing();

        // Select the specific point being dragged for keyboard follow-up edits
        if (konvaEvent.currentTarget) {
            this.selectPointFromAnchorNode(konvaEvent.target);
        }
    };

    private handleAnchorDragEnd = () => {
        this.lastValidAnchorCanvasPos = null;
        this.props.region.endEditing();
    };

    @action private handleAnchorDrag = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        if (konvaEvent.currentTarget) {
            const node = konvaEvent.target;
            const region = this.props.region;
            const frame = this.props.frame;
            const index = node.index;
            const anchor = node.id();
            const evt = konvaEvent.evt;
            const offsetPoint = adjustPosToUnityStage(node.position(), this.props.stageRef.current);
            if (anchor.includes("rotator")) {
                // Calculate rotation from anchor position
                const newAnchorPoint = canvasToRegionImagePos(offsetPoint.x, offsetPoint.y, frame, this.props.layerWidth, this.props.layerHeight);
                if (!newAnchorPoint) {
                    if (this.lastValidAnchorCanvasPos) {
                        node.position(this.lastValidAnchorCanvasPos);
                    }
                    return;
                }
                const delta = subtract2D(newAnchorPoint, region.center);
                const topAnchorPosition = rotate2D({x: 1, y: 0}, (region.rotation * Math.PI) / 180.0);
                const angle = (180.0 / Math.PI) * angle2D(topAnchorPosition, delta);
                region.setRotation(region.rotation + angle);
                this.lastValidAnchorCanvasPos = node.position();
            } else if (index >= 0 && index < region.controlPoints.length) {
                const positionImageSpace = canvasToRegionImagePos(offsetPoint.x, offsetPoint.y, frame, this.props.layerWidth, this.props.layerHeight);
                if (!positionImageSpace) {
                    if (this.lastValidAnchorCanvasPos) {
                        node.position(this.lastValidAnchorCanvasPos);
                    }
                    return;
                }
                const isCtrlPressed = evt.ctrlKey || evt.metaKey;
                if (
                    (region.regionType !== CARTA.RegionType.LINE && region.regionType !== CARTA.RegionType.ANNLINE && region.regionType !== CARTA.RegionType.ANNVECTOR) ||
                    (this.props.isRegionCornerMode && !isCtrlPressed) ||
                    (!this.props.isRegionCornerMode && isCtrlPressed)
                ) {
                    region.setControlPoint(index, positionImageSpace);
                    this.hoverIntersection = null;
                } else {
                    if (index === 0) {
                        region.setControlPoints([positionImageSpace, {x: region.center.x * 2 - positionImageSpace.x, y: region.center.y * 2 - positionImageSpace.y}]);
                    } else {
                        region.setControlPoints([{x: region.center.x * 2 - positionImageSpace.x, y: region.center.y * 2 - positionImageSpace.y}, positionImageSpace]);
                    }
                    this.hoverIntersection = null;
                }
                this.lastValidAnchorCanvasPos = node.position();
            }
        }
    };

    private handleAnchorDoubleClick = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        const node = konvaEvent.target;
        if (node) {
            const index = node.index;
            const region = this.props.region;
            if (region.isPolygonalRegion && index >= 0 && index < region.controlPoints.length && region.controlPoints.length >= 4) {
                region.selectPoint(index);
                if (region.removeSelectedPoint()) {
                    konvaEvent.cancelBubble = true;
                }
            }
        }
    };

    @action private handleStrokeMouseEnter = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        const stage = konvaEvent.target?.getStage();
        const container = stage?.container();
        if (container) {
            this.previousCursorStyle = container.style.cursor;
        }
        this.handleMouseMove(konvaEvent);
    };

    @action private handleStrokeMouseLeave = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        this.hoverIntersection = null;
        const stage = konvaEvent.target?.getStage();
        const container = stage?.container();
        if (container) {
            container.style.cursor = this.previousCursorStyle;
        }
    };

    @action private handleMouseMove = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        const mouseEvent = konvaEvent.evt;
        const region = this.props.region;
        const frame = this.props.frame;

        if (this.props.isFocused && region.controlPoints.length >= 2) {
            const positionImageSpace = canvasToRegionImagePos(mouseEvent.offsetX, mouseEvent.offsetY, frame, this.props.layerWidth, this.props.layerHeight);
            if (!positionImageSpace) {
                this.hoverIntersection = null;
                return;
            }
            let minDistance = Number.MAX_VALUE;
            let closestIndex = -1;
            let closestPoint: Point2D | null = null;
            // Find closest point on each line segment, select the closest overall that actually lies on the line segment
            for (let i = 0; i < (region.regionType === CARTA.RegionType.POLYLINE ? region.controlPoints.length - 1 : region.controlPoints.length); i++) {
                const pointCheck = closestPointOnLine(positionImageSpace, region.controlPoints[i], region.controlPoints[(i + 1) % region.controlPoints.length]);
                if (pointCheck.bounded && pointCheck.distance < minDistance) {
                    minDistance = pointCheck.distance;
                    closestPoint = pointCheck.point;
                    closestIndex = i;
                }
            }

            if (closestIndex >= 0 && minDistance <= NEW_ANCHOR_MAX_DISTANCE) {
                this.hoverIntersection = closestPoint;
                this.hoverIndex = closestIndex;
                const stage = konvaEvent.target?.getStage();
                const container = stage?.container();
                if (container) {
                    container.style.cursor = "crosshair";
                }
            } else {
                this.hoverIntersection = null;
                const stage = konvaEvent.target?.getStage();
                const container = stage?.container();
                if (container) {
                    container.style.cursor = this.previousCursorStyle;
                }
            }
        }
    };

    private handleAnchorMouseEnter = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        const stage = konvaEvent.target?.getStage();
        const container = stage?.container();
        if (container) {
            this.previousCursorStyle = container.style.cursor;
            container.style.cursor = "move";
        }
    };

    private handleAnchorMouseOut = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        const stage = konvaEvent.target?.getStage();
        const container = stage?.container();
        if (container) {
            container.style.cursor = this.previousCursorStyle;
        }
    };

    private handleAnchorClick = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        // Select the specific point for keyboard follow-up edits
        if (konvaEvent.currentTarget) {
            this.selectPointFromAnchorNode(konvaEvent.target);
        }
    };

    @action handleDragStart = () => {
        this.props.frame.regionSet.beginRegionDrag(this.props.region);
        this.hoverIntersection = null;
    };

    @action handleDragEnd = () => {
        this.props.frame.regionSet.endRegionDrag(this.props.region);
    };

    @action handleDrag = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        if (konvaEvent.target) {
            const region = this.props.region;
            const frame = this.props.frame;
            const centerImageSpace = average2D(region.controlPoints);
            const position = adjustPosToUnityStage(konvaEvent.target.position(), this.props.stageRef.current);
            const newPosition = canvasToRegionImagePos(position.x, position.y, frame, this.props.layerWidth, this.props.layerHeight);
            if (newPosition) {
                this.props.frame.regionSet.translateRegionDrag(region, subtract2D(newPosition, centerImageSpace));
            } else {
                const currentCanvasPos = regionImageToCanvasPos(centerImageSpace, frame, this.props.layerWidth, this.props.layerHeight, this.props.stageRef.current);
                if (currentCanvasPos) {
                    konvaEvent.target.position(currentCanvasPos);
                }
            }
        }
    };

    private anchorNode(x: number, y: number, rotation: number = 0, key: number, isRotator: boolean = false, isInteractive: boolean = true): React.ReactNode {
        const selectedPointIndex = isRotator ? this.props.region.rotationPointIndex : key;
        const isSelected = this.props.region.isPointSelectionSupported && this.props.region.selectedPointIndex === selectedPointIndex;
        return (
            <Anchor
                key={key}
                anchor={isRotator ? "rotator" : `anchor-${key}`}
                x={x}
                y={y}
                rotation={rotation}
                isRotator={isRotator}
                isSelected={isSelected}
                interactive={isInteractive}
                opacity={this.props.region.visualOpacity}
                selectionType={this.props.isFocused ? SelectionType.Active : SelectionType.Secondary}
                zoom={getEffectiveZoomLevel(this.props.frame)}
                onMouseEnter={this.handleAnchorMouseEnter}
                onMouseOut={this.handleAnchorMouseOut}
                onDragStart={this.handleAnchorDragStart}
                onDragEnd={this.handleAnchorDragEnd}
                onDragMove={this.handleAnchorDrag}
                onClick={this.handleAnchorClick}
                onDblClick={this.props.region.isRotationSelectableLineLikeRegion ? undefined : this.handleAnchorDoubleClick}
                isLineRegion={this.props.region.isRotationSelectableLineLikeRegion}
            />
        );
    }

    render() {
        const region = this.props.region;
        const frame = this.props.frame;
        const zoom = getEffectiveZoomLevel(frame);
        const rotation = frame.hasSquarePixels ? -region.rotation + 90.0 : (-Math.atan(Math.tan((region.rotation * Math.PI) / 180) * frame.aspectRatio) * 180) / Math.PI;
        const isLineRegion = region.isRotationSelectableLineLikeRegion;

        let controlPoints = region.controlPoints;
        let centerPointCanvasSpace: Point2D;
        let anchorControlPoints: (Point2D | null)[];
        let hasCenter = true;
        let anchors: React.ReactNode[] | null = null;
        let newAnchor: React.ReactNode | null = null;
        let pointArray: Array<number>;
        const imageRatio = AppStore.Instance.imageRatio;
        // trigger re-render when exporting images and changing devicePixelRatio (switching monitor)
        /* eslint-disable-next-line @typescript-eslint/no-unused-vars */
        const pixelRatio = AppStore.Instance.pixelRatio;
        const stageScale = {x: this.props.stageRef.current?.scaleX() ?? zoom.x / imageRatio, y: this.props.stageRef.current?.scaleY() ?? zoom.y / imageRatio};

        if (frame.spatialReference && frame.spatialTransformAST) {
            const centerReferenceImage = average2D(controlPoints);
            const centerCanvasPos = regionImageToCanvasPos(centerReferenceImage, frame, this.props.layerWidth, this.props.layerHeight, this.props.stageRef.current);
            const outline = region.getRegionApproximation(frame.spatialTransformAST).map(point => transformedImageToCanvasPos(point, frame, this.props.layerWidth, this.props.layerHeight, this.props.stageRef.current));
            // The image can show a part of the path without the center, or nothing of the region
            if (!centerCanvasPos && !outline.length) {
                return null;
            }
            hasCenter = !!centerCanvasPos;
            centerPointCanvasSpace = centerCanvasPos ?? outline[0];
            pointArray = outline.flatMap(point => [point.x - centerPointCanvasSpace.x, point.y - centerPointCanvasSpace.y]);
            anchorControlPoints = controlPoints.map(point => regionImageToCanvasPos(point, frame, this.props.layerWidth, this.props.layerHeight, this.props.stageRef.current));
        } else {
            controlPoints = controlPoints.map(p => {
                return transformedImageToCanvasPos(p, frame, this.props.layerWidth, this.props.layerHeight, this.props.stageRef.current);
            });
            anchorControlPoints = controlPoints;
            centerPointCanvasSpace = average2D(controlPoints);

            pointArray = new Array<number>(controlPoints.length * 2);
            for (let i = 0; i < pointArray.length / 2; i++) {
                pointArray[i * 2] = controlPoints[i].x - centerPointCanvasSpace.x;
                pointArray[i * 2 + 1] = controlPoints[i].y - centerPointCanvasSpace.y;
            }
        }

        if (this.props.selected && this.props.listening && !region.isLocked && !AppStore.Instance.activeFrame?.regionSet.isLocked) {
            const lineStart = anchorControlPoints[0];
            const lineEnd = anchorControlPoints[anchorControlPoints.length - 1];
            const hasLineDirection = isLineRegion && anchorControlPoints.length > 1 && !!lineStart && !!lineEnd;
            const lineRotation = hasLineDirection ? getScreenLineRotation(lineStart, lineEnd, stageScale) : rotation;
            const anchorRotation = hasLineDirection ? lineRotation + 90 : rotation;
            // An empty group stands in for an anchor that the image cannot show, because a drag takes the index of a point from its node
            anchors = anchorControlPoints.map((point, index) => (point ? this.anchorNode(point.x, point.y, anchorRotation, index, false, this.props.isFocused) : <Group key={index} />));

            if (isLineRegion && frame.hasSquarePixels && hasCenter) {
                const rotatorAngle = (lineRotation * Math.PI) / 180.0;
                anchors.push(
                    this.anchorNode(
                        centerPointCanvasSpace.x + (ROTATOR_ANCHOR_HEIGHT * Math.sin(rotatorAngle)) / stageScale.x,
                        centerPointCanvasSpace.y - (ROTATOR_ANCHOR_HEIGHT * Math.cos(rotatorAngle)) / stageScale.y,
                        anchorRotation,
                        2,
                        true,
                        this.props.isFocused
                    )
                );
            }
        }

        if (this.props.isFocused && this.hoverIntersection && !region.isLocked && !AppStore.Instance.activeFrame?.regionSet.isLocked) {
            const hoverCanvasPoint = regionImageToCanvasPos(this.hoverIntersection, frame, this.props.layerWidth, this.props.layerHeight, this.props.stageRef.current);
            newAnchor = hoverCanvasPoint && <NonEditableAnchor x={hoverCanvasPoint.x} y={hoverCanvasPoint.y} rotation={rotation} zoom={zoom} />;
        }

        const arrowScales = region.regionType === CARTA.RegionType.ANNVECTOR ? getDirectionalStageScale(pointArray, this.props.stageRef.current) : undefined;

        const commonProps = {
            x: centerPointCanvasSpace.x,
            y: centerPointCanvasSpace.y,
            stroke: region.isSimplePolygon ? region.color : INVALID_POLYGON_COLOR,
            strokeWidth: region.lineWidth,
            opacity: region.visualOpacity,
            dash: [region.dashLength],
            listening: this.props.listening && !region.isLocked,
            onClick: this.handleClick,
            onDblClick: this.handleDoubleClick,
            onContextMenu: this.handleContextMenu,
            onDragStart: this.handleDragStart,
            onDragEnd: this.handleDragEnd,
            onDragMove: this.handleDrag,
            perfectDrawEnabled: false,
            strokeScaleEnabled: false,
            draggable: hasCenter,
            points: pointArray,
            hitStrokeWidth: NEW_ANCHOR_MAX_DISTANCE * 2
        };

        return (
            <Group>
                {region.regionType === CARTA.RegionType.ANNVECTOR ? (
                    <Arrow {...commonProps} fill={region.color} pointerWidth={(region as VectorAnnotationStore).pointerWidth / arrowScales!.across} pointerLength={(region as VectorAnnotationStore).pointerLength / arrowScales!.along} />
                ) : (
                    <Line
                        {...commonProps}
                        closed={!region.isCreating && (region.regionType === CARTA.RegionType.POLYGON || region.regionType === CARTA.RegionType.ANNPOLYGON)}
                        onMouseEnter={this.props.region.regionType === CARTA.RegionType.LINE || this.props.region.regionType === CARTA.RegionType.ANNLINE ? undefined : this.handleStrokeMouseEnter}
                        onMouseLeave={this.props.region.regionType === CARTA.RegionType.LINE || this.props.region.regionType === CARTA.RegionType.ANNLINE ? undefined : this.handleStrokeMouseLeave}
                        onMouseMove={this.props.region.regionType === CARTA.RegionType.LINE || this.props.region.regionType === CARTA.RegionType.ANNLINE ? undefined : this.handleMouseMove}
                    />
                )}
                <Group>
                    {anchors}
                    {newAnchor}
                </Group>
            </Group>
        );
    }
}
