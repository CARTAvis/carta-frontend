import {type Mock} from "@rstest/core";
import * as AST from "ast_wrapper";
import {CARTA} from "carta-protobuf";

import {RegionId} from "enums";
import {type FrameStore} from "stores/Frame";
import type {CalculationInput, ChannelRange, OwnedRegionShape} from "stores/ImageGeneration/CalculationInput";

// Load the stores in dependency order before importing one of them directly
import "stores";

import {fittingCalculationOf, isLineInOnePixel, isLineOnImage, isRegionShape, momentCalculationOf, momentProblemOf, pvCalculationOf, pvProblemOf, regionShapeOf, requestShapeOf} from "./ImageGenerationRequests";

const NONLINEAR_SPECTRAL_AXIS_MESSAGE = "Not available for nonlinear spectral axes";

const LINE_REGION = 1;
const POLYLINE_REGION = 2;
const RECTANGLE_REGION = 3;

interface TestRegion {
    regionType: CARTA.RegionType;
    controlPoints: {x: number; y: number}[];
}

/** Returns an image of 100 x 100 pixels with a line, a polyline and a rectangle region. */
function frameOf(options: {numChannels?: number; isSpectralAxisNonlinear?: boolean; line?: TestRegion["controlPoints"]} = {}): FrameStore {
    const regions = new Map<number, TestRegion>([
        [
            LINE_REGION,
            {
                regionType: CARTA.RegionType.LINE,
                controlPoints: options.line ?? [
                    {x: 10, y: 10},
                    {x: 90, y: 90}
                ]
            }
        ],
        [
            POLYLINE_REGION,
            {
                regionType: CARTA.RegionType.POLYLINE,
                controlPoints: [
                    {x: 10, y: 10},
                    {x: 50, y: 20},
                    {x: 90, y: 90}
                ]
            }
        ],
        [
            RECTANGLE_REGION,
            {
                regionType: CARTA.RegionType.RECTANGLE,
                controlPoints: [
                    {x: 50, y: 50},
                    {x: 10, y: 10}
                ]
            }
        ]
    ]);
    return {
        numChannels: options.numChannels ?? 10,
        isSpectralAxisNonlinear: options.isSpectralAxisNonlinear ?? false,
        frameInfo: {fileId: 0, fileInfoExtended: {width: 100, height: 100}},
        getRegion: (regionId: number) => regions.get(regionId)
    } as unknown as FrameStore;
}

describe("momentProblemOf", () => {
    test("allows moments of a cube", () => {
        expect(momentProblemOf(frameOf(), [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM])).toBeUndefined();
    });

    test("rejects an image with one channel", () => {
        expect(momentProblemOf(frameOf({numChannels: 1}), [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM])).toBe("The image has only one channel");
    });

    test("rejects only the moments that need a linear spectral axis when the axis is nonlinear", () => {
        const frame = frameOf({isSpectralAxisNonlinear: true});
        expect(momentProblemOf(frame, [CARTA.Moment.MAX_OF_THE_SPECTRUM])).toBeUndefined();
        expect(momentProblemOf(frame, [CARTA.Moment.MAX_OF_THE_SPECTRUM, CARTA.Moment.INTENSITY_WEIGHTED_COORD])).toBe(NONLINEAR_SPECTRAL_AXIS_MESSAGE);
    });
});

describe("pvProblemOf for an image that is matched to another image", () => {
    /** A fake spatial transform: the pixel p of the image is the pixel offset + scale * p of the spatial reference. */
    interface FakeTransform {
        offset: number;
        scale: number;
    }

    beforeEach(() => {
        // The forward transform goes from the pixels of the image to the pixels of its spatial reference.
        (AST.transformPoint as Mock).mockImplementation((ast: FakeTransform, x: number, y: number, isForward: boolean) =>
            isForward ? {x: ast.offset + ast.scale * x, y: ast.offset + ast.scale * y} : {x: (x - ast.offset) / ast.scale, y: (y - ast.offset) / ast.scale}
        );
    });

    afterEach(() => {
        (AST.transformPoint as Mock).mockReset();
        (AST.transformPoint as Mock).mockReturnValue({x: 0, y: 0});
    });

    /** Returns an image of 1000 x 1000 pixels with the line, which is the spatial reference. */
    function referenceOf(line: TestRegion["controlPoints"]): FrameStore {
        const lineRegion = {regionType: CARTA.RegionType.LINE, controlPoints: line};
        return {frameInfo: {fileId: 1, fileInfoExtended: {width: 1000, height: 1000}}, getRegion: (regionId: number) => (regionId === LINE_REGION ? lineRegion : undefined)} as unknown as FrameStore;
    }

    /** Returns a cube of 100 x 100 pixels that is matched to `reference`, and reads its regions. */
    function matchedOf(reference: FrameStore, transform: FakeTransform): FrameStore {
        return {
            numChannels: 10,
            isSpectralAxisNonlinear: false,
            frameInfo: {fileId: 2, fileInfoExtended: {width: 100, height: 100}},
            spatialReference: reference,
            spatialTransformAST: transform,
            getRegion: (regionId: number) => reference.getRegion(regionId)
        } as unknown as FrameStore;
    }

    // The cube covers the pixels 200 to 400 of the reference. Its pixels are twice as large.
    const coarse = {offset: 200, scale: 2};
    // The cube covers the pixels 20 to 70 of the reference. Its pixels are half as large.
    const fine = {offset: 20, scale: 0.5};

    test("allows a line that crosses the cube, although it is beyond the size of the cube in the pixels of the reference", () => {
        const reference = referenceOf([
            {x: 250, y: 250},
            {x: 350, y: 350}
        ]);
        expect(pvProblemOf(matchedOf(reference, coarse), LINE_REGION)).toBeUndefined();
    });

    test("rejects a line that misses the cube, although it is within the size of the cube in the pixels of the reference", () => {
        const reference = referenceOf([
            {x: 20, y: 20},
            {x: 80, y: 80}
        ]);
        expect(pvProblemOf(matchedOf(reference, coarse), LINE_REGION)).toBe("The line does not cross the image");
    });

    test("checks whether a line is in one pixel in the pixels of the cube", () => {
        // In one pixel of the reference, and in two pixels of the finer cube.
        const short = [
            {x: 30.1, y: 30.1},
            {x: 30.3, y: 30.2}
        ];
        expect(pvProblemOf(matchedOf(referenceOf(short), fine), LINE_REGION)).toBeUndefined();
        // In two pixels of the reference, and in one pixel of the coarser cube.
        const shortOnCube = [
            {x: 300, y: 300},
            {x: 300.8, y: 300}
        ];
        expect(pvProblemOf(matchedOf(referenceOf(shortOnCube), coarse), LINE_REGION)).toBe("The line starts and ends in the same pixel");
    });

    test("converts a saved shape from the pixels of the image that it belonged to", () => {
        const reference = referenceOf([]);
        const cube = matchedOf(reference, coarse);
        const shape = {
            regionType: CARTA.RegionType.LINE,
            controlPoints: [
                {x: 250, y: 250},
                {x: 350, y: 350}
            ]
        };
        // A restore passes the shape and the image that it belonged to. By default that is the spatial reference.
        expect(pvProblemOf(cube, LINE_REGION, undefined, shape)).toBeUndefined();
        expect(pvProblemOf(cube, LINE_REGION, undefined, shape, reference)).toBeUndefined();
        // The shape belonged to another image that is matched to the same reference.
        const other = matchedOf(reference, {offset: 100, scale: 4});
        const onOther = {
            regionType: CARTA.RegionType.LINE,
            controlPoints: [
                {x: 37.5, y: 37.5},
                {x: 62.5, y: 62.5}
            ]
        };
        expect(pvProblemOf(cube, LINE_REGION, undefined, onOther, other)).toBeUndefined();
        // The shape belonged to the cube.
        const onCube = {
            regionType: CARTA.RegionType.LINE,
            controlPoints: [
                {x: 150, y: 150},
                {x: 190, y: 190}
            ]
        };
        expect(pvProblemOf(cube, LINE_REGION, undefined, onCube, cube)).toBe("The line does not cross the image");
    });

    test("leaves the line to the backend when its points cannot be converted", () => {
        const cube = matchedOf(
            referenceOf([
                {x: 5000, y: 5000},
                {x: 6000, y: 6000}
            ]),
            coarse
        );
        (AST.transformPoint as Mock).mockImplementation(() => ({x: NaN, y: NaN}));
        expect(pvProblemOf(cube, LINE_REGION)).toBeUndefined();
        (AST.transformPoint as Mock).mockImplementation(() => ({x: -Number.MAX_VALUE, y: -Number.MAX_VALUE}));
        expect(pvProblemOf(cube, LINE_REGION)).toBeUndefined();
        // An image that shares no spatial reference with the cube.
        const unrelated = referenceOf([]);
        const shape = {
            regionType: CARTA.RegionType.LINE,
            controlPoints: [
                {x: 5000, y: 5000},
                {x: 6000, y: 6000}
            ]
        };
        expect(pvProblemOf(matchedOf(referenceOf([]), coarse), LINE_REGION, undefined, shape, unrelated)).toBeUndefined();
    });
});

describe("pvProblemOf", () => {
    test("allows a line or a polyline that crosses a cube", () => {
        expect(pvProblemOf(frameOf(), LINE_REGION)).toBeUndefined();
        expect(pvProblemOf(frameOf(), POLYLINE_REGION, {min: 2, max: 3})).toBeUndefined();
    });

    test("rejects an image with one channel", () => {
        expect(pvProblemOf(frameOf({numChannels: 1}), LINE_REGION)).toBe("The image has only one channel");
    });

    test("rejects a nonlinear spectral axis", () => {
        expect(pvProblemOf(frameOf({isSpectralAxisNonlinear: true}), LINE_REGION)).toBe(NONLINEAR_SPECTRAL_AXIS_MESSAGE);
    });

    test("rejects a missing region and a region that is not a line", () => {
        expect(pvProblemOf(frameOf(), 9)).toBe("The image has no region 9");
        expect(pvProblemOf(frameOf(), RECTANGLE_REGION)).toBe("Region 3 is not a line or polyline");
    });

    test("rejects a line that does not cross the image", () => {
        expect(
            pvProblemOf(
                frameOf({
                    line: [
                        {x: 110, y: 10},
                        {x: 150, y: 90}
                    ]
                }),
                LINE_REGION
            )
        ).toBe("The line does not cross the image");
    });

    test("rejects a line that starts and ends in the same pixel", () => {
        expect(
            pvProblemOf(
                frameOf({
                    line: [
                        {x: 10.2, y: 10.1},
                        {x: 9.8, y: 10.3}
                    ]
                }),
                LINE_REGION
            )
        ).toBe("The line starts and ends in the same pixel");
    });

    test("rejects a channel range of one channel", () => {
        expect(pvProblemOf(frameOf(), LINE_REGION, {min: 4, max: 4})).toBe("The channel range has fewer than two channels");
        expect(pvProblemOf(frameOf(), LINE_REGION, {min: 5, max: 4})).toBe("The channel range has fewer than two channels");
    });
});

describe("line checks", () => {
    const frame = frameOf();
    const lineOf = (x1: number, y1: number, x2: number, y2: number) => ({
        controlPoints: [
            {x: x1, y: y1},
            {x: x2, y: y2}
        ]
    });

    test("find whether a line crosses the image", () => {
        expect(isLineOnImage(lineOf(10, 10, 90, 90), frame)).toBe(true);
        expect(isLineOnImage(lineOf(-20, 50, 120, 50), frame)).toBe(true);
        expect(isLineOnImage(lineOf(-20, -20, -10, 120), frame)).toBe(false);
        expect(isLineOnImage(lineOf(-20, 50, -10, 50), frame)).toBe(false);
    });

    test("look at all segments of a polyline", () => {
        const polyline = (...xs: number[]) => ({controlPoints: xs.map(x => ({x, y: 50}))});
        expect(isLineOnImage(polyline(-30, -20, 50), frame)).toBe(true);
        expect(isLineOnImage(polyline(-30, -20, -10), frame)).toBe(false);
        expect(isLineInOnePixel(polyline(10, 10.2, 50))).toBe(false);
        expect(isLineInOnePixel(polyline(10, 10.2, 9.8))).toBe(true);
    });

    test("find no crossing without a region or without the size of the image", () => {
        expect(isLineOnImage(undefined, frame)).toBe(false);
        expect(isLineOnImage(lineOf(10, 10, 90, 90), {frameInfo: {}} as unknown as FrameStore)).toBe(false);
    });

    test("find whether a line starts and ends in the same pixel", () => {
        expect(isLineInOnePixel(lineOf(10.4, 10.4, 9.6, 9.6))).toBe(true);
        expect(isLineInOnePixel(lineOf(10.4, 10.4, 10.6, 10.4))).toBe(false);
        expect(isLineInOnePixel(undefined)).toBe(false);
    });
});

describe("the shape of the region of a generated image", () => {
    const line = {
        regionType: CARTA.RegionType.LINE,
        controlPoints: [
            {x: 10, y: 10},
            {x: 90, y: 90}
        ],
        rotation: 45
    };

    test("is recorded as a copy for a region of its own, and not for the whole image or the field of view", () => {
        const frame = {getRegion: (regionId: number) => (regionId === 4 ? line : undefined)} as never;

        const shape = regionShapeOf(frame, 4);

        expect(shape).toEqual(line);
        expect(shape?.controlPoints[0]).not.toBe(line.controlPoints[0]);
        expect(regionShapeOf(frame, RegionId.IMAGE)).toBeUndefined();
        expect(regionShapeOf(frame, 0)).toBeUndefined();
    });

    test.each([
        ["a shape", line, true],
        ["no points", {...line, controlPoints: []}, false],
        ["a point that is not finite", {...line, controlPoints: [{x: NaN, y: 1}]}, false],
        ["a rotation that is not a number", {...line, rotation: "45"}, false],
        ["a region type that is not an integer", {...line, regionType: 1.5}, false],
        ["a shape with the image it is in", {...line, imageId: 2}, true],
        ["a shape in the image with workspace ID 0", {...line, imageId: 0}, true],
        ["an image ID that is not a workspace ID", {...line, imageId: -1}, false],
        ["nothing", undefined, false]
    ])("is read from a workspace only when it is %s", (_name, value, isValid) => {
        expect(isRegionShape(value)).toBe(isValid);
    });
});

describe("the messages that make images", () => {
    const region = {
        shape: {
            regionType: CARTA.RegionType.LINE,
            controlPoints: [
                {x: 1, y: 2},
                {x: 3, y: 4}
            ],
            rotation: 45
        },
        owner: {frameInfo: {fileId: 2}} as unknown as FrameStore
    };
    const sentRegion = {regionType: CARTA.RegionType.LINE, controlPoints: region.shape.controlPoints, rotationDegrees: 45, referenceFileId: 2};
    const frame = {frameInfo: {fileId: 5, fileInfoExtended: {stokes: 3}}, chosen: {channel: 7, stokes: 2}} as unknown as FrameStore;
    const inputWith = (channels?: ChannelRange, region?: OwnedRegionShape, numbers: object = {channel: 7, stokes: 2}, source = frame) => ({plane: {...numbers, pixels: {frame: source}}, channels, region}) as CalculationInput;
    const counter = (next: number) => () => next++;
    const moment = {
        fileId: 5,
        moments: [CARTA.Moment.MAX_OF_THE_SPECTRUM, CARTA.Moment.MEDIAN_COORDINATE],
        regionId: 1,
        spectralRange: {min: 2, max: 8},
        mask: CARTA.MomentMask.Include,
        pixelRange: {min: 0.1, max: 1},
        keep: true,
        restFreq: 1.4e9
    };

    test("for moments have the shape, the plane, one mask range and a file ID for each moment", () => {
        expect(momentCalculationOf(moment, inputWith(moment.spectralRange, region, {channel: 0, stokes: 1}), counter(20))).toEqual({
            selection: {fileId: 5, channels: {min: 2, max: 8}, stokes: {index: 1}, region: sentRegion},
            outputs: [
                {moment: CARTA.Moment.MAX_OF_THE_SPECTRUM, fileId: 20},
                {moment: CARTA.Moment.MEDIAN_COORDINATE, fileId: 21}
            ],
            axis: CARTA.MomentAxis.SPECTRAL,
            mask: CARTA.MomentMask.Include,
            pixelRanges: [{min: 0.1, max: 1}],
            restFreq: 1.4e9,
            keep: true
        });
    });

    test("for moments leave out what there is not: the region, the mask and the rest frequency", () => {
        const message = momentCalculationOf({...moment, mask: CARTA.MomentMask.None, restFreq: undefined}, inputWith(moment.spectralRange), counter(0));
        expect(message.selection).toEqual({fileId: 5, channels: {min: 2, max: 8}, stokes: {index: 2}});
        expect(message.pixelRanges).toEqual([]);
        expect(message).not.toHaveProperty("restFreq");
    });

    test("for moments have a mask range for each channel when the factor of its unit depends on the channel", () => {
        const request = {...moment, spectralRange: {min: 1, max: 2}, pixelRange: {min: 1000, max: 1500}};
        const rangesOf = (intensityConfig: object, pixelRangeUnit: string) =>
            momentCalculationOf(
                {...request, pixelRangeUnit},
                inputWith(request.spectralRange, region, {channel: 0, stokes: 1}, {...frame, intensityConfigOf: (stokes: number) => (stokes === 1 ? intensityConfig : {nativeIntensityUnit: "Jy/beam"})} as FrameStore),
                counter(20)
            ).pixelRanges;

        const jyPerKelvin = [2, 3].map(size => ((size * 100) ** 2 * size ** 2) / 1.222e6);
        const ranges = rangesOf({nativeIntensityUnit: "Jy/beam", bmaj: [1, 2, 3], bmin: [1, 2, 3], freqGHz: [100, 200, 300]}, "K") ?? [];
        expect(ranges).toHaveLength(2);
        ranges.forEach((range, i) => {
            expect(range.min).toBeCloseTo(1000 * jyPerKelvin[i]);
            expect(range.max).toBeCloseTo(1500 * jyPerKelvin[i]);
        });

        expect(rangesOf({nativeIntensityUnit: "K"}, "mK")).toEqual([{min: 1, max: 1.5}]);
    });

    test("for a PV image have the line, and no channels for the whole axis", () => {
        const pv = {fileId: 5, regionId: 1, width: 3, spectralRange: null, reverse: true, keep: false};
        expect(pvCalculationOf(pv, inputWith(undefined, region), counter(4))).toEqual({selection: {fileId: 5, stokes: {index: 2}, region: sentRegion}, width: 3, reverse: true, keep: false, outputFileId: 4});
    });

    test("for a fit have one channel, the field of view in the pixels of the image, and only the images that are asked for", () => {
        const fit = {
            fileId: 5,
            regionId: 0,
            fovInfo: {regionType: CARTA.RegionType.RECTANGLE, controlPoints: [{x: 1, y: 1}], rotation: 10},
            initialValues: [],
            fixedParams: [true],
            offset: 0.5,
            solver: CARTA.FittingSolverType.Qr,
            createModelImage: false,
            createResidualImage: true
        };
        expect(fittingCalculationOf(fit, inputWith(), counter(0))).toEqual({
            plane: {fileId: 5, channel: 7, stokes: {index: 2}},
            region: {regionType: CARTA.RegionType.RECTANGLE, controlPoints: [{x: 1, y: 1}], rotationDegrees: 10},
            initialValues: [],
            fixedParams: [true],
            offset: 0.5,
            solver: CARTA.FittingSolverType.Qr,
            residualFileId: 0
        });
        expect(fittingCalculationOf({...fit, regionId: 1, fovInfo: null}, inputWith(undefined, region), counter(0)).region).toEqual(sentRegion);
        expect(fittingCalculationOf({...fit, regionId: -1, fovInfo: null}, inputWith(), counter(0))).not.toHaveProperty("region");
    });

    test("keep the shape that the region has at the time of the request", () => {
        const line = {...region.shape, controlPoints: region.shape.controlPoints.map(point => ({...point}))};
        const source = {...frame, spatialReference: region.owner, getRegion: (regionId: number) => (regionId === 1 ? line : undefined)} as unknown as FrameStore;
        const shape = requestShapeOf(source, 1);
        line.controlPoints[0].x = 100;
        expect(shape).toEqual(region);
        expect(requestShapeOf(source, -1)).toBeUndefined();
        expect(() => requestShapeOf(source, 3)).toThrow("The image has no region 3");
    });
});
