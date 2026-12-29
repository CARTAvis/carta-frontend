import type {jsPDF} from "jspdf";

/** The font for texts with letters that the base fonts of a PDF lack. It has the letter widths of Helvetica. */
export const PDF_UNICODE_FONT = "arimo";

/** Matches the first letter that needs {@link PDF_UNICODE_FONT}. The base fonts have those of Latin-1 only. */
const OUTSIDE_BASE_FONTS = /[^\u0000-\u00ff]/u;

/**
 * Matches a letter that {@link PDF_UNICODE_FONT} lacks. The test compares the ranges with the font files.
 * Combining marks and scripts from right to left are left out, because jsPDF does not lay them out.
 */
const OUTSIDE_UNICODE_FONT =
    /[^\u0000-\u02ff\u0370-\u0377\u037a-\u037f\u0384-\u038a\u038c\u038e-\u03a1\u03a3-\u0482\u048a-\u052f\u1e00-\u1eff\u2000-\u200a\u2010-\u2027\u2030-\u205e\u2070\u2071\u2074-\u208e\u2090-\u209c\u20a0-\u20be\u2100-\u214f\u2190-\u2195\u2202\u2206\u220f\u2211\u2212\u2215\u2219\u221a\u221e\u222b\u2248\u2260\u2261\u2264\u2265]/u;

export function needsPdfUnicodeFont(text: string): boolean {
    return OUTSIDE_BASE_FONTS.test(text);
}

/** Whether a PDF can show a text as text. Other texts, such as Chinese ones, must be pictures. */
export function canShowTextInPdf(text: string): boolean {
    return !needsPdfUnicodeFont(text) || !OUTSIDE_UNICODE_FONT.test(text);
}

async function fetchFile(url: URL): Promise<ArrayBuffer> {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`the font for the PDF cannot be loaded (${response.status})`);
    }
    return response.arrayBuffer();
}

function toBinaryString(file: ArrayBuffer): string {
    const bytes = new Uint8Array(file);
    const parts: string[] = [];
    for (let i = 0; i < bytes.length; i += 0x8000) {
        parts.push(String.fromCharCode(...bytes.subarray(i, i + 0x8000)));
    }
    return parts.join("");
}

function isBold(text: Element): boolean {
    const weight = text.getAttribute("font-weight");
    return weight === "bold" || Number(weight) >= 600;
}

/** Sets {@link PDF_UNICODE_FONT} for the texts that need it, and loads its files only then. jsPDF embeds only the letters used. */
export async function addPdfUnicodeFont(pdf: jsPDF, svg: SVGSVGElement): Promise<void> {
    const texts = [...svg.querySelectorAll("text")].filter(text => needsPdfUnicodeFont(text.textContent ?? ""));
    const addFont = async (url: URL, name: string, style: string) => {
        const file = await fetchFile(url);
        pdf.addFileToVFS(name, toBinaryString(file));
        pdf.addFont(name, PDF_UNICODE_FONT, style);
        // svg2pdf measures the texts in the browser to center them, so the browser needs the font, too.
        document.fonts.add(await new FontFace(PDF_UNICODE_FONT, file, {weight: style}).load());
    };
    await Promise.all([
        texts.some(text => !isBold(text)) && addFont(new URL("@expo-google-fonts/arimo/400Regular/Arimo_400Regular.ttf", import.meta.url), "Arimo-Regular.ttf", "normal"),
        texts.some(isBold) && addFont(new URL("@expo-google-fonts/arimo/700Bold/Arimo_700Bold.ttf", import.meta.url), "Arimo-Bold.ttf", "bold")
    ]);
    for (const text of texts) {
        text.setAttribute("font-family", PDF_UNICODE_FONT);
        text.setAttribute("font-weight", isBold(text) ? "bold" : "normal");
        // The italic files are not loaded.
        text.setAttribute("font-style", "normal");
    }
}
