import {afterEach, describe, expect, test} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {runInAction} from "mobx";

import {SystemType} from "enums";
// Load the stores first, because of circular imports
import {AppStore, OverlaySettings} from "stores";
import {configureAstOverlayWcs, getAstOverlayStyle} from "utilities/ast/overlay";

import {nativeFrameSetOf, useRealAst} from "../../ast_wrapper/realAst.testUtils";
import * as AST from "../../ast_wrapper/wrapper";
import {type FrameInfo, FrameStore} from "../index";

const {AXIS_LINEAR, AXIS_SPECTRAL, AXIS_LONGITUDE, AXIS_LATITUDE, AXIS_TIME} = CARTA.AxisKind;
const SIZE = 10;

const RA = {type: "RA---TAN", unit: "deg", kind: AXIS_LONGITUDE, value: 40, step: -0.001};
const DEC = {type: "DEC--TAN", unit: "deg", kind: AXIS_LATITUDE, value: 30, step: 0.001};
const FREQ = {type: "FREQ", unit: "Hz", kind: AXIS_SPECTRAL, value: 1e9, step: 1e6};
const TIME = {type: "TIME", unit: "s", kind: AXIS_TIME, value: 0, step: 10, zeroMjd: 60000, values: [0, 10]};
const OFFSET = {type: "OFFSET", unit: "arcsec", kind: AXIS_LINEAR, value: 0, step: 1};
const UU = {type: "UU---SIN", unit: "lambda", kind: AXIS_LINEAR, value: 0, step: 5};
const VV = {...UU, type: "VV---SIN"};

function openImage(axes: (typeof RA & {zeroMjd?: number; values?: number[]})[], axesNumbers: object, selectedAxes?: CARTA.ImageAxesSelection.$Properties, astFrameSet?: string): FrameStore {
    const cards = [
        `NAXIS   = ${axes.length}`,
        ...axes.flatMap(({type, unit, value, step}, i) => [`NAXIS${i + 1}  = ${SIZE}`, `CTYPE${i + 1}  = '${type}'`, `CUNIT${i + 1}  = '${unit}'`, `CRPIX${i + 1}  = 1`, `CRVAL${i + 1}  = ${value}`, `CDELT${i + 1}  = ${step}`])
    ];
    return new FrameStore({
        fileId: 0,
        directory: "",
        hdu: "",
        fileInfo: {name: "", type: CARTA.FileType.FITS},
        fileInfoExtended: {
            dimensions: axes.length,
            width: SIZE,
            height: SIZE,
            depth: axes.length > 2 && !selectedAxes ? SIZE : 1,
            stokes: 1,
            axesNumbers: {spatialX: 0, spatialY: 0, spectral: 0, stokes: 0, depth: 0, ...axesNumbers},
            astFrameSet: astFrameSet ?? nativeFrameSetOf(cards),
            description: {
                axes: axes.map(({kind, type, unit, value, zeroMjd, values}) => ({kind, type, unit, length: SIZE, referencePixel: 0, referenceValue: value, zeroMjd, values})),
                selectedAxes,
                isSpectralAxisLinear: true
            }
        },
        fileFeatureFlags: 0,
        renderMode: 0,
        beamTable: [],
        lelExpr: false,
        generated: false
    } as unknown as FrameInfo);
}

function openPv() {
    return openImage([OFFSET, FREQ], {spatialX: 1, spectral: 2});
}

function openSky() {
    return openImage([RA, DEC], {spatialX: 1, spatialY: 2});
}

/** What the overlay draws: the labels of the pixel (4, 5), and the style */
function drawn(frame: FrameStore) {
    const settings = OverlaySettings.Instance;
    const wcs = AST.copy(frame.wcsInfo!)!;
    try {
        configureAstOverlayWcs(wcs, frame, settings, frame.hasSquarePixels ? 1 : 2);
        const position = AST.transformPoint(wcs, 4, frame.hasSquarePixels ? 5 : 2.5);
        const style = getAstOverlayStyle(settings.global.styleString(frame), frame, settings, {filename: ""});
        return {
            ticks: [AST.format(wcs, 1, position.x), AST.format(wcs, 2, position.y)],
            titles: [1, 2].map(axis => new RegExp(`Label\\(${axis}\\)="([^"]*)"`).exec(style)?.[1]),
            style
        };
    } finally {
        AST.deleteObject(wcs);
    }
}

const PIXELS = {ticks: ["4", "5"], titles: ["X coordinate (pixel)", "Y coordinate (pixel)"]};

// These tests use the real AST, because the frame that it shows decides what the user sees.
describe("the coordinate system Image", () => {
    useRealAst();
    const {global} = AppStore.Instance.overlaySettings;

    afterEach(() => {
        runInAction(() => global.restoreSystem(SystemType.Auto));
        AppStore.Instance.overlaySettings.clearDefaults();
    });

    const planes: [string, () => FrameStore][] = [
        ["a PV image", openPv],
        ["a cube with the declination as the channels", () => openImage([RA, FREQ, DEC], {spatialX: 1, spatialY: 3, spectral: 2, depth: 3})],
        ["a waterfall", () => openImage([FREQ, TIME], {spectral: 1}, {x: 0, y: 1})],
        ["a plane of right ascension and frequency", () => openImage([RA, DEC, FREQ], {spatialX: 1, spatialY: 2, spectral: 3}, {x: 0, y: 2})],
        ["a UV image", () => openImage([UU, VV], {spatialX: 1, spatialY: 2})]
    ];

    describe.each([
        ["with", true],
        ["without", false]
    ])("%s a sky image", (_with, hasSkyImage) => {
        test.each(planes)("shows %s in pixels, and its own coordinates again afterwards", async (_name, open) => {
            if (hasSkyImage) {
                openSky();
            }
            const frame = open();
            expect([frame.isNormalImage, frame.hasOnlyOwnWorldCoordinates]).toEqual([false, true]);
            runInAction(() => (frame.cursorInfo = frame.getCursorInfo({x: 4, y: 5})));
            const before = drawn(frame);
            const cursor = frame.cursorInfo?.infoWCS;
            const world = AST.transformPoint(frame.wcsInfo!, 4, 5);
            expect(cursor).toBeTruthy();
            expect(before.titles).not.toEqual(PIXELS.titles);

            await global.setSystem(SystemType.Image);
            expect(drawn(frame)).toMatchObject(PIXELS);
            expect(drawn(frame).style).not.toContain("Abbrev");
            expect(frame.cursorInfo?.infoWCS).toBeUndefined();
            expect(frame.cursorInfo?.posImageSpace).toEqual({x: 4, y: 5});
            // Calculations still have the world coordinates.
            frame.setOffsetCenter(4, 5);
            expect(AST.transformPoint(frame.wcsInfo!, 4, 5)).toEqual(world);

            await global.setSystem(SystemType.Auto);
            expect(drawn(frame)).toEqual(before);
            expect(frame.cursorInfo?.infoWCS).toEqual(cursor);
        });
    });

    test("names the system of the file for images that keep their own coordinates", async () => {
        const [sky, pv, turned, plane] = [openSky(), ...[0, 1, 3].map(i => planes[i][1]())];
        const systems = () => [sky, pv, turned, plane].map(frame => global.getSystemName(frame));
        await global.setSystem(SystemType.FK5);
        expect(systems()).toEqual([SystemType.FK5, undefined, SystemType.ICRS, SystemType.ICRS]);
        expect(drawn(turned).titles[0]).toBe("Right ascension (ICRS)");
        await global.setSystem(SystemType.Image);
        expect(systems()).toEqual(Array(4).fill(SystemType.Image));
    });

    test("shows a sky image with pixels that are not square in pixels", async () => {
        const frame = openImage([RA, {...DEC, step: 0.002}], {spatialX: 1, spatialY: 2});
        expect(frame.hasSquarePixels).toBe(false);
        await global.setSystem(SystemType.Image);
        expect(drawn(frame)).toMatchObject(PIXELS);
    });

    test("keeps a change of the spectral unit for the other systems", async () => {
        const frame = openPv();
        await global.setSystem(SystemType.Image);
        const inPixels = drawn(frame);
        AST.set(frame.wcsInfo!, "Unit(2)=GHz");
        expect(drawn(frame)).toEqual(inPixels);
        await global.setSystem(SystemType.Auto);
        expect(drawn(frame).ticks[1]).toBe("1.005");
    });

    describe("in the menus", () => {
        test("a PV image has only its own coordinates and pixels, and keeps the sky system of the others", async () => {
            const [sky, pv] = [openSky(), openPv()];
            const choices = (frame: FrameStore) => Object.values(SystemType).filter(system => global.canChooseSystem(system, frame));
            expect(choices(sky)).toHaveLength(7);
            expect(choices(pv)).toEqual([SystemType.Auto, SystemType.Image]);

            await global.chooseSystem(SystemType.FK5, sky);
            expect([global.getShownSystem(sky), global.getShownSystem(pv)]).toEqual([SystemType.FK5, SystemType.Auto]);
            await global.chooseSystem(SystemType.Auto, pv);
            expect(global.system).toBe(SystemType.FK5);

            await global.chooseSystem(SystemType.Image, pv);
            expect([global.getShownSystem(sky), global.getShownSystem(pv)]).toEqual([SystemType.Image, SystemType.Image]);
            await global.chooseSystem(SystemType.Auto, pv);
            expect(global.system).toBe(SystemType.FK5);

            await global.chooseSystem(SystemType.Auto, sky);
            expect(global.system).toBe(SystemType.Auto);
        });

        test("a PV image goes back to Auto from the pixels of a workspace", async () => {
            const pv = openPv();
            await global.setSystem(SystemType.FK5);
            await global.setSystem(SystemType.Image);
            global.restoreSystem(SystemType.Image);
            await global.chooseSystem(SystemType.Auto, pv);
            expect(global.system).toBe(SystemType.Auto);
        });

        test("an image without coordinates has no choice of its own", () => {
            const frame = openImage([OFFSET, FREQ], {spatialX: 1, spectral: 2}, undefined, "");
            expect([frame.isPVImage, frame.hasOnlyOwnWorldCoordinates]).toEqual([true, false]);
        });
    });
});
