import {rs} from "@rstest/core";

import {NewerWorkspaceError, WORKSPACE_VERSION} from "models/Workspace";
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
        [{apiAddress: "/api"}, false, false],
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
