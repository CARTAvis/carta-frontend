import {CARTA} from "carta-protobuf";

import {ConnectionStatus} from "enums";
import {AppStore} from "stores";

import {BackendService} from "./BackendService";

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
        await expect(BackendService.Instance.requestMoment({fileId, moments: [CARTA.Moment.MAX_OF_THE_SPECTRUM, CARTA.Moment.MEDIAN_COORDINATE]})).rejects.toThrow("Not available for nonlinear spectral axes");
    });

    test("lets a moment request with pixel-value moments through to the connection check", async () => {
        mockFrame(true);
        await expect(BackendService.Instance.requestMoment({fileId, moments: [CARTA.Moment.MAX_OF_THE_SPECTRUM]})).rejects.toThrow("Not connected");
    });

    test("rejects PV requests and lets them through for a linear axis", async () => {
        mockFrame(true);
        await expect(BackendService.Instance.requestPV({fileId, regionId: 1})).rejects.toThrow("Not available for nonlinear spectral axes");
        mockFrame(false);
        await expect(BackendService.Instance.requestPV({fileId, regionId: 1})).rejects.toThrow("Not connected");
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
    const fileList = CARTA.FileListResponse.encode({success: true, directory: "data"}).finish();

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
        const refused = expect(ack).rejects.toContain("version 100 of the interface, and the server uses version 30");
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

        const lost = {status: "rejected", reason: "The connection to the server was lost"};
        expect(await outcomes).toEqual([lost, lost]);
        expect(service.connectionStatus).toBe(ConnectionStatus.CLOSED);
    });

    test("does not give a late answer of the old connection to a request of the new one", async () => {
        const oldSocket = await connect();
        const oldList = expect(service.getFileList("old", 0)).rejects.toBe("The connection to the server was lost");
        const oldNumber = service.connectionNumber;

        const newSocket = await connect();
        await oldList;
        expect(service.connectionNumber).toBe(oldNumber + 1);

        // Both requests have the number 2.
        const newList = service.getFileList("new", 0);
        oldSocket.receive(CARTA.EventType.FILE_LIST_RESPONSE, 2, CARTA.FileListResponse.encode({success: true, directory: "old"}).finish());
        newSocket.receive(CARTA.EventType.FILE_LIST_RESPONSE, 2, fileList);
        expect((await newList).directory).toBe("data");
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
