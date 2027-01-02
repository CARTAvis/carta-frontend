import {rs} from "@rstest/core";
import {runInAction, when} from "mobx";

import {AppStore} from "stores";

describe("AppStore snippet from the page URL", () => {
    afterEach(() => {
        rs.restoreAllMocks();
        delete (window as any).ranWith;
        runInAction(() => (AppStore.Instance.alertStore.interactiveAlertText = ""));
    });

    test.each([
        [false, undefined],
        [true, 1]
    ])("asks before it runs the snippet when code snippets are enabled (answer: %s)", async (isConfirmed, expected) => {
        const {alertStore, preferenceStore, snippetStore} = AppStore.Instance;
        rs.spyOn(preferenceStore as any, "valueInEffect").mockReturnValue(true);
        expect(preferenceStore.areCodeSnippetsShown).toBe(true);
        snippetStore.snippets.set("mine", {code: "window.ranWith = parameters.a", frontendVersion: "", snippetVersion: 1});
        window.history.replaceState(null, "", "/?snippet=mine&snippet_a=1");

        alertStore.showAlert("A file failed to open");

        const run = (AppStore.Instance as any).runSnippetFromUrl();
        await Promise.resolve();
        expect(alertStore.interactiveAlertText).toBe("");
        alertStore.dismissAlert();
        await when(() => alertStore.isAlertVisible);
        expect(alertStore.interactiveAlertText).toMatch(/"mine".*"a":1/);
        expect((window as any).ranWith).toBeUndefined();

        alertStore.handleInteractiveAlertClosed(isConfirmed);
        await run;
        expect((window as any).ranWith).toBe(expected);
    });

    test("does not run a snippet while code snippets are turned off", async () => {
        const {alertStore, preferenceStore, snippetStore} = AppStore.Instance;
        rs.spyOn(preferenceStore as any, "valueInEffect").mockReturnValue(false);
        expect(preferenceStore.areCodeSnippetsShown).toBe(false);
        snippetStore.snippets.set("mine", {code: "window.ranWith = 1", frontendVersion: "", snippetVersion: 1});
        window.history.replaceState(null, "", "/?snippet=mine");

        await (AppStore.Instance as any).runSnippetFromUrl();
        expect(alertStore.interactiveAlertText).toBe("");
        expect(alertStore.alertText).toMatch(/turned off/);
        expect((window as any).ranWith).toBeUndefined();
        alertStore.dismissAlert();
    });
});
