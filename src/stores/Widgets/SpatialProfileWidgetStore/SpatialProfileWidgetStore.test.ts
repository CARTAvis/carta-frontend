import {afterEach, beforeEach, describe, expect, rs, test} from "@rstest/core";
import {CARTA} from "carta-protobuf";

import {Polarizations, RegionId} from "enums";
// load the stores first: importing the widget store alone reaches ColormapComponent through a circular import before "utilities" is initialised
import {AppStore} from "stores";

import {SpatialProfileWidgetStore} from "./SpatialProfileWidgetStore";

function mockFrame(fileId: number, isCursorMoving: boolean, spatialReference: any = null, extraRegions: any[] = []): any {
    const cursorRegion = {regionId: RegionId.CURSOR, regionType: CARTA.RegionType.POINT, isAnnotation: false, lineRegionSampleWidth: 3};
    return {
        frameInfo: {fileId, fileInfoExtended: {width: 1000, height: 800}},
        regionSet: {regions: [cursorRegion, ...extraRegions]},
        isCursorMoving,
        spatialReference,
        maxMip: 16,
        requiredFrameView: {mip: 4, xMin: 100.5, xMax: 600.2, yMin: 50.7, yMax: 400.1}
    };
}

/** A widget for a coordinate such as "x", or "Ix" for a chosen polarization */
function mockWidget(frame: any, coordinate: string, regionId: number = RegionId.CURSOR): any {
    return {effectiveFrame: frame, effectiveRegionId: regionId, fullCoordinate: coordinate, coordinate: coordinate.slice(-1), selectedStokes: coordinate.length === 1 ? "current" : coordinate.slice(0, -1)};
}

describe("SpatialProfileWidgetStore.calculateRequirementsMap", () => {
    beforeEach(() => {
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({isCursorFrozen: false} as any);
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("downsamples and crops profiles of a frame whose cursor is moving", () => {
        const frame = mockFrame(0, true);
        const requirements = SpatialProfileWidgetStore.calculateRequirementsMap(new Map([["x", mockWidget(frame, "x")]]));
        expect(requirements.get(0)?.get(RegionId.CURSOR)).toEqual([{coordinate: "x", axis: "x", isFollowingStokes: true, mip: 4, start: 100, end: 601}]);
    });

    test("downsamples and crops profiles of every spatially matched frame while the cursor moves in another matched frame", () => {
        // the cursor moves in frame 1: frame 1 and its spatial reference (frame 0) are flagged, frame 2 is not
        const reference = mockFrame(0, true);
        const moved = mockFrame(1, true, reference);
        const other = mockFrame(2, false, reference);
        other.requiredFrameView = {mip: 8, xMin: 200.5, xMax: 700.2, yMin: 75.7, yMax: 450.1};
        const widgets = new Map<string, SpatialProfileWidgetStore>([
            ["w1", mockWidget(moved, "x")],
            ["w2x", mockWidget(other, "x")],
            ["w2y", mockWidget(other, "y")]
        ]);

        const requirements = SpatialProfileWidgetStore.calculateRequirementsMap(widgets);
        expect(requirements.get(1)?.get(RegionId.CURSOR)).toEqual([{coordinate: "x", axis: "x", isFollowingStokes: true, mip: 4, start: 100, end: 601}]);
        expect(requirements.get(2)?.get(RegionId.CURSOR)).toEqual([
            {coordinate: "x", axis: "x", isFollowingStokes: true, mip: 8, start: 200, end: 701},
            {coordinate: "y", axis: "y", isFollowingStokes: true, mip: 8, start: 75, end: 451}
        ]);
    });

    test("requests full-resolution profiles when no matched frame is moving", () => {
        const reference = mockFrame(0, false);
        const other = mockFrame(2, false, reference);
        const requirements = SpatialProfileWidgetStore.calculateRequirementsMap(new Map([["x", mockWidget(other, "x")]]));
        expect(requirements.get(2)?.get(RegionId.CURSOR)).toEqual([{coordinate: "x", axis: "x", isFollowingStokes: true, mip: 1}]);
    });

    test("keeps unmatched frames at full resolution while matched frames are moving", () => {
        const reference = mockFrame(0, true);
        const matched = mockFrame(1, false, reference);
        const unmatched = mockFrame(2, false, null);
        const widgets = new Map<string, SpatialProfileWidgetStore>([
            ["w1", mockWidget(matched, "x")],
            ["w2", mockWidget(unmatched, "x")]
        ]);

        const requirements = SpatialProfileWidgetStore.calculateRequirementsMap(widgets);
        expect(requirements.get(1)?.get(RegionId.CURSOR)).toEqual([{coordinate: "x", axis: "x", isFollowingStokes: true, mip: 4, start: 100, end: 601}]);
        expect(requirements.get(2)?.get(RegionId.CURSOR)).toEqual([{coordinate: "x", axis: "x", isFollowingStokes: true, mip: 1}]);
    });

    test("requests full-resolution profiles when the cursor is frozen even if the spatial reference is moving", () => {
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({isCursorFrozen: true} as any);
        const reference = mockFrame(0, true);
        const matched = mockFrame(1, false, reference);
        const requirements = SpatialProfileWidgetStore.calculateRequirementsMap(new Map([["x", mockWidget(matched, "x")]]));
        expect(requirements.get(1)?.get(RegionId.CURSOR)).toEqual([{coordinate: "x", axis: "x", isFollowingStokes: true, mip: 1}]);
    });

    test("keeps non-cursor region profiles at full resolution with line sample width while moving", () => {
        const reference = mockFrame(0, true);
        const lineRegion = {regionId: 1, regionType: CARTA.RegionType.LINE, isAnnotation: false, lineRegionSampleWidth: 5};
        const matched = mockFrame(1, false, reference, [lineRegion]);
        const requirements = SpatialProfileWidgetStore.calculateRequirementsMap(new Map([["line", mockWidget(matched, "I", 1)]]));
        expect(requirements.get(1)?.get(1)).toEqual([{coordinate: "I", axis: "", isFollowingStokes: true, mip: 1, width: 5}]);
    });

    test("requests no profile of a region with an area", () => {
        const regionTypes = [CARTA.RegionType.RECTANGLE, CARTA.RegionType.ELLIPSE, CARTA.RegionType.POLYGON, CARTA.RegionType.ANNLINE];
        const frame = mockFrame(
            1,
            false,
            null,
            regionTypes.map((regionType, index) => ({regionId: index + 1, regionType}))
        );
        const widgets = new Map(regionTypes.map((_, index) => [`w${index}`, mockWidget(frame, "x", index + 1)]));
        expect(SpatialProfileWidgetStore.calculateRequirementsMap(widgets).size).toBe(0);
    });

    test("clamps mip and image bounds for Stokes coordinates on a moving spatially matched frame", () => {
        const reference = mockFrame(0, true);
        const matched = mockFrame(1, false, reference);
        matched.requiredFrameView = {mip: 32, xMin: -20, xMax: 1200, yMin: -5, yMax: 900};
        const widgets = new Map<string, SpatialProfileWidgetStore>([
            ["ix", mockWidget(matched, "Ix")],
            ["iy", mockWidget(matched, "Iy")]
        ]);

        const requirements = SpatialProfileWidgetStore.calculateRequirementsMap(widgets);
        expect(requirements.get(1)?.get(RegionId.CURSOR)).toEqual([
            {coordinate: "Ix", axis: "x", isFollowingStokes: false, mip: 16, start: 0, end: 1000},
            {coordinate: "Iy", axis: "y", isFollowingStokes: false, mip: 16, start: 0, end: 800}
        ]);
    });
});

describe("SpatialProfileWidgetStore.effectivePolarization", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    test.each([
        ["a point", CARTA.RegionType.POINT],
        ["a line", CARTA.RegionType.LINE],
        ["a polyline", CARTA.RegionType.POLYLINE]
    ])("is the selected polarization of %s", (_name, regionType) => {
        const region = {regionId: 1, regionType, isAnnotation: false};
        const frame = {...mockFrame(0, false, null, [region]), hasStokes: true, getRegion: () => region};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({frames: [frame], activeFrame: frame, getFrame: () => frame} as any);
        const widget = new SpatialProfileWidgetStore();
        widget.setFileId(0);
        widget.setRegionId(0, 1);
        widget.setSelectedStokes("Pangle");
        expect(widget.effectivePolarization).toBe(Polarizations.Pangle);
    });
});
