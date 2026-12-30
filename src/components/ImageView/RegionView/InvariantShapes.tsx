import {Group, Shape} from "react-konva";
import {CARTA} from "carta-protobuf";
import type Konva from "konva";

import {SelectionType} from "enums";
import {type Point2D} from "models";
import {AppStore} from "stores";
import {crosshairLines, DEFAULT_CROSSHAIR_GAP, isCrosshair} from "utilities/region/pointShapes";

import {getZoomInvariantCanvasTransform, REGION_HANDLE_NAME} from "./shared";

const SQUARE_ANCHOR_WIDTH = 7;
const CIRCLE_ANCHOR_RADIUS = SQUARE_ANCHOR_WIDTH / Math.sqrt(2);
export const ROTATOR_ANCHOR_HEIGHT = 15;

const CURSOR_CROSS_LENGTH = 10;
const CURSOR_CROSS_THICKNESS_WIDE = 3;
const CURSOR_CROSS_CENTER_SQUARE = 6;
const DEFAULT_POINT_WIDTH = 6;
const POINT_HOVER_DIST = 7;

const ACTIVE_SELECTION_STROKE_COLOR = "#ffffff";
const SECONDARY_SELECTION_STROKE_COLOR = "#8a9ba8";
const SELECTED_ANCHOR_FILL_COLOR = "#007cbb";
const SELECTED_ANCHOR_STROKE_COLOR = "#ffffff";
const ACTIVE_ANCHOR_FILL_COLOR = "white";
const ACTIVE_ANCHOR_STROKE_COLOR = "black";
const SECONDARY_ANCHOR_FILL_COLOR = "#b5b5b5";
const SECONDARY_ANCHOR_STROKE_COLOR = "#8a9ba8";
const INNER_RADIUS_ANCHOR_FILL_COLOR = "#ff3333";
const INNER_RADIUS_ANCHOR_STROKE_COLOR = "#880000";

const ApplyZoomInvariantTransform = (ctx: Konva.Context, shape: Konva.Shape, rotation: number) => {
    const stage = shape.getStage();
    if (!stage) {
        return;
    }

    const {scaleX, scaleY, skew} = getZoomInvariantCanvasTransform(stage, rotation);

    ctx.transform(scaleX, skew, skew, scaleY, 0, 0);
};

const HandlePointShapeDraw = (ctx: Konva.Context, shape: Konva.Shape, width: number, rotation: number, pointShape?: CARTA.PointAnnotationShape) => {
    const stage = shape.getStage();
    if (!stage) {
        return;
    }

    ctx.save();
    ApplyZoomInvariantTransform(ctx, shape, rotation);
    const offset = -width * 0.5;
    const squareSize = width;
    ctx.beginPath();
    switch (pointShape) {
        case CARTA.PointAnnotationShape.CIRCLE:
        case CARTA.PointAnnotationShape.CIRCLE_LINED:
            ctx.arc(0, 0, squareSize / 2, 0, 2 * Math.PI, true);
            ctx.closePath();
            break;
        case CARTA.PointAnnotationShape.DIAMOND:
        case CARTA.PointAnnotationShape.DIAMOND_LINED:
            ctx.moveTo(0, -squareSize / 2);
            ctx.lineTo(squareSize / 2, 0);
            ctx.lineTo(0, squareSize / 2);
            ctx.lineTo(-squareSize / 2, 0);
            ctx.closePath();
            break;
        case CARTA.PointAnnotationShape.CROSS:
            ctx.moveTo(0, -squareSize / 2);
            ctx.lineTo(0, squareSize / 2);
            ctx.moveTo(-squareSize / 2, 0);
            ctx.lineTo(squareSize / 2, 0);
            ctx.closePath();
            break;
        case CARTA.PointAnnotationShape.X:
            ctx.moveTo(-squareSize / 2, -squareSize / 2);
            ctx.lineTo(squareSize / 2, squareSize / 2);
            ctx.moveTo(squareSize / 2, -squareSize / 2);
            ctx.lineTo(-squareSize / 2, squareSize / 2);
            ctx.closePath();
            break;
        default:
            ctx.rect(offset, offset, squareSize, squareSize);
            ctx.closePath();
    }
    ctx.fillStrokeShape(shape);
    ctx.restore();
};

/** The half width of the area around a line of a crosshair where the pointer takes it */
const CROSSHAIR_HIT_DISTANCE = 5;

interface PointProps {
    x: number;
    y: number;
    rotation: number;
    color: string;
    opacity: number;
    selectionOpacity: number;
    selectionType: SelectionType;
    zoom: Point2D;
    listening: boolean;
    onDragStart: (ev) => void;
    onDragEnd: (ev) => void;
    onDragMove: (ev) => void;
    onClick: (ev) => void;
    onDblClick: (ev) => void;
    pointShape?: CARTA.PointAnnotationShape;
    pointWidth?: number;
    /** The space in the middle of a crosshair, in percent of its width */
    pointGap?: number;
    /** Only of a crosshair */
    lineWidth?: number;
}

export const Point = (props: PointProps) => {
    const pointWidth = props.pointWidth && props.pointWidth !== 0 ? props.pointWidth : DEFAULT_POINT_WIDTH;
    const crosshair = props.pointShape !== undefined && isCrosshair(props.pointShape) ? crosshairLines(props.pointShape, pointWidth, props.pointGap ?? DEFAULT_CROSSHAIR_GAP) : undefined;
    // The lines of a crosshair are along the sides of the screen, also in an image that is matched to a rotated one.
    const rotation = crosshair ? 0 : props.rotation;
    const drawInvariant = (ctx: Konva.Context, shape: Konva.Shape, draw: () => void) => {
        ctx.save();
        ApplyZoomInvariantTransform(ctx, shape, rotation);
        ctx.beginPath();
        draw();
        ctx.fillStrokeShape(shape);
        ctx.restore();
    };
    const handlePointDraw = (ctx: Konva.Context, shape: Konva.Shape) => {
        if (crosshair) {
            drawInvariant(ctx, shape, () =>
                crosshair.forEach(({start, end}) => {
                    ctx.moveTo(start.x, start.y);
                    ctx.lineTo(end.x, end.y);
                })
            );
        } else {
            HandlePointShapeDraw(ctx, shape, pointWidth, rotation, props.pointShape);
        }
    };
    // A crosshair is large, so only its lines and its middle take the pointer. Then regions between the lines can still be chosen.
    const handleCrosshairHit = (ctx: Konva.Context, shape: Konva.Shape) => {
        drawInvariant(ctx, shape, () => {
            const distance = CROSSHAIR_HIT_DISTANCE;
            ctx.rect(-distance, -distance, 2 * distance, 2 * distance);
            crosshair?.forEach(({start, end}) => {
                const [x, y] = [Math.min(start.x, end.x), Math.min(start.y, end.y)];
                ctx.rect(x - distance, y - distance, Math.abs(end.x - start.x) + 2 * distance, Math.abs(end.y - start.y) + 2 * distance);
            });
        });
    };

    const handlePointBoundDraw = (ctx: Konva.Context, shape: Konva.Shape) => {
        HandlePointShapeDraw(ctx, shape, POINT_HOVER_DIST + pointWidth, rotation);
    };

    const fill = props.pointShape === CARTA.PointAnnotationShape.BOX || props.pointShape === CARTA.PointAnnotationShape.CIRCLE_LINED || props.pointShape === CARTA.PointAnnotationShape.DIAMOND_LINED ? undefined : props.color;

    return (
        <Group>
            <Shape
                x={props.x}
                y={props.y}
                opacity={props.opacity}
                rotation={rotation}
                fill={fill}
                stroke={props.color}
                strokeWidth={crosshair ? props.lineWidth : undefined}
                strokeScaleEnabled={false}
                sceneFunc={handlePointDraw}
                listening={!crosshair}
            />
            {!AppStore.Instance.activeFrame?.regionSet.isLocked && (
                <Shape
                    name={REGION_HANDLE_NAME}
                    x={props.x}
                    y={props.y}
                    rotation={rotation}
                    sceneFunc={handlePointBoundDraw}
                    hitFunc={crosshair ? handleCrosshairHit : undefined}
                    stroke={props.selectionType === SelectionType.Secondary ? SECONDARY_SELECTION_STROKE_COLOR : ACTIVE_SELECTION_STROKE_COLOR}
                    strokeWidth={1}
                    strokeScaleEnabled={false}
                    opacity={props.selectionOpacity}
                    draggable={true}
                    listening={props.listening}
                    onDragStart={props.onDragStart}
                    onDragEnd={props.onDragEnd}
                    onDragMove={props.onDragMove}
                    onClick={props.onClick}
                    onDblClick={props.onDblClick}
                />
            )}
        </Group>
    );
};

interface AnchorProps {
    anchor: string;
    x: number;
    y: number;
    rotation: number;
    isRotator: boolean;
    isSelected?: boolean;
    interactive: boolean;
    opacity: number;
    selectionType: SelectionType;
    zoom: Point2D;
    onMouseEnter: (ev) => void;
    onMouseOut: (ev) => void;
    onDragStart: (ev) => void;
    onDragEnd: (ev) => void;
    onDragMove: (ev) => void;
    onClick: (ev) => void;
    onDblClick?: (ev) => void;
    isLineRegion?: boolean;
    isInnerRadius?: boolean;
    dragBoundFunc?: (position: Point2D) => Point2D;
}

export const Anchor = (props: AnchorProps) => {
    const handleRectDraw = (ctx, shape) => {
        HandlePointShapeDraw(ctx, shape, SQUARE_ANCHOR_WIDTH, props.rotation);
    };

    const handleCircleDraw = (ctx, shape) => {
        const stage = shape.getStage();
        if (!stage) {
            return;
        }

        ctx.save();
        ApplyZoomInvariantTransform(ctx, shape, props.rotation);
        const radius = CIRCLE_ANCHOR_RADIUS;
        const offsetY = props.isLineRegion ? 0 : -ROTATOR_ANCHOR_HEIGHT;
        ctx.beginPath();
        ctx.arc(0, offsetY, radius, 0, 2 * Math.PI, false);
        ctx.fillStrokeShape(shape);
        ctx.restore();
    };

    // Colors:
    // - Selected point: blue fill, white stroke
    // - Active region anchors: white fill, black stroke
    // - Secondary-selected anchors: gray fill/stroke
    const isSecondary = props.selectionType === SelectionType.Secondary;
    // Secondary anchors use a slightly darker gray fill for visibility
    // The annulus inner-axis anchor is red only on the active region, so secondary selection stays visible
    const isInnerRadiusHighlight = props.isInnerRadius && !props.isSelected && !isSecondary;
    const fillColor = isInnerRadiusHighlight ? INNER_RADIUS_ANCHOR_FILL_COLOR : props.isSelected ? SELECTED_ANCHOR_FILL_COLOR : isSecondary ? SECONDARY_ANCHOR_FILL_COLOR : ACTIVE_ANCHOR_FILL_COLOR;
    const strokeColor = isInnerRadiusHighlight ? INNER_RADIUS_ANCHOR_STROKE_COLOR : props.isSelected ? SELECTED_ANCHOR_STROKE_COLOR : isSecondary ? SECONDARY_ANCHOR_STROKE_COLOR : ACTIVE_ANCHOR_STROKE_COLOR;
    const strokeWidth = props.isSelected ? 2 : 1;

    return (
        <Shape
            x={props.x}
            y={props.y}
            rotation={props.rotation}
            fill={fillColor}
            strokeWidth={strokeWidth}
            stroke={strokeColor}
            strokeScaleEnabled={false}
            opacity={props.opacity}
            draggable={props.interactive}
            dragBoundFunc={props.dragBoundFunc}
            listening={props.interactive}
            key={props.anchor}
            id={props.anchor}
            name={REGION_HANDLE_NAME}
            onMouseEnter={props.onMouseEnter}
            onMouseOut={props.onMouseOut}
            onDragStart={props.onDragStart}
            onDragEnd={props.onDragEnd}
            onDragMove={props.onDragMove}
            onClick={props.onClick}
            onDblClick={props.onDblClick}
            sceneFunc={props.isRotator ? handleCircleDraw : handleRectDraw}
        />
    );
};

interface NonEditableAnchorProps {
    x: number;
    y: number;
    rotation: number;
    zoom: Point2D;
}

export const NonEditableAnchor = (props: NonEditableAnchorProps) => {
    const handleRectDraw = (ctx, shape) => {
        HandlePointShapeDraw(ctx, shape, SQUARE_ANCHOR_WIDTH, props.rotation);
    };

    return <Shape name={REGION_HANDLE_NAME} x={props.x} y={props.y} rotation={props.rotation} fill={"white"} strokeWidth={1} stroke={"black"} strokeScaleEnabled={false} opacity={0.5} listening={false} sceneFunc={handleRectDraw} />;
};

interface CursorMarkerProps {
    x: number;
    y: number;
    rotation: number;
    color: string;
    zoom: Point2D;
}

export const CursorMarker = (props: CursorMarkerProps) => {
    const handleSquareDraw = (ctx, shape) => {
        HandlePointShapeDraw(ctx, shape, CURSOR_CROSS_CENTER_SQUARE, -props.rotation);
    };

    const handleCrossDraw = (ctx, shape) => {
        const stage = shape.getStage();
        if (!stage) {
            return;
        }

        ctx.save();
        ApplyZoomInvariantTransform(ctx, shape, -props.rotation);
        const offset = -CURSOR_CROSS_CENTER_SQUARE * 0.5;
        const crossWidth = CURSOR_CROSS_LENGTH;
        const crossHeight = CURSOR_CROSS_THICKNESS_WIDE;
        ctx.beginPath();
        ctx.rect(-offset, offset / 2, crossWidth, crossHeight);
        ctx.rect(offset - crossWidth, offset / 2, crossWidth, crossHeight);
        ctx.rect(offset / 2, -offset, crossHeight, crossWidth);
        ctx.rect(offset / 2, offset - crossWidth, crossHeight, crossWidth);
        ctx.fillStrokeShape(shape);
        ctx.restore();
    };

    return (
        <Group x={props.x} y={props.y} rotation={-props.rotation}>
            <Shape listening={false} strokeScaleEnabled={false} strokeWidth={1} stroke={"black"} sceneFunc={handleSquareDraw} />
            <Shape listening={false} strokeScaleEnabled={false} fill={props.color} strokeWidth={1} stroke={"black"} sceneFunc={handleCrossDraw} />
        </Group>
    );
};
