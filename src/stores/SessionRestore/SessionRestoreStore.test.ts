import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {runInAction} from "mobx";

import {ConnectionStatus} from "enums";
import {Deferred, RequestError} from "services";
import type {AppStore} from "stores/AppStore/AppStore";
import {type FrameStore, type ImageGeneration} from "stores/Frame";

import {SessionRestoreStore, withClosedSources} from "./SessionRestoreStore";

const LINE = {
    regionType: CARTA.RegionType.LINE,
    controlPoints: [
        {x: 1, y: 2},
        {x: 3, y: 4}
    ],
    rotation: 0
};

function makeFrame(fileId: number, name: string, settings: object = {}): FrameStore {
    return {
        frameInfo: {fileId, directory: "data", hdu: "", lelExpr: false, renderMode: 0, generated: false, fileInfo: {name}, fileInfoExtended: {width: 10, height: 20, depth: 5, stokes: 1}},
        stokesFiles: [],
        hasAipsBeamSupport: false,
        requiredStokes: 0,
        requiredChannel: 0,
        ...settings
    } as unknown as FrameStore;
}

function makeGenerated(fileId: number, name: string, generation: ImageGeneration): FrameStore {
    const frame = makeFrame(fileId, name, {generation});
    frame.frameInfo.generated = true;
    return frame;
}

const MomentRequest = (source: FrameStore, settings: object = {}) => ({
    type: "moment" as const,
    source,
    regionId: -1,
    moments: [CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM, CARTA.Moment.MAX_OF_THE_SPECTRUM],
    channelRange: {min: 1, max: 3},
    mask: CARTA.MomentMask.None,
    pixelRange: {min: 0, max: 0},
    restFreq: 1.4e9,
    plane: {channel: 2, stokes: 0},
    ...settings
});
const FitRequest = (source: FrameStore) => ({type: "fitting" as const, source, regionId: -1, initialValues: [], fixedParams: [], offset: 0, solver: CARTA.FittingSolverType.Cholesky, plane: {channel: 0, stokes: 0}});
const PvRequest = (source: FrameStore, regionShapeOwner: FrameStore) => ({type: "pv" as const, source, regionId: 1, width: 3, reverse: false, regionShape: LINE, regionShapeOwner, plane: {channel: 0, stokes: 0}});

describe("SessionRestoreStore", () => {
    let frames: FrameStore[];
    let store: SessionRestoreStore;
    let log: string[];
    let failingFiles: Set<string>;
    let appStore: ReturnType<typeof makeAppStore>;
    /** The answers that a test holds back, by the name of the request. */
    let held: Map<string, Deferred<unknown>>;

    const flush = async () => {
        for (let i = 0; i < 20; i++) {
            await Promise.resolve();
        }
        await new Promise(resolve => setTimeout(resolve, 0));
        await new Promise(resolve => setTimeout(resolve, 0));
    };

    function makeAppStore() {
        const answer = (name: string, result: unknown = {}) => {
            log.push(name);
            const deferred = held.get(name);
            return deferred ? deferred.promise.then(() => result) : Promise.resolve(result);
        };
        const open = (name: string, fileId: number) =>
            failingFiles.has(name)
                ? (log.push(`open ${fileId}`), Promise.reject(new RequestError("File not found", CARTA.ErrorCode.ERROR_NOT_FOUND)))
                : answer(`open ${fileId}`, {fileInfoExtended: {width: 10, height: 20, depth: 5, stokes: 1}});
        return {
            get frames() {
                return frames;
            },
            backendService: {
                connectionNumber: 1,
                connectionStatus: ConnectionStatus.ACTIVE,
                loadFile: rs.fn((_directory: string, name: string, _hdu: string, fileId: number, _isExpression?: boolean) => open(name, fileId)),
                loadStokeFiles: rs.fn((_files: unknown, fileId: number) => open("", fileId).then(openFileAck => ({openFileAck}))),
                loadCatalogFile: rs.fn((_directory: string, name: string, fileId: number) => (failingFiles.has(name) ? Promise.reject(new RequestError("File not found")) : answer(`catalog ${fileId}`))),
                requestRemoteFile: rs.fn((message: CARTA.RemoteFileRequest.$Properties) => answer(`remote ${message.fileId}`)),
                requestMoment: rs.fn(
                    (message: CARTA.MomentCalculation.$Properties): Promise<CARTA.MomentCalculationAck.$Properties> =>
                        answer(`moment ${message.outputs?.map(({fileId}) => fileId)} of ${message.selection?.fileId}`, {images: []}) as Promise<object>
                ),
                requestPV: rs.fn((message: CARTA.PvCalculation.$Properties) => answer(`pv ${message.outputFileId} of ${message.selection?.fileId} on ${message.selection?.region?.referenceFileId}`)),
                requestFitting: rs.fn((message: CARTA.FittingCalculation.$Properties) => answer(`fit ${message.modelFileId},${message.residualFileId} of ${message.plane?.fileId}`)),
                closeFile: rs.fn((fileId: number) => log.push(`close ${fileId}`)),
                cancelMessages: rs.fn()
            },
            catalogStore: {catalogProfileStores: new Map<number, object>(), requestInterruptedRows: rs.fn((fileId: number) => log.push(`rows ${fileId}`))},
            widgetsStore: {pvGeneratorWidgets: new Map<string, object>()},
            showRestoredImage: rs.fn((frame: FrameStore) => log.push(`show ${frame.frameInfo.fileId}`)),
            closeFile: rs.fn((frame: FrameStore) => (frames = frames.filter(other => other !== frame))),
            showRestoreFailure: rs.fn()
        };
    }

    const lose = () => {
        appStore.backendService.connectionStatus = ConnectionStatus.CLOSED;
        store.suspend();
    };
    const reconnect = () => {
        appStore.backendService.connectionStatus = ConnectionStatus.ACTIVE;
        appStore.backendService.connectionNumber++;
        return store.restore();
    };

    beforeEach(() => {
        frames = [];
        log = [];
        failingFiles = new Set();
        held = new Map();
        appStore = makeAppStore();
        store = new SessionRestoreStore(appStore as unknown as AppStore);
    });

    test("opens files, expressions and Stokes files again with their file IDs, before anything else", async () => {
        const complex = makeFrame(4, "AMPLITUDE(vis.image)");
        complex.frameInfo.openedFilename = "vis.image";
        const expression = makeFrame(7, "2 * 'a.fits'");
        expression.frameInfo.lelExpr = true;
        const stokes = makeFrame(9, "a_IQ.fits", {stokesFiles: [{file: "a_I.fits"}, {file: "a_Q.fits"}]});
        const remote = makeGenerated(2, "remote_file1.fits", {request: {type: "hips", query: {hips: "CDS/P/DSS2"}}});
        frames = [remote, complex, expression, stokes];
        lose();
        await reconnect();

        expect(appStore.backendService.loadFile.mock.calls).toEqual([
            ["data", "vis.image", "", 4, false, false],
            ["data", "2 * 'a.fits'", "", 7, true, false]
        ]);
        expect(appStore.backendService.loadStokeFiles).toHaveBeenCalledWith(stokes.stokesFiles, 9, 0);
        expect(appStore.backendService.requestRemoteFile).toHaveBeenCalledWith({hips: "CDS/P/DSS2", fileId: 2});
        expect(remote.frameInfo.fileInfo.name).toBe("remote_file1.fits");
        expect(log.slice(0, 4)).toEqual(["open 4", "open 7", "open 9", "remote 2"]);
        expect(frames.every(frame => store.isAvailable(frame))).toBe(true);
        expect([store.isRunning, appStore.showRestoredImage.mock.calls.length, appStore.showRestoreFailure.mock.calls.length]).toEqual([false, 4, 0]);
    });

    test("no image is available from the loss of the connection until it is there again", async () => {
        const [a, b] = [makeFrame(0, "a.fits"), makeFrame(1, "b.fits")];
        frames = [a, b];
        held.set("open 1", new Deferred());
        expect(store.isAvailable(a)).toBe(true);
        lose();
        expect([a, b].map(frame => store.isAvailable(frame))).toEqual([false, false]);

        const restored = reconnect();
        await flush();
        expect([a, b].map(frame => store.isAvailable(frame))).toEqual([true, false]);
        expect([store.isRunning, store.progress]).toEqual([true, 0.5]);
        held.get("open 1")!.resolve(undefined);
        await restored;
        expect([store.isAvailable(b), store.isRunning]).toEqual([true, false]);
    });

    test("makes only the images that are still open, with their own file IDs", async () => {
        const cube = makeFrame(0, "cube.fits");
        const request = MomentRequest(cube);
        // The other moment image was closed.
        const max = makeGenerated(6, "max", {request, moment: CARTA.Moment.MAX_OF_THE_SPECTRUM});
        const residual = makeGenerated(9, "residual", {request: FitRequest(max), fittingImage: "residual"});
        const model = makeGenerated(8, "model", {request: residual.generation!.request, fittingImage: "model"});
        frames = [residual, max, cube, model];
        lose();
        await reconnect();

        expect(appStore.backendService.requestMoment.mock.calls[0][0]).toMatchObject({
            outputs: [{moment: CARTA.Moment.MAX_OF_THE_SPECTRUM, fileId: 6}],
            selection: {fileId: 0, channels: {min: 1, max: 3}},
            restFreq: 1.4e9
        });
        expect(log.filter(entry => !entry.startsWith("show"))).toEqual(["open 0", "moment 6 of 0", "fit 8,9 of 6"]);
        expect(frames).toHaveLength(4);
    });

    test("opens closed sources in the background, in the order of what is made from them, and closes them at the end", async () => {
        const expression = makeFrame(0, "2 * 'a.fits'");
        const moment = makeGenerated(3, "moment", {request: MomentRequest(expression), moment: CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM});
        const fit = makeGenerated(5, "fit", {request: FitRequest(moment), fittingImage: "model"});
        const cube = makeFrame(1, "cube.fits");
        const other = makeFrame(2, "other.fits");
        const pv = makeGenerated(6, "pv", {request: PvRequest(cube, other)});
        // The expression, the moment image and the image with the line were closed.
        frames = [cube, fit, pv];
        expect(withClosedSources(frames)).toHaveLength(6);
        held.set("moment 3 of 0", new Deferred());
        lose();
        const restored = reconnect();
        await flush();
        expect(log).not.toContain("fit 5,undefined of 3");
        expect(log).toContain("pv 6 of 1 on 2");
        expect(log.filter(entry => entry.startsWith("close"))).toEqual([]);
        expect(store.task).toContain("pv");

        held.get("moment 3 of 0")!.resolve(undefined);
        await restored;
        expect(log).toContain("fit 5,undefined of 3");
        expect(log.slice(-3).sort()).toEqual(["close 0", "close 2", "close 3"]);
        // Nothing asks for the view of a closed image.
        expect(appStore.showRestoredImage.mock.calls.map(([frame]) => frame.frameInfo.fileId).sort()).toEqual([1, 5, 6]);
    });

    test("keeps an image whose file is gone, closes what was made from it, and names both once", async () => {
        const [gone, there] = [makeFrame(0, "gone.fits"), makeFrame(1, "there.fits")];
        const moment = makeGenerated(2, "moment", {request: MomentRequest(gone), moment: CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM});
        const fit = makeGenerated(3, "fit", {request: FitRequest(moment), fittingImage: "model"});
        const pv = makeGenerated(4, "pv", {request: PvRequest(there, there)});
        frames = [gone, there, moment, fit, pv];
        failingFiles.add("gone.fits");
        lose();
        await reconnect();

        expect(frames).toEqual([gone, there, pv]);
        expect([store.isAvailable(gone), store.isAvailable(there), store.isAvailable(pv)]).toEqual([false, true, true]);
        expect(appStore.backendService.requestMoment).not.toHaveBeenCalled();
        expect(appStore.showRestoreFailure).toHaveBeenCalledTimes(1);
        const [message, isCancelled] = appStore.showRestoreFailure.mock.calls[0];
        expect(message).toContain("gone.fits (File not found), moment (gone.fits is missing), fit (moment is missing)");
        expect(message).not.toContain("there.fits");
        expect(isCancelled).toBe(false);

        // The file is back at the next reconnect.
        failingFiles.clear();
        lose();
        await reconnect();
        expect(store.isAvailable(gone)).toBe(true);
    });

    test("does not take a file that has another size now", async () => {
        const frame = makeFrame(0, "a.fits");
        frame.frameInfo.fileInfoExtended.depth = 8;
        frames = [frame];
        lose();
        await reconnect();
        expect(log).toEqual(["open 0", "close 0"]);
        expect(appStore.showRestoreFailure.mock.calls[0][0]).toContain("a.fits (the file has another size now)");
    });

    test("one moment that cannot be made again does not take the others with it", async () => {
        const cube = makeFrame(0, "cube.fits");
        const request = MomentRequest(cube);
        const [sum, max] = [makeGenerated(1, "sum", {request, moment: CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM}), makeGenerated(2, "max", {request, moment: CARTA.Moment.MAX_OF_THE_SPECTRUM})];
        frames = [cube, sum, max];
        appStore.backendService.requestMoment.mockResolvedValue({images: [{output: {fileId: 1}}, {output: {fileId: 2}, outcome: {code: CARTA.ErrorCode.ERROR_OUT_OF_MEMORY, message: "no memory"}}]});
        lose();
        await reconnect();
        expect(frames).toEqual([cube, sum]);
        expect(appStore.showRestoreFailure.mock.calls[0][0]).toContain("max (no memory)");
    });

    test("a second loss in the middle changes nothing, and the next connection starts from the same state", async () => {
        const cube = makeFrame(0, "cube.fits");
        const moment = makeGenerated(2, "moment", {request: MomentRequest(cube), moment: CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM});
        const fit = makeGenerated(3, "fit", {request: FitRequest(moment), fittingImage: "model"});
        frames = [cube, moment, fit];
        held.set("moment 2 of 0", new Deferred());
        lose();
        const first = reconnect();
        await flush();
        lose();
        held.get("moment 2 of 0")!.reject(new RequestError("The connection to the server was lost"));
        await first;
        expect([frames.length, store.isRunning, store.isAvailable(cube)]).toEqual([3, false, false]);
        expect(appStore.showRestoreFailure).not.toHaveBeenCalled();
        expect(log.some(entry => entry.startsWith("fit") || entry.startsWith("close"))).toBe(false);

        held.clear();
        log.length = 0;
        await reconnect();
        expect(log.filter(entry => !entry.startsWith("show"))).toEqual(["open 0", "moment 2 of 0", "fit 3,undefined of 2"]);
        expect(frames.every(frame => store.isAvailable(frame))).toBe(true);
    });

    test("an answer that comes with the old connection sends nothing on the new one", async () => {
        const cube = makeFrame(0, "cube.fits");
        const moment = makeGenerated(2, "moment", {request: MomentRequest(cube), moment: CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM});
        frames = [cube, moment];
        const opened = new Deferred();
        held.set("open 0", opened);
        lose();
        const first = reconnect();
        await flush();
        lose();
        opened.resolve(undefined);
        const second = reconnect();
        await Promise.all([first, second]);
        expect(log.filter(entry => entry.startsWith("moment"))).toHaveLength(1);
        expect(log.filter(entry => entry === "show 0")).toHaveLength(1);
    });

    test("a cancel keeps what is there, stops the rest, and says so without an alarm", async () => {
        const cube = makeFrame(0, "cube.fits");
        const done = makeGenerated(1, "done", {request: PvRequest(cube, cube)});
        const slow = makeGenerated(2, "slow", {request: MomentRequest(cube), moment: CARTA.Moment.INTEGRATED_OF_THE_SPECTRUM});
        const later = makeGenerated(3, "later", {request: FitRequest(slow), fittingImage: "model"});
        frames = [cube, done, slow, later];
        held.set("moment 2 of 0", new Deferred());
        lose();
        const restored = reconnect();
        await flush();
        const message = appStore.backendService.requestMoment.mock.calls[0][0];
        expect(store.noteProgress(message, 0.5)).toBe(true);
        expect(store.noteProgress({}, 0.5)).toBe(false);
        expect(store.progress).toBeCloseTo(2.5 / 4);

        store.cancel();
        const isMeant = appStore.backendService.cancelMessages.mock.calls[0][0];
        expect([isMeant(message), isMeant({})]).toEqual([true, false]);
        await restored;
        expect(frames).toEqual([cube, done]);
        expect(store.isRunning).toBe(false);
        const [text, isCancelled] = appStore.showRestoreFailure.mock.calls[0];
        expect([isCancelled, text.includes("slow (cancelled), later (cancelled)")]).toEqual([true, true]);

        // The backend had already made it: the image is closed and stays closed.
        held.get("moment 2 of 0")!.resolve(undefined);
        await flush();
        expect(log).not.toContain("show 2");
        expect(log).not.toContain("fit 3,undefined of 2");
    });

    test("a cancel does not wait for a file that still opens, and shows it when it comes", async () => {
        const [slow, bad] = [makeFrame(0, "slow.fits"), makeFrame(1, "bad.fits")];
        frames = [slow, bad];
        held.set("open 0", new Deferred());
        held.set("open 1", new Deferred());
        lose();
        const restored = reconnect();
        await flush();
        store.cancel();
        await restored;
        expect([frames.length, store.isRunning, appStore.showRestoreFailure.mock.calls.length]).toEqual([2, false, 0]);

        held.get("open 0")!.resolve(undefined);
        held.get("open 1")!.reject(new RequestError("File not found"));
        await flush();
        expect([store.isAvailable(slow), store.isAvailable(bad)]).toEqual([true, false]);
        expect(appStore.showRestoreFailure).toHaveBeenCalledTimes(1);
    });

    test("opens the catalogs that come from files, and asks for the rows that were interrupted", async () => {
        const {catalogProfileStores} = appStore.catalogStore;
        catalogProfileStores.set(1, {isFileBasedCatalog: true, catalogInfo: {directory: "data", fileInfo: {name: "a.xml"}}});
        catalogProfileStores.set(2, {isFileBasedCatalog: false, catalogInfo: {directory: "", fileInfo: {name: "VizieR"}}});
        catalogProfileStores.set(3, {isFileBasedCatalog: true, catalogInfo: {directory: "data", fileInfo: {name: "gone.xml"}}});
        failingFiles.add("gone.xml");
        frames = [makeFrame(0, "a.fits")];
        lose();
        await reconnect();
        expect(appStore.backendService.loadCatalogFile.mock.calls.map(call => call.slice(0, 3))).toEqual([
            ["data", "a.xml", 1],
            ["data", "gone.xml", 3]
        ]);
        expect(log.filter(entry => entry.startsWith("rows"))).toEqual(["rows 1"]);
        expect(appStore.showRestoreFailure.mock.calls[0][0]).toContain("gone.xml (File not found)");
    });

    test("makes a PV preview again when its images are there, and leaves one alone whose image is gone", async () => {
        const [cube, gone] = [makeFrame(0, "cube.fits"), makeFrame(1, "gone.fits")];
        frames = [cube, gone];
        failingFiles.add("gone.fits");
        held.set("open 0", new Deferred());
        const generators = [[0, 0], [1], [5], []].map(previewFileIds => ({previewFileIds, remakePreview: rs.fn(() => Promise.resolve())}));
        generators.forEach((generator, index) => appStore.widgetsStore.pvGeneratorWidgets.set(`pv-${index}`, generator));
        lose();
        const restored = reconnect();
        await flush();
        expect(generators[0].remakePreview).not.toHaveBeenCalled();
        held.get("open 0")!.resolve(undefined);
        await restored;
        expect(generators.map(({remakePreview}) => remakePreview.mock.calls.length)).toEqual([1, 0, 0, 0]);
    });

    test("an image that a request does not explain is closed", async () => {
        const unknown = makeGenerated(3, "unknown", undefined as unknown as ImageGeneration);
        frames = [unknown];
        lose();
        await reconnect();
        runInAction(() => expect(frames).toEqual([]));
        expect(appStore.showRestoreFailure.mock.calls[0][0]).toContain("it is not known how the image was made");
    });
});
