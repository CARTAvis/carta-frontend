export const SVG_NS = "http://www.w3.org/2000/svg";
const SVG_REFERENCE_ATTRIBUTES = new Set(["clip-path", "fill", "stroke", "filter", "mask", "marker", "marker-start", "marker-mid", "marker-end", "style", "cursor", "color-profile"]);
const SVG_REFERENCE_SELECTOR = [...SVG_REFERENCE_ATTRIBUTES]
    .map(attribute => `[${attribute}*='url']`)
    // `*|` also matches `xlink:href`, which has a namespace. `[xlink\:href]` matches only an attribute without one.
    .concat(["[*|href^='#']"])
    .join(",");

function setSvgAttributes(element: SVGElement, attrs: Record<string, string | number>): void {
    for (const [key, value] of Object.entries(attrs)) element.setAttribute(key, `${value}`);
}

/** Scope layer and resource IDs to a panel, including references to SVG definitions. */
export function namespaceSvgIds(root: SVGElement, prefix: string): void {
    const elements = [root, ...root.querySelectorAll<SVGElement>("[id]")];
    const replacements = new Map<string, string>();
    let index = 0;
    for (const element of elements) {
        if (!element.id) continue;
        const oldId = element.id;
        element.id = `${prefix}-${oldId}-${index++}`;
        if (!replacements.has(oldId)) replacements.set(oldId, element.id);
    }
    if (!replacements.size) return;
    const updateReferences = (element: SVGElement) => {
        for (let index = 0; index < element.attributes.length; index++) {
            const attribute = element.attributes[index];
            if (attribute.localName !== "href" && !SVG_REFERENCE_ATTRIBUTES.has(attribute.localName)) continue;
            const raw = attribute.value;
            let value = raw;
            if (attribute.localName === "href") {
                if (raw.startsWith("#")) value = `#${replacements.get(raw.slice(1)) ?? raw.slice(1)}`;
            } else if (raw.includes("url(")) {
                value = raw.replace(/url\((['"]?)#([^)'"\s]+)\1\)/g, (match, quote, id) => (replacements.has(id) ? `url(${quote}#${replacements.get(id)}${quote})` : match));
            }
            if (value !== raw) element.setAttributeNS(attribute.namespaceURI, attribute.name, value);
        }
    };
    updateReferences(root);
    root.querySelectorAll<SVGElement>(SVG_REFERENCE_SELECTOR).forEach(updateReferences);
}

export function buildSvgDocument(width: number, height: number, backgroundColor: string): SVGSVGElement {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("xmlns", SVG_NS);
    svg.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink");
    svg.setAttribute("width", `${width}`);
    svg.setAttribute("height", `${height}`);
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

    if (backgroundColor && backgroundColor !== "rgba(255, 255, 255, 0)") {
        const bgRect = document.createElementNS(SVG_NS, "rect");
        bgRect.setAttribute("width", `${width}`);
        bgRect.setAttribute("height", `${height}`);
        bgRect.setAttribute("fill", backgroundColor);
        svg.appendChild(bgRect);
    }

    return svg;
}

export function svgGroupFromLayer(name: string): SVGGElement {
    const group = document.createElementNS(SVG_NS, "g");
    group.setAttribute("id", name);
    return group;
}

export function embedRasterAsSvgImage(canvas: HTMLCanvasElement, x: number, y: number, width: number, height: number): SVGImageElement {
    const image = document.createElementNS(SVG_NS, "image");
    image.setAttribute("x", `${x}`);
    image.setAttribute("y", `${y}`);
    image.setAttribute("width", `${width}`);
    image.setAttribute("height", `${height}`);
    const dataUrl = canvas.toDataURL("image/png");
    // A single SVG 1.1 reference works in SVG readers and svg2pdf without
    // serializing the complete PNG payload twice.
    image.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", dataUrl);
    return image;
}

export function getSvgText(svgElement: SVGSVGElement): string {
    return new XMLSerializer().serializeToString(svgElement);
}

export function downloadSvg(svgElement: SVGSVGElement, filename: string): void {
    const blob = new Blob([getSvgText(svgElement)], {type: "image/svg+xml;charset=utf-8"});
    downloadBlob(blob, filename);
}

export function downloadBlob(blob: Blob, filename: string): void {
    const link = document.createElement("a");
    link.download = filename;
    const url = URL.createObjectURL(blob);
    link.href = url;
    try {
        link.click();
    } finally {
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
}

export function createSvgElement(tag: string, attrs: Record<string, string | number>): SVGElement {
    const el = document.createElementNS(SVG_NS, tag);
    setSvgAttributes(el, attrs);
    return el;
}

/** Creates a `<use>` of the element with the given ID, with the `xlink:href` that SVG 1.1 readers need. */
export function createSvgUse(id: string): SVGUseElement {
    const use = document.createElementNS(SVG_NS, "use");
    use.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", `#${id}`);
    return use;
}

export function createSvgText(text: string, x: number, y: number, attrs: Record<string, string | number> = {}): SVGTextElement {
    const el = document.createElementNS(SVG_NS, "text") as SVGTextElement;
    el.setAttribute("x", `${x}`);
    el.setAttribute("y", `${y}`);
    setSvgAttributes(el, attrs);
    el.textContent = text;
    return el;
}

// The canvas font of an SVG text, from its font attributes.
function getCanvasFont(text: SVGTextElement): string {
    const fontSize = text.getAttribute("font-size") ?? "12";
    return [text.getAttribute("font-style") ?? "normal", text.getAttribute("font-weight") ?? "normal", /^[\d.]+$/.test(fontSize) ? `${fontSize}px` : fontSize, text.getAttribute("font-family") ?? "sans-serif"].join(" ");
}

/**
 * Moves a text, and each of its lines, from the middle of the line to the
 * alphabetic baseline where Konva draws it. Konva puts the baseline half the
 * font's ascent minus its descent below the middle of the line. An SVG
 * `central` baseline is the middle of the em box instead, which is 2 px higher
 * for 28 px Courier. Use it for text that the screen draws with Konva, such as
 * annotations and the colorbar.
 */
export function placeTextOnKonvaBaseline(text: SVGTextElement): void {
    const context = document.createElement("canvas").getContext("2d");
    if (!context) return;
    context.font = getCanvasFont(text);
    // Konva measures "M", as here.
    const metrics = context.measureText("M");
    const ascent = metrics.fontBoundingBoxAscent ?? metrics.actualBoundingBoxAscent;
    const descent = metrics.fontBoundingBoxDescent ?? metrics.actualBoundingBoxDescent;
    const shift = (ascent - descent) / 2;
    if (!Number.isFinite(shift)) return;
    [text, ...text.querySelectorAll("tspan")].forEach(line => {
        if (line.hasAttribute("y")) line.setAttribute("y", `${Number(line.getAttribute("y")) + shift}`);
    });
    text.removeAttribute("dominant-baseline");
}

// The canvas baseline that matches each SVG dominant-baseline value.
const CANVAS_BASELINES: Record<string, CanvasTextBaseline> = {
    "text-before-edge": "top",
    "text-top": "top",
    hanging: "hanging",
    central: "middle",
    middle: "middle",
    "text-after-edge": "bottom",
    "text-bottom": "bottom",
    ideographic: "ideographic"
};

/**
 * Keeps the spaces of each text as the canvas draws them. AST splits a title at each "%",
 * so a piece can start with a space, which SVG drops by default. Chrome reads `xml:space`
 * only on the text element itself, not from an ancestor. svg2pdf reads it too.
 */
export function preserveSvgTextSpaces(root: SVGElement): void {
    root.querySelectorAll("text").forEach(text => text.setAttributeNS("http://www.w3.org/XML/1998/namespace", "xml:space", "preserve"));
}

/**
 * Moves each text to the alphabetic baseline, at the place where the canvas
 * draws it. A browser places an SVG baseline such as `text-before-edge` from
 * the font ascent, and a canvas places `top` from the em box: for 15 px
 * sans-serif they differ by 2 px. svg2pdf supports only the alphabetic
 * baseline exactly, so the PDF gains from this too.
 */
export function alignSvgTextBaselines(root: SVGElement): void {
    const context = document.createElement("canvas").getContext("2d");
    if (!context) return;
    root.querySelectorAll<SVGTextElement>("text").forEach(text => {
        // svgcanvas writes `text-decoration="undefined"` when the canvas has none.
        if (text.getAttribute("text-decoration") === "undefined") text.removeAttribute("text-decoration");
        const baseline = text.getAttribute("dominant-baseline") ?? text.getAttribute("alignment-baseline");
        const canvasBaseline = baseline ? CANVAS_BASELINES[baseline] : undefined;
        if (!canvasBaseline) return;
        context.font = getCanvasFont(text);
        context.textBaseline = canvasBaseline;
        // The distance from the canvas baseline up to the alphabetic baseline.
        const shift = -context.measureText(text.textContent ?? "").alphabeticBaseline;
        if (!Number.isFinite(shift)) return;
        text.setAttribute("y", `${Number(text.getAttribute("y") ?? 0) + shift}`);
        text.removeAttribute("dominant-baseline");
        text.removeAttribute("alignment-baseline");
    });
}
