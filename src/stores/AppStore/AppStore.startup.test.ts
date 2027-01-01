import {rs} from "@rstest/core";
import {CARTA} from "carta-protobuf";
import {configure} from "mobx";

import {ConnectionStatus} from "enums";
import {ApiService} from "services";
import {Deferred} from "services/BackendService";
import {AlertStore, AppStore} from "stores";

configure({safeDescriptors: false});

describe("AppStore start", () => {
    const appStore = AppStore.Instance;
    const sockets: FakeSocket[] = [];
    const originalWebSocket = globalThis.WebSocket;

    class FakeSocket {
        static readonly OPEN = 1;
        readyState = 0;
        onopen: (() => void) | null = null;
        onclose: ((ev: unknown) => void) | null = null;
        onmessage: ((ev: {data: ArrayBuffer}) => void) | null = null;
        send = rs.fn();
        close = rs.fn();

        constructor() {
            sockets.push(this);
        }

        open() {
            this.readyState = FakeSocket.OPEN;
            this.onopen?.();
        }

        register() {
            const payload = CARTA.RegisterViewerAck.encode({sessionId: 7, success: true}).finish();
            const data = new ArrayBuffer(8 + payload.length);
            new Uint16Array(data, 0, 2).set([CARTA.EventType.REGISTER_VIEWER_ACK, 100]);
            new Uint32Array(data, 4, 1)[0] = 1;
            new Uint8Array(data, 8).set(payload);
            this.onmessage?.({data});
        }
    }

    /** Lets all promises go on that can. */
    const settle = () => new Promise(resolve => setTimeout(resolve, 0));

    let preferences: Deferred<object | undefined>;
    let layouts: Deferred<object | undefined>;
    let snippets: Deferred<Map<string, never> | undefined>;
    let alerts: string[];

    beforeEach(() => {
        sockets.length = 0;
        alerts = [];
        [preferences, layouts, snippets] = [new Deferred(), new Deferred(), new Deferred()];
        Object.assign(globalThis, {WebSocket: FakeSocket});
        rs.spyOn(console, "log").mockImplementation(() => {});
        rs.spyOn(console, "error").mockImplementation(() => {});
        rs.spyOn(AlertStore.Instance, "showAlert").mockImplementation(text => void alerts.push(text));
        rs.spyOn(ApiService.Instance, "getPreferences").mockReturnValue(preferences.promise);
        rs.spyOn(ApiService.Instance, "getLayouts").mockReturnValue(layouts.promise);
        rs.spyOn(ApiService.Instance, "getSnippets").mockReturnValue(snippets.promise);
        rs.spyOn(appStore.whatsNewStore, "start").mockImplementation(() => {});
        rs.spyOn(appStore.telemetryService, "checkAndGenerateId").mockImplementation((() => Promise.resolve()) as any);
        rs.spyOn(appStore.telemetryService, "addTelemetryEntry").mockImplementation((() => Promise.resolve()) as any);
        Object.assign(appStore.lastSessionStore, {prepare: rs.fn()});
        rs.spyOn(appStore.tileService, "setCache").mockImplementation(() => {});
        rs.spyOn(appStore.layoutStore, "applyLayout").mockReturnValue(true);
        rs.spyOn(appStore, "loadDefaultFiles").mockRejectedValue(new Error("end of the test") as never);
    });

    afterEach(() => {
        rs.restoreAllMocks();
        Object.assign(globalThis, {WebSocket: originalWebSocket});
    });

    test("asks for everything at once, and starts the session only when the preferences are here", async () => {
        const started = appStore["initCarta"](true, true, true, true);
        await settle();
        expect(ApiService.Instance.getLayouts).toHaveBeenCalledTimes(1);
        expect(ApiService.Instance.getSnippets).toHaveBeenCalledTimes(1);
        expect(appStore.lastSessionStore.prepare).toHaveBeenCalledTimes(1);
        expect(sockets).toHaveLength(1);

        sockets[0].open();
        layouts.resolve({});
        snippets.resolve(new Map());
        await settle();
        expect(sockets[0].send).not.toHaveBeenCalled();
        expect(appStore.backendService.connectionStatus).toBe(ConnectionStatus.PENDING);

        preferences.resolve({});
        await settle();
        expect(sockets[0].send).toHaveBeenCalledTimes(1);
        expect(appStore.layoutStore.applyLayout).not.toHaveBeenCalled();

        sockets[0].register();
        await started;
        expect(appStore.layoutStore.applyLayout).toHaveBeenCalledTimes(1);
        expect(ApiService.Instance.getLayouts).toHaveBeenCalledTimes(1);
    });

    test("does not register on a socket that closed before the preferences came", async () => {
        void appStore["initCarta"](true, true, true, true);
        await settle();
        sockets[0].open();
        sockets[0].readyState = 3;
        preferences.resolve({});
        await settle();
        expect(sockets[0].send).not.toHaveBeenCalled();
    });

    test("shows the errors in the same order, whichever answer comes first", async () => {
        const started = appStore["initCarta"](true, true, true, true);
        await settle();
        snippets.resolve(undefined);
        layouts.resolve(undefined);
        await settle();
        expect(alerts).toEqual([]);

        sockets[0].open();
        preferences.resolve({});
        await settle();
        sockets[0].register();
        await started;
        expect(alerts).toEqual(["Loading user-defined layout failed!", "Loading user-defined snippets failed!"]);
    });

    test("does not start again when the token is renewed", async () => {
        const init = rs.spyOn(appStore as any, "initCarta").mockImplementation(async () => void ApiService.Instance.accessToken);
        appStore.setAstReady(false);
        const count = init.mock.calls.length;
        ApiService.Instance.setToken("another token");
        expect(count).toBeGreaterThan(0);
        expect(init).toHaveBeenCalledTimes(count);
    });
});
