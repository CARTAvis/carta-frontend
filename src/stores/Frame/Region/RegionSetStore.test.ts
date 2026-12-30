import {type Mock, type MockInstance, rs} from "@rstest/core";
import * as AST from "ast_wrapper";
import {CARTA} from "carta-protobuf";
import {reaction} from "mobx";
import type {Point2D} from "models";

import {RegionOpacity} from "enums";

rs.mock("stores", () => ({
    AppStore: {
        Instance: {
            imageRatio: 1,
            resetCursorRegionSpectralProfileProgress: rs.fn(),
            resetRegionSpectralProfileProgress: rs.fn()
        }
    },
    FileBrowserStore: {
        Instance: {
            exportRegionIndexes: [],
            updateExportRegionIndexes: rs.fn()
        }
    },
    HookStore: {
        Instance: {
            trigger: rs.fn()
        }
    },
    PreferenceStore: {
        Instance: {
            lowBandwidthMode: false
        }
    },
    WidgetsStore: {
        Instance: {
            pvGeneratorWidgets: new Map()
        }
    }
}));

rs.mock("stores/Frame", () => {
    class PointAnnotationStore {
        initializeStyles = rs.fn();
    }

    return {
        CURSOR_REGION_ID: 0,
        CompassAnnotationStore: rs.fn(),
        FrameStore: rs.fn(),
        PointAnnotationStore,
        RulerAnnotationStore: rs.fn(),
        TextAnnotationStore: rs.fn(),
        VectorAnnotationStore: rs.fn()
    };
});

rs.mock("models", () => ({
    Transform2D: rs.fn(),
    isValidWcsPoint: rs.fn(() => true)
}));

import {Transform2D} from "models";
import {HookStore} from "stores";

import {RegionSetStore} from "./RegionSetStore";
import {CURSOR_REGION_ID} from "./RegionStore";

const BACKEND_SERVICE = {
    removeRegion: rs.fn(),
    setCursor: rs.fn(),
    setRegion: rs.fn(() => Promise.resolve({regionId: 100}))
};

const PREFERENCE = {
    annotationColor: "#f00",
    annotationDashLength: 0,
    annotationLineWidth: 1,
    pointAnnotationShape: CARTA.PointAnnotationShape.SQUARE,
    pointAnnotationWidth: 4,
    regionColor: "#0f0",
    regionDashLength: 0,
    regionLineWidth: 1,
    regionType: CARTA.RegionType.RECTANGLE,
    textAnnotationLineWidth: 1
};

const MakeFrame = () =>
    ({
        center: {x: 0, y: 0},
        frameInfo: {fileId: 1},
        hasSquarePixels: true,
        validWcs: false,
        zoomLevel: 1
    }) as any;

const MakeRegionSet = () => {
    const frame = MakeFrame();
    const regionSet = new RegionSetStore(frame, PREFERENCE as any, BACKEND_SERVICE as any);
    frame.frameRegionSet = regionSet;
    const first = regionSet.addRectangularRegion({x: 10, y: 10}, 4, 4, true);
    first.setRegionId(1);
    const second = regionSet.addRectangularRegion({x: 20, y: 20}, 4, 4, true);
    second.setRegionId(2);
    const third = regionSet.addPolylineRegion(
        [
            {x: 30, y: 30},
            {x: 40, y: 40}
        ],
        true
    );
    third.setRegionId(3);
    return {regionSet, first, second, third};
};

describe("RegionSetStore multi-selection behavior", () => {
    let consoleLogSpy: MockInstance;

    beforeEach(() => {
        rs.clearAllMocks();
        consoleLogSpy = rs.spyOn(console, "log").mockImplementation(rs.fn());
    });

    afterEach(() => {
        consoleLogSpy.mockRestore();
    });

    test("selectSingleRegion replaces the selected id set and focus", () => {
        const {regionSet, first, second} = MakeRegionSet();

        regionSet.setSelectionByIds([first.regionId, second.regionId], first.regionId);
        regionSet.selectSingleRegion(second);

        expect(Array.from(regionSet.selectedRegionIds)).toEqual([second.regionId]);
        expect(regionSet.focusedRegion).toBe(second);
    });

    test("setRegionId preserves selection when a temporary region receives its backend id", () => {
        const {regionSet} = MakeRegionSet();
        const region = regionSet.addRectangularRegion({x: 50, y: 50}, 4, 4, true);

        regionSet.selectSingleRegion(region);
        region.setRegionId(100);

        expect(Array.from(regionSet.selectedRegionIds)).toEqual([100]);
        expect(regionSet.focusedRegion).toBe(region);
    });

    test("endCreating preserves selection after backend assigns the created region id", async () => {
        BACKEND_SERVICE.setRegion.mockResolvedValueOnce({regionId: 101});
        const {regionSet} = MakeRegionSet();
        const region = regionSet.addRectangularRegion({x: 50, y: 50}, 4, 4, true);

        region.beginCreating();
        regionSet.selectSingleRegion(region);
        await region.endCreating();

        expect(region.regionId).toBe(101);
        expect(Array.from(regionSet.selectedRegionIds)).toEqual([101]);
        expect(regionSet.focusedRegion).toBe(region);
    });

    test("setSelectionByIds filters cursor and missing ids", () => {
        const {regionSet, first} = MakeRegionSet();

        regionSet.setSelectionByIds([CURSOR_REGION_ID, first.regionId, 999], 999);

        expect(Array.from(regionSet.selectedRegionIds)).toEqual([first.regionId]);
        expect(regionSet.focusedRegion).toBe(first);
    });

    test("toggleRegionSelection adds and removes ids while keeping a valid focus", () => {
        const {regionSet, first, second} = MakeRegionSet();

        regionSet.selectSingleRegion(first);
        regionSet.toggleRegionSelection(second);
        expect(new Set(regionSet.selectedRegionIds)).toEqual(new Set([first.regionId, second.regionId]));
        expect(regionSet.focusedRegion).toBe(second);

        regionSet.toggleRegionSelection(second);
        expect(Array.from(regionSet.selectedRegionIds)).toEqual([first.regionId]);
        expect(regionSet.focusedRegion).toBe(first);
    });

    test("applyRegionBoxSelection adds box-selected regions when box includes selected and unselected regions", () => {
        const {regionSet, first, second, third} = MakeRegionSet();

        regionSet.setSelectionByIds([first.regionId, third.regionId], first.regionId);
        regionSet.applyRegionBoxSelection([first.regionId, second.regionId]);

        expect(new Set(regionSet.selectedRegionIds)).toEqual(new Set([first.regionId, second.regionId, third.regionId]));
        expect(regionSet.focusedRegion).toBe(second);
    });

    test("applyRegionBoxSelection toggles box-selected regions unless the box has mixed selection state", () => {
        const {regionSet, first, second, third} = MakeRegionSet();

        regionSet.selectSingleRegion(first);
        regionSet.applyRegionBoxSelection([second.regionId, third.regionId]);
        expect(new Set(regionSet.selectedRegionIds)).toEqual(new Set([first.regionId, second.regionId, third.regionId]));
        expect(regionSet.focusedRegion).toBe(third);

        regionSet.applyRegionBoxSelection([second.regionId, third.regionId]);
        expect(Array.from(regionSet.selectedRegionIds)).toEqual([first.regionId]);
        expect(regionSet.focusedRegion).toBe(first);
    });

    test("setFocusedRegion keeps non-cursor focus in the selected id set", () => {
        const {regionSet, first, second} = MakeRegionSet();

        regionSet.selectSingleRegion(first);
        regionSet.setFocusedRegion(second);

        expect(new Set(regionSet.selectedRegionIds)).toEqual(new Set([first.regionId, second.regionId]));
        expect(regionSet.focusedRegion).toBe(second);
    });

    test("selectRegionFromList centralizes toggle, range, and focus selection", () => {
        const {regionSet, first, second, third} = MakeRegionSet();
        const regions = [first, second, third];

        regionSet.selectRegionFromList(first, regions);
        regionSet.selectRegionFromList(third, regions, {range: true});
        expect(new Set(regionSet.selectedRegionIds)).toEqual(new Set([first.regionId, second.regionId, third.regionId]));
        expect(regionSet.focusedRegion).toBe(third);

        regionSet.selectRegionFromList(second, regions, {toggle: true});
        expect(new Set(regionSet.selectedRegionIds)).toEqual(new Set([first.regionId, third.regionId]));
        expect(regionSet.focusedRegion).toBe(third);

        regionSet.selectRegionFromList(third, regions);
        expect(new Set(regionSet.selectedRegionIds)).toEqual(new Set([first.regionId, third.regionId]));
        expect(regionSet.focusedRegion).toBe(third);
    });

    test("selectAdjacentRegionFromList handles single and range keyboard navigation", () => {
        const {regionSet, first, second, third} = MakeRegionSet();
        const regions = [first, second, third];

        regionSet.selectAdjacentRegionFromList(regions, 1, {wrap: true});
        expect(Array.from(regionSet.selectedRegionIds)).toEqual([first.regionId]);
        expect(regionSet.focusedRegion).toBe(first);

        regionSet.selectAdjacentRegionFromList(regions, 1, {range: true});
        expect(new Set(regionSet.selectedRegionIds)).toEqual(new Set([first.regionId, second.regionId]));
        expect(regionSet.focusedRegion).toBe(second);

        regionSet.selectAdjacentRegionFromList(regions, 1, {range: true});
        expect(new Set(regionSet.selectedRegionIds)).toEqual(new Set([first.regionId, second.regionId, third.regionId]));
        expect(regionSet.focusedRegion).toBe(third);

        regionSet.selectAdjacentRegionFromList(regions, -1, {range: true});
        expect(new Set(regionSet.selectedRegionIds)).toEqual(new Set([first.regionId, second.regionId]));
        expect(regionSet.focusedRegion).toBe(second);
    });

    test("region hotkeys preserve multi-selection while cycling focus", () => {
        const {regionSet, first, second, third} = MakeRegionSet();

        regionSet.setSelectionByIds([first.regionId, third.regionId], first.regionId);
        regionSet.selectNextRegion();

        expect(new Set(regionSet.selectedRegionIds)).toEqual(new Set([first.regionId, third.regionId]));
        expect(regionSet.focusedRegion).toBe(third);

        regionSet.selectNextRegion();
        expect(new Set(regionSet.selectedRegionIds)).toEqual(new Set([first.regionId, third.regionId]));
        expect(regionSet.focusedRegion).toBe(first);

        regionSet.selectSingleRegion(second);
        regionSet.selectNextRegion();
        expect(Array.from(regionSet.selectedRegionIds)).toEqual([third.regionId]);
        expect(regionSet.focusedRegion).toBe(third);
    });

    test("clearSelection focuses the cursor region", () => {
        const {regionSet, first} = MakeRegionSet();

        regionSet.selectSingleRegion(first);
        regionSet.clearSelection();

        expect(regionSet.selectedRegionIds.size).toBe(0);
        expect(regionSet.focusedRegion?.regionId).toBe(CURSOR_REGION_ID);
    });

    test("deleteRegion focuses the next remaining region when deleting the focused region", () => {
        const {regionSet, first, second, third} = MakeRegionSet();

        regionSet.setSelectionByIds([first.regionId, second.regionId, third.regionId], second.regionId);
        regionSet.deleteRegion(second);

        expect(Array.from(regionSet.selectedRegionIds)).toEqual([third.regionId]);
        expect(regionSet.focusedRegion).toBe(third);
    });

    test("deleteRegion advances focus across consecutive selected deletions", () => {
        const {regionSet, first, second, third} = MakeRegionSet();

        regionSet.setSelectionByIds([first.regionId, second.regionId], first.regionId);
        regionSet.deleteRegion(first);
        regionSet.deleteRegion(second);

        expect(Array.from(regionSet.selectedRegionIds)).toEqual([third.regionId]);
        expect(regionSet.focusedRegion).toBe(third);
    });

    test("deleteRegion uses editable region indexes when cursor exists", () => {
        const {regionSet, second, third} = MakeRegionSet();

        regionSet.selectSingleRegion(second);
        regionSet.deleteRegion(second);

        expect(Array.from(regionSet.selectedRegionIds)).toEqual([third.regionId]);
        expect(regionSet.focusedRegion).toBe(third);
    });

    test("translateRegionDrag moves selected unlocked regions only", () => {
        const {regionSet, first, second, third} = MakeRegionSet();
        second.setLocked(true);
        regionSet.setSelectionByIds([first.regionId, second.regionId, third.regionId], third.regionId);

        regionSet.translateRegionDrag(first, {x: 5, y: -2});

        expect(first.center).toEqual({x: 15, y: 8});
        expect(second.center).toEqual({x: 20, y: 20});
        expect(third.controlPoints).toEqual([
            {x: 35, y: 28},
            {x: 45, y: 38}
        ]);
    });

    test("bulk lock and visibility operations apply to selected regions", () => {
        const {regionSet, first, second, third} = MakeRegionSet();
        regionSet.setSelectionByIds([first.regionId, second.regionId], first.regionId);

        regionSet.toggleSelectedRegionsLocked();
        expect(first.isLocked).toBe(true);
        expect(second.isLocked).toBe(true);
        expect(third.isLocked).toBe(false);

        regionSet.toggleSelectedRegionsLocked();
        expect(first.isLocked).toBe(false);
        expect(second.isLocked).toBe(false);

        regionSet.toggleSelectedRegionsVisibility();
        expect(first.opacity).toBe(RegionOpacity.SemiTransparent);
        expect(second.opacity).toBe(RegionOpacity.SemiTransparent);
        expect(third.opacity).toBe(RegionOpacity.Visible);
    });

    test("visibility changes do not mutate lock state", () => {
        const {regionSet, first, second} = MakeRegionSet();
        second.setLocked(true);
        regionSet.setEditableRegionsOpacity(RegionOpacity.Invisible);

        expect(first.isLocked).toBe(false);
        expect(second.isLocked).toBe(true);

        regionSet.setEditableRegionsOpacity(RegionOpacity.Visible);
        expect(first.isLocked).toBe(false);
        expect(second.isLocked).toBe(true);
    });

    test("addRegionAsync refuses a point that is not finite, and adds no region", async () => {
        const {regionSet} = MakeRegionSet();
        const regionCount = regionSet.regions.length;
        const nullPoint = {x: null, y: null} as unknown as Point2D;

        await expect(regionSet.addRegionAsync(CARTA.RegionType.POINT, [nullPoint])).rejects.toThrow("not finite");
        await expect(
            regionSet.addRegionAsync(CARTA.RegionType.RECTANGLE, [
                {x: 10, y: -Number.MAX_VALUE},
                {x: 4, y: 4}
            ])
        ).rejects.toThrow("not finite");
        expect(regionSet.regions).toHaveLength(regionCount);
        expect(BACKEND_SERVICE.setRegion).not.toHaveBeenCalled();
    });

    test("bulk locking skips hidden regions", () => {
        const {regionSet, first, second} = MakeRegionSet();
        second.setOpacity(RegionOpacity.Invisible);
        regionSet.setSelectionByIds([first.regionId, second.regionId], first.regionId);

        regionSet.toggleSelectedRegionsLocked();

        expect(first.isLocked).toBe(true);
        expect(second.isLocked).toBe(false);
    });
});

describe("RegionSetStore restoring an existing region", () => {
    beforeEach(() => {
        rs.clearAllMocks();
        rs.spyOn(console, "log").mockImplementation(rs.fn());
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("resolves once the backend has given the region the ID it keeps", async () => {
        let sentRegionId: number | undefined;
        BACKEND_SERVICE.setRegion.mockImplementationOnce(((_fileId: number, _previousId: number, region: {regionId: number}) => {
            sentRegionId = region.regionId;
            return Promise.resolve({regionId: 105});
        }) as any);
        const regionSet = new RegionSetStore(MakeFrame(), PREFERENCE as any, BACKEND_SERVICE as any);

        const region = await regionSet.addExistingRegionAsync(
            [
                {x: 1, y: 1},
                {x: 2, y: 2}
            ],
            0,
            CARTA.RegionType.RECTANGLE,
            "saved",
            "#123456",
            2,
            [0]
        );

        expect(BACKEND_SERVICE.setRegion).toHaveBeenCalledTimes(1);
        // The temporary ID is below every special region ID, such as -1 for the whole image.
        expect(sentRegionId).toBeLessThan(-4);
        expect(region?.regionId).toBe(105);
        expect(region?.color).toBe("#123456");
    });

    test("asks the backend for the given ID, or for a new ID", async () => {
        BACKEND_SERVICE.setRegion.mockClear();
        BACKEND_SERVICE.setRegion.mockImplementationOnce((() => Promise.resolve({regionId: 7})) as any).mockImplementationOnce((() => Promise.resolve({regionId: 8})) as any);
        const regionSet = new RegionSetStore(MakeFrame(), PREFERENCE as any, BACKEND_SERVICE as any);

        await regionSet.addExistingRegionAsync([{x: 1, y: 1}], 0, CARTA.RegionType.POINT, "", "#123456", 2, [0], undefined, 7);
        await regionSet.addExistingRegionAsync([{x: 1, y: 1}], 0, CARTA.RegionType.POINT, "", "#123456", 2, [0]);

        expect(BACKEND_SERVICE.setRegion.mock.calls.map(call => (call as unknown[])[1])).toEqual([7, -1]);
    });

    test("adds several regions at once, and removes each region that the backend refuses", async () => {
        BACKEND_SERVICE.setRegion
            .mockImplementationOnce((() => Promise.resolve({regionId: 11})) as any)
            .mockImplementationOnce((() => Promise.reject(new Error("refused"))) as any)
            .mockImplementationOnce((() => Promise.resolve({regionId: 13})) as any);
        const regionSet = new RegionSetStore(MakeFrame(), PREFERENCE as any, BACKEND_SERVICE as any);
        const before = regionSet.regions.length;
        const settings = {points: [{x: 1, y: 1}], rotation: 0, regionType: CARTA.RegionType.POINT, name: "", color: "#123456", lineWidth: 2, dashes: [0]};
        let changes = 0;
        const dispose = reaction(
            () => regionSet.regions.map(region => region.regionId),
            () => changes++
        );

        const regions = await regionSet.addExistingRegionsAsync([settings, settings, settings]);
        dispose();

        expect(regions.map(region => region?.regionId)).toEqual([11, undefined, 13]);
        expect(regionSet.regions.length).toBe(before + 2);
        // The regions are added at once, and get their IDs at once.
        expect(changes).toBe(2);
    });

    test("removes a region that the backend does not accept, without asking the backend to remove another region", async () => {
        BACKEND_SERVICE.setRegion.mockImplementationOnce(() => Promise.reject(new Error("refused")));
        BACKEND_SERVICE.removeRegion.mockClear();
        const regionSet = new RegionSetStore(MakeFrame(), PREFERENCE as any, BACKEND_SERVICE as any);
        const before = regionSet.regions.length;

        const region = await regionSet.addExistingRegionAsync([{x: 1, y: 1}], 0, CARTA.RegionType.POINT, "saved", "#123456", 2, [0]);

        expect(region).toBeUndefined();
        expect(regionSet.regions.length).toBe(before);
        expect(BACKEND_SERVICE.removeRegion).not.toHaveBeenCalled();
    });
});

describe("RegionSetStore hooks", () => {
    const getRegionEvents = () => (HookStore.Instance.trigger as Mock).mock.calls.filter(([event]) => event === "regionCreated" || event === "regionRemoved").map(([event, payload]) => [event, payload.region?.regionId ?? payload.regionId]);

    beforeEach(() => {
        rs.clearAllMocks();
        rs.spyOn(console, "log").mockImplementation(rs.fn());
    });

    test("a drawn region is reported once it is finished and has its ID", async () => {
        const regionSet = new RegionSetStore(MakeFrame(), PREFERENCE as any, BACKEND_SERVICE as any);
        const region = regionSet.addRectangularRegion({x: 1, y: 1}, 0, 0, true);
        region.beginCreating();
        expect(getRegionEvents()).toEqual([]);

        await region.endCreating();
        expect(getRegionEvents()).toEqual([["regionCreated", 100]]);

        regionSet.deleteRegion(region);
        expect(getRegionEvents()).toEqual([
            ["regionCreated", 100],
            ["regionRemoved", 100]
        ]);
    });

    test("regionSelected fires for each change of the selection, however it is made", () => {
        const {regionSet, first, second} = MakeRegionSet();
        const getSelections = () => (HookStore.Instance.trigger as Mock).mock.calls.filter(([event]) => event === "regionSelected").map(([, {region, regionIds}]) => [region.regionId, regionIds]);
        regionSet.selectSingleRegion(first);
        regionSet.selectSingleRegion(first);
        regionSet.toggleRegionSelection(second);
        regionSet.setFocusedRegion(first);
        regionSet.clearSelection();
        regionSet.setSelectionByIds([1, 2], 2);
        expect(getSelections()).toEqual([
            [1, [1]],
            [2, [1, 2]],
            [1, [1, 2]],
            [2, [1, 2]]
        ]);
    });

    test("a drawing that is dropped is not reported", () => {
        const regionSet = new RegionSetStore(MakeFrame(), PREFERENCE as any, BACKEND_SERVICE as any);
        regionSet.deleteRegion(regionSet.addRectangularRegion({x: 1, y: 1}, 0, 0, true));
        expect(getRegionEvents()).toEqual([]);
    });

    test("a region from addRegionAsync and an imported region are reported once", async () => {
        const regionSet = new RegionSetStore(MakeFrame(), PREFERENCE as any, BACKEND_SERVICE as any);
        await regionSet.addRegionAsync(CARTA.RegionType.POINT, [{x: 1, y: 1}]);
        regionSet.addExistingRegion([{x: 1, y: 1}], 0, CARTA.RegionType.POINT, 7, "", "#123456", 2, [0], true);
        expect(getRegionEvents()).toEqual([
            ["regionCreated", 100],
            ["regionCreated", 7]
        ]);
    });
});

describe("RegionSetStore migration to a matched image", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    test.each([
        [true, {x: 110, y: 10}, {x: 8, y: 8}],
        [false, {x: -90, y: 10}, {x: 2, y: 2}]
    ])("takes the scale at the center in the matched image (forward: %s)", (isForward, newCenter, newSize) => {
        const {regionSet: source} = MakeRegionSet();
        const frame = MakeFrame();
        const target = new RegionSetStore(frame, PREFERENCE as any, BACKEND_SERVICE as any);
        frame.regionSet = target;
        // the matched image is shifted by 100 pixels
        (AST.transformPoint as Mock).mockImplementation((_transform, x: number, y: number, isForwardTransform: boolean) => ({x: x + (isForwardTransform ? 100 : -100), y}));
        const sampledPoints: Point2D[] = [];
        (Transform2D as unknown as Mock).mockImplementation(function (_transform, point: Point2D) {
            sampledPoints.push(point);
            return {scale: 2, rotation: 0, isValid: true};
        });

        target.migrateRegionsFromExistingSet(source, 1 as any, isForward);

        expect(sampledPoints[0]).toEqual(isForward ? {x: 10, y: 10} : {x: -90, y: 10});
        const migrated = target.regions.find(region => region.regionType === CARTA.RegionType.RECTANGLE);
        expect(migrated?.center).toEqual(newCenter);
        expect(migrated?.size).toEqual(newSize);
    });

    test("does not copy a line that has an end the image cannot show", () => {
        const {regionSet: source} = MakeRegionSet();
        const frame = MakeFrame();
        const target = new RegionSetStore(frame, PREFERENCE as any, BACKEND_SERVICE as any);
        frame.regionSet = target;
        (Transform2D as unknown as Mock).mockImplementation(function () {
            return {scale: 0, rotation: 0, isValid: false};
        });
        (AST.transformPoint as Mock).mockImplementation((_transform, x: number, y: number) => (x > 100 ? {x: -Number.MAX_VALUE, y: -Number.MAX_VALUE} : {x, y}));
        source.addLineRegion([
            {x: 10, y: 10},
            {x: 200, y: 10}
        ]);
        source.addLineRegion([
            {x: 20, y: 20},
            {x: 30, y: 30}
        ]);

        // The two rectangles and the first line
        expect(target.migrateRegionsFromExistingSet(source, 1 as any, true)).toHaveLength(3);

        const lines = target.regions.filter(region => region.regionType === CARTA.RegionType.LINE);
        expect(lines.map(line => line.controlPoints.length)).toEqual([2]);
        // The local scale is not known, so a box has no size there
        expect(target.regions.some(region => region.regionType === CARTA.RegionType.RECTANGLE)).toBe(false);
    });

    test("does not count a region that the image already has as not copied", () => {
        const {regionSet: source} = MakeRegionSet();
        const frame = MakeFrame();
        const target = new RegionSetStore(frame, PREFERENCE as any, BACKEND_SERVICE as any);
        frame.regionSet = target;
        (Transform2D as unknown as Mock).mockImplementation(function () {
            return {scale: 1, rotation: 0, isValid: true};
        });
        (AST.transformPoint as Mock).mockImplementation((_transform, x: number, y: number) => ({x, y}));
        source.regions.forEach((region, index) => (region.modifiedTimestamp = index + 1));
        expect(target.migrateRegionsFromExistingSet(source, 1 as any, true)).toEqual([]);

        (AST.transformPoint as Mock).mockImplementation(() => ({x: -Number.MAX_VALUE, y: -Number.MAX_VALUE}));

        expect(target.migrateRegionsFromExistingSet(source, 1 as any, true)).toEqual([]);
    });

    test("keeps the sampling width of a line and a polyline", () => {
        const {regionSet: source, third: polyline} = MakeRegionSet();
        const frame = MakeFrame();
        const target = new RegionSetStore(frame, PREFERENCE as any, BACKEND_SERVICE as any);
        frame.regionSet = target;
        (AST.transformPoint as Mock).mockImplementation((_transform, x: number, y: number) => ({x, y}));
        const line = source.addLineRegion([
            {x: 20, y: 20},
            {x: 30, y: 30}
        ]);
        line.setLineRegionSampleWidth(7);
        polyline.setLineRegionSampleWidth(5);

        target.migrateRegionsFromExistingSet(source, 1 as any, true);

        const widthOf = (type: CARTA.RegionType) => target.regions.find(region => region.regionType === type)?.lineRegionSampleWidth;
        expect([widthOf(CARTA.RegionType.LINE), widthOf(CARTA.RegionType.POLYLINE)]).toEqual([7, 5]);

        line.setLineRegionSampleWidth(9);
        polyline.setLineRegionSampleWidth(5);
        target.migrateRegionsFromExistingSet(source, 1 as any, true);
        expect(target.regions.filter(r => r.regionType === CARTA.RegionType.LINE).map(r => r.lineRegionSampleWidth)).toEqual([7, 9]);
        expect(target.regions.filter(r => r.regionType === CARTA.RegionType.POLYLINE)).toHaveLength(1);
    });

    test("copies regions that are made on the same clock tick", () => {
        rs.spyOn(performance, "now").mockReturnValue(2206.5);
        const {regionSet: source} = MakeRegionSet();
        const {regionSet: target} = MakeRegionSet();
        (Transform2D as unknown as Mock).mockImplementation(function () {
            return {scale: 1, rotation: 0, isValid: true};
        });
        (AST.transformPoint as Mock).mockImplementation((_transform, x: number, y: number) => ({x, y}));

        target.migrateRegionsFromExistingSet(source, 1 as any, true);
        expect(target.regions).toHaveLength(1 + 3 + 3);

        // The copies are not copied again
        target.migrateRegionsFromExistingSet(source, 1 as any, true);
        expect(target.regions).toHaveLength(1 + 3 + 3);
    });

    test("does not copy a polygon or a polyline that has a vertex the image cannot show", () => {
        const {regionSet: source} = MakeRegionSet();
        const frame = MakeFrame();
        const target = new RegionSetStore(frame, PREFERENCE as any, BACKEND_SERVICE as any);
        frame.regionSet = target;
        (Transform2D as unknown as Mock).mockImplementation(function () {
            return {scale: 1, rotation: 0, isValid: true};
        });
        (AST.transformPoint as Mock).mockImplementation((_transform, x: number, y: number) => (x > 100 ? {x: -Number.MAX_VALUE, y: -Number.MAX_VALUE} : {x, y}));
        source.addPolygonalRegion([
            {x: 10, y: 10},
            {x: 20, y: 10},
            {x: 200, y: 20},
            {x: 10, y: 20}
        ]);
        source.addPolylineRegion([
            {x: 10, y: 10},
            {x: 20, y: 20},
            {x: 200, y: 20}
        ]);

        target.migrateRegionsFromExistingSet(source, 1 as any, true);

        expect(target.regions.some(region => region.regionType === CARTA.RegionType.POLYGON)).toBe(false);
        // Only the original valid polyline (id 3, points 30,30 & 40,40) is copied; the one with a bad vertex is not
        expect(target.regions.filter(region => region.regionType === CARTA.RegionType.POLYLINE)).toHaveLength(1);
    });
});
