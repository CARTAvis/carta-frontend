import {readFileSync} from "fs";
import {resolve} from "path";

import {COLOR_MAPS_ALL, COLOR_MAPS_MONO, COLOR_MAPS_SELECTED, NUM_TEXTURE_COLOR_MAPS} from "./constants";

describe("colormaps", () => {
    test("have as many rows in the picture as names, with the colors of one hue at the end", () => {
        const picture = readFileSync(resolve(__dirname, "../../static/allmaps.png"));
        const height = picture.readUInt32BE(20); // The header of a PNG file
        expect(height % NUM_TEXTURE_COLOR_MAPS).toBe(0);
        expect(COLOR_MAPS_ALL.slice(NUM_TEXTURE_COLOR_MAPS)).toEqual([...COLOR_MAPS_MONO.keys()]);
    });

    test("are all in the menu, once", () => {
        expect(new Set(COLOR_MAPS_SELECTED).size).toBe(COLOR_MAPS_SELECTED.length);
        expect(COLOR_MAPS_SELECTED.slice().sort()).toEqual(COLOR_MAPS_ALL.slice(0, NUM_TEXTURE_COLOR_MAPS).sort());
    });
});
