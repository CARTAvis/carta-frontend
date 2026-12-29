import {getScaleBarLayout} from "components/ImageView/ScaleBarOverlay/ScaleBarOverlayComponent";
import {type FrameStore} from "stores/Frame";
import {getColorForTheme} from "utilities";

import {createSvgElement, createSvgText, placeTextOnKonvaBaseline, svgGroupFromLayer} from "./svgExport";

/** Draws the scale bar of a frame as `ScaleBarOverlayComponent` does. Returns null if it is hidden. */
export function renderScaleBarToSvg(frame: FrameStore, padding: number, pixelRatio: number): SVGGElement | null {
    const layout = getScaleBarLayout(frame, padding);
    if (!layout) {
        return null;
    }
    const {box, label, labelHeight, capHeight} = layout;
    const {width, fontSize} = frame.overlayScaleBarSettings;
    const color = getColorForTheme(frame.overlayScaleBarSettings.color);
    const group = svgGroupFromLayer("scale-bar");
    const [left, right, top, bottom] = [box.left, box.left + box.width, box.top + labelHeight, box.top + labelHeight + capHeight].map(value => value * pixelRatio);
    const middle = (top + bottom) / 2;
    group.appendChild(createSvgElement("path", {d: `M${left},${top}V${bottom}M${left},${middle}H${right}M${right},${top}V${bottom}`, fill: "none", stroke: color, "stroke-width": width * pixelRatio}));
    label.split("\n").forEach((line, index) => {
        if (!line) {
            return;
        }
        const text = createSvgText(line, (left + right) / 2, (box.top + (index + 0.5) * fontSize) * pixelRatio, {fill: color, "font-family": "Arial", "font-size": fontSize * pixelRatio, "text-anchor": "middle"});
        placeTextOnKonvaBaseline(text);
        group.appendChild(text);
    });
    return group;
}
