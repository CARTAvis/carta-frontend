import {type Mock, rs} from "@rstest/core";
import * as AST from "ast_wrapper";
import {CARTA} from "carta-protobuf";
import {configure} from "mobx";

import {AppToaster} from "components/Shared";
import {CoordinateMode, NumberFormatType, Polarizations} from "enums";
import {AppStore, ImageFittingStore, OverlaySettings} from "stores";
import {type FrameStore} from "stores/Frame";
import {withPlanes} from "stores/Frame/ImagePixels/planes.fixture";
import {type ShapeInPixels} from "stores/ImageGeneration/ImageSelections";

configure({safeDescriptors: false});

describe("ImageFittingStore region info log", () => {
    const fovInfo = {
        regionType: CARTA.RegionType.RECTANGLE,
        controlPoints: [
            {x: 50, y: 60},
            {x: 20, y: 10}
        ],
        rotation: 0
    };
    const getFovLog = (frame: Partial<FrameStore> | null): string => {
        const store = new ImageFittingStore();
        return (store as unknown as {getRegionInfoLog: (frame: FrameStore | null, regionId: number, fovInfo: ShapeInPixels) => string}).getRegionInfoLog(frame as FrameStore | null, 0, fovInfo);
    };

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("lists the field of view in pixel and world coordinates", () => {
        const world = 'rotbox(wcs:ICRS)[[18:20:21.0, -16:12:10.0], [40.0", 20.0"], 0.000000deg]';
        const lines = getFovLog({genRegionWcsProperties: () => world}).split("\n");
        expect(lines[0]).toBe("Region: field of view");
        expect(lines[1]).toMatch(/^rotbox\[\[50\.000000pix, 60\.000000pix\]/);
        expect(lines[2]).toBe(world);
    });

    test("omits the world line when it is unavailable or there is no frame", () => {
        for (const frame of [{genRegionWcsProperties: () => undefined}, null]) {
            const log = getFovLog(frame);
            expect(log).toMatch(/^Region: field of view\nrotbox\[\[50\.000000pix, 60\.000000pix\].*\n$/);
            expect(log).not.toContain("Invalid");
            expect(log).not.toContain("undefined");
        }
    });
});

describe("ImageFittingStore in a workspace", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("saves the dialog settings, with an empty initial value as null, and applies them again", () => {
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({frames: [], activeFrame: null, frameNames: []} as unknown as AppStore);
        const saved = new ImageFittingStore();
        saved.setComponents(2);
        saved.components[0].setCenterX(10);
        saved.components[0].setAmplitude(2);
        saved.components[0].toggleAmplitudeFixed();
        saved.components[1].setPa(30);
        saved.setIsAutoInitVal(false);
        saved.setBackgroundOffset(0.5);
        saved.toggleBackgroundOffsetFixed();
        saved.setSolverType(CARTA.FittingSolverType.Svd);
        saved.toggleCreateResidualImage();
        saved.setCoordinate(CoordinateMode.World);

        const config = saved.toWorkspaceConfig(3, 5);

        expect(config).toEqual({
            imageId: 3,
            regionId: 5,
            components: [
                {center: {x: 10, y: null}, amp: 2, fwhm: {x: null, y: null}, pa: null, fixed: [false, false, true, false, false, false]},
                {center: {x: null, y: null}, amp: null, fwhm: {x: null, y: null}, pa: 30, fixed: [false, false, false, false, false, false]}
            ],
            autoInitialValues: false,
            backgroundOffset: 0.5,
            backgroundOffsetFixed: false,
            solver: CARTA.FittingSolverType.Svd,
            createModelImage: true,
            createResidualImage: false,
            // Adding components selects the last one.
            selectedComponent: 1,
            coordinate: CoordinateMode.World
        });

        const restored = new ImageFittingStore();
        restored.applyWorkspaceConfig(JSON.parse(JSON.stringify(config)), 7, 105);

        expect(restored.toWorkspaceConfig(3, 5)).toEqual(config);
        expect([restored.selectedFileId, restored.selectedRegionId, restored.selectedComponentIndex, restored.coordinate]).toEqual([7, 105, 1, CoordinateMode.World]);
    });

    test("applies saved world coordinates only to an image with square pixels", () => {
        const frame = {hasSquareWorldPixels: false, frameInfo: {fileId: 0}};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({frames: [frame], activeFrame: frame, frameNames: [], getFrame: () => frame} as unknown as AppStore);
        const store = new ImageFittingStore();

        store.applyWorkspaceConfig({coordinate: CoordinateMode.World} as never, -1, 0);

        expect(store.coordinate).toBe(CoordinateMode.Image);
    });

    test("keeps the default of each saved value that is not valid", () => {
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({frames: [], activeFrame: null, frameNames: []} as unknown as AppStore);
        const store = new ImageFittingStore();

        store.applyWorkspaceConfig({components: [{center: {x: "1"}, fwhm: {x: -2}}], solver: 99, backgroundOffset: "x"} as never, -1, 0);

        expect(store.components.map(component => [component.center.x, component.fwhm.x])).toEqual([[NaN, NaN]]);
        expect([store.solverType, store.backgroundOffset, store.isAutoInitVal, store.isBackgroundOffsetFixed]).toEqual([CARTA.FittingSolverType.Cholesky, 0, true, true]);
    });
});

describe("ImageFittingStore field of view", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("covers the view of an image with a different zoom on each axis", () => {
        const frame = {
            center: {x: 20, y: 30},
            zoomLevel: 100,
            effectiveZoomLevel: {x: 100, y: 45},
            aspectRatio: 1,
            renderWidth: 500,
            renderHeight: 552,
            frameInfo: {fileInfoExtended: {width: 100, height: 100}}
        } as unknown as FrameStore;
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({pixelRatio: 1, activeFrame: frame, frames: [frame]} as unknown as AppStore);

        const info = (new ImageFittingStore() as unknown as {getFovInfo: () => ShapeInPixels}).getFovInfo();

        expect(info.controlPoints).toEqual([
            {x: 20, y: 30},
            {x: 5, y: 552 / 45}
        ]);
    });
});

describe("ImageFittingStore ellipse regions", () => {
    afterEach(() => {
        (AST.transformPoint as Mock).mockImplementation(() => ({x: 0, y: 0}));
        rs.restoreAllMocks();
    });

    const createRegionOf = async (matching: object) => {
        const addRegionAsync = rs.fn(async (_type: CARTA.RegionType, _points: {x: number; y: number}[], _rotation: number) => undefined);
        const fittingResultRegionParams = [
            {
                points: [
                    {x: 4, y: 6},
                    {x: 2, y: 1}
                ],
                rotation: 10
            }
        ];
        const frame = {fittingResultRegionParams, hasSquarePixels: true, regionSet: {addRegionAsync}, ...matching} as unknown as FrameStore;
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({activeFrame: frame, frames: [frame]} as unknown as AppStore);
        await new ImageFittingStore().createRegions();
        const [, [center, size], rotation] = addRegionAsync.mock.calls[0];
        return {center, size, rotation};
    };

    test("keep the pixels of an image that is not matched", async () => {
        expect(await createRegionOf({})).toEqual({center: {x: 4, y: 6}, size: {x: 2, y: 1}, rotation: 10});
    });

    test("become polygons where CARTA cannot rotate a region", async () => {
        const show = rs.spyOn(AppToaster, "show").mockReturnValue(undefined as any);
        const addRegionAsync = rs.fn(async (_type: CARTA.RegionType, _points: {x: number; y: number}[], _rotation: number, _name: string) => undefined);
        const center = {x: 4, y: 6};
        const fittingResultRegionParams = [10, 90, 0].map(rotation => ({points: [center, {x: 2, y: 1}], rotation}));
        const frame = {fittingResultRegionParams, hasSquarePixels: false, regionSet: {addRegionAsync}} as unknown as FrameStore;
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({activeFrame: frame, frames: [frame]} as unknown as AppStore);
        await new ImageFittingStore().createRegions();

        const [tilted, turned, upright] = addRegionAsync.mock.calls;
        expect(tilted[0]).toBe(CARTA.RegionType.POLYGON);
        expect(tilted[1]).toHaveLength(64);
        // The first corner is at the end of the axis along the angle, which goes from y to the left.
        expect(tilted[1][0]).toEqual({x: expect.closeTo(4 - 2 * Math.sin(Math.PI / 18)), y: expect.closeTo(6 + 2 * Math.cos(Math.PI / 18))});
        expect(turned.slice(0, 3)).toEqual([CARTA.RegionType.ELLIPSE, [center, {x: 1, y: 2}], 0]);
        expect(upright.slice(0, 3)).toEqual([CARTA.RegionType.ELLIPSE, [center, {x: 2, y: 1}], 0]);
        expect(JSON.stringify(show.mock.calls)).toContain("Created 3 ellipse regions. 1 of them is a polygon");
    });

    test("use the pixels of the spatial reference of a matched image", async () => {
        // The reference shows the image at half the scale, rotated by 90 degrees and moved.
        (AST.transformPoint as Mock).mockImplementation((_transform, x: number, y: number) => ({x: 100 - y / 2, y: 50 + x / 2}));

        const {center, size, rotation} = await createRegionOf({spatialReference: {hasSquarePixels: true}, spatialTransformAST: 1});

        expect(center).toEqual({x: 97, y: 52});
        expect(size).toEqual({x: 1, y: 0.5});
        expect(rotation).toBeCloseTo(100);
    });
});

const REQUEST = {regionId: -1, fixedParams: Array(7).fill(false), initialValues: []};

describe("ImageFittingStore results", () => {
    const value = {center: {x: 10.123456789, y: 20}, amp: 1, fwhm: {x: 3, y: 2}, pa: 30};
    const guess = {center: {x: NaN, y: NaN}, amp: NaN, fwhm: {x: NaN, y: NaN}, pa: NaN};
    const makeFrame = () => {
        const setFittingResult = rs.fn((_results: string) => {});
        const frame = {filename: "image.fits", requiredUnit: "mJy/beam", setFittingResult, setFittingLog: rs.fn(), setFittingResultRegionParams: rs.fn()} as unknown as FrameStore;
        return {frame, setFittingResult};
    };

    test("say what was fitted, also if the user goes to another plane, moves the region or removes the mask before the answer comes", () => {
        const {frame, setFittingResult} = makeFrame();
        let corner = 1;
        const masks = [{stokes: 0, min: 0.1, isInsideHidden: false}];
        withPlanes(frame, {masks});
        Object.assign(frame, {
            unitOf: ({stokes}: {stokes: number}) => (stokes === 0 ? "K" : "%"),
            stokesNumbers: [0, Polarizations.PFtotal],
            polarizationInfo: ["Stokes I", "Fractional total polarization intensity"],
            getRegion: () => ({nameString: "Region 1"}),
            getRegionProperties: () => [`box at ${corner}`]
        });
        const store = new ImageFittingStore();
        const fitted = store.fittedInputOf({plane: frame.requested}, {regionId: 1});
        corner = 2;
        withPlanes(frame, {stokes: Polarizations.PFtotal});

        store.setResultString(frame, REQUEST, {resultValues: [value], resultErrors: [value]}, fitted);

        expect(rs.mocked(frame.setFittingLog).mock.lastCall?.[0]).toContain("Region: Region 1\nbox at 1\nmasked pixels: below 0.1 K (Stokes I)\n");
        expect(setFittingResult.mock.lastCall?.[0]).toMatch(/Amplitude .*\(K\)/);
    });

    test("show the initial values that the backend found, with all their digits", () => {
        const store = new ImageFittingStore();
        store.setResultString(makeFrame().frame, {...REQUEST, initialValues: [guess]}, {initialValues: [value, value], resultValues: [value, value], resultErrors: [value, value]}, {log: "", unit: "mJy/beam"});
        expect(store.components.map(({center, amplitude, fwhm, pa}) => ({center, amp: amplitude, fwhm, pa}))).toEqual([value, value]);
    });

    test("keep the initial values that the user gave", () => {
        const store = new ImageFittingStore();
        store.components[0].setAmplitude(5);
        store.setResultString(makeFrame().frame, {...REQUEST, initialValues: [value]}, {initialValues: [value, value], resultValues: [value], resultErrors: [value]}, {log: "", unit: "mJy/beam"});
        expect(store.components.map(({amplitude}) => amplitude)).toEqual([5]);
    });

    test("show the flux in the unit that the backend gives", () => {
        const {frame, setFittingResult} = makeFrame();
        new ImageFittingStore().setResultString(frame, REQUEST, {resultValues: [value], resultErrors: [value], integratedFluxValues: [2], integratedFluxErrors: [0.5], integratedFluxUnit: "mJy"}, {log: "", unit: "mJy/beam"});
        expect(setFittingResult.mock.calls[0][0]).toContain("Integrated flux = 2 \u00b1 0.5 (mJy)");
    });
});

describe("ImageFittingStore center errors", () => {
    const arcsec = Math.PI / (180 * 3600);
    const turn = 2 * Math.PI;

    afterEach(() => {
        (AST.transformPoint as Mock).mockImplementation(() => ({x: 0, y: 0}));
        rs.restoreAllMocks();
    });

    let shownResults = "";
    let shownLog = "";
    const getErrors = (toOffsets: (x: number, y: number) => {x: number; y: number}, error: {x: number; y: number}, shape = {fwhm: {x: 2, y: 2}, pa: 0}, hasSquarePixels = true) => {
        const declination = Math.PI / 3;
        // An image centered at RA 0 and declination 60 degrees, with pixels of 3.6 arcsec. AST gives an RA from 0 to a full turn.
        (AST.transformPoint as Mock).mockImplementation((_transform, x: number, y: number) => {
            const offset = toOffsets(x, y);
            const ra = (-offset.x * 3.6 * arcsec) / Math.cos(declination);
            return {x: ((ra % turn) + turn) % turn, y: declination + offset.y * 3.6 * arcsec};
        });
        (AST.normalizeCoordinates as Mock).mockImplementation((_transform, x: number, y: number) => ({x, y}));
        const setFittingLog = rs.fn((_log: string) => {});
        const setFittingResult = rs.fn((_results: string) => {});
        const frame = {
            filename: "test.fits",
            requiredUnit: "K",
            wcsInfoForTransformation: 1,
            shownFormats: {x: NumberFormatType.HMS, y: NumberFormatType.DMS},
            pixelUnitSizeArcsec: {x: 3.6, y: 3.6},
            hasSquarePixels,
            getWcsSizeInArcsec: (size: {x: number; y: number}) => ({x: size.x * 3.6, y: size.y * 3.6}),
            setFittingResult,
            setFittingLog,
            setFittingResultRegionParams: rs.fn()
        } as unknown as FrameStore;
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({frames: [], activeFrame: null} as unknown as AppStore);
        const value = {center: {x: 0, y: 0}, amp: 1, ...shape};
        new ImageFittingStore().setResultString(frame, REQUEST, {resultValues: [value], resultErrors: [{...value, center: error}]}, {log: "", unit: "mJy/beam"});
        shownResults = setFittingResult.mock.calls[0][0];
        shownLog = setFittingLog.mock.calls[0][0];
        const lines = shownResults.split("\n");
        return ["Center X", "Center Y"].map(name => Number(lines.find(line => line.startsWith(name))?.match(/\u00b1 ([\d.]+)/)?.[1]));
    };

    test("give the change of the right ascension at a high declination", () => {
        const [x, y] = getErrors((x, y) => ({x, y}), {x: 1, y: 0.5});
        // 3.6 arcsec / cos(60 deg) / 15 in seconds of time
        expect(x).toBeCloseTo(0.48, 4);
        expect(y).toBeCloseTo(1.8, 4);
    });

    test("come with the angle in the image and the one from north to east", () => {
        // North is on the left, and east at the top.
        getErrors((x, y) => ({x: -y, y: -x}), {x: 1, y: 0.5}, {fwhm: {x: 3, y: 2}, pa: 30});
        const lines = shownResults.split("\n");
        expect(lines.find(line => line.startsWith("Angle (image)"))).toContain("= 30 ");
        expect(lines.find(line => line.startsWith("P.A. (N to E)"))).toContain("= 60 ");
    });

    test("put the larger width first, with its own angle, when the backend gives it second", () => {
        getErrors((x, y) => ({x, y}), {x: 1, y: 0.5}, {fwhm: {x: 2, y: 3}, pa: 30});
        const lines = shownResults.split("\n");
        expect(lines.find(line => line.startsWith("FWHM Major Axis"))).toContain("= 10.8 ");
        expect(lines.find(line => line.startsWith("Angle (image)"))).toContain("= 120 ");
        expect(lines.find(line => line.startsWith("P.A. (N to E)"))).toContain("= 120 ");
        const log = shownLog.split("\n");
        expect(log[log.findIndex(line => line.startsWith("FWHM Major Axis")) + 1]).toContain("= 3.0");
    });

    test("list the sky and the image apart when the pixels are not square", () => {
        // Pixels of 3.6 by 1.8 arcsec: the major axis on the sky is along x, and the larger width in pixels along y.
        getErrors((x, y) => ({x, y: y / 2}), {x: 1, y: 0.5}, {fwhm: {x: 15, y: 10}, pa: 0}, false);
        for (const text of [shownResults, shownLog]) {
            const lines = text.split("\n");
            const valueOf = (name: string) => Number(lines.find(line => line.startsWith(name))?.match(/= ([\d.e+-]+)/)?.[1]);
            expect(valueOf("FWHM Major Axis")).toBeCloseTo(36, 3);
            expect(valueOf("FWHM Minor Axis")).toBeCloseTo(27, 3);
            expect(valueOf("P.A. (N to E)")).toBeCloseTo(90, 3);
            expect(lines).toContain("In image pixels:");
            expect(valueOf("  FWHM along the angle")).toBe(15);
            expect(valueOf("  FWHM across the angle")).toBe(10);
            expect(valueOf("  Angle (image)")).toBe(0);
        }
    });

    test("combine both pixel axes in a rotated image", () => {
        const [x, y] = getErrors((x, y) => ({x: -y, y: x}), {x: 1, y: 0.5});
        expect(x).toBeCloseTo(0.24, 4);
        expect(y).toBeCloseTo(3.6, 4);
    });

    test("reports NaN error when AST returns AST__BAD outside the sky projection", () => {
        (AST.transformPoint as Mock).mockImplementation(() => ({x: -Number.MAX_VALUE, y: -Number.MAX_VALUE}));
        (AST.normalizeCoordinates as Mock).mockImplementation((_transform, x: number, y: number) => ({x, y}));
        const setFittingResult = rs.fn((_results: string) => {});
        const frame = {
            filename: "test.fits",
            requiredUnit: "K",
            wcsInfoForTransformation: 1,
            shownFormats: {x: NumberFormatType.HMS, y: NumberFormatType.DMS},
            pixelUnitSizeArcsec: {x: 3.6, y: 3.6},
            hasSquarePixels: true,
            getWcsSizeInArcsec: (size: {x: number; y: number}) => ({x: size.x * 3.6, y: size.y * 3.6}),
            setFittingResult,
            setFittingLog: rs.fn(),
            setFittingResultRegionParams: rs.fn()
        } as unknown as FrameStore;
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({frames: [], activeFrame: null} as unknown as AppStore);
        const value = {center: {x: 0, y: 0}, amp: 1, fwhm: {x: 2, y: 2}, pa: 0};

        new ImageFittingStore().setResultString(frame, REQUEST, {resultValues: [value], resultErrors: [{...value, center: {x: 1, y: 0.5}}]}, {log: "", unit: "mJy/beam"});

        const lines = setFittingResult.mock.calls[0][0].split("\n");
        expect(lines.find(line => line.startsWith("Center X"))).toContain("± NaN");
        expect(lines.find(line => line.startsWith("Center Y"))).toContain("± NaN");
    });

    test("does not mutate wcsInfoForTransformation Current frame when OverlaySettings is in image coordinate mode", () => {
        const setISpy = AST.setI as Mock;
        setISpy.mockClear();
        rs.spyOn(OverlaySettings, "Instance", "get").mockReturnValue({isImgCoordinates: true} as OverlaySettings);

        const [x, y] = getErrors((x, y) => ({x, y}), {x: 1, y: 0.5});

        expect(setISpy).not.toHaveBeenCalled();
        expect(x).toBeCloseTo(0.48, 4);
        expect(y).toBeCloseTo(1.8, 4);
    });
});

describe("ImageFittingStore world center in an image whose corner is outside the sky", () => {
    beforeEach(() => {
        const isOnSky = (x: number, y: number) => Math.hypot(x - 50, y - 50) < 50;
        const bad = {x: -Number.MAX_VALUE, y: -Number.MAX_VALUE};
        rs.spyOn(AST, "transformPoint").mockImplementation((_transform: unknown, x: number, y: number, isForward?: boolean) => (isForward === false || isOnSky(x, y) ? {x, y} : bad));
        rs.spyOn(AST, "normalizeCoordinates").mockImplementation((_transform: unknown, x: number, y: number) => ({x, y}));
        rs.spyOn(AST, "getFormattedCoordinates").mockImplementation((_transform: unknown, x: number, y: number) => ({x: `${x}`, y: `${y}`}));
        rs.spyOn(AST, "getWCSValueFromFormattedString").mockImplementation((_transform: unknown, point: {x: string; y: string}) => ({x: Number(point.x), y: Number(point.y)}));
        const effectiveFrame = {wcsInfoForTransformation: 1, shownFormats: {x: NumberFormatType.Degrees, y: NumberFormatType.Degrees}, frameInfo: {fileInfoExtended: {width: 101, height: 101}}};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            imageFittingStore: {effectiveFrame}
        } as unknown as AppStore);
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("sets the axis that has no value yet to the middle of the image", () => {
        const [first, second] = [new ImageFittingStore().components[0], new ImageFittingStore().components[0]];
        expect(first.setCenterXWcs("40")).toBe(true);
        expect(first.center).toEqual({x: 40, y: 50});
        expect(second.setCenterYWcs("60")).toBe(true);
        expect(second.center).toEqual({x: 50, y: 60});
    });

    test("keeps the axis that has a value", () => {
        const component = new ImageFittingStore().components[0];
        component.setCenterY(70);
        expect(component.setCenterXWcs("40")).toBe(true);
        expect(component.center).toEqual({x: 40, y: 70});
    });
});

describe("ImageFittingStore createRegions on a matched image", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("skips fitted components whose center cannot be mapped to the reference or whose local transform is invalid", async () => {
        const bad = -Number.MAX_VALUE;
        rs.spyOn(AST, "transformPoint").mockImplementation((_transform: unknown, x: number, y: number) => {
            if (x === 100) {
                return {x: bad, y: bad};
            }
            // x=50 center converts validly, but neighbor (y=50.5) is bad so Transform2D.isValid is false
            if (x === 50 && y > 50) {
                return {x: bad, y: bad};
            }
            return {x: x + 1, y: y + 1};
        });
        const addRegionAsync = rs.fn(async () => ({setDashLength: rs.fn()}));
        const frame = {
            spatialReference: {hasSquarePixels: true},
            spatialTransformAST: 1 as unknown as AST.Mapping,
            hasSquarePixels: true,
            regionSet: {addRegionAsync},
            fittingResultRegionParams: [
                {
                    points: [
                        {x: 100, y: 10},
                        {x: 4, y: 2}
                    ],
                    rotation: 0
                },
                {
                    points: [
                        {x: 50, y: 50},
                        {x: 4, y: 2}
                    ],
                    rotation: 0
                },
                {
                    points: [
                        {x: 10, y: 20},
                        {x: 4, y: 2}
                    ],
                    rotation: 15
                }
            ]
        };
        const store = new ImageFittingStore();
        Object.defineProperty(store, "effectiveFrame", {get: () => frame});

        await store.createRegions();

        expect(addRegionAsync).toHaveBeenCalledTimes(1);
        expect(addRegionAsync).toHaveBeenCalledWith(
            CARTA.RegionType.ELLIPSE,
            [
                {x: 11, y: 21},
                {x: 4, y: 2}
            ],
            15,
            "Fitting result: Component #3"
        );
    });
});

describe("ImageFittingStore while it fits", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("cancels only its own request, before any progress arrives", () => {
        const cancelMessages = rs.fn();
        const frame = {frameInfo: {fileId: 3}};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({frames: [frame], activeFrame: frame, backendService: {cancelMessages}} as unknown as AppStore);
        const store = new ImageFittingStore();
        store.cancelFitting();
        expect(cancelMessages).not.toHaveBeenCalled();

        store.setIsFitting(true);
        const request = {plane: {fileId: 3}};
        store.sentRequest = request;
        store.cancelFitting();

        const isMeant = cancelMessages.mock.calls[0][0];
        // A script can fit the same image.
        expect([isMeant(request), isMeant({plane: {fileId: 3}})]).toEqual([true, false]);
        expect(store.isCancelling).toBe(true);
    });
});
