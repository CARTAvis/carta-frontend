import {cleanColormapStyle, findCustomColormap, getColormapStyleKey, getColormapStyleName, getCustomColor, getCustomColors, isColormapStyle, MIDTONES} from "./colormapStyle";

const [DARKER, , BRIGHTER] = [...MIDTONES.keys()];
function redsOf(custom: Parameters<typeof getCustomColor>[0], size: number): number[] {
    return Array.from({length: size}, (_value, i) => Math.round(getCustomColor(custom, i / (size - 1))[0]));
}

describe("the colors of the custom colormap", () => {
    test.each([
        [DARKER, 55],
        [1, 128],
        [BRIGHTER, 186]
    ])("with a gamma of %s, the gray halfway is %s", (gamma, gray) => {
        expect(redsOf({start: "#000000", end: "#ffffff", gamma}, 3)).toEqual([0, gray, 255]);
        expect(redsOf({start: "#ffffff", end: "#000000", gamma}, 3)).toEqual([255, gray, 0]);
    });

    test("brighter midtones give the eight grays of carta-frontend issue 1590", () => {
        expect(redsOf({start: "#ffffff", end: "#000000", gamma: BRIGHTER}, 8)).toEqual([255, 238, 219, 198, 173, 144, 105, 0]);
    });

    test("go through the middle color", () => {
        expect(redsOf({start: "#000000", middle: "#ff0000", end: "#000000"}, 5)).toEqual([0, 128, 255, 128, 0]);
        const {color, size} = getCustomColors({start: "#010203", middle: "#ffffff", end: "#040506"}, 3);
        expect([size, ...color]).toEqual([3, 1, 2, 3, 255, 255, 255, 255, 255, 4, 5, 6, 255]);
    });
});

describe("the styles of the favorites", () => {
    test("leave out what has no effect", () => {
        const custom = {start: "#FFF", middle: "", end: "#000000", gamma: 1};
        expect(cleanColormapStyle({colormap: "gray", inverted: false, numSteps: 0, custom})).toEqual({colormap: "gray"});
        expect(cleanColormapStyle({colormap: "custom", inverted: true, numSteps: 8, custom})).toEqual({colormap: "custom", inverted: true, numSteps: 8, custom: {start: "#ffffff", end: "#000000"}});
    });

    test("have the name of the colormap as the key only without settings", () => {
        expect(getColormapStyleKey({colormap: "gray", inverted: false})).toBe("gray");
        expect(getColormapStyleKey({colormap: "gray", inverted: true})).not.toBe("gray");
        // The menus have the colormaps of one color in a group of their own.
        expect(getColormapStyleKey({colormap: "Red"})).not.toBe("Red");
    });

    test("have a name with the settings", () => {
        expect(getColormapStyleName({colormap: "gray", inverted: true, numSteps: 8})).toBe("gray, inverted, 8 steps");
        expect(getColormapStyleName({colormap: "custom", custom: {start: "#000000", end: "#ffffff", gamma: BRIGHTER}})).toBe("custom, brighter");
    });

    test("find a custom colormap by its colors, and then by its name", () => {
        const [first, second, other] = [
            {name: "first", start: "#000000", end: "#ffffff"},
            {name: "second", start: "#000000", end: "#ffffff"},
            {name: "other", start: "#000000", end: "#ff0000"}
        ];
        const list = [first, second, other];
        expect(findCustomColormap(list, {start: "#000", middle: "", end: "#FFFFFF", gamma: 1})).toBe(first);
        expect(findCustomColormap(list, {name: "second", start: "#000000", end: "#ffffff"})).toBe(second);
        // The colors of a workspace of someone else can have the same name.
        expect(findCustomColormap(list, {name: "second", start: "#000000", end: "#ff0000"})).toBe(other);
        expect(findCustomColormap(list, {start: "#000000", end: "#ffffff", gamma: 2.2})).toBeUndefined();
    });

    test.each([
        [{colormap: "gray"}, true],
        [{colormap: "gray", inverted: true, numSteps: 8}, true],
        [{colormap: "custom", custom: {start: "#000", end: "#fff", gamma: 2.2}}, true],
        ["gray", false],
        [null, false],
        [{colormap: "unknown"}, false],
        [{colormap: "gray", numSteps: 1}, false],
        [{colormap: "custom"}, false],
        [{colormap: "custom", custom: {start: "x", end: "#fff"}}, false],
        [{colormap: "custom", custom: {start: "#000", end: "#fff", gamma: 0}}, false]
    ])("%j can be used: %s", (value, isValid) => {
        expect(isColormapStyle(value)).toBe(isValid);
    });
});
