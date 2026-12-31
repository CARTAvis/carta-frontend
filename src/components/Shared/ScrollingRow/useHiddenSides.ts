import * as React from "react";

/** Says at which sides of an element content is scrolled out of view. `update` belongs in its `onScroll`. */
export function useHiddenSides(ref: React.RefObject<HTMLElement | null>) {
    const [hidden, setHidden] = React.useState({left: false, right: false});

    const update = React.useCallback(() => {
        const element = ref.current;
        if (element) {
            // Browsers round the widths and the position, so allow 1 pixel.
            const isLeftHidden = element.scrollLeft > 1;
            const isRightHidden = element.scrollLeft + element.clientWidth < element.scrollWidth - 1;
            setHidden(previous => (previous.left === isLeftHidden && previous.right === isRightHidden ? previous : {left: isLeftHidden, right: isRightHidden}));
        }
    }, [ref]);

    React.useEffect(() => {
        const element = ref.current;
        if (!element) {
            return undefined;
        }
        const observer = new ResizeObserver(update);
        const observeAll = () => [element, ...element.children].forEach(part => observer.observe(part));
        observeAll();
        // Content can come later, such as a list that only some images have.
        const childObserver = new MutationObserver(() => {
            observeAll();
            update();
        });
        childObserver.observe(element, {childList: true});
        return () => {
            observer.disconnect();
            childObserver.disconnect();
        };
    }, [ref, update]);

    return {hidden, update};
}
