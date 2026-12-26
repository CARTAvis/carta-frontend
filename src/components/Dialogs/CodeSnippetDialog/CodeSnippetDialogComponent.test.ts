import {rs} from "@rstest/core";
import {configure, runInAction} from "mobx";
import type {Snippet} from "models";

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
