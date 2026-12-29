import * as React from "react";
import {Colors} from "@blueprintjs/core";

import {formatNumber, getTickDigits} from "utilities/units/numberFormat";

export interface ScatterColorbarProps {
    /** The values of the first and of the last color. The first can be the higher one. */
    from: number;
    to: number;
    label: string;
    isDarkMode?: boolean;
    /** Returns the color at a position from 0 to 1. */
    getColor: (position: number) => string;
}

const BAR_WIDTH = 12;
const TICK_LENGTH = 4;
const TEXT_GAP = 2;
/** The widest digit of the font is narrower. */
const DIGIT_WIDTH = 7;
const LABEL_WIDTH = 22;
const FONT = "12px 'Helvetica Neue', Helvetica, Arial, sans-serif";
const LINE_HEIGHT = 16;

/** Returns up to seven round values between two limits. */
export function getColorbarTicks(min: number, max: number): {value: number; text: string}[] {
    if (!(max > min) || !Number.isFinite(max - min)) {
        return [];
    }
    const rough = (max - min) / 6;
    const power = Math.pow(10, Math.floor(Math.log10(rough)));
    const step = [1, 2, 5].map(factor => factor * power).find(value => value >= rough) ?? 10 * power;
    const first = Math.ceil(min / step - 1e-9);
    const last = Math.floor(max / step + 1e-9);
    return Array.from({length: last - first + 1}, (_, i) => {
        const value = Number(((first + i) * step + 0).toPrecision(12));
        const numDigits = getTickDigits(value, step);
        return {value, text: formatNumber(value, numDigits, numDigits)};
    });
}

/** Returns the width of the colorbar with its numbers and its label, in pixels of the page. */
export function getScatterColorbarWidth({from, to}: Pick<ScatterColorbarProps, "from" | "to">): number {
    const longest = Math.max(0, ...getColorbarTicks(Math.min(from, to), Math.max(from, to)).map(({text}) => text.length));
    return BAR_WIDTH + TICK_LENGTH + TEXT_GAP + longest * DIGIT_WIDTH + LABEL_WIDTH;
}

/** Draws the colorbar between two heights. The export of the plot uses it too. */
export function drawScatterColorbar(ctx: CanvasRenderingContext2D, {from, to, label, isDarkMode, getColor}: ScatterColorbarProps, left: number, top: number, bottom: number) {
    const [min, max] = [Math.min(from, to), Math.max(from, to)];
    const height = bottom - top;
    if (!(max > min) || height <= 0) {
        return;
    }
    for (let i = 0; i < height; i++) {
        // The highest value is at the top.
        const value = max - (i / Math.max(height - 1, 1)) * (max - min);
        ctx.fillStyle = getColor((value - from) / (to - from));
        ctx.fillRect(left, top + i, BAR_WIDTH, Math.min(1.5, height - i));
    }
    ctx.font = FONT;
    ctx.fillStyle = ctx.strokeStyle = isDarkMode ? Colors.LIGHT_GRAY4 : Colors.GRAY1;
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    const ticks = getColorbarTicks(min, max);
    const every = Math.ceil((ticks.length * LINE_HEIGHT) / height);
    ticks.forEach(({value, text}, i) => {
        if (i % every === 0) {
            const y = bottom - ((value - min) / (max - min)) * height;
            ctx.beginPath();
            ctx.moveTo(left + BAR_WIDTH, y);
            ctx.lineTo(left + BAR_WIDTH + TICK_LENGTH, y);
            ctx.stroke();
            ctx.fillText(text, left + BAR_WIDTH + TICK_LENGTH + TEXT_GAP, y);
        }
    });
    ctx.save();
    ctx.translate(left + getScatterColorbarWidth({from, to}) - LABEL_WIDTH / 2, (top + bottom) / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = "center";
    ctx.fillText(label, 0, 0);
    ctx.restore();
}

/** The colorbar of the scatter plot. It says which channel a color is. */
export const ScatterColorbar: React.FC<ScatterColorbarProps & {top: number; bottom: number}> = ({top, bottom, ...props}) => {
    // The lowest number is as high as the end of the bar, so it needs room below.
    const height = bottom + LINE_HEIGHT;
    const width = getScatterColorbarWidth(props);
    const canvasRef = React.useRef<HTMLCanvasElement>(null);

    React.useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx) {
            return;
        }
        const ratio = canvas.ownerDocument.defaultView?.devicePixelRatio ?? 1;
        canvas.width = width * ratio;
        canvas.height = height * ratio;
        ctx.scale(ratio, ratio);
        drawScatterColorbar(ctx, props, 0, top, bottom);
    });

    return <canvas ref={canvasRef} className="scatter-colorbar" style={{width, height}} data-testid="stokes-scatter-colorbar" />;
};
