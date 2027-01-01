import {rs} from "@rstest/core";
import {configure, runInAction} from "mobx";
import type {Snippet} from "models";

import {UserDataExistsError} from "models/Workspace";
import {ApiService} from "services";
import {AlertStore, SnippetStore} from "stores";

import {CodeSnippetDialogComponent} from "./CodeSnippetDialogComponent";

configure({safeDescriptors: false});

describe("CodeSnippetDialogComponent", () => {
    const snippetStore = SnippetStore.Instance;

    afterEach(() => {
        rs.restoreAllMocks();
        snippetStore.setDefaultSnippets();
        snippetStore.clearActiveSnippet();
    });

    test.each([true, false])("asks before it replaces a snippet that another window has saved since (%s)", async isConfirmed => {
        snippetStore.setActiveSnippet({code: "1", categories: [], snippetVersion: 1, frontendVersion: "v6.0.0"}, "");
        const ask = rs.spyOn(AlertStore.Instance, "showInteractiveAlert").mockResolvedValue(isConfirmed);
        const setSnippet = rs.spyOn(ApiService.Instance, "setSnippet").mockImplementation((name, _snippet, canOverwrite) => (canOverwrite ? Promise.resolve(true) : Promise.reject(new UserDataExistsError("snippet", name))));

        await new CodeSnippetDialogComponent({}).handleSaveClicked("One", [], false);

        expect(ask.mock.calls).toEqual([['A snippet named "One" already exists. Saving replaces it.']]);
        expect(setSnippet.mock.calls.map(call => call[2])).toEqual(isConfirmed ? [false, true] : [false]);
        expect(snippetStore.snippets.has("One")).toBe(isConfirmed);
    });

    test("removes the other spelling of a name that the save replaced", async () => {
        const snippet: Snippet = {code: "1", categories: [], snippetVersion: 1, frontendVersion: "v6.0.0"};
        runInAction(() => snippetStore.snippets.set("one", snippet));
        rs.spyOn(ApiService.Instance, "setSnippet").mockResolvedValue(true);
        rs.spyOn(ApiService.Instance, "getSnippets").mockResolvedValue(new Map([["One", snippet]]));
        await snippetStore.saveSnippet("One", snippet, {canOverwrite: true});
        expect([...snippetStore.snippets.keys()].filter(name => name.toLowerCase() === "one")).toEqual(["One"]);
    });

    test.each([
        {result: "succeeds", clearSnippet: () => Promise.resolve(true), isKept: false},
        {result: "is refused", clearSnippet: () => Promise.resolve(false), isKept: true},
        {result: "fails", clearSnippet: () => Promise.reject(new Error("503")), isKept: true}
    ])("keeps a snippet unless its deletion succeeds (the request $result)", async ({clearSnippet, isKept}) => {
        const snippet: Snippet = {code: "1", categories: [], snippetVersion: 1, frontendVersion: "v6.0.0"};
        runInAction(() => snippetStore.snippets.set("One", snippet));
        snippetStore.setActiveSnippet(snippet, "One");
        rs.spyOn(console, "error").mockImplementation(() => {});
        rs.spyOn(AlertStore.Instance, "showInteractiveAlert").mockResolvedValue(true);
        rs.spyOn(AlertStore.Instance, "showAlert").mockImplementation(() => {});
        rs.spyOn(ApiService.Instance, "clearSnippet").mockImplementation(clearSnippet);

        await new CodeSnippetDialogComponent({}).handleDeleteClicked();

        expect(snippetStore.snippets.has("One")).toBe(isKept);
        expect(snippetStore.activeSnippetName).toBe(isKept ? "One" : "");
    });
});
