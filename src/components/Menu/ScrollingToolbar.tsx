import * as React from "react";
import classNames from "classnames";

/** A toolbar that scrolls sideways when it is wider than its place. It fades out at each side where more tools are hidden. */
export const ScrollingToolbar = ({children}: {children: React.ReactNode}) => {
    const ref = React.useRef<HTMLDivElement>(null);
    const [hidden, setHidden] = React.useState({left: false, right: false});

    const update = React.useCallback(() => {
        const toolbar = ref.current;
        if (toolbar) {
            // Browsers round the widths and the position, so allow 1 pixel.
            const isLeftHidden = toolbar.scrollLeft > 1;
            const isRightHidden = toolbar.scrollLeft + toolbar.clientWidth < toolbar.scrollWidth - 1;
            setHidden(previous => (previous.left === isLeftHidden && previous.right === isRightHidden ? previous : {left: isLeftHidden, right: isRightHidden}));
        }
    }, []);

    React.useEffect(() => {
        const toolbar = ref.current;
        if (!toolbar) {
            return undefined;
        }
        const observer = new ResizeObserver(update);
        [toolbar, ...toolbar.children].forEach(element => observer.observe(element));
        return () => observer.disconnect();
    }, [update]);

    return (
        <div ref={ref} className={classNames("root-menu-toolbar", {"hidden-left": hidden.left, "hidden-right": hidden.right})} onScroll={update}>
            {children}
        </div>
    );
};
