import {afterEach, beforeEach, describe, expect, test} from "@rstest/core";
import Ajv from "ajv";
import {CARTA} from "carta-protobuf";
import {runInAction} from "mobx";
import type {Point2D} from "models";

import {NumberFormatType, SystemType} from "enums";
import {CatalogApiService} from "services";
// Load the stores first, because of circular imports
import {AppStore, CatalogOnlineQueryConfigStore} from "stores";

import {useRealAst} from "../../ast_wrapper/realAst.testUtils";
import * as AST from "../../ast_wrapper/wrapper";
import type {FrameStore} from "../index";

import {drawnOverlay, FK4_1975, FK5_1975, GALACTIC, ICRS, openSkyImage} from "./frame.testUtils";

const WORKSPACE_SCHEMA = require("carta-schemas/workspace_schema_100.json");

const CENTER = {x: 50, y: 50};
const DEGREES = {x: NumberFormatType.Degrees, y: NumberFormatType.Degrees};
const SEXAGESIMAL = {x: NumberFormatType.HMS, y: NumberFormatType.DMS};

// These tests use the real AST, because it converts the coordinates.
describe("the coordinate system AUTO", () => {
    useRealAst();
    const appStore = AppStore.Instance;
    const {overlaySettings, imageViewConfigStore} = appStore;
    const {global, numbers} = overlaySettings;

    const open = (...skies: (typeof ICRS)[]) =>
        skies.map((sky, fileId) => {
            const frame = openSkyImage({sky, fileId});
            runInAction(() => imageViewConfigStore.addFrame(frame));
            return frame;
        });

    const close = (frame: FrameStore) => {
        runInAction(() => imageViewConfigStore.removeFrame(frame.frameInfo.fileId));
        overlaySettings.updateDefaultsAfterClose(frame);
    };

    /** Everything that names or shows the coordinates of an image must agree. */
    const shownBy = (frame: FrameStore) => {
        frame.cursorInfo = frame.getCursorInfo(CENTER);
        const {ticks, titles, style} = drawnOverlay(frame);
        const region = frame.genRegionWcsProperties(CARTA.RegionType.POINT, [CENTER], 0);
        return {
            system: global.getSystemName(frame),
            titles,
            ticks,
            style,
            region,
            cursor: frame.cursorInfo?.infoWCS,
            center: AST.transformPoint(frame.wcsInfoForTransformation!, CENTER.x, CENTER.y),
            formats: frame.shownFormats
        };
    };

    const degreesAt = (frame: FrameStore, {x, y}: Point2D = CENTER) => {
        const point = AST.transformPoint(frame.wcsInfo!, x, y);
        const {x: longitude, y: latitude} = AST.normalizeCoordinates(frame.wcsInfo!, point.x, point.y);
        return [(longitude * 180) / Math.PI, (latitude * 180) / Math.PI];
    };

    beforeEach(() => runInAction(() => global.restoreSystem(SystemType.Auto)));

    afterEach(() => {
        appStore.clearSpatialReference();
        runInAction(() => {
            imageViewConfigStore.removeAllImages();
            numbers.setCustomFormat(false);
        });
        overlaySettings.clearDefaults();
    });

    test.each([
        ["galactic first", [GALACTIC, ICRS]],
        ["ICRS first", [ICRS, GALACTIC]]
    ])("shows each image in the system of its file, %s", (_name, skies) => {
        const frames = open(...skies);
        const galactic = shownBy(frames[skies.indexOf(GALACTIC)]);
        const icrs = shownBy(frames[skies.indexOf(ICRS)]);

        expect(galactic).toMatchObject({system: SystemType.Galactic, titles: ["Galactic longitude", "Galactic latitude"], formats: DEGREES});
        expect(icrs).toMatchObject({system: SystemType.ICRS, titles: ["Right ascension (ICRS)", "Declination (ICRS)"], formats: SEXAGESIMAL});
        expect(galactic.style).toContain("System=GALACTIC");
        expect(galactic.cursor?.x).toMatch(/^149\.31/);
        expect(icrs.cursor?.x).toMatch(/^2:40:00/);
        expect(galactic.region).toMatch(/GALACTIC.*149\.31/);
        expect(icrs.region).toMatch(/ICRS.*2:40:00/);
        expect((galactic.center.x * 180) / Math.PI).toBeCloseTo(149.316, 4);
        expect((icrs.center.x * 180) / Math.PI).toBeCloseTo(40, 4);
    });

    test("does not change an image when another one opens or closes", () => {
        const [galactic] = open(GALACTIC);
        const before = shownBy(galactic);
        const icrs = openSkyImage({fileId: 1});
        runInAction(() => imageViewConfigStore.addFrame(icrs));
        expect(shownBy(galactic)).toEqual(before);
        const icrsBefore = shownBy(icrs);
        close(galactic);
        expect(shownBy(icrs)).toEqual(icrsBefore);
    });

    test("keeps the equinox of FK4 for the image that has it", () => {
        const [fk4, icrs] = open(FK4_1975, ICRS);
        expect(degreesAt(fk4)).toEqual([expect.closeTo(39.62, 6), expect.closeTo(29.89, 6)]);
        expect(AST.getString(fk4.wcsInfo!, "Equinox")).toBe("1975.0");
        expect(shownBy(fk4).titles[0]).toContain("FK4");
        expect(degreesAt(icrs)).toEqual([expect.closeTo(40, 6), expect.closeTo(30, 6)]);
    });

    test("comes back after FK5, which all images show", async () => {
        const frames = open(FK4_1975, GALACTIC, ICRS);
        const before = frames.map(shownBy);
        await global.setSystem(SystemType.FK5);
        const systems = frames.map(shownBy).map(({system, formats}) => [system, formats]);
        expect(systems).toEqual(frames.map(() => [SystemType.FK5, SEXAGESIMAL]));
        expect(frames.map(frame => AST.getString(frame.wcsInfo!, "Equinox"))).toEqual(["2000.0", "2000.0", "2000.0"]);
        await global.setSystem(SystemType.Auto);
        expect(frames.map(shownBy)).toEqual(before);
        expect(degreesAt(frames[0])).toEqual([expect.closeTo(39.62, 6), expect.closeTo(29.89, 6)]);
    });

    test.each([
        ["a galactic", GALACTIC, SystemType.Galactic],
        ["an FK4", FK4_1975, SystemType.FK4]
    ])("shows a matched image in the system of %s reference", (_name, sky, system) => {
        const [reference, matched] = open(sky, ICRS);
        const before = shownBy(matched);
        const referenceBefore = shownBy(reference);

        expect(matched.setSpatialReference(reference)).toBe(true);
        expect(shownBy(matched)).toMatchObject({system, titles: referenceBefore.titles, formats: referenceBefore.formats});
        // The same pixel of the reference has the same coordinates.
        const pixel = matched.spatialTransform!.transformCoordinate(CENTER, true);
        const [expected, actual] = [degreesAt(reference, pixel), degreesAt(matched)];
        expect(actual).toEqual([expect.closeTo(expected[0], 4), expect.closeTo(expected[1], 4)]);
        expect(shownBy(reference)).toEqual(referenceBefore);

        matched.clearSpatialReference();
        expect(shownBy(matched)).toEqual(before);
    });

    describe("with images of other equinoxes", () => {
        // From astropy, for the positions in the headers
        const fk5InJ2000 = [40.0, 30.0];
        const fk4InB1950 = [39.24914, 29.78251];
        const near = ([x, y]: number[]) => [expect.closeTo(x, 4), expect.closeTo(y, 4)];

        test.each([
            ["FK5", SystemType.FK5, FK5_1975, fk5InJ2000, "2000.0"],
            ["FK4", SystemType.FK4, FK4_1975, fk4InB1950, "1950.0"]
        ])("shows the standard equinox of a chosen %s, and in AUTO that of the file", async (_name, system, sky, expected, equinox) => {
            for (const skies of [
                [sky, ICRS],
                [ICRS, sky]
            ]) {
                const frames = open(...skies);
                const frame = frames[skies.indexOf(sky)];
                const before = frames.map(shownBy);
                expect(degreesAt(frame)).toEqual(near(sky.position!));

                await global.setSystem(system);
                expect(degreesAt(frame)).toEqual(near(expected));
                frames.forEach(({wcsInfo}) => expect(AST.getString(wcsInfo!, "Equinox")).toBe(equinox));
                expect(drawnOverlay(frame).style).toMatch(new RegExp(`Equinox=[BJ]${equinox}`));
                // The cursor and the regions have the same equinox as the axes.
                const {x, y} = frame.getCursorInfo(CENTER).infoWCS!;
                const region = AST.getWCSValueFromFormattedString(frame.wcsInfoForTransformation!, {x, y});
                expect([(region.x * 180) / Math.PI, (region.y * 180) / Math.PI]).toEqual([expect.closeTo(expected[0], 2), expect.closeTo(expected[1], 2)]);

                await global.setSystem(SystemType.Auto);
                expect(frames.map(shownBy)).toEqual(before);
                runInAction(() => imageViewConfigStore.removeAllImages());
                overlaySettings.clearDefaults();
            }
        });

        test("shows a matched image with the equinox of its reference, and both with the standard one of a chosen system", async () => {
            const [matched, reference] = open(ICRS, FK5_1975);
            expect(matched.setSpatialReference(reference)).toBe(true);
            const equinoxes = () => [reference, matched].map(({wcsInfo}) => AST.getString(wcsInfo!, "Equinox"));
            const fileEquinox = AST.getString(reference.wcsInfo!, "Equinox");
            expect(Number(fileEquinox)).toBeCloseTo(1975, 2);
            expect(equinoxes()).toEqual([fileEquinox, fileEquinox]);
            expect(degreesAt(matched)).toEqual(near(FK5_1975.position!));
            await global.setSystem(SystemType.FK5);
            expect(equinoxes()).toEqual(["2000.0", "2000.0"]);
            expect(degreesAt(matched)).toEqual(near(fk5InJ2000));
        });

        test.each([
            [SystemType.Auto, FK5_1975.position!],
            [SystemType.FK5, fk5InJ2000]
        ])("ignores the equinox and the epoch that an older workspace saved, with the system %s", (system, expected) => {
            const [frame] = open(FK5_1975);
            const config = overlaySettings.toConfig();
            // The schema accepts both values.
            const global = {...config.global, system, defaultEquinox: "B1875.0", defaultEpoch: "9999.5"};
            const validateWidget = new Ajv({strictTypes: false}).compile({$ref: "#/definitions/layout-carta-widget", definitions: WORKSPACE_SCHEMA.definitions});
            expect(validateWidget({type: "component", id: "image-view", widgetSettings: {wcsOverlay: {...config, global}}})).toBe(true);
            expect(overlaySettings.applyConfig({...config, global})).toEqual([]);
            expect(degreesAt(frame)).toEqual(near(expected));
            expect(shownBy(frame).style).not.toMatch(/1875|9999/);
            expect(Object.keys(overlaySettings.toConfig().global)).toEqual(Object.keys(config.global));
        });

        test.each([SystemType.Auto, SystemType.FK5, SystemType.Image])("sends the center of a catalog query in J2000 and ICRS while the system is %s", async system => {
            const [fk5] = open(FK5_1975);
            appStore.setActiveImage(imageViewConfigStore.getImage(0));
            await global.setSystem(system);
            const queryStore = CatalogOnlineQueryConfigStore.Instance;
            runInAction(() => (queryStore.centerPixelCoord = {...CENTER}));
            expect(queryStore.activeFrame).toBe(fk5);
            const centerOf = (type: "simbad" | "vizier") => {
                const {x, y} = CatalogApiService.captureQuery(type)!.center;
                return [x, y];
            };
            expect(centerOf("simbad")).toEqual(near([40, 30]));
            expect(centerOf("vizier")).toEqual(near(fk5InJ2000));
        });
    });

    test("keeps the number format that the user chose for all images", () => {
        const [galactic, icrs] = open(GALACTIC, ICRS);
        numbers.setCustomFormat(true, galactic.shownFormats);
        expect([galactic.shownFormats, icrs.shownFormats]).toEqual([DEGREES, DEGREES]);
        numbers.setCustomFormat(false);
        expect(icrs.shownFormats).toEqual(SEXAGESIMAL);
    });

    test.each([
        ["a galactic", GALACTIC, ICRS],
        ["an ICRS", ICRS, GALACTIC]
    ])("shows %s image as before when a workspace is restored without the file of the image that was opened last", (_name, sky, lastSky) => {
        const [frame] = open(sky, lastSky);
        const before = shownBy(frame);
        const config = overlaySettings.toConfig();
        runInAction(() => imageViewConfigStore.removeAllImages());
        overlaySettings.clearDefaults();

        const [restored] = open(sky);
        overlaySettings.applyConfig(config);
        expect(numbers.hasCustomFormat).toBe(false);
        expect(shownBy(restored)).toEqual(before);
    });

    test("ignores the default system that a workspace saved for all images", () => {
        const [galactic, icrs] = open(GALACTIC, ICRS);
        const before = [galactic, icrs].map(shownBy);
        const config = overlaySettings.toConfig();
        // Before, all images were shown in this system.
        overlaySettings.applyConfig({...config, global: {...config.global, defaultSystem: SystemType.Galactic}, numbers: {...config.numbers, formatX: DEGREES.x, formatY: DEGREES.y}});
        expect([galactic, icrs].map(shownBy)).toEqual(before);
    });
});
