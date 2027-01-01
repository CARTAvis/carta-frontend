import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {action, observable, runInAction} from "mobx";

import {ImageType} from "enums";
import {type AppStore, CatalogStore, PreferenceStore, ScriptingStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {ContourConfigStore} from "stores/Frame/ContourStore/ContourConfigStore";
import {RegionSetStore} from "stores/Frame/Region/RegionSetStore";
import {VectorOverlayConfigStore} from "stores/Frame/VectorOverlayStore/VectorOverlayConfigStore";

import RegionType = CARTA.RegionType;

describe("the changes of a session, and what scripts add to it", () => {
    function createFrame(fileId: number) {
        const frame = observable(
            {
                frameInfo: {fileId},
                filename: `image${fileId}.fits`,
                id: fileId,
                center: {x: 0, y: 0},
                hasSquarePixels: true,
                isValidWcs: false,
                chosen: {channel: 0, stokes: 0},
                renderConfig: observable({colorMap: "inferno", isInverted: false, scaling: 0, selectedPercentileVal: 99.9, bias: 0, contrast: 1}),
                spectralType: "FREQ",
                spectralUnit: "GHz",
                spectralSystem: "LSRK",
                spatialReference: null as unknown,
                spectralReference: null,
                rasterScalingReference: null,
                contourConfig: new ContourConfigStore(PreferenceStore.Instance),
                vectorOverlayConfig: new VectorOverlayConfigStore(PreferenceStore.Instance, {hasLinearStokes: false} as FrameStore),
                clearContours: rs.fn(action(() => (frame.contourConfig.isEnabled = false))),
                clearVectorOverlay: rs.fn(),
                regionSet: undefined as unknown as RegionSetStore
            },
            {regionSet: observable.ref, frameInfo: false, spatialReference: observable.ref},
            {deep: false}
        );
        frame.regionSet = new RegionSetStore(frame as unknown as FrameStore, PreferenceStore.Instance);
        return frame;
    }

    function createSession() {
        const first = createFrame(3);
        const appStore = observable(
            {
                frames: observable.array([first], {deep: false}),
                activeImage: {type: ImageType.FRAME, store: first} as unknown,
                animatorStore: observable({isAnimationActive: false}),
                layoutStore: observable({currentLayoutName: "Default", layoutModel: null}),
                widgetsStore: {floatingWidgets: []},
                imageViewConfigStore: {colorBlendingImages: [] as object[], removeColorBlending: rs.fn()},
                isDarkTheme: false,
                isLoadingWorkspace: false,
                activeWorkspace: undefined as {name: string} | undefined,
                closeFile: action((frame: unknown) => void appStore.frames.remove(frame as never))
            },
            {},
            {deep: false}
        );
        const store = new ScriptingStore(appStore as unknown as AppStore);
        const script = <T>(change: () => T) => store.activity.run("setSomething", change);
        const user = (change: () => void) => runInAction(change);
        const addRegion = (frame: typeof first, name: string) => {
            const region = frame.regionSet.addExistingRegion({
                points: [
                    {x: 10, y: 20},
                    {x: 4, y: 6}
                ],
                rotation: 0,
                regionType: RegionType.RECTANGLE,
                name,
                color: "#ff0000",
                lineWidth: 2,
                dashes: []
            });
            return region;
        };
        return {store, appStore, first, script, user, addRegion};
    }

    afterEach(() => runInAction(() => CatalogStore.Instance.catalogProfileStores.clear()));

    test("list who changed what, from the first request on", async () => {
        const {store, first, script, user} = createSession();
        user(() => (first.chosen = {...first.chosen, channel: 1}));
        await store.activity.run("getState", () => {});
        expect(await store.getChanges()).toEqual({latest: 0, isIncomplete: false, changes: []});
        user(() => (first.chosen = {...first.chosen, channel: 5}));
        await script(action(() => (first.renderConfig.colorMap = "viridis")));
        const {latest, changes} = await store.getChanges();
        expect(changes).toMatchObject([
            {id: 1, event: "channelChanged", source: "user", fileId: 3, details: {channel: 5}},
            {id: 2, event: "colorMapChanged", source: "script", fileId: 3, details: {colorMap: "viridis", isInverted: false}}
        ]);
        expect(latest).toBe(2);
        expect((await store.getChanges(2)).changes).toEqual([]);
        expect((await store.getChanges(0, {source: "user"})).changes).toHaveLength(1);
    });

    test("only the last change of a kind is kept", async () => {
        const {store, first, user, addRegion} = createSession();
        await store.activity.run("getState", () => {});
        let region: ReturnType<typeof addRegion> | undefined;
        user(() => void (region = addRegion(first, "mine")));
        for (const x of [11, 12, 13]) {
            user(() => region?.setCenter({x, y: 20}));
        }
        user(() => region?.setColor("#00ff00"));
        const {latest, changes} = await store.getChanges();
        expect(changes.map(change => [change.event, change.source])).toEqual([
            ["regionCreated", "user"],
            ["regionChanged", "user"],
            ["regionStyleChanged", "user"]
        ]);
        expect(changes[1]).toMatchObject({regionId: region?.regionId, details: {center: {x: 13, y: 20}}});
        expect(latest).toBe(5);
        user(() => region && first.regionSet.deleteRegion(region));
        expect((await store.getChanges(latest)).changes).toMatchObject([{event: "regionRemoved", details: {name: "mine"}}]);
    });

    test("a change while a request or a job of a script runs can be of either", async () => {
        const {store, first, user} = createSession();
        let answer = () => {};
        const request = store.activity.run("setSomething", () => new Promise<void>(resolve => (answer = resolve)));
        user(() => (first.chosen = {...first.chosen, channel: 2}));
        answer();
        await request;
        // A request that only reads or waits does not hide the user.
        const reading = store.activity.run("waitForDrawn", () => new Promise<void>(resolve => (answer = resolve)));
        user(() => (first.chosen = {...first.chosen, stokes: 1}));
        answer();
        await reading;
        expect((await store.getChanges()).changes.map(change => [change.event, change.source])).toEqual([
            ["channelChanged", "unknown"],
            ["stokesChanged", "user"]
        ]);
    });

    test("wait for a change, and no longer than asked", async () => {
        const {store, first, user} = createSession();
        await store.activity.run("getState", () => {});
        const waiting = store.getChanges(0, {source: "user", waitMs: 5000});
        user(() => (first.chosen = {...first.chosen, channel: 7}));
        user(() => (first.chosen = {...first.chosen, channel: 8}));
        expect((await waiting).changes).toMatchObject([{details: {channel: 8}}]);
        const start = Date.now();
        expect((await store.getChanges(2, {waitMs: 60})).changes).toEqual([]);
        expect(Date.now() - start).toBeLessThan(1000);
        await expect(store.getChanges(-1)).rejects.toMatchObject({parameter: "since"});
        await expect(store.getChanges(0, {source: "me" as never})).rejects.toMatchObject({parameter: "options.source"});
    });

    test("a workspace that opens is one change", async () => {
        const {store, appStore, first, user} = createSession();
        await store.activity.run("getState", () => {});
        user(() => (appStore.isLoadingWorkspace = true));
        user(() => (first.chosen = {...first.chosen, channel: 3}));
        user(() => appStore.frames.push(createFrame(8)));
        user(() => Object.assign(appStore, {activeWorkspace: {name: "figure"}, isLoadingWorkspace: false}));
        expect((await store.getChanges()).changes).toMatchObject([{event: "workspaceLoaded", details: {name: "figure"}}]);
    });

    test("remove what scripts added, and nothing of the user", async () => {
        const {store, appStore, first, script, user, addRegion} = createSession();
        user(() => void addRegion(first, "of the user"));
        await script(async () => addRegion(first, "of the script"));
        const moved = await script(async () => addRegion(first, "moved by the user"));
        user(() => moved.setCenter({x: 1, y: 1}));
        const [plain, used] = [createFrame(8), createFrame(9)];
        await script(async () => {
            runInAction(() => appStore.frames.push(plain, used));
            return [plain, used];
        });
        user(() => void addRegion(used, "of the user on an image of the script"));
        expect(store.listAdded().map(({kind, name, keptBecause}) => [kind, name, keptBecause])).toEqual([
            ["region", "of the script", null],
            ["region", "moved by the user", "the user has changed it, or it changed while a script was working"],
            ["image", "image8.fits", null],
            ["image", "image9.fits", "it has regions of the user"]
        ]);
        expect(() => store.removeAdded(["regions" as never])).toThrow(expect.objectContaining({parameter: "kinds"}));
        expect(store.removeAdded(["contours"]).removed).toEqual([]);
        const {removed, kept} = store.removeAdded();
        expect(removed.map(({name}) => name)).toEqual(["of the script", "image8.fits"]);
        expect(kept.map(({name}) => name)).toEqual(["moved by the user", "image9.fits"]);
        expect(first.regionSet.editableRegionsList.map(region => region.name)).toEqual(["of the user", "moved by the user"]);
        expect(appStore.frames.map(frame => frame.id)).toEqual([3, 9]);
        expect(store.removeAdded().removed).toEqual([]);
    });

    test("an overlay of a script is not removed after the user has changed it", async () => {
        const {store, first, script, user} = createSession();
        const draw = async () => {
            await script(action(() => Object.assign(first.contourConfig, {isEnabled: true, levels: [1, 2]})));
            store.activity.addedContours.add(first as unknown as FrameStore);
        };
        await draw();
        expect(store.listAdded()).toMatchObject([{kind: "contours", id: 3}]);
        user(() => (first.contourConfig.levels = [5]));
        expect(store.listAdded()).toEqual([]);
        user(() => (first.contourConfig.isEnabled = false));
        await draw();
        expect(store.removeAdded().removed).toMatchObject([{kind: "contours"}]);
        expect(first.clearContours).toHaveBeenCalled();
    });

    test("the style of an overlay that the user has changed is not lost", async () => {
        const {store, first, script, user} = createSession();
        for (const config of [first.contourConfig, first.vectorOverlayConfig]) {
            await script(action(() => config.setEnabled(true)));
            store.activity.addedContours.add(first as unknown as FrameStore);
            store.activity.addedVectorOverlays.add(first as unknown as FrameStore);
            await script(action(() => config.setThickness(3)));
            expect(store.listAdded()).toHaveLength(1);
            user(() => config.setColor("#123456"));
            expect(store.listAdded()).toEqual([]);
            user(() => config.setEnabled(false));
        }
    });

    test("what changes while a script works can be of the user, and stays", async () => {
        const {store, first, script, user, addRegion} = createSession();
        let region: ReturnType<typeof addRegion> | undefined;
        await script(async () => {
            first.contourConfig.setEnabled(true);
            return (region = addRegion(first, "of the script"));
        });
        store.activity.addedContours.add(first as unknown as FrameStore);
        expect(store.listAdded()).toHaveLength(2);
        let answer = () => {};
        const request = store.activity.run("setSomething", () => new Promise<void>(resolve => (answer = resolve)));
        user(() => region?.setCenter({x: 1, y: 1}));
        user(() => first.contourConfig.setThickness(4));
        answer();
        await request;
        expect(store.removeAdded()).toMatchObject({removed: [], kept: [{kind: "region"}]});
        expect(first.regionSet.editableRegionsList).toHaveLength(1);
        expect(first.clearContours).not.toHaveBeenCalled();
    });
});
