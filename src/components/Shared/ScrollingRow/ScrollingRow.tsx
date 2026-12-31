import * as React from "react";
import classNames from "classnames";

import {useHiddenSides} from "./useHiddenSides";

import "./ScrollingRow.scss";

interface ScrollingRowProps {
    className?: string;
    /** Lets the user drag the row with the mouse, also from a button. Not for a row whose items can be dragged. */
    isDraggable?: boolean;
    children: React.ReactNode;
}

/** A shorter move of the mouse, in pixels, is still a click. */
const MIN_DRAG_DISTANCE = 4;

/** A row that scrolls sideways when it is wider than its place. It fades out at each side where more items are hidden. */
export const ScrollingRow = ({className, isDraggable = false, children}: ScrollingRowProps) => {
    const ref = React.useRef<HTMLDivElement>(null);
    const {hidden, update} = useHiddenSides(ref);

    // Touch scrolls the row without this.
    const drag = React.useRef<{x: number; scrollLeft: number; hasMoved: boolean} | null>(null);
    const handlePointerDown = (ev: React.PointerEvent) => {
        const isMouse = ev.pointerType === "mouse" && ev.button === 0;
        drag.current = isDraggable && isMouse && ref.current ? {x: ev.clientX, scrollLeft: ref.current.scrollLeft, hasMoved: false} : null;
    };
    const handlePointerMove = (ev: React.PointerEvent) => {
        const {current: start} = drag;
        if (!start || !ref.current || !(ev.buttons & 1)) {
            return;
        }
        const distance = ev.clientX - start.x;
        if (!start.hasMoved && Math.abs(distance) >= MIN_DRAG_DISTANCE && ref.current.scrollWidth > ref.current.clientWidth) {
            start.hasMoved = true;
            ref.current.setPointerCapture(ev.pointerId);
        }
        if (start.hasMoved) {
            ref.current.scrollLeft = start.scrollLeft - distance;
        }
    };
    const handleClickCapture = (ev: React.MouseEvent) => {
        // The end of a drag does not press the button under the mouse.
        if (drag.current?.hasMoved) {
            ev.stopPropagation();
            ev.preventDefault();
        }
        drag.current = null;
    };

    return (
        <div
            ref={ref}
            className={classNames("scrolling-row", className, {"hidden-left": hidden.left, "hidden-right": hidden.right})}
            onScroll={update}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onClickCapture={handleClickCapture}
        >
            {children}
        </div>
    );
};
