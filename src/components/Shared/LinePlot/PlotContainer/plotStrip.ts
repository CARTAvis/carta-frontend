import {Colors} from "@blueprintjs/core";
import {type Chart, type LayoutItem, type LayoutPosition, layouts, type Plugin} from "chart.js";
import {clipArea, unclipArea} from "chart.js/helpers";

import {PointShape} from "enums";

import {SHAPE_CORNERS} from "./pointShapes";

export interface PlotStrip {
    /** In pixels */
    height: number;
    label: string;
    /** Where the line in the middle is: 0 for differences, and 1 for ratios */
    middle: 0 | 1;
    series: {shape: PointShape; radius: number; points: {x: number; y: number; color: string}[]}[];
}

const GAP = 8;
/** The mark is at most this part of the way from the middle to the edge. */
const MOST_OF_HALF = 0.8;
const FONT_SIZE = 11;

/** Returns the largest of 1, 2 and 5 times a power of ten that is not above a number. */
export function roundMark(most: number): number {
    const power = 10 ** Math.floor(Math.log10(most) + 1e-9);
    return ([5, 2, 1].find(digit => digit * power <= most * (1 + 1e-9)) ?? 1) * power;
}

/** The distance from the middle to the edge, which shows all points of a range of the X axis */
export function halfHeightOf({middle, series}: PlotStrip, xMin: number, xMax: number): number {
    let half = 0;
    for (const {points} of series) {
        for (const {x, y} of points) {
            if (x >= xMin && x <= xMax && isFinite(y)) {
                half = Math.max(half, Math.abs(y - middle));
            }
        }
    }
    return 1.15 * half || 1;
}

function markText(mark: number, middle: 0 | 1, sign: 1 | -1): string {
    const digits = Math.max(0, -Math.floor(Math.log10(mark) + 1e-9));
    if (middle === 1) {
        return (1 + sign * mark).toFixed(Math.min(digits, 12));
    }
    const text = mark >= 1e4 || mark < 1e-3 ? mark.toExponential() : mark.toFixed(digits);
    return `${sign > 0 ? "+" : "−"}${text}`;
}

/** Draws a strip in the same picture as the plot, so that both always have the same X axis, also in an exported picture. */
export function createStripPlugin(getProps: () => {strip?: PlotStrip; isDarkMode?: boolean}): Plugin {
    // A box of the layout, as the axes are. It is nearer to the plot than the X axis.
    const box = {
        position: "bottom" as LayoutPosition,
        weight: -1,
        fullSize: false,
        options: {},
        width: 0,
        height: 0,
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        isHorizontal: () => true,
        update(width: number) {
            box.width = width;
            box.height = (getProps().strip?.height ?? -GAP) + GAP;
        },
        draw: () => {}
    };

    const draw = ({ctx, chartArea, scales}: Chart, strip: PlotStrip, isDarkMode: boolean) => {
        const {left, right} = chartArea;
        const {top: boxTop, bottom} = box;
        const top = boxTop + GAP;
        const xScale = scales["x"];
        const half = halfHeightOf(strip, xScale.min, xScale.max);
        const center = (top + bottom) / 2;
        const toPixel = (y: number) => center - ((y - strip.middle) / half) * ((bottom - top) / 2);
        const [gridColor, textColor] = isDarkMode ? [Colors.DARK_GRAY5, Colors.LIGHT_GRAY4] : [Colors.LIGHT_GRAY1, Colors.GRAY1];
        const line = (fromX: number, fromY: number, toX: number, toY: number, color: string) => {
            ctx.strokeStyle = color;
            ctx.beginPath();
            ctx.moveTo(fromX, fromY);
            ctx.lineTo(toX, toY);
            ctx.stroke();
        };

        ctx.save();
        ctx.lineWidth = 1;
        ctx.strokeStyle = gridColor;
        ctx.strokeRect(Math.floor(left) - 0.5, Math.floor(top) + 0.5, Math.ceil(right - left) + 1, Math.floor(bottom - top) - 1);
        xScale.ticks.map(({value}) => Math.round(xScale.getPixelForValue(value)) + 0.5).forEach(x => line(x, top, x, bottom, gridColor));
        line(left, Math.round(center) + 0.5, right, Math.round(center) + 0.5, textColor);

        const area = {left, right, top, bottom};
        clipArea(ctx, area);
        for (const {shape, radius, points} of strip.series) {
            for (const {x, y, color} of points) {
                const [pixelX, pixelY] = [xScale.getPixelForValue(x), toPixel(y)];
                if (!isFinite(pixelY) || pixelX < left - radius || pixelX > right + radius) {
                    continue;
                }
                ctx.fillStyle = color;
                ctx.beginPath();
                if (shape === PointShape.Circle) {
                    ctx.arc(pixelX, pixelY, radius, 0, 2 * Math.PI);
                } else {
                    SHAPE_CORNERS[shape].forEach(([cornerX, cornerY]) => ctx.lineTo(pixelX + radius * cornerX, pixelY + radius * cornerY));
                }
                ctx.fill();
            }
        }
        unclipArea(ctx);

        ctx.font = `${FONT_SIZE}px sans-serif`;
        ctx.textBaseline = "middle";
        ctx.fillStyle = textColor;
        ctx.textAlign = "right";
        const mark = roundMark(MOST_OF_HALF * half);
        for (const sign of [1, -1] as const) {
            const y = toPixel(strip.middle + sign * mark);
            line(left - 4, Math.round(y) + 0.5, left, Math.round(y) + 0.5, gridColor);
            ctx.fillText(markText(mark, strip.middle, sign), left - 8, y);
        }
        // A background, so that it is readable over the points
        const width = ctx.measureText(strip.label).width;
        ctx.globalAlpha = 0.75;
        ctx.fillStyle = isDarkMode ? Colors.DARK_GRAY3 : Colors.LIGHT_GRAY5;
        ctx.fillRect(right - width - 8, top + 1, width + 7, FONT_SIZE + 4);
        ctx.globalAlpha = 1;
        ctx.fillStyle = textColor;
        ctx.fillText(strip.label, right - 4, top + 3 + FONT_SIZE / 2);
        ctx.restore();
    };

    return {
        id: "strip",
        beforeUpdate: chart => {
            layouts.removeBox(chart, box as unknown as LayoutItem);
            if (getProps().strip) {
                layouts.addBox(chart, box as unknown as LayoutItem);
            }
        },
        beforeDatasetsDraw: chart => {
            const {strip, isDarkMode} = getProps();
            if (strip && box.height > GAP) {
                draw(chart, strip, !!isDarkMode);
            }
        }
    };
}
