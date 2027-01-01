import {rs} from "@rstest/core";
import * as AST from "ast_wrapper";
import {CARTA} from "carta-protobuf";

import {ConnectionStatus} from "enums";
import {type Point2D} from "models";
import {type AppStore, PreferenceStore, ScriptingStore} from "stores";
import {type FrameStore, OverlayScaleBarStore} from "stores/Frame";
import {forgetRegionIds} from "stores/Frame/Region/RegionIds";
import {isAddedByScript} from "stores/Frame/Region/regionOrigin";
import {RegionSetStore} from "stores/Frame/Region/RegionSetStore";

import RegionType = CARTA.RegionType;

function errorOf(call: () => unknown): unknown {
    try {
        call();
    } catch (err) {
        return err;
    }
    return undefined;
}

describe("regions for scripts", () => {
    function createSession({isMatched = false} = {}) {
        forgetRegionIds();
        const createFrame = (fileId: number) => {
            const frame = {
                frameInfo: {fileId},
                center: {x: 0, y: 0},
                isValidWcs: false,
                overlayScaleBarSettings: new OverlayScaleBarStore(),
                getRegion: (id: number) => frame.regionSet.regions.find(region => region.regionId === id)
            } as unknown as FrameStore & {
                regionSet: RegionSetStore;
                spatialReference?: FrameStore;
            };
            (frame as {regionSet: RegionSetStore}).regionSet = new RegionSetStore(frame, PreferenceStore.Instance);
            return frame;
        };
        const [first, second] = [createFrame(3), createFrame(4)];
        if (isMatched) {
            Object.assign(second, {spatialReference: first, regionSet: first.regionSet});
        }
        const add = (requestedId: number, regionType: RegionType, name: string) =>
            first.regionSet.addExistingRegion({
                points: [
                    {x: 10, y: 20},
                    {x: 4, y: 6}
                ],
                rotation: 30,
                regionType,
                name,
                color: "#ff0000",
                lineWidth: 2,
                dashes: [],
                requestedId
            });
        add(71, RegionType.RECTANGLE, "source");
        add(75, RegionType.ANNTEXT, "label");
        const exportRegions = rs.fn(async (..._args: unknown[]) => {});
        const appStore = {
            frames: [first, second],
            exportRegions,
            isImageAvailable: () => true,
            backendService: {connectionStatus: ConnectionStatus.ACTIVE},
            widgetsStore: {floatingWidgets: []},
            layoutStore: {layoutModel: null},
            animatorStore: {animationMode: 0, playMode: 0, step: 1, frameRate: 5, isAnimationActive: false},
            activeImageIndex: 0
        };
        return {store: new ScriptingStore(appStore as unknown as AppStore), first, second, exportRegions};
    }

    test("draw the ellipses of a matched image in the pixels of its reference, which has the regions", async () => {
        const {store, first, second} = createSession({isMatched: true});
        // The reference shows the image at half the scale, rotated by 90 degrees and moved.
        rs.spyOn(AST, "transformPoint").mockImplementation((_transform: unknown, x: number, y: number) => ({x: 100 - y / 2, y: 50 + x / 2}));
        Object.assign(first, {hasSquarePixels: true});
        Object.assign(second, {hasSquarePixels: true, spatialTransformAST: 1});
        const ellipse = {center: {x: 4, y: 6}, radii: {x: 2, y: 1}, rotation: 10, name: "Fit 1"};
        const [{regionId}] = await store.addEllipses(4, [ellipse]);
        const region = first.getRegion(regionId)!;
        expect(isAddedByScript(region)).toBe(true);
        expect(region).toMatchObject({regionType: RegionType.ANNELLIPSE, name: "Fit 1", center: {x: 97, y: 52}, size: {x: 1, y: 0.5}});
        expect(region.rotation).toBeCloseTo(100);

        const [{regionId: ownId}] = await store.addEllipses(3, [ellipse]);
        expect(first.getRegion(ownId)).toMatchObject({center: {x: 4, y: 6}, rotation: 10});

        Object.assign(first, {hasSquarePixels: false});
        expect(await store.addEllipses(3, [ellipse, {...ellipse, rotation: 180}])).toMatchObject([{regionType: RegionType.ANNPOLYGON}, {regionType: RegionType.ANNELLIPSE}]);

        // Nothing is drawn if one has no place.
        rs.spyOn(AST, "transformPoint").mockReturnValue({x: -Number.MAX_VALUE, y: -Number.MAX_VALUE});
        const {length} = first.regionSet.regions;
        await expect(store.addEllipses(4, [ellipse])).rejects.toMatchObject({reason: "unsupported_region"});
        expect(first.regionSet.regions).toHaveLength(length);
    });

    test("are refused when they belong to another image than the one that their numbers were converted for", async () => {
        const {store, first} = createSession({isMatched: true});
        const points = [
            {x: 1, y: 2},
            {x: 3, y: 4}
        ];
        const {length} = first.regionSet.regions;
        await expect(store.addRegion(4, 4, RegionType.RECTANGLE, points)).rejects.toMatchObject({reason: "region_owner_changed"});
        expect(errorOf(() => store.changeRegion(4, 4, 71, "setCenter", [{x: 1, y: 1}]))).toMatchObject({reason: "region_owner_changed"});
        expect(errorOf(() => store.setAnnulusAxes(4, 71, {x: 2, y: 2}, {x: 1, y: 1}, 4))).toMatchObject({reason: "region_owner_changed"});
        expect(first.regionSet.regions).toHaveLength(length);
        expect(first.getRegion(71)?.center).toEqual({x: 10, y: 20});

        const id = await store.addRegion(4, 3, RegionType.RECTANGLE, points, 0, "new");
        expect(first.getRegion(id)).toMatchObject({name: "new", center: {x: 1, y: 2}});
        expect(isAddedByScript(first.getRegion(id)!)).toBe(true);
        store.changeRegion(4, 3, 71, "setCenter", [{x: 1, y: 1}]);
        expect(first.getRegion(71)?.center).toEqual({x: 1, y: 1});
        expect(errorOf(() => store.changeRegion(4, 3, 71, "setLocked", [true]))).toMatchObject({reason: "unsupported_region"});
    });

    test("read and change the axes of an annulus", () => {
        const {store, first} = createSession();
        const annulus = first.regionSet.addExistingRegion({
            points: [
                {x: 10, y: 20},
                {x: 4, y: 8},
                {x: 1, y: 2}
            ],
            rotation: 0,
            regionType: RegionType.ANNULUS,
            name: "ring",
            color: undefined,
            lineWidth: undefined,
            dashes: undefined,
            requestedId: 80
        });
        const regionOf = (id: number) => store.getState(true).images[0].regions?.find(({regionId}) => regionId === id);
        expect(regionOf(80)).toMatchObject({size: {x: 4, y: 8}, innerSize: {x: 1, y: 2}});
        expect(regionOf(71)).not.toHaveProperty("innerSize");

        store.setAnnulusAxes(3, 80, {x: 6, y: 6}, {x: 3, y: 3});
        const points = [
            {x: 10, y: 20},
            {x: 6, y: 6},
            {x: 3, y: 3}
        ];
        expect(annulus.controlPoints).toEqual(points);

        // A value that does not fit is refused, not changed to one that fits.
        const setAxes = (outer: unknown, inner: unknown, regionId = 80) => errorOf(() => store.setAnnulusAxes(3, regionId, outer as Point2D, inner as Point2D));
        expect(setAxes({x: 6, y: 6}, {x: 7, y: 7})).toMatchObject({reason: "invalid_settings", parameter: "innerSize", message: expect.stringContaining("smaller")});
        expect(setAxes({x: 6, y: 6}, {x: 3, y: 2})).toMatchObject({reason: "invalid_settings", parameter: "innerSize", message: expect.stringContaining("ratio")});
        expect(setAxes({x: 0, y: 6}, {x: 3, y: 3})).toMatchObject({reason: "invalid_settings", parameter: "outerSize"});
        expect(setAxes({x: 6, y: 6}, null)).toMatchObject({reason: "invalid_settings", parameter: "innerSize"});
        expect(setAxes({x: 6, y: 6}, {x: 3, y: 3}, 71)).toMatchObject({reason: "unsupported_region", parameter: "regionId"});
        expect(setAxes({x: 6, y: 6}, {x: 3, y: 3}, 99)).toMatchObject({reason: "unknown_region"});
        expect(annulus.controlPoints).toEqual(points);
    });

    test("read the regions, and select some", () => {
        const {store} = createSession({isMatched: true});
        store.selectRegions(4, [75]);
        const {images, widgets, animation} = store.getState();
        expect(images).toEqual([
            {fileId: 3, ownerId: 3, sharedWith: [4], count: 2, scaleBar: null, selectedRegionIds: [75]},
            {fileId: 4, ownerId: 3, sharedWith: [3], count: 2, scaleBar: null, selectedRegionIds: [75]}
        ]);
        expect([widgets, animation.isPlaying]).toEqual([[], false]);
        const [image] = store.getState(true).images;
        // The selected ones come first.
        expect(image.regions).toMatchObject([
            {regionId: 75, name: "label", isSelected: true, text: expect.any(String)},
            {regionId: 71, name: "source", regionType: RegionType.RECTANGLE, center: {x: 10, y: 20}, size: {x: 4, y: 6}, isSelected: false, isLocked: false, isVisible: true}
        ]);
        expect(image.regions?.[1]).not.toHaveProperty("text");
        store.selectRegions(3, []);
        expect(store.getState().images[0].selectedRegionIds).toEqual([]);
        for (const id of [0, 9, "71"]) {
            expect(errorOf(() => store.selectRegions(3, [71, id] as number[]))).toMatchObject({reason: "unknown_region", parameter: "regionIds[1]"});
        }
        expect(store.getState().images[0].selectedRegionIds).toEqual([]);
    });

    test("delete the regions of a matched image only when asked", () => {
        const {store, first} = createSession({isMatched: true});
        expect(errorOf(() => store.clearRegions(4))).toMatchObject({reason: "regions_shared", message: expect.stringContaining("also those of image 3")});
        expect(first.regionSet.regions).toHaveLength(3);
        expect(store.clearRegions(4, {canDeleteShared: true})).toBe(2);
        // Only the cursor is left.
        expect(first.regionSet.regions).toHaveLength(1);
        expect(store.clearRegions(4)).toBe(0);
        expect(createSession().store.clearRegions(3)).toBe(2);
    });

    test("export regions by their IDs from the given image, and keep an existing file", async () => {
        const {store, first, exportRegions} = createSession();
        await store.exportRegions(3, {directory: "/a", filename: "r.crtf", regionIds: [75]});
        expect(exportRegions).toHaveBeenLastCalledWith("/a", "r.crtf", CARTA.CoordinateType.WORLD, CARTA.FileType.CRTF, [2], false, first);
        await store.exportRegions(3, {directory: "", filename: "r.reg", fileType: "DS9", coordinateType: "pixel", canOverwrite: true});
        expect(exportRegions).toHaveBeenLastCalledWith("", "r.reg", CARTA.CoordinateType.PIXEL, CARTA.FileType.DS9_REG, [1, 2], true, first);

        exportRegions.mockRejectedValue(Object.assign(new Error("exists"), {code: CARTA.ErrorCode.ERROR_FILE_EXISTS}));
        await expect(store.exportRegions(3, {directory: "", filename: "r.crtf"})).rejects.toMatchObject({reason: "file_exists", parameter: "settings.filename"});
        exportRegions.mockRejectedValue(new Error("No space left"));
        await expect(store.exportRegions(3, {directory: "", filename: "r.crtf"})).rejects.toMatchObject({reason: "request_failed", message: "No space left"});
        await expect(store.exportRegions(4, {directory: "", filename: "r.crtf"})).rejects.toMatchObject({reason: "invalid_settings", message: expect.stringContaining("no regions")});
        await expect(store.exportRegions(3, {directory: "", filename: "a/r.crtf"})).rejects.toMatchObject({parameter: "settings.filename"});
        await expect(store.exportRegions(3, {directory: "", filename: "r", fileType: "FITS" as never})).rejects.toMatchObject({parameter: "settings.fileType"});
    });

    test("measure only a text annotation", async () => {
        const {store} = createSession();
        await expect(store.measureText(3, 71)).rejects.toMatchObject({reason: "unsupported_region", parameter: "regionId"});
        await expect(store.measureText(3, 99)).rejects.toMatchObject({reason: "unknown_region"});
    });
});
