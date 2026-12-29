import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {observable, runInAction} from "mobx";

import {ConnectionStatus} from "enums";
import {AppStore, PreferenceStore, type RegionInfo, type RegionSettings, ScriptingStore} from "stores";
import {type FrameStore, RegionSetStore, type RegionStore} from "stores/Frame";

const LINE: RegionSettings = {
    type: "line",
    points: [
        {x: 1, y: 2},
        {x: 30, y: 40}
    ]
};

const TRIANGLE = [
    {x: 0, y: 0},
    {x: 10, y: 0},
    {x: 10, y: 5}
];

/** One setting for each type of region, with all its fields. */
const ALL_TYPES: RegionSettings[] = [
    {type: "point", name: "a", center: {x: 0, y: 5.5}},
    {type: "rectangle", name: "b", center: {x: 10, y: 20}, size: {x: 6, y: 3}, rotation: 30},
    {type: "ellipse", name: "c", center: {x: 10, y: 20}, semiAxes: {x: 7, y: 2}, rotation: -15},
    {...LINE, name: "d"},
    {type: "polyline", name: "", points: TRIANGLE},
    {type: "polygon", name: "f", points: TRIANGLE}
];

/** An image with its own region set. A matched image uses the region set of `spatialReference`. */
function createFrame(fileId: number, backendService: object, {hasSquarePixels = true, spatialReference = undefined as FrameStore | undefined} = {}) {
    const frame = {center: {x: 0, y: 0}, frameInfo: {fileId}, hasSquarePixels, isValidWcs: false, spatialReference} as unknown as FrameStore;
    const regionSet = spatialReference?.regionSet ?? new RegionSetStore(frame, PreferenceStore.Instance, backendService as never);
    return Object.assign(frame, {regionSet, getRegion: (regionId: number) => regionSet.regionMap.get(regionId)});
}

function createSession(options: {hasSquarePixels?: boolean} = {}) {
    const state = observable({isLoadingWorkspace: false, connectionStatus: ConnectionStatus.ACTIVE});
    let nextId = 1;
    const backendService = {
        get connectionStatus() {
            return state.connectionStatus;
        },
        setRegion: rs.fn(async (_fileId: number, _regionId: number, _region: RegionStore): Promise<{regionId?: number}> => ({regionId: nextId++})),
        removeRegion: rs.fn(),
        setCursor: rs.fn()
    };
    const reference = createFrame(1, backendService, options);
    const matched = createFrame(2, backendService, {spatialReference: reference});
    const frames: FrameStore[] = [reference, matched];
    const appStore = {
        frames,
        backendService,
        get isLoadingWorkspace() {
            return state.isLoadingWorkspace;
        },
        deleteRegion: rs.fn((region: RegionStore) => reference.regionSet.deleteRegion(region))
    };
    const store = new ScriptingStore(appStore as unknown as AppStore);
    /** Makes the next request wait for an answer. */
    const holdAnswer = () => {
        const {promise, resolve, reject} = Promise.withResolvers<{regionId?: number}>();
        backendService.setRegion.mockImplementationOnce(() => promise);
        return {resolve, reject};
    };
    /** The regions without the cursor region. */
    const shownRegions = () => reference.regionSet.regions.slice(1);
    return {store, appStore, state, frames, reference, matched, backendService, holdAnswer, shownRegions};
}

describe("scripting regions", () => {
    beforeEach(() => {
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({resetRegionSpectralProfileProgress: rs.fn(), resetCursorRegionSpectralProfileProgress: rs.fn()} as unknown as AppStore);
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("are returned when the backend has them, and are not listed before", async () => {
        const {store, backendService, holdAnswer, shownRegions} = createSession();
        const answer = holdAnswer();
        const adding = store.addRegion(1, LINE);
        expect(shownRegions()).toHaveLength(1);
        // An ID such as -1 stands for the whole image.
        expect(shownRegions()[0].regionId).toBeLessThan(-4);
        expect(store.listRegions(1)).toEqual([]);

        answer.resolve({regionId: 12});
        expect(await adding).toEqual({...LINE, fileId: 1, regionId: 12, name: ""});
        expect(store.listRegions(1)).toEqual([await adding]);
        expect(backendService.setRegion).toHaveBeenCalledTimes(1);
        expect(backendService.setRegion).toHaveBeenCalledWith(1, -1, shownRegions()[0]);
    });

    test("give the control points of CARTA, with the semi-axis along y first for an ellipse", async () => {
        const {store, shownRegions} = createSession();
        await store.addRegion(1, {type: "rectangle", center: {x: 10, y: 20}, size: {x: 6, y: 3}, rotation: 30});
        await store.addRegion(1, {type: "ellipse", center: {x: 10, y: 20}, semiAxes: {x: 7, y: 2}});
        const [rectangle, ellipse] = shownRegions();
        expect(rectangle.regionType).toBe(CARTA.RegionType.RECTANGLE);
        expect(rectangle.controlPoints.slice()).toEqual([
            {x: 10, y: 20},
            {x: 6, y: 3}
        ]);
        expect(rectangle.rotation).toBe(30);
        expect(ellipse.regionType).toBe(CARTA.RegionType.ELLIPSE);
        expect(ellipse.controlPoints.slice()).toEqual([
            {x: 10, y: 20},
            {x: 2, y: 7}
        ]);
        expect(ellipse.rotation).toBe(0);
    });

    test("can be made again from what listRegions gives, as plain JSON", async () => {
        const {store} = createSession();
        for (const settings of ALL_TYPES) {
            await store.addRegion(1, settings);
        }
        const first = store.listRegions(1);
        expect(first).toEqual(ALL_TYPES.map((settings, index) => ({...settings, fileId: 1, regionId: index + 1})));
        for (const region of JSON.parse(JSON.stringify(first)) as RegionInfo[]) {
            await store.addRegion(1, region);
        }
        expect(store.listRegions(1).slice(first.length)).toEqual(first.map(region => ({...region, regionId: region.regionId + first.length})));
    });

    test("leave out the cursor, annotations and regions that are being drawn", async () => {
        const {store, reference} = createSession();
        reference.regionSet.addExistingRegion([{x: 1, y: 1}], 0, CARTA.RegionType.ANNPOINT, 20, "", undefined, undefined, undefined);
        reference.regionSet.addExistingRegion(TRIANGLE, 0, CARTA.RegionType.POLYGON, -5, "", undefined, undefined, undefined);
        expect(store.listRegions(1)).toEqual([]);
        for (const regionId of [0, 20, -5, 99]) {
            expect(() => store.removeRegion(1, regionId)).toThrow("[unsupported_region]");
        }
    });

    test("of a matched image belong to its spatial reference", async () => {
        const {store, appStore, reference, backendService} = createSession();
        const region = await store.addRegion(2, LINE);
        expect(region.fileId).toBe(1);
        expect(backendService.setRegion).toHaveBeenCalledWith(1, -1, reference.getRegion(region.regionId));
        expect(store.listRegions(2)).toEqual([region]);
        expect(store.listRegions(1)).toEqual([region]);

        store.removeRegion(2, region.regionId);
        expect(appStore.deleteRegion).toHaveBeenCalledTimes(1);
        expect(store.listRegions(1)).toEqual([]);
    });

    test("of a matched image need the spatial reference to stay open, not the matched image", async () => {
        const {store, frames, reference, matched, holdAnswer} = createSession();
        let answer = holdAnswer();
        let adding = store.addRegion(2, LINE);
        frames.splice(frames.indexOf(matched), 1);
        answer.resolve({regionId: 12});
        expect(await adding).toEqual(expect.objectContaining({fileId: 1, regionId: 12}));

        frames.push(matched);
        answer = holdAnswer();
        adding = store.addRegion(2, LINE);
        frames.splice(frames.indexOf(reference), 1);
        answer.resolve({regionId: 13});
        await expect(adding).rejects.toThrow("[image_closed]");
    });

    test("are removed from the session and the backend, but not when they are locked", async () => {
        const {store, reference, backendService} = createSession();
        const {regionId} = await store.addRegion(1, LINE);
        reference.getRegion(regionId)?.setLocked(true);
        expect(() => store.removeRegion(1, regionId)).toThrow("[region_locked]");
        reference.getRegion(regionId)?.setLocked(false);
        reference.regionSet.setLocked(true);
        expect(() => store.removeRegion(1, regionId)).toThrow("[region_locked]");
        expect(store.listRegions(1)).toHaveLength(1);

        reference.regionSet.setLocked(false);
        store.removeRegion(1, regionId);
        expect(store.listRegions(1)).toEqual([]);
        expect(backendService.removeRegion).toHaveBeenCalledWith(regionId);
    });

    test.each([
        {description: "no settings", settings: undefined},
        {description: "an unknown type", settings: {type: "circle", center: {x: 1, y: 1}}},
        {description: "an annotation type", settings: {type: CARTA.RegionType.ANNPOINT, center: {x: 1, y: 1}}},
        {description: "no center", settings: {type: "point"}},
        {description: "a center that is not finite", settings: {type: "point", center: {x: NaN, y: 1}}},
        {description: "text as a coordinate", settings: {type: "point", center: {x: "1", y: 1}}},
        {description: "the bad value of AST", settings: {type: "point", center: {x: -Number.MAX_VALUE, y: 1}}},
        {description: "no size", settings: {type: "rectangle", center: {x: 1, y: 1}}},
        {description: "a size of 0", settings: {type: "rectangle", center: {x: 1, y: 1}, size: {x: 1, y: 0}}},
        {description: "a negative semi-axis", settings: {type: "ellipse", center: {x: 1, y: 1}, semiAxes: {x: -1, y: 1}}},
        {description: "a rotation that is not finite", settings: {type: "ellipse", center: {x: 1, y: 1}, semiAxes: {x: 1, y: 1}, rotation: Infinity}},
        {description: "a line with 1 point", settings: {type: "line", points: TRIANGLE.slice(0, 1)}},
        {description: "a line with 3 points", settings: {type: "line", points: TRIANGLE}},
        {description: "a polyline with 2 points", settings: {type: "polyline", points: TRIANGLE.slice(0, 2)}},
        {description: "a polygon with 2 points", settings: {type: "polygon", points: TRIANGLE.slice(0, 2)}},
        {description: "points that are not a list", settings: {type: "polygon", points: {x: 1, y: 1}}},
        {description: "a missing point", settings: {type: "polygon", points: [...TRIANGLE, null]}},
        {description: "a name that is not text", settings: {...LINE, name: 5}}
    ])("are refused with $description, before anything changes", async ({settings}) => {
        const {store, backendService, shownRegions} = createSession();
        await expect(store.addRegion(1, settings as unknown as RegionSettings)).rejects.toThrow("[invalid_settings]");
        expect(shownRegions()).toEqual([]);
        expect(backendService.setRegion).not.toHaveBeenCalled();
    });

    test("cannot be rotated on an image with pixels that are not square", async () => {
        const {store} = createSession({hasSquarePixels: false});
        const rectangle: RegionSettings = {type: "rectangle", center: {x: 1, y: 1}, size: {x: 1, y: 1}};
        await expect(store.addRegion(1, {...rectangle, rotation: 10})).rejects.toThrow("[invalid_settings]");
        expect(await store.addRegion(1, rectangle)).toEqual(expect.objectContaining({rotation: 0}));
    });

    test("need an open image, no loading workspace and a connection", async () => {
        const {store, state, shownRegions} = createSession();
        await expect(store.addRegion(9, LINE)).rejects.toThrow("[image_not_open]");
        expect(() => store.listRegions(9)).toThrow("[image_not_open]");
        expect(() => store.removeRegion(9, 1)).toThrow("[image_not_open]");
        runInAction(() => (state.isLoadingWorkspace = true));
        await expect(store.addRegion(1, LINE)).rejects.toThrow("[workspace_loading]");
        runInAction(() => {
            state.isLoadingWorkspace = false;
            state.connectionStatus = ConnectionStatus.CLOSED;
        });
        await expect(store.addRegion(1, LINE)).rejects.toThrow("[connection_lost]");
        expect(shownRegions()).toEqual([]);
    });

    test("are removed again when the backend refuses them", async () => {
        const {store, backendService, holdAnswer, shownRegions} = createSession();
        const answer = holdAnswer();
        const adding = store.addRegion(1, LINE);
        // The backend service rejects with the text of the backend.
        answer.reject("Region -1 parameters for file 1 failed");
        await expect(adding).rejects.toThrow("[request_failed] The backend did not accept the region: Region -1 parameters for file 1 failed");
        expect(shownRegions()).toEqual([]);
        expect(backendService.removeRegion).not.toHaveBeenCalled();
    });

    test("are removed again when the connection is lost, which gives no answer", async () => {
        const {store, state, holdAnswer, shownRegions} = createSession();
        holdAnswer();
        const adding = store.addRegion(1, LINE);
        runInAction(() => (state.connectionStatus = ConnectionStatus.CLOSED));
        await expect(adding).rejects.toThrow("[connection_lost]");
        expect(shownRegions()).toEqual([]);
    });

    test("are removed from the backend when the user deletes them before it answers", async () => {
        const {store, reference, backendService, holdAnswer, shownRegions} = createSession();
        const answer = holdAnswer();
        const adding = store.addRegion(1, LINE);
        reference.regionSet.deleteRegion(shownRegions()[0]);
        expect(backendService.removeRegion).not.toHaveBeenCalled();
        answer.resolve({regionId: 12});
        await expect(adding).rejects.toThrow("[region_deleted]");
        expect(backendService.removeRegion.mock.calls).toEqual([[12]]);
        expect(shownRegions()).toEqual([]);
    });

    test.each([
        {description: "accepts", answer: {regionId: 12}, removed: [[12]]},
        {description: "refuses", answer: undefined, removed: []}
    ])("give an error when the image closes and the backend then $description them", async ({answer, removed}) => {
        const {store, frames, backendService, holdAnswer} = createSession();
        const {resolve, reject} = holdAnswer();
        const adding = store.addRegion(1, LINE);
        frames.length = 0;
        if (answer) {
            resolve(answer);
        } else {
            reject("Cannot set region, file id 1 not found");
        }
        await expect(adding).rejects.toThrow("[image_closed]");
        expect(backendService.removeRegion.mock.calls).toEqual(removed);
    });
});
