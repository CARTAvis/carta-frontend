import * as React from "react";
import {Ellipse, Group, Line, Rect, Text} from "react-konva";
import {CARTA} from "carta-protobuf";
import type Konva from "konva";
import {action} from "mobx";
import {observer} from "mobx-react";

import {SelectionType} from "enums";
import {type Point2D} from "models";
import {AppStore} from "stores";
import {type FrameStore, type RegionStore, type TextAnnotationStore} from "stores/Frame";
import {
    add2D,
    angle2D,
    getResizedSimpleShapeFromCenter,
    getResizedSimpleShapeFromCorner,
    getSimpleShapeAnchorName,
    getSimpleShapeAnchorPointIndex,
    getSimpleShapeAnchorSizeScale,
    isRectangleRegionType,
    isTextRegionType,
    multiply2D,
    rotate2D,
    scale2D,
    SIMPLE_SHAPE_INNER_RADIUS_POINT_INDEX,
    subtract2D,
    transformPoint,
    usesSimpleShapeBoxSize
} from "utilities";

import {Anchor} from "./InvariantShapes";
import {adjustPosToUnityStage, canvasToTransformedImagePos, getEffectiveZoomLevel, getZoomInvariantCanvasOffset, getZoomInvariantTransform, transformedImageToCanvasPos} from "./shared";

interface SimpleShapeRegionComponentProps {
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

@observer
export class SimpleShapeRegionComponent extends React.Component<SimpleShapeRegionComponentProps> {
    private editAnchor: string;
    private centerCanvasPos: Point2D;
    private editOppositeAnchorPoint: Point2D;
    private editOppositeAnchorCanvasPos: Point2D;
    private editStartCenterPoint: Point2D;
    private previousCursorStyle: string;
    private textRef: any = React.createRef();

    componentDidUpdate() {
        AppStore.Instance.resetImageRatio();
    }

    componentDidMount() {
        if (this.props.region.regionType === CARTA.RegionType.ANNTEXT && this.props.region.size.x === 0 && this.props.region.size.y === 0) {
            this.props.region.setControlPoint(1, {x: (this.textRef.current.textWidth * devicePixelRatio) / this.props.frame.aspectRatio, y: (this.textRef.current.textHeight * devicePixelRatio) / this.props.frame.aspectRatio}, true);
        }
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

    private startEditing = (anchor: string) => {
        this.editAnchor = anchor;

        const region = this.props.region;
        const frame = this.props.frame;
        const zoom = getEffectiveZoomLevel(frame);
        const textScale = {x: AppStore.Instance.imageRatio / zoom.x, y: AppStore.Instance.imageRatio / zoom.y};

        // Find center's canvas space position
        let centerImagePos = region.center;
        if (frame.spatialReference && frame.spatialTransformAST) {
            centerImagePos = transformPoint(frame.spatialTransformAST, centerImagePos, false);
        }
        const centerCanvasPos = transformedImageToCanvasPos(centerImagePos, frame, this.props.layerWidth, this.props.layerHeight, this.props.stageRef.current);
        this.centerCanvasPos = centerCanvasPos;

        let w: number, h: number;
        if (usesSimpleShapeBoxSize(this.props.region.regionType)) {
            w = region.size.x;
            h = region.size.y;
        } else {
            w = region.size.y;
            h = region.size.x;
        }

        this.editStartCenterPoint = {x: region.center.x, y: region.center.y};

        const relativeOppositeAnchorPointUnrotated = {x: 0, y: 0};

        // Ellipse control points are radii, not diameter
        const sizeFactor = usesSimpleShapeBoxSize(this.props.region.regionType) ? 0.5 : 1.0;

        if (this.editAnchor.includes("left")) {
            relativeOppositeAnchorPointUnrotated.x = +w * sizeFactor;
        } else if (this.editAnchor.includes("right")) {
            relativeOppositeAnchorPointUnrotated.x = -w * sizeFactor;
        }

        if (this.editAnchor.includes("top")) {
            relativeOppositeAnchorPointUnrotated.y = -h * sizeFactor;
        } else if (this.editAnchor.includes("bottom")) {
            relativeOppositeAnchorPointUnrotated.y = +h * sizeFactor;
        }

        let relativeOppositeAnchorPoint = rotate2D(relativeOppositeAnchorPointUnrotated, (this.props.region.rotation * Math.PI) / 180.0);
        if (this.props.region.regionType === CARTA.RegionType.ANNTEXT) {
            relativeOppositeAnchorPoint = multiply2D(relativeOppositeAnchorPoint, textScale);
        }
        this.editOppositeAnchorPoint = add2D(this.editStartCenterPoint, relativeOppositeAnchorPoint);

        // Find opposite anchor's canvas space position for corner mode
        let editOppositeAnchorImagePos = this.editOppositeAnchorPoint;
        if (frame.spatialReference && frame.spatialTransformAST) {
            editOppositeAnchorImagePos = transformPoint(frame.spatialTransformAST, editOppositeAnchorImagePos, false);
        }
        const editOppositeAnchorCanvasPos = transformedImageToCanvasPos(editOppositeAnchorImagePos, frame, this.props.layerWidth, this.props.layerHeight, this.props.stageRef.current);
        this.editOppositeAnchorCanvasPos = editOppositeAnchorCanvasPos;

        this.props.region.beginEditing();
    };

    private applyCornerScaling = (region: RegionStore, canvasX: number, canvasY: number, anchor: string) => {
        const frame = this.props.frame;
        const zoom = getEffectiveZoomLevel(frame);
        let newAnchorPoint = canvasToTransformedImagePos(canvasX, canvasY, frame, this.props.layerWidth, this.props.layerHeight);

        if (frame.spatialReference && frame.spatialTransformAST) {
            newAnchorPoint = transformPoint(frame.spatialTransformAST, newAnchorPoint, true);
        }

        const edit = getResizedSimpleShapeFromCorner({
            regionType: region.regionType,
            size: region.size,
            rotation: region.rotation,
            anchor,
            oppositeAnchorPoint: this.editOppositeAnchorPoint,
            newAnchorPoint,
            textScale: {x: AppStore.Instance.imageRatio / zoom.x, y: AppStore.Instance.imageRatio / zoom.y}
        });
        if (region.regionType === CARTA.RegionType.ANNULUS) {
            const ratio = region.size.y > 0 ? region.innerSize.y / region.size.y : 0.5;
            region.setAnnulusGeometry(edit.center, edit.size, ratio);
            return;
        }
        region.setControlPoints([edit.center, edit.size]);
    };

    private applyCenterScaling = (region: RegionStore, canvasX: number, canvasY: number, anchor: string, shouldKeepAspect: boolean) => {
        const frame = this.props.frame;
        const zoom = getEffectiveZoomLevel(frame);
        let newAnchorPoint = canvasToTransformedImagePos(canvasX, canvasY, frame, this.props.layerWidth, this.props.layerHeight);

        if (frame.spatialReference && frame.spatialTransformAST) {
            newAnchorPoint = transformPoint(frame.spatialTransformAST, newAnchorPoint, true);
        }

        region.setSize(
            getResizedSimpleShapeFromCenter({
                regionType: region.regionType,
                center: region.center,
                size: region.size,
                rotation: region.rotation,
                anchor,
                keepAspect: shouldKeepAspect,
                newAnchorPoint,
                textScale: {x: AppStore.Instance.imageRatio / zoom.x, y: AppStore.Instance.imageRatio / zoom.y}
            })
        );
    };

    private applyInnerRadiusScaling = (region: RegionStore, canvasX: number, canvasY: number) => {
        const frame = this.props.frame;
        let newAnchorPoint = canvasToTransformedImagePos(canvasX, canvasY, frame, this.props.layerWidth, this.props.layerHeight);

        if (frame.spatialReference && frame.spatialTransformAST) {
            newAnchorPoint = transformPoint(frame.spatialTransformAST, newAnchorPoint, true);
        }

        const delta = subtract2D(newAnchorPoint, region.center);
        const localDelta = rotate2D(delta, (-region.rotation * Math.PI) / 180.0);
        region.setInnerSize({x: Math.abs(localDelta.y), y: region.innerSize.y}, false, "x");
    };

    private getBoundedInnerRadiusAnchorPosition = (position: Point2D): Point2D => {
        const frame = this.props.frame;
        const region = this.props.region;
        let imagePosition = canvasToTransformedImagePos(position.x, position.y, frame, this.props.layerWidth, this.props.layerHeight);
        if (frame.spatialReference && frame.spatialTransformAST) {
            imagePosition = transformPoint(frame.spatialTransformAST, imagePosition, true);
        }
        const delta = subtract2D(imagePosition, region.center);
        const localDelta = rotate2D(delta, (-region.rotation * Math.PI) / 180.0);
        const boundedY = Math.sign(localDelta.y || 1) * Math.min(Math.abs(localDelta.y), region.size.x);
        let boundedPosition = add2D(region.center, rotate2D({x: 0, y: boundedY}, (region.rotation * Math.PI) / 180.0));
        if (frame.spatialReference && frame.spatialTransformAST) {
            boundedPosition = transformPoint(frame.spatialTransformAST, boundedPosition, false);
        }
        const boundedCanvasPosition = transformedImageToCanvasPos(boundedPosition, frame, this.props.layerWidth, this.props.layerHeight, this.props.stageRef.current);
        return adjustPosToUnityStage(boundedCanvasPosition, this.props.stageRef.current);
    };

    private getInnerRadiusAnchorPosition = (region: RegionStore): Point2D => {
        const frame = this.props.frame;
        let position = add2D(region.center, rotate2D({x: 0, y: region.innerSize.x}, (region.rotation * Math.PI) / 180.0));
        if (frame.spatialReference && frame.spatialTransformAST) {
            position = transformPoint(frame.spatialTransformAST, position, false);
        }
        return transformedImageToCanvasPos(position, frame, this.props.layerWidth, this.props.layerHeight, this.props.stageRef.current);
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

    private static getCursor(anchor: string, rotation: number) {
        let anchorAngle: number;

        switch (anchor) {
            case "rotator":
                return "all-scroll";
            case "top":
            case "bottom":
                anchorAngle = 0;
                break;
            case "left":
            case "right":
                anchorAngle = 90;
                break;
            case "top-left":
            case "bottom-right":
                anchorAngle = 45;
                break;
            default:
                anchorAngle = 135;
        }

        // Add region rotation and round to nearest 45 degrees
        anchorAngle += rotation;
        anchorAngle = Math.round(anchorAngle / 45.0) * 45.0;

        // Clamp between 0 and 135
        while (anchorAngle < 0) {
            anchorAngle += 180;
        }
        while (anchorAngle >= 180) {
            anchorAngle -= 180;
        }

        switch (anchorAngle) {
            case 45:
                return "nwse-resize";
            case 90:
                return "ew-resize";
            case 135:
                return "nesw-resize";
            default:
                return "ns-resize";
        }
    }

    private handleAnchorMouseEnter = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        const target = konvaEvent.target;
        const stage = target?.getStage();
        if (stage) {
            this.previousCursorStyle = stage.container().style.cursor;
            stage.container().style.cursor = SimpleShapeRegionComponent.getCursor(target.id(), this.props.region.rotation);
        }
    };

    private handleAnchorMouseOut = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        const stage = konvaEvent.target?.getStage();
        if (stage) {
            stage.container().style.cursor = this.previousCursorStyle;
        }
    };

    private handleAnchorDragStart = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        if (konvaEvent.target) {
            const node = konvaEvent.target;
            const anchor = node.id();
            this.selectSimpleShapeAnchor(anchor);
            this.startEditing(anchor);
        }
    };

    @action private handleAnchorClick = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        this.selectSimpleShapeAnchor(konvaEvent.target.id());
    };

    @action private selectSimpleShapeAnchor = (anchor: string) => {
        if (!this.props.region.isSimpleShapeRegion && this.props.region.regionType !== CARTA.RegionType.ANNULUS) {
            return;
        }

        const selectedPointIndex = getSimpleShapeAnchorPointIndex(anchor);
        if (selectedPointIndex >= 0) {
            this.props.region.selectPoint(selectedPointIndex);
        }
    };

    private handleAnchorDragEnd = () => {
        this.props.region.endEditing();
    };

    private getDragBoundedAnchorPos = (region: RegionStore, anchorName: string, isCornerMode: boolean): Point2D | undefined => {
        // Handle drag bound of left/right/top/bottom anchors
        const frame = this.props.frame;
        const zoom = getEffectiveZoomLevel(frame);
        if (frame && (anchorName === "left" || anchorName === "right" || anchorName === "top" || anchorName === "bottom")) {
            const width = region.size.x / devicePixelRatio;
            const height = region.size.y / devicePixelRatio;
            const size = usesSimpleShapeBoxSize(region.regionType) ? {x: width * frame.aspectRatio, y: height} : {x: height * frame.aspectRatio, y: width};
            let delta: Point2D;
            if (anchorName === "left") {
                delta = {x: -size.x, y: 0};
            } else if (anchorName === "right") {
                delta = {x: size.x, y: 0};
            } else if (anchorName === "top") {
                delta = {x: 0, y: -size.y};
            } else {
                delta = {x: 0, y: size.y};
            }
            let offset = rotate2D(scale2D(delta, getSimpleShapeAnchorSizeScale(region.regionType)), (-region.rotation * Math.PI) / 180.0);
            if (isTextRegionType(region.regionType)) {
                offset = multiply2D(offset, {x: AppStore.Instance.imageRatio / zoom.x, y: AppStore.Instance.imageRatio / zoom.y});
            }
            return isCornerMode ? add2D(this.editOppositeAnchorCanvasPos, scale2D(offset, 2)) : add2D(this.centerCanvasPos, offset);
        }
        return undefined;
    };

    private getDragBoundedDiagonalAnchorPos = (region: RegionStore, anchorName: string): Point2D | undefined => {
        // Handle keep-aspect drag bound of diagonal anchors
        const frame = this.props.frame;
        const zoom = getEffectiveZoomLevel(frame);
        if (frame && (anchorName === "top-left" || anchorName === "bottom-left" || anchorName === "top-right" || anchorName === "bottom-right")) {
            const size = {x: region.size.x / devicePixelRatio, y: region.size.y / devicePixelRatio};
            let offset = rotate2D(scale2D(size, getSimpleShapeAnchorSizeScale(region.regionType)), (region.rotation * Math.PI) / 180.0);
            if (isTextRegionType(region.regionType)) {
                offset = multiply2D(offset, {x: AppStore.Instance.imageRatio / zoom.x, y: AppStore.Instance.imageRatio / zoom.y});
            }
            if (anchorName === "top-left") {
                return add2D(this.centerCanvasPos, {x: -offset.x * frame.aspectRatio, y: -offset.y});
            } else if (anchorName === "bottom-left") {
                return add2D(this.centerCanvasPos, {x: -offset.x * frame.aspectRatio, y: offset.y});
            } else if (anchorName === "top-right") {
                return add2D(this.centerCanvasPos, {x: offset.x * frame.aspectRatio, y: -offset.y});
            } else {
                return add2D(this.centerCanvasPos, {x: offset.x * frame.aspectRatio, y: offset.y});
            }
        }
        return undefined;
    };

    @action private handleAnchorDrag = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        if (konvaEvent.currentTarget) {
            const frame = this.props.frame;
            const region = this.props.region;
            const evt = konvaEvent.evt;
            const anchor = konvaEvent.target;
            const anchorName = anchor.id();
            const anchorPos = anchor.position();
            const offsetPoint = adjustPosToUnityStage(anchorPos, this.props.stageRef.current);
            if (anchorName.includes("rotator")) {
                // Calculate rotation from anchor position
                let newAnchorPoint = canvasToTransformedImagePos(offsetPoint.x, offsetPoint.y, frame, this.props.layerWidth, this.props.layerHeight);
                if (frame.spatialReference && frame.spatialTransformAST) {
                    newAnchorPoint = transformPoint(frame.spatialTransformAST, newAnchorPoint, true);
                }
                const delta = subtract2D(newAnchorPoint, region.center);
                const topAnchorPosition = rotate2D({x: 0, y: 1}, (region.rotation * Math.PI) / 180.0);
                const angle = (180.0 / Math.PI) * angle2D(topAnchorPosition, delta);
                region.setRotation(region.rotation + angle);
            } else if (anchorName === "inner-radius") {
                this.applyInnerRadiusScaling(region, offsetPoint.x, offsetPoint.y);
                anchor.position(this.getInnerRadiusAnchorPosition(region));
            } else {
                const isKeepAspectMode = evt.shiftKey;
                const isCtrlPressed = evt.ctrlKey || evt.metaKey;
                const isRegionCornerMode = (this.props.isRegionCornerMode && !isCtrlPressed) || (!this.props.isRegionCornerMode && isCtrlPressed);
                if (isRegionCornerMode) {
                    this.applyCornerScaling(region, offsetPoint.x, offsetPoint.y, anchorName);
                } else {
                    this.applyCenterScaling(region, offsetPoint.x, offsetPoint.y, anchorName, isKeepAspectMode);
                }

                if (anchorName === "left" || anchorName === "right" || anchorName === "top" || anchorName === "bottom") {
                    const dragBoundedPos = this.getDragBoundedAnchorPos(region, anchorName, isRegionCornerMode);
                    if (dragBoundedPos) {
                        anchor.position(dragBoundedPos);
                    }
                }

                if (isKeepAspectMode && (anchorName === "top-left" || anchorName === "bottom-left" || anchorName === "top-right" || anchorName === "bottom-right")) {
                    const dragBoundedPos = this.getDragBoundedDiagonalAnchorPos(region, anchorName);
                    if (dragBoundedPos) {
                        anchor.position(dragBoundedPos);
                    }
                }
            }
        }
    };

    private genAnchors = (isInteractive: boolean): React.ReactNode[] => {
        const region = this.props.region;
        const frame = this.props.frame;
        const zoom = getEffectiveZoomLevel(frame);

        const isText = isTextRegionType(region.regionType);
        const textRotation = frame.spatialReference && frame.spatialTransform ? (-frame.spatialTransform.rotation * 180) / Math.PI - region.rotation : -region.rotation;

        // Ellipse has swapped axes
        let offset: Point2D;
        if (isRectangleRegionType(region.regionType)) {
            offset = {x: region.size.x / 2, y: region.size.y / 2};
        } else if (isText) {
            offset = {x: ((region.size.x / devicePixelRatio) * frame.aspectRatio) / 2, y: region.size.y / devicePixelRatio / 2};
        } else {
            offset = {x: region.size.y, y: region.size.x};
        }
        const anchorConfigs = [
            {anchor: "top", offset: {x: 0, y: offset.y}},
            {anchor: "bottom", offset: {x: 0, y: -offset.y}},
            {anchor: "left", offset: {x: -offset.x, y: 0}},
            {anchor: "right", offset: {x: offset.x, y: 0}},
            {anchor: "top-left", offset: {x: -offset.x, y: offset.y}},
            {anchor: "bottom-left", offset: {x: -offset.x, y: -offset.y}},
            {anchor: "top-right", offset: {x: offset.x, y: offset.y}},
            {anchor: "bottom-right", offset: {x: offset.x, y: -offset.y}}
        ];

        if (frame.hasSquarePixels) {
            anchorConfigs.push({anchor: "rotator", offset: {x: 0, y: offset.y}});
        }

        if (region.regionType === CARTA.RegionType.ANNULUS) {
            anchorConfigs.push({anchor: "inner-radius", offset: {x: 0, y: region.innerSize.x}});
        }

        return anchorConfigs.map(config => {
            const centerReferenceImage = region.center;
            const transformedCenter = frame.spatialReference && isText && frame.spatialTransformAST ? transformPoint(frame.spatialTransformAST, centerReferenceImage, false) : centerReferenceImage;
            let posCanvas: Point2D;

            if (isText) {
                const centerCanvas = transformedImageToCanvasPos(transformedCenter, frame, this.props.layerWidth, this.props.layerHeight, this.props.stageRef.current);
                const canvasOffset = getZoomInvariantCanvasOffset({x: config.offset.x, y: -config.offset.y}, this.props.stageRef.current, textRotation);
                posCanvas = add2D(centerCanvas, canvasOffset);
            } else {
                let posImage = add2D(transformedCenter, rotate2D(config.offset, (region.rotation * Math.PI) / 180));

                if (frame.spatialReference && frame.spatialTransformAST) {
                    posImage = transformPoint(frame.spatialTransformAST, posImage, false);
                }
                posCanvas = transformedImageToCanvasPos(posImage, frame, this.props.layerWidth, this.props.layerHeight, this.props.stageRef.current);
            }

            const isSelectedSimpleShapeAnchor =
                region.hasSelectedPoint && (config.anchor === getSimpleShapeAnchorName(region.selectedPointIndex) || (config.anchor === "inner-radius" && region.selectedPointIndex === SIMPLE_SHAPE_INNER_RADIUS_POINT_INDEX));
            return (
                <Anchor
                    key={config.anchor}
                    anchor={config.anchor}
                    x={posCanvas.x}
                    y={posCanvas.y}
                    rotation={isText ? textRotation : -region.rotation}
                    isRotator={config.anchor === "rotator"}
                    isSelected={isSelectedSimpleShapeAnchor}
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
                    isInnerRadius={config.anchor === "inner-radius"}
                    dragBoundFunc={config.anchor === "inner-radius" ? this.getBoundedInnerRadiusAnchorPosition : undefined}
                />
            );
        });
    };

    private getTextProps = (region: TextAnnotationStore, centerPixelSpace: Point2D) => {
        const frame = this.props.frame;
        const rotation = frame.spatialReference && frame.spatialTransform ? (-frame.spatialTransform.rotation * 180) / Math.PI - region.rotation : -region.rotation;
        const zoomInvariantTransform = getZoomInvariantTransform(this.props.stageRef.current, rotation);
        let align: string;
        let verticalAlign: string;

        switch (region.position) {
            case CARTA.TextAnnotationPosition.UPPER_LEFT:
                align = "left";
                verticalAlign = "top";
                break;
            case CARTA.TextAnnotationPosition.UPPER_RIGHT:
                align = "right";
                verticalAlign = "top";
                break;
            case CARTA.TextAnnotationPosition.LOWER_LEFT:
                align = "left";
                verticalAlign = "bottom";
                break;
            case CARTA.TextAnnotationPosition.LOWER_RIGHT:
                align = "right";
                verticalAlign = "bottom";
                break;
            case CARTA.TextAnnotationPosition.TOP:
                align = "center";
                verticalAlign = "top";
                break;
            case CARTA.TextAnnotationPosition.BOTTOM:
                align = "center";
                verticalAlign = "bottom";
                break;
            case CARTA.TextAnnotationPosition.LEFT:
                align = "left";
                verticalAlign = "middle";
                break;
            case CARTA.TextAnnotationPosition.RIGHT:
                align = "right";
                verticalAlign = "middle";
                break;
            case CARTA.TextAnnotationPosition.CENTER:
                align = "center";
                verticalAlign = "middle";
                break;
        }

        return {
            rotation,
            x: centerPixelSpace.x,
            y: centerPixelSpace.y,
            stroke: region.color,
            opacity: region.visualOpacity,
            dash: [region.dashLength],
            draggable: true,
            listening: this.props.listening && !region.isLocked,
            onDragStart: this.handleDragStart,
            onDragEnd: this.handleDragEnd,
            onDragMove: this.handleDrag,
            onClick: this.handleClick,
            onDblClick: this.handleDoubleClick,
            onContextMenu: this.handleContextMenu,
            perfectDrawEnabled: false,
            strokeScaleEnabled: false,
            strokeWidth: region.lineWidth,
            width: (region.size.x / devicePixelRatio) * frame.aspectRatio || undefined,
            height: region.size.y / devicePixelRatio || undefined,
            offsetX: ((region.size.x / devicePixelRatio) * frame.aspectRatio) / 2.0,
            offsetY: region.size.y / devicePixelRatio / 2.0,
            scaleX: zoomInvariantTransform.scaleX,
            scaleY: zoomInvariantTransform.scaleY,
            skewX: zoomInvariantTransform.skewX,
            skewY: zoomInvariantTransform.skewY,
            align,
            verticalAlign,
            text: region.text,
            fill: region.color,
            fontSize: region.fontSize,
            fontFamily: region.font,
            fontStyle: region.fontStyle,
            hitStrokeWidth: 5
        };
    };

    public render() {
        const region = this.props.region as TextAnnotationStore; // set as TextAnnotationStore because it has all the attributes of rectangles
        const frame = this.props.frame;

        let shapeNode: React.ReactNode;
        const centerReferenceImage = region.center;

        // trigger re-render when exporting images and changing devicePixelRatio (switching monitor)
        /* eslint-disable @typescript-eslint/no-unused-vars */
        const pixelRatio = AppStore.Instance.pixelRatio;
        const zoom = getEffectiveZoomLevel(frame);
        /* eslint-enable @typescript-eslint/no-unused-vars */

        if (frame.spatialReference && frame.spatialTransformAST) {
            const centerSecondaryImage = transformPoint(frame.spatialTransformAST, centerReferenceImage, false);
            const centerPixelSpace = transformedImageToCanvasPos(centerSecondaryImage, frame, this.props.layerWidth, this.props.layerHeight, this.props.stageRef.current);
            if (region.regionType === CARTA.RegionType.ANNTEXT) {
                shapeNode = <Text {...this.getTextProps(region, centerPixelSpace)} />;
            } else if (region.regionType === CARTA.RegionType.ANNULUS) {
                const approx = region.getAnnulusApproximation(frame.spatialTransformAST);
                const makePointArray = (pts: Point2D[]) => {
                    const arr = new Array<number>(pts.length * 2);
                    for (let i = 0; i < pts.length; i++) {
                        const approxPointPixelSpace = transformedImageToCanvasPos(pts[i], frame, this.props.layerWidth, this.props.layerHeight, this.props.stageRef.current);
                        arr[i * 2] = approxPointPixelSpace.x - centerPixelSpace.x;
                        arr[i * 2 + 1] = approxPointPixelSpace.y - centerPixelSpace.y;
                    }
                    return arr;
                };
                const outerPoints = makePointArray(approx.outer);
                const innerPoints = makePointArray(approx.inner);
                const lineProps = {
                    x: centerPixelSpace.x,
                    y: centerPixelSpace.y,
                    stroke: region.color,
                    strokeWidth: region.lineWidth,
                    strokeScaleEnabled: false,
                    opacity: region.visualOpacity,
                    dash: [region.dashLength],
                    closed: true,
                    listening: this.props.listening && !region.isLocked,
                    onClick: this.handleClick,
                    onDblClick: this.handleDoubleClick,
                    onContextMenu: this.handleContextMenu,
                    onDragStart: this.handleDragStart,
                    onDragEnd: this.handleDragEnd,
                    onDragMove: this.handleDrag,
                    perfectDrawEnabled: false,
                    lineJoin: "round" as const,
                    draggable: true
                };
                shapeNode = (
                    <>
                        <Line {...lineProps} points={outerPoints} />
                        <Line {...lineProps} points={innerPoints} />
                    </>
                );
            } else {
                const pointsSecondaryImage = region.getRegionApproximation(frame.spatialTransformAST);
                const N = (pointsSecondaryImage as Point2D[]).length;
                const pointArray = new Array<number>(N * 2);
                for (let i = 0; i < N; i++) {
                    const approxPointPixelSpace = transformedImageToCanvasPos(pointsSecondaryImage[i], frame, this.props.layerWidth, this.props.layerHeight, this.props.stageRef.current);
                    pointArray[i * 2] = approxPointPixelSpace.x - centerPixelSpace.x;
                    pointArray[i * 2 + 1] = approxPointPixelSpace.y - centerPixelSpace.y;
                }

                shapeNode = (
                    <Line
                        x={centerPixelSpace.x}
                        y={centerPixelSpace.y}
                        stroke={region.color}
                        strokeWidth={region.lineWidth}
                        strokeScaleEnabled={false}
                        opacity={region.visualOpacity}
                        dash={[region.dashLength]}
                        closed={true}
                        listening={this.props.listening && !region.isLocked}
                        onClick={this.handleClick}
                        onDblClick={this.handleDoubleClick}
                        onContextMenu={this.handleContextMenu}
                        onDragStart={this.handleDragStart}
                        onDragEnd={this.handleDragEnd}
                        onDragMove={this.handleDrag}
                        perfectDrawEnabled={false}
                        lineJoin={"round"}
                        draggable={true}
                        points={pointArray}
                    />
                );
            }
        } else {
            const width = region.size.x / devicePixelRatio;
            const height = region.size.y / devicePixelRatio;
            const rotation = region.rotation;

            const centerPixelSpace = transformedImageToCanvasPos(centerReferenceImage, frame, this.props.layerWidth, this.props.layerHeight, this.props.stageRef.current);

            // Adjusts the dash length to force the total number of dashes around the bounding box perimeter to 50
            // TODO: Is this needed anywhere?
            // const borderDash = [(width + height) * 4 / 100.0];

            const commonProps = {
                rotation: -rotation,
                x: centerPixelSpace.x,
                y: centerPixelSpace.y,
                stroke: region.color,
                strokeWidth: region.lineWidth,
                opacity: region.visualOpacity,
                dash: [region.dashLength],
                draggable: true,
                listening: this.props.listening && !region.isLocked,
                onDragStart: this.handleDragStart,
                onDragEnd: this.handleDragEnd,
                onDragMove: this.handleDrag,
                onClick: this.handleClick,
                onDblClick: this.handleDoubleClick,
                onContextMenu: this.handleContextMenu,
                perfectDrawEnabled: false,
                strokeScaleEnabled: false
            };

            if (region.regionType === CARTA.RegionType.RECTANGLE || region.regionType === CARTA.RegionType.ANNRECTANGLE) {
                shapeNode = <Rect {...commonProps} width={width * frame.aspectRatio} height={height} offsetX={(width * frame.aspectRatio) / 2.0} offsetY={height / 2.0} />;
            } else if (region.regionType === CARTA.RegionType.ANNTEXT) {
                shapeNode = <Text ref={this.textRef} {...this.getTextProps(region, centerPixelSpace)} />;
            } else if (region.regionType === CARTA.RegionType.ANNULUS) {
                const innerWidth = region.innerSize.x / devicePixelRatio;
                const innerHeight = region.innerSize.y / devicePixelRatio;
                shapeNode = (
                    <Group
                        x={centerPixelSpace.x}
                        y={centerPixelSpace.y}
                        scaleX={frame.aspectRatio}
                        draggable={commonProps.draggable}
                        listening={commonProps.listening}
                        onDragStart={commonProps.onDragStart}
                        onDragEnd={commonProps.onDragEnd}
                        onDragMove={commonProps.onDragMove}
                        onClick={commonProps.onClick}
                        onDblClick={commonProps.onDblClick}
                        onContextMenu={commonProps.onContextMenu}
                        perfectDrawEnabled={commonProps.perfectDrawEnabled}
                    >
                        <Group rotation={-rotation}>
                            <Ellipse x={0} y={0} radiusY={width} radiusX={height} stroke={region.color} strokeWidth={region.lineWidth} opacity={region.visualOpacity} dash={[region.dashLength]} strokeScaleEnabled={false} />
                            <Ellipse x={0} y={0} radiusY={innerWidth} radiusX={innerHeight} stroke={region.color} strokeWidth={region.lineWidth} opacity={region.visualOpacity} dash={[region.dashLength]} strokeScaleEnabled={false} />
                        </Group>
                    </Group>
                );
            } else {
                shapeNode = <Ellipse {...commonProps} radiusY={width} radiusX={height * frame.aspectRatio} />;
            }
        }

        return (
            <Group>
                {shapeNode}
                {this.props.selected && this.props.listening && !region.isLocked && !AppStore.Instance.activeFrame?.regionSet.isLocked ? this.genAnchors(this.props.isFocused) : null}
            </Group>
        );
    }
}
