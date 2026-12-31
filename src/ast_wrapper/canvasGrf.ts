import type {Grf, GrfAttr, GrfPrimitive, TextBox} from "starlink-ast";

import {withoutHour24} from "./midnight";

/** The canvas styles that the indices of the AST attributes `Font` and `Colour` name. */
const FONTS: string[] = ["sans-serif", "times", "arial", "palatino", "courier new"].flatMap(family => [`{size} ${family}`, `italic {size} ${family}`, `bold {size} ${family}`, `bold italic {size} ${family}`]);

export {FONTS as fonts};

let colors: string[] = [
    "blue", // global
    "blue", // title
    "blue", // grid
    "blue", // border
    "blue", // tick
    "blue", // axe
    "blue", // number
    "blue", // label
    "#62D96B"
];

/** The characters that AST marker types name. */
const SHAPES = [
    "\u25A1", // Square
    "\u25E6", // Little circle
    "\u002B", // Cross
    "\u26B9", // Sextile (star)
    "\u25CB", // Larger circle
    "\u2A09", // Cross
    "\u25A1", // Square (repeat)
    "\u25BD", // Triangle
    "\u2295", // Circled plus
    "\u25A1", // Square (repeat)
    "\u25C7", // Diamond
    "\u2606" // White star
];

const DEFAULT_FONT_SIZE = 20;

export function setColors(newColors: string[]): void {
    colors = newColors;
}

export function setColor(color: string, index: number): void {
    colors[index] = color;
}

/** Draws an AST plot on a canvas whose y axis points up. */
export class CanvasGrf implements Grf {
    private readonly context: CanvasRenderingContext2D;
    private readonly attributes: Record<GrfAttr, Record<GrfPrimitive, number>> = {
        style: {text: 0, line: 0, mark: 0},
        width: {text: 1, line: 1, mark: 1},
        size: {text: DEFAULT_FONT_SIZE, line: DEFAULT_FONT_SIZE, mark: DEFAULT_FONT_SIZE},
        font: {text: 0, line: 0, mark: 0},
        colour: {text: 0, line: 0, mark: 0}
    };
    /** AST sets the width for one primitive, but the canvas has only one line width. */
    private lineWidth: number = 1;

    constructor(context: CanvasRenderingContext2D) {
        this.context = context;
        context.lineWidth = this.lineWidth * devicePixelRatio;
        context.clearRect(0, 0, context.canvas.width, context.canvas.height);
    }

    line(x: Float32Array, y: Float32Array): void {
        this.applyColor("line");
        if (!x.length) {
            return;
        }
        // Round coordinates to the nearest pixel center for sharp lines. The start point must be rounded too: otherwise
        // the path starts with a short slanted segment, which browsers can draw outside the border.
        const place = this.lineWidth <= 1 ? (value: number) => Math.floor(value) + 0.5 : (value: number) => value;
        this.context.beginPath();
        this.context.moveTo(place(x[0]), place(y[0]));
        for (let i = 1; i < x.length; i++) {
            this.context.lineTo(place(x[i]), place(y[i]));
        }
        this.context.stroke();
    }

    mark(x: Float32Array, y: Float32Array, type: number): void {
        this.applyColor("mark");
        this.applyFont("mark");
        this.context.textAlign = "center";
        this.context.textBaseline = "middle";
        const symbol = SHAPES[Math.max(Math.min(type, SHAPES.length - 1), 0)];
        x.forEach((value, i) => this.fillText(symbol, value, y[i], 0));
    }

    text(text: string, x: number, y: number, just: string, upx: number, upy: number): void {
        this.applyColor("text");
        this.applyFont("text");
        const horizontal: Record<string, CanvasTextAlign> = {L: "left", C: "center", R: "right"};
        const vertical: Record<string, CanvasTextBaseline> = {T: "top", C: "middle", B: "bottom"};
        this.context.textAlign = horizontal[just[1]] ?? "center";
        this.context.textBaseline = vertical[just[0]] ?? "middle";
        this.fillText(withoutHour24(text), x, y, Math.atan2(-upx, upy));
    }

    textExtent(text: string, x: number, y: number, just: string, upx: number, upy: number): TextBox {
        this.applyFont("text");
        const height = this.textHeight;
        const width = this.context.measureText(withoutHour24(text)).width;
        const left = just[1] === "L" ? 0 : just[1] === "R" ? -width : -width / 2;
        const bottom = just[0] === "B" ? 0 : just[0] === "T" ? -height : -height / 2;
        const angle = Math.atan2(-upx, upy);
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const corners = [
            [left, bottom],
            [left + width, bottom],
            [left + width, bottom + height],
            [left, bottom + height]
        ];
        return {
            x: corners.map(([dx, dy]) => x + cos * dx - sin * dy) as TextBox["x"],
            y: corners.map(([dx, dy]) => y + sin * dx + cos * dy) as TextBox["y"]
        };
    }

    charHeight(): [number, number] {
        this.applyFont("text");
        return [this.textHeight, this.textHeight];
    }

    scales(): [number, number] {
        return [1, 1];
    }

    attr(attr: GrfAttr, value: number | undefined, prim: GrfPrimitive): number {
        const oldValue = attr === "width" ? this.lineWidth : this.attributes[attr][prim];
        if (value !== undefined) {
            if (attr === "width") {
                this.lineWidth = value;
                this.context.lineWidth = value;
            } else {
                this.attributes[attr][prim] = value;
            }
        }
        return oldValue;
    }

    /** AST does itself what the canvas cannot do, such as superscripts. */
    cap(): boolean {
        return false;
    }

    private get textHeight(): number {
        const size = this.attributes.size.text;
        // The canvas has no simple measure of the height of a character
        return size < 0 ? 2 * this.context.measureText("e").width : size;
    }

    private applyColor(prim: GrfPrimitive) {
        const color = colors[Math.trunc(this.attributes.colour[prim]) % colors.length];
        this.context.strokeStyle = color;
        this.context.fillStyle = color;
    }

    private applyFont(prim: GrfPrimitive) {
        const font = FONTS[Math.trunc(this.attributes.font[prim]) % FONTS.length];
        this.context.font = font.replace("{size}", `${this.attributes.size[prim] * devicePixelRatio}px`);
    }

    private fillText(text: string, x: number, y: number, angle: number) {
        this.context.save();
        this.context.translate(x, y);
        this.context.rotate(angle);
        this.context.scale(1, -1);
        this.context.fillText(text, 0, 0);
        this.context.restore();
    }
}
