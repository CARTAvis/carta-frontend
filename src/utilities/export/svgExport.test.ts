import {rs} from "@rstest/core";

import {alignSvgTextBaselines, placeTextOnKonvaBaseline, preserveSvgTextSpaces} from "./svgExport";

describe("alignSvgTextBaselines", () => {
    const fonts: string[] = [];

    beforeEach(() => {
        fonts.length = 0;
        // jsdom has no canvas. The mock measures each baseline as a fixed
        // distance above the alphabetic baseline of a 15 px font.
        const offsets: Record<string, number> = {top: -12, middle: -4.5, bottom: 3};
        const context = {
            font: "",
            textBaseline: "alphabetic",
            measureText() {
                fonts.push(this.font);
                return {alphabeticBaseline: offsets[this.textBaseline]};
            }
        };
        rs.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(context as never);
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("moves each text to the alphabetic baseline at the place the canvas draws it", () => {
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.innerHTML = `<text x="5" y="20" dominant-baseline="text-before-edge" font-size="15" font-family="sans-serif">top</text>
            <text y="20" alignment-baseline="central" font-style="italic" font-weight="bold" font-size="15px" font-family="serif">middle</text>
            <text y="20" dominant-baseline="text-after-edge">bottom</text>
            <text y="20" text-decoration="undefined">alphabetic</text>`;

        alignSvgTextBaselines(svg);

        const texts = [...svg.querySelectorAll("text")];
        expect(texts.map(text => text.getAttribute("y"))).toEqual(["32", "24.5", "17", "20"]);
        texts.forEach(text => {
            expect(text).not.toHaveAttribute("dominant-baseline");
            expect(text).not.toHaveAttribute("alignment-baseline");
            expect(text).not.toHaveAttribute("text-decoration");
        });
        expect(fonts).toEqual(["normal normal 15px sans-serif", "italic bold 15px serif", "normal normal 12px sans-serif"]);
    });

    test("keeps a baseline that the canvas cannot measure", () => {
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.innerHTML = `<text y="20" dominant-baseline="mathematical">x</text>`;

        alignSvgTextBaselines(svg);

        expect(svg.querySelector("text")).toHaveAttribute("y", "20");
        expect(svg.querySelector("text")).toHaveAttribute("dominant-baseline", "mathematical");
    });
});

describe("placeTextOnKonvaBaseline", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("moves the text and each line from the middle of the line to Konva's baseline", () => {
        const fonts: string[] = [];
        const context = {
            font: "",
            measureText(text: string) {
                fonts.push(`${this.font}|${text}`);
                return {fontBoundingBoxAscent: 21, fontBoundingBoxDescent: 5};
            }
        };
        rs.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(context as never);
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.innerHTML = `<text x="5" y="20" font-size="28" font-family="Courier" font-weight="bold" dominant-baseline="central"><tspan x="5" y="20">one</tspan><tspan x="5" y="50">two</tspan></text>`;
        const text = svg.querySelector("text")!;

        placeTextOnKonvaBaseline(text);

        // (21 - 5) / 2 = 8 px below the middle of each line, measured on "M" as Konva does.
        expect(fonts).toEqual(["normal bold 28px Courier|M"]);
        expect(text).toHaveAttribute("y", "28");
        expect([...text.querySelectorAll("tspan")].map(span => span.getAttribute("y"))).toEqual(["28", "58"]);
        expect(text).not.toHaveAttribute("dominant-baseline");
    });
});

describe("preserveSvgTextSpaces", () => {
    test("marks each text to keep its spaces, as the canvas draws them", () => {
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.innerHTML = "<text> ”quoted”</text><g><text>a  b</text></g>";
        preserveSvgTextSpaces(svg);

        const texts = svg.querySelectorAll("text");
        expect(texts).toHaveLength(2);
        texts.forEach(text => expect(text.getAttributeNS("http://www.w3.org/XML/1998/namespace", "space")).toBe("preserve"));
        expect(new XMLSerializer().serializeToString(svg)).toContain('<text xml:space="preserve"> ”quoted”</text>');
    });
});
