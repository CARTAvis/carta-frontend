import Ajv from "ajv";
import axios, {type AxiosInstance} from "axios";
import {action, computed, makeObservable, observable} from "mobx";
import tinycolor from "tinycolor2";

import {AppToaster} from "components/Shared";
import {ConvertToGB, FrameScaling, LegacyASTColor, PreferenceKeys} from "enums";
import {
    InvalidWorkspaceError,
    LayoutConfig,
    NewerWorkspaceError,
    newerWorkspaceVersion,
    type Snippet,
    UserDataExistsError,
    UserDataWriteError,
    type Workspace,
    WORKSPACE_VERSION,
    WorkspaceConfig,
    WorkspaceExistsError,
    type WorkspaceListItem,
    WorkspaceWriteError
} from "models";
import {AppStore} from "stores";
import {sanitizeScalingParameter} from "utilities/scaling/scaling";
import {describeSchemaError, leaveOutInvalid, type LeftOutValue} from "utilities/schema/leaveOutInvalid";

/* eslint-disable @typescript-eslint/naming-convention */
const preferencesSchema = require("carta-schemas/preferences_schema_2.json");
const snippetSchema = require("carta-schemas/snippet_schema_1.json");
const workspaceSchema = require("carta-schemas/workspace_schema_100.json");
/* eslint-enable @typescript-eslint/naming-convention */

export interface RuntimeConfig {
    dashboardAddress?: string;
    apiAddress?: string;
    tokenRefreshAddress?: string;
    logoutAddress?: string;
    /**
     * Whether the server stores preferences, layouts, snippets and workspaces, and whether it accepts changes to them.
     * A backend or a controller made before this field, or a config written by hand, has `apiAddress` without it. The
     * frontend then sends changes, and the server decides. A server that refuses them with a status of 400 while the
     * backend is in read-only mode is reported as read-only.
     */
    database?: "none" | "readOnly" | "readWrite";
}

export class ApiService {
    private static staticInstance: ApiService;

    public static get Instance() {
        if (!ApiService.staticInstance) {
            ApiService.staticInstance = new ApiService();
        }
        return ApiService.staticInstance;
    }

    public static runtimeConfig: RuntimeConfig = {};

    /**
     * Whether user data goes to the server. Otherwise the frontend keeps it in the browser's local storage. A missing
     * `database` counts as readWrite when there is an `apiAddress`. An unknown `database` counts as none.
     */
    public static get isUserDataOnServer(): boolean {
        const database = ApiService.runtimeConfig.database;
        return !!ApiService.runtimeConfig.apiAddress && (database === undefined || database === "readOnly" || database === "readWrite");
    }

    /** Whether the server stores user data but does not accept changes to it. The browser's local storage always accepts them. */
    public static get isUserDataReadOnly(): boolean {
        return ApiService.isUserDataOnServer && ApiService.runtimeConfig.database === "readOnly";
    }

    /**
     * Whether a refused change to a workspace is explained by read-only mode: the server says it does not accept
     * changes, or it does not say and the backend is in read-only mode.
     */
    private static get isWorkspaceRefusalReadOnly(): boolean {
        if (ApiService.runtimeConfig.database === undefined) {
            return ApiService.isUserDataOnServer && (AppStore.Instance?.isReadOnly ?? false);
        }
        return ApiService.isUserDataReadOnly;
    }

    public static setRuntimeConfig(data: any) {
        console.log("Setting runtime config");
        if (typeof data === "object") {
            if (typeof data.apiAddress === "string") {
                // Grab the port from the socketUrl argument if it exists
                const url = new URL(window.location.href);
                const socketUrl = url.searchParams.get("socketUrl");
                const socketRegex = /^wss?:\/\/.*:(\d+)/;
                const socketPort = socketUrl?.match(socketRegex)?.[1] ?? "";
                data.apiAddress = data.apiAddress.replace("{port}", socketPort);
            }
            ApiService.runtimeConfig = data as RuntimeConfig;
        } else {
            ApiService.runtimeConfig = {};
        }
    }

    private static preferenceValidator = new Ajv({strictTypes: false, allErrors: true}).compile(preferencesSchema);
    private static snippetValidator = new Ajv({strictTypes: false, allErrors: true}).compile<Snippet>(snippetSchema);
    private static workspaceValidator = new Ajv({strictTypes: false, allErrors: true}).compile<Workspace>(workspaceSchema);

    @observable private _accessToken: string | undefined = "";
    @observable private _tokenLifetime: number = 0;
    private _tokenExpiryHandler: ReturnType<typeof setTimeout> | undefined;
    private axiosInstance: AxiosInstance;

    @action setToken = (tokenString: string, tokenLifetime: number = Number.MAX_VALUE) => {
        if (isFinite(tokenLifetime) && tokenLifetime > 0) {
            // Store tokens from URL parameters as session cookie
            if (tokenLifetime === Number.MAX_VALUE) {
                document.cookie = `carta-auth-token=${tokenString}`;
            } else {
                console.debug(`Token updated and valid for ${tokenLifetime.toFixed()} seconds`);
            }
            this._accessToken = tokenString;
            this.axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${tokenString}`;
            this._tokenLifetime = tokenLifetime;
            return true;
        }
        this.clearToken();
        return false;
    };

    get accessToken() {
        return this._accessToken;
    }

    get tokenLifetime() {
        return this._tokenLifetime;
    }

    @action private clearToken = () => {
        this._accessToken = undefined;
        this._tokenLifetime = -1;
        delete this.axiosInstance.defaults.headers.common["Authorization"];
    };

    @computed get authenticated() {
        return this._accessToken && this._tokenLifetime > 0;
    }

    constructor() {
        makeObservable(this);
        this.axiosInstance = axios.create();
        if (localStorage.getItem("authenticationType") || ApiService.runtimeConfig.tokenRefreshAddress) {
            this.onTokenExpired();
        } else {
            this._accessToken = "no_auth_configured";
            this._tokenLifetime = Number.MAX_VALUE;
        }
    }

    private onTokenExpired = async () => {
        clearTimeout(this._tokenExpiryHandler);
        this._tokenExpiryHandler = undefined;
        const didTokenRefresh = await this.refreshAccessToken();
        if (didTokenRefresh) {
            console.debug("Authenticated");
            const dt = this.tokenLifetime;
            // Queue up an access token refresh 10 seconds before the current one expires
            this._tokenExpiryHandler = setTimeout(this.onTokenExpired, (dt - 10) * 1000);
        } else {
            this.handleAuthLost();
        }
    };

    public dispose = () => {
        clearTimeout(this._tokenExpiryHandler);
        this._tokenExpiryHandler = undefined;
    };

    private handleAuthLost = () => {
        this.dispose();
        if (ApiService.runtimeConfig.dashboardAddress) {
            this.clearToken();
            // A "+" of base64 in an address is read as a space.
            const redirectParams = encodeURIComponent(btoa(window.location.search));
            window.open(`${ApiService.runtimeConfig.dashboardAddress}?redirectParams=${redirectParams}`, "_self");
        } else {
            this.clearToken();
            AppToaster.show({icon: "warning-sign", message: "Could not authenticate with server", intent: "danger", timeout: 3000});
        }
    };

    private refreshAccessToken = async () => {
        if (ApiService.runtimeConfig.tokenRefreshAddress) {
            try {
                const response = await this.axiosInstance.post(ApiService.runtimeConfig.tokenRefreshAddress);
                if (response?.data?.access_token) {
                    // If access token does not expire, set lifetime to maximum
                    this.setToken(response.data.access_token, response.data.expires_in || Number.MAX_VALUE);
                    return true;
                } else {
                    this.clearToken();
                    return false;
                }
            } catch (err) {
                this.clearToken();
                console.error(err);
                return false;
            }
        } else {
            return false;
        }
    };

    /** The user signs out in this page. */
    isLoggingOut: boolean = false;

    public logout = async () => {
        this.isLoggingOut = true;
        this.dispose();
        // An existing login session will be assumed to exists if this is found in local storage
        localStorage.removeItem("authenticationType");
        window.open(ApiService.runtimeConfig.logoutAddress, "_self");
    };

    public stopServer = async () => {
        if (ApiService.runtimeConfig.apiAddress) {
            try {
                const url = `${ApiService.runtimeConfig.apiAddress}/server/stop`;
                await this.axiosInstance.post(url);
            } catch (err) {
                AppToaster.show({icon: "warning-sign", message: "Could not stop CARTA server", intent: "danger", timeout: 3000});
                console.error(err);
            }
        }
    };

    public getPreferences = async () => {
        let preferences;
        if (ApiService.isUserDataOnServer) {
            try {
                const url = `${ApiService.runtimeConfig.apiAddress}/database/preferences`;
                const response = await this.axiosInstance.get(url);
                if (response?.data?.success) {
                    preferences = response.data.preferences;
                } else {
                    return undefined;
                }
            } catch (err) {
                console.error(err);
                AppStore.Instance.alertStore.showAlert(`Failed to load preferences: preferences.json might be malformed and reset to default. Please check the backup file preferences.json.bak.`);
                return undefined;
            }
        } else {
            const stored = localStorage.getItem("preferences") ?? "{}";
            try {
                preferences = JSON.parse(stored);
            } catch (err) {
                // As the server does with a file that it cannot read. Else no preference could be saved again.
                console.error(err);
                localStorage.setItem("preferences.bak", stored);
                localStorage.removeItem("preferences");
                AppStore.Instance.alertStore.showAlert("The preferences in the browser storage cannot be read, so they are the default ones now. A copy is in the browser storage as preferences.bak.");
                preferences = {};
            }
        }

        if (preferences) {
            await this.upgradePreferences(preferences);
            const isValid = ApiService.preferenceValidator(preferences);
            const deletedKeys: string[] = [];
            if (!isValid) {
                for (const error of ApiService.preferenceValidator.errors ?? []) {
                    if (error.instancePath && !deletedKeys.includes(error.instancePath.split("/")[1])) {
                        console.log(`Removing invalid preference ${error.instancePath}`);
                        // The key is the first segment of the path, such as "statistics" in "/statistics/0"
                        const errorKey = error.instancePath.split("/")[1];
                        // Remove the invalid preference from the preferences object
                        delete preferences[errorKey];
                        this.clearPreferences([errorKey]);
                        deletedKeys.push(errorKey);
                    }
                }

                if (deletedKeys.length > 0) {
                    // Show an alert to the user about the deleted preferences
                    AppStore.Instance.alertStore.showAlert(`Invalid preferences reset to defaults: ${deletedKeys.join(", ")}`);
                }
            }
        }
        return preferences;
    };

    private upgradePreferences = async (preferences: any) => {
        // Upgrade to V2 if required
        if (preferences["version"] === 1) {
            // Convert preferences[PreferenceKeys.WCS_OVERLAY_AST_COLOR] from a number in version 1 to a string in version 2
            // default to "auto-blue" if the value is not in the AST_COLORS map
            const astColorKey = PreferenceKeys.WCS_OVERLAY_AST_COLOR;
            if (astColorKey in preferences) {
                const color = typeof preferences[astColorKey] === "number" ? (LegacyASTColor[preferences[astColorKey]] ?? "blue") : "blue";
                preferences[astColorKey] = `auto-${color}`;
            }

            // Normalize case of wcsType value, which may have been saved incorrectly in existing preferences
            const key = PreferenceKeys.WCS_OVERLAY_WCS_TYPE;
            if (preferences[key] && /[A-Z]/.test(preferences[key])) {
                preferences[key] = preferences[key].toLowerCase();
            }

            // This is to ensure consistency in the unit used for the preview cube size limit
            const cubeSizeUnitKey = "pvPreviewCubeSizeLimitUnit";
            const cubeSizeKey = PreferenceKeys.PERFORMANCE_PV_PREVIEW_CUBE_SIZE_LIMIT;

            if (cubeSizeUnitKey in preferences) {
                const conversionFactor = ConvertToGB[preferences[cubeSizeUnitKey]];
                if (typeof conversionFactor === "number") {
                    const gbSize = preferences[cubeSizeKey] * conversionFactor;
                    if (gbSize !== preferences[cubeSizeKey]) {
                        preferences[cubeSizeKey] = gbSize;
                    }
                } else {
                    // set an invalid value to cubeSizeKey to be removed by the validator
                    preferences[cubeSizeKey] = -1;
                }
                delete preferences[cubeSizeUnitKey];
                await this.clearPreferences([cubeSizeUnitKey]);
            }

            preferences["version"] = 2;
            await this.setPreferences(preferences);
        }

        // Migrate scalingAlpha to the separate Log and Power preferences if present
        const alphaKey = PreferenceKeys.RENDER_CONFIG_SCALING_ALPHA_LEGACY;
        const legacyAlphaTargets = [
            {key: PreferenceKeys.RENDER_CONFIG_SCALING_ALPHA_LOG, scaling: FrameScaling.LOG},
            {key: PreferenceKeys.RENDER_CONFIG_SCALING_ALPHA_POWER, scaling: FrameScaling.POWER}
        ];
        if (alphaKey in preferences) {
            const alpha = preferences[alphaKey];
            const isValid = typeof alpha === "number" && Number.isFinite(alpha) && alpha > 0;
            const updates: Record<string, number> = {};

            if (isValid) {
                for (const {key, scaling} of legacyAlphaTargets) {
                    if (!(key in preferences)) {
                        const sanitizedAlpha = sanitizeScalingParameter(scaling, alpha);
                        preferences[key] = sanitizedAlpha;
                        updates[key] = sanitizedAlpha;
                    }
                }
            }

            if (!isValid || Object.keys(updates).length === 0 || (await this.setPreferences(updates))) {
                await this.clearPreferences([alphaKey]);
            }

            delete preferences[alphaKey];
        }

        const gammaKey = PreferenceKeys.RENDER_CONFIG_SCALING_GAMMA;
        if (gammaKey in preferences) {
            const gamma = preferences[gammaKey];
            if (typeof gamma === "number" && Number.isFinite(gamma) && gamma > 0) {
                const sanitizedGamma = sanitizeScalingParameter(FrameScaling.GAMMA, gamma);
                if (sanitizedGamma !== gamma) {
                    preferences[gammaKey] = sanitizedGamma;
                    await this.setPreferences({[gammaKey]: sanitizedGamma});
                }
            }
        }

        // Migrate nanAlpha to nanColorHex if present
        if ("nanAlpha" in preferences) {
            const nanColorHex = preferences["nanColorHex"] || "#137CBD";
            const nanAlpha = preferences["nanAlpha"];
            const combinedColor = tinycolor(nanColorHex).setAlpha(nanAlpha).toRgbString();
            preferences["nanColorHex"] = combinedColor;

            if (await this.setPreference("nanColorHex", combinedColor)) {
                await this.clearPreferences(["nanAlpha"]);
            }

            delete preferences["nanAlpha"];
        }
    };

    public setPreference = async (key: string, value: any) => {
        const obj = {};
        obj[key] = value;
        return this.setPreferences(obj);
    };

    public setPreferences = async (preferences: any) => {
        const obj = {version: 2};
        if (typeof window !== "undefined") {
            const currentPrefs = AppStore.Instance?.preferenceStore?.preferences;
            if (currentPrefs && currentPrefs.size > 0) {
                for (const [k, v] of currentPrefs.entries()) {
                    obj[k] = v;
                }
            } else {
                try {
                    const localPrefs = JSON.parse(localStorage.getItem("preferences") ?? "{}");
                    Object.assign(obj, localPrefs);
                } catch {
                    // Ignore
                }
            }
        }
        for (const key of Object.keys(preferences)) {
            obj[key] = preferences[key];
        }

        const isValid = ApiService.preferenceValidator(obj);
        if (!isValid) {
            console.error("Preferences validation failed:", ApiService.preferenceValidator.errors);
            return false;
        }

        if (ApiService.isUserDataOnServer) {
            try {
                const url = `${ApiService.runtimeConfig.apiAddress}/database/preferences`;
                const response = await this.axiosInstance.put(url, preferences);
                return response?.data?.success;
            } catch (err) {
                console.error(err);
                return false;
            }
        } else {
            try {
                localStorage.setItem("preferences", JSON.stringify(obj));
                return true;
            } catch (err) {
                console.error(err);
                return false;
            }
        }
    };

    public clearPreferences = async (keys: string[]) => {
        if (ApiService.isUserDataOnServer) {
            try {
                const url = `${ApiService.runtimeConfig.apiAddress}/database/preferences`;
                const response = await this.axiosInstance.delete(url, {data: {keys}});
                return response?.data?.success;
            } catch (err) {
                console.error(err);
                return false;
            }
        } else {
            try {
                const obj = JSON.parse(localStorage.getItem("preferences") ?? "{}");
                for (const key of keys) {
                    delete obj[key];
                }
                localStorage.setItem("preferences", JSON.stringify(obj));
                return true;
            } catch (err) {
                console.error(err);
                return false;
            }
        }
    };

    public getLayouts = async () => {
        let savedLayouts: {[name: string]: any};
        if (ApiService.isUserDataOnServer) {
            try {
                const url = `${ApiService.runtimeConfig.apiAddress}/database/layouts`;
                const response = await this.axiosInstance.get(url);
                if (response?.data?.success) {
                    savedLayouts = response.data.layouts;
                } else {
                    return undefined;
                }
            } catch (err) {
                console.error(err);
                return undefined;
            }
        } else {
            try {
                savedLayouts = JSON.parse(localStorage.getItem("savedLayouts") ?? "{}");
            } catch (err) {
                console.error(err);
                return undefined;
            }
        }
        if (savedLayouts) {
            const validLayouts = {};
            for (const layoutName of Object.keys(savedLayouts)) {
                const layout = savedLayouts[layoutName];
                LayoutConfig.upgradeLayout(layout);
                const isValid = LayoutConfig.layoutValidator(layout);
                if (!isValid) {
                    console.log(LayoutConfig.layoutValidator.errors);
                } else {
                    validLayouts[layoutName] = layout;
                }
            }
            return validLayouts;
        } else {
            return undefined;
        }
    };

    /** @throws A `UserDataWriteError` when the storage refuses it, and a `UserDataExistsError` when there is one with the name and `canOverwrite` is false. */
    public setLayout = async (layoutName: string, layout: any, canOverwrite: boolean = false): Promise<boolean> => {
        const isValid = LayoutConfig.layoutValidator(layout);
        if (!isValid) {
            console.error("Layout validation failed:", LayoutConfig.layoutValidator.errors);
            return false;
        }
        return this.saveNamed("layout", layoutName, layout, canOverwrite);
    };

    private async saveNamed(item: "layout" | "snippet", name: string, value: unknown, canOverwrite: boolean): Promise<boolean> {
        try {
            if (ApiService.isUserDataOnServer) {
                // Only the server knows whether another window has saved the name since. carta-controller does not know the field, and overwrites.
                const body = {[`${item}Name`]: name, [item]: value, overwrite: canOverwrite};
                const response = await this.axiosInstance.put(`${ApiService.runtimeConfig.apiAddress}/database/${item}`, body);
                return !!response?.data?.success;
            }
            const key = item === "layout" ? "savedLayouts" : "savedSnippets";
            const saved = JSON.parse(localStorage.getItem(key) ?? "{}");
            if (!canOverwrite && Object.hasOwn(saved, name)) {
                throw new UserDataExistsError(item, name);
            }
            saved[name] = value;
            localStorage.setItem(key, JSON.stringify(saved));
            return true;
        } catch (err) {
            if (err instanceof UserDataExistsError) {
                throw err;
            }
            if (ApiService.isUserDataOnServer) {
                if (!canOverwrite && (err as {response?: {status: number}}).response?.status === 409) {
                    throw new UserDataExistsError(item, name, ApiService.messageOf(err));
                }
                console.error(err);
                throw new UserDataWriteError(ApiService.writeFailure(err, item, "save"));
            }
            console.error(err);
            throw new UserDataWriteError(err instanceof DOMException && err.name === "QuotaExceededError" ? "The browser storage is full." : "The browser storage could not be written.");
        }
    }

    public clearLayout = async (layoutName: string) => {
        if (ApiService.isUserDataOnServer) {
            try {
                const url = `${ApiService.runtimeConfig.apiAddress}/database/layout`;
                const response = await this.axiosInstance.delete(url, {data: {layoutName}});
                return response?.data?.success;
            } catch (err) {
                console.error(err);
                return false;
            }
        } else {
            try {
                const obj = JSON.parse(localStorage.getItem("savedLayouts") ?? "{}");
                delete obj[layoutName];
                localStorage.setItem("savedLayouts", JSON.stringify(obj));
                return true;
            } catch (err) {
                console.error(err);
                return false;
            }
        }
    };

    public getSnippets = async () => {
        let savedSnippets: {[name: string]: Snippet};
        if (ApiService.isUserDataOnServer) {
            try {
                const url = `${ApiService.runtimeConfig.apiAddress}/database/snippets`;
                const response = await this.axiosInstance.get(url);
                if (response?.data?.success) {
                    savedSnippets = response.data.snippets;
                } else {
                    return undefined;
                }
            } catch (err) {
                console.error(err);
                return undefined;
            }
        } else {
            try {
                savedSnippets = JSON.parse(localStorage.getItem("savedSnippets") ?? "{}");
            } catch (err) {
                console.error(err);
                return undefined;
            }
        }
        if (savedSnippets) {
            const validSnippets = new Map<string, Snippet>();
            for (const snippetName of Object.keys(savedSnippets)) {
                const snippet = savedSnippets[snippetName];
                const isValid = ApiService.snippetValidator(snippet);
                if (!isValid) {
                    console.log(ApiService.snippetValidator.errors);
                } else {
                    validSnippets.set(snippetName, snippet);
                }
            }
            return validSnippets;
        } else {
            return undefined;
        }
    };

    /** @throws As `setLayout` */
    public setSnippet = async (snippetName: string, snippet: Snippet, canOverwrite: boolean = false): Promise<boolean> => {
        const isValid = ApiService.snippetValidator(snippet);
        if (!isValid) {
            console.error("Snippet validation failed:", ApiService.snippetValidator.errors);
            return false;
        }
        return this.saveNamed("snippet", snippetName, snippet, canOverwrite);
    };

    public clearSnippet = async (snippetName: string) => {
        if (ApiService.isUserDataOnServer) {
            try {
                const url = `${ApiService.runtimeConfig.apiAddress}/database/snippet`;
                const response = await this.axiosInstance.delete(url, {data: {snippetName}});
                return response?.data?.success;
            } catch (err) {
                console.error(err);
                return false;
            }
        } else {
            try {
                const obj = JSON.parse(localStorage.getItem("savedSnippets") ?? "{}");
                delete obj[snippetName];
                localStorage.setItem("savedSnippets", JSON.stringify(obj));
                return true;
            } catch (err) {
                console.error(err);
                return false;
            }
        }
    };

    public getWorkspaceList = async () => {
        if (ApiService.isUserDataOnServer) {
            try {
                const url = `${ApiService.runtimeConfig.apiAddress}/database/list/workspaces`;
                const response = await this.axiosInstance.get<{workspaces: WorkspaceListItem[]; success: boolean}>(url);
                if (response?.data?.success) {
                    return response.data.workspaces;
                } else {
                    return undefined;
                }
            } catch (err) {
                console.error(err);
                return undefined;
            }
        } else {
            try {
                const existingWorkspaces = JSON.parse(localStorage.getItem("savedWorkspaces") ?? "{}");
                if (existingWorkspaces) {
                    const validWorkspaces = new Array<WorkspaceListItem>();
                    for (const workspaceName of Object.keys(existingWorkspaces)) {
                        const storedWorkspace = existingWorkspaces[workspaceName];
                        const workspace = storedWorkspace ? WorkspaceConfig.upgradeForRuntime(storedWorkspace) : undefined;
                        if (workspace && ApiService.canRead(workspace)) {
                            validWorkspaces.push({name: workspaceName, date: workspace.date ?? Date.now() / 1000});
                        } else if (newerWorkspaceVersion(storedWorkspace) !== undefined) {
                            // List a workspace that a newer version of CARTA saved, so that opening it says why it cannot be read.
                            const date = storedWorkspace.date;
                            validWorkspaces.push({name: workspaceName, date: typeof date === "number" && isFinite(date) ? date : Date.now() / 1000});
                        } else {
                            console.error(`Workspace ${workspaceName} validation failed:`, ApiService.workspaceValidator.errors);
                        }
                    }
                    return validWorkspaces;
                } else {
                    return undefined;
                }
            } catch (err) {
                console.error(err);
                return undefined;
            }
        }
    };

    /** Whether a restore can read a workspace. Those of earlier versions have the same form after the upgrade, apart from their version. */
    private static canRead(workspace: Workspace): boolean {
        const isEarlier = Number.isInteger(workspace.workspaceVersion) && workspace.workspaceVersion >= 0 && workspace.workspaceVersion < WORKSPACE_VERSION;
        return ApiService.workspaceValidator(isEarlier ? {...workspace, workspaceVersion: WORKSPACE_VERSION} : workspace);
    }

    /**
     * Reads a workspace and upgrades it to the form that a restore reads. Returns undefined when the
     * workspace cannot be read or is not valid.
     *
     * @throws A `NewerWorkspaceError` when the workspace is not valid and a newer version of CARTA
     * saved it.
     */
    public getWorkspace = async (name: string, isKey = false): Promise<Workspace | undefined> => {
        let stored: Workspace | undefined;
        try {
            if (ApiService.isUserDataOnServer) {
                const url = `${ApiService.runtimeConfig.apiAddress}/database/workspace/${isKey ? "key/" : ""}${encodeURIComponent(name)}`;
                const response = await this.axiosInstance.get<{workspace: Workspace; success: boolean}>(url);
                stored = response?.data?.success ? response.data.workspace : undefined;
            } else if (!isKey) {
                stored = JSON.parse(localStorage.getItem("savedWorkspaces") ?? "{}")?.[name] || undefined;
            }
        } catch (err) {
            console.error(err);
        }
        return stored ? ApiService.readWorkspace(stored) : undefined;
    };

    /**
     * Upgrades a stored workspace to the form that a restore reads, and checks it. Loading a stored workspace and importing one from
     * a script both use it. Returns undefined when the workspace is not valid.
     *
     * @throws A `NewerWorkspaceError` when the workspace is not valid and a newer version of CARTA saved it.
     */
    public static readWorkspace(stored: unknown): Workspace | undefined {
        try {
            const workspace = WorkspaceConfig.upgradeForRuntime(stored as Workspace);
            if (ApiService.canRead(workspace)) {
                return workspace;
            }
            console.error("Workspace validation failed:", ApiService.workspaceValidator.errors);
        } catch (err) {
            console.error(err);
        }
        const newerVersion = newerWorkspaceVersion(stored as Workspace);
        if (newerVersion !== undefined) {
            throw new NewerWorkspaceError(newerVersion);
        }
        return undefined;
    }

    /**
     * Returns a workspace as it is stored, not upgraded to the form that a restore reads. When a
     * caller changes it and writes it back, the write changes only what the caller changed.
     * Returns undefined when the server answers with a workspace of another name.
     */
    public getStoredWorkspace = async (name: string): Promise<Workspace | undefined> => {
        try {
            if (ApiService.isUserDataOnServer) {
                const url = `${ApiService.runtimeConfig.apiAddress}/database/workspace/${encodeURIComponent(name)}`;
                const response = await this.axiosInstance.get<{workspace: Workspace; success: boolean}>(url);
                const workspace = response?.data?.success ? response.data.workspace : undefined;
                if (workspace?.name !== undefined && workspace.name !== name) {
                    console.error(`Asked for workspace "${name}" but the server returned "${workspace.name}"`);
                    return undefined;
                }
                return workspace;
            }
            return JSON.parse(localStorage.getItem("savedWorkspaces") ?? "{}")?.[name] ?? undefined;
        } catch (err) {
            console.error(err);
            return undefined;
        }
    };

    /** Removes the values that the schema does not allow from a workspace, as far as it is still complete without them. Returns what was removed. */
    public static leaveOutInvalidSettings(workspace: Workspace): LeftOutValue[] {
        return leaveOutInvalid(workspace, ApiService.workspaceValidator);
    }

    public setWorkspace = async (workspaceName: string, workspace: Workspace, canOverwrite: boolean = false): Promise<Workspace | undefined> => {
        if (!ApiService.workspaceValidator(workspace)) {
            const {errors} = ApiService.workspaceValidator;
            console.error("Workspace validation failed:", errors);
            throw new InvalidWorkspaceError(describeSchemaError(workspace, errors));
        }
        if (ApiService.isUserDataOnServer) {
            // Only the server knows whether another window has saved the name since. carta-controller does not know the field, and overwrites.
            const body = {workspaceName, workspace, overwrite: canOverwrite};
            try {
                const url = `${ApiService.runtimeConfig.apiAddress}/database/workspace`;
                const res = await this.axiosInstance.put(url, body);
                if (res.data?.workspace?.id) {
                    workspace.id = res.data?.workspace?.id;
                }
                return {...workspace, editable: res.data?.workspace?.editable, name: workspaceName};
            } catch (err) {
                if (!canOverwrite && (err as {response?: {status: number}}).response?.status === 409) {
                    throw new WorkspaceExistsError(workspaceName, ApiService.messageOf(err));
                }
                console.error(err);
                throw new WorkspaceWriteError(ApiService.writeFailure(err, "workspace", "save", new Blob([JSON.stringify(body)]).size));
            }
        } else {
            try {
                const obj = JSON.parse(localStorage.getItem("savedWorkspaces") ?? "{}");
                if (!canOverwrite && Object.hasOwn(obj, workspaceName)) {
                    throw new WorkspaceExistsError(workspaceName);
                }
                obj[workspaceName] = workspace;
                localStorage.setItem("savedWorkspaces", JSON.stringify(obj));
                return workspace;
            } catch (err) {
                if (err instanceof WorkspaceExistsError) {
                    throw err;
                }
                console.error(err);
                throw new WorkspaceWriteError(err instanceof DOMException && err.name === "QuotaExceededError" ? "The browser storage is full." : "The browser storage could not be written.");
            }
        }
    };

    /** Returns the text that the server gave for its refusal. */
    private static messageOf(err: unknown): string | undefined {
        const message = (err as {response?: {data?: {message?: unknown}}} | undefined)?.response?.data?.message;
        return typeof message === "string" && message ? message : undefined;
    }

    /**
     * Returns why the server refused to save or delete a workspace, layout or snippet, for the user.
     *
     * @param size - the size of the request, in bytes. A save that is too large says it.
     */
    private static writeFailure(err: unknown, item: "workspace" | "layout" | "snippet", action: "save" | "delete", size?: number): string {
        // Read the response of an axios error. A request that got no response has none.
        const response = (err as {response?: {status: number}} | undefined)?.response;
        if (!response) {
            return "The server could not be reached.";
        }
        const status = response.status;
        if (status === 413) {
            const megabytes = size === undefined ? "" : ` (${(size / 1024 / 1024).toFixed(1)} MB)`;
            return `The ${item} is too large for the server${megabytes}.`;
        }
        // A server that does not accept changes refuses them with a status of 400 and no message.
        const message = ApiService.messageOf(err);
        const isReadOnly = item === "workspace" ? ApiService.isWorkspaceRefusalReadOnly : ApiService.isUserDataReadOnly;
        if (status === 400 && isReadOnly && !message) {
            return `The server is in read-only mode, so it cannot ${action} ${item}s.`;
        }
        return message ? `The server refused it: ${message}` : `The server refused it (HTTP ${status}).`;
    }

    public getSharedWorkspaceKey = async (workspaceId: string): Promise<string | undefined> => {
        if (ApiService.isUserDataOnServer) {
            try {
                const url = `${ApiService.runtimeConfig.apiAddress}/database/share/workspace/${workspaceId}`;
                const response = await this.axiosInstance.post(url);
                return response?.data?.success ? response.data.shareKey : undefined;
            } catch (err) {
                console.error(err);
                return undefined;
            }
        } else {
            return undefined;
        }
    };

    public clearWorkspace = async (workspaceName: string) => {
        if (ApiService.isUserDataOnServer) {
            try {
                const url = `${ApiService.runtimeConfig.apiAddress}/database/workspace`;
                const response = await this.axiosInstance.delete(url, {data: {workspaceName}});
                return response?.data?.success;
            } catch (err) {
                console.error(err);
                throw new WorkspaceWriteError(ApiService.writeFailure(err, "workspace", "delete"));
            }
        } else {
            try {
                const obj = JSON.parse(localStorage.getItem("savedWorkspaces") ?? "{}");
                delete obj[workspaceName];
                localStorage.setItem("savedWorkspaces", JSON.stringify(obj));
                return true;
            } catch (err) {
                console.error(err);
                return false;
            }
        }
    };
}
