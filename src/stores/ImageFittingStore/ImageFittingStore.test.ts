import {type Mock, rs} from "@rstest/core";
import * as AST from "ast_wrapper";
import {CARTA} from "carta-protobuf";
import {configure} from "mobx";

import {CoordinateMode, NumberFormatType} from "enums";
import {AppStore, ImageFittingStore, OverlaySettings} from "stores";
import {type FrameStore} from "stores/Frame";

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
        return (store as unknown as {getRegionInfoLog: (frame: FrameStore | null, regionId: number, fovInfo: CARTA.RegionInfo.$Properties) => string}).getRegionInfoLog(frame as FrameStore | null, 0, fovInfo);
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
        const frame = {hasSquarePixels: false, frameInfo: {fileId: 0}};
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

        const info = (new ImageFittingStore() as unknown as {getFovInfo: () => CARTA.RegionInfo.$Properties}).getFovInfo();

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
        const frame = {fittingResultRegionParams, regionSet: {addRegionAsync}, ...matching} as unknown as FrameStore;
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({activeFrame: frame, frames: [frame]} as unknown as AppStore);
        await new ImageFittingStore().createRegions();
        const [, [center, size], rotation] = addRegionAsync.mock.calls[0];
        return {center, size, rotation};
    };

    test("keep the pixels of an image that is not matched", async () => {
        expect(await createRegionOf({})).toEqual({center: {x: 4, y: 6}, size: {x: 2, y: 1}, rotation: 10});
    });

    test("use the pixels of the spatial reference of a matched image", async () => {
        // The reference shows the image at half the scale, rotated by 90 degrees and moved.
        (AST.transformPoint as Mock).mockImplementation((_transform, x: number, y: number) => ({x: 100 - y / 2, y: 50 + x / 2}));

        const {center, size, rotation} = await createRegionOf({spatialReference: {}, spatialTransformAST: 1});

        expect(center).toEqual({x: 97, y: 52});
        expect(size).toEqual({x: 1, y: 0.5});
        expect(rotation).toBeCloseTo(100);
    });
});

describe("ImageFittingStore center errors", () => {
    const arcsec = Math.PI / (180 * 3600);
    const turn = 2 * Math.PI;

    afterEach(() => {
        (AST.transformPoint as Mock).mockImplementation(() => ({x: 0, y: 0}));
        rs.restoreAllMocks();
    });

    const getErrors = (toOffsets: (x: number, y: number) => {x: number; y: number}, error: {x: number; y: number}) => {
        const declination = Math.PI / 3;
        // An image centered at RA 0 and declination 60 degrees, with pixels of 3.6 arcsec. AST gives an RA from 0 to a full turn.
        (AST.transformPoint as Mock).mockImplementation((_transform, x: number, y: number) => {
            const offset = toOffsets(x, y);
            const ra = (-offset.x * 3.6 * arcsec) / Math.cos(declination);
            return {x: ((ra % turn) + turn) % turn, y: declination + offset.y * 3.6 * arcsec};
        });
        (AST.normalizeCoordinates as Mock).mockImplementation((_transform, x: number, y: number) => ({x, y}));
        const setFittingResult = rs.fn((_results: string) => {});
        const frame = {
            filename: "test.fits",
            requiredUnit: "K",
            wcsInfoForTransformation: 1,
            pixelUnitSizeArcsec: {x: 3.6, y: 3.6},
            getWcsSizeInArcsec: (size: {x: number; y: number}) => ({x: size.x * 3.6, y: size.y * 3.6}),
            setFittingResult,
            setFittingLog: rs.fn(),
            setFittingResultRegionParams: rs.fn()
        } as unknown as FrameStore;
        const numbers = {formatTypeX: NumberFormatType.HMS, formatTypeY: NumberFormatType.DMS};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({overlaySettings: {numbers}, frames: [], activeFrame: null} as unknown as AppStore);
        const value = {center: {x: 0, y: 0}, amp: 1, fwhm: {x: 2, y: 2}, pa: 0};
        new ImageFittingStore().setResultString(frame, -1, {}, Array(7).fill(false), [value], [{...value, center: error}], 0, 0, [], [], "");
        const lines = setFittingResult.mock.calls[0][0].split("\n");
        return ["Center X", "Center Y"].map(name => Number(lines.find(line => line.startsWith(name))?.match(/\u00b1 ([\d.]+)/)?.[1]));
    };

    test("give the change of the right ascension at a high declination", () => {
        const [x, y] = getErrors((x, y) => ({x, y}), {x: 1, y: 0.5});
        // 3.6 arcsec / cos(60 deg) / 15 in seconds of time
        expect(x).toBeCloseTo(0.48, 4);
        expect(y).toBeCloseTo(1.8, 4);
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
            pixelUnitSizeArcsec: {x: 3.6, y: 3.6},
            getWcsSizeInArcsec: (size: {x: number; y: number}) => ({x: size.x * 3.6, y: size.y * 3.6}),
            setFittingResult,
            setFittingLog: rs.fn(),
            setFittingResultRegionParams: rs.fn()
        } as unknown as FrameStore;
        const numbers = {formatTypeX: NumberFormatType.HMS, formatTypeY: NumberFormatType.DMS};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({overlaySettings: {numbers}, frames: [], activeFrame: null} as unknown as AppStore);
        const value = {center: {x: 0, y: 0}, amp: 1, fwhm: {x: 2, y: 2}, pa: 0};

        new ImageFittingStore().setResultString(frame, -1, {}, Array(7).fill(false), [value], [{...value, center: {x: 1, y: 0.5}}], 0, 0, [], [], "");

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
        const effectiveFrame = {wcsInfoForTransformation: 1, frameInfo: {fileInfoExtended: {width: 101, height: 101}}};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
            imageFittingStore: {effectiveFrame},
            overlaySettings: {numbers: {formatTypeX: NumberFormatType.Degrees, formatTypeY: NumberFormatType.Degrees}, global: {}}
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

describe("ImageFittingStore results of an image without square pixels", () => {
    afterEach(() => rs.restoreAllMocks());

    /** The FWHM lines of the result and of the log. The default pixels are 1 x 0.5 arcsec. */
    const getFwhmLines = (fwhm: {x: number; y: number}, pa: number, paError = 0, pixelUnitSizeArcsec = {x: 1, y: 0.5}, fixedParams: boolean[] = Array(7).fill(false)) => {
        const setFittingResult = rs.fn((_results: string) => {});
        const setFittingLog = rs.fn((_log: string) => {});
        const frame = {
            filename: "test.fits",
            requiredUnit: "K",
            wcsInfoForTransformation: 1,
            pixelUnitSizeArcsec,
            setFittingResult,
            setFittingLog,
            setFittingResultRegionParams: rs.fn()
        } as unknown as FrameStore;
        const numbers = {formatTypeX: NumberFormatType.HMS, formatTypeY: NumberFormatType.DMS};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({overlaySettings: {numbers}, frames: [], activeFrame: null} as unknown as AppStore);
        const value = {center: {x: 0, y: 0}, amp: 1, fwhm, pa};
        new ImageFittingStore().setResultString(frame, -1, {}, fixedParams, [value], [{...value, fwhm: {x: 0.2, y: 0.2}, pa: paError}], 0, 0, [], [], "");
        // In the log, a line without a name continues the line above it.
        const getLines = (text: string) => text.split("\n").filter((line, index, lines) => line.startsWith("FWHM") || (line.startsWith(" ") && lines[index - 1].startsWith("FWHM")));
        return {result: getLines(setFittingResult.mock.calls[0][0]), log: getLines(setFittingLog.mock.calls[0][0])};
    };

    /** The FWHM of the major and the minor axis in arcsec, and their errors. */
    const getFwhm = (...args: Parameters<typeof getFwhmLines>) => {
        const lines = getFwhmLines(...args).result;
        return ["FWHM Major", "FWHM Minor"].map(name =>
            lines
                .find(line => line.startsWith(name))
                ?.match(/= ([\d.]+) \u00b1 ([\d.]+) \(arcsec\)/)
                ?.slice(1)
                .map(Number)
        );
    };

    test.each([
        ["along the y axis", {x: 20, y: 10}, 0, [10, 0.1], [10, 0.2]],
        ["along the x axis", {x: 20, y: 10}, 90, [20, 0.2], [5, 0.1]],
        // Diagonalize S * Sigma_px * S^T: area is conserved at 100 arcsec^2
        ["along the diagonal", {x: 20, y: 10}, 45, [16.622532, 0.152429], [6.015931, 0.107338]],
        // 15x10 px at PA 0 becomes 7.5"x10", so major and minor swap on the sky
        ["swapped major and minor axes", {x: 15, y: 10}, 0, [10, 0.2], [7.5, 0.1]]
    ])("converts the size of a source %s", (_name, fwhm, pa, major, minor) => {
        expect(getFwhm(fwhm, pa)).toEqual([major, minor]);
    });

    test("propagates position angle uncertainty on non-square pixels", () => {
        expect(getFwhm({x: 20, y: 10}, 45, 1)).toEqual([
            [16.622532, 0.204232],
            [6.015931, 0.118074]
        ]);
    });

    test("recovers the true sky FWHM of a 20x10 arcsec Gaussian at sky PA 45 deg", () => {
        const [[major], [minor]] = getFwhm({x: 33.245065, y: 12.031861}, 19.329904) as [number[], number[]];
        expect(major).toBeCloseTo(20, 4);
        expect(minor).toBeCloseTo(10, 4);
    });

    test("keeps square-pixel FWHM valid when position angle is NaN", () => {
        expect(getFwhm({x: 20, y: 10}, NaN, 0, {x: 0.5, y: 0.5})).toEqual([
            [10, 0.1],
            [5, 0.1]
        ]);
    });

    /** The name, the value, the unit and the "fixed" mark of each line. */
    const summarize = (lines: string[]) =>
        lines.map(line =>
            line
                .replace(/ +/g, " ")
                .replace(/ = ([^ ]+)(?: \u00b1 [^ ]+)?/, (_match, value) => ` = ${Number(value)}`)
                .trim()
        );

    test("lists the widths in pixels along and across the angle, apart from the axes on the sky", () => {
        const fixedParams = [false, false, false, true, false, false, false];
        const {result, log} = getFwhmLines({x: 10, y: 30}, 0, 0, undefined, fixedParams);

        expect(summarize(log)).toEqual(["FWHM Major Axis = 30 (arcsec)", "FWHM Minor Axis = 5 (arcsec)", "FWHM along PA = 10 (px) (fixed)", "FWHM across PA = 30 (px)"]);
        expect(summarize(result)).toEqual(["FWHM Major Axis = 30 (arcsec)", "FWHM Minor Axis = 5 (arcsec)"]);
    });

    test("marks the axes on the sky as fixed only when both widths and the angle are fixed", () => {
        const getMarks = (fixedParams: boolean[]) => getFwhmLines({x: 10, y: 30}, 0, 0, undefined, fixedParams).result.map(line => line.endsWith("(fixed)"));

        expect(getMarks([false, false, false, true, true, false, false])).toEqual([false, false]);
        expect(getMarks([false, false, false, true, true, true, false])).toEqual([true, true]);
    });

    test("pairs the widths in pixels with the axes on the sky when the pixels are square", () => {
        const fixedParams = [false, false, false, true, false, false, false];
        const {log} = getFwhmLines({x: 20, y: 10}, 45, 0, {x: 0.5, y: 0.5}, fixedParams);

        expect(summarize(log)).toEqual(["FWHM Major Axis = 10 (arcsec) (fixed)", "= 20 (px) (fixed)", "FWHM Minor Axis = 5 (arcsec)", "= 10 (px)"]);
    });
});

describe("ImageFittingStore.isFitDisabled", () => {
    afterEach(() => rs.restoreAllMocks());

    test("ignores the locks of the initial values while they are automatic", () => {
        const frame = {frameInfo: {fileId: 0}};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({frames: [frame], activeFrame: frame, frameNames: [], getFrame: () => frame} as unknown as AppStore);
        const store = new ImageFittingStore();
        const component = store.components[0];
        component.setCenterX(1);
        component.setCenterY(1);
        component.setAmplitude(1);
        component.setFwhmX(1);
        component.setFwhmY(1);
        component.setPa(1);
        store.setIsAutoInitVal(false);
        expect(store.isFitDisabled).toBe(false);
        component.toggleCenterXFixed();
        component.toggleCenterYFixed();
        component.toggleAmplitudeFixed();
        component.toggleFwhmXFixed();
        component.toggleFwhmYFixed();
        component.togglePaFixed();
        expect(store.isFitDisabled).toBe(true);

        store.setIsAutoInitVal(true);

        expect(store.isFitDisabled).toBe(false);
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
            spatialReference: {},
            spatialTransformAST: 1 as unknown as AST.Mapping,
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
