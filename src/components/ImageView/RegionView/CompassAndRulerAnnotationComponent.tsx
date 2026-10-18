import React from "react";
import {Arrow, Group, Line, Text} from "react-konva";
import type * as AST from "ast_wrapper";
import type Konva from "konva";
import {observer} from "mobx-react";

import {SelectionType} from "enums";
import {type Point2D} from "models";
import {AppStore} from "stores";
import {type CompassAnnotationStore, type FrameStore, type RegionStore, type RulerAnnotationStore} from "stores/Frame";
import {subtract2D, transformPoint} from "utilities";
import {getTextOffsetForCenter} from "utilities/region/annotationTextPosition";
import {getRulerDistanceText} from "utilities/region/ruler";

import {Anchor} from "./InvariantShapes";
import {
    adjustPosToUnityStage,
    canvasToTransformedImagePos,
    getCanvasPathAtScreenDistance,
    getCompassLabelDefaultOffset,
    getDirectionalStageScale,
    getEffectiveZoomLevel,
    getScreenDistance,
    getZoomInvariantCanvasOffset,
    getZoomInvariantTransform,
    transformedImageToCanvasPos
} from "./shared";

interface CompassRulerAnnotationProps {
    key: number;
    frame: FrameStore;
    region: RegionStore;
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

const NEW_ANCHOR_MAX_DISTANCE = 16;
const AUTOMATIC_LABEL_OFFSETS = new WeakMap<CompassAnnotationStore, {north: Point2D; east: Point2D}>();

/** Returns the width and height of a text drawn with the given font. */
function useTextSize(text: string, fontSize: number, fontFamily: string, fontStyle: string): {width: number; height: number} {
    return React.useMemo(() => {
        const textNode = new Konva.Text({text, fontSize, fontFamily, fontStyle});
        const size = {width: textNode.textWidth, height: textNode.textHeight};
        textNode.destroy();
        return size;
    }, [text, fontSize, fontFamily, fontStyle]);
}

export const CompassAnnotation = observer((props: CompassRulerAnnotationProps) => {
    const shapeRef = React.useRef<Konva.Group>(null);
    const northLabelRef = React.useRef<Konva.Text>(null);
    const eastLabelRef = React.useRef<Konva.Text>(null);
    const frame = props.frame;
    const region = props.region as CompassAnnotationStore;
    const mousePoint = React.useRef({x: 0, y: 0});
    const anchorDragImagePoint = React.useRef<Point2D | null>(null);

    const handleClick = (event: Konva.KonvaEventObject<MouseEvent>) => {
        if (event.evt.button === 0) {
            props.onSelect?.(region, event.evt);
        }
    };

    const handleDoubleClick = (event: Konva.KonvaEventObject<MouseEvent>) => {
        props.onDoubleClick?.(region);
    };

    const handleDragStart = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        if (konvaEvent.target) {
            props.frame.regionSet.beginRegionDrag(props.region);
            mousePoint.current = konvaEvent.currentTarget.position();
        }
    };

    const handleDragEnd = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        props.frame.regionSet.endRegionDrag(props.region);
    };

    const handleDrag = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        if (konvaEvent.target) {
            const oldPosition = adjustPosToUnityStage(mousePoint.current, props.stageRef.current);
            const oldImagePosition = canvasToTransformedImagePos(oldPosition.x, oldPosition.y, frame, props.layerWidth, props.layerHeight);
            const position = adjustPosToUnityStage(konvaEvent.target.position(), props.stageRef.current);
            const imagePosition = canvasToTransformedImagePos(position.x, position.y, frame, props.layerWidth, props.layerHeight);
            const deltaPosition = subtract2D(imagePosition, oldImagePosition);
            props.frame.regionSet.translateRegionDrag(region, deltaPosition);
            mousePoint.current = konvaEvent.target.position();
        }
    };

    const handleAnchorMouseEnter = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        const target = konvaEvent.target;
        const stage = target?.getStage();
        if (stage) {
            if (target.id().includes("origin")) {
                stage.container().style.cursor = "move";
            } else if (target.id().includes("eastTip")) {
                stage.container().style.cursor = "ew-resize";
            } else if (target.id().includes("northTip")) {
                stage.container().style.cursor = "ns-resize";
            }
        }
    };

    const handleAnchorMouseOut = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        const stage = konvaEvent.target?.getStage();
        const container = stage?.container();
        if (container) {
            container.style.cursor = "default";
        }
    };

    const selectPointFromAnchorNode = (node: Konva.Node) => {
        if (node.id() === "northTip" || node.id() === "eastTip") {
            props.region.selectPoint(0);
        }
    };

    const handleAnchorDragStart = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        if (konvaEvent.target) {
            const anchor = konvaEvent.target;
            props.onSelect?.(props.region, konvaEvent.evt);
            if (anchor.id() === "origin") {
                props.frame.regionSet.beginRegionDrag(props.region);
                const anchorPos = adjustPosToUnityStage(anchor.position(), props.stageRef.current);
                let positionImageSpace = canvasToTransformedImagePos(anchorPos.x, anchorPos.y, frame, props.layerWidth, props.layerHeight);
                if (frame.spatialReference && frame.spatialTransformAST) {
                    positionImageSpace = transformPoint(frame.spatialTransformAST, positionImageSpace, true);
                }
                anchorDragImagePoint.current = positionImageSpace;
            } else {
                props.region.beginEditing();
                selectPointFromAnchorNode(anchor);
            }
        }
    };

    const handleAnchorClick = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        props.onSelect?.(props.region, konvaEvent.evt);
        selectPointFromAnchorNode(konvaEvent.target);
    };

    const handleAnchorDrag = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        if (konvaEvent.target) {
            const anchor = konvaEvent.target;
            const anchorPos = anchor.position();
            const offsetPoint = adjustPosToUnityStage(anchorPos, props.stageRef.current);
            let positionImageSpace = canvasToTransformedImagePos(offsetPoint.x, offsetPoint.y, frame, props.layerWidth, props.layerHeight);
            const controlPoint = frame.spatialReference && frame.spatialTransformAST ? transformPoint(frame.spatialTransformAST, region.controlPoints[0], false) : region.controlPoints[0];
            const originPoints = transformedImageToCanvasPos(controlPoint, frame, props.layerWidth, props.layerHeight, props.stageRef.current);
            const distance = getScreenDistance(anchorPos, originPoints, props.stageRef.current);

            if (frame.spatialReference && frame.spatialTransformAST) {
                positionImageSpace = transformPoint(frame.spatialTransformAST, positionImageSpace, true);
            }

            if (anchor.id() === "origin") {
                const previousPosition = anchorDragImagePoint.current;
                if (previousPosition) {
                    props.frame.regionSet.translateRegionDrag(region, subtract2D(positionImageSpace, previousPosition));
                }
                anchorDragImagePoint.current = positionImageSpace;
            } else if (anchor.id() === "northTip" || anchor.id() === "eastTip") {
                region.setLength(distance);
            }
        }
    };

    const handleAnchorDragEnd = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        if (konvaEvent.target?.id() === "origin") {
            props.frame.regionSet.endRegionDrag(props.region);
            anchorDragImagePoint.current = null;
        } else {
            region.endEditing();
        }
    };

    const zoom = getEffectiveZoomLevel(frame);
    const wcsInfo = frame?.isValidWcs ? frame.wcsInfoForTransformation : 0;
    const approxPoints = region.getCompassApproximation(wcsInfo, frame.spatialReference ? true : false, frame.spatialTransformAST || undefined);
    const northApproxPoints = approxPoints.northApproximatePoints;
    const eastApproxPoints = approxPoints.eastApproximatePoints;
    const northPointArray: number[] = [];
    const eastPointArray: number[] = [];
    const controlPoint = frame.spatialReference && frame.spatialTransformAST ? transformPoint(frame.spatialTransformAST, region.controlPoints[0], false) : region.controlPoints[0];
    const originPoints = transformedImageToCanvasPos(controlPoint, frame, props.layerWidth, props.layerHeight, props.stageRef.current);

    const getCompassPointArray = (approxPoints: number[]) => {
        const canvasPoints: Point2D[] = [];

        for (let i = 0; i < approxPoints.length; i += 2) {
            canvasPoints.push(transformedImageToCanvasPos({x: approxPoints[i], y: approxPoints[i + 1]}, frame, props.layerWidth, props.layerHeight, props.stageRef.current));
        }

        return getCanvasPathAtScreenDistance(originPoints, canvasPoints, region.length, props.stageRef.current).flatMap(point => [point.x - mousePoint.current.x, point.y - mousePoint.current.y]);
    };

    if (!frame.isValidWcs) {
        const originX = originPoints.x - mousePoint.current.x;
        const originY = originPoints.y - mousePoint.current.y;

        const northOffset = getZoomInvariantCanvasOffset({x: 0, y: -region.length}, props.stageRef.current);
        const eastOffset = getZoomInvariantCanvasOffset({x: -region.length, y: 0}, props.stageRef.current);
        northPointArray.push(originX, originY, originX + northOffset.x, originY + northOffset.y);
        eastPointArray.push(originX, originY, originX + eastOffset.x, originY + eastOffset.y);
    } else {
        northPointArray.push(...getCompassPointArray(northApproxPoints));
        eastPointArray.push(...getCompassPointArray(eastApproxPoints));
    }

    // Dummy variables for triggering re-render
    /* eslint-disable @typescript-eslint/no-unused-vars */
    const system = AppStore.Instance.overlaySettings.global.explicitSystem;
    const isDarkTheme = AppStore.Instance.isDarkTheme;
    const title = frame.titleCustomText;
    const pixelRatio = AppStore.Instance.pixelRatio;
    /* eslint-enable @typescript-eslint/no-unused-vars */

    const stage = props.stageRef.current;
    const stageScaleX = stage?.scaleX() ?? 1;
    const stageScaleY = stage?.scaleY() ?? 1;
    const updateOffset = () => {
        const origin = adjustPosToUnityStage({x: originPoints.x - mousePoint.current.x, y: originPoints.y - mousePoint.current.y}, stage);
        const previousAutomaticOffsets = AUTOMATIC_LABEL_OFFSETS.get(region);
        const nextAutomaticOffsets = {north: {x: 0, y: 0}, east: {x: 0, y: 0}};
        const getLabelOffset = (points: number[], label: React.RefObject<Konva.Text | null>, fallbackDirection: Point2D, isNorth: boolean): Point2D => {
            const tip = adjustPosToUnityStage({x: points[points.length - 2], y: points[points.length - 1]}, stage);
            let direction = {x: tip.x - origin.x, y: tip.y - origin.y};
            const length = Math.hypot(direction.x, direction.y);
            direction = length ? {x: direction.x / length, y: direction.y / length} : fallbackDirection;
            const labelGap = Math.max(4, region.fontSize * 0.75);
            const center = {x: tip.x + direction.x * labelGap, y: tip.y + direction.y * labelGap};
            const automaticOffset = getTextOffsetForCenter(tip, center, label.current?.textWidth ?? 0, label.current?.textHeight ?? 0);
            const offsetName = isNorth ? "north" : "east";
            const previousAutomaticOffset = previousAutomaticOffsets?.[offsetName];
            const currentOffset = isNorth ? region.northTextOffset : region.eastTextOffset;
            const shouldPreserveInitialOffset = !previousAutomaticOffset && (currentOffset.x !== 0 || currentOffset.y !== 0);
            const userAdjustment = previousAutomaticOffset ? {x: currentOffset.x - previousAutomaticOffset.x, y: currentOffset.y - previousAutomaticOffset.y} : {x: 0, y: 0};
            nextAutomaticOffsets[offsetName] = automaticOffset;
            if (shouldPreserveInitialOffset) return currentOffset;
            return {x: automaticOffset.x + userAdjustment.x, y: automaticOffset.y + userAdjustment.y};
        };

        const northOffset = getLabelOffset(northPointArray, northLabelRef, {x: 0, y: -1}, true);
        const eastOffset = getLabelOffset(eastPointArray, eastLabelRef, {x: -1, y: 0}, false);
        AUTOMATIC_LABEL_OFFSETS.set(region, nextAutomaticOffsets);
        region.setNorthTextOffset(northOffset.x, true, true);
        region.setNorthTextOffset(northOffset.y, false, true);
        region.setEastTextOffset(eastOffset.x, true, true);
        region.setEastTextOffset(eastOffset.y, false, true);
    };

    React.useEffect(() => {
        updateOffset();
    }, [
        northPointArray[northPointArray.length - 2],
        northPointArray[northPointArray.length - 1],
        eastPointArray[eastPointArray.length - 2],
        eastPointArray[eastPointArray.length - 1],
        originPoints.x,
        originPoints.y,
        stageScaleX,
        stageScaleY,
        region.fontSize,
        region.font,
        region.fontStyle,
        region.northLabel,
        region.eastLabel
    ]);

    const northArrowScales = getDirectionalStageScale(northPointArray, props.stageRef.current);
    const eastArrowScales = getDirectionalStageScale(eastPointArray, props.stageRef.current);

    const generateProps = (isNorth: boolean) => {
        const arrowScales = isNorth ? northArrowScales : eastArrowScales;
        return {
            stroke: region.color,
            fill: region.color,
            strokeWidth: region.lineWidth,
            strokeScaleEnabled: false,
            opacity: region.visualOpacity,
            dash: [region.dashLength],
            closed: false,
            perfectDrawEnabled: false,
            points: isNorth ? northPointArray : eastPointArray,
            pointerWidth: region.pointerWidth / arrowScales.across,
            pointerLength: region.pointerLength / arrowScales.along,
            hitStrokeWidth: NEW_ANCHOR_MAX_DISTANCE * 2
        };
    };

    const textCommonProps = {
        stroke: region.color,
        fill: region.color,
        strokeWidth: region.lineWidth,
        strokeScaleEnabled: false,
        opacity: region.visualOpacity,
        fontSize: region.fontSize,
        fontFamily: region.font,
        fontStyle: region.fontStyle,
        ...getZoomInvariantTransform(props.stageRef.current)
    };

    const areAnchorsInteractive = !region.isLocked && !AppStore.Instance.activeFrame?.regionSet.isLocked;
    const anchorOpacity = areAnchorsInteractive ? region.visualOpacity : 0;
    const anchorCommonProps = {
        rotation: 0,
        isRotator: false,
        interactive: areAnchorsInteractive && props.isFocused,
        opacity: anchorOpacity,
        zoom,
        onMouseEnter: handleAnchorMouseEnter,
        onMouseOut: handleAnchorMouseOut,
        onDragStart: handleAnchorDragStart,
        onDragEnd: handleAnchorDragEnd,
        onDragMove: handleAnchorDrag,
        onClick: handleAnchorClick
    };
    const isLengthSelected = region.hasSelectedPoint;

    return (
        <>
            <Group ref={shapeRef} listening={!region.isLocked} draggable onClick={handleClick} onDblClick={handleDoubleClick} onDragStart={handleDragStart} onDragEnd={handleDragEnd} onDragMove={handleDrag}>
                {region.hasEastArrowhead ? <Arrow {...generateProps(false)} /> : <Line {...generateProps(false)} />}
                {region.hasNorthArrowhead ? <Arrow {...generateProps(true)} /> : <Line {...generateProps(true)} />}
                <Text
                    x={northPointArray[northPointArray.length - 2]}
                    y={northPointArray[northPointArray.length - 1]}
                    offsetX={northDefaultOffset.x + region.northTextOffset.x}
                    offsetY={northDefaultOffset.y + region.northTextOffset.y}
                    text={region.northLabel}
                    {...textCommonProps}
                />
                <Text
                    x={eastPointArray[eastPointArray.length - 2]}
                    y={eastPointArray[eastPointArray.length - 1]}
                    offsetX={eastDefaultOffset.x + region.eastTextOffset.x}
                    offsetY={eastDefaultOffset.y + region.eastTextOffset.y}
                    text={region.eastLabel}
                    {...textCommonProps}
                />
            </Group>
            <Group>
                {props.selected && (
                    <>
                        <Anchor anchor={"origin"} x={originPoints.x} y={originPoints.y} selectionType={props.isFocused ? SelectionType.Active : SelectionType.Secondary} {...anchorCommonProps} />
                        <Anchor
                            anchor={"northTip"}
                            x={northPointArray[northPointArray.length - 2] + mousePoint.current.x}
                            y={northPointArray[northPointArray.length - 1] + mousePoint.current.y}
                            isSelected={isLengthSelected}
                            selectionType={props.isFocused ? SelectionType.Active : SelectionType.Secondary}
                            {...anchorCommonProps}
                        />
                        <Anchor
                            anchor={"eastTip"}
                            x={eastPointArray[eastPointArray.length - 2] + mousePoint.current.x}
                            y={eastPointArray[eastPointArray.length - 1] + mousePoint.current.y}
                            isSelected={isLengthSelected}
                            selectionType={props.isFocused ? SelectionType.Active : SelectionType.Secondary}
                            {...anchorCommonProps}
                        />
                    </>
                )}
            </Group>
        </>
    );
});

export const RulerAnnotation = observer((props: CompassRulerAnnotationProps) => {
    const shapeRef = React.useRef<Konva.Group>(null);
    const mousePoint = React.useRef({x: 0, y: 0});
    const distanceTextRef = React.useRef<Konva.Text>(null);
    const xTextRef = React.useRef<Konva.Text>(null);
    const yTextRef = React.useRef<Konva.Text>(null);

    const frame = props.frame;
    const region = props.region as RulerAnnotationStore;

    const handleClick = (event: Konva.KonvaEventObject<MouseEvent>) => {
        if (event.evt.button === 0) {
            props.onSelect?.(region, event.evt);
        }
    };
    const handleDoubleClick = (event: Konva.KonvaEventObject<MouseEvent>) => {
        props.onDoubleClick?.(region);
    };

    const handleDragStart = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        props.frame.regionSet.beginRegionDrag(props.region);
        mousePoint.current = konvaEvent.target.position();
    };

    const handleDragEnd = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        props.frame.regionSet.endRegionDrag(props.region);
    };

    const handleDrag = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        if (konvaEvent.target) {
            const oldPosition = adjustPosToUnityStage(mousePoint.current, props.stageRef.current);
            const oldImagePosition = canvasToTransformedImagePos(oldPosition.x, oldPosition.y, frame, props.layerWidth, props.layerHeight);
            const transformedOldImagePosition = frame.spatialReference && frame.spatialTransform ? frame.spatialTransform.transformCoordinate(oldImagePosition) : oldImagePosition;
            const position = adjustPosToUnityStage(konvaEvent.target.position(), props.stageRef.current);
            const imagePosition = canvasToTransformedImagePos(position.x, position.y, frame, props.layerWidth, props.layerHeight);
            const transformedImagePosition = frame.spatialReference && frame.spatialTransform ? frame.spatialTransform.transformCoordinate(imagePosition) : imagePosition;
            const deltaPosition = subtract2D(transformedImagePosition, transformedOldImagePosition);
            props.frame.regionSet.translateRegionDrag(region, deltaPosition);
            mousePoint.current = konvaEvent.target.position();
        }
    };

    const handleAnchorMouseEnter = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        const target = konvaEvent.target;
        const stage = target?.getStage();
        if (stage) {
            stage.container().style.cursor = "move";
        }
    };

    const handleAnchorMouseOut = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        const stage = konvaEvent.target?.getStage();
        const container = stage?.container();
        if (container) {
            container.style.cursor = "default";
        }
    };

    const selectPointFromAnchorNode = (node: Konva.Node) => {
        const anchorName = node.id();
        if (anchorName === "start") {
            region.selectPoint(0);
        } else if (anchorName === "finish") {
            region.selectPoint(1);
        }
    };

    const handleAnchorDragStart = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        if (konvaEvent.target) {
            props.onSelect?.(props.region);
            region.beginEditing();
            selectPointFromAnchorNode(konvaEvent.target);
        }
    };

    const handleAnchorClick = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        props.onSelect?.(props.region);
        selectPointFromAnchorNode(konvaEvent.target);
    };

    const handleAnchorDrag = (konvaEvent: Konva.KonvaEventObject<MouseEvent>) => {
        if (konvaEvent.target) {
            const anchor = konvaEvent.target;
            const anchorPos = anchor.position();
            const anchorName = anchor.id();
            const offsetPoint = adjustPosToUnityStage(anchorPos, props.stageRef.current);
            let positionImageSpace = canvasToTransformedImagePos(offsetPoint.x, offsetPoint.y, frame, props.layerWidth, props.layerHeight);
            if (frame.spatialReference && frame.spatialTransformAST) {
                positionImageSpace = transformPoint(frame.spatialTransformAST, positionImageSpace, true);
            }

            if (anchorName === "start") {
                region.setControlPoint(0, positionImageSpace);
            } else {
                region.setControlPoint(1, positionImageSpace);
            }
        }
    };

    const handleAnchorDragEnd = () => {
        region.endEditing();
    };

    const getDistanceText = (wcsInfo: AST.FrameSet, start: Point2D, finish: Point2D) => {
        return getRulerDistanceText(wcsInfo, start, finish, region.decimals);
    };

    const zoom = getEffectiveZoomLevel(frame);
    const textTransform = getZoomInvariantTransform(props.stageRef.current);
    const secondaryImagePointStart = frame.spatialReference && frame.spatialTransformAST ? transformPoint(frame.spatialTransformAST, region.controlPoints[0], false) : region.controlPoints[0];
    const secondaryImagePointFinish = frame.spatialReference && frame.spatialTransformAST ? transformPoint(frame.spatialTransformAST, region.controlPoints[1], false) : region.controlPoints[1];
    const canvasPosStart = transformedImageToCanvasPos(secondaryImagePointStart, frame, props.layerWidth, props.layerHeight, props.stageRef.current);
    const canvasPosFinish = transformedImageToCanvasPos(secondaryImagePointFinish, frame, props.layerWidth, props.layerHeight, props.stageRef.current);

    const wcsInfoSelected = frame.isOffsetCoord ? frame.wcsInfoOffset : frame.wcsInfoForTransformation;
    const wcsInfo = (frame?.isValidWcs && AppStore.Instance.overlaySettings.isWcsCoordinates ? wcsInfoSelected : frame.wcsInfo) ?? frame.wcsInfo; // calculate pixel distance for no valid WCS data images
    const approxPoints = region.getCurveApproximation(wcsInfo, frame.spatialTransformAST || undefined);

    const xApproxPoints = approxPoints.xApproximatePoints;
    const yApproxPoints = approxPoints.yApproximatePoints;
    const hypotenuseApproxPoints = approxPoints.hypotenuseApproximatePoints;
    const cornerPoint = approxPoints.corner;
    const xPointArray = Array<number>(xApproxPoints.length);
    const yPointArray = Array<number>(yApproxPoints.length);
    const hypotenusePointArray = Array<number>(hypotenuseApproxPoints.length);

    for (let i = 0; i < xPointArray.length; i += 2) {
        const point = transformedImageToCanvasPos({x: xApproxPoints[i], y: xApproxPoints[i + 1]}, frame, props.layerWidth, props.layerHeight, props.stageRef.current);
        xPointArray[i] = point.x - mousePoint.current.x;
        xPointArray[i + 1] = point.y - mousePoint.current.y;
    }

    for (let i = 0; i < yPointArray.length; i += 2) {
        const point = transformedImageToCanvasPos({x: yApproxPoints[i], y: yApproxPoints[i + 1]}, frame, props.layerWidth, props.layerHeight, props.stageRef.current);
        yPointArray[i] = point.x - mousePoint.current.x;
        yPointArray[i + 1] = point.y - mousePoint.current.y;
    }

    for (let i = 0; i < hypotenusePointArray.length; i += 2) {
        const point = transformedImageToCanvasPos({x: hypotenuseApproxPoints[i], y: hypotenuseApproxPoints[i + 1]}, frame, props.layerWidth, props.layerHeight, props.stageRef.current);
        hypotenusePointArray[i] = point.x - mousePoint.current.x;
        hypotenusePointArray[i + 1] = point.y - mousePoint.current.y;
    }

    let xCenterPoints, xDistanceText, yCenterPoints, yDistanceText;
    if (region.isAuxiliaryTextVisible) {
        const xCenterPointIndex = Math.floor(xPointArray.length / 2) % 2 === 0 ? Math.floor(xPointArray.length / 2) : Math.floor(xPointArray.length / 2) + 1;
        xCenterPoints = {x: xPointArray[xCenterPointIndex], y: xPointArray[xCenterPointIndex + 1]};
        xDistanceText = getDistanceText(wcsInfo, secondaryImagePointStart, cornerPoint);

        const yCenterPointIndex = Math.floor(yPointArray.length / 2) % 2 === 0 ? Math.floor(yPointArray.length / 2) : Math.floor(yPointArray.length / 2) + 1;
        yCenterPoints = {x: yPointArray[yCenterPointIndex], y: yPointArray[yCenterPointIndex + 1]};
        yDistanceText = getDistanceText(wcsInfo, cornerPoint, secondaryImagePointFinish);
    }

    const centerPointIndex = Math.floor(hypotenusePointArray.length / 2) % 2 === 0 ? Math.floor(hypotenusePointArray.length / 2) : Math.floor(hypotenusePointArray.length / 2) + 1;
    const centerPoints = {x: hypotenusePointArray[centerPointIndex], y: hypotenusePointArray[centerPointIndex + 1]};
    const distanceText = getDistanceText(wcsInfo, secondaryImagePointStart, secondaryImagePointFinish);

    // Dummy variables for triggering re-render
    /* eslint-disable @typescript-eslint/no-unused-vars */
    const system = AppStore.Instance.overlaySettings.global.explicitSystem;
    const isDarkTheme = AppStore.Instance.isDarkTheme;
    const title = frame.titleCustomText;
    const pixelRatio = AppStore.Instance.pixelRatio;
    /* eslint-enable @typescript-eslint/no-unused-vars */

    const [textOffsetX, setTextOffsetX] = React.useState(0);
    const [xTextOffsetX, setXTextOffsetX] = React.useState(0);
    const [yTextOffsetX, setYTextOffsetX] = React.useState(0);
    const areAnchorsInteractive = !region.isLocked && !AppStore.Instance.activeFrame?.regionSet.isLocked;
    const anchorOpacity = areAnchorsInteractive ? region.visualOpacity : 0;

    React.useEffect(() => {
        setTextOffsetX(region.textOffset.x + (distanceTextRef?.current?.textWidth ?? 0) / 2);
        if (region.isAuxiliaryTextVisible) {
            setXTextOffsetX(region.xTextOffset.x + (xTextRef?.current?.textWidth ?? 0) / 2);
            setYTextOffsetX(region.yTextOffset.x + (yTextRef?.current?.textWidth ?? 0) / 2);
        }
    }, [region.fontSize, region.decimals, region.textOffset.x, region.isAuxiliaryTextVisible, region.xTextOffset.x, region.yTextOffset.x]);

    return (
        <>
            <Group
                ref={shapeRef}
                listening={!region.isLocked}
                draggable
                onClick={handleClick}
                onDblClick={handleDoubleClick}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                onDragMove={handleDrag}
                hitStrokeWidth={NEW_ANCHOR_MAX_DISTANCE * 2}
            >
                <Line
                    stroke={region.color}
                    fill={region.color}
                    strokeWidth={region.lineWidth}
                    strokeScaleEnabled={false}
                    opacity={region.visualOpacity}
                    dash={[region.dashLength]}
                    closed={false}
                    perfectDrawEnabled={false}
                    lineJoin={"round"}
                    points={[...hypotenusePointArray, yPointArray[0], yPointArray[1]]} //Connect the lines together
                    hitStrokeWidth={NEW_ANCHOR_MAX_DISTANCE * 2}
                />
                <Line
                    stroke={region.color}
                    fill={region.color}
                    strokeWidth={region.lineWidth}
                    strokeScaleEnabled={false}
                    opacity={region.isAuxiliaryLineVisible ? region.visualOpacity : 0}
                    dash={[region.auxiliaryLineDashLength]}
                    closed={false}
                    perfectDrawEnabled={false}
                    lineJoin={"round"}
                    points={[...xPointArray, hypotenusePointArray[0], hypotenusePointArray[1]]} //Connect the lines together
                    hitStrokeWidth={NEW_ANCHOR_MAX_DISTANCE * 2}
                />
                <Line
                    stroke={region.color}
                    fill={region.color}
                    strokeWidth={region.lineWidth}
                    strokeScaleEnabled={false}
                    opacity={region.isAuxiliaryLineVisible ? region.visualOpacity : 0}
                    dash={[region.auxiliaryLineDashLength]}
                    closed={false}
                    perfectDrawEnabled={false}
                    lineJoin={"round"}
                    points={[...yPointArray, xPointArray[0], xPointArray[1]]} //Connect the lines together
                    hitStrokeWidth={NEW_ANCHOR_MAX_DISTANCE * 2}
                />
                <Text
                    ref={distanceTextRef}
                    x={centerPoints.x}
                    y={centerPoints.y}
                    offsetX={textOffsetX}
                    offsetY={region.textOffset.y}
                    text={distanceText}
                    stroke={region.color}
                    fill={region.color}
                    strokeWidth={0.5}
                    strokeScaleEnabled={false}
                    opacity={region.visualOpacity}
                    fontSize={region.fontSize}
                    fontFamily={region.font}
                    fontStyle={region.fontStyle}
                    {...textTransform}
                />
                {region.isAuxiliaryTextVisible && (
                    <>
                        <Text
                            ref={xTextRef}
                            x={xCenterPoints.x}
                            y={xCenterPoints.y}
                            offsetX={xTextOffsetX}
                            offsetY={region.xTextOffset.y}
                            text={xDistanceText}
                            stroke={region.color}
                            fill={region.color}
                            strokeWidth={0.5}
                            strokeScaleEnabled={false}
                            opacity={region.isAuxiliaryTextVisible ? region.visualOpacity : 0}
                            fontSize={region.fontSize}
                            fontFamily={region.font}
                            fontStyle={region.fontStyle}
                            {...textTransform}
                        />
                        <Text
                            ref={yTextRef}
                            x={yCenterPoints.x}
                            y={yCenterPoints.y}
                            offsetX={yTextOffsetX}
                            offsetY={region.yTextOffset.y}
                            text={yDistanceText}
                            stroke={region.color}
                            fill={region.color}
                            strokeWidth={0.5}
                            strokeScaleEnabled={false}
                            opacity={region.isAuxiliaryTextVisible ? region.visualOpacity : 0}
                            fontSize={region.fontSize}
                            fontFamily={region.font}
                            fontStyle={region.fontStyle}
                            {...textTransform}
                        />
                    </>
                )}
                {/* This is an invisible shape in the empty area of the region to facilite clicking and dragging. */}
                {region.isAuxiliaryLineVisible && <Line closed points={[xPointArray[0], xPointArray[1], hypotenusePointArray[0], hypotenusePointArray[1], yPointArray[0], yPointArray[1]]} opacity={0} />}
            </Group>
            <Group>
                {props.selected && (
                    <>
                        <Anchor
                            anchor={"start"}
                            x={canvasPosStart.x}
                            y={canvasPosStart.y}
                            rotation={0}
                            isRotator={false}
                            interactive={areAnchorsInteractive && props.isFocused}
                            opacity={anchorOpacity}
                            onMouseEnter={handleAnchorMouseEnter}
                            onMouseOut={handleAnchorMouseOut}
                            onDragStart={handleAnchorDragStart}
                            onDragEnd={handleAnchorDragEnd}
                            onDragMove={handleAnchorDrag}
                            onClick={handleAnchorClick}
                            isSelected={region.selectedPointIndex === 0}
                            selectionType={props.isFocused ? SelectionType.Active : SelectionType.Secondary}
                            zoom={zoom}
                        />
                        <Anchor
                            anchor={"finish"}
                            x={canvasPosFinish.x}
                            y={canvasPosFinish.y}
                            rotation={0}
                            isRotator={false}
                            interactive={areAnchorsInteractive && props.isFocused}
                            opacity={anchorOpacity}
                            onMouseEnter={handleAnchorMouseEnter}
                            onMouseOut={handleAnchorMouseOut}
                            onDragStart={handleAnchorDragStart}
                            onDragEnd={handleAnchorDragEnd}
                            onDragMove={handleAnchorDrag}
                            onClick={handleAnchorClick}
                            isSelected={region.selectedPointIndex === 1}
                            selectionType={props.isFocused ? SelectionType.Active : SelectionType.Secondary}
                            zoom={zoom}
                        />
                    </>
                )}
            </Group>
        </>
    );
});
