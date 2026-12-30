import {rs} from "@rstest/core";
import {observable, runInAction} from "mobx";

import {ConnectionStatus, type HipsCoord, type HipsProjection} from "enums";
import {type AppStore, type HipsImageSettings, ScriptingStore} from "stores";

const SETTINGS: HipsImageSettings = {survey: "CDS/P/DSS2/red", object: "M51", fieldOfView: 0.5, size: {width: 300, height: 200}};
const IMAGE = {frameInfo: {fileId: 7, fileInfo: {name: "DSS2_red.fits"}}};

/** Lets the promises settle, and returns what a script then reads about a job. */
async function settle(store: ScriptingStore, jobId: number) {
    await new Promise(resolve => setTimeout(resolve));
    return store.getJob(jobId);
}

function createSession() {
    const state = observable({isLoadingWorkspace: false, connectionStatus: ConnectionStatus.ACTIVE});
    const loadRemoteFile = rs.fn().mockResolvedValue(IMAGE);
    const appStore = {
        frames: [],
        loadRemoteFile,
        get isLoadingWorkspace() {
            return state.isLoadingWorkspace;
        },
        backendService: {
            get connectionStatus() {
                return state.connectionStatus;
            }
        }
    };
    return {store: new ScriptingStore(appStore as unknown as AppStore), state, loadRemoteFile};
}

describe("HiPS image jobs", () => {
    test("load an image around an object, with the defaults of the dialog", async () => {
        const {store, loadRemoteFile} = createSession();
        const {id} = await store.startHipsImage(SETTINGS);
        expect(await settle(store, id)).toMatchObject({
            kind: "hipsImage",
            status: "done",
            progress: 1,
            result: {fileId: 7, name: "DSS2_red.fits"},
            settings: {object: "M51", center: null, projection: "TAN", coordinateSystem: "icrs", rotation: 0}
        });
        expect(loadRemoteFile).toHaveBeenCalledWith({hips: "CDS/P/DSS2/red", width: 300, height: 200, object: "M51", fov: 0.5, coordsys: "icrs", projection: "TAN", rotationAngle: 0}, expect.any(AbortSignal));
    });

    test("load an image around a center", async () => {
        const {store, loadRemoteFile} = createSession();
        await store.startHipsImage({...SETTINGS, object: undefined, center: {ra: -10, dec: 47}, projection: "SIN" as HipsProjection, coordinateSystem: "galactic" as HipsCoord, rotation: 30});
        const request = loadRemoteFile.mock.calls[0][0];
        expect(request).toMatchObject({ra: 350, dec: 47, projection: "SIN", coordsys: "galactic", rotationAngle: 30});
        expect(request).not.toHaveProperty("object");
    });

    test("fail with the reason of the backend", async () => {
        const {store, loadRemoteFile} = createSession();
        loadRemoteFile.mockRejectedValue(new Error("Unknown survey"));
        const {id} = await store.startHipsImage(SETTINGS);
        expect(await settle(store, id)).toMatchObject({status: "failed", code: "request_failed", error: "Unknown survey", result: null});
    });

    test("drop the image when the job ends early", async () => {
        const {store, state, loadRemoteFile} = createSession();
        loadRemoteFile.mockReturnValue(new Promise(() => {}));
        const cancelled = await store.startHipsImage(SETTINGS);
        store.cancelJob(cancelled.id);
        expect(store.getJob(cancelled.id).status).toBe("cancelled");
        expect(loadRemoteFile.mock.calls[0][1].aborted).toBe(true);

        const interrupted = await store.startHipsImage(SETTINGS);
        runInAction(() => (state.isLoadingWorkspace = true));
        expect(store.getJob(interrupted.id)).toMatchObject({status: "failed", code: "workspace_loaded"});
        expect(loadRemoteFile.mock.calls[1][1].aborted).toBe(true);
        expect(() => store.startHipsImage(SETTINGS)).toThrow(expect.objectContaining({code: "workspace_loading"}));
    });

    test("fail at once without a connection", async () => {
        const {store, state, loadRemoteFile} = createSession();
        runInAction(() => (state.connectionStatus = ConnectionStatus.CLOSED));
        expect(await store.startHipsImage(SETTINGS)).toMatchObject({status: "failed", code: "connection_lost"});
        expect(loadRemoteFile).not.toHaveBeenCalled();
    });

    test.each<[string, Partial<HipsImageSettings>]>([
        ["no survey", {survey: " "}],
        ["an object and a center", {center: {ra: 1, dec: 1}}],
        ["neither an object nor a center", {object: ""}],
        ["a declination over the pole", {object: undefined, center: {ra: 1, dec: 91}}],
        ["a field of view of 0", {fieldOfView: 0}],
        ["a size that is too small", {size: {width: 4, height: 100}}],
        ["a size that is too large", {size: {width: 10000, height: 10000}}],
        ["an unknown projection", {projection: "FLAT" as HipsProjection}],
        ["an unknown coordinate system", {coordinateSystem: "fk5" as HipsCoord}],
        ["a rotation over 360", {rotation: 361}]
    ])("refuse %s", (_name, settings) => {
        const {store, loadRemoteFile} = createSession();
        expect(() => store.startHipsImage({...SETTINGS, ...settings})).toThrow(expect.objectContaining({code: "invalid_settings"}));
        expect(loadRemoteFile).not.toHaveBeenCalled();
    });
});
