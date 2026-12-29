import {rs} from "@rstest/core";
import {observable, runInAction} from "mobx";

import {ConnectionStatus} from "enums";
import {type AppStore, type HipsImageSettings, HipsQueryStore, ScriptingStore} from "stores";

const SETTINGS: HipsImageSettings = {survey: "CDS/P/DSS2/red", objectName: " M 51 ", width: 100, height: 80, fov: 0.5};

function errorOf(call: () => unknown): unknown {
    try {
        call();
    } catch (err) {
        return err;
    }
    return undefined;
}

describe("HiPS jobs", () => {
    function createSession() {
        const answer = {} as {promise: Promise<unknown>; resolve: (value: unknown) => void; reject: (err: Error) => void};
        answer.promise = new Promise((resolve, reject) => Object.assign(answer, {resolve, reject}));
        const loadRemoteFile = rs.fn((_message: object, _isStillWanted: () => boolean) => answer.promise);
        const cancelMessages = rs.fn((_isMeant: (message: object) => boolean) => {});
        const appStore = {
            hipsQueryStore: {hipsConstraint: HipsQueryStore.Instance.hipsConstraint},
            isLoadingWorkspace: false,
            loadRemoteFile,
            backendService: observable({connectionStatus: ConnectionStatus.ACTIVE, cancelMessages}, {cancelMessages: false})
        };
        return {appStore, answer, loadRemoteFile, cancelMessages, store: new ScriptingStore(appStore as unknown as AppStore)};
    }

    test("open an image by the name of an object, or by its center", async () => {
        const {store, answer, loadRemoteFile} = createSession();
        const job = await store.startHipsImage(SETTINGS);
        expect(job).toMatchObject({kind: "hips", status: "running"});
        const query = {hips: "CDS/P/DSS2/red", width: 100, height: 80, fov: 0.5, coordsys: "icrs", projection: "TAN", rotationAngle: 0};
        expect(loadRemoteFile.mock.calls[0][0]).toEqual({...query, object: "M 51"});
        answer.resolve({frameInfo: {fileId: 4}});
        await store.startHipsImage({...SETTINGS, objectName: null, center: {ra: 10, dec: -20}, projection: "SIN" as never, coordinateSystem: "galactic" as never, rotationAngle: 30});
        expect(loadRemoteFile.mock.calls[1][0]).toEqual({...query, ra: 10, dec: -20, projection: "SIN", coordsys: "galactic", rotationAngle: 30});
        expect(store.getJob(job.id)).toMatchObject({status: "done", result: {fileId: 4}});
    });

    test("cancel the request of this job only, and refuse its image", async () => {
        const {store, loadRemoteFile, cancelMessages} = createSession();
        const {id} = await store.startHipsImage(SETTINGS);
        const [message, isStillWanted] = loadRemoteFile.mock.calls[0];
        expect(isStillWanted()).toBe(true);
        store.cancelJob(id);
        expect([store.getJob(id).status, isStillWanted()]).toEqual(["cancelled", false]);
        const isMeant = cancelMessages.mock.calls[0][0];
        expect([isMeant(message), isMeant({...message})]).toEqual([true, false]);
    });

    test("fail with the error of the backend, or when the connection ends", async () => {
        const {store, appStore, answer} = createSession();
        const {id} = await store.startHipsImage(SETTINGS);
        answer.reject(new Error("No such survey"));
        await new Promise(resolve => setTimeout(resolve));
        expect(store.getJob(id)).toMatchObject({status: "failed", reason: "request_failed", error: expect.stringContaining("No such survey")});

        const other = createSession();
        const lost = await other.store.startHipsImage(SETTINGS);
        runInAction(() => (other.appStore.backendService.connectionStatus = ConnectionStatus.CLOSED));
        expect(other.store.getJob(lost.id)).toMatchObject({status: "failed", reason: "connection_lost"});
        appStore.isLoadingWorkspace = true;
        expect(errorOf(() => store.startHipsImage(SETTINGS))).toMatchObject({reason: "workspace_loading"});
    });

    test.each<[Record<string, unknown>, string | undefined]>([
        [{survey: " "}, "settings.survey"],
        [{objectName: null}, undefined],
        [{center: {ra: 1, dec: 2}}, undefined],
        [{objectName: null, center: {ra: 1, dec: 91}}, "settings.center"],
        [{width: 4}, "settings.width"],
        [{height: 10.5}, "settings.height"],
        [{width: 10000, height: 5001}, undefined],
        [{fov: 0}, "settings.fov"],
        [{fov: 361}, "settings.fov"],
        [{projection: "tan"}, "settings.projection"],
        [{coordinateSystem: "fk5"}, "settings.coordinateSystem"],
        [{rotationAngle: -1}, "settings.rotationAngle"]
    ])("refuse %j", (change, parameter) => {
        const {store, loadRemoteFile} = createSession();
        expect(errorOf(() => store.startHipsImage({...SETTINGS, ...change} as HipsImageSettings))).toMatchObject({reason: "invalid_settings", parameter});
        expect(loadRemoteFile).not.toHaveBeenCalled();
    });
});
