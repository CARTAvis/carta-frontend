import {rs} from "@rstest/core";
import {jsPDF} from "jspdf";
import {readFileSync} from "node:fs";
import {resolve} from "node:path";

import {addPdfUnicodeFont, canShowTextInPdf, needsPdfUnicodeFont, PDF_UNICODE_FONT} from "./pdfFont";

function readFont(name: string): Buffer {
    return readFileSync(resolve("node_modules/@expo-google-fonts/arimo", name));
}
const FONT_FILES = {normal: "400Regular/Arimo_400Regular.ttf", bold: "700Bold/Arimo_700Bold.ttf"};

function createSvg(...texts: string[]): SVGSVGElement {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.innerHTML = texts.join("");
    return svg;
}

describe("PDF fonts", () => {
    let fetchMock: ReturnType<typeof rs.fn>;
    let addedFonts: unknown[];

    beforeEach(() => {
        fetchMock = rs.fn(async (url: URL) => {
            const file = readFont(`${url}`.includes("700") ? FONT_FILES.bold : FONT_FILES.normal);
            return {ok: true, arrayBuffer: async () => file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength)};
        });
        rs.stubGlobal("fetch", fetchMock);
        rs.stubGlobal(
            "FontFace",
            class {
                constructor(
                    public family: string,
                    _file: ArrayBuffer,
                    public descriptors: FontFaceDescriptors
                ) {}
                load = async () => this;
            }
        );
        addedFonts = [];
        Object.defineProperty(document, "fonts", {configurable: true, value: {add: (font: unknown) => addedFonts.push(font)}});
    });

    afterEach(() => {
        rs.unstubAllGlobals();
        Reflect.deleteProperty(document, "fonts");
    });

    test.each([
        ["Jy/beam 30° Å µ ×", false, true],
        ["α Ω 10⁻⁶ 0.5′ 2″ − ± ≤", true, true],
        ["M⊙", true, false],
        ["星系", true, false]
    ])("tells which font shows %s", (text, shouldNeedFont, canShow) => {
        expect(needsPdfUnicodeFont(text)).toBe(shouldNeedFont);
        expect(canShowTextInPdf(text)).toBe(canShow);
    });

    test.each(Object.entries(FONT_FILES))("knows letters that the %s font has", (_style, file) => {
        const pdf = new jsPDF();
        pdf.addFileToVFS("font.ttf", readFont(file).toString("binary"));
        pdf.addFont("font.ttf", "test", "normal");
        const {codeMap} = (pdf.getFont("test", "normal") as any).metadata.cmap.unicode;
        const missing: string[] = [];
        for (let code = 0x100; code < 0x10000; code++) {
            const isSurrogate = code >= 0xd800 && code < 0xe000;
            if (!isSurrogate && canShowTextInPdf(String.fromCharCode(code)) && !codeMap[code]) {
                missing.push(code.toString(16));
            }
        }
        expect(missing).toEqual([]);
    });

    test("loads no font for texts of the base fonts", async () => {
        const svg = createSvg('<text font-family="helvetica">Jy/beam</text>');
        await addPdfUnicodeFont(new jsPDF(), svg);
        expect(fetchMock).not.toHaveBeenCalled();
        expect(svg.querySelector("text")).toHaveAttribute("font-family", "helvetica");
    });

    test("loads only the weights that the texts need", async () => {
        const pdf = new jsPDF();
        const svg = createSvg('<text font-family="times" font-style="italic" font-weight="700">α</text>', '<text font-family="times" font-weight="400">beta</text>');
        await addPdfUnicodeFont(pdf, svg);
        expect(fetchMock).toHaveBeenCalledTimes(1);
        expect(pdf.getFontList()[PDF_UNICODE_FONT]).toEqual(["bold"]);
        expect(addedFonts).toMatchObject([{family: PDF_UNICODE_FONT, descriptors: {weight: "bold"}}]);
        const [greek, latin] = svg.querySelectorAll("text");
        expect(["font-family", "font-style", "font-weight"].map(name => greek.getAttribute(name))).toEqual([PDF_UNICODE_FONT, "normal", "bold"]);
        expect(latin).toHaveAttribute("font-family", "times");
    });

    test("fails when the font does not arrive", async () => {
        fetchMock.mockResolvedValue({ok: false, status: 404});
        await expect(addPdfUnicodeFont(new jsPDF(), createSvg("<text>α</text>"))).rejects.toThrow("404");
    });
});
