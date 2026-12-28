import {rs} from "@rstest/core";
import {autorun, runInAction} from "mobx";

import {AppToaster} from "components/Shared";
import {CatalogDatabase, CatalogSystemType, PreferenceKeys, RadiusUnits} from "enums";
import {type Workspace, type WorkspaceCatalogQuerySource} from "models";
import {describeNewerWorkspace, WORKSPACE_VERSION} from "models/Workspace";
import {CatalogApiService} from "services";
import {AppStore, MirrorSiteStore, PreferenceStore, type WorkspaceSourceWriteResult} from "stores";

import {getChangedFolderPrefix, WorkspacePreflightStore} from "./WorkspacePreflightStore";

/** The files that exist, by their paths relative to the top folder. */
function mockFiles(paths: string[], writeResult: WorkspaceSourceWriteResult = {state: "failed"}) {
    const exists = (directory: string, filename: string) => paths.includes(directory ? `${directory}/${filename}` : filename);
    const backendService = {
        getFileInfo: rs.fn(async (directory: string, filename: string) => (exists(directory, filename) ? {} : Promise.reject(new Error("File not found")))),
        getCatalogFileInfo: rs.fn(async (directory: string, filename: string) => (exists(directory, filename) ? {} : Promise.reject(new Error("File not found"))))
    };
    const writeWorkspaceSourceChanges = rs.fn(async (_name: string, _changes: unknown) => writeResult);
    rs.spyOn(AppStore, "Instance", "get").mockReturnValue({backendService, writeWorkspaceSourceChanges} as unknown as AppStore);
    return {backendService, writeWorkspaceSourceChanges};
}

const SIMBAD_QUERY: WorkspaceCatalogQuerySource = {type: "simbad", center: {x: 1, y: 2}, system: CatalogSystemType.ICRS, radius: 2, radiusUnits: RadiusUnits.ARCMINUTES, maxObjects: 50};

/** A workspace copied from another computer: its files were in /data/alice. */
function createWorkspace(overrides: Partial<Workspace> = {}): Workspace {
    return {
        workspaceVersion: 2,
        frontendVersion: 0,
        files: [
            {id: 1, source: {type: "file", directory: "data/alice/band6", filename: "cube.fits"}, regionsSet: {regions: [{id: 2, type: 3, rotation: 0, points: []}]}},
            {id: 2, source: {type: "lel", directory: "data/alice/band6", expression: 'cube.fits - "cont 1.fits"'}},
            {id: 3, source: {type: "hypercube", directory: "data/alice/pol", stokesFiles: [{filename: "q.fits"}, {filename: "u.fits"}]}}
        ],
        generatedImages: [{request: {type: "moment"} as never, images: [{id: 4, name: "Moment 0 of cube.fits"}]}],
        catalogs: [
            {id: 1, source: {type: "file", directory: "data/alice/catalogs", filename: "sources.xml"}, associatedImageId: 1},
            {id: 2, source: SIMBAD_QUERY, associatedImageId: 1}
        ],
        references: {spatial: 1, spectral: 1},
        layout: {} as never,
        ...overrides
    };
}

const MOVED = ["mnt/x/band6/cube.fits", "mnt/x/band6/cont 1.fits", "mnt/x/pol/q.fits", "mnt/x/pol/u.fits", "mnt/x/catalogs/sources.xml"];

afterEach(() => {
    rs.restoreAllMocks();
});

describe("getChangedFolderPrefix", () => {
    test("returns the parts of two folders that differ, when the folders end in the same names", () => {
        expect(getChangedFolderPrefix("data/alice/band6", "mnt/x/band6")).toEqual({from: "data/alice", to: "mnt/x"});
        expect(getChangedFolderPrefix("data/alice/band6", "mnt/other")).toEqual({from: "data/alice/band6", to: "mnt/other"});
        expect(getChangedFolderPrefix("band6", "share/band6")).toEqual({from: "band6", to: "share/band6"});
    });
});

describe("WorkspacePreflightStore", () => {
    test("warns about a PV preview that is larger than the PV preview cube size limit of the user", () => {
        mockFiles([]);
        runInAction(() => PreferenceStore.Instance.preferences.set(PreferenceKeys.PERFORMANCE_PV_PREVIEW_CUBE_SIZE_LIMIT, 1));
        const pvGenerator = (cubeSize?: number) => ({type: "pv-generator", width: 3, reverse: false, keep: false, xyRebin: 1, zRebin: 1, previewRegionId: -1, ...(cubeSize === undefined ? {} : {preview: {cubeSize}})});

        const store = new WorkspacePreflightStore("copied", createWorkspace({plotWidgets: {"pv-generator-0": pvGenerator(2.5), "pv-generator-1": pvGenerator(0.5), "pv-generator-2": pvGenerator()} as never}), true);

        expect(store.warnings).toEqual(["A PV preview needs about 2.5 GB, more than the PV preview cube size limit of 1 GB. Raise the limit in Preferences > Performance to show the preview."]);
        runInAction(() => PreferenceStore.Instance.preferences.delete(PreferenceKeys.PERFORMANCE_PV_PREVIEW_CUBE_SIZE_LIMIT));
    });

    test("warns first that a newer version of CARTA saved the workspace", () => {
        mockFiles([]);
        runInAction(() => PreferenceStore.Instance.preferences.set(PreferenceKeys.PERFORMANCE_PV_PREVIEW_CUBE_SIZE_LIMIT, 1));
        const pvGenerator = {type: "pv-generator", width: 3, reverse: false, keep: false, xyRebin: 1, zRebin: 1, previewRegionId: -1, preview: {cubeSize: 2.5}};

        const store = new WorkspacePreflightStore("copied", createWorkspace({workspaceVersion: WORKSPACE_VERSION + 1, plotWidgets: {"pv-generator-0": pvGenerator} as never}), true);

        expect(store.warnings).toHaveLength(2);
        expect(store.warnings[0]).toBe(describeNewerWorkspace(WORKSPACE_VERSION + 1));
        expect(new WorkspacePreflightStore("copied", createWorkspace(), true).warnings).toEqual([]);
        runInAction(() => PreferenceStore.Instance.preferences.delete(PreferenceKeys.PERFORMANCE_PV_PREVIEW_CUBE_SIZE_LIMIT));
    });

    test("lists the images with their files, regions and references, the catalogs, and the other settings", () => {
        mockFiles([]);
        const store = new WorkspacePreflightStore("copied", createWorkspace(), true);

        expect(store.images.map(({name, references, regionCount, isGenerated, hasParts}) => ({name, references, regionCount, isGenerated, hasParts}))).toEqual([
            {name: "cube.fits", references: "spatial, spectral reference", regionCount: 1, isGenerated: false, hasParts: false},
            {name: 'cube.fits - "cont 1.fits"', references: undefined, regionCount: 0, isGenerated: false, hasParts: true},
            {name: "q.fits, u.fits", references: undefined, regionCount: 0, isGenerated: false, hasParts: true},
            {name: "Moment 0 of cube.fits", references: undefined, regionCount: 0, isGenerated: true, hasParts: false}
        ]);
        expect(store.images[1].files.map(file => file.filename)).toEqual(["cube.fits", "cont 1.fits"]);
        expect(store.catalogs.map(({name, database}) => [name, database])).toEqual([
            ["sources.xml", undefined],
            ["SIMBAD query", CatalogDatabase.SIMBAD]
        ]);
        expect(store.regionCount).toBe(1);
        expect(store.restoredSettings).toEqual(["Layout", "Image matching"]);
    });

    test("gives the browser window that the workspace was saved in, and nothing for a workspace saved without it", () => {
        mockFiles([]);
        const saved = new WorkspacePreflightStore("copied", createWorkspace({imageView: {width: 640, height: 400, devicePixelRatio: 2, fullWidth: 700, fullHeight: 450, viewport: {width: 1600, height: 900}}}), true);
        expect(saved.savedWindow).toEqual({viewport: {width: 1600, height: 900}});

        expect(new WorkspacePreflightStore("copied", createWorkspace({imageView: {width: 640, height: 400, devicePixelRatio: 2}}), true).savedWindow).toBeUndefined();
        expect(new WorkspacePreflightStore("copied", createWorkspace(), true).savedWindow).toBeUndefined();
    });

    test("finds the missing files, and opens the workspace without the images and catalogs that read them", async () => {
        mockFiles(["data/alice/band6/cube.fits", "data/alice/band6/cont 1.fits", "data/alice/pol/q.fits"]);
        const store = new WorkspacePreflightStore("copied", createWorkspace(), true);

        const checking = store.check();
        expect(store.isChecking).toBe(true);
        await checking;

        expect(store.missingFiles.map(file => file.filename)).toEqual(["u.fits", "sources.xml"]);
        expect(store.leftOut).toEqual({imageIds: [3], catalogIds: [1]});
        expect(store.leftOutCount).toBe(2);
        expect(store.preparedWorkspace).toBe(store["workspace"]);
    });

    test("moves the other missing files the way that the first file moved, also in other folders", async () => {
        mockFiles(MOVED);
        const store = new WorkspacePreflightStore("copied", createWorkspace(), true);
        await store.check();
        expect(store.missingFiles).toHaveLength(6);

        const cube = store.images[0].files[0];
        store.setLocation(cube, {directory: "mnt/x/band6", filename: "cube.fits"});
        const move = store.getFolderMove(cube, "data/alice/band6");
        expect(move.from).toBe("data/alice");
        expect(move.to).toBe("mnt/x");
        expect(move.files.map(file => file.filename)).toEqual(["cube.fits", "cont 1.fits", "q.fits", "u.fits", "sources.xml"]);
        store.moveFolder(move);
        await store.check();

        expect(store.missingFiles).toEqual([]);
        expect(store.leftOutCount).toBe(0);
        expect(store.files.map(file => store.statusOf(file))).toEqual(["moved", "moved", "moved", "moved", "moved", "moved"]);
        expect(store.preparedWorkspace.files!.map(file => file.source)).toEqual([
            {type: "file", directory: "mnt/x/band6", filename: "cube.fits", hdu: undefined},
            {type: "lel", directory: "mnt/x/band6", expression: 'cube.fits - "cont 1.fits"'},
            {
                type: "hypercube",
                directory: "data/alice/pol",
                stokesFiles: [
                    {filename: "q.fits", directory: "mnt/x/pol", hdu: undefined},
                    {filename: "u.fits", directory: "mnt/x/pol", hdu: undefined}
                ]
            }
        ]);
        expect(store.preparedWorkspace.catalogs![0].source).toEqual({type: "file", directory: "mnt/x/catalogs", filename: "sources.xml"});
        expect(store.changeDescriptions).toHaveLength(6);
    });

    test("does not count a name in brackets that no file has as missing, because it may name a region", async () => {
        mockFiles(["data/cube.fits"]);
        const store = new WorkspacePreflightStore(
            "lel",
            createWorkspace({
                files: [
                    {id: 1, source: {type: "lel", directory: "data", expression: "cube.fits[centre] + 'broken"}},
                    {id: 2, source: {type: "lel", directory: "data", expression: "cube.fits[centre]"}}
                ],
                generatedImages: [],
                catalogs: []
            }),
            true
        );

        await store.check();

        expect(store.images.map(image => image.isCheckedWhenOpened)).toEqual([true, false]);
        expect(store.images[1].files.map(file => [file.filename, store.statusOf(file)])).toEqual([
            ["cube.fits", "found"],
            ["centre", "region"]
        ]);
        expect(store.missingFiles).toEqual([]);
        expect(store.leftOutCount).toBe(0);
    });

    test("gives each image, each catalog and each group the level of its worst check", async () => {
        mockFiles(["data/alice/band6/cube.fits", "data/alice/band6/cont 1.fits", "data/alice/pol/q.fits", "data/alice/pol/u.fits"]);
        rs.spyOn(CatalogApiService.Instance, "benchmarkMirror").mockResolvedValue(null);
        const store = new WorkspacePreflightStore("copied", createWorkspace(), true);
        expect(store.imagesLevel).toBe("checking");

        await Promise.all([store.check(), store.testMirrors()]);

        expect(store.images.map(store.levelOfImage)).toEqual(["ok", "ok", "ok", "ok"]);
        expect(store.imagesLevel).toBe("ok");
        // The catalog file is missing, and the mirror of the query does not answer.
        expect(store.catalogs.map(store.levelOfCatalog)).toEqual(["left-out", "left-out"]);
        expect(store.catalogsLevel).toBe("left-out");
    });

    test("uses one new folder for every file of an expression", () => {
        mockFiles([]);
        const store = new WorkspacePreflightStore("copied", createWorkspace(), true);

        store.setLocation(store.images[1].files[1], {directory: "mnt/x/band6", filename: "renamed.fits"});

        expect(store.images[1].files.map(file => store.pathOf(file))).toEqual(["mnt/x/band6/cube.fits", "mnt/x/band6/cont 1.fits"]);
    });

    test("tests the mirror, and leaves out the online catalogs while it does not answer", async () => {
        mockFiles(MOVED);
        const [first, second] = MirrorSiteStore.Instance.getMirrorSites(CatalogDatabase.SIMBAD);
        const benchmark = rs.spyOn(CatalogApiService.Instance, "benchmarkMirror").mockImplementation(async (_database, mirror) => (mirror === second ? 400 : null));
        const store = new WorkspacePreflightStore("copied", createWorkspace({catalogMirrors: {[CatalogDatabase.SIMBAD]: first}}), true);

        await store.testMirrors();
        expect(store.mirrors.get(CatalogDatabase.SIMBAD)).toEqual({saved: first, chosen: first, state: "no-answer"});
        expect(store.leftOut.catalogIds).toContain(2);

        await store.testMirror(CatalogDatabase.SIMBAD, second);
        expect(benchmark).toHaveBeenLastCalledWith(CatalogDatabase.SIMBAD, second, 10000);
        expect(store.leftOut.catalogIds).not.toContain(2);
        expect(store.changes.mirrors).toEqual(new Map([[CatalogDatabase.SIMBAD, {from: first, to: second}]]));
        expect(store.preparedWorkspace.catalogMirrors).toEqual({[CatalogDatabase.SIMBAD]: second});
    });

    test("saves the new locations to the workspace, and then shows the files as found", async () => {
        const written = createWorkspace({files: [{id: 1, source: {type: "file", directory: "mnt/x/band6", filename: "cube.fits"}}], catalogs: []});
        const {writeWorkspaceSourceChanges} = mockFiles(MOVED, {state: "written", workspace: written});
        const store = new WorkspacePreflightStore("copied", createWorkspace({files: [{id: 1, source: {type: "file", directory: "data/alice/band6", filename: "cube.fits"}}], catalogs: []}), true);
        await store.check();
        const cube = store.images[0].files[0];
        store.setLocation(cube, {directory: "mnt/x/band6", filename: "cube.fits"});
        await store.check();

        await store.saveChanges();

        expect(writeWorkspaceSourceChanges).toHaveBeenCalledWith(
            "copied",
            expect.objectContaining({images: new Map([[1, {from: {type: "file", directory: "data/alice/band6", filename: "cube.fits"}, to: {type: "file", directory: "mnt/x/band6", filename: "cube.fits", hdu: undefined}}]])})
        );
        expect(store.hasSavedChanges).toBe(true);
        expect(store.changeDescriptions).toEqual([]);
        expect(store.statusOf(store.images[0].files[0])).toBe("found");
    });

    test("checks the files at the saved locations after a save, while the dialog shows them", async () => {
        const written = createWorkspace({files: [{id: 1, source: {type: "file", directory: "mnt/x/band6", filename: "cube.fits"}}], catalogs: []});
        const {backendService} = mockFiles(MOVED, {state: "written", workspace: written});
        const store = new WorkspacePreflightStore("copied", createWorkspace({files: [{id: 1, source: {type: "file", directory: "data/alice/band6", filename: "cube.fits"}}], catalogs: []}), true);
        // The dialog observes the rows, so the computed values are cached between reads.
        const shown: string[][] = [];
        const stop = autorun(() => shown.push(store.files.map(file => `${file.directory} ${store.statusOf(file)}`)));
        await store.check();
        store.setLocation(store.images[0].files[0], {directory: "mnt/x/band6", filename: "cube.fits"});
        await store.check();

        await store.saveChanges();
        stop();

        expect(backendService.getFileInfo).toHaveBeenLastCalledWith("mnt/x/band6", "cube.fits", "");
        expect(shown.at(-1)).toEqual(["mnt/x/band6 found"]);
    });

    test("keeps the new locations that a write skipped, and checks the files again", async () => {
        const files = [
            {id: 1, source: {type: "file" as const, directory: "data/alice/band6", filename: "cube.fits"}},
            {id: 3, source: {type: "file" as const, directory: "data/alice/pol", filename: "q.fits"}}
        ];
        // Another save changed the source of image 3, so the write skipped it.
        const written = createWorkspace({files: [{id: 1, source: {type: "file", directory: "mnt/x/band6", filename: "cube.fits"}}, files[1]], catalogs: []});
        const skipped = {images: new Map([[3, {from: files[1].source, to: {type: "file" as const, directory: "mnt/x/pol", filename: "q.fits"}}]]), catalogs: new Map()};
        const {backendService} = mockFiles(MOVED, {state: "written", workspace: written, skipped});
        const toast = rs.spyOn(AppToaster, "show").mockImplementation(rs.fn());
        const store = new WorkspacePreflightStore("copied", createWorkspace({files, catalogs: []}), true);
        await store.check();
        store.setLocation(store.images[0].files[0], {directory: "mnt/x/band6", filename: "cube.fits"});
        store.setLocation(store.images[1].files[0], {directory: "mnt/x/pol", filename: "q.fits"});
        await store.check();
        const checks = backendService.getFileInfo.mock.calls.length;

        await store.saveChanges();

        expect(store.changeDescriptions).toEqual(["q.fits → mnt/x/pol"]);
        expect(store.statusOf(store.images[0].files[0])).toBe("found");
        expect(store.statusOf(store.images[1].files[0])).toBe("moved");
        expect(backendService.getFileInfo.mock.calls.length).toBe(checks + 2);
        expect(toast).toHaveBeenCalledWith(expect.objectContaining({intent: "warning", message: expect.stringContaining("1 of the new locations was not saved")}));
    });

    test("compares a mirror that a write skipped with the mirror that the workspace now has, so that it can be saved again", async () => {
        const [first, second] = MirrorSiteStore.Instance.getMirrorSites(CatalogDatabase.SIMBAD);
        const third = "https://third.example/simbad";
        rs.spyOn(CatalogApiService.Instance, "benchmarkMirror").mockImplementation(async (_database, mirror) => (mirror === second ? 400 : null));
        // Another save chose a third mirror after the dialog read the workspace, so the write skipped the mirror.
        const written = createWorkspace({files: [], catalogMirrors: {[CatalogDatabase.SIMBAD]: third}});
        const skipped = {images: new Map(), catalogs: new Map(), mirrors: new Map([[CatalogDatabase.SIMBAD, {from: first, to: second}]])};
        const {writeWorkspaceSourceChanges} = mockFiles([], {state: "written", workspace: written, skipped});
        rs.spyOn(AppToaster, "show").mockImplementation(rs.fn());
        const store = new WorkspacePreflightStore("copied", createWorkspace({files: [], catalogMirrors: {[CatalogDatabase.SIMBAD]: first}}), true);
        await store.testMirrors();
        await store.testMirror(CatalogDatabase.SIMBAD, second);

        await store.saveChanges();

        // The user's choice is still to be saved, and starts from the mirror that is stored now.
        expect(store.mirrors.get(CatalogDatabase.SIMBAD)).toMatchObject({saved: third, chosen: second});
        expect(store.changes.mirrors).toEqual(new Map([[CatalogDatabase.SIMBAD, {from: third, to: second}]]));
        await store.saveChanges();
        expect(writeWorkspaceSourceChanges).toHaveBeenLastCalledWith("copied", expect.objectContaining({mirrors: new Map([[CatalogDatabase.SIMBAD, {from: third, to: second}]])}));
    });
});

describe("WorkspacePreflightStore.thumbnail", () => {
    test.each([
        ["data:image/jpeg;base64,/9j/4AAQ", "data:image/jpeg;base64,/9j/4AAQ"],
        ["data:image/png;base64,iVBORw0K", "data:image/png;base64,iVBORw0K"],
        ["https://example.org/pixel.png", undefined],
        ["//example.org/pixel.png", undefined],
        [undefined, undefined]
    ])("shows only an image saved in the workspace (%s)", (thumbnail, expected) => {
        mockFiles([]);
        expect(new WorkspacePreflightStore("shared", createWorkspace({thumbnail}), true).thumbnail).toBe(expected);
    });
});
