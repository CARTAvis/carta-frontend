import {CARTA} from "carta-protobuf";

import {Polarizations} from "enums";
import {type FrameStore} from "stores/Frame";

import "stores";

import {maskRangeMessageOf, regionShapeMessageOf, shownRegionShapeMessageOf, stokesSelectionOf} from "./ImageSelections";

const REGION = {
    regionType: CARTA.RegionType.RECTANGLE,
    controlPoints: [
        {x: 100000.0123456789, y: 2},
        {x: 3, y: 4}
    ],
    rotation: 45
};

const MakeFrame = (properties: object = {}) =>
    ({
        frameInfo: {fileId: 0, fileInfoExtended: {stokes: 2}},
        chosen: {channel: 0, stokes: 1},
        getRegion: (regionId: number) => (regionId === 3 ? REGION : undefined),
        ...properties
    }) as unknown as FrameStore;

const Sent = (shape: CARTA.RegionShape.$Properties) => CARTA.RegionShape.decode(CARTA.RegionShape.encode(shape).finish());

describe("the shape of a region in a request", () => {
    test("keeps the rotation in degrees and all digits of the points", () => {
        const shape = Sent(regionShapeMessageOf(REGION));
        expect(shape.rotationDegrees).toBe(45);
        expect(shape.controlPoints.map(({x, y}) => ({x, y}))).toEqual(REGION.controlPoints);
        expect(shape.referenceFileId ?? undefined).toBeUndefined();
    });

    test("has the center, the outer and the inner axes of an annulus", () => {
        const controlPoints = [
            {x: 8, y: 9},
            {x: 2, y: 4},
            {x: 1, y: 2}
        ];
        const shape = Sent(regionShapeMessageOf({regionType: CARTA.RegionType.ANNULUS, controlPoints, rotation: 30}));
        expect(shape.regionType).toBe(CARTA.RegionType.ANNULUS);
        expect(shape.controlPoints.map(({x, y}) => ({x, y}))).toEqual(controlPoints);
    });

    test("names the image whose pixels it is in, also when its file ID is 0", () => {
        const matched = MakeFrame({frameInfo: {fileId: 5}, spatialReference: MakeFrame()});
        expect(Sent(shownRegionShapeMessageOf(matched, 3)!).referenceFileId).toBe(0);
        expect(Sent(shownRegionShapeMessageOf(MakeFrame({frameInfo: {fileId: 5}}), 3)!).referenceFileId).toBe(5);
    });

    test.each([-1, 0, 4])("is left out for the ID %s, which is no region", regionId => {
        expect(shownRegionShapeMessageOf(MakeFrame(), regionId)).toBeUndefined();
    });
});

describe("the Stokes of a request", () => {
    test("is an index for a Stokes of the file, and a type for a computed one", () => {
        expect(stokesSelectionOf(MakeFrame())).toEqual({index: 1});
        expect(stokesSelectionOf(MakeFrame({chosen: {channel: 0, stokes: Polarizations.Pangle}}))).toEqual({computed: CARTA.PolarizationType.Pangle});
        expect(stokesSelectionOf(MakeFrame(), 0)).toEqual({index: 0});
    });

    test("is an index when the file has that many Stokes", () => {
        expect(stokesSelectionOf(MakeFrame({frameInfo: {fileId: 0, fileInfoExtended: {stokes: 20}}}), 14)).toEqual({index: 14});
    });

    test("has the same numbers for the computed polarizations as the messages", () => {
        for (const name of ["Ptotal", "Plinear", "PFtotal", "PFlinear", "Pangle"] as const) {
            expect(CARTA.PolarizationType[name]).toBe(Polarizations[name]);
        }
    });
});

test("a mask names a stored and a computed Stokes for the backend, and leaves out a missing limit", () => {
    const frame = {frameInfo: {fileInfoExtended: {stokes: 4}}} as FrameStore;
    expect(maskRangeMessageOf(frame, {stokes: 2, min: 0, isInsideHidden: false})).toEqual({stokes: {index: 2}, min: 0, isInsideHidden: false});
    expect(maskRangeMessageOf(frame, {stokes: 14, max: 1, isInsideHidden: true})).toEqual({stokes: {computed: 14}, max: 1, isInsideHidden: true});
});
