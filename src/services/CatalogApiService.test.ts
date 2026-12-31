import {rs} from "@rstest/core";

// These tests build real axios errors, so they use axios itself, not the mock that every test gets.
rs.unmock("axios");
import {AxiosError, type AxiosInstance, CanceledError} from "axios";

import {AppToaster, WarningToast} from "components/Shared";
import {CatalogDatabase, CatalogSystemType, CatalogType, RadiusUnits} from "enums";
import {type WorkspaceCatalogQuerySource} from "models";
import {AppStore, CatalogOnlineQueryConfigStore, CatalogOnlineQueryProfileStore, CatalogStore, MirrorSiteStore} from "stores";
import {CatalogApiProcessing} from "utilities";

import type * as Radius from "../utilities/catalog/radius";

import {CatalogApiService} from "./CatalogApiService";

rs.mock("components/Shared", () => ({
    AppToaster: {show: rs.fn()},
    ErrorToast: rs.fn(),
    WarningToast: rs.fn()
}));
rs.mock("stores", () => ({
    AppStore: {Instance: {}},
    CatalogOnlineQueryConfigStore: {Instance: {}},
    CatalogOnlineQueryProfileStore: rs.fn(),
    CatalogStore: {Instance: {}},
    MirrorSiteStore: {
        Instance: {
            getMirrorSites: rs.fn(() => ["https://active.example/"]),
            getActiveMirror: rs.fn(() => "https://active.example/"),
            isMirrorUnavailable: rs.fn(() => false),
            setActiveMirror: rs.fn()
        }
    }
}));
rs.mock("utilities", () => ({CatalogApiProcessing: {}, convertRadius: rs.requireActual<typeof Radius>("../utilities/catalog/radius").convertRadius}));
rs.mock("./TelemetryService", () => ({TelemetryService: {Instance: {addTelemetryEntry: rs.fn()}}}));

interface TestableCatalogApiService {
    axiosInstanceSimbad: AxiosInstance;
    getSimbadCatalog: (query: string, signal?: AbortSignal) => Promise<unknown>;
    getSimbadObjectBaseUrl: () => string;
    rememberTimedOutMirrors: () => () => void;
    normalizeMirrorUrl: (database: CatalogDatabase, url?: string) => string | null;
    joinUrl: (baseUrl: string, path: string) => string;
}

describe("CatalogApiService active mirror", () => {
    describe("with other mirrors", () => {
        const timeout = new AxiosError("timeout", AxiosError.ETIMEDOUT);
        const withStatus = (status: number) => Object.assign(new AxiosError(`Status ${status}`), {response: {status}});
        const setUp = () => {
            const service = new CatalogApiService() as unknown as TestableCatalogApiService;
            const get = rs.fn();
            service.axiosInstanceSimbad = {get} as unknown as AxiosInstance;
            const hosts = () => get.mock.calls.map(([url]) => new URL(url).host);
            return {service, get, hosts};
        };

        beforeEach(() => {
            rs.mocked(MirrorSiteStore.Instance.getMirrorSites).mockReturnValue(["a", "active", "off", "b", "c"].map(name => `https://${name}.example/`));
            rs.mocked(MirrorSiteStore.Instance.isMirrorUnavailable).mockImplementation((_, mirror) => mirror.includes("off"));
            rs.mocked(MirrorSiteStore.Instance.setActiveMirror).mockClear();
            rs.mocked(AppToaster.show).mockClear();
        });

        afterEach(() => {
            rs.mocked(MirrorSiteStore.Instance.getMirrorSites).mockReturnValue(["https://active.example/"]);
            rs.mocked(MirrorSiteStore.Instance.isMirrorUnavailable).mockReturnValue(false);
        });

        test.each([timeout, withStatus(404), withStatus(503), new Error("Network Error")])("tries the next allowed one after %s, uses it from then on, and tells the user", async error => {
            const {service, get, hosts} = setUp();
            get.mockRejectedValueOnce(error).mockResolvedValueOnce({data: 1});
            await expect(service.getSimbadCatalog("test")).resolves.toEqual({data: 1});
            expect(hosts()).toEqual(["active.example", "a.example"]);
            expect(MirrorSiteStore.Instance.setActiveMirror).toHaveBeenCalledWith(CatalogDatabase.SIMBAD, expect.stringContaining("https://a.example/"));
            expect(AppToaster.show).toHaveBeenCalledTimes(1);
            expect(WarningToast).toHaveBeenLastCalledWith("The SIMBAD mirror active.example did not work, so CARTA uses a.example until it is closed.");
        });

        test("tries three, waits longer for the last one, and names all of them", async () => {
            const {service, get, hosts} = setUp();
            get.mockRejectedValue(timeout);
            await expect(service.getSimbadCatalog("test")).rejects.toThrow("None of the mirrors active.example, a.example, b.example worked.");
            expect(hosts()).toEqual(["active.example", "a.example", "b.example"]);
            expect(MirrorSiteStore.Instance.setActiveMirror).not.toHaveBeenCalled();
        });

        describe("over time", () => {
            /** A request that a test answers, and that ends when it is aborted, as axios does. */
            const hold = (get: ReturnType<typeof rs.fn>) => {
                const requests: {answer: (response: unknown) => void; progress: () => void}[] = [];
                get.mockImplementation(
                    (_url: string, {signal, onDownloadProgress}: {signal: AbortSignal; onDownloadProgress: () => void}) =>
                        new Promise((resolve, reject) => {
                            requests.push({answer: resolve, progress: onDownloadProgress});
                            signal.addEventListener("abort", () => reject(new CanceledError()));
                        })
                );
                return requests;
            };
            beforeEach(() => void rs.useFakeTimers());
            afterEach(() => void rs.useRealTimers());

            test("lets a download go on for longer than the limit, and waits only for a mirror that sends nothing", async () => {
                const {service, get, hosts} = setUp();
                const requests = hold(get);
                const answer = service.getSimbadCatalog("test");
                for (let i = 0; i < 5; i++) {
                    await rs.advanceTimersByTimeAsync(CatalogApiService.FIRST_TIMEOUT_MS - 1000);
                    requests[0].progress();
                }
                requests[0].answer({data: "large"});
                await expect(answer).resolves.toEqual({data: "large"});
                expect([hosts(), rs.getTimerCount()]).toEqual([["active.example"], 0]);
            });

            test("goes on to the next mirror when a download stops, and waits longer for the last one", async () => {
                const {service, get, hosts} = setUp();
                const requests = hold(get);
                const answer = service.getSimbadCatalog("test");
                void answer.catch(() => {});
                requests[0].progress();
                await rs.advanceTimersByTimeAsync(CatalogApiService.FIRST_TIMEOUT_MS);
                expect(hosts()).toEqual(["active.example", "a.example"]);
                await rs.advanceTimersByTimeAsync(CatalogApiService.FIRST_TIMEOUT_MS);
                expect(hosts()).toHaveLength(3);
                await rs.advanceTimersByTimeAsync(CatalogApiService.QUERY_TIMEOUT_MS - 1000);
                const isSettled = rs.fn();
                void answer.catch(isSettled);
                await rs.advanceTimersByTimeAsync(0);
                expect(isSettled).not.toHaveBeenCalled();
                await rs.advanceTimersByTimeAsync(1000);
                await expect(answer).rejects.toThrow("None of the mirrors");
            });

            test("does not take a cancel for a mirror that is silent", async () => {
                const {service, get} = setUp();
                hold(get);
                const controller = new AbortController();
                const answer = service.getSimbadCatalog("test", controller.signal);
                controller.abort();
                await expect(answer).rejects.toBeInstanceOf(CanceledError);
                expect([get.mock.calls.length, rs.getTimerCount()]).toEqual([1, 0]);
            });
        });

        test("does not repeat a wrong query or a cancelled one", async () => {
            const {service, get} = setUp();
            get.mockRejectedValueOnce(withStatus(400));
            await expect(service.getSimbadCatalog("test")).rejects.toThrow("Request to mirror active.example failed.");
            const cancellation = {__CANCEL__: true, message: "Simbad query canceled by the user."};
            get.mockRejectedValueOnce(cancellation);
            await expect(service.getSimbadCatalog("test")).rejects.toBe(cancellation);
            expect(get).toHaveBeenCalledTimes(2);
        });

        test("asks only the active mirror while a workspace is restored", async () => {
            const {service, get} = setUp();
            get.mockRejectedValue(timeout);
            const forget = service.rememberTimedOutMirrors();
            await expect(service.getSimbadCatalog("test")).rejects.toThrow("Mirror active.example did not respond within 60 seconds.");
            forget();
            expect(get).toHaveBeenCalledTimes(1);
        });
    });

    test("identifies the active mirror when it is the only one and the request fails", async () => {
        const service = new CatalogApiService() as unknown as TestableCatalogApiService;
        const get = rs.fn().mockRejectedValue(new Error("Network Error"));
        service.axiosInstanceSimbad = {get} as unknown as AxiosInstance;

        await expect(service.getSimbadCatalog("test")).rejects.toThrow("Request to mirror active.example failed. The mirror may be unavailable. Select another mirror site and retry. Details: Network Error");

        expect(get).toHaveBeenCalledTimes(1);
        expect(get).toHaveBeenCalledWith("https://active.example/simbad/sim-tap/sync?request=doQuery&lang=adql&format=json&query=test", expect.objectContaining({signal: expect.any(AbortSignal)}));
    });

    test("does not take an aborted request for a mirror that timed out", async () => {
        const service = new CatalogApiService() as unknown as TestableCatalogApiService;
        const get = rs.fn().mockRejectedValue(new AxiosError("Request aborted", AxiosError.ECONNABORTED));
        service.axiosInstanceSimbad = {get} as unknown as AxiosInstance;

        const forget = service.rememberTimedOutMirrors();
        await expect(service.getSimbadCatalog("test")).rejects.toThrow("Request to mirror active.example failed. The mirror may be unavailable. Select another mirror site and retry. Details: Request aborted");
        await expect(service.getSimbadCatalog("test")).rejects.toThrow("Request to mirror active.example failed.");
        forget();

        expect(get).toHaveBeenCalledTimes(2);
    });

    test("names the mirror that did not respond within the time limit", async () => {
        const service = new CatalogApiService() as unknown as TestableCatalogApiService;
        const get = rs.fn().mockRejectedValue(new AxiosError("timeout of 60000ms exceeded", AxiosError.ETIMEDOUT));
        service.axiosInstanceSimbad = {get} as unknown as AxiosInstance;

        await expect(service.getSimbadCatalog("test")).rejects.toThrow("Mirror active.example did not respond within 60 seconds. The mirror may be unavailable. Select another mirror site and retry.");
        // Outside `rememberTimedOutMirrors`, every request waits for the mirror again.
        await expect(service.getSimbadCatalog("test")).rejects.toThrow("did not respond");
        expect(get).toHaveBeenCalledTimes(2);
    });

    test("fails at once for a mirror that timed out while it is remembered, and waits again after", async () => {
        const service = new CatalogApiService() as unknown as TestableCatalogApiService;
        const get = rs.fn().mockRejectedValue(new AxiosError("timeout of 60000ms exceeded", AxiosError.ETIMEDOUT));
        service.axiosInstanceSimbad = {get} as unknown as AxiosInstance;

        const forget = service.rememberTimedOutMirrors();
        await expect(service.getSimbadCatalog("test")).rejects.toThrow("did not respond");
        await expect(service.getSimbadCatalog("test")).rejects.toThrow("Mirror active.example did not respond within 60 seconds to an earlier query. The mirror may be unavailable. Select another mirror site and retry.");
        expect(get).toHaveBeenCalledTimes(1);

        forget();
        await expect(service.getSimbadCatalog("test")).rejects.toThrow("did not respond");
        expect(get).toHaveBeenCalledTimes(2);
    });

    test("keeps the mirrors of a later call when an earlier call forgets its own", async () => {
        const service = new CatalogApiService() as unknown as TestableCatalogApiService;
        const get = rs.fn().mockRejectedValue(new AxiosError("timeout of 60000ms exceeded", AxiosError.ETIMEDOUT));
        service.axiosInstanceSimbad = {get} as unknown as AxiosInstance;

        const forgetEarlier = service.rememberTimedOutMirrors();
        service.rememberTimedOutMirrors();
        await expect(service.getSimbadCatalog("test")).rejects.toThrow("did not respond");
        forgetEarlier();
        await expect(service.getSimbadCatalog("test")).rejects.toThrow("did not respond");

        expect(get).toHaveBeenCalledTimes(1);
    });

    test("preserves user cancellation without reporting a mirror failure", async () => {
        const service = new CatalogApiService() as unknown as TestableCatalogApiService;
        const cancellation = {__CANCEL__: true, message: "Simbad query canceled by the user."};
        const get = rs.fn().mockRejectedValue(cancellation);
        service.axiosInstanceSimbad = {get} as unknown as AxiosInstance;

        await expect(service.getSimbadCatalog("test")).rejects.toBe(cancellation);
    });

    test("reports an actionable error when all mirrors are unavailable", async () => {
        const service = new CatalogApiService() as unknown as TestableCatalogApiService;
        const get = rs.fn();
        service.axiosInstanceSimbad = {get} as unknown as AxiosInstance;
        const unavailable = rs.mocked(MirrorSiteStore.Instance.isMirrorUnavailable);
        const activeMirror = rs.mocked(MirrorSiteStore.Instance.getActiveMirror);
        unavailable.mockImplementation(() => true);
        activeMirror.mockImplementation(() => undefined);

        await expect(service.getSimbadCatalog("test")).rejects.toThrow("All mirror sites are unavailable. Enable at least one mirror site and retry.");
        expect(get).not.toHaveBeenCalled();

        unavailable.mockImplementation(() => false);
        activeMirror.mockImplementation(() => "https://active.example/");
    });

    test("normalizes mirror paths before query strings and preserves base query parameters", () => {
        const service = new CatalogApiService() as unknown as TestableCatalogApiService;
        const normalized = service.normalizeMirrorUrl(CatalogDatabase.VIZIER, "https://active.example/vizier/?tenant=one#section");

        expect(normalized).toBe("https://active.example/viz-bin/?tenant=one#section");
        expect(service.joinUrl(normalized as string, "votable?-out.max=1")).toBe("https://active.example/viz-bin/votable?-out.max=1&tenant=one");
    });

    test("links SIMBAD objects to the active mirror", () => {
        const service = new CatalogApiService() as unknown as TestableCatalogApiService;
        rs.mocked(MirrorSiteStore.Instance.getActiveMirror).mockReturnValueOnce("https://simbad.idia.ac.za/simbad/sim-tap/");

        expect(service.getSimbadObjectBaseUrl()).toBe("https://simbad.idia.ac.za/simbad/sim-id?Ident=");
    });

    test("links SIMBAD objects to the first SIMBAD mirror when no mirror is available", () => {
        const service = new CatalogApiService() as unknown as TestableCatalogApiService;
        rs.mocked(MirrorSiteStore.Instance.getActiveMirror).mockReturnValueOnce(undefined);

        expect(service.getSimbadObjectBaseUrl()).toBe("https://simbad.u-strasbg.fr/simbad/sim-id?Ident=");
    });

    test.each([
        ["BD+40 4124", "BD%2B40%204124"],
        ["* alf Cen", "*%20alf%20Cen"],
        ["NAME A&B #1", "NAME%20A%26B%20%231"],
        ["NAME Mönch", "NAME%20M%C3%B6nch"]
    ])("encodes the SIMBAD identifier %s in the object link", (mainId, encoded) => {
        expect(CatalogApiService.getSimbadObjectUrl("https://simbad.idia.ac.za/simbad/sim-id?Ident=", mainId)).toBe(`https://simbad.idia.ac.za/simbad/sim-id?Ident=${encoded}`);
    });
});

describe("CatalogApiService.captureQuery", () => {
    function configureDialog(center: {x: string | undefined; y: string | undefined}) {
        const configStore = CatalogOnlineQueryConfigStore.Instance as any;
        configStore.centerPixelCoordAsPoint2D = {x: 100, y: 200};
        configStore.convertToDeg = rs.fn(() => center);
        configStore.coordsType = CatalogSystemType.ICRS;
        configStore.searchRadius = 2;
        configStore.radiusUnits = RadiusUnits.ARCMINUTES;
        configStore.maxObject = 500;
        configStore.vizierKeyWords = "gaia";
        return configStore;
    }

    test("takes a snapshot that later dialog changes cannot alter", () => {
        const configStore = configureDialog({x: "12.5", y: "-30.25"});

        const captured = CatalogApiService.captureQuery("simbad");

        expect(captured).toEqual({
            type: "simbad",
            center: {x: 12.5, y: -30.25},
            system: CatalogSystemType.ICRS,
            radius: 2,
            radiusUnits: RadiusUnits.ARCMINUTES,
            maxObjects: 500,
            keywords: undefined
        });

        // What the dialog says next belongs to the next query, not to this one.
        configStore.searchRadius = 99;
        configStore.convertToDeg = rs.fn(() => ({x: "0", y: "0"}));

        expect(captured?.radius).toBe(2);
        expect(captured?.center).toEqual({x: 12.5, y: -30.25});
    });

    test("describes nothing when the center cannot be worked out", () => {
        configureDialog({x: undefined, y: undefined});

        expect(CatalogApiService.captureQuery("simbad")).toBeUndefined();
    });

    test("keeps the keywords a VizieR search was narrowed by", () => {
        configureDialog({x: "12.5", y: "-30.25"});

        expect(CatalogApiService.captureQuery("vizier")?.keywords).toBe("gaia");
    });
});

/** Open a catalog the way CatalogStore does, giving each one `fileId`. */
function mockCatalogOpen(fileId: number) {
    return rs.fn(async (_frame: unknown, load: (catalogFileId: number) => Promise<unknown>) => ((await load(fileId)) ? fileId : undefined));
}

describe("CatalogApiService VizieR loading", () => {
    test("passes on a table that cannot be read", async () => {
        const service = new CatalogApiService();
        const frame = {frameInfo: {fileId: 4}};
        Object.assign(AppStore.Instance, {activeFrame: frame, getFrame: rs.fn(() => frame)});
        Object.assign(CatalogStore.Instance, {open: mockCatalogOpen(7)});
        (CatalogApiProcessing as any).processVizierTableData = rs.fn(() => {
            throw new Error("malformed VOTable");
        });
        const resources = new Map([["a", {table: {tableElement: {}, name: "t"}, coosys: {system: "ICRS"}} as any]]);
        rs.spyOn(service, "queryVizierSource").mockResolvedValue(resources);
        const source: WorkspaceCatalogQuerySource = {type: "vizier", center: {x: 1, y: 2}, system: CatalogSystemType.ICRS, radius: 1, radiusUnits: RadiusUnits.DEGREES, maxObjects: 100, table: "t"};

        await expect(service.loadVizierCatalogs(source, ["t"])).rejects.toThrow("malformed VOTable");
    });
});

describe("CatalogApiService source-driven loading", () => {
    const simbadSource: WorkspaceCatalogQuerySource = {type: "simbad", center: {x: 12.5, y: -30.25}, system: CatalogSystemType.ICRS, radius: 2, radiusUnits: RadiusUnits.ARCMINUTES, maxObjects: 500};
    const vizierSource: WorkspaceCatalogQuerySource = {type: "vizier", center: {x: 12.5, y: -30.25}, system: CatalogSystemType.FK5, radius: 2, radiusUnits: RadiusUnits.ARCMINUTES, maxObjects: 500, keywords: "gaia"};

    function configureSession() {
        const frame = {frameInfo: {fileId: 4}};
        const appStore = AppStore.Instance as any;
        Object.assign(appStore, {
            activeFrame: frame,
            getFrame: rs.fn((fileId: number) => (fileId === 4 ? frame : undefined)),
            dialogStore: {hideDialog: rs.fn()}
        });
        const catalogStore = CatalogStore.Instance as any;
        Object.assign(catalogStore, {open: mockCatalogOpen(7), catalogProfileStores: new Map()});
        rs.mocked(CatalogOnlineQueryProfileStore).mockClear();
        return {appStore, catalogStore, frame};
    }

    test("queries SIMBAD in ICRS degrees and pins the image selected at dispatch", async () => {
        const service = new CatalogApiService();
        const {appStore, catalogStore, frame} = configureSession();
        const getSimbadCatalog = rs.spyOn(service, "getSimbadCatalog").mockResolvedValue({status: 200, data: {metadata: [], data: [["source"]]}} as any);
        (CatalogApiProcessing as any).processSimbadMetaData = rs.fn(() => []);
        (CatalogApiProcessing as any).processSimbadData = rs.fn(() => new Map());

        const loading = service.loadSimbadCatalog(simbadSource);
        appStore.activeFrame = {frameInfo: {fileId: 8}};
        const result = await loading;

        expect(result).toEqual({dataSize: 1, fileId: 7});
        expect(getSimbadCatalog).toHaveBeenCalledWith(expect.stringContaining("CIRCLE('ICRS',12.5,-30.25,0.0333333)"), undefined);
        expect(catalogStore.open).toHaveBeenCalledWith(frame, expect.any(Function), {isShownInWidgets: true});
        expect(rs.mocked(CatalogOnlineQueryProfileStore)).toHaveBeenCalledWith(
            expect.objectContaining({fileId: 7, fileInfo: expect.objectContaining({name: "SIMBAD_ICRS_12.5_-30.25_2arcmin"}), query: simbadSource}),
            [],
            expect.any(Map),
            CatalogType.SIMBAD
        );
        expect(appStore.dialogStore.hideDialog).toHaveBeenCalled();
    });

    test("loads a catalog for a script without the catalog widgets or the dialog", async () => {
        const service = new CatalogApiService();
        const {appStore, catalogStore, frame} = configureSession();
        rs.spyOn(service, "getSimbadCatalog").mockResolvedValue({status: 200, data: {metadata: [], data: [["source"]]}} as any);
        (CatalogApiProcessing as any).processSimbadMetaData = rs.fn(() => []);
        (CatalogApiProcessing as any).processSimbadData = rs.fn(() => new Map());

        expect(await service.loadSimbadCatalog(simbadSource, 4, {isFromScript: true})).toEqual({dataSize: 1, fileId: 7});

        expect(catalogStore.open).toHaveBeenCalledWith(frame, expect.any(Function), {isShownInWidgets: false});
        expect(appStore.dialogStore.hideDialog).not.toHaveBeenCalled();
    });

    test("passes the signal of a script to its request, and keeps the shared token when the signal aborts", async () => {
        const service = new CatalogApiService();
        configureSession();
        const controller = new AbortController();
        controller.abort();
        const getSimbadCatalog = rs.spyOn(service, "getSimbadCatalog").mockRejectedValue(Object.assign(new Error("canceled"), {__CANCEL__: true}));
        const reset = rs.spyOn(CatalogApiService.Instance, "resetCancelTokenSource");

        await expect(service.loadSimbadCatalog(simbadSource, 4, {isFromScript: true, signal: controller.signal})).rejects.toThrow("canceled");

        expect(getSimbadCatalog).toHaveBeenCalledWith(expect.any(String), controller.signal);
        expect(reset).not.toHaveBeenCalled();
    });

    test("closes the VizieR catalogs of a script that opened before a table failed", async () => {
        const service = new CatalogApiService();
        const {catalogStore} = configureSession();
        let nextId = 9;
        catalogStore.open = rs.fn(async (_frame: unknown, load: (catalogFileId: number) => Promise<unknown>) => ((await load(nextId)) ? nextId++ : undefined));
        catalogStore.close = rs.fn();
        const resource = (name: string) => ({table: {name, tableElement: {name}}, coosys: {system: CatalogSystemType.ICRS}}) as any;
        rs.spyOn(service, "queryVizierSource").mockResolvedValue(
            new Map([
                ["a", resource("a")],
                ["b", resource("b")]
            ])
        );
        (CatalogApiProcessing as any).processVizierTableData = rs.fn((table: {name: string}) => {
            if (table.name === "b") {
                throw new Error("malformed VOTable");
            }
            return {headers: [], dataMap: new Map(), size: 1};
        });

        await expect(service.loadVizierCatalogs(vizierSource, ["a", "b"], 4, {isFromScript: true})).rejects.toThrow("malformed VOTable");

        expect(catalogStore.close.mock.calls).toEqual([[9]]);
    });

    test("resolves an object name to its ICRS position, and finds no position for an unknown name", async () => {
        const service = new CatalogApiService();
        const getSimbadCatalog = rs.spyOn(service, "getSimbadCatalog").mockResolvedValueOnce({status: 200, data: {metadata: [{name: "oid"}, {name: "ra"}, {name: "dec"}], data: [[1, 10.68, 41.27]]}} as any);
        getSimbadCatalog.mockResolvedValueOnce({status: 200, data: {metadata: [{name: "ra"}, {name: "dec"}], data: []}} as any);

        expect(await service.resolveSimbadObject("O'Brien")).toEqual({ra: 10.68, dec: 41.27});
        expect(getSimbadCatalog).toHaveBeenCalledWith(expect.stringContaining("WHERE id = 'O''Brien'"), undefined);
        expect(await service.resolveSimbadObject("nowhere")).toBeUndefined();
    });

    test("keeps VizieR query, name and target image fixed while the dialog changes", async () => {
        const service = new CatalogApiService();
        const {appStore, catalogStore, frame} = configureSession();
        catalogStore.open = mockCatalogOpen(9);
        const resource = {table: {name: "I/355/gaiadr3", tableElement: {}}, coosys: {system: CatalogSystemType.ICRS}} as any;
        let finishQuery!: (resources: Map<string, any>) => void;
        const query = rs.spyOn(service, "queryVizierSource").mockReturnValue(new Promise(resolve => (finishQuery = resolve)));
        (CatalogApiProcessing as any).processVizierTableData = rs.fn(() => ({headers: [], dataMap: new Map(), size: 1}));

        const loading = service.loadVizierCatalogs(vizierSource, ["I/355/gaiadr3"]);
        appStore.activeFrame = {frameInfo: {fileId: 8}};
        Object.assign(CatalogOnlineQueryConfigStore.Instance, {catalogDB: CatalogDatabase.SIMBAD, searchRadius: 99, radiusUnits: RadiusUnits.DEGREES});
        finishQuery(new Map([["I/355/gaiadr3", resource]]));
        const fileIds = await loading;

        expect(fileIds).toEqual([9]);
        expect(query).toHaveBeenCalledWith({x: "12.5", y: "-30.25"}, 2, RadiusUnits.ARCMINUTES, 500, ["I/355/gaiadr3"], undefined);
        expect(catalogStore.open).toHaveBeenCalledWith(frame, expect.any(Function), {isShownInWidgets: true});
        expect(rs.mocked(CatalogOnlineQueryProfileStore)).toHaveBeenCalledWith(
            expect.objectContaining({fileId: 9, fileInfo: expect.objectContaining({name: "VizieR_ICRS_I/355/gaiadr3_2arcmin"}), query: expect.objectContaining({center: vizierSource.center, radius: 2, table: "I/355/gaiadr3"})}),
            [],
            expect.any(Map),
            CatalogType.VIZIER
        );
    });

    test("does not query from an invalid saved source", async () => {
        const service = new CatalogApiService();
        const query = rs.spyOn(service, "queryVizierSource");

        await expect(service.loadVizierCatalogs({...vizierSource, center: {x: NaN, y: 1}}, ["I/355/gaiadr3"], 4)).resolves.toEqual([]);
        await expect(service.loadVizierCatalogs(vizierSource, [""], 4)).resolves.toEqual([]);
        await expect(service.loadSimbadCatalog({...simbadSource, center: {x: NaN, y: 1}}, 4)).resolves.toEqual({dataSize: 0});
        expect(query).not.toHaveBeenCalled();
    });

    test("opens no catalog when its SIMBAD query is canceled, and passes the cancellation on", async () => {
        const service = new CatalogApiService();
        const {appStore} = configureSession();
        rs.spyOn(service, "getSimbadCatalog").mockRejectedValue(Object.assign(new Error("query canceled"), {__CANCEL__: true}));

        await expect(service.loadSimbadCatalog(simbadSource)).rejects.toThrow("query canceled");
        expect(rs.mocked(CatalogOnlineQueryProfileStore)).not.toHaveBeenCalled();
        expect(appStore.dialogStore.hideDialog).not.toHaveBeenCalled();
    });
});
