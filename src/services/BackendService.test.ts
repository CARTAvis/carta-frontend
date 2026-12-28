import {CARTA} from "carta-protobuf";

import {ConnectionStatus} from "enums";
import {AppStore} from "stores";

import {BackendService, IsCancelledRequest} from "./BackendService";

describe("BackendService guards for a nonlinear spectral axis", () => {
    const fileId = 5;

    const mockFrame = (isSpectralAxisNonlinear: boolean) => {
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({getFrame: (id: number) => (id === fileId ? {isSpectralAxisNonlinear} : undefined)} as unknown as AppStore);
    };

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("rejects a moment request with a coordinate-dependent moment", async () => {
        mockFrame(true);
        await expect(BackendService.Instance.requestMoment({selection: {fileId}, outputs: [{moment: CARTA.Moment.MAX_OF_THE_SPECTRUM}, {moment: CARTA.Moment.MEDIAN_COORDINATE}]})).rejects.toThrow(
            "Not available for nonlinear spectral axes"
        );
    });

    test("lets a moment request with pixel-value moments through to the connection check", async () => {
        mockFrame(true);
        await expect(BackendService.Instance.requestMoment({selection: {fileId}, outputs: [{moment: CARTA.Moment.MAX_OF_THE_SPECTRUM}]})).rejects.toThrow("Not connected");
    });

    test("rejects PV requests and lets them through for a linear axis", async () => {
        mockFrame(true);
        await expect(BackendService.Instance.requestPV({selection: {fileId}})).rejects.toThrow("Not available for nonlinear spectral axes");
        mockFrame(false);
        await expect(BackendService.Instance.requestPV({selection: {fileId}})).rejects.toThrow("Not connected");
    });

    test("rejects saving the image and lets it through for a linear axis", async () => {
        mockFrame(true);
        await expect(BackendService.Instance.saveFile(fileId, "/tmp", "out.fits", CARTA.FileType.FITS)).rejects.toThrow("Not available for nonlinear spectral axes");
        mockFrame(false);
        await expect(BackendService.Instance.saveFile(fileId, "/tmp", "out.fits", CARTA.FileType.FITS)).rejects.toThrow("Not connected");
    });
});

describe("BackendService connection", () => {
    const service = BackendService.Instance;
    const url = "ws://localhost:3002/websocket";
    const icdVersion = 100;
    let sockets: FakeSocket[];

    class FakeSocket {
        static readonly OPEN = 1;
        readyState = FakeSocket.OPEN;
        onopen: (() => void) | null = null;
        onclose: ((ev: unknown) => void) | null = null;
        onmessage: ((ev: {data: ArrayBuffer}) => void) | null = null;
        onerror: ((ev: unknown) => void) | null = null;
        send = rs.fn();
        close = rs.fn();

        constructor() {
            sockets.push(this);
        }

        receive(eventType: CARTA.EventType, requestId: number, payload: Uint8Array, version: number = icdVersion) {
            const data = new ArrayBuffer(8 + payload.length);
            new Uint16Array(data, 0, 2).set([eventType, version]);
            new Uint32Array(data, 4, 1)[0] = requestId;
            new Uint8Array(data, 8).set(payload);
            this.onmessage?.({data});
        }
    }

    const registered = CARTA.RegisterViewerAck.encode({sessionId: 7, success: true, serverName: "Test server", serverVersion: "7.0.0"}).finish();
    const fileList = CARTA.FileListResponse.encode({outcome: {}, directory: "data"}).finish();

    const mockNoFrame = () => rs.spyOn(AppStore, "Instance", "get").mockReturnValue({getFrame: () => undefined} as unknown as AppStore);

    /** Starts a connection. The server has not answered yet. */
    const open = () => {
        const ack = service.connect(url);
        const socket = sockets[sockets.length - 1];
        socket.onopen?.();
        return {ack, socket};
    };

    const connect = async () => {
        const {ack, socket} = open();
        socket.receive(CARTA.EventType.REGISTER_VIEWER_ACK, 1, registered);
        await ack;
        return socket;
    };

    beforeEach(() => {
        sockets = [];
        rs.stubGlobal("WebSocket", FakeSocket);
        rs.spyOn(console, "log").mockImplementation(() => {});
    });

    afterEach(() => {
        rs.unstubAllGlobals();
        rs.restoreAllMocks();
    });

    test("keeps the name and the version of the server", async () => {
        await connect();
        expect(service.connectionStatus).toBe(ConnectionStatus.ACTIVE);
        expect([service.serverName, service.serverVersion, service.incompatibility]).toEqual(["Test server", "7.0.0", ""]);
    });

    test.each([true, false])("ends the connection to a server with another ICD version, also when the server says success %s", async isSuccess => {
        const {ack, socket} = open();
        const refused = expect(ack).rejects.toThrow("version 100 of the interface, and the server uses version 30");
        socket.receive(CARTA.EventType.REGISTER_VIEWER_ACK, 1, CARTA.RegisterViewerAck.encode({sessionId: 7, success: isSuccess}).finish(), 30);

        await refused;
        expect(service.connectionStatus).toBe(ConnectionStatus.CLOSED);
        expect(service.incompatibility).toContain("cannot work with this server");
        expect(socket.close).toHaveBeenCalledTimes(1);

        // Another try starts without the old reason.
        await connect();
        expect(service.incompatibility).toBe("");
    });

    test("fails the requests that wait when the connection is lost", async () => {
        const socket = await connect();
        const lists = [service.getFileList("data", 0), service.getRegionList("data", 0)];
        const outcomes = Promise.allSettled(lists);
        socket.onclose?.({});

        const lost = {status: "rejected", reason: expect.objectContaining({message: "The connection to the server was lost"})};
        expect(await outcomes).toEqual([lost, lost]);
        expect(service.connectionStatus).toBe(ConnectionStatus.CLOSED);
    });

    test("does not give a late answer of the old connection to a request of the new one", async () => {
        const oldSocket = await connect();
        const oldList = expect(service.getFileList("old", 0)).rejects.toThrow("The connection to the server was lost");
        const oldNumber = service.connectionNumber;

        const newSocket = await connect();
        await oldList;
        expect(service.connectionNumber).toBe(oldNumber + 1);

        // Both requests have the number 2.
        const newList = service.getFileList("new", 0);
        oldSocket.receive(CARTA.EventType.FILE_LIST_RESPONSE, 2, CARTA.FileListResponse.encode({outcome: {}, directory: "old"}).finish());
        newSocket.receive(CARTA.EventType.FILE_LIST_RESPONSE, 2, fileList);
        expect((await newList).directory).toBe("data");
    });

    test.each([
        ["a failure with its code", {code: CARTA.ErrorCode.ERROR_FILE_EXISTS, message: "The file exists"}, "The file exists", CARTA.ErrorCode.ERROR_FILE_EXISTS],
        ["an answer without an outcome", undefined, "The answer of the server is not complete", CARTA.ErrorCode.ERROR_INTERNAL]
    ])("rejects %s", async (_name, outcome, message, code) => {
        const socket = await connect();
        const list = service.getFileList("data", 0).catch(error => error);
        // `success` is no answer any more.
        socket.receive(CARTA.EventType.FILE_LIST_RESPONSE, 2, CARTA.FileListResponse.encode({success: true, outcome}).finish());

        const error = await list;
        expect([error.message, `${error}`, error.code]).toEqual([message, message, code]);
    });

    test("passes the notes of a request that worked", async () => {
        const socket = await connect();
        const notes: string[][] = [];
        const subscription = service.noteStream.subscribe(texts => notes.push(texts));
        const list = service.getFileList("data", 0);
        socket.receive(CARTA.EventType.FILE_LIST_RESPONSE, 2, CARTA.FileListResponse.encode({outcome: {notes: ["One file is damaged"]}}).finish());
        await list;
        subscription.unsubscribe();

        expect(notes).toEqual([["One file is damaged"]]);
    });

    /** The IDs of the requests that the frontend asked to cancel. */
    const cancelledRequests = (socket: FakeSocket) =>
        socket.send.mock.calls
            .map(([data]) => data as Uint8Array)
            .filter(data => new Uint16Array(data.buffer, 0, 1)[0] === CARTA.EventType.CANCEL_REQUEST)
            .map(data => CARTA.CancelRequest.decode(data.subarray(8)).requestId);

    test("cancels only the requests that are meant, and still waits for their answers", async () => {
        const socket = await connect();
        const lists = [service.getFileList("data", 0), service.getCatalogList("data", 0)];
        const outcomes = Promise.allSettled(lists);

        service.cancelRequestingFileList(CARTA.FileListType.Catalog);
        expect(cancelledRequests(socket)).toEqual([3]);

        socket.receive(CARTA.EventType.CATALOG_LIST_RESPONSE, 3, CARTA.CatalogListResponse.encode({outcome: {code: CARTA.ErrorCode.ERROR_CANCELLED}}).finish());
        socket.receive(CARTA.EventType.FILE_LIST_RESPONSE, 2, fileList);
        const [images, catalogs] = await outcomes;
        expect(images.status).toBe("fulfilled");
        expect(IsCancelledRequest((catalogs as PromiseRejectedResult).reason)).toBe(true);

        // A request that has ended is not cancelled.
        service.cancelRequestingFileList(CARTA.FileListType.Catalog);
        expect(cancelledRequests(socket)).toEqual([3]);
    });

    test("passes each result of an analysis with the ID of its request, until it is cancelled", async () => {
        const socket = await connect();
        const results: [number, number][] = [];
        const subscription = service.regionAnalysisStream.subscribe(({requestId, message}) => results.push([requestId, message.progress]));
        const requestId = service.sendRegionAnalysis({analysisId: 1, isLive: true, statistics: {}});
        expect(requestId).toBe(2);
        [0.5, 1].forEach(progress => socket.receive(CARTA.EventType.REGION_ANALYSIS_DATA, 2, CARTA.RegionAnalysisData.encode({progress}).finish()));
        service.cancelRequest(2);
        subscription.unsubscribe();

        expect(results).toEqual([
            [2, 0.5],
            [2, 1]
        ]);
        expect(cancelledRequests(socket)).toEqual([2]);
    });

    test.each([
        ["the PV image", undefined, [2]],
        ["the PV image and the preview with the ID 0", 0, [2, 3]]
    ])("cancels %s of an image, and nothing of others", async (_name, previewId, cancelled) => {
        mockNoFrame();
        const socket = await connect();
        const requests = Promise.allSettled([service.requestPV({selection: {fileId: 1}}), service.requestPvPreview({previewId: 0}), service.requestPvPreview({previewId: 1}), service.requestPV({selection: {fileId: 2}})]);

        service.cancelRequestingPV(1, previewId);
        expect(cancelledRequests(socket)).toEqual(cancelled);

        socket.onclose?.({});
        await requests;
    });

    test("ends the requests for a preview that a newer image replaces, and no other", async () => {
        mockNoFrame();
        const socket = await connect();
        const image = (previewId: number) => CARTA.PvPreviewImage.encode({previewId, outcome: {}}).finish();
        const requests = [1, 1, 2, 1].map(previewId => service.requestPvPreview({previewId}));
        const outcomes = Promise.allSettled(requests);

        // The backend left out the first request. The last two still wait.
        socket.receive(CARTA.EventType.PV_PREVIEW_IMAGE, 3, image(1));
        await requests[1];
        const [replaced] = await Promise.allSettled([requests[0]]);
        expect(IsCancelledRequest((replaced as PromiseRejectedResult).reason)).toBe(true);
        socket.receive(CARTA.EventType.PV_PREVIEW_IMAGE, 5, image(1));
        socket.receive(CARTA.EventType.PV_PREVIEW_IMAGE, 4, image(2));

        expect((await outcomes).map(({status}) => status)).toEqual(["rejected", "fulfilled", "fulfilled", "fulfilled"]);
    });

    test("tells which request the progress belongs to", async () => {
        const socket = await connect();
        const seen: unknown[] = [];
        const subscription = service.progressStream.subscribe(({eventType, request, progress}) => seen.push([eventType, request.plane.fileId, progress.progress]));
        const fit = service.requestFitting({plane: {fileId: 6}}).catch(() => {});
        const payload = CARTA.RequestProgress.encode({progress: 0.5}).finish();
        socket.receive(CARTA.EventType.REQUEST_PROGRESS, 2, payload);
        // No request has this ID.
        socket.receive(CARTA.EventType.REQUEST_PROGRESS, 9, payload);
        subscription.unsubscribe();

        expect(seen).toEqual([[CARTA.EventType.FITTING_CALCULATION, 6, 0.5]]);
        socket.onclose?.({});
        await fit;
    });

    test("answers a request only once", async () => {
        const socket = await connect();
        const list = service.getFileList("data", 0);
        socket.receive(CARTA.EventType.FILE_LIST_RESPONSE, 2, fileList);
        await list;
        socket.receive(CARTA.EventType.FILE_LIST_RESPONSE, 2, fileList);
        expect(console.log).toHaveBeenCalledWith("Can't find deferred for request 2");
    });
});
