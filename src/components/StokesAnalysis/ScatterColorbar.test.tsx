import {rs} from "@rstest/core";

import {drawScatterColorbar, getColorbarTicks, getScatterColorbarWidth} from "./ScatterColorbar";

describe("the colorbar of the scatter plot", () => {
    test.each<[number, number, string[]]>([
        [1, 1.95, ["1.0", "1.2", "1.4", "1.6", "1.8"]],
        [-12, 31, ["-10", "0", "10", "20", "30"]],
        [230.5381, 230.5389, ["230.5382", "230.5384", "230.5386", "230.5388"]],
        [3, 3, []],
        [Infinity, -Infinity, []]
    ])("has round ticks from %d to %d", (min, max, texts) => {
        expect(getColorbarTicks(min, max).map(({text}) => text)).toEqual(texts);
    });

    function draw(from: number, to: number, bottom = 110) {
        const fills: string[] = [];
        const texts: [string, number][] = [];
        const ctx = {
            fillRect: () => fills.push(ctx.fillStyle),
            fillText: (text: string, _x: number, y: number) => texts.push([text, y]),
            ...Object.fromEntries(["beginPath", "moveTo", "lineTo", "stroke", "save", "translate", "rotate", "restore"].map(name => [name, rs.fn()])),
            fillStyle: ""
        };
        drawScatterColorbar(ctx as unknown as CanvasRenderingContext2D, {from, to, label: "Frequency (GHz)", getColor: position => position.toFixed(2)}, 0, 10, bottom);
        return {fills, texts};
    }

    test("has the highest value at the top, whichever end of the colormap it has", () => {
        const up = draw(0, 10);
        expect([up.fills[0], up.fills.at(-1)]).toEqual(["1.00", "0.00"]);
        const down = draw(10, 0);
        expect([down.fills[0], down.fills.at(-1)]).toEqual(["0.00", "1.00"]);
        expect(up.texts.slice(0, -1)).toEqual(down.texts.slice(0, -1));
        expect(up.texts[0]).toEqual(["0", 110]);
        expect(up.texts.at(-1)?.[0]).toBe("Frequency (GHz)");
    });

    test("is wider for longer numbers, which must not cover the label", () => {
        const [short, long] = [getScatterColorbarWidth({from: 0, to: 5}), getScatterColorbarWidth({from: 0.99999, to: 0.999985})];
        expect(getColorbarTicks(0.999985, 0.99999)[0].text).toBe("0.999985");
        expect(long - short).toBe(7 * 7);
    });

    test("leaves out numbers that would overlap, and draws nothing without a range", () => {
        expect(draw(0, 10, 50).texts.length).toBeLessThan(draw(0, 10).texts.length);
        expect(draw(5, 5).fills).toEqual([]);
    });
});
