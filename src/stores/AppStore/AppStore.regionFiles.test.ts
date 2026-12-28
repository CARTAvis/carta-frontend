import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {configure} from "mobx";

import {AppToaster} from "components/Shared";
import {RequestError} from "services";
import {AppStore} from "stores";
import {type ExistingRegionSettings, type FrameStore} from "stores/Frame";

configure({safeDescriptors: false});

const ELLIPSE = {
    regionId: 3,
    regionType: CARTA.RegionType.ELLIPSE,
    controlPoints: [
        {x: 100000.123456789, y: 2},
        {x: 3, y: 4}
    ],
    rotation: 30,
    name: "source",
    color: "#ff0000",
    lineWidth: 2,
    dashLength: 5
};
const SHAPE = {regionType: CARTA.RegionType.ELLIPSE, controlPoints: ELLIPSE.controlPoints, rotationDegrees: 30, referenceFileId: 2};
const STYLE = {name: "source", color: "#ff0000", lineWidth: 2, dashList: [5], annotationStyle: {}};

describe("AppStore regions in files", () => {
    const appStore = AppStore.Instance;
    const addExistingRegionsAsync = rs.fn((regions: ExistingRegionSettings[]) => Promise.resolve(regions.map(() => undefined)));
    const reference = {frameInfo: {fileId: 2}, regionSet: {addExistingRegionsAsync, regions: [{regionId: 0}, ELLIPSE]}} as unknown as FrameStore;
    // The regions of a matched image are in the pixels of its spatial reference.
    const matched = {frameInfo: {fileId: 5}, filename: "matched.fits", spatialReference: reference, regionSet: reference.regionSet, getRegion: (regionId: number) => (regionId === 3 ? ELLIPSE : undefined)} as unknown as FrameStore;

    beforeEach(() => {
        rs.spyOn(AppToaster, "show").mockImplementation(() => Promise.resolve());
        rs.spyOn(console, "error").mockImplementation(() => {});
        rs.spyOn(appStore, "activeFrame", "get").mockReturnValue(matched);
        rs.spyOn(appStore.fileBrowserStore, "hideFileBrowser").mockImplementation(() => {});
        addExistingRegionsAsync.mockClear();
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("are exported with their shapes and styles", async () => {
        const exportRegion = rs.spyOn(appStore.backendService, "exportRegion").mockResolvedValue({outcome: {}});
        await appStore.exportRegions("data", "regions.crtf", CARTA.CoordinateType.WORLD, CARTA.FileType.CRTF, [1]);
        expect(exportRegion).toHaveBeenCalledWith("data", "regions.crtf", CARTA.FileType.CRTF, CARTA.CoordinateType.WORLD, 5, [{shape: SHAPE, style: STYLE}], false);
    });

    test("are imported on the spatial reference, in batches", async () => {
        const styledRegions = Array.from({length: 1500}, () => ({shape: SHAPE, style: STYLE}));
        const importRegion = rs.spyOn(appStore.backendService, "importRegion").mockResolvedValue({outcome: {}, styledRegions});
        const progress = rs.spyOn(appStore.fileBrowserStore, "updateLoadingState");

        await appStore.importRegion("data", "regions.crtf", CARTA.FileType.CRTF);

        expect(importRegion).toHaveBeenCalledWith("data", "regions.crtf", CARTA.FileType.CRTF, 2);
        expect(addExistingRegionsAsync.mock.calls.map(([regions]) => regions.length)).toEqual([1000, 500]);
        expect(addExistingRegionsAsync.mock.calls[0][0][0]).toEqual({
            points: ELLIPSE.controlPoints,
            rotation: 30,
            regionType: CARTA.RegionType.ELLIPSE,
            name: "source",
            color: "#ff0000",
            lineWidth: 2,
            dashes: [5],
            annotationStyles: {}
        });
        expect(progress.mock.calls.slice(0, 2)).toEqual([
            [1000 / 1500, 1000, 1500],
            [1, 1500, 1500]
        ]);
        expect(appStore.fileBrowserStore.isImportingRegions).toBe(false);
    });

    test("say why an import failed", async () => {
        rs.spyOn(appStore.backendService, "importRegion").mockRejectedValue(new RequestError("Not a region file", CARTA.ErrorCode.ERROR_UNSUPPORTED));
        await appStore.importRegion("data", "regions.crtf", CARTA.FileType.CRTF);
        expect(AppToaster.show).toHaveBeenCalledWith(expect.objectContaining({message: "Not a region file"}));
        expect(addExistingRegionsAsync).not.toHaveBeenCalled();
    });

    test.each([
        [3, SHAPE],
        [0, undefined],
        [undefined, undefined]
    ])("give the shape of region %s to a saved image", async (regionId, region) => {
        const saveFile = rs.spyOn(appStore.backendService, "saveFile").mockResolvedValue({outcome: {}, fileId: 5});
        await appStore.saveFile("data", "part.fits", CARTA.FileType.FITS, regionId, [0, 1, 1], []);
        expect(saveFile).toHaveBeenCalledWith(5, "data", "part.fits", CARTA.FileType.FITS, region, [0, 1, 1], [], true, undefined, false);
    });
});
