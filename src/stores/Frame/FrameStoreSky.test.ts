import {afterEach, describe, expect, rs, test} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {runInAction} from "mobx";
import type {Point2D} from "models";

import {Polarizations, SystemType} from "enums";
import {GetIntensityConversion, GetIntensityOptions} from "models/Spectral/SpectralDefinition";
// Load the stores first, because of circular imports
import {AppStore, CatalogOnlineQueryConfigStore} from "stores";
import {getRulerDistanceText} from "utilities/region/ruler";

import {nativeFrameSetOf, useRealAst} from "../../ast_wrapper/realAst.testUtils";
import * as AST from "../../ast_wrapper/wrapper";
import {CompassAnnotationStore, type FrameInfo, FrameStore} from "../index";

const SIZE = 101;
const PIXEL_ARCSEC = 2;

interface ImageOptions {
    declination?: number;
    /** From 0. The middle of the image if it is left out */
    referencePixel?: Point2D;
    /** The sizes of the pixels in arcsec. The east is to the left if the first one is negative. */
    steps?: [number, number];
    isDeclinationFirst?: boolean;
    unit?: string;
    depth?: number;
    beamTable?: CARTA.Beam.$Properties[];
}

function openImage({declination = 30, referencePixel = {x: 50, y: 50}, steps = [-PIXEL_ARCSEC, PIXEL_ARCSEC], isDeclinationFirst = false, unit = "Jy/beam", depth = 1, beamTable = []}: ImageOptions = {}): FrameStore {
    const pixels = [referencePixel.x, referencePixel.y];
    const sky = [
        {type: "RA---TAN", value: 40, kind: CARTA.AxisKind.AXIS_LONGITUDE},
        {type: "DEC--TAN", value: declination, kind: CARTA.AxisKind.AXIS_LATITUDE}
    ];
    const axes = [
        ...(isDeclinationFirst ? sky.reverse() : sky).map((axis, i) => ({...axis, unit: "deg", pixel: pixels[i], step: steps[i] / 3600, length: SIZE})),
        ...(depth > 1 ? [{type: "FREQ", value: 1e11, kind: CARTA.AxisKind.AXIS_SPECTRAL, unit: "Hz", pixel: 0, step: 1e9, length: depth}] : [])
    ];
    const cards = [
        `NAXIS   = ${axes.length}`,
        ...axes.flatMap(({type, unit: axisUnit, pixel, value, step, length}, i) => [
            `NAXIS${i + 1}  = ${length}`,
            `CTYPE${i + 1}  = '${type}'`,
            `CUNIT${i + 1}  = '${axisUnit}'`,
            `CRPIX${i + 1}  = ${pixel + 1}`,
            `CRVAL${i + 1}  = ${value}`,
            `CDELT${i + 1}  = ${step}`
        ]),
        "RADESYS = 'ICRS'"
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
            depth,
            stokes: 1,
            axesNumbers: {spatialX: isDeclinationFirst ? 2 : 1, spatialY: isDeclinationFirst ? 1 : 2, spectral: depth > 1 ? 3 : 0, stokes: 0, depth: depth > 1 ? 3 : 0},
            astFrameSet: nativeFrameSetOf(cards),
            description: {
                axes: axes.map(axis => ({kind: axis.kind, type: axis.type, unit: axis.unit, length: axis.length, referencePixel: axis.pixel, referenceValue: axis.value})),
                unit,
                isSpectralAxisLinear: true
            }
        },
        fileFeatureFlags: 0,
        renderMode: 0,
        beamTable,
        lelExpr: false,
        generated: false
    } as unknown as FrameInfo);
}

function setSystem(system: SystemType) {
    runInAction(() => (AppStore.Instance.overlaySettings.global.system = system));
}

function lengthOf(path: number[]) {
    return Math.hypot(path[path.length - 2] - path[0], path[path.length - 1] - path[1]);
}

// These tests use the real AST, because the errors are in what it returns.
describe("an image on the sky", () => {
    useRealAst();

    afterEach(() => setSystem(SystemType.Auto));

    describe("while the system is Image", () => {
        test("has the pixel size on the sky", () => {
            setSystem(SystemType.Image);
            const frame = openImage();
            expect(frame.pixelUnitSizeArcsec?.x).toBeCloseTo(PIXEL_ARCSEC, 5);
            expect(frame.pixelUnitSizeArcsec?.y).toBeCloseTo(PIXEL_ARCSEC, 5);
        });

        test("has the pixel ratio on the sky", () => {
            setSystem(SystemType.Image);
            expect(openImage({steps: [-2, 4]}).aspectRatio).toBeCloseTo(openImage({steps: [-4, 8]}).aspectRatio, 5);
            expect(openImage({steps: [-2, 4]}).hasSquarePixels).toBe(false);
        });

        test("has the pixel of an object that a catalog query found", () => {
            runInAction(() => AppStore.Instance.imageViewConfigStore.addFrame(openImage()));
            const frame = AppStore.Instance.frames[0];
            AppStore.Instance.setActiveImage(AppStore.Instance.imageViewConfigStore.getImage(0));
            setSystem(SystemType.Image);
            frame.updateWcsSystem("d", "d", SystemType.Image);
            const pixel = CatalogOnlineQueryConfigStore.Instance.convertToPixel({x: 40, y: 30});
            runInAction(() => AppStore.Instance.imageViewConfigStore.removeAllImages());
            expect(pixel).toEqual({x: expect.closeTo(50, 4), y: expect.closeTo(50, 4)});
        });

        test("has the arrows of a compass", () => {
            const frame = openImage();
            const compass = new CompassAnnotationStore(
                0,
                frame,
                [
                    {x: 50, y: 50},
                    {x: 60, y: 60}
                ],
                CARTA.RegionType.ANNCOMPASS,
                1
            );
            const arrows = () => compass.getCompassApproximation(frame.wcsInfoForTransformation);
            frame.requiredFrameViewForRegionRender = {xMin: 0, xMax: 100, yMin: 0, yMax: 100, mip: 1};
            const before = arrows();
            setSystem(SystemType.Image);
            frame.updateWcsSystem("d", "d", SystemType.Image);
            expect(lengthOf(before.northApproximatePoints)).toBeGreaterThan(90);
            expect(lengthOf(arrows().northApproximatePoints)).toBeCloseTo(lengthOf(before.northApproximatePoints), 3);
        });
    });

    describe("has the direction of a position angle", () => {
        const degreesOf = (frame: FrameStore, positionAngle: number) => (frame.getDirectionOfPositionAngle(positionAngle) * 180) / Math.PI;

        test.each([
            ["with the north up", {}, 90, 180],
            ["with the east to the right", {steps: [2, 2]}, 90, 0],
            ["with the north down", {steps: [-2, -2]}, -90, 180],
            ["with the declination first", {isDeclinationFirst: true, steps: [2, 2]}, 0, 90]
        ] as [string, ImageOptions, number, number][])("%s", (_name, options, north, east) => {
            const frame = openImage(options);
            expect(Math.cos(((degreesOf(frame, 0) - north) * Math.PI) / 180)).toBeCloseTo(1, 5);
            expect(Math.cos(((degreesOf(frame, 90) - east) * Math.PI) / 180)).toBeCloseTo(1, 5);
        });

        test("of the reference pixel, with a celestial pole half a pixel from the middle", () => {
            // The reference pixel is one pixel below the pole.
            const frame = openImage({declination: 90 - PIXEL_ARCSEC / 3600, referencePixel: {x: 49.5, y: 49}});
            expect(degreesOf(frame, 0)).toBeCloseTo(90, 1);
            expect(degreesOf(frame, 45)).toBeCloseTo(135, 1);
            expect(degreesOf(frame, 90)).toBeCloseTo(180, 1);
        });

        test("with the north up at a pole itself", () => {
            expect(degreesOf(openImage({declination: 90}), 0)).toBeCloseTo(90, 6);
        });
    });

    test.each([30, 85, 89.99])("has arrows of a compass that are as long to the east as to the north, at a declination of %s degrees", declination => {
        const frame = openImage({declination});
        frame.requiredFrameViewForRegionRender = {xMin: 45, xMax: 55, yMin: 45, yMax: 55, mip: 1};
        const compass = new CompassAnnotationStore(
            0,
            frame,
            [
                {x: 50, y: 50},
                {x: 60, y: 60}
            ],
            CARTA.RegionType.ANNCOMPASS,
            1
        );
        const {northApproximatePoints, eastApproximatePoints} = compass.getCompassApproximation(frame.wcsInfoForTransformation);
        // Near a pole, the way to the east is a part of a circle.
        const pathLength = (path: number[]) => path.reduce((sum, _, i) => (i >= 2 && i % 2 === 0 ? sum + Math.hypot(path[i] - path[i - 2], path[i + 1] - path[i - 1]) : sum), 0);
        expect(pathLength(eastApproximatePoints) / pathLength(northApproximatePoints)).toBeCloseTo(1, 2);
    });

    test.each([
        ["degrees", "Format(1)=d.*"],
        ["hours", "Format(1)=hms.*"],
        ["degrees with minutes", "Format(1)=dms.*"]
    ])("has distances in arcsec while the first axis is in %s", (_name, format) => {
        const frame = openImage();
        AST.set(frame.wcsInfoForTransformation, format);
        expect(getRulerDistanceText(frame.wcsInfoForTransformation, {x: 50, y: 50}, {x: 60, y: 50}, 2)).toBe('20.00"');
        expect(getRulerDistanceText(frame.wcsInfoForTransformation, {x: 50, y: 50}, {x: 50, y: 90}, 2)).toBe("1.33'");
    });

    test("has distances in pixels while the system is Image", () => {
        const frame = openImage();
        frame.updateWcsSystem("d", "d", SystemType.Image);
        expect(getRulerDistanceText(frame.wcsInfo, {x: 50, y: 50}, {x: 60, y: 50}, 2)).toBe("10.00pix");
    });

    test("frees its coordinates once when it is closed, and not those of another image", () => {
        const [frame, other] = [openImage({depth: 3}), openImage({depth: 3})] as any[];
        const owned = [frame.wcsInfo, frame.wcsInfoForTransformation, frame.wcsInfo3D, frame.spectralFrame];
        expect(owned.every(object => object && !object.__freed)).toBe(true);
        const frees = owned.map(object => rs.spyOn(object, "free"));
        frame.dispose();
        frame.dispose();
        expect(owned.every(object => object.__freed)).toBe(true);
        frees.forEach(free => expect(free).toHaveBeenCalledTimes(1));
        expect(AST.transformPoint(other.wcsInfo, 50, 50).y).toBeCloseTo(Math.PI / 6, 6);
        // What still asks the closed image gets no coordinates, and no error.
        expect(frame.copyDefaultSkyFrameSet()).toBeUndefined();
    });
});

describe("a cube with a channel without a beam", () => {
    useRealAst();

    const beamOf = (channel: number, axis: number) => ({channel, stokes: 0, majorAxis: axis, minorAxis: axis, pa: 0});
    const openCube = () => openImage({depth: 4, beamTable: [beamOf(0, 10), beamOf(2, 20), beamOf(3, 40)]});

    test("keeps the beam of each channel", () => {
        const {bmaj, bmin} = openCube().intensityConfig;
        expect(bmaj).toEqual([10, NaN, 20, 40]);
        expect(bmin).toEqual([10, NaN, 20, 40]);
    });

    test("converts the other channels", () => {
        const config = openCube().intensityConfig;
        expect(GetIntensityOptions(config)).toEqual(expect.arrayContaining(["K", "Jy/arcsec^2"]));
        const values = GetIntensityConversion(config, "Jy/arcsec^2")!(new Float64Array(4).fill(1));
        expect(Array.from(values, value => value / values[0])).toEqual([1, NaN, expect.closeTo(1 / 4), expect.closeTo(1 / 16)]);
    });

    test("gives a beam of one channel only to that channel", () => {
        const frame = openImage({depth: 4, beamTable: [beamOf(2, 20)]});
        expect(frame.intensityConfig.bmaj).toEqual([NaN, NaN, 20, NaN]);
        expect(frame.getBeamProperties({channel: 2})?.majorAxis).toBe(20);
        expect(frame.getBeamProperties({channel: 1})).toBeNull();
    });

    test("prefers the beam of a channel to that of all channels", () => {
        const frame = openImage({depth: 3, beamTable: [beamOf(-1, 10), beamOf(1, 20)]});
        expect(frame.intensityConfig.bmaj).toEqual([10, 20, 10]);
    });

    test.each([-1, 0])("an image with one channel has its beam with the index %i", index => {
        const frame = openImage({beamTable: [{...beamOf(index, 10), stokes: index}]});
        expect(frame.beamProperties?.majorAxis).toBe(10);
        expect(frame.intensityConfig.bmaj).toEqual([10]);
    });

    test("cannot be converted if no channel has a beam", () => {
        expect(GetIntensityOptions({nativeIntensityUnit: "Jy/beam", bmaj: [NaN, NaN], bmin: [NaN, NaN]})).not.toContain("Jy/sr");
    });
});

describe("matched images with angles or fractions of polarization", () => {
    const makeFrame = (unit: string, stokes: number) => {
        const axes = [
            {kind: CARTA.AxisKind.AXIS_LONGITUDE, type: "RA---TAN", unit: "deg"},
            {kind: CARTA.AxisKind.AXIS_LATITUDE, type: "DEC--TAN", unit: "deg"},
            {kind: CARTA.AxisKind.AXIS_STOKES, type: "STOKES"}
        ];
        const frame = new FrameStore({
            fileId: 0,
            fileInfo: {name: ""},
            fileInfoExtended: {
                dimensions: 3,
                width: 2,
                height: 2,
                depth: 1,
                stokes: 4,
                axesNumbers: {spatialX: 1, spatialY: 2, spectral: 0, stokes: 3, depth: 0},
                description: {axes, unit, stokesTypes: [CARTA.PolarizationType.I, CARTA.PolarizationType.Q, CARTA.PolarizationType.U, CARTA.PolarizationType.V]}
            },
            beamTable: []
        } as unknown as FrameInfo);
        frame.setChannels(0, stokes, false);
        return frame;
    };

    test.each([
        [0, 0, 1000],
        [Polarizations.Pangle, Polarizations.Pangle, 1],
        [Polarizations.PFlinear, Polarizations.PFtotal, 1],
        [Polarizations.PFlinear, Polarizations.Pangle, undefined],
        [Polarizations.Pangle, 0, undefined],
        [0, Polarizations.PFlinear, undefined],
        [Polarizations.Plinear, 0, 1000]
    ])("have the factor from polarization %s in Jy/beam to %s in mJy/beam", (from, to, expected) => {
        expect(makeFrame("mJy/beam", to).getIntensityFactorFrom(makeFrame("Jy/beam", from))).toBe(expected);
    });
});
