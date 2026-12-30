import type {CSSProperties} from "react";
import {type Mock, rs} from "@rstest/core";
import {autorun, runInAction} from "mobx";

rs.mock("components/Shared", () => ({
    AppToaster: {show: rs.fn()},
    ClearableNumericInputComponent: rs.fn(),
    ErrorToast: rs.fn((message: string) => ({message})),
    SafeNumericInput: rs.fn(),
    ScrollShadow: rs.fn()
}));
rs.mock("services", () => ({CatalogApiService: {Instance: {benchmarkMirror: rs.fn(), getSimbadCatalog: rs.fn()}}}));

const {MOCK_CONFIG_STORE, MOCK_MIRROR_SITES, MOCK_ACTIVE_MIRRORS, MOCK_MIRROR_STORE} = rs.hoisted(() => {
    const configStore = {
        catalogDB: "SIMBAD",
        objectName: "M31",
        setCatalogDB: rs.fn(),
        setObjectQueryStatus: rs.fn(),
        isObjectSearchDisabled: false,
        convertToPixel: rs.fn(),
        updateCenterPixelCoord: rs.fn()
    };
    const mirrorSites: Partial<Record<CatalogDatabase, string[]>> = {};
    const activeMirrors: Partial<Record<CatalogDatabase, string>> = {};
    const mirrorStore = {
        getMirrorSites: rs.fn((database: CatalogDatabase) => mirrorSites[database] ?? []),
        getActiveMirror: rs.fn((database: CatalogDatabase) => activeMirrors[database]),
        isMirrorBlocked: rs.fn((_site: string) => false),
        isMirrorUserDisabled: rs.fn((_database: CatalogDatabase, _site: string) => false),
        isMirrorUnavailable: rs.fn(),
        setActiveMirror: rs.fn((database: CatalogDatabase, mirror: string) => {
            activeMirrors[database] = mirror;
        }),
        setEnabledMirrors: rs.fn((database: CatalogDatabase, mirrors: string[]) => {
            mirrorSites[database] = mirrors;
        }),
        toggleMirror: rs.fn(),
        resetMirrorSettings: rs.fn()
    };

    return {MOCK_CONFIG_STORE: configStore, MOCK_MIRROR_SITES: mirrorSites, MOCK_ACTIVE_MIRRORS: activeMirrors, MOCK_MIRROR_STORE: mirrorStore};
});

rs.mock("stores", () => ({
    AppStore: {Instance: {}},
    CatalogOnlineQueryConfigStore: {Instance: MOCK_CONFIG_STORE},
    CatalogOnlineQueryStore: {Instance: {resetResultSize: rs.fn()}},
    MirrorSiteStore: {Instance: MOCK_MIRROR_STORE}
}));
rs.mock("utilities", () => ({
    ...rs.requireActual<typeof SimbadObject>("../../../utilities/catalog/simbadObject"),
    NUMBER_FORMAT_LABEL: new Map(),
    clamp: rs.fn(),
    getFormattedWCSPoint: rs.fn(),
    getPixelValueFromWCS: rs.fn(),
    isWCSStringFormatValid: rs.fn()
}));

import {AppToaster, ErrorToast} from "components/Shared";
import {CatalogDatabase} from "enums";
import {CatalogApiService} from "services";
import {CatalogOnlineQueryStore} from "stores";

import type * as SimbadObject from "../../../utilities/catalog/simbadObject";

import {CatalogQueryComponent} from "./CatalogOnlineQueryComponent";

type MirrorBenchmark = {status: "idle" | "pending" | "ok" | "fail" | "disabled"; ms?: number};

interface TestableCatalogQueryComponent {
    isBenchmarking: boolean;
    mirrorBenchmarks: Map<string, MirrorBenchmark>;
    mirrorBenchmarkAbort?: {abort: () => void};
    mirrorBenchmarkDatabase?: CatalogDatabase;
    cancelMirrorBenchmark: (sortByBenchmark?: boolean) => void;
    getMirrorBenchmarkDisplay: (benchmark?: MirrorBenchmark, isBlocked?: boolean, isUserDisabled?: boolean) => {label: string; status: string; resultStyle?: CSSProperties};
    getMirrorSites: (database: CatalogDatabase) => string[];
    getMirrorBenchmarkKey: (database: CatalogDatabase, site: string) => string;
    handleDatabaseSelect: (database: CatalogDatabase) => void;
    handleObjectUpdate: () => void;
    objectSize: number | undefined;
    resultInfo: string | undefined;
    handleMirrorSelect: (database: CatalogDatabase, mirror: string) => void;
    handleMirrorToggle: (database: CatalogDatabase, mirror: string) => void;
    runMirrorBenchmark: () => Promise<void>;
}

describe("CatalogQueryComponent mirror benchmark cancellation", () => {
    beforeEach(() => {
        rs.clearAllMocks();
        MOCK_CONFIG_STORE.catalogDB = CatalogDatabase.SIMBAD;
        MOCK_MIRROR_SITES[CatalogDatabase.SIMBAD] = ["slow", "not-tested", "fast"];
        MOCK_MIRROR_SITES[CatalogDatabase.VIZIER] = ["vizier-default"];
        delete MOCK_ACTIVE_MIRRORS[CatalogDatabase.SIMBAD];
        delete MOCK_ACTIVE_MIRRORS[CatalogDatabase.VIZIER];
        MOCK_MIRROR_STORE.isMirrorBlocked.mockImplementation(() => false);
        MOCK_MIRROR_STORE.isMirrorUserDisabled.mockImplementation(() => false);
        MOCK_MIRROR_STORE.isMirrorUnavailable.mockImplementation((database: CatalogDatabase, site: string) => MOCK_MIRROR_STORE.isMirrorBlocked(site) || MOCK_MIRROR_STORE.isMirrorUserDisabled(database, site));
    });

    test("does not reorder mirrors when cancellation occurs after a database change", () => {
        const component = new CatalogQueryComponent({}) as unknown as TestableCatalogQueryComponent;
        const abort = rs.fn();
        runInAction(() => {
            component.isBenchmarking = true;
            component.mirrorBenchmarkAbort = {abort};
            component.mirrorBenchmarkDatabase = CatalogDatabase.SIMBAD;
            component.mirrorBenchmarks = new Map([
                [component.getMirrorBenchmarkKey(CatalogDatabase.SIMBAD, "slow"), {status: "ok", ms: 200}],
                [component.getMirrorBenchmarkKey(CatalogDatabase.SIMBAD, "not-tested"), {status: "pending"}],
                [component.getMirrorBenchmarkKey(CatalogDatabase.SIMBAD, "fast"), {status: "ok", ms: 50}]
            ]);
        });
        MOCK_CONFIG_STORE.catalogDB = CatalogDatabase.VIZIER;

        component.cancelMirrorBenchmark();

        expect(abort).toHaveBeenCalledTimes(1);
        expect(component.isBenchmarking).toBe(false);
        expect(MOCK_MIRROR_SITES[CatalogDatabase.SIMBAD]).toEqual(["slow", "not-tested", "fast"]);
        expect(MOCK_MIRROR_SITES[CatalogDatabase.VIZIER]).toEqual(["vizier-default"]);
        expect(component.mirrorBenchmarks.get(component.getMirrorBenchmarkKey(CatalogDatabase.SIMBAD, "not-tested"))).toEqual({status: "idle"});
    });

    test("sorts completed benchmark results when speed testing is canceled", () => {
        const component = new CatalogQueryComponent({}) as unknown as TestableCatalogQueryComponent;
        const abort = rs.fn();
        MOCK_MIRROR_SITES[CatalogDatabase.SIMBAD] = ["slow", "fast"];
        runInAction(() => {
            component.isBenchmarking = true;
            component.mirrorBenchmarkAbort = {abort};
            component.mirrorBenchmarkDatabase = CatalogDatabase.SIMBAD;
            component.mirrorBenchmarks = new Map([
                [component.getMirrorBenchmarkKey(CatalogDatabase.SIMBAD, "slow"), {status: "pending"}],
                [component.getMirrorBenchmarkKey(CatalogDatabase.SIMBAD, "fast"), {status: "ok", ms: 50}]
            ]);
        });

        component.cancelMirrorBenchmark(true);

        expect(MOCK_MIRROR_STORE.setEnabledMirrors).toHaveBeenCalledWith(CatalogDatabase.SIMBAD, ["fast", "slow"]);
        expect(component.mirrorBenchmarks.get(component.getMirrorBenchmarkKey(CatalogDatabase.SIMBAD, "slow"))).toEqual({status: "idle"});
    });

    test("ignores database changes while a mirror benchmark is running", () => {
        const component = new CatalogQueryComponent({}) as unknown as TestableCatalogQueryComponent;
        runInAction(() => {
            component.isBenchmarking = true;
        });

        component.handleDatabaseSelect(CatalogDatabase.VIZIER);
        expect(MOCK_CONFIG_STORE.setCatalogDB).not.toHaveBeenCalled();

        runInAction(() => {
            component.isBenchmarking = false;
        });
        component.handleDatabaseSelect(CatalogDatabase.VIZIER);
        expect(MOCK_CONFIG_STORE.setCatalogDB).toHaveBeenCalledWith(CatalogDatabase.VIZIER);
    });
});

describe("CatalogQueryComponent MobX actions", () => {
    beforeEach(() => {
        rs.clearAllMocks();
        MOCK_CONFIG_STORE.catalogDB = CatalogDatabase.SIMBAD;
        MOCK_MIRROR_SITES[CatalogDatabase.SIMBAD] = ["slow", "fast"];
        MOCK_MIRROR_SITES[CatalogDatabase.VIZIER] = [];
        delete MOCK_ACTIVE_MIRRORS[CatalogDatabase.SIMBAD];
        delete MOCK_ACTIVE_MIRRORS[CatalogDatabase.VIZIER];
        MOCK_MIRROR_STORE.isMirrorBlocked.mockImplementation(() => false);
        MOCK_MIRROR_STORE.isMirrorUserDisabled.mockImplementation(() => false);
        MOCK_MIRROR_STORE.isMirrorUnavailable.mockImplementation((database: CatalogDatabase, site: string) => MOCK_MIRROR_STORE.isMirrorBlocked(site) || MOCK_MIRROR_STORE.isMirrorUserDisabled(database, site));
    });

    test("updates benchmark observables inside actions and sorts mirrors by response time", async () => {
        const component = new CatalogQueryComponent({}) as unknown as TestableCatalogQueryComponent;
        const consoleWarn = rs.spyOn(console, "warn").mockImplementation();
        const dispose = autorun(() => {
            void component.isBenchmarking;
            Array.from(component.mirrorBenchmarks.values());
        });
        (CatalogApiService.Instance.benchmarkMirror as Mock).mockImplementation((_database, site) => Promise.resolve(site === "fast" ? 50 : 200));

        try {
            await component.runMirrorBenchmark();

            expect(component.isBenchmarking).toBe(false);
            expect(component.mirrorBenchmarks.get(component.getMirrorBenchmarkKey(CatalogDatabase.SIMBAD, "fast"))).toEqual({status: "ok", ms: 50});
            expect(component.mirrorBenchmarks.get(component.getMirrorBenchmarkKey(CatalogDatabase.SIMBAD, "slow"))).toEqual({status: "ok", ms: 200});
            expect(MOCK_MIRROR_STORE.setEnabledMirrors).toHaveBeenCalledWith(CatalogDatabase.SIMBAD, ["fast", "slow"]);
            expect(MOCK_MIRROR_SITES[CatalogDatabase.SIMBAD]).toEqual(["fast", "slow"]);
            expect(consoleWarn).not.toHaveBeenCalled();
        } finally {
            dispose();
            consoleWarn.mockRestore();
        }
    });

    test("selects a mirror without changing the order", () => {
        const component = new CatalogQueryComponent({}) as unknown as TestableCatalogQueryComponent;

        component.handleMirrorSelect(CatalogDatabase.SIMBAD, "fast");

        expect(MOCK_MIRROR_STORE.setActiveMirror).toHaveBeenCalledWith(CatalogDatabase.SIMBAD, "fast");
        expect(MOCK_MIRROR_STORE.setEnabledMirrors).not.toHaveBeenCalled();
        expect(MOCK_MIRROR_SITES[CatalogDatabase.SIMBAD]).toEqual(["slow", "fast"]);
    });

    test("keeps disabled mirrors at the bottom in alphabetical order", () => {
        const component = new CatalogQueryComponent({}) as unknown as TestableCatalogQueryComponent;
        MOCK_MIRROR_SITES[CatalogDatabase.SIMBAD] = ["fast", "https://zulu.example/", "https://alpha.example/"];
        MOCK_MIRROR_STORE.isMirrorUserDisabled.mockImplementation((_database: CatalogDatabase, site: string) => site !== "fast");

        expect(component.getMirrorSites(CatalogDatabase.SIMBAD)).toEqual(["fast", "https://alpha.example/", "https://zulu.example/"]);
    });

    test("shows an idle result after a previously disabled mirror is enabled", () => {
        const component = new CatalogQueryComponent({}) as unknown as TestableCatalogQueryComponent;

        expect(component.getMirrorBenchmarkDisplay({status: "disabled"}, false, false)).toEqual({label: "—", status: "idle"});
        expect(component.getMirrorBenchmarkDisplay({status: "disabled"}, false, true)).toEqual({label: "Disabled", status: "disabled"});
    });

    test("does not benchmark HTTP mirrors on secure pages", async () => {
        const component = new CatalogQueryComponent({}) as unknown as TestableCatalogQueryComponent;
        MOCK_MIRROR_SITES[CatalogDatabase.SIMBAD] = ["http://legacy.example/", "https://secure.example/"];
        MOCK_MIRROR_STORE.isMirrorBlocked.mockImplementation((site: string) => site.startsWith("http://"));
        (CatalogApiService.Instance.benchmarkMirror as Mock).mockResolvedValue(50);

        await component.runMirrorBenchmark();

        expect(CatalogApiService.Instance.benchmarkMirror).toHaveBeenCalledTimes(1);
        expect(CatalogApiService.Instance.benchmarkMirror).toHaveBeenCalledWith(CatalogDatabase.SIMBAD, "https://secure.example/", 10000, expect.anything());
        expect(component.mirrorBenchmarks.get(component.getMirrorBenchmarkKey(CatalogDatabase.SIMBAD, "http://legacy.example/"))).toEqual({status: "disabled"});
    });

    test("delegates mirror toggling to the mirror store", () => {
        const component = new CatalogQueryComponent({}) as unknown as TestableCatalogQueryComponent;
        MOCK_MIRROR_STORE.isMirrorBlocked.mockImplementation((site: string) => site.startsWith("http://"));
        MOCK_MIRROR_SITES[CatalogDatabase.SIMBAD] = ["https://secure.example/", "https://backup.example/", "http://legacy.example/"];

        component.handleMirrorToggle(CatalogDatabase.SIMBAD, "https://secure.example/");
        expect(MOCK_MIRROR_STORE.toggleMirror).toHaveBeenCalledWith(CatalogDatabase.SIMBAD, "https://secure.example/");
    });

    test("does not persist mirror toggle state from the component", () => {
        const component = new CatalogQueryComponent({}) as unknown as TestableCatalogQueryComponent;
        MOCK_MIRROR_SITES[CatalogDatabase.SIMBAD] = ["fast", "disabled", "backup"];
        MOCK_MIRROR_STORE.isMirrorUserDisabled.mockImplementation((_database: CatalogDatabase, site: string) => site === "disabled");

        component.handleMirrorToggle(CatalogDatabase.SIMBAD, "disabled");

        expect(MOCK_MIRROR_STORE.toggleMirror).toHaveBeenCalledWith(CatalogDatabase.SIMBAD, "disabled");
        expect(MOCK_MIRROR_STORE.setEnabledMirrors).not.toHaveBeenCalled();
    });
});

describe("CatalogQueryComponent object resolution error", () => {
    test("shows the actionable mirror error in a toast", async () => {
        const error = new Error("Request to mirror active.example failed. Select another mirror site and retry.");
        (CatalogApiService.Instance.getSimbadCatalog as Mock).mockRejectedValueOnce(error);
        const component = new CatalogQueryComponent({}) as unknown as TestableCatalogQueryComponent;

        component.handleObjectUpdate();
        await new Promise(resolve => setTimeout(resolve, 0));

        expect(ErrorToast).toHaveBeenCalledWith(error.message);
        expect(AppToaster.show).toHaveBeenCalledWith({message: error.message});
        expect(MOCK_CONFIG_STORE.setObjectQueryStatus).toHaveBeenNthCalledWith(1, true);
        expect(MOCK_CONFIG_STORE.setObjectQueryStatus).toHaveBeenNthCalledWith(2, false);
    });
});

describe("CatalogQueryComponent result size", () => {
    test("clears the last query's result size when it is mounted, not when it is constructed", () => {
        const resetResultSize = CatalogOnlineQueryStore.Instance.resetResultSize as unknown as Mock;
        resetResultSize.mockClear();

        const component = new CatalogQueryComponent({});
        expect(resetResultSize).not.toHaveBeenCalled();

        component.componentDidMount();
        expect(resetResultSize).toHaveBeenCalledTimes(1);
    });
});

describe("CatalogQueryComponent object resolution", () => {
    // SIMBAD gives the matched object as a row, with its position in the "ra" and "dec" columns
    const simbadResponse = {status: 200, data: {metadata: [{name: "main_id"}, {name: "ra"}, {name: "dec"}], data: [["M 31", 10.68, 41.27]]}};

    beforeEach(() => {
        rs.clearAllMocks();
        MOCK_CONFIG_STORE.objectName = "M31";
        MOCK_CONFIG_STORE.isObjectSearchDisabled = false;
    });

    test("keeps the search center and reports a failure when the object is outside the image projection", async () => {
        (CatalogApiService.Instance.getSimbadCatalog as Mock).mockResolvedValueOnce(simbadResponse);
        MOCK_CONFIG_STORE.convertToPixel.mockReturnValueOnce(null);
        const component = new CatalogQueryComponent({}) as unknown as TestableCatalogQueryComponent;

        component.handleObjectUpdate();
        await new Promise(resolve => setTimeout(resolve, 0));

        expect(MOCK_CONFIG_STORE.convertToPixel).toHaveBeenCalledWith({x: 10.68, y: 41.27});
        expect(MOCK_CONFIG_STORE.updateCenterPixelCoord).not.toHaveBeenCalled();
        expect(component.objectSize).not.toBe(1);
        expect(component.resultInfo).toBe("M31 is outside the image projection. The center coordinates are not changed.");
    });

    test("updates the search center when the object is inside the image projection", async () => {
        (CatalogApiService.Instance.getSimbadCatalog as Mock).mockResolvedValueOnce(simbadResponse);
        MOCK_CONFIG_STORE.convertToPixel.mockReturnValueOnce({x: 1, y: 2});
        const component = new CatalogQueryComponent({}) as unknown as TestableCatalogQueryComponent;

        component.handleObjectUpdate();
        await new Promise(resolve => setTimeout(resolve, 0));

        expect(MOCK_CONFIG_STORE.updateCenterPixelCoord).toHaveBeenCalledWith({x: 1, y: 2});
        expect(component.objectSize).toBe(1);
        expect(component.resultInfo).toBe("Updated Center Coordinates according M31");
    });

    test("clears the failure of an earlier lookup when a new lookup updates the center", async () => {
        (CatalogApiService.Instance.getSimbadCatalog as Mock).mockResolvedValueOnce(simbadResponse).mockResolvedValueOnce(simbadResponse);
        MOCK_CONFIG_STORE.convertToPixel.mockReturnValueOnce(null).mockReturnValueOnce({x: 1, y: 2});
        const component = new CatalogQueryComponent({}) as unknown as TestableCatalogQueryComponent;

        component.handleObjectUpdate();
        await new Promise(resolve => setTimeout(resolve, 0));
        component.handleObjectUpdate();
        await new Promise(resolve => setTimeout(resolve, 0));

        expect(component.resultInfo).toBe("Updated Center Coordinates according M31");
    });

    test("drops the failure when the object name is cleared, as when the center is reset", async () => {
        (CatalogApiService.Instance.getSimbadCatalog as Mock).mockResolvedValueOnce(simbadResponse);
        MOCK_CONFIG_STORE.convertToPixel.mockReturnValueOnce(null);
        const component = new CatalogQueryComponent({}) as unknown as TestableCatalogQueryComponent;

        component.handleObjectUpdate();
        await new Promise(resolve => setTimeout(resolve, 0));
        expect(component.resultInfo).toBe("M31 is outside the image projection. The center coordinates are not changed.");
        MOCK_CONFIG_STORE.objectName = "";
        MOCK_CONFIG_STORE.isObjectSearchDisabled = true;

        expect(component.resultInfo).toBeUndefined();
    });

    test("shows the failure even after an earlier catalog query found sources", async () => {
        (CatalogApiService.Instance.getSimbadCatalog as Mock).mockResolvedValueOnce(simbadResponse);
        MOCK_CONFIG_STORE.convertToPixel.mockReturnValueOnce(null);
        // The lookup clears the result size of the earlier query through the store
        const queryStore = CatalogOnlineQueryStore.Instance as unknown as {resultSize?: number; resetResultSize: Mock};
        queryStore.resultSize = 15;
        queryStore.resetResultSize.mockImplementationOnce(() => delete queryStore.resultSize);
        try {
            const component = new CatalogQueryComponent({}) as unknown as TestableCatalogQueryComponent;

            component.handleObjectUpdate();
            await new Promise(resolve => setTimeout(resolve, 0));

            expect(component.resultInfo).toBe("M31 is outside the image projection. The center coordinates are not changed.");
        } finally {
            delete queryStore.resultSize;
        }
    });

    test.each([
        ["not found", {status: 200, data: {metadata: [], data: []}}, undefined],
        ["found", simbadResponse, {x: 1, y: 2}]
    ])("drops the result of a lookup whose object was %s when the object name is cleared", async (_description, response, pixel) => {
        (CatalogApiService.Instance.getSimbadCatalog as Mock).mockResolvedValueOnce(response);
        if (pixel) {
            MOCK_CONFIG_STORE.convertToPixel.mockReturnValueOnce(pixel);
        }
        const component = new CatalogQueryComponent({}) as unknown as TestableCatalogQueryComponent;

        component.handleObjectUpdate();
        await new Promise(resolve => setTimeout(resolve, 0));
        expect(component.resultInfo).toBeDefined();
        MOCK_CONFIG_STORE.objectName = "";
        MOCK_CONFIG_STORE.isObjectSearchDisabled = true;

        expect(component.resultInfo).toBeUndefined();
    });
});
