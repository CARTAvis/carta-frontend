import * as React from "react";

import {distinctRanges, shortenName} from "utilities/parsing/shortenName";

interface ShortNameProps {
    name: string;
    /** The names that are shown together with this one. */
    others: readonly string[];
}

let context: CanvasRenderingContext2D | null | undefined;

/** A name on one line that is shortened to its place. The parts that tell it from the other names stay. */
export const ShortName = ({name, others}: ShortNameProps) => {
    const ref = React.useRef<HTMLSpanElement>(null);
    const [text, setText] = React.useState(name);

    const allNames = others.join("\n");
    const ranges = React.useMemo(() => distinctRanges(name, allNames.split("\n")), [name, allNames]);

    // Without a list of dependencies: a bold text is wider, and only the browser knows the font.
    React.useLayoutEffect(() => {
        const element = ref.current;
        if (!element) {
            return undefined;
        }
        const update = () => {
            context ??= document.createElement("canvas").getContext("2d");
            const width = element.clientWidth;
            if (!context || !width) {
                setText(name);
                return;
            }
            const measuring = context;
            measuring.font = getComputedStyle(element).font;
            setText(shortenName(name, ranges, shorter => Math.ceil(measuring.measureText(shorter).width) <= width));
        };
        update();
        const observer = new ResizeObserver(update);
        observer.observe(element);
        return () => observer.disconnect();
    });

    return (
        <span ref={ref} title={name} style={{display: "block", overflow: "hidden", whiteSpace: "nowrap"}}>
            {text}
        </span>
    );
};
