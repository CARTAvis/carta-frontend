import {afterEach, beforeEach, describe, expect, rs, test} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {runInAction} from "mobx";

import {RegionOpacity} from "enums";
// Load the stores first, because of circular imports
import {AppStore} from "stores";

import {useRealAst} from "../../../ast_wrapper/realAst.testUtils";
import type {FrameStore, RegionStore} from "../../index";
import {GALACTIC, openSkyImage} from "../frame.testUtils";

const TYPES = CARTA.RegionType;
/** Regions near the middle of the image, with points that are not on the centers of pixels */
const SHAPES: [string, CARTA.RegionType, number[][], number][] = [
    ["point", TYPES.POINT, [[48, 52]], 0],
    [
        "rectangle",
        TYPES.RECTANGLE,
        [
            [45, 55],
            [8, 5]
        ],
        20
    ],
    [
        "ellipse",
        TYPES.ELLIPSE,
        [
            [55, 45],
            [4, 7]
        ],
        35
    ],
    [
        "annulus",
        TYPES.ANNULUS,
        [
            [52, 48],
            [6, 8],
            [3, 4]
        ],
        10
    ],
    [
        "polygon",
        TYPES.POLYGON,
        [
            [40, 40],
            [50, 41],
            [46, 52]
        ],
        0
    ],
    [
        "line",
        TYPES.LINE,
        [
            [41, 43],
            [58, 56]
        ],
        0
    ],
    [
        "polyline",
        TYPES.POLYLINE,
        [
            [41, 43],
            [50, 50],
            [58, 44]
        ],
        0
    ],
    [
        "text",
        TYPES.ANNTEXT,
        [
            [45, 50],
            [20, 10]
        ],
        0
    ],
    [
        "compass",
        TYPES.ANNCOMPASS,
        [
            [50, 50],
            [15, 15]
        ],
        0
    ],
    [
        "ruler",
        TYPES.ANNRULER,
        [
            [41, 43],
            [58, 56]
        ],
        0
    ],
    [
        "vector",
        TYPES.ANNVECTOR,
        [
            [41, 43],
            [58, 56]
        ],
        0
    ]
];

/**
 * Regions when images are matched and unmatched again, with the real AST.
 *
 * `test.fails` marks what goes wrong today because matching copies the regions. Each of these tests says what has to be true when a
 * region belongs to the image that it was drawn on. Change it to `test` then.
 */
describe("regions of matched images", () => {
    useRealAst();

    let reference: FrameStore;
    let matched: FrameStore;
    const frames: FrameStore[] = [];

    /** The regions of an image without its cursor */
    const regionsOf = (frame: FrameStore) => frame.regionSet.regions.slice(1);
    const shapeOf = ({regionType, controlPoints, rotation}: RegionStore) => ({regionType, points: controlPoints.map(({x, y}) => [x, y]), rotation});
    const draw = (frame: FrameStore, [name, regionType, points, rotation]: (typeof SHAPES)[number]) =>
        frame.regionSet.addExistingRegion({points: points.map(([x, y]) => ({x, y})), rotation, regionType, name, color: "#123456", lineWidth: 3, dashes: [5]});
    const expectShape = (region: RegionStore | undefined, {regionType, points, rotation}: ReturnType<typeof shapeOf>, digits: number) => {
        expect(region && shapeOf(region)).toEqual({regionType, points: points.map(point => point.map(value => expect.closeTo(value, digits))), rotation: expect.closeTo(rotation, digits)});
    };
    const open = (options: Parameters<typeof openSkyImage>[0]) => {
        const frame = openSkyImage({...options, fileId: frames.length + 1});
        frames.push(frame);
        runInAction(() => AppStore.Instance.imageViewConfigStore.addFrame(frame));
        return frame;
    };

    beforeEach(() => {
        rs.spyOn(console, "log").mockImplementation(() => {});
        reference = open({});
        // Its pixels are smaller, are turned by the angle between the systems, and have another reference pixel.
        matched = open({sky: GALACTIC, steps: [-1.5, 1.5], referencePixel: {x: 46, y: 53}});
    });

    afterEach(() => {
        runInAction(() => AppStore.Instance.imageViewConfigStore.removeAllImages());
        frames.splice(0).forEach(frame => frame.dispose());
        rs.restoreAllMocks();
    });

    test("the images have other pixels, so that a conversion changes a shape", () => {
        expect(matched.setSpatialReference(reference)).toBe(true);
        expect(matched.spatialTransform?.scale).toBeCloseTo(0.75, 2);
        expect(Math.abs(matched.spatialTransform?.rotation ?? 0)).toBeGreaterThan(0.1);
    });

    describe("after the image is matched and unmatched", () => {
        const matchAndUnmatch = () => {
            matched.setSpatialReference(reference);
            matched.clearSpatialReference();
        };

        test.each(SHAPES)("a %s has the same shape, except for rounding errors", (...shape) => {
            const before = shapeOf(draw(matched, shape));
            matchAndUnmatch();
            expect(regionsOf(matched)).toHaveLength(1);
            expectShape(regionsOf(matched)[0], before, 5);
        });

        test("10 times, a region still has the same shape", () => {
            const before = shapeOf(draw(matched, SHAPES[1]));
            for (let i = 0; i < 10; i++) {
                matchAndUnmatch();
            }
            expectShape(regionsOf(matched)[0], before, 4);
        });

        test.fails.each(SHAPES)("a %s has exactly the same shape: it is converted there and back", (...shape) => {
            const before = shapeOf(draw(matched, shape));
            matchAndUnmatch();
            expect(shapeOf(regionsOf(matched)[0])).toEqual(before);
        });

        /** Returns the style of a region before and after the change. */
        const stylesOf = (shape: (typeof SHAPES)[number]) => {
            const region = draw(matched, shape);
            region.setLocked(true);
            region.setOpacity(RegionOpacity.SemiTransparent);
            region.setLineRegionSampleWidth(7);
            const styleOf = ({name, color, lineWidth, dashLength, isLocked, opacity, lineRegionSampleWidth}: RegionStore) => ({name, color, lineWidth, dashLength, isLocked, opacity, lineRegionSampleWidth});
            const before = styleOf(region);
            matchAndUnmatch();
            return [styleOf(regionsOf(matched)[0]), before];
        };

        test.each(SHAPES.slice(1))("a %s has the same style", (...shape) => {
            const [after, before] = stylesOf(shape);
            expect(after).toEqual(before);
        });

        test.fails("a point has the same style: the copy does not get the line width and the dashes", () => {
            const [after, before] = stylesOf(SHAPES[0]);
            expect(after).toEqual(before);
        });

        test("the regions have the same order", () => {
            SHAPES.forEach(shape => draw(matched, shape));
            matchAndUnmatch();
            expect(regionsOf(matched).map(({name}) => name)).toEqual(SHAPES.map(([name]) => name));
        });

        test.fails("a region has the same ID: each copy gets a new one", () => {
            const {regionId} = draw(matched, SHAPES[1]);
            matchAndUnmatch();
            expect(regionsOf(matched).map(region => region.regionId)).toEqual([regionId]);
        });

        test.fails("the matched image has no regions of the reference: it gets copies of all", () => {
            draw(reference, SHAPES[1]);
            matchAndUnmatch();
            expect([regionsOf(reference).length, regionsOf(matched).length]).toEqual([1, 0]);
        });

        test.fails("the reference has no regions of the matched image: it keeps the copies", () => {
            draw(matched, SHAPES[1]);
            matchAndUnmatch();
            expect([regionsOf(reference).length, regionsOf(matched).length]).toEqual([0, 1]);
        });
    });

    describe("while the image is matched", () => {
        test.fails("a region has the same ID, so widgets and scripts still find it: the copy has another one", () => {
            const {regionId} = draw(matched, SHAPES[1]);
            matched.setSpatialReference(reference);
            expect(matched.getRegion(regionId)?.name).toBe("rectangle");
        });

        test.fails("a region keeps its pixels, so its statistics stay the same: the copy is in the pixels of the reference", () => {
            const before = shapeOf(draw(matched, SHAPES[1]));
            matched.setSpatialReference(reference);
            expect(shapeOf(regionsOf(matched)[0])).toEqual(before);
        });

        test("a region that is deleted does not come back", () => {
            draw(matched, SHAPES[1]);
            matched.setSpatialReference(reference);
            matched.regionSet.deleteRegion(regionsOf(matched)[0]);
            matched.clearSpatialReference();
            expect([regionsOf(reference).length, regionsOf(matched).length]).toEqual([0, 0]);
        });

        test.fails("a region keeps its ID when another image becomes the reference: it is copied again", () => {
            const {regionId} = draw(reference, SHAPES[1]);
            matched.setSpatialReference(reference);
            // As `AppStore.setSpatialReference` does it
            reference.setSpatialReference(matched);
            expect(regionsOf(reference).map(region => region.regionId)).toEqual([regionId]);
        });
    });

    describe("when the image is matched again after a change", () => {
        /** Matches and unmatches, changes the region of the image that it was drawn on, and matches again. */
        const changeBetween = (change: (region: RegionStore) => void) => {
            draw(matched, SHAPES[1]);
            matched.setSpatialReference(reference);
            matched.clearSpatialReference();
            change(regionsOf(matched)[0]);
            matched.setSpatialReference(reference);
            return regionsOf(matched);
        };

        test.fails("a new name is there: the image is taken for a copy without changes", () => {
            expect(changeBetween(region => region.setName("new")).map(({name}) => name)).toEqual(["new"]);
        });

        test.fails("a new color is there", () => {
            expect(changeBetween(region => region.setColor("#ff0000")).map(({color}) => color)).toEqual(["#ff0000"]);
        });

        test.fails("a new line width is there", () => {
            expect(changeBetween(region => region.setLineWidth(9)).map(({lineWidth}) => lineWidth)).toEqual([9]);
        });

        test.fails("the lock is there", () => {
            expect(changeBetween(region => region.setLocked(true)).map(({isLocked}) => isLocked)).toEqual([true]);
        });

        test.fails("a new opacity is there", () => {
            expect(changeBetween(region => region.setOpacity(RegionOpacity.Invisible)).map(({opacity}) => opacity)).toEqual([RegionOpacity.Invisible]);
        });

        test.fails("a region that was moved is there once: the old place is there too", () => {
            expect(changeBetween(region => region.setCenter({x: 60, y: 60}))).toHaveLength(1);
        });

        test.fails("a region that was deleted is gone: the copy of the reference stays", () => {
            expect(changeBetween(region => matched.regionSet.deleteRegion(region))).toHaveLength(0);
        });
    });
});
