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
            getFrame: rs.fn(),
            regionAnalyses: {moveCursor: rs.fn(), refresh: rs.fn(), refreshDrafts: rs.fn()}
        }
    },
    FileBrowserStore: {
        Instance: {
            exportRegionIndexes: [],
            updateExportRegionIndexes: rs.fn()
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

import {forgetRegionIds, newRegionId, restartRegionNumbers} from "./RegionIds";
import {RegionSetStore} from "./RegionSetStore";
import {CURSOR_REGION_ID} from "./RegionStore";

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
    const regionSet = new RegionSetStore(frame, PREFERENCE as any);
    frame.regionSet = regionSet;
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

    test("matching and unmatching mirrored images preserves annulus geometry", () => {
        const transformPoint = AST.transformPoint as Mock;
        transformPoint.mockImplementation((_mapping, x, y) => ({x: 40 - x, y}));
        try {
            const source = new RegionSetStore(MakeFrame(), PREFERENCE as any);
            const annulus = source.addAnnulusRegion({x: 20, y: 20}, 7, 3, 3.5, 1.5, true);
            annulus.setRotation(30, true);
            annulus.setRegionId(1);
            const target = new RegionSetStore(MakeFrame(), PREFERENCE as any);
            target.migrateRegionsFromExistingSet(source, {} as any, true);
            const migrated = target.regions.find(region => region.regionType === CARTA.RegionType.ANNULUS)!;
            expect(migrated.rotation % 180).toBeCloseTo(150);
            expect(migrated.size.x).toBeCloseTo(3);
            expect(migrated.size.y).toBeCloseTo(7);
            expect(migrated.innerSize.x).toBeCloseTo(1.5);
            expect(migrated.innerSize.y).toBeCloseTo(3.5);

            const restored = new RegionSetStore(MakeFrame(), PREFERENCE as any);
            restored.migrateRegionsFromExistingSet(target, {} as any);
            expect(restored.regions.find(region => region.regionType === CARTA.RegionType.ANNULUS)!.rotation % 180).toBeCloseTo(30);
        } finally {
            transformPoint.mockReset();
        }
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

    test("endCreating gives the created region its ID and preserves the selection", () => {
        newRegionId(100);
        const {regionSet} = MakeRegionSet();
        const region = regionSet.addRectangularRegion({x: 50, y: 50}, 4, 4, true);

        region.beginCreating();
        regionSet.selectSingleRegion(region);
        region.endCreating();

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
    });

    // Scripts add regions through addRegionAsync, so it checks annulus axes as addAnnulusRegion does.
    test.each([
        [
            CARTA.RegionType.ANNULUS,
            [
                {x: 10, y: 20},
                {x: 0, y: 5}
            ],
            "Annulus axes must be positive numbers"
        ],
        [
            CARTA.RegionType.ANNULUS,
            [
                {x: 10, y: 20},
                {x: 10, y: 20}
            ],
            "Annulus inner axes must be smaller than its outer axes"
        ],
        [
            CARTA.RegionType.ANNULUS,
            [
                {x: 10, y: 20},
                {x: 8, y: 10}
            ],
            "Annulus inner axes must have the same ratio as its outer axes"
        ],
        [
            CARTA.RegionType.ANNANNULUS,
            [
                {x: 10, y: 20},
                {x: 12.5, y: 25}
            ],
            "Annulus inner axes must be smaller than its outer axes"
        ],
        [CARTA.RegionType.ANNULUS, [{x: 10, y: 20}], "An annulus needs a center, an outer size and an inner size"]
    ] as const)("addRegionAsync refuses annulus type %d with sizes %j and adds no region", async (regionType, sizes, message) => {
        const {regionSet} = MakeRegionSet();
        const regionCount = regionSet.regions.length;

        await expect(regionSet.addRegionAsync(regionType, [{x: 50, y: 50}, ...sizes])).rejects.toThrow(message);
        expect(regionSet.regions).toHaveLength(regionCount);
    });

    test("bulk locking skips hidden regions", () => {
        const {regionSet, first, second} = MakeRegionSet();
        second.setOpacity(RegionOpacity.Invisible);
        regionSet.setSelectionByIds([first.regionId, second.regionId], first.regionId);

        regionSet.toggleSelectedRegionsLocked();

        expect(first.isLocked).toBe(true);
        expect(second.isLocked).toBe(false);
    });

    test("addAnnulusRegion creates an annulus region with outer and inner radii", () => {
        const {regionSet} = MakeRegionSet();
        const annulus = regionSet.addAnnulusRegion({x: 50, y: 50}, 20, 10, 10, 5, true);
        expect(annulus.regionType).toBe(CARTA.RegionType.ANNULUS);
        expect(annulus.center).toEqual({x: 50, y: 50});
        expect(annulus.size).toEqual({x: 10, y: 20});
        expect(annulus.innerSize).toEqual({x: 5, y: 10});
    });

    test.each([
        ["addAnnulusRegion", [20, 10, 0, 5], "Annulus axes must be positive numbers"],
        ["addAnnulusRegion", [20, -10, 10, 5], "Annulus axes must be positive numbers"],
        ["addAnnulusRegion", [20, 10, NaN, 5], "Annulus axes must be positive numbers"],
        ["addAnnulusRegion", [20, 10, 20, 10], "Annulus inner axes must be smaller than its outer axes"],
        ["addAnnulusRegion", [20, 10, 10, 8], "Annulus inner axes must have the same ratio as its outer axes"],
        ["addAnnAnnulusRegion", [20, 10, 25, 12.5], "Annulus inner axes must be smaller than its outer axes"]
    ] as const)("%s refuses invalid axes %j with an error and adds no region", (method, [outerMajor, outerMinor, innerMajor, innerMinor], message) => {
        const {regionSet} = MakeRegionSet();
        const regionCount = regionSet.regions.length;

        expect(() => regionSet[method]({x: 50, y: 50}, outerMajor, outerMinor, innerMajor, innerMinor)).toThrow(message);
        expect(regionSet.regions.length).toBe(regionCount);
    });

    // A workspace restores each region through addExistingRegion with its saved control points.
    test.each([CARTA.RegionType.ANNULUS, CARTA.RegionType.ANNANNULUS])("addExistingRegion restores type %d with its inner axes, rotation and style", regionType => {
        const {regionSet} = MakeRegionSet();
        const points = [
            {x: 45, y: 45},
            {x: 12, y: 20},
            {x: 6, y: 10}
        ];

        forgetRegionIds();
        const region = regionSet.addExistingRegion({points, rotation: 35, regionType, requestedId: 7, name: "saved annulus", color: "#ff00ff", lineWidth: 3, dashes: [4]});

        expect(region.regionType).toBe(regionType);
        expect(region.regionId).toBe(7);
        expect(region.controlPoints).toEqual(points);
        expect(region.center).toEqual(points[0]);
        expect(region.size).toEqual(points[1]);
        expect(region.innerSize).toEqual(points[2]);
        expect(region.rotation).toBe(35);
        expect(region).toMatchObject({name: "saved annulus", color: "#ff00ff", lineWidth: 3, dashLength: 4});
    });

    test.each(["addAnnulusRegion", "addAnnAnnulusRegion"] as const)("%s starts a temporary region with zero axes for drawing", method => {
        const {regionSet} = MakeRegionSet();

        const draft = regionSet[method]({x: 50, y: 50}, 0, 0, 0, 0, true);
        expect(regionSet.regions).toContain(draft);
        expect(draft.size).toEqual({x: 0, y: 0});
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

    const settings = {points: [{x: 1, y: 1}], rotation: 0, regionType: CARTA.RegionType.POINT, name: "saved", color: "#123456", lineWidth: 2, dashes: [0]};

    test("gives each region the requested ID, or a new one that no region had", () => {
        forgetRegionIds();
        const regionSet = new RegionSetStore(MakeFrame(), PREFERENCE as any);
        const otherSet = new RegionSetStore(MakeFrame(), PREFERENCE as any);

        const regions = regionSet.addExistingRegions([settings, {...settings, requestedId: 7}, settings]);
        const [other] = otherSet.addExistingRegions([settings]);

        expect(regions.map(region => region.regionId)).toEqual([1, 7, 8]);
        expect(other.regionId).toBe(9);
        expect([regions[0].name, regions[0].color]).toEqual(["saved", "#123456"]);
        // A region that is deleted does not give its ID back.
        otherSet.deleteRegion(other);
        expect(otherSet.addExistingRegions([settings])[0].regionId).toBe(10);
    });

    test("an ID is never used again, but the numbers that the user sees start from 1 after all images are closed", () => {
        forgetRegionIds();
        const regionSet = new RegionSetStore(MakeFrame(), PREFERENCE as any);
        const unnamed = {...settings, name: undefined};
        const [first] = regionSet.addExistingRegions([unnamed]);
        expect(first.nameString).toBe("Region 1");

        restartRegionNumbers();
        const otherSet = new RegionSetStore(MakeFrame(), PREFERENCE as any);
        // The second one comes from a workspace that was saved when the first one had its ID.
        const [next, restored] = otherSet.addExistingRegions([unnamed, {...unnamed, requestedId: first.regionId}]);
        expect(next.regionId).toBeGreaterThan(first.regionId);
        expect(next.nameString).toBe("Region 1");
        expect(restored.regionId).toBeGreaterThan(next.regionId);
        expect(restored.nameString).toBe(`Region ${first.regionId}`);
    });

    test("adds several regions at once", () => {
        const regionSet = new RegionSetStore(MakeFrame(), PREFERENCE as any);
        const before = regionSet.regions.length;
        let changes = 0;
        const dispose = reaction(
            () => regionSet.regions.map(region => region.regionId),
            () => changes++
        );

        regionSet.addExistingRegions([settings, settings, settings]);
        dispose();

        expect(regionSet.regions.length).toBe(before + 3);
        expect(changes).toBe(1);
    });

    test("a region from a script has its ID when the call ends", async () => {
        forgetRegionIds();
        const regionSet = new RegionSetStore(MakeFrame(), PREFERENCE as any);

        const region = await regionSet.addRegionAsync(CARTA.RegionType.POINT, [{x: 1, y: 1}], 0, "target");

        expect([region.regionId, region.name]).toEqual([1, "target"]);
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
        const target = new RegionSetStore(frame, PREFERENCE as any);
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
        const target = new RegionSetStore(frame, PREFERENCE as any);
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

        target.migrateRegionsFromExistingSet(source, 1 as any, true);

        const lines = target.regions.filter(region => region.regionType === CARTA.RegionType.LINE);
        expect(lines.map(line => line.controlPoints.length)).toEqual([2]);
        // The local scale is not known, so a box has no size there
        expect(target.regions.some(region => region.regionType === CARTA.RegionType.RECTANGLE)).toBe(false);
    });

    test("keeps the sampling width of a line and a polyline", () => {
        const {regionSet: source, third: polyline} = MakeRegionSet();
        const frame = MakeFrame();
        const target = new RegionSetStore(frame, PREFERENCE as any);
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

    test("the clip range of the matched image follows its region to the reference and back", () => {
        const {regionSet: matched, second} = MakeRegionSet();
        const {regionSet: reference, first} = MakeRegionSet();
        const followClipRegion = rs.fn();
        const useClipRegion = (regionSet: RegionSetStore, clipRegionId: number) => ((regionSet as any).frame.renderConfig = {clipRegionId, followClipRegion});
        (Transform2D as unknown as Mock).mockImplementation(function () {
            return {scale: 1, rotation: 0, isValid: true};
        });
        (AST.transformPoint as Mock).mockImplementation((_transform, x: number, y: number) => ({x, y}));
        const copyOf = (regionSet: RegionSetStore, timestamp: number) => regionSet.regions.find(({modifiedTimestamp}) => modifiedTimestamp === timestamp)!.regionId;

        useClipRegion(matched, second.regionId);
        useClipRegion(reference, first.regionId);
        reference.migrateRegionsFromExistingSet(matched, 1 as any, true);
        const idInReference = copyOf(reference, second.modifiedTimestamp);
        expect(idInReference).not.toBe(second.regionId);
        expect(followClipRegion.mock.calls).toEqual([[idInReference]]);

        matched.regions.slice(1).forEach(region => matched.deleteRegion(region));
        followClipRegion.mockClear();
        useClipRegion(matched, idInReference);
        matched.migrateRegionsFromExistingSet(reference, 1 as any);
        expect(followClipRegion.mock.calls).toEqual([[copyOf(matched, second.modifiedTimestamp)]]);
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

    test("does not copy a polygon with fewer than 3 valid vertices or a polyline with fewer than 2", () => {
        const {regionSet: source} = MakeRegionSet();
        const frame = MakeFrame();
        const target = new RegionSetStore(frame, PREFERENCE as any);
        frame.regionSet = target;
        (Transform2D as unknown as Mock).mockImplementation(function () {
            return {scale: 1, rotation: 0, isValid: true};
        });
        (AST.transformPoint as Mock).mockImplementation((_transform, x: number, y: number) => (x > 100 ? {x: -Number.MAX_VALUE, y: -Number.MAX_VALUE} : {x, y}));
        source.addPolygonalRegion([
            {x: 10, y: 10},
            {x: 20, y: 20},
            {x: 200, y: 30}
        ]);
        source.addPolylineRegion([
            {x: 10, y: 10},
            {x: 200, y: 20}
        ]);

        target.migrateRegionsFromExistingSet(source, 1 as any, true);

        expect(target.regions.some(region => region.regionType === CARTA.RegionType.POLYGON)).toBe(false);
        // Only the original valid polyline (id 3, points 30,30 & 40,40) is copied; the degenerate one is dropped
        expect(target.regions.filter(region => region.regionType === CARTA.RegionType.POLYLINE)).toHaveLength(1);
    });
});
