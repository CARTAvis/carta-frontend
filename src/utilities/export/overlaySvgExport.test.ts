import {rs} from "@rstest/core";

import {CatalogOverlayShape} from "enums";

import {getLinedEllipseAxes, renderCatalogToSvg} from "./catalogSvgExport";
import {type ColorbarSvgOptions, getColorbarRect, renderColorbarToSvg} from "./colorbarSvgExport";
import {renderContoursToSvg} from "./contourSvgExport";
import {embedRasterAsSvgImage, namespaceSvgIds} from "./svgExport";
import {renderVectorOverlayToSvg} from "./vectorOverlaySvgExport";

test("namespaces quoted URL, inline style, and xlink references without reading path geometry", () => {
    const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
    group.id = "panel";
    group.innerHTML = `<defs><clipPath id="clip"/><linearGradient id="gradient"/><g id="source"/></defs><path d="M1,2L3,4" clip-path="url('#clip')" style='fill:url("#gradient");stroke:url(https://example.test/external.svg#gradient)'/><use/><image/>`;
    const use = group.querySelector("use")!;
    use.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", "#source");
    const dataUrl = `data:image/png;base64,${"A".repeat(4096)}`;
    group.querySelector("image")!.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", dataUrl);
    const path = group.querySelector("path")!;
    const readGeometry = rs.spyOn(path.getAttributeNode("d")!, "value", "get");
    namespaceSvgIds(group, "test");
    expect(readGeometry).not.toHaveBeenCalled();
    readGeometry.mockRestore();
    expect(path).toHaveAttribute("clip-path", `url('#${group.querySelector("clipPath")!.id}')`);
    expect(path.getAttribute("style")).toContain(`url("#${group.querySelector("linearGradient")!.id}")`);
    expect(path.getAttribute("style")).toContain("url(https://example.test/external.svg#gradient)");
    expect(use.getAttributeNS("http://www.w3.org/1999/xlink", "href")).toBe(`#${group.querySelector("defs g")!.id}`);
    expect(group.querySelector("image")!.getAttributeNS("http://www.w3.org/1999/xlink", "href")).toBe(dataUrl);
    expect(group.id).toBe("test-panel-0");
});

test("serializes one full-resolution PNG reference that SVG 1.1 readers and svg2pdf can resolve", () => {
    const canvas = document.createElement("canvas");
    const dataUrl = `data:image/png;base64,${"A".repeat(4096)}`;
    const encode = rs.spyOn(canvas, "toDataURL").mockReturnValue(dataUrl);
    const image = embedRasterAsSvgImage(canvas, 5, 7, 400, 300);
    const serializer = new XMLSerializer();
    const serialized = serializer.serializeToString(image);
    const parsed = new DOMParser().parseFromString(serialized, "image/svg+xml").documentElement;
    expect(parsed.getAttributeNS("http://www.w3.org/1999/xlink", "href")).toBe(dataUrl);
    // svg2pdf resolves xlink:href before falling back to href.
    expect(image.getAttribute("xlink:href") || image.getAttribute("href")).toBe(dataUrl);
    expect(serialized.split(dataUrl)).toHaveLength(2);
    expect(image).toHaveAttribute("width", "400");
    expect(image).toHaveAttribute("height", "300");
    const duplicated = image.cloneNode(true) as SVGImageElement;
    duplicated.setAttribute("href", dataUrl);
    expect(serializer.serializeToString(duplicated).length - serialized.length).toBeGreaterThan(dataUrl.length);
    encode.mockRestore();
});

test("catalog hexagon variants preserve the shader's quarter-turn difference", () => {
    const render = (shape: CatalogOverlayShape) =>
        renderCatalogToSvg(new Map([[1, new Float32Array([10, 20])]]), new Map([[1, shape]]), new Map([[1, 30]]), new Map([[1, "red"]]), 0, 0, new Map([[1, [{rotation: 25}]]])).querySelector("polygon")!;
    const first = render(CatalogOverlayShape.HEXAGON_LINED);
    const second = render(CatalogOverlayShape.HEXAGON_LINED_2);
    expect(first).toHaveAttribute("transform", "rotate(90,10,20) rotate(-25,10,20)");
    expect(second).toHaveAttribute("transform", "rotate(-25,10,20)");
    expect(first.getAttribute("points")).toBe(second.getAttribute("points"));
});

test("namespaces SVG resources and use references while removing duplicate layer IDs", () => {
    const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
    group.innerHTML =
        '<defs><linearGradient id="gradient"/><clipPath id="clip"><rect width="10" height="10"/></clipPath><g id="source"/></defs><g id="contours"><g id="contours"/></g><rect fill="url(#gradient)" clip-path="url(#clip)"/><use href="#source"/>';
    const other = group.cloneNode(true) as SVGGElement;
    namespaceSvgIds(group, "panel-0");
    namespaceSvgIds(other, "panel-1");
    const ids = [...group.querySelectorAll("[id]"), ...other.querySelectorAll("[id]")].map(element => element.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const panel of [group, other]) {
        expect(panel.querySelector("rect[fill]")?.getAttribute("fill")).toBe(`url(#${panel.querySelector("linearGradient")?.id})`);
        expect(panel.querySelector("rect[clip-path]")?.getAttribute("clip-path")).toBe(`url(#${panel.querySelector("clipPath")?.id})`);
        expect(panel.querySelector("use")?.getAttribute("href")).toBe(`#${panel.querySelector("defs g")?.id}`);
    }
});

describe("renderContoursToSvg", () => {
    test("renders contour paths with the supplied stroke styling", () => {
        const chunk = {vertices: new Float32Array([10, 20, 30, 40]), indexOffsets: new Int32Array([0])};
        const group = renderContoursToSvg([chunk], "#ff0000", 2, 4, 5, 7);

        const path = group.querySelector("path");
        expect(path).not.toBeNull();
        expect(path).toHaveAttribute("d", "M15.00,27.00L35.00,47.00");
        expect(path).toHaveAttribute("stroke", "#ff0000");
        expect(path).toHaveAttribute("stroke-width", "2");
        expect(path).toHaveAttribute("stroke-dasharray", "6,2");
    });

    test("does not link separate enclosed contours", () => {
        const chunk = {vertices: new Float32Array([1, 2, 3, 4, 10, 20, 30, 40]), indexOffsets: new Int32Array([0, 4])};
        const group = renderContoursToSvg([chunk], "#ffffff", 1, 0, 0, 0);

        const path = group.querySelector("path");
        expect(path).not.toBeNull();
        // Two separate sub-paths, no line connecting (3,4) to (10,20)
        expect(path).toHaveAttribute("d", "M1.00,2.00L3.00,4.00M10.00,20.00L30.00,40.00");
    });

    test("closes enclosed contour subpaths", () => {
        const chunk = {vertices: new Float32Array([10, 20, 30, 40, 10, 20]), indexOffsets: new Int32Array([0])};
        const path = renderContoursToSvg([chunk], "#ffffff", 1, 0, 0, 0).querySelector("path");

        expect(path).toHaveAttribute("d", "M10.00,20.00L30.00,40.00L10.00,20.00Z");
    });

    test("does not close an open contour whose transformed ends meet", () => {
        const chunk = {vertices: new Float32Array([0, 0, 5, 5, 10, 0]), indexOffsets: new Int32Array([0])};
        const path = renderContoursToSvg([chunk], "#fff", 1, 0, 0, 0, point => (point.x === 5 ? {x: 5, y: 5} : {x: 0, y: 0})).querySelector("path");

        expect(path).toHaveAttribute("d", "M0.00,0.00L5.00,5.00L0.00,0.00");
    });

    test("does not close a lone vertex left by a break", () => {
        const chunk = {vertices: new Float32Array([1, 1, 2, 2, 3, 3, 4, 4]), indexOffsets: new Int32Array([0])};
        const path = renderContoursToSvg([chunk], "#fff", 1, 0, 0, 0, point => (point.x === 3 ? null : {x: point.x, y: point.y})).querySelector("path");

        expect(path).toHaveAttribute("d", "M1.00,1.00L2.00,2.00M4.00,4.00");
    });

    test.each([true, false])("preserves open and closed contours when transforms reuse their input (%s)", shouldReuseInput => {
        const chunk = {vertices: new Float32Array([1, 2, 3, 4, 1, 2, 10, 20, 30, 40]), indexOffsets: new Int32Array([0, 6])};
        const original = chunk.vertices.slice();
        const output = {x: 0, y: 0};
        const path = renderContoursToSvg([chunk], "#fff", 1, 0, 0, 0, point => {
            const result = shouldReuseInput ? point : output;
            result.x = point.x * 2;
            result.y = point.y * 3;
            return result;
        }).querySelector("path");

        expect(path).toHaveAttribute("d", "M2.00,6.00L6.00,12.00L2.00,6.00ZM20.00,60.00L60.00,120.00");
        expect(chunk.vertices).toEqual(original);
    });

    test("preserves exact polyline boundaries when adjacent contours share a point", () => {
        const chunk = {vertices: new Float32Array([1, 2, 3, 4, 3, 4, 5, 6]), indexOffsets: new Int32Array([0, 4])};
        const path = renderContoursToSvg([chunk], "#fff", 1, 0, 0, 0).querySelector("path");
        expect(path).toHaveAttribute("d", "M1.00,2.00L3.00,4.00M3.00,4.00L5.00,6.00");
    });

    test("breaks a contour at invalid transformed points without mutating raw vertices", () => {
        const chunk = {vertices: new Float32Array([1, 2, 3, 4, 5, 6, 7, 8]), indexOffsets: new Int32Array([0])};
        const original = chunk.vertices.slice();
        const path = renderContoursToSvg([chunk], "#fff", 1, 0, 0, 0, point => (point.x === 3 ? null : {x: point.x * 2, y: point.y * 2})).querySelector("path");
        expect(path?.getAttribute("d")).toContain("M10.00,12.00L14.00,16.00");
        expect(path?.getAttribute("d")).not.toContain("L10.00,12.00");
        expect(chunk.vertices).toEqual(original);
    });

    test("culls transformed polylines outside the export viewport and keeps crossing lines", () => {
        const chunk = {vertices: new Float32Array([100, 100, 110, 110, -5, 5, 5, 5]), indexOffsets: new Int32Array([0, 4])};
        const group = renderContoursToSvg([chunk], "#fff", 1, 0, 0, 0, undefined, undefined, {width: 10, height: 10, margin: 1});

        expect(group.querySelectorAll("path")).toHaveLength(1);
        expect(group.querySelector("path")).toHaveAttribute("d", "M-5.00,5.00L5.00,5.00");
    });
});

describe("renderVectorOverlayToSvg", () => {
    test.each([
        {type: "number array", positions: [10, 20, 8, 0, 30, 40, 6, Math.PI / 2]},
        {type: "typed array", positions: new Float32Array([10, 20, 8, 0, 30, 40, 6, Math.PI / 2])}
    ])("renders vector lines with per-vector colors from a $type", ({positions}) => {
        const group = renderVectorOverlayToSvg(positions, 2, 1, 3, ["#00ff00", "#ff00ff"], 2, 4);

        const lines = group.querySelectorAll("line");
        expect(group).toHaveAttribute("transform", "translate(2,4)");
        expect(lines).toHaveLength(2);
        expect(lines[0]).toHaveAttribute("stroke", "#00ff00");
        expect(lines[0]).toHaveAttribute("x1", "6.00");
        expect(lines[0]).toHaveAttribute("x2", "14.00");
        expect(lines[1]).toHaveAttribute("stroke", "#ff00ff");
    });

    test("draws vector lines at their set thickness, as the shader's edge coverage adds up", () => {
        const group = renderVectorOverlayToSvg(new Float32Array([10, 20, 8, 0]), 1, 1, 3, "#00ff00", 0, 0);

        expect(group.querySelector("line")).toHaveAttribute("stroke-width", "3");
    });

    test("renders intensity plots as filled squares", () => {
        const group = renderVectorOverlayToSvg(new Float32Array([10, 20, 8, 0]), 1, 1, 3, "#00ff00", 0, 0, true);

        expect(group.querySelector("line")).toBeNull();
        expect(group.querySelector("rect")).toHaveAttribute("x", "6.00");
        expect(group.querySelector("rect")).toHaveAttribute("y", "16.00");
        expect(group.querySelector("rect")).toHaveAttribute("width", "8.00");
        expect(group.querySelector("rect")).toHaveAttribute("height", "8.00");
    });
});

describe("renderColorbarToSvg", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    const createOptions = (): ColorbarSvgOptions => ({
        colorscaleArray: [0, "#000", 1, "#fff"],
        position: "right",
        bar: {x: 100, y: 10, width: 8, height: 80, gradientVisible: true},
        ticks: {positions: [10, 50, 90], texts: ["high", "mid", "low"], visible: true, color: "#fff", width: 1, length: 4},
        numbers: {visible: true, fontFamily: "sans-serif", fontSize: 12, fontStyle: "italic", fontWeight: 700, color: "#fff", rotation: -90, gap: 10, width: 22},
        label: {text: "Jy/beam", fontFamily: "serif", fontSize: 12, fontStyle: "normal", fontWeight: 400, color: "#fff", rotation: -90},
        border: {visible: true, color: "#fff", width: 1}
    });

    test("uses deterministic gradient IDs that are scoped independently per panel", () => {
        const first = renderColorbarToSvg(createOptions());
        const second = renderColorbarToSvg(createOptions());
        expect(first.outerHTML).toBe(second.outerHTML);
        namespaceSvgIds(first, "panel-0");
        namespaceSvgIds(second, "panel-1");
        expect(first.querySelector("linearGradient")!.id).not.toBe(second.querySelector("linearGradient")!.id);
        for (const panel of [first, second]) expect(panel.querySelector("rect")).toHaveAttribute("fill", `url(#${panel.querySelector("linearGradient")!.id})`);
    });

    test("uses the colorbar store's absolute tick positions", () => {
        const group = renderColorbarToSvg(createOptions());

        const gradient = group.querySelector("linearGradient");
        const border = group.querySelectorAll("rect")[1];
        const ticks = group.querySelectorAll("line");
        const labels = group.querySelectorAll("text");
        expect(gradient).toHaveAttribute("gradientUnits", "userSpaceOnUse");
        expect(gradient).toHaveAttribute("x1", "100.5");
        expect(gradient).toHaveAttribute("y1", "9.5");
        expect(gradient).toHaveAttribute("x2", "100.5");
        expect(gradient).toHaveAttribute("y2", "89.5");
        expect(border).toHaveAttribute("stroke", "#fff");
        expect(ticks[0]).toHaveAttribute("x1", "104");
        expect(ticks[0]).toHaveAttribute("x2", "108");
        expect(ticks[0]).toHaveAttribute("y1", "10");
        expect(ticks[1]).toHaveAttribute("y1", "50");
        expect(ticks[2]).toHaveAttribute("y1", "90");
        expect(labels[1]).toHaveAttribute("x", "124");
        expect(labels[1]).toHaveAttribute("y", ticks[1].getAttribute("y1"));
        expect(labels[1]).toHaveAttribute("text-anchor", "middle");
        expect(labels[1]).toHaveAttribute("font-style", "italic");
        expect(labels[1]).toHaveAttribute("font-weight", "700");
        expect(labels[3]).toHaveAttribute("x", "146");
        expect(labels[3]).toHaveAttribute("font-family", "serif");
    });

    test.each(["right", "bottom"])("places %s tick lines and numbers at their own positions", position => {
        const options = createOptions();
        options.position = position as ColorbarSvgOptions["position"];
        options.ticks.positions = [50.3];
        options.ticks.linePositions = [50.5];
        options.ticks.texts = ["mid"];

        const group = renderColorbarToSvg(options);
        const along = position === "right" ? ["y1", "y"] : ["x1", "x"];

        expect(group.querySelector("line")).toHaveAttribute(along[0], "50.5");
        expect(group.querySelector("text")).toHaveAttribute(along[1], "50.3");
    });

    test("honors gradient, tick, and number visibility", () => {
        const options = createOptions();
        options.bar.gradientVisible = false;
        options.ticks.visible = false;
        options.numbers.visible = false;
        options.label.text = "";

        const group = renderColorbarToSvg(options);

        expect(group.querySelector("rect")).toHaveAttribute("fill", "none");
        expect(group.querySelector("line")).toBeNull();
        expect(group.querySelector("text")).toBeNull();
    });

    test("normalizes RGBA colors for SVG gradients", () => {
        const options = createOptions();
        options.colorscaleArray = [0, "rgb(0, 0, 3, 255)", 1, "rgb(255, 255, 0, 128)"];

        const stops = renderColorbarToSvg(options).querySelectorAll("stop");

        expect(stops[0]).toHaveAttribute("stop-color", "rgba(0, 0, 3, 1)");
        expect(stops[1]).toHaveAttribute("stop-color", "rgba(255, 255, 0, 0.5019607843137255)");
    });

    test("puts vertical numbers and the label on the baseline where Konva draws them", () => {
        // Konva draws a line with its alphabetic baseline (ascent - descent) / 2
        // = 3 px below the middle, which is the tick for a rotated number.
        rs.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({font: "", measureText: () => ({fontBoundingBoxAscent: 9, fontBoundingBoxDescent: 3})} as never);
        const options = createOptions();
        const group = renderColorbarToSvg(options);
        const ticks = group.querySelectorAll("line");
        const labels = group.querySelectorAll("text");

        expect(labels[1]).not.toHaveAttribute("dominant-baseline");
        expect(Number(labels[1].getAttribute("y"))).toBe(Number(ticks[1].getAttribute("y1")) + 3);
        expect(labels[1].getAttribute("transform")).toContain(`,${ticks[1].getAttribute("y1")})`);
        expect(labels[3]).not.toHaveAttribute("dominant-baseline");
    });

    // The screen puts the top of each 12 px line `gap` from the bar, and Konva
    // the baseline (ascent - descent) / 2 = 3 px below the middle of the line.
    test.each([
        ["top", "14", "10", "-3", "-25"],
        ["bottom", "26", "30", "49", "71"]
    ])("renders %s ticks and labels like the canvas", (position, expectedY1, expectedY2, expectedNumberY, expectedLabelY) => {
        rs.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({font: "", measureText: () => ({fontBoundingBoxAscent: 9, fontBoundingBoxDescent: 3})} as never);
        const options = createOptions();
        options.position = position as ColorbarSvgOptions["position"];
        options.bar = {...options.bar, width: 80, height: 20};
        options.ticks.positions = [50];
        options.ticks.texts = ["mid"];

        const group = renderColorbarToSvg(options);
        const tick = group.querySelector("line");
        const labels = group.querySelectorAll("text");

        expect(tick).toHaveAttribute("y1", expectedY1);
        expect(tick).toHaveAttribute("y2", expectedY2);
        expect(labels[0]).toHaveAttribute("y", expectedNumberY);
        expect(labels[0]).not.toHaveAttribute("transform");
        expect(labels[1]).toHaveAttribute("y", expectedLabelY);
    });

    test.each([
        [
            "right",
            ["y", "height"],
            [
                [9.5, 80],
                [49.5, 40]
            ]
        ],
        [
            "bottom",
            ["x", "width"],
            [
                [100.5, 8],
                [100.5, 4]
            ]
        ]
    ] as const)("draws a %s bar with color steps as blocks", (position, [start, length], expected) => {
        const options = {...createOptions(), position, isStepped: true, colorscaleArray: [0, "#000", 0.25, "#000", 0.75, "#fff", 1, "#fff"]};
        options.border.visible = false;
        const group = renderColorbarToSvg(options);
        const blocks = [...group.querySelectorAll("rect")];

        expect(group.querySelector("linearGradient")).toBeNull();
        expect(blocks.map(block => block.getAttribute("fill"))).toEqual(["#000", "#fff"]);
        expect(blocks.map(block => [Number(block.getAttribute(start)), Number(block.getAttribute(length))])).toEqual(expected);
    });

    test("reverses horizontal gradient direction to match the canvas", () => {
        const options = createOptions();
        options.position = "bottom";
        options.bar = {...options.bar, x: 20, y: 30, width: 80, height: 10};

        const gradient = renderColorbarToSvg(options).querySelector("linearGradient");

        expect(gradient).toHaveAttribute("x1", "100.5");
        expect(gradient).toHaveAttribute("y1", "30.5");
        expect(gradient).toHaveAttribute("x2", "20.5");
        expect(gradient).toHaveAttribute("y2", "30.5");
    });

    test.each([
        ["bottom", "30.5"],
        ["top", "29.5"]
    ])("moves a %s bar with a 1 px border by half a pixel, as the screen does", (position, y) => {
        const options = createOptions();
        options.position = position as "bottom" | "top";
        options.bar = {...options.bar, x: 20, y: 30, width: 80, height: 10};
        options.border = {...options.border, visible: true, width: 1};

        const rects = renderColorbarToSvg(options).querySelectorAll("rect");
        rects.forEach(rect => expect(rect).toHaveAttribute("y", y));
    });

    test.each([
        ["right", {x: 100, y: 10, width: 8, height: 80}, 1, {x: 100.5, y: 9.5, width: 8, height: 80}],
        ["right", {x: 100, y: 10.5, width: 8, height: 80.5}, 1, {x: 100.5, y: 10.5, width: 8, height: 80}],
        ["right", {x: 100, y: 10, width: 8, height: 80.5}, 1, {x: 100.5, y: 9.5, width: 8, height: 81}],
        ["bottom", {x: 20, y: 30, width: 80, height: 10}, 1, {x: 20.5, y: 30.5, width: 80, height: 10}],
        ["bottom", {x: 20.5, y: 30, width: 80.5, height: 10}, 0.5, {x: 20.5, y: 30.5, width: 80, height: 10}],
        // The screen mirrors a top bar's position, so the half-pixel shift is upward.
        ["top", {x: 20.5, y: 30, width: 80.5, height: 10}, 1, {x: 20.5, y: 29.5, width: 80, height: 10}],
        ["right", {x: 100, y: 10, width: 8, height: 80}, 2, {x: 100, y: 10, width: 8, height: 80}]
    ])("places a %s bar on the pixels the screen uses (%o, border %s)", (position, bar, borderWidth, expected) => {
        expect(getColorbarRect(bar, position as "right" | "top" | "bottom", borderWidth)).toEqual(expected);
    });
});

describe("renderCatalogToSvg", () => {
    test.each([
        {type: "number array", positions: [5, 6, 15, 16]},
        {type: "typed array", positions: new Float32Array([5, 6, 15, 16])}
    ])("renders enum-backed catalog shapes from a $type", ({positions}) => {
        const group = renderCatalogToSvg(new Map([[11, positions]]), new Map([[11, CatalogOverlayShape.CIRCLE_LINED]]), new Map([[11, 8]]), new Map([[11, "#123456"]]), 3, 4);

        const circles = group.querySelectorAll("circle");
        expect(group).toHaveAttribute("transform", "translate(3,4)");
        expect(circles).toHaveLength(2);
        expect(circles[0]).toHaveAttribute("stroke", "#123456");
        expect(circles[0]).toHaveAttribute("fill", "none");
        // The middle of the shader's band from radius 3 to 4.
        expect(circles[0]).toHaveAttribute("r", "3.5");
    });

    test("preserves mapped ellipse geometry and rotation in degrees", () => {
        const group = renderCatalogToSvg(
            new Map([[11, new Float32Array([10, 20])]]),
            new Map([[11, CatalogOverlayShape.ELLIPSE_LINED]]),
            new Map([[11, 12]]),
            new Map([[11, "#123456"]]),
            0,
            0,
            new Map([[11, [{size: 12, minorSize: 6, rotation: 45, lineWidth: 2}]]])
        );

        const ellipse = group.querySelector("path");
        const [outer] = getLinedEllipseAxes(12, 6, 2, 0, false);
        expect(ellipse).toHaveAttribute("d", expect.stringContaining(`a${outer.rx},${outer.ry} `));
        expect(outer.ry / outer.rx).toBeCloseTo(0.5);
        expect(ellipse).toHaveAttribute("fill", "#123456");
        expect(ellipse).toHaveAttribute("transform", "rotate(90,10,20) rotate(-45,10,20)");
    });

    test("finds the edges of a lined ellipse where the pixel shader draws them", () => {
        // A 38 px ellipse with thickness 2 at pixel ratio 1, the default style.
        // Simulating the shader gives these edges. The screen shows the outer
        // edge 12.5 px and 7.5 px from the centre.
        const [outer, inner] = getLinedEllipseAxes(38, undefined, 3, -1, false);
        expect(outer.rx).toBeCloseTo(13.06, 2);
        expect(outer.ry).toBeCloseTo(7.54, 2);
        expect(inner.rx).toBeCloseTo(10.64, 2);
        expect(inner.ry).toBeCloseTo(6.14, 2);
    });

    describe("an outlined marker with a line wider than half its size", () => {
        const render = (shape: CatalogOverlayShape, lineWidth: number) =>
            renderCatalogToSvg(new Map([[11, new Float32Array([10, 20])]]), new Map([[11, shape]]), new Map([[11, 10]]), new Map([[11, "#123456"]]), 0, 0, new Map([[11, [{lineWidth}]]])).firstElementChild!;

        // The shader draws a band from half the size inward by the line width, so the band fills the marker.
        test.each([
            CatalogOverlayShape.BOX_LINED,
            CatalogOverlayShape.CIRCLE_LINED,
            CatalogOverlayShape.HEXAGON_LINED,
            CatalogOverlayShape.HEXAGON_LINED_2,
            CatalogOverlayShape.RHOMB_LINED,
            CatalogOverlayShape.TRIANGLE_LINED_UP,
            CatalogOverlayShape.TRIANGLE_LINED_DOWN
        ])("is drawn solid: shape %s", shape => {
            const marker = render(shape, 6);
            const shapeElement = marker.matches("g") ? marker.firstElementChild! : marker;
            expect(shapeElement).toHaveAttribute("fill", "#123456");
            expect(shapeElement.getAttribute("stroke") ?? "none").toBe("none");
        });

        test.each([
            [CatalogOverlayShape.TRIANGLE_LINED_UP, -1],
            [CatalogOverlayShape.TRIANGLE_LINED_DOWN, 1]
        ])("keeps the direction of triangle %s", (shape, direction) => {
            // Triangles double the thickness, so a thickness above 5 at the default size of 10 gives a line wider than 10.
            for (const lineWidth of [4, 6, 12]) {
                const points = render(shape, lineWidth)
                    .getAttribute("points")!
                    .split(" ")
                    .map(point => point.split(",").map(Number));
                // The apex is the point furthest from the centre line y = 20, on the side of the direction.
                const apex = points.reduce((furthest, point) => (Math.abs(point[1] - 20) > Math.abs(furthest[1] - 20) ? point : furthest));
                expect(Math.sign(apex[1] - 20)).toBe(direction);
            }
        });
    });

    test("keeps each selected outline adjacent to its source glyph", () => {
        const group = renderCatalogToSvg(
            new Map([[11, new Float32Array([10, 20, 30, 40])]]),
            new Map([[11, CatalogOverlayShape.CIRCLE_LINED]]),
            new Map([[11, 12]]),
            new Map([[11, "#123456"]]),
            0,
            0,
            new Map([
                [
                    11,
                    [
                        {highlightColor: "#ff00ff", lineWidth: 1},
                        {highlightColor: "#00ffff", lineWidth: 2}
                    ]
                ]
            ])
        );

        expect(Array.from(group.children, element => element.getAttribute("data-selection-highlight"))).toEqual(["true", null, "true", null]);
        expect(Array.from(group.children, element => element.getAttribute("r"))).toEqual(["5.25", "4.25", "4.5", "2.5"]);
        expect(Array.from(group.children, element => element.getAttribute("stroke"))).toEqual(["#ff00ff", "#123456", "#00ffff", "#123456"]);
    });

    // Size 12, line width 4 and feather width 0.5. The band of the pixel shader
    // ends at the outer vertex distance and is `strokeWidth` wide across a side.
    test.each([
        {shape: CatalogOverlayShape.TRIANGLE_LINED_UP, middleVertex: 4, strokeWidth: 2},
        {shape: CatalogOverlayShape.TRIANGLE_LINED_DOWN, middleVertex: 4, strokeWidth: 2},
        {shape: CatalogOverlayShape.HEXAGON_LINED, middleVertex: 4, strokeWidth: 4 * Math.sin(Math.PI / 3)},
        {shape: CatalogOverlayShape.HEXAGON_LINED_2, middleVertex: 4, strokeWidth: 4 * Math.sin(Math.PI / 3)},
        {shape: CatalogOverlayShape.RHOMB_LINED, middleVertex: 3, strokeWidth: 4 / Math.SQRT2}
    ])("draws shape $shape on the band of the pixel shader", ({shape, middleVertex, strokeWidth}) => {
        const group = renderCatalogToSvg(new Map([[11, new Float32Array([10, 20])]]), new Map([[11, shape]]), new Map([[11, 12]]), new Map([[11, "#123456"]]), 0, 0, new Map([[11, [{lineWidth: 4, featherWidth: 0.5}]]]));
        const polygon = group.querySelector("polygon")!;
        const vertices = polygon
            .getAttribute("points")!
            .split(" ")
            .map(point => point.split(",").map(Number));

        expect(Number(polygon.getAttribute("stroke-width"))).toBeCloseTo(strokeWidth);
        vertices.forEach(([x, y]) => expect(Math.hypot(x - 10, y - 20)).toBeCloseTo(middleVertex, 1));
    });

    test.each([
        {shape: CatalogOverlayShape.CIRCLE_LINED, selector: "circle", attribute: "r", middle: 3},
        {shape: CatalogOverlayShape.BOX_LINED, selector: "rect", attribute: "width", middle: 12 - 6 / Math.SQRT2}
    ])("draws shape $shape inside the feathered edge of the pixel shader", ({shape, selector, attribute, middle}) => {
        const group = renderCatalogToSvg(new Map([[11, new Float32Array([10, 20])]]), new Map([[11, shape]]), new Map([[11, 12]]), new Map([[11, "#123456"]]), 0, 0, new Map([[11, [{lineWidth: 4, featherWidth: 0.5}]]]));

        expect(Number(group.querySelector(selector)?.getAttribute(attribute))).toBeCloseTo(middle);
    });

    test.each([
        CatalogOverlayShape.LineSegment_FILLED,
        CatalogOverlayShape.BOX_LINED,
        CatalogOverlayShape.CROSS_LINED,
        CatalogOverlayShape.X_LINED,
        CatalogOverlayShape.HEXAGON_LINED,
        CatalogOverlayShape.RHOMB_LINED,
        CatalogOverlayShape.TRIANGLE_LINED_UP,
        CatalogOverlayShape.TRIANGLE_LINED_DOWN
    ])("preserves mapped orientation for shape %s", shape => {
        const group = renderCatalogToSvg(new Map([[11, new Float32Array([10, 20])]]), new Map([[11, shape]]), new Map([[11, 12]]), new Map([[11, "#123456"]]), 0, 0, new Map([[11, [{rotation: 45}]]]));
        const isTriangle = shape === CatalogOverlayShape.TRIANGLE_LINED_UP || shape === CatalogOverlayShape.TRIANGLE_LINED_DOWN;
        expect(group.firstElementChild).toHaveAttribute("transform", `${isTriangle ? "" : "rotate(90,10,20) "}rotate(-45,10,20)`);
    });

    test("flips line-segment axes around the source center", () => {
        const group = renderCatalogToSvg(new Map([[11, new Float32Array([10, 20])]]), new Map([[11, CatalogOverlayShape.LineSegment_FILLED]]), new Map([[11, 12]]), new Map([[11, "#123456"]]), 0, 0);

        expect(group.querySelector("line")).toHaveAttribute("transform", "rotate(90,10,20)");
    });
});
