import {describe, expect, test} from "@rstest/core";
import Ajv from "ajv";

import {useRealAst} from "../../ast_wrapper/realAst.testUtils";

import {FK5_1975, GALACTIC, ICRS, openSkyImage, PIXEL_ARCSEC} from "./frame.testUtils";
import {describeOtherImage, imageContentsOf, isFileChanged} from "./index";

const WORKSPACE_SCHEMA = require("carta-schemas/workspace_schema_100.json");

describe("the contents of an image", () => {
    useRealAst();

    const contentsOf = (...options: Parameters<typeof openSkyImage>) => imageContentsOf(openSkyImage(...options));

    test("has the corners in ICRS, whatever the system and the order of the axes", () => {
        const contents = contentsOf({depth: 5});
        expect(contents).toMatchObject({width: 101, height: 101, depth: 5, stokes: 1, unit: "Jy/beam", spectralRange: {first: 1e11, last: 1.04e11, type: "FREQ", unit: "Hz"}});
        const half = (50 * PIXEL_ARCSEC) / 3600;
        const cos = Math.cos(Math.PI / 6);
        const corners = [
            [40 + half / cos, 30 - half],
            [40 - half / cos, 30 + half],
            [40 - half / cos, 30 - half]
        ];
        contents.skyPositions!.forEach((position, i) => expect(position).toEqual([expect.closeTo(corners[i][0], 3), expect.closeTo(corners[i][1], 3)]));
        const swapped = contentsOf({isDeclinationFirst: true, steps: [PIXEL_ARCSEC, PIXEL_ARCSEC]}).skyPositions!;
        // The last pixel of the first row is in the north.
        expect(swapped[2]).toEqual([expect.closeTo(40 - half / cos, 3), expect.closeTo(30 + half, 3)]);
        for (const sky of [FK5_1975, GALACTIC]) {
            const center = contentsOf({sky, referencePixel: {x: 0, y: 0}}).skyPositions![0];
            expect(center).toEqual([expect.closeTo(40, 3), expect.closeTo(30, 3)]);
        }
    });

    test.each([
        ["the same", {}, undefined],
        ["a shift of a hundredth of a pixel", {declination: 30 + (0.01 * PIXEL_ARCSEC) / 3600}, undefined],
        ["a shift of half a pixel", {declination: 30 + (0.5 * PIXEL_ARCSEC) / 3600}, "other coordinates"],
        ["another system", {sky: GALACTIC}, "other coordinates"],
        ["another unit", {unit: "K"}, "another unit"],
        ["another number of channels", {depth: 4}, "another size and other coordinates"],
        ["all of it", {depth: 4, unit: "K"}, "another size, other coordinates and another unit"]
    ])("is compared with that of %s", (_name, options, expected) => {
        // As a workspace saves it
        const saved = JSON.parse(JSON.stringify(contentsOf({depth: 5})));
        expect(describeOtherImage(saved, contentsOf({depth: 5, sky: ICRS, ...options}))).toBe(expected);
    });

    test("passes the workspace schema, also with a corner outside the sky", () => {
        const validate = new Ajv({strictTypes: false}).compile(WORKSPACE_SCHEMA.definitions.file.properties.contents);
        const contents = contentsOf({depth: 5, steps: [-7000, 7000], sky: {types: ["RA---SIN", "DEC--SIN"], cards: []}});
        expect(contents.skyPositions).toContain(null);
        expect(validate(JSON.parse(JSON.stringify(contents)))).toBe(true);
        expect(describeOtherImage(contents, contents)).toBeUndefined();
    });

    test("goes back to the first polarization if the image does not have the computed one", () => {
        const frame = openSkyImage();
        for (const stokes of [14, 5, -100]) {
            frame.setChannels(0, stokes, false);
            expect(frame.requiredStokes).toBe(0);
        }
    });

    test("tells a file that was only written again", () => {
        const contents = contentsOf();
        const saved = {...contents, fileSize: 100, date: 5};
        const now = {...saved, date: 6};
        expect([describeOtherImage(saved, now), isFileChanged(saved, now), isFileChanged(saved, saved), isFileChanged(contents, now)]).toEqual([undefined, true, false, false]);
    });
});
