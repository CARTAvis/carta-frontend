import {CatalogOverlayShape} from "enums";
import {type Point2D} from "models";

import {createSvgElement, svgGroupFromLayer} from "./svgExport";
import {createCircleMarker, createCrossMarker, createDiamondMarker, createRectMarker} from "./svgMarkerPrimitives";

const SIN_60 = Math.sin(Math.PI / 3);

export interface CatalogPointStyle {
    size?: number;
    minorSize?: number;
    color?: string;
    /** Rotation in degrees, matching the catalog WebGL shader. */
    rotation?: number;
    lineWidth?: number;
    highlightColor?: string;
    featherWidth?: number;
    /** Whether the size is in image pixels. It changes the feather width of ellipses. */
    isImagePixelSize?: boolean;
}

/** Matches the catalog vertex shader's area-to-dimension conversion. */
export function getCatalogSizeFromArea(area: number, shape: CatalogOverlayShape, minorSize = -1): number {
    switch (shape) {
        case CatalogOverlayShape.CIRCLE_FILLED:
        case CatalogOverlayShape.CIRCLE_LINED:
            return 2 * Math.sqrt(area / Math.PI);
        case CatalogOverlayShape.ELLIPSE_LINED:
            return 2 * Math.sqrt(Math.max(area, minorSize) / Math.PI);
        case CatalogOverlayShape.HEXAGON_LINED:
        case CatalogOverlayShape.HEXAGON_LINED_2:
            return 2 * Math.sqrt((2 * area) / (3 * Math.sqrt(3))) * Math.sin(Math.PI / 3);
        case CatalogOverlayShape.TRIANGLE_LINED_UP:
        case CatalogOverlayShape.TRIANGLE_LINED_DOWN:
            return Math.sqrt((4 * area) / Math.sqrt(3));
        default:
            return Math.sqrt(area);
    }
}

/** Image-pixel area values are tuned and zoomed before the shader takes their square root. */
export function getCatalogSizeTuning(shape: CatalogOverlayShape): number {
    switch (shape) {
        case CatalogOverlayShape.BOX_LINED:
        case CatalogOverlayShape.X_FILLED:
        case CatalogOverlayShape.X_LINED:
            return Math.SQRT2;
        case CatalogOverlayShape.TRIANGLE_LINED_UP:
        case CatalogOverlayShape.TRIANGLE_LINED_DOWN:
            return 1 / Math.sin(Math.PI / 3);
        case CatalogOverlayShape.ELLIPSE_LINED:
            return 2;
        default:
            return 1;
    }
}

/** Correct SVG geometry whose visible bounds shrink after the shader's 45-degree sampling rotation. */
export function getCatalogShapeSize(size: number, shape: CatalogOverlayShape): number {
    return shape === CatalogOverlayShape.BOX_LINED || shape === CatalogOverlayShape.X_FILLED ? size / Math.SQRT2 : size;
}

export function isCatalogPointVisible(point: Point2D, style: CatalogPointStyle, width: number, height: number, featherWidth: number): boolean {
    const size = style.size ?? 0;
    if (!isFinite(point.x) || !isFinite(point.y) || !isFinite(size) || size <= 0) return false;
    // A bounding circle covers axis flips and orientation; retain all edge-crossing strokes.
    const radius = Math.hypot(size, style.minorSize ?? size) / 2 + 4 * (style.lineWidth ?? 1) + featherWidth;
    return point.x + radius >= 0 && point.x - radius <= width && point.y + radius >= 0 && point.y - radius <= height;
}

/**
 * Converts catalog overlay data to SVG elements.
 * Catalog positions are pairs (x, y) in canvas pixel space.
 */
export function renderCatalogToSvg(
    positionArrays: Map<number, ArrayLike<number>>,
    shapes: Map<number, string | CatalogOverlayShape>,
    sizes: Map<number, number>,
    colors: Map<number, string>,
    offsetX: number,
    offsetY: number,
    styles?: Map<number, CatalogPointStyle[]>
): SVGGElement {
    const group = svgGroupFromLayer("catalog-overlay");
    const selectedElements: SVGElement[] = [];
    if (offsetX !== 0 || offsetY !== 0) {
        group.setAttribute("transform", `translate(${offsetX},${offsetY})`);
    }

    positionArrays.forEach((positions, fileId) => {
        const shape = shapes.get(fileId) ?? CatalogOverlayShape.CIRCLE_FILLED;
        const size = sizes.get(fileId) ?? 5;
        const color = colors.get(fileId) ?? "#21a5af";

        const shapeName = typeof shape === "number" ? CatalogOverlayShape[shape] : shape;
        const isLinedCircle = shapeName === "CIRCLE_LINED" || shapeName === "CircleLined";
        const isFilledCircle = shapeName === "CIRCLE_FILLED" || shapeName === "CircleFilled";

        const numPoints = Math.floor(positions.length / 2);
        for (let i = 0; i < numPoints; i++) {
            const x = positions[i * 2];
            const y = positions[i * 2 + 1];

            if (!isFinite(x) || !isFinite(y)) {
                continue;
            }

            const style = styles?.get(fileId)?.[i];
            if (style?.highlightColor && (isLinedCircle || isFilledCircle)) {
                selectedElements.push(...createSelectedCircle(x, y, style, size, color, isLinedCircle));
                continue;
            }
            const element = renderCatalogShape(x, y, style?.size ?? size, style?.color ?? color, shape, style?.minorSize, style?.rotation, style?.lineWidth, style?.featherWidth, style?.isImagePixelSize);
            if (element && !style?.highlightColor) {
                group.appendChild(element);
            }
            if (style?.highlightColor) {
                const outline = createCatalogSelectionOutline(x, y, style, shape, size);
                if (outline && element) {
                    selectedElements.push(outline, element);
                }
            }
        }
    });

    // Keep each selected outline and its source glyph together in foreground order.
    selectedElements.forEach(element => group.appendChild(element));
    return group;
}

function createSelectedCircle(x: number, y: number, style: CatalogPointStyle, size: number, color: string, isLined: boolean): SVGElement[] {
    const radius = (style.size ?? size) / 2;
    const thickness = style.lineWidth ?? 1;
    const feather = style.featherWidth ?? 0;
    // The shader chooses the highlight outside rMin + half a line thickness.
    // The feathered inner and outer edges reach half opacity two feather widths inward.
    const outerRadius = Math.max(0, radius - 2 * feather);
    const splitRadius = Math.min(outerRadius, Math.max(0, radius - 1.5 * thickness));
    const innerRadius = isLined ? Math.min(splitRadius, Math.max(0, radius - 2 * thickness - 2 * feather)) : 0;
    const elements: SVGElement[] = [];
    if (outerRadius > splitRadius) {
        const highlight = createCircleMarker({x, y}, (outerRadius + splitRadius) / 2, "none", style.highlightColor!, outerRadius - splitRadius);
        highlight.setAttribute("data-selection-highlight", "true");
        elements.push(highlight);
    }
    if (splitRadius > innerRadius) {
        const fill = style.color ?? color;
        elements.push(innerRadius === 0 ? createCircleMarker({x, y}, splitRadius, fill, "none", 0) : createCircleMarker({x, y}, (splitRadius + innerRadius) / 2, "none", fill, splitRadius - innerRadius));
    }
    return elements;
}

function createCatalogSelectionOutline(x: number, y: number, style: CatalogPointStyle, shape: string | CatalogOverlayShape, fallbackSize: number): SVGElement | null {
    if (!style.highlightColor) return null;
    const lineWidth = style.lineWidth ?? 1;
    const outline = renderCatalogShape(x, y, style.size ?? fallbackSize, style.highlightColor, shape, style.minorSize, style.rotation, lineWidth, style.featherWidth, style.isImagePixelSize);
    if (!outline) return null;
    outline.setAttribute("fill", "none");
    outline.setAttribute("stroke", style.highlightColor);
    outline.setAttribute("stroke-width", `${lineWidth * 2}`);
    outline.setAttribute("data-selection-highlight", "true");
    return outline;
}

function createRotatedElement(element: SVGElement, x: number, y: number, rotation: number): SVGElement {
    // Catalog orientations are degrees in the WebGL image-space (y-up) convention.
    // SVG uses a y-down coordinate system, so invert the angle when rendering it.
    if (rotation) {
        const transform = element.getAttribute("transform");
        element.setAttribute("transform", `${transform ? `${transform} ` : ""}rotate(${-rotation},${x},${y})`);
    }
    return element;
}

function flipCatalogAxes(element: SVGElement, x: number, y: number): SVGElement {
    const transform = element.getAttribute("transform");
    const axisFlip = `rotate(90,${x},${y})`;
    element.setAttribute("transform", transform ? `${axisFlip} ${transform}` : axisFlip);
    return element;
}

function renderCatalogShape(x: number, y: number, size: number, color: string, shape: string | CatalogOverlayShape, minorSize?: number, rotation = 0, lineWidth = 1, featherWidth = 0, isImagePixelSize = false): SVGElement | null {
    const element = createCatalogShape(x, y, size, color, shape, minorSize, lineWidth, featherWidth, isImagePixelSize);
    if (element) createRotatedElement(element, x, y, rotation);
    return element;
}

/**
 * Draws each outlined shape where the catalog pixel shader draws it. The shader
 * draws a band between the outline at `rMax` (half the size) and the outline
 * `lineWidth` inward, and measures it differently for each shape:
 * - Circles, rhombs and boxes measure from the centre, so the band is
 *   `lineWidth` wide in radius. Their edges reach half opacity two feather
 *   widths inward.
 * - Rhombs and boxes use the sum of |x| and |y|, so the band is `lineWidth / √2`
 *   wide across a side.
 * - Hexagons and triangles measure across a side, from the apothem: the band
 *   is `lineWidth × sin 60°` and `lineWidth / 2` wide, with no feather offset.
 * A mitred stroke on the middle outline covers the same band. When the line is
 * at least half the size wide, the band fills the shape, which is drawn solid.
 */
function createCatalogShape(x: number, y: number, size: number, color: string, shape: string | CatalogOverlayShape, minorSize: number | undefined, lineWidth: number, featherWidth: number, isImagePixelSize: boolean): SVGElement | null {
    const halfSize = size / 2;
    const shapeName = typeof shape === "number" ? CatalogOverlayShape[shape] : shape;
    // The middle radius of the band, for the shapes with feathered edges.
    const featheredMiddle = Math.max(0, halfSize - 2 * featherWidth - lineWidth / 2);
    // When the band is as wide as half the size, the shader fills the whole shape.
    const isSolid = lineWidth >= halfSize;

    switch (shapeName) {
        case "CircleFilled":
        case "CIRCLE_FILLED":
            return flipCatalogAxes(createCircleMarker({x, y}, halfSize, color, "none", 0), x, y);
        case "CircleLined":
        case "CIRCLE_LINED":
            if (isSolid) return flipCatalogAxes(createCircleMarker({x, y}, halfSize, color, "none", 0), x, y);
            return flipCatalogAxes(createCircleMarker({x, y}, featheredMiddle, "none", color, lineWidth), x, y);
        case "BoxFilled":
            return flipCatalogAxes(createRectMarker({x, y}, size, size, color, "none", 0), x, y);
        case "BoxLined":
        case "BOX_LINED": {
            if (isSolid) return flipCatalogAxes(createRectMarker({x, y}, size, size, color, "none", 0), x, y);
            // The box is the shader's rhomb turned by 45°, and `size` is already its side.
            const side = Math.max(0, size - (4 * featherWidth + lineWidth) * Math.SQRT1_2);
            return flipCatalogAxes(createRectMarker({x, y}, side, side, "none", color, lineWidth * Math.SQRT1_2), x, y);
        }
        case "EllipseFilled":
            return flipCatalogAxes(createSvgElement("ellipse", {cx: x, cy: y, rx: halfSize, ry: (minorSize ?? size * 0.6) / 2, fill: color, stroke: "none"}), x, y);
        case "EllipseLined":
        case "ELLIPSE_LINED":
            return flipCatalogAxes(createLinedEllipse(x, y, size, minorSize, color, lineWidth, featherWidth, isImagePixelSize), x, y);
        case "Cross":
        case "CROSS_FILLED":
            return flipCatalogAxes(createCrossMarker({x, y}, halfSize, false, color, lineWidth), x, y);
        case "CROSS_LINED":
            return flipCatalogAxes(createOutlinedCross(x, y, halfSize, color, lineWidth), x, y);
        case "X":
        case "X_FILLED":
            return flipCatalogAxes(createCrossMarker({x, y}, halfSize, true, color, lineWidth), x, y);
        case "X_LINED": {
            return flipCatalogAxes(createOutlinedCross(x, y, halfSize, color, lineWidth, true), x, y);
        }
        case "TriangleFilled":
            return createTriangle(x, y, halfSize, color, true);
        case "TriangleLined":
        case "TRIANGLE_LINED_UP":
            if (isSolid) return createTriangle(x, y, halfSize, color, true);
            return createTriangle(x, y, halfSize - lineWidth / 2, color, false, false, lineWidth / 2);
        case "TRIANGLE_LINED_DOWN":
            if (isSolid) return createTriangle(x, y, halfSize, color, true, true);
            return createTriangle(x, y, halfSize - lineWidth / 2, color, false, true, lineWidth / 2);
        case "HexagonFilled":
            return flipCatalogAxes(createHexagon(x, y, halfSize, color, true), x, y);
        case "HexagonLined":
        case "HEXAGON_LINED":
            if (isSolid) return flipCatalogAxes(createHexagon(x, y, halfSize, color, true), x, y);
            return flipCatalogAxes(createHexagon(x, y, halfSize - lineWidth / 2, color, false, lineWidth * SIN_60), x, y);
        case "HEXAGON_LINED_2":
            // The second shader variant rotates the hexagon by another quarter turn.
            if (isSolid) return createHexagon(x, y, halfSize, color, true);
            return createHexagon(x, y, halfSize - lineWidth / 2, color, false, lineWidth * SIN_60);
        case "RhombFilled":
            return flipCatalogAxes(createDiamondMarker({x, y}, halfSize, color, "none", 0), x, y);
        case "RhombLined":
        case "RHOMB_LINED":
            if (isSolid) return flipCatalogAxes(createDiamondMarker({x, y}, halfSize, color, "none", 0), x, y);
            return flipCatalogAxes(createDiamondMarker({x, y}, featheredMiddle, "none", color, lineWidth * Math.SQRT1_2), x, y);
        case "LineSegment":
        case "LineSegment_FILLED":
            return flipCatalogAxes(createSvgElement("line", {x1: x - halfSize, y1: y, x2: x + halfSize, y2: y, stroke: color, "stroke-width": lineWidth}), x, y);
        default:
            return flipCatalogAxes(createSvgElement("circle", {cx: x, cy: y, r: halfSize, fill: color, stroke: "none"}), x, y);
    }
}

/**
 * Returns the semi-axes of the outer and the inner edge of a lined ellipse, as
 * the catalog pixel shader draws it. The export fills the area between them.
 * - The shader's ellipse is `size` tall. Its width is the minor size, or the
 *   height divided by √3 when there is none.
 * - The vertex shader gives ellipses a feather width that grows with the size.
 *   It uses that feather width for the shader coordinates, but the uniform
 *   feather width for the size of the point. So the ellipse shrinks by
 *   (size + uniform feather) / (size + ellipse feather), about 0.74 at 38 px.
 * - Each edge is where its smoothstep reaches half: the ellipse equation
 *   equals the feather width plus half the smoothstep range.
 */
export function getLinedEllipseAxes(size: number, minorSize: number | undefined, lineWidth: number, featherWidth: number, isImagePixelSize: boolean): {rx: number; ry: number}[] {
    const ellipseFeather = isImagePixelSize ? size : (size / 50) * 15 + 0.7;
    const minor = minorSize !== undefined && minorSize >= 0 ? minorSize : undefined;
    const heights = [size / 2, Math.max(0, size / 2 - lineWidth)].map(radius => radius * radius);
    const widths = minor !== undefined ? [minor / 2, Math.max(0, minor / 2 - lineWidth)].map(radius => radius * radius) : heights.map(height => height / 3);
    const range = (minor !== undefined && widths[0] > heights[0] ? 3 : 6) * ellipseFeather;
    const edge = ellipseFeather + range / 2;
    const side = Math.max(size, minor ?? -1);
    const scale = (side + featherWidth) / (side + ellipseFeather);
    // `rx` is along the shader's height, before the axis flip.
    return heights.flatMap((height, i) => (height > edge && widths[i] > 0 ? [{rx: Math.sqrt(height - edge) * scale, ry: Math.sqrt((widths[i] * (height - edge)) / height) * scale}] : []));
}

function createLinedEllipse(x: number, y: number, size: number, minorSize: number | undefined, color: string, lineWidth: number, featherWidth: number, isImagePixelSize: boolean): SVGElement {
    const arc = ({rx, ry}: {rx: number; ry: number}) => `M${x - rx},${y}a${rx},${ry} 0 1,0 ${2 * rx},0a${rx},${ry} 0 1,0 ${-2 * rx},0Z`;
    const axes = getLinedEllipseAxes(size, minorSize, lineWidth, featherWidth, isImagePixelSize);
    return createSvgElement("path", {d: axes.map(arc).join(""), fill: color, "fill-rule": "evenodd", stroke: "none"});
}

function createOutlinedCross(x: number, y: number, halfSize: number, color: string, lineWidth: number, isDiagonal = false): SVGElement {
    const arm = Math.min(halfSize, Math.max(lineWidth, halfSize * 0.2));
    const points = [
        [x - arm, y - arm],
        [x - halfSize, y - arm],
        [x - halfSize, y + arm],
        [x - arm, y + arm],
        [x - arm, y + halfSize],
        [x + arm, y + halfSize],
        [x + arm, y + arm],
        [x + halfSize, y + arm],
        [x + halfSize, y - arm],
        [x + arm, y - arm],
        [x + arm, y - halfSize],
        [x - arm, y - halfSize]
    ];
    const path = `M${points
        .map(([pointX, pointY]) => {
            if (!isDiagonal) return `${pointX},${pointY}`;
            const dx = pointX - x;
            const dy = pointY - y;
            const diagonalX = (dx - dy) * Math.SQRT1_2;
            const diagonalY = (dx + dy) * Math.SQRT1_2;
            return `${x + diagonalX},${y + diagonalY}`;
        })
        .join("L")}Z`;
    return createSvgElement("path", {d: path, fill: "none", stroke: color, "stroke-width": lineWidth});
}

function createTriangle(x: number, y: number, halfSize: number, color: string, isFilled: boolean, isDownward: boolean = false, strokeWidth = 1): SVGElement {
    const startAngle = isDownward ? Math.PI / 2 : -Math.PI / 2;
    const points = Array.from({length: 3}, (_, index) => {
        const angle = startAngle + (Math.PI * 2 * index) / 3;
        return `${x + halfSize * Math.cos(angle)},${y + halfSize * Math.sin(angle)}`;
    });
    return createSvgElement("polygon", {
        points: points.join(" "),
        fill: isFilled ? color : "none",
        stroke: isFilled ? "none" : color,
        "stroke-width": isFilled ? 0 : strokeWidth
    });
}

function createHexagon(x: number, y: number, halfSize: number, color: string, isFilled: boolean, strokeWidth = 1): SVGElement {
    const points: string[] = [];
    for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 6;
        points.push(`${(x + halfSize * Math.cos(angle)).toFixed(2)},${(y + halfSize * Math.sin(angle)).toFixed(2)}`);
    }
    return createSvgElement("polygon", {
        points: points.join(" "),
        fill: isFilled ? color : "none",
        stroke: isFilled ? "none" : color,
        "stroke-width": isFilled ? 0 : strokeWidth
    });
}
