import {createSvgCanvas} from "./svgCanvas";

describe("createSvgCanvas", () => {
    test("keeps lines and texts at the places of the canvas, with the y axis up", () => {
        const {canvas, group} = createSvgCanvas(200, 100);
        const context = canvas.getContext("2d")!;
        expect([context.canvas.width, context.canvas.height]).toEqual([200, 100]);
        context.scale(1, -1);
        context.translate(0, -100);
        context.strokeStyle = "#ff0000";
        context.lineWidth = 3;
        context.beginPath();
        context.moveTo(10, 20);
        context.lineTo(30, 40);
        context.stroke();
        context.font = "italic 12px times";
        context.textAlign = "center";
        context.fillStyle = "#0000ff";
        context.save();
        context.translate(50, 60);
        context.scale(1, -1);
        context.fillText("5 µJy", 0, 0);
        context.restore();
        context.clearRect(0, 0, 200, 100);

        const [path, text] = group.children;
        expect(group.children).toHaveLength(2);
        expect([path.getAttribute("d"), path.getAttribute("stroke"), path.getAttribute("stroke-width")]).toEqual(["M10,80L30,60", "#ff0000", "3"]);
        expect(text.textContent).toBe("5 µJy");
        expect(["transform", "text-anchor", "font-family", "font-size", "font-style", "font-weight", "fill"].map(name => text.getAttribute(name))).toEqual(["matrix(1,0,0,1,50,40)", "middle", "times", "12", "italic", null, "#0000ff"]);
    });
});
