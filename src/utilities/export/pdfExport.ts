import {jsPDF} from "jspdf";
import {svg2pdf} from "svg2pdf.js";

import {addPdfUnicodeFont} from "./pdfFont";
import {createSrgbIccProfile} from "./srgbIccProfile";
import {createSvgElement, namespaceSvgIds} from "./svgExport";

const PDF_FONT_FAMILIES: Record<string, string> = {
    helvetica: "helvetica",
    times: "times",
    courier: "courier",
    "courier new": "courier",
    palatino: "times"
};

export function prepareSvgForPdf(svgElement: SVGSVGElement): SVGSVGElement {
    const pdfSvg = svgElement.cloneNode(true) as SVGSVGElement;
    // svg2pdf puts <use> targets in Form XObjects with inferred clipping bounds.
    // Those bounds can omit line strokes, unmeasured text, and flipped AST grids.
    // Inline our reusable groups instead, retaining the enclosing tile viewport.
    const sources = new Map([...pdfSvg.querySelectorAll<SVGGElement>("defs > g[id]")].map(source => [source.id, source]));
    pdfSvg.querySelectorAll<SVGUseElement>("use").forEach((use, index) => {
        const href = use.getAttribute("href") ?? use.getAttributeNS("http://www.w3.org/1999/xlink", "href");
        const source = href?.startsWith("#") ? sources.get(href.slice(1)) : undefined;
        if (!source) return;
        const content = source.cloneNode(true) as SVGGElement;
        namespaceSvgIds(content, `pdf-use-${index}`);
        const group = createSvgElement("g", {});
        for (const attribute of Array.from(use.attributes)) {
            if (!["href", "x", "y", "width", "height"].includes(attribute.localName)) group.setAttributeNS(attribute.namespaceURI, attribute.name, attribute.value);
        }
        const translation = `translate(${use.getAttribute("x") ?? 0},${use.getAttribute("y") ?? 0})`;
        group.setAttribute("transform", `${use.getAttribute("transform") ?? ""} ${translation}`.trim());
        group.appendChild(content);
        use.replaceWith(group);
    });
    const referencedIds = new Set(
        [...pdfSvg.querySelectorAll<SVGUseElement>("use")]
            .map(use => use.getAttribute("href") ?? use.getAttributeNS("http://www.w3.org/1999/xlink", "href"))
            .filter((href): href is string => Boolean(href?.startsWith("#")))
            .map(href => href.slice(1))
    );
    sources.forEach(source => {
        if (!referencedIds.has(source.id)) source.remove();
    });
    pdfSvg.querySelectorAll("defs").forEach(definitions => {
        if (!definitions.childNodes.length) definitions.remove();
    });
    const baselineMap: Record<string, string> = {
        "text-before-edge": "text-top",
        "text-after-edge": "bottom",
        central: "central"
    };

    pdfSvg.querySelectorAll<SVGTextElement>("text").forEach(textElement => {
        const dominantBaseline = textElement.getAttribute("dominant-baseline");
        const alignmentBaseline = dominantBaseline ? baselineMap[dominantBaseline] : undefined;
        if (alignmentBaseline) {
            textElement.setAttribute("alignment-baseline", alignmentBaseline);
        }
        textElement.removeAttribute("dominant-baseline");

        const fontFamily = textElement
            .getAttribute("font-family")
            ?.split(",")
            .map(family =>
                family
                    .trim()
                    .replace(/^['"]|['"]$/g, "")
                    .toLowerCase()
            )
            .map(family => PDF_FONT_FAMILIES[family])
            .find(Boolean);
        if (fontFamily) {
            textElement.setAttribute("font-family", fontFamily);
        }
    });

    return pdfSvg;
}

/**
 * Declares that the RGB colors of the PDF are sRGB, as on the screen. Without a
 * profile, each viewer shows DeviceRGB its own way: macOS Preview on a wide-gamut
 * display, for one, shows the raster more saturated. The profile is the
 * document's output intent, the DefaultRGB color space of every resource
 * dictionary, and the color space of each RGB image.
 */
export function addSrgbColorProfile(pdf: jsPDF): void {
    const internal = pdf.internal as unknown as {
        events: {subscribe: (event: string, handler: () => void) => void};
        newObject: () => number;
        newObjectDeferred: () => number;
        newObjectDeferredBegin: (id: number, doOutput: boolean) => number;
        putStream: (options: {data: string; additionalKeyValues: {key: string; value: string | number}[]; objectId?: number}) => void;
        write: (...lines: string[]) => void;
    };
    let profileId: number | undefined;
    let intentId: number | undefined;
    // Reserve the profile's object while the pages are written, so that the
    // resource dictionaries of form objects, written before the page's, can
    // refer to it.
    internal.events.subscribe("putPage", () => {
        profileId ??= internal.newObjectDeferred();
    });
    internal.events.subscribe("putResources", () => {
        if (profileId === undefined) return;
        const profile = createSrgbIccProfile();
        internal.newObjectDeferredBegin(profileId, true);
        internal.putStream({data: String.fromCharCode(...profile), additionalKeyValues: [{key: "N", value: 3}], objectId: profileId});
        internal.write("endobj");
        intentId = internal.newObject();
        internal.write(`<< /Type /OutputIntent /S /GTS_PDFA1 /OutputConditionIdentifier (sRGB IEC61966-2.1) /Info (sRGB IEC61966-2.1) /DestOutputProfile ${profileId} 0 R >>`);
        internal.write("endobj");
    });
    // jsPDF writes no event inside a resource dictionary except within its
    // /XObject entry. This handler closes that entry and opens /ColorSpace,
    // which jsPDF's own `>>` then closes. It must run after every other
    // handler, such as the one that lists the images, so it subscribes only
    // when the resources are written, after the images subscribe.
    // jsPDF writes each RGB image through putStream. Name the profile as its
    // color space, because a reader may apply DefaultRGB to vector colors only.
    const putStream = internal.putStream;
    internal.putStream = options => {
        if (profileId !== undefined) {
            for (const entry of options.additionalKeyValues ?? []) {
                if (entry.key === "ColorSpace" && entry.value === "/DeviceRGB") entry.value = `[/ICCBased ${profileId} 0 R]`;
            }
        }
        putStream(options);
    };
    let isSubscribed = false;
    internal.events.subscribe("putResources", () => {
        if (isSubscribed || profileId === undefined) return;
        isSubscribed = true;
        internal.events.subscribe("putXobjectDict", () => internal.write(">>", "/ColorSpace <<", `/DefaultRGB [/ICCBased ${profileId} 0 R]`));
    });
    internal.events.subscribe("putCatalog", () => {
        if (intentId !== undefined) internal.write(`/OutputIntents [${intentId} 0 R]`);
    });
}

/** Converts an SVG document to a vector PDF and downloads it. */
export async function downloadPdf(svgElement: SVGSVGElement, filename: string): Promise<void> {
    (await makePdf(svgElement)).save(filename);
}

/** Returns the PDF as base64. */
export async function getPdfBase64(svgElement: SVGSVGElement): Promise<string> {
    const uri = (await makePdf(svgElement)).output("datauristring");
    return uri.slice(uri.indexOf(",") + 1);
}

async function makePdf(svgElement: SVGSVGElement): Promise<jsPDF> {
    const pdfSvg = prepareSvgForPdf(svgElement);
    const svgWidth = Number(pdfSvg.getAttribute("width"));
    const svgHeight = Number(pdfSvg.getAttribute("height"));
    // jsPDF limits page dimensions to 14,400 points. Scale the viewport, retaining
    // the original viewBox and embedded PNG pixels for full-resolution rendering.
    const scale = Math.min(1, 14400 / Math.max(svgWidth, svgHeight));
    const width = svgWidth * scale;
    const height = svgHeight * scale;
    if (!pdfSvg.hasAttribute("viewBox")) pdfSvg.setAttribute("viewBox", `0 0 ${svgWidth} ${svgHeight}`);
    pdfSvg.setAttribute("width", `${width}`);
    pdfSvg.setAttribute("height", `${height}`);
    const pdf = new jsPDF({
        orientation: width > height ? "landscape" : "portrait",
        unit: "pt",
        compress: true,
        format: [width, height]
    });
    addSrgbColorProfile(pdf);
    await addPdfUnicodeFont(pdf, pdfSvg);

    await svg2pdf(pdfSvg, pdf, {x: 0, y: 0, width, height});
    return pdf;
}
