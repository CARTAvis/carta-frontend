import {createSvgElement, svgGroupFromLayer} from "./svgExport";

/** The state that an SVG element gets from the canvas */
type DrawingState = Pick<CanvasRenderingContext2D, "strokeStyle" | "fillStyle" | "lineWidth" | "font" | "textAlign">;

const TEXT_ANCHORS: Partial<Record<CanvasTextAlign, string>> = {center: "middle", right: "end", end: "end"};

/** The parts of the font of a canvas, which the browser writes as "italic bold 12px family". */
function fontAttributesOf(font: string): Record<string, string> {
    const [, style, size, family] = font.match(/^(.*?)([\d.]+)px (.+)$/) ?? [undefined, "", "10", "sans-serif"];
    return {
        "font-family": family,
        "font-size": size,
        ...(/italic|oblique/.test(style) ? {"font-style": "italic"} : {}),
        ...(/bold|[6-9]00/.test(style) ? {"font-weight": "bold"} : {})
    };
}

/**
 * Stands in for a canvas, and keeps the lines and the texts that are drawn on it as SVG. It has only what the axes of an image need. A real
 * canvas keeps the state and measures the texts, so the layout is that of the screen.
 */
export function createSvgCanvas(width: number, height: number): {canvas: HTMLCanvasElement; group: SVGGElement} {
    const group = svgGroupFromLayer("svg-canvas");
    const state = document.createElement("canvas").getContext("2d");
    if (!state) {
        throw new Error("The browser has no canvas.");
    }
    let path = "";
    const place = (x: number, y: number) => {
        const {a, b, c, d, e, f} = state.getTransform();
        return `${Number((a * x + c * y + e).toFixed(3))},${Number((b * x + d * y + f).toFixed(3))}`;
    };
    const drawing = {
        beginPath: () => {
            path = "";
        },
        moveTo: (x: number, y: number) => {
            path += `M${place(x, y)}`;
        },
        lineTo: (x: number, y: number) => {
            path += `L${place(x, y)}`;
        },
        stroke: () => {
            // The callers scale only by 1 and -1, so the line has its width.
            group.appendChild(createSvgElement("path", {d: path, fill: "none", stroke: `${state.strokeStyle}`, "stroke-width": state.lineWidth, "stroke-linecap": state.lineCap, "stroke-miterlimit": state.miterLimit}));
        },
        fillText: (text: string, x: number, y: number) => {
            const {a, b, c, d, e, f} = state.getTransform();
            // SVG has other baselines than the canvas, so the text is placed on the alphabetic one.
            const shift = -state.measureText(text).alphabeticBaseline;
            const element = createSvgElement("text", {
                x,
                y: y + (Number.isFinite(shift) ? shift : 0),
                transform: `matrix(${[a, b, c, d, e, f].map(value => Number(value.toFixed(5))).join(",")})`,
                fill: `${state.fillStyle}`,
                "text-anchor": TEXT_ANCHORS[state.textAlign] ?? "start",
                ...fontAttributesOf(state.font)
            });
            element.textContent = text;
            group.appendChild(element);
        },
        // Nothing is drawn below.
        clearRect: () => {}
    };
    const canvas = {width, height, getContext: () => context} as unknown as HTMLCanvasElement;
    const context: CanvasRenderingContext2D = new Proxy(state, {
        get: (_, name) => {
            if (name === "canvas") {
                return canvas;
            }
            if (name in drawing) {
                return drawing[name as keyof typeof drawing];
            }
            const value = state[name as keyof CanvasRenderingContext2D];
            return typeof value === "function" ? value.bind(state) : value;
        },
        set: (_, name, value) => {
            state[name as keyof DrawingState] = value as never;
            return true;
        }
    });
    return {canvas, group};
}
