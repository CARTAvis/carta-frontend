import {afterEach, beforeEach, describe, expect, rs, test} from "@rstest/core";

import {RegionId} from "enums";
// load the stores first: importing the widget store alone reaches ColormapComponent through a circular import before "utilities" is initialised
import {AppStore} from "stores";

import {SpatialProfileWidgetStore} from "./SpatialProfileWidgetStore";

function mockFrame(fileId: number, isCursorMoving: boolean, spatialReference: any = null): any {
    const cursorRegion = {regionId: RegionId.CURSOR, isAnnotation: false, lineRegionSampleWidth: 3};
    return {
        frameInfo: {fileId, fileInfoExtended: {width: 1000, height: 800}},
        regionSet: {regions: [cursorRegion]},
        isCursorMoving,
        spatialReference,
        maxMip: 16,
        requiredFrameView: {mip: 4, xMin: 100.5, xMax: 600.2, yMin: 50.7, yMax: 400.1}
    };
}

function mockWidget(frame: any, coordinate: string): any {
    return {effectiveFrame: frame, effectiveRegionId: RegionId.CURSOR, fullCoordinate: coordinate};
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
        expect(requirements.get(0)?.get(RegionId.CURSOR)?.spatialProfiles).toEqual([{coordinate: "x", mip: 4, start: 100, end: 601}]);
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
        expect(requirements.get(1)?.get(RegionId.CURSOR)?.spatialProfiles).toEqual([{coordinate: "x", mip: 4, start: 100, end: 601}]);
        expect(requirements.get(2)?.get(RegionId.CURSOR)?.spatialProfiles).toEqual([
            {coordinate: "x", mip: 8, start: 200, end: 701},
            {coordinate: "y", mip: 8, start: 75, end: 451}
        ]);
    });

    test("requests full-resolution profiles when no matched frame is moving", () => {
        const reference = mockFrame(0, false);
        const other = mockFrame(2, false, reference);
        const requirements = SpatialProfileWidgetStore.calculateRequirementsMap(new Map([["x", mockWidget(other, "x")]]));
        expect(requirements.get(2)?.get(RegionId.CURSOR)?.spatialProfiles).toEqual([{coordinate: "x", mip: 1, width: undefined}]);
    });
});
