import {createSvgElement, createSvgText, placeTextOnKonvaBaseline, SVG_NS, svgGroupFromLayer} from "./svgExport";

export type ColorbarPosition = "right" | "top" | "bottom";

export interface ColorbarSvgOptions {
    colorscaleArray: (string | number)[];
    /** Whether the colormap has steps. The bar is then drawn as blocks, because a PDF blurs the steps of a gradient. */
    isStepped?: boolean;
    position: ColorbarPosition;
    bar: {x: number; y: number; width: number; height: number; gradientVisible: boolean};
    /** `linePositions` places the tick lines. It defaults to `positions`, which place the numbers. */
    ticks: {positions: number[]; linePositions?: number[]; texts: string[]; visible: boolean; color: string; width: number; length: number};
    numbers: {visible: boolean; fontFamily: string; fontSize: number; fontStyle: string; fontWeight: number; color: string; rotation: number; gap: number; width: number};
    label: {text: string; fontFamily: string; fontSize: number; fontStyle: string; fontWeight: number; color: string; rotation: number};
    border: {visible: boolean; color: string; width: number};
}

function normalizeGradientColor(color: string): string {
    const match = color.match(/^rgba?\(([^)]+)\)$/i);
    if (!match) {
        return color;
    }

    const components = match[1].split(",").map(component => component.trim());
    if (components.length === 3) {
        return `rgb(${components.join(", ")})`;
    }
    if (components.length === 4) {
        const alpha = Number(components[3]);
        const normalizedAlpha = Number.isFinite(alpha) && alpha > 1 ? alpha / 255 : alpha;
        return `rgba(${components.slice(0, 3).join(", ")}, ${normalizedAlpha})`;
    }
    return color;
}

function isWholePixel(position: number): boolean {
    return position % 1 === 0;
}

/**
 * Returns the colorbar rectangle as the screen draws it. A border of 1 px or
 * less on whole pixels covers two pixels at half strength, so the screen moves
 * the rectangle by half a pixel (`ColorbarComponent`). It moves the bar away from
 * the image, except for a top bar, whose position the screen mirrors, so the bar
 * moves up. Positions are in export pixels, which are device pixels at the export ratio.
 */
export function getColorbarRect(bar: ColorbarSvgOptions["bar"], position: ColorbarSvgOptions["position"], borderWidth: number): {x: number; y: number; width: number; height: number} {
    if (borderWidth > 1) {
        return {x: bar.x, y: bar.y, width: bar.width, height: bar.height};
    }
    if (position === "right") {
        const heightShift = isWholePixel(bar.height) ? 0 : isWholePixel(bar.y) ? 0.5 : -0.5;
        return {x: bar.x + 0.5, y: bar.y - (isWholePixel(bar.y) ? 0.5 : 0), width: bar.width, height: bar.height + heightShift};
    }
    const widthShift = isWholePixel(bar.width) ? 0 : isWholePixel(bar.x) ? 0.5 : -0.5;
    return {x: bar.x + (isWholePixel(bar.x) ? 0.5 : 0), y: bar.y + (position === "top" ? -0.5 : 0.5), width: bar.width + widthShift, height: bar.height};
}

/** Returns the blocks of equal color of a colorscale, each with the offset where it starts. A step is in the middle between two stops. */
function getColorBlocks(stops: {offset: number; color: string}[]): {offset: number; color: string}[] {
    const blocks: {offset: number; color: string}[] = [];
    stops.forEach(({offset, color}, index) => {
        if (!index) {
            blocks.push({offset: 0, color});
        } else if (color !== stops[index - 1].color) {
            blocks.push({offset: (offset + stops[index - 1].offset) / 2, color});
        }
    });
    return blocks;
}

/** Renders the colorbar to SVG with gradient, ticks, labels, and title. */
export function renderColorbarToSvg({colorscaleArray, isStepped, position, bar, ticks, numbers, label, border}: ColorbarSvgOptions): SVGGElement {
    const group = svgGroupFromLayer("colorbar");
    const defs = document.createElementNS(SVG_NS, "defs");
    group.appendChild(defs);

    // Create gradient from colorscale array
    // colorscaleArray is [offset, "rgb(...)", offset, "rgb(...)", ...]
    const isVertical = position === "right";
    // The screen shifts the bar by the border width even when the border is hidden.
    const rect = getColorbarRect(bar, position, border.width);
    const gradientId = "colorbar-gradient";
    const gradient = createSvgElement(
        "linearGradient",
        isVertical
            ? {id: gradientId, gradientUnits: "userSpaceOnUse", x1: rect.x, y1: rect.y, x2: rect.x, y2: rect.y + bar.height}
            : {id: gradientId, gradientUnits: "userSpaceOnUse", x1: rect.x + bar.width, y1: rect.y, x2: rect.x, y2: rect.y}
    );

    // Preserve the supplied colorscale stops.
    const stops: {offset: number; color: string}[] = [];
    if (colorscaleArray && colorscaleArray.length >= 2) {
        for (let i = 0; i < colorscaleArray.length; i += 2) {
            stops.push({
                offset: colorscaleArray[i] as number,
                color: colorscaleArray[i + 1] as string
            });
        }

        // SVG requires gradient stops to be in strictly ascending order of offset.
        // If the colorscale is inverted, the raw array may have decreasing offsets,
        // which causes the SVG gradient to collapse and not render.
        stops.sort((a, b) => a.offset - b.offset);

        for (const stopData of stops) {
            const stop = createSvgElement("stop", {
                offset: `${(stopData.offset * 100).toFixed(2)}%`,
                "stop-color": normalizeGradientColor(stopData.color)
            });
            gradient.appendChild(stop);
        }
    }

    if (isStepped && bar.gradientVisible) {
        // Each block goes on to the end of the bar, under the next ones, so that no gap shows between them.
        for (const {offset, color} of getColorBlocks(stops)) {
            const block = isVertical ? {...rect, y: rect.y + offset * bar.height, height: rect.height - offset * bar.height} : {...rect, width: rect.width - offset * bar.width};
            group.appendChild(createSvgElement("rect", {...block, fill: normalizeGradientColor(color)}));
        }
    } else {
        defs.appendChild(gradient);
        // Gradient bar
        const barRect = createSvgElement("rect", {
            ...rect,
            fill: bar.gradientVisible ? `url(#${gradientId})` : "none"
        });
        group.appendChild(barRect);
    }

    // Border
    if (border.visible) {
        const borderRect = createSvgElement("rect", {
            ...rect,
            fill: "none",
            stroke: border.color,
            "stroke-width": border.width
        });
        group.appendChild(borderRect);
    }

    // Ticks and number labels
    for (let i = 0; (ticks.visible || numbers.visible) && i < ticks.positions.length; i++) {
        const pos = ticks.positions[i];
        const linePos = ticks.linePositions?.[i] ?? pos;
        const text = ticks.texts[i] ?? "";

        if (isVertical) {
            const tickY = pos;
            const tickX = bar.x + bar.width;
            if (ticks.visible) {
                const tick = createSvgElement("line", {
                    x1: tickX - ticks.length,
                    y1: linePos,
                    x2: tickX,
                    y2: linePos,
                    stroke: ticks.color,
                    "stroke-width": ticks.width
                });
                group.appendChild(tick);
            }

            if (numbers.visible && text) {
                const labelX = tickX + numbers.gap + (numbers.rotation === 0 ? 0 : numbers.fontSize / 2);
                const numberLabel = createSvgText(text, labelX, tickY, {
                    fill: numbers.color,
                    "font-family": numbers.fontFamily,
                    "font-size": numbers.fontSize,
                    "font-style": numbers.fontStyle,
                    "font-weight": numbers.fontWeight,
                    "text-anchor": numbers.rotation === 0 ? "start" : "middle",
                    "dominant-baseline": "central",
                    ...(numbers.rotation !== 0 ? {transform: `rotate(${numbers.rotation},${labelX},${tickY})`} : {})
                });
                placeTextOnKonvaBaseline(numberLabel);
                group.appendChild(numberLabel);
            }
        } else {
            const tickX = pos;
            const tickY = position === "top" ? bar.y : bar.y + bar.height;
            if (ticks.visible) {
                const tick = createSvgElement("line", {
                    x1: linePos,
                    y1: tickY + (position === "top" ? ticks.length : -ticks.length),
                    x2: linePos,
                    y2: tickY,
                    stroke: ticks.color,
                    "stroke-width": ticks.width
                });
                group.appendChild(tick);
            }

            if (numbers.visible && text) {
                // The middle of the line, which the screen puts `gap` from the bar.
                const labelY = position === "top" ? bar.y - numbers.gap - numbers.fontSize / 2 : bar.y + bar.height + numbers.gap + numbers.fontSize / 2;
                const numberLabel = createSvgText(text, tickX, labelY, {
                    fill: numbers.color,
                    "font-family": numbers.fontFamily,
                    "font-size": numbers.fontSize,
                    "font-style": numbers.fontStyle,
                    "font-weight": numbers.fontWeight,
                    "text-anchor": "middle",
                    "dominant-baseline": "central"
                });
                placeTextOnKonvaBaseline(numberLabel);
                group.appendChild(numberLabel);
            }
        }
    }

    // Label text
    if (label.text) {
        if (isVertical) {
            const labelX = bar.x + bar.width + numbers.width + numbers.gap + (label.rotation === 0 ? 0 : label.fontSize / 2);
            const labelY = bar.y + bar.height / 2;
            const title = createSvgText(label.text, labelX, labelY, {
                fill: label.color,
                "font-family": label.fontFamily,
                "font-size": label.fontSize,
                "font-style": label.fontStyle,
                "font-weight": label.fontWeight,
                "text-anchor": "middle",
                "dominant-baseline": "central",
                ...(label.rotation !== 0 ? {transform: `rotate(${label.rotation},${labelX},${labelY})`} : {})
            });
            placeTextOnKonvaBaseline(title);
            group.appendChild(title);
        } else {
            // The middle of the line, as for the numbers.
            const labelY = position === "top" ? bar.y - numbers.width - numbers.gap - label.fontSize / 2 : bar.y + bar.height + numbers.width + numbers.gap + label.fontSize / 2;
            const title = createSvgText(label.text, bar.x + bar.width / 2, labelY, {
                fill: label.color,
                "font-family": label.fontFamily,
                "font-size": label.fontSize,
                "font-style": label.fontStyle,
                "font-weight": label.fontWeight,
                "text-anchor": "middle",
                "dominant-baseline": "central"
            });
            placeTextOnKonvaBaseline(title);
            group.appendChild(title);
        }
    }

    return group;
}
