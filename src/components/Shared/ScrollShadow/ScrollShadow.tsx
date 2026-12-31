import * as React from "react";
import classNames from "classnames";

import {useHiddenSides} from "../ScrollingRow/useHiddenSides";

import "./ScrollShadow.scss";

/** Content that scrolls in its place. It has a shadow at the top and the bottom, and fades out at a side where more content is hidden. */
export const ScrollShadow = ({children}: {children: React.ReactNode}) => {
    const ref = React.useRef<HTMLDivElement>(null);
    const {hidden, update} = useHiddenSides(ref);

    // New content can be wider in a place of the same size.
    React.useEffect(update, [children, update]);

    return (
        <div className={classNames("scroll-shadow", {"hidden-left": hidden.left, "hidden-right": hidden.right})}>
            <div ref={ref} className="scroll-shadow-cover" onScroll={update}>
                {children}
            </div>
        </div>
    );
};
