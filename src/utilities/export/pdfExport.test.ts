import {rs} from "@rstest/core";
import {jsPDF} from "jspdf";
import {svg2pdf} from "svg2pdf.js";

import {downloadPdf, prepareSvgForPdf} from "./pdfExport";

rs.mock("svg2pdf.js", () => ({svg2pdf: rs.fn()}));

test.each([
    [16000, 8000],
    [8000, 16000],
    [16000, 16000],
    [2000, 1000]
])("fits a %s by %s SVG into the PDF page without changing raster resolution", async (width, height) => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", String(width));
    svg.setAttribute("height", String(height));
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    svg.innerHTML = `<image x="0" y="0" width="${width}" height="${height}" href="data:image/png;base64,pixels"/>`;
    const scale = Math.min(1, 14400 / Math.max(width, height));
    const save = rs.fn();
    rs.mocked(svg2pdf).mockImplementation(async (element, pdf, options) => {
        expect(pdf.internal.pageSize.getWidth()).toBeCloseTo(width * scale);
        expect(pdf.internal.pageSize.getHeight()).toBeCloseTo(height * scale);
        expect(options).toMatchObject({width: width * scale, height: height * scale});
        expect(element).toHaveAttribute("width", String(width * scale));
        expect(element).toHaveAttribute("height", String(height * scale));
        expect(element).toHaveAttribute("viewBox", `0 0 ${width} ${height}`);
        expect(element.querySelector("image")).toHaveAttribute("width", String(width));
        expect(element.querySelector("image")).toHaveAttribute("height", String(height));
        expect(element.querySelector("image")).toHaveAttribute("href", "data:image/png;base64,pixels");
        pdf.save = save;
        return pdf;
    });
    await downloadPdf(svg, "image.pdf");
    expect(save).toHaveBeenCalledWith("image.pdf");
    expect(svg).toHaveAttribute("width", String(width));
    expect(svg).toHaveAttribute("height", String(height));
});

test("compresses the embedded raster and its alpha mask", async () => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "10");
    svg.setAttribute("height", "10");
    // A 2×2 PNG with partially transparent red pixels.
    const png = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAYAAABytg0kAAAAFUlEQVR4nGP8z8DQwMDAwMAEIkAYABglAYOd/VRoAAAAAElFTkSuQmCC";
    const save = rs.fn();
    rs.mocked(svg2pdf).mockImplementation(async (_element, pdf) => {
        pdf.addImage(png, "PNG", 0, 0, 2, 2);
        const images = Array.from(pdf.output().matchAll(/\/Subtype \/Image\b([\s\S]*?)\nstream\r?\n/g), ([, dictionary]) => dictionary);
        expect(images).toHaveLength(2);
        const raster = images.find(dictionary => !dictionary.includes("/DeviceGray"));
        expect(raster).toMatch(/\/SMask \d+ 0 R/);
        expect(raster).toContain("/Filter /FlateDecode");
        expect(images.find(dictionary => dictionary.includes("/DeviceGray"))).toContain("/Filter /FlateDecode");
        pdf.save = save;
        return pdf;
    });
    await downloadPdf(svg, "image.pdf");
    expect(save).toHaveBeenCalledWith("image.pdf");
});

test("declares the colors of the PDF as sRGB", async () => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "10");
    svg.setAttribute("height", "10");
    const save = rs.fn();
    let output = "";
    rs.mocked(svg2pdf).mockImplementation(async (_element, pdf) => {
        pdf.setFillColor(255, 0, 0);
        pdf.rect(0, 0, 5, 5, "F");
        output = pdf.output();
        pdf.save = save;
        return pdf;
    });
    await downloadPdf(svg, "image.pdf");

    const profileId = output.match(/\/DefaultRGB \[\/ICCBased (\d+) 0 R\]/)?.[1];
    expect(profileId).toBeDefined();
    expect(output).toMatch(new RegExp(`\\n${profileId} 0 obj\\n<<[^>]*\\/N 3`));
    const intentId = output.match(/\/OutputIntents \[(\d+) 0 R\]/)?.[1];
    expect(output).toMatch(new RegExp(`\\n${intentId} 0 obj\\n<< \\/Type \\/OutputIntent \\/S \\/GTS_PDFA1 .*\\/DestOutputProfile ${profileId} 0 R >>`));
});

// The entries of each resource dictionary of a PDF, with the text of each value.
function resourceDictionaries(output: string): Record<string, string>[] {
    return [...output.matchAll(/\d+ 0 obj\n<<\n(\/ProcSet[\s\S]*?)\nendobj/g)].map(([, body]) => {
        // `body` starts inside the dictionary, so its entries are at depth 0.
        const entries: Record<string, string> = {};
        let depth = 0;
        let isInArray = false;
        let key = "";
        let start = 0;
        for (let i = 0; i < body.length; i++) {
            if (body.startsWith("<<", i)) {
                if (depth++ === 0) start = i + 2;
                i++;
            } else if (body.startsWith(">>", i)) {
                if (--depth === 0) entries[key] = body.slice(start, i).trim();
                i++;
            } else if (depth === 0 && body[i] === "[") {
                isInArray = true;
            } else if (depth === 0 && body[i] === "]") {
                isInArray = false;
            } else if (depth === 0 && !isInArray && body[i] === "/") {
                key = /^\/(\w+)/.exec(body.slice(i))![1];
                i += key.length;
            }
        }
        return entries;
    });
}

test("puts the sRGB DefaultRGB color space in the resources, not among the images", async () => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "10");
    svg.setAttribute("height", "10");
    let output = "";
    rs.mocked(svg2pdf).mockImplementation(async (_element, pdf) => {
        // A 1×1 red PNG.
        pdf.addImage("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFBQIAX8jx0gAAAABJRU5ErkJggg==", "PNG", 0, 0, 5, 5);
        output = pdf.output();
        pdf.save = rs.fn();
        return pdf;
    });
    await downloadPdf(svg, "image.pdf");

    const [resources] = resourceDictionaries(output);
    expect(resources).toBeDefined();
    expect(resources.XObject).toMatch(/^\/I0 \d+ 0 R$/);
    expect(resources.ColorSpace).toMatch(/^\/DefaultRGB \[\/ICCBased \d+ 0 R\]$/);
});

test("names the sRGB profile as the color space of each RGB image, and keeps soft masks gray", async () => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "10");
    svg.setAttribute("height", "10");
    let output = "";
    rs.mocked(svg2pdf).mockImplementation(async (_element, pdf) => {
        // A 2 by 1 PNG with a transparent pixel, as the raster export has.
        pdf.addImage("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAABCAYAAAD0In+KAAAADUlEQVR4nGP4z8AARgAO+gL+9R5MqQAAAABJRU5ErkJggg==", "PNG", 0, 0, 2, 1);
        output = pdf.output();
        pdf.save = rs.fn();
        return pdf;
    });
    await downloadPdf(svg, "image.pdf");

    const profileId = output.match(/\/ICCBased (\d+) 0 R/)?.[1];
    expect(profileId).toBeDefined();
    // A reader that ignores DefaultRGB for images still shows sRGB.
    const images = Array.from(output.matchAll(/\/Subtype \/Image[\s\S]*?\/ColorSpace (\S+(?: \d+ 0 R\])?)/g), match => match[1]);
    expect(images).toEqual([`[/ICCBased ${profileId} 0 R]`, "/DeviceGray"]);
});

describe("prepareSvgForPdf", () => {
    test("inlines channel-map references while preserving viewport clips, transforms, text, and resource references", () => {
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.innerHTML = `<defs><g id="source"><defs><clipPath id="clip"><rect width="100" height="80"/></clipPath></defs><g transform="scale(1,-1) translate(0,-80)" clip-path="url(#clip)"><line x1="10" x2="70" y1="40" y2="40" stroke="red"/><text x="75" y="70" font-family="Helvetica" dominant-baseline="central">Long annotation</text></g></g></defs>
            <svg x="5" y="7" width="100" height="80" viewBox="0 0 100 80" overflow="hidden"><use href="#source"/></svg>
            <svg x="115" y="7" width="100" height="80" overflow="hidden"><use href="#source" x="2" y="3" transform="rotate(10)" opacity="0.5"/></svg>`;
        const original = svg.outerHTML;
        const pdfSvg = prepareSvgForPdf(svg);
        expect(pdfSvg.querySelector("use")).toBeNull();
        const viewports = pdfSvg.querySelectorAll("svg");
        expect(viewports).toHaveLength(2);
        viewports.forEach(viewport => {
            expect(viewport).toHaveAttribute("overflow", "hidden");
            expect(viewport).toHaveAttribute("width", "100");
            const clip = viewport.querySelector("clipPath")!;
            expect(viewport.querySelector("g[clip-path]")).toHaveAttribute("clip-path", `url(#${clip.id})`);
            expect(viewport.querySelector("g[clip-path]")).toHaveAttribute("transform", "scale(1,-1) translate(0,-80)");
            expect(viewport.querySelector("text")).toHaveAttribute("font-family", "helvetica");
            expect(viewport.querySelector("text")).toHaveAttribute("alignment-baseline", "central");
            expect(viewport.querySelector("text")).toHaveTextContent("Long annotation");
        });
        expect(viewports[1].firstElementChild).toHaveAttribute("transform", "rotate(10) translate(2,3)");
        expect(viewports[1].firstElementChild).toHaveAttribute("opacity", "0.5");
        const ids = [...pdfSvg.querySelectorAll("[id]")].map(element => element.id);
        expect(new Set(ids).size).toBe(ids.length);
        expect(svg.outerHTML).toBe(original);
    });

    test.each([false, true])("renders repeated axis-aligned lines without zero-area PDF Form clipping (vertical=%s)", async isVertical => {
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("width", "220");
        svg.setAttribute("height", "100");
        const coordinates = isVertical ? 'x1="40" x2="40" y1="10" y2="70"' : 'x1="10" x2="70" y1="40" y2="40"';
        svg.innerHTML = `<defs><g id="line"><line ${coordinates} stroke="red" stroke-width="2"/></g></defs><svg width="100" height="100" overflow="hidden"><use href="#line"/></svg><svg x="110" width="100" height="100" overflow="hidden"><use href="#line"/></svg>`;
        const secondUse = svg.querySelectorAll("use")[1];
        secondUse.removeAttribute("href");
        secondUse.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", "#line");
        const pdf = new jsPDF({unit: "pt", format: [220, 100], orientation: "landscape"});
        const lineTo = rs.spyOn(pdf, "lineTo");
        const actualSvg2pdf = (await rs.importActual<{svg2pdf: typeof svg2pdf}>("svg2pdf.js/dist/svg2pdf.es.min.js")).svg2pdf;
        await actualSvg2pdf(prepareSvgForPdf(svg), pdf, {width: 220, height: 100});
        expect(lineTo).toHaveBeenCalledTimes(2);
        expect(pdf.output()).not.toContain("/Subtype /Form");
    });

    test("maps annotation fonts to jsPDF font families", () => {
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        for (const fontFamily of ["Helvetica", "Times", "Courier", "sans-serif", "courier new", "palatino", "'Courier New', monospace", "sans-serif, Courier New"]) {
            const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
            text.setAttribute("font-family", fontFamily);
            svg.appendChild(text);
        }

        const pdfSvg = prepareSvgForPdf(svg);
        const fontFamilies = [...pdfSvg.querySelectorAll("text")].map(text => text.getAttribute("font-family"));

        expect(fontFamilies).toEqual(["helvetica", "times", "courier", "sans-serif", "courier", "times", "courier", "courier"]);
        expect(svg.querySelector("text")?.getAttribute("font-family")).toBe("Helvetica");
    });

    test("keeps raster images at their pixel positions", () => {
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        const image = document.createElementNS("http://www.w3.org/2000/svg", "image");
        image.setAttribute("x", "42");
        svg.appendChild(image);

        const pdfSvg = prepareSvgForPdf(svg);

        // A shifted raster falls between device pixels and is resampled.
        expect(pdfSvg.querySelector("image")).toHaveAttribute("x", "42");
    });
});
