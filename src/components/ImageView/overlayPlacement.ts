import {OverlayCorner} from "enums";
import {type Point2D} from "models";

/** A box on the screen, in pixels from the top left of the panel. */
export interface ScreenBox {
    left: number;
    top: number;
    width: number;
    height: number;
}

/** The place of an overlay, such as the beam or the scale bar, in a panel. */
export interface CornerPlacement {
    corner: OverlayCorner;
    /** The shift from the corner toward the center of the panel, in screen pixels. */
    shiftX: number;
    shiftY: number;
}

function isRightCorner(corner: OverlayCorner | undefined): boolean {
    return corner === OverlayCorner.BottomRight || corner === OverlayCorner.TopRight;
}

function isTopCorner(corner: OverlayCorner | undefined): boolean {
    return corner === OverlayCorner.TopLeft || corner === OverlayCorner.TopRight;
}

/**
 * Returns the top left of a box at a corner of a panel. A missing corner is the bottom left.
 * The box keeps a padding from the edges, and moves by the shift toward the center. It stays inside the panel.
 * @param coveredTop - The height that the cursor information covers at the top of the panel. A box at a top corner stays below it.
 */
export function getCornerPosition(placement: Partial<CornerPlacement>, size: {width: number; height: number}, panel: {width: number; height: number}, padding: number, coveredTop: number = 0): Point2D {
    const shiftX = placement.shiftX ?? 0;
    const shiftY = placement.shiftY ?? 0;
    const x = isRightCorner(placement.corner) ? panel.width - padding - shiftX - size.width : padding + shiftX;
    const y = isTopCorner(placement.corner) ? padding + Math.max(shiftY, coveredTop) : panel.height - padding - shiftY - size.height;
    return {
        x: Math.max(0, Math.min(x, panel.width - size.width)),
        y: Math.max(0, Math.min(y, panel.height - size.height))
    };
}

/**
 * Returns the corner that is nearest to a box, and the shift of the box from that corner.
 * It reverses `getCornerPosition`. A shift is not negative, so a box inside the padding moves to the padding.
 * A box that touches the covered part at the top has no shift from it. So it goes back to the edge when nothing covers it.
 */
export function getCornerPlacement(box: ScreenBox, panel: {width: number; height: number}, padding: number, coveredTop: number = 0): CornerPlacement {
    const isRight = box.left + box.width / 2 > panel.width / 2;
    const isTop = box.top + box.height / 2 < panel.height / 2;
    let corner: OverlayCorner;
    if (isTop) {
        corner = isRight ? OverlayCorner.TopRight : OverlayCorner.TopLeft;
    } else {
        corner = isRight ? OverlayCorner.BottomRight : OverlayCorner.BottomLeft;
    }
    const shiftX = isRight ? panel.width - padding - box.left - box.width : box.left - padding;
    const topShift = box.top - padding > coveredTop ? box.top - padding : 0;
    const shiftY = isTop ? topShift : panel.height - padding - box.top - box.height;
    return {corner, shiftX: Math.max(0, shiftX), shiftY: Math.max(0, shiftY)};
}

/** Returns whether a point is inside a box, or within a margin of it. */
export function isPointInBox(point: Point2D, box: ScreenBox, margin: number = 0): boolean {
    return point.x >= box.left - margin && point.x <= box.left + box.width + margin && point.y >= box.top - margin && point.y <= box.top + box.height + margin;
}
