import {type Mock} from "@rstest/core";
import * as AST from "ast_wrapper";
import {CARTA} from "carta-protobuf";

import {Polarizations, RegionId} from "enums";
import {type FrameStore} from "stores/Frame";

// Load the stores in dependency order before importing one of them directly
import "stores";

import {isLineInOnePixel, isLineOnImage, isRegionShape, isSameRegionShape, momentProblemOf, planeProblemOf, pvProblemOf, regionShapeOf} from "./ImageGenerationRequests";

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
        ["the same shape", line, true],
        [
            "the same shape within rounding",
            {
                ...line,
                controlPoints: [
                    {x: 10 + 1e-9, y: 10},
                    {x: 90, y: 90}
                ]
            },
            true
        ],
        ["a rotated line", {...line, rotation: 135}, false],
        [
            "a moved point",
            {
                ...line,
                controlPoints: [
                    {x: 10, y: 11},
                    {x: 90, y: 90}
                ]
            },
            false
        ],
        ["another kind of region", {...line, regionType: CARTA.RegionType.POLYLINE}, false],
        ["more points", {...line, controlPoints: [...line.controlPoints, {x: 1, y: 1}]}, false]
    ])("counts %s as %p", (_name, region, isSame) => {
        expect(isSameRegionShape(region, line)).toBe(isSame);
    });

    test("is not the same as a region that is gone", () => {
        expect(isSameRegionShape(undefined, line)).toBe(false);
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

describe("the plane of a request", () => {
    const sourceOf = (numChannels: number, stokes: number) => ({numChannels, frameInfo: {fileInfoExtended: {stokes}}}) as unknown as FrameStore;

    test.each([
        ["moment", 10, 1, undefined],
        ["pv", 10, 1, undefined],
        ["fitting", 1, 1, undefined],
        ["moment", 10, 4, "polarization"],
        ["pv", 10, 4, "polarization"],
        ["fitting", 10, 1, "channel"],
        ["fitting", 1, 4, "polarization"],
        ["fitting", 10, 4, "channel and polarization"]
    ] as const)("has a problem for a %s request of an image with %i channels and %i Stokes only when it matters", (type, numChannels, stokes, planeText) => {
        const source = sourceOf(numChannels, stokes);

        expect(planeProblemOf(source, type, {channel: numChannels - 1, stokes: stokes - 1})).toBeUndefined();
        expect(planeProblemOf(source, type, null)).toBe(planeText && `the workspace does not say which ${planeText} it was made from`);
    });

    test.each([
        ["moment", {channel: 0, stokes: 4}, "polarization"],
        ["moment", {channel: 0, stokes: -1}, "polarization"],
        ["pv", {channel: 0, stokes: Polarizations.Ptotal}, "polarization"],
        ["pv", {channel: 0, stokes: Polarizations.Plinear}, undefined],
        ["pv", {channel: 10, stokes: 0}, undefined],
        ["fitting", {channel: 10, stokes: 0}, "channel"]
    ] as const)("has a problem for a %s request when the image does not have the plane %o", (type, savedPlane, planeText) => {
        const source = Object.assign(sourceOf(10, 4), {polarizations: [Polarizations.I, Polarizations.Q, Polarizations.U, Polarizations.Plinear]});

        expect(planeProblemOf(source, type, savedPlane)).toBe(planeText && `the image does not have the ${planeText} it was made from`);
    });
});
