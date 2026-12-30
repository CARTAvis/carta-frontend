import {rs} from "@rstest/core";
import {runInAction} from "mobx";

import {AppToaster} from "components/Shared";
import {PreferenceKeys} from "enums";
import {ApiService} from "services";
import {type AppStore, PreferenceStore, ScriptingStore} from "stores";

describe("preferences for scripts", () => {
    const preferenceStore = PreferenceStore.Instance;
    let store: ScriptingStore;
    let stored: ReturnType<typeof rs.spyOn>;

    beforeEach(() => {
        runInAction(() => {
            preferenceStore.preferences.clear();
            preferenceStore.sessionPreferences.clear();
        });
        stored = rs.spyOn(ApiService.Instance, "setPreference").mockResolvedValue(true);
        store = new ScriptingStore({preferenceStore, layoutStore: {layoutExists: (name: string) => name === "Mine"}} as unknown as AppStore);
    });

    afterEach(() => rs.restoreAllMocks());

    const valueOf = (name: string) => store.getPreferences([name])[name];

    test("read the values in effect, and what a script can do with each", () => {
        expect(store.getPreferences(["theme", "astColor", "codeSnippetsEnabled"])).toEqual({
            theme: {label: "Global: theme", accepts: "one of: auto, light, dark", value: "auto", isSessionOnly: false, isStored: false, scope: "user"},
            astColor: {label: "WCS overlay: color", accepts: "a color, such as #808080 or auto-blue, which fits the theme", value: "auto-blue", isSessionOnly: false, isStored: false, scope: "session"},
            codeSnippetsEnabled: {label: undefined, accepts: "true or false", value: false, isSessionOnly: false, isStored: false, scope: "none"}
        });
        const all = store.getPreferences();
        expect(Object.keys(all).length).toBeGreaterThan(90);
        expect(Object.values(all).every(({value}) => value !== null)).toBe(true);
        const unclear = Object.keys(all).filter(name => all[name].accepts.includes("a value that"));
        expect(unclear).toEqual([]);
        expect(() => store.getPreferences(["theme", "lastUsedFolder"])).toThrow(expect.objectContaining({reason: "unknown_preference", parameter: "names[1]"}));
        expect(() => store.getPreferences(["toString"])).toThrow(expect.objectContaining({reason: "unknown_preference"}));
    });

    test("set a preference for the user, or for this session only", async () => {
        await store.setPreference("regionLineWidth", 4);
        expect(stored).toHaveBeenCalledWith("regionLineWidth", 4);
        stored.mockClear();
        await store.setPreference("regionLineWidth", 6, {isSessionOnly: true});
        expect(stored).not.toHaveBeenCalled();
        expect(valueOf("regionLineWidth")).toMatchObject({value: 6, isSessionOnly: true, isStored: true, scope: "session"});
        await store.resetPreferences(["regionLineWidth"], {isSessionOnly: true});
        expect(valueOf("regionLineWidth")).toMatchObject({value: 4, isSessionOnly: false});

        const cleared = rs.spyOn(ApiService.Instance, "clearPreferences").mockResolvedValue(true);
        await store.resetPreferences(["regionLineWidth"]);
        expect(cleared).toHaveBeenCalledWith(["regionLineWidth"]);
        expect(valueOf("regionLineWidth")).toMatchObject({value: 2, isStored: false});
    });

    test("tell the user what is stored, with the old and the new value, and nothing about this session only", async () => {
        const show = rs.spyOn(AppToaster, "show").mockResolvedValue(undefined);
        const messages = () => {
            const texts = show.mock.calls.map(([toast]) => toast.message);
            show.mockClear();
            return texts;
        };
        await store.setPreference("colormap", "viridis", {isSessionOnly: true});
        await store.resetPreferences(["colormap"], {isSessionOnly: true});
        expect(messages()).toEqual([]);

        await store.setPreference("colormap", "viridis");
        expect(messages()).toEqual(["A script changed your preferences. Render: default colormap, from inferno to viridis"]);
        await store.setPreference("colormap", "viridis");
        expect(messages()).toEqual([]);
        await store.setPreference("theme", "dark");
        expect(messages()).toEqual(["A script changed your preferences. Global: theme, from auto to dark"]);
        await store.setPreference("autoWCSMatching", 3);
        expect(messages()).toEqual(["A script changed your preferences. Global: WCS matching on append"]);

        rs.spyOn(ApiService.Instance, "clearPreferences").mockResolvedValue(true);
        await store.resetPreferences(["colormap", "theme", "astGridVisible"]);
        expect(messages()).toEqual(["A script changed your preferences. Render: default colormap, from viridis to inferno; Global: theme, from dark to auto"]);
    });

    test("set the WCS matching to a value, whatever it was", async () => {
        for (const value of [3, 3, 1, 0]) {
            await store.setPreference("autoWCSMatching", value);
            expect(valueOf("autoWCSMatching").value).toBe(value);
        }
        await store.setPreference("autoWCSMatching", 5, {isSessionOnly: true});
        await store.setPreference("autoWCSMatching", 5);
        expect(stored).toHaveBeenLastCalledWith("autoWCSMatching", 5);
    });

    test.each(["codeSnippetsEnabled", "telemetryMode", "telemetryLogging", "telemetryConsentShown"])("refuse to change %s, which is a permission of the user", async name => {
        const {value} = valueOf(name);
        const refusal = {reason: "preference_protected", parameter: undefined};
        await expect(store.setPreference(name, value)).rejects.toMatchObject(refusal);
        await expect(store.setPreference(name, value, {isSessionOnly: true})).rejects.toMatchObject(refusal);
        await expect(store.resetPreferences(["theme", name])).rejects.toMatchObject(refusal);
        expect(stored).not.toHaveBeenCalled();
    });

    test.each<[string, unknown, string]>([
        ["theme", "blue", "must be one of: auto, light, dark"],
        ["regionLineWidth", 11, "must be a number of at least 0.5, of at most 10"],
        ["GPUTileCache", 300, "must be a whole number of at least 256, a multiple of 256"],
        ["scalingGamma", 5000, "must be a number of at least 0.01, of at most 10"],
        ["astGridVisible", "yes", "must be true or false"],
        ["colormap", "rainbows", "must be the name of a color map, such as viridis"],
        ["layout", "Other", "There is no layout"],
        ["percentile", null, "of at most 100"]
    ])("refuse %s = %j", async (name, value, message) => {
        await expect(store.setPreference(name, value)).rejects.toMatchObject({reason: "invalid_settings", parameter: "value", message: expect.stringContaining(message)});
        expect(stored).not.toHaveBeenCalled();
    });

    test("refuse what does not exist or cannot be for one session, and tell when nothing was stored", async () => {
        await expect(store.setPreference("nope", 1)).rejects.toMatchObject({reason: "unknown_preference", parameter: "name"});
        await expect(store.setPreference("theme", "dark", {isSessionOnly: true})).rejects.toMatchObject({reason: "invalid_settings", parameter: "name"});
        stored.mockResolvedValue(false);
        await expect(store.setPreference("theme", "dark")).rejects.toMatchObject({reason: "storage_failed"});
        await store.setPreference("theme", "auto").catch(() => {});
        expect(preferenceStore.preferences.get(PreferenceKeys.GLOBAL_THEME)).toBe("auto");
    });
});
