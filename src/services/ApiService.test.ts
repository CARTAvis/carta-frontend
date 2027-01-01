import {rs} from "@rstest/core";

import {REGULAR_LAYOUT} from "models/Layout/RegularLayout.fixture";
import {NewerWorkspaceError, UserDataExistsError, UserDataWriteError, WORKSPACE_VERSION, WorkspaceExistsError} from "models/Workspace";
import {AppStore} from "stores";

import {ApiService, type RuntimeConfig} from "./ApiService";

describe("ApiService.getWorkspace from the browser storage", () => {
    const apiService = AppStore.Instance.apiService;

    function store(workspace: object) {
        localStorage.setItem("savedWorkspaces", JSON.stringify({saved: workspace}));
    }

    beforeEach(() => {
        ApiService.runtimeConfig = {};
        rs.spyOn(console, "error").mockImplementation(rs.fn());
    });

    afterEach(() => {
        localStorage.removeItem("savedWorkspaces");
        rs.restoreAllMocks();
    });

    test("returns a valid workspace that a newer version of CARTA saved", async () => {
        store({workspaceVersion: WORKSPACE_VERSION + 1, frontendVersion: "6.2.0", files: []});
        await expect(apiService.getWorkspace("saved")).resolves.toMatchObject({workspaceVersion: WORKSPACE_VERSION + 1});
    });

    test.each([
        [1, {id: 0, directory: "data", filename: "image.fits"}],
        [2, {id: 0, source: {type: "file", directory: "data", filename: "image.fits"}}]
    ])("reads and lists a workspace of version %i, but does not save it with that version", async (workspaceVersion, file) => {
        const stored = {workspaceVersion, frontendVersion: "6.0.0", files: [file]};
        store(stored);

        await expect(apiService.getWorkspace("saved")).resolves.toMatchObject({workspaceVersion, files: [{source: {type: "file", directory: "data", filename: "image.fits"}}]});
        await expect(apiService.getWorkspaceList()).resolves.toEqual([expect.objectContaining({name: "saved"})]);
        await expect(apiService.setWorkspace("again", stored as any)).rejects.toThrow("A workspace cannot have this value: workspaceVersion");
    });

    test("replaces a workspace of the browser only when it may", async () => {
        const workspace = (name: string) => ({workspaceVersion: WORKSPACE_VERSION, frontendVersion: "7.0.0", files: [], description: name}) as any;
        await apiService.setWorkspace("mine", workspace("first"));
        await expect(apiService.setWorkspace("mine", workspace("second"))).rejects.toEqual(new WorkspaceExistsError("mine"));
        await expect(apiService.getWorkspace("mine")).resolves.toMatchObject({description: "first"});
        await apiService.setWorkspace("mine", workspace("second"), true);
        await expect(apiService.getWorkspace("mine")).resolves.toMatchObject({description: "second"});
    });

    test("throws for a workspace that is not valid when a newer version of CARTA saved it", async () => {
        store({workspaceVersion: WORKSPACE_VERSION + 1, frontendVersion: "6.2.0", files: "not a list"});
        await expect(apiService.getWorkspace("saved")).rejects.toEqual(new NewerWorkspaceError(WORKSPACE_VERSION + 1));
    });

    test("returns undefined for a workspace of this version that is not valid, or one that is not stored", async () => {
        store({workspaceVersion: WORKSPACE_VERSION, frontendVersion: "6.2.0", files: "not a list"});
        await expect(apiService.getWorkspace("saved")).resolves.toBeUndefined();
        await expect(apiService.getWorkspace("missing")).resolves.toBeUndefined();
    });

    test("lists a workspace that is not valid only when a newer version of CARTA saved it", async () => {
        localStorage.setItem(
            "savedWorkspaces",
            JSON.stringify({
                newer: {workspaceVersion: WORKSPACE_VERSION + 1, frontendVersion: "6.2.0", files: "not a list", date: 1700000000},
                broken: {workspaceVersion: WORKSPACE_VERSION, frontendVersion: "6.2.0", files: "not a list"}
            })
        );
        await expect(apiService.getWorkspaceList()).resolves.toEqual([{name: "newer", date: 1700000000}]);
    });
});

describe("ApiService.isUserDataOnServer and isUserDataReadOnly", () => {
    afterEach(() => {
        ApiService.runtimeConfig = {};
        localStorage.removeItem("savedLayouts");
        rs.restoreAllMocks();
    });

    test.each([
        [{}, false, false],
        // A config written by hand for an earlier version has no database. Its server stores user data, as before.
        [{apiAddress: "/api"}, true, false],
        [{apiAddress: "/api", database: "none"}, false, false],
        [{apiAddress: "/api", database: "readOnly"}, true, true],
        [{apiAddress: "/api", database: "readWrite"}, true, false],
        [{database: "readWrite"}, false, false],
        // A value that the frontend does not know counts as no database.
        [{apiAddress: "/api", database: "readonly"}, false, false]
    ] as unknown as [RuntimeConfig, boolean, boolean][])("for the runtime config %p are %p and %p", (runtimeConfig, isOnServer, isReadOnly) => {
        ApiService.runtimeConfig = runtimeConfig;
        expect(ApiService.isUserDataOnServer).toBe(isOnServer);
        expect(ApiService.isUserDataReadOnly).toBe(isReadOnly);
    });

    test("keeps layouts in the browser storage when the server has no database", async () => {
        const apiService = AppStore.Instance.apiService;
        const get = rs.spyOn((apiService as any).axiosInstance, "get");
        ApiService.runtimeConfig = {apiAddress: "/api", database: "none"};
        localStorage.setItem("savedLayouts", JSON.stringify({}));

        await expect(apiService.getLayouts()).resolves.toEqual({});
        expect(get).not.toHaveBeenCalled();
    });
});

describe("ApiService without a login", () => {
    const address = window.location.href;

    afterEach(() => {
        ApiService.runtimeConfig = {};
        window.history.replaceState(null, "", address);
        rs.restoreAllMocks();
    });

    test("sends the address of the image to the dashboard, which can read it back (issue #1862)", () => {
        const search = "?file=/data/1010~1060MHz/1644503471_sdp_l0.1010~1060MHz.LMCORC_im_3.image.tt0";
        expect(btoa(search)).toContain("+");
        window.history.replaceState(null, "", search);
        ApiService.runtimeConfig = {dashboardAddress: "https://carta.example.org/dashboard"};
        const open = rs.spyOn(window, "open").mockReturnValue(null);

        (AppStore.Instance.apiService as unknown as {handleAuthLost: () => void}).handleAuthLost();

        // The dashboard of carta-controller reads the address in this way.
        const dashboardUrl = new URL(open.mock.calls[0][0] as string);
        expect(atob(dashboardUrl.searchParams.get("redirectParams") ?? "")).toBe(search);
    });
});

describe("ApiService saves of layouts and snippets that the server refuses", () => {
    const httpError = (status: number, data: unknown = "") => Object.assign(new Error(`Request failed with status code ${status}`), {isAxiosError: true, response: {status, data}});
    const snippet = {snippetVersion: 1, frontendVersion: "6.1.0", code: ""};

    beforeEach(() => {
        ApiService.runtimeConfig = {apiAddress: "/api", database: "readWrite"};
    });

    afterEach(() => {
        ApiService.runtimeConfig = {};
        rs.restoreAllMocks();
    });

    test.each([
        ["layout", () => AppStore.Instance.apiService.setLayout("mine", REGULAR_LAYOUT)],
        ["snippet", () => AppStore.Instance.apiService.setSnippet("mine", snippet)]
    ])("passes on the message of the server for a %s", async (_item, save) => {
        rs.spyOn((AppStore.Instance.apiService as any).axiosInstance, "put").mockRejectedValue(httpError(403, {status: "error", message: "You can store at most 10 layouts."}));
        const result = save();
        await expect(result).rejects.toBeInstanceOf(UserDataWriteError);
        await expect(result).rejects.toThrow("The server refused it: You can store at most 10 layouts.");
    });

    test.each([
        ["layout", () => AppStore.Instance.apiService.setLayout("mine", REGULAR_LAYOUT)],
        ["snippet", () => AppStore.Instance.apiService.setSnippet("mine", snippet)]
    ])("says that a %s is too large for the server", async (item, save) => {
        rs.spyOn((AppStore.Instance.apiService as any).axiosInstance, "put").mockRejectedValue(httpError(413));
        await expect(save()).rejects.toThrow(`The ${item} is too large for the server.`);
    });

    test.each([
        ["layout", (canOverwrite?: boolean) => AppStore.Instance.apiService.setLayout("mine", REGULAR_LAYOUT, canOverwrite)],
        ["snippet", (canOverwrite?: boolean) => AppStore.Instance.apiService.setSnippet("mine", snippet, canOverwrite)]
    ])("replace no %s without being told to, on the server and in the browser", async (item, save) => {
        const put = rs.spyOn((AppStore.Instance.apiService as any).axiosInstance, "put").mockRejectedValue(httpError(409, {message: "There is one with the name Mine already."}));
        await expect(save()).rejects.toThrow("There is one with the name Mine already.");
        expect(put.mock.calls[0]).toEqual([`/api/database/${item}`, expect.objectContaining({[`${item}Name`]: "mine", overwrite: false})]);
        put.mockResolvedValue({data: {success: true}});
        expect(await save(true)).toBe(true);
        // The server replaces "Mine" on a disk that takes both for the same name only with this.
        expect(put.mock.lastCall?.[1]).toHaveProperty("overwrite", true);

        ApiService.runtimeConfig = {};
        const key = item === "layout" ? "savedLayouts" : "savedSnippets";
        try {
            expect(await save()).toBe(true);
            await expect(save()).rejects.toBeInstanceOf(UserDataExistsError);
            expect(await save(true)).toBe(true);
        } finally {
            localStorage.removeItem(key);
        }
    });
});

describe("ApiService reads of broken user data", () => {
    afterEach(() => {
        localStorage.clear();
        rs.restoreAllMocks();
    });

    test("starts with the default preferences when those in the browser cannot be read, and keeps a copy", async () => {
        ApiService.runtimeConfig = {};
        rs.spyOn(console, "error").mockImplementation(rs.fn());
        localStorage.setItem("preferences", "{broken");
        expect(await AppStore.Instance.apiService.getPreferences()).toEqual({});
        expect(AppStore.Instance.alertStore.alertText).toContain("preferences.bak");
        AppStore.Instance.alertStore.dismissAlert();
        expect([localStorage.getItem("preferences"), localStorage.getItem("preferences.bak")]).toEqual([null, "{broken"]);
    });

    test("does not read a workspace with a negative version", () => {
        rs.spyOn(console, "error").mockImplementation(rs.fn());
        const workspace = {workspaceVersion: 2, frontendVersion: "6.0.0", files: []};
        expect(ApiService.readWorkspace(workspace)).toBeDefined();
        expect(ApiService.readWorkspace({...workspace, workspaceVersion: -1})).toBeUndefined();
    });
});

describe("ApiService reads of a workspace from the server", () => {
    const apiService = AppStore.Instance.apiService;

    beforeEach(() => {
        ApiService.runtimeConfig = {apiAddress: "/api", database: "readWrite"};
        rs.spyOn(console, "error").mockImplementation(rs.fn());
    });

    afterEach(() => {
        ApiService.runtimeConfig = {};
        rs.restoreAllMocks();
    });

    test("encode the name and the key in the path", async () => {
        const get = rs.spyOn((apiService as any).axiosInstance, "get").mockResolvedValue({data: {success: false}});

        await apiService.getWorkspace("survey#2");
        await apiService.getWorkspace("a/b?c", true);
        await apiService.getStoredWorkspace("survey#2");

        expect(get.mock.calls.map(call => call[0])).toEqual(["/api/database/workspace/survey%232", "/api/database/workspace/key/a%2Fb%3Fc", "/api/database/workspace/survey%232"]);
    });

    test("refuse a stored workspace that the server returns under another name", async () => {
        const workspace = {workspaceVersion: WORKSPACE_VERSION, name: "survey"};
        rs.spyOn((apiService as any).axiosInstance, "get").mockResolvedValue({data: {success: true, workspace}});

        await expect(apiService.getStoredWorkspace("survey#2")).resolves.toBeUndefined();
        await expect(apiService.getStoredWorkspace("survey")).resolves.toEqual(workspace);
    });
});
