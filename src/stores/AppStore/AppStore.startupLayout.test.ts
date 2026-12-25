import {rs} from "@rstest/core";
import {configure} from "mobx";

import {PreferenceKeys} from "enums";
import {ApiService} from "services";
import {AlertStore, AppStore} from "stores";

configure({safeDescriptors: false});

describe("AppStore startup layout", () => {
    const appStore = AppStore.Instance;

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test.each([
        {result: "cannot be loaded", layouts: undefined, calls: []},
        {result: "do not have it", layouts: {}, calls: [[PreferenceKeys.LAYOUT, "Default"]]}
    ])("is replaced in the preferences only when it is gone (layouts $result)", async ({layouts, calls}) => {
        rs.spyOn(console, "error").mockImplementation(() => {});
        rs.spyOn(AlertStore.Instance, "showAlert").mockImplementation(() => {});
        rs.spyOn(ApiService.Instance, "getLayouts").mockResolvedValue(layouts);
        rs.spyOn(appStore.preferenceStore, "fetchPreferences").mockImplementation((() => Promise.resolve()) as any);
        rs.spyOn(appStore.preferenceStore, "layout", "get").mockReturnValue("Named");
        rs.spyOn(appStore.telemetryService, "checkAndGenerateId").mockImplementation((() => Promise.resolve()) as any);
        rs.spyOn(appStore, "connectToServer").mockImplementation((() => Promise.resolve()) as any);
        rs.spyOn(appStore.snippetStore, "fetchSnippets").mockImplementation((() => Promise.resolve()) as any);
        rs.spyOn(appStore.tileService, "setCache").mockImplementation(() => {});
        rs.spyOn(appStore, "loadDefaultFiles").mockRejectedValue(new Error("end of the test") as never);
        const applyLayout = rs.spyOn(appStore.layoutStore, "applyLayout").mockImplementation(name => name === "Default");
        const setPreference = rs.spyOn(appStore.preferenceStore, "setPreference").mockImplementation((() => Promise.resolve()) as any);

        await appStore["initCarta"](true, true, true, true);

        expect(applyLayout.mock.calls.map(([name]) => name)).toEqual(["Named", "Default"]);
        expect(AlertStore.Instance.showAlert).toHaveBeenLastCalledWith(expect.stringContaining('"Named"'));
        expect(setPreference.mock.calls.filter(([key]) => key === PreferenceKeys.LAYOUT)).toEqual(calls);
    });
});
