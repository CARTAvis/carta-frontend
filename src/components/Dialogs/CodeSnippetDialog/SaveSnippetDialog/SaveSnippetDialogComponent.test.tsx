import {rs} from "@rstest/core";
import {act, fireEvent, render, screen} from "@testing-library/react";
import {configure, runInAction} from "mobx";
import type {Snippet} from "models";

import {AlertStore, SnippetStore} from "stores";

import {SaveSnippetDialogComponent} from "./SaveSnippetDialogComponent";

configure({safeDescriptors: false});

describe("SaveSnippetDialogComponent", () => {
    const snippetStore = SnippetStore.Instance;
    const makeSnippet = (code: string): Snippet => ({code, categories: [], snippetVersion: 1, frontendVersion: "v6.0.0"});

    beforeEach(() => {
        runInAction(() => {
            snippetStore.snippets.set("One", makeSnippet("1"));
            snippetStore.snippets.set("Two", makeSnippet("2"));
        });
        snippetStore.setActiveSnippet(makeSnippet("1"), "One");
    });

    afterEach(() => {
        rs.restoreAllMocks();
        snippetStore.setDefaultSnippets();
        snippetStore.clearActiveSnippet();
    });

    test.each([
        {isConfirmed: false, saves: []},
        {isConfirmed: true, saves: [["Two", [], true]]}
    ])("keeps the current snippet while a new name is typed (overwrite confirmed: $isConfirmed)", async ({isConfirmed, saves}) => {
        rs.spyOn(AlertStore.Instance, "showInteractiveAlert").mockResolvedValue(isConfirmed);
        const handleSave = rs.fn();
        const dialog = (isOpen: boolean) => <SaveSnippetDialogComponent isOpen={isOpen} onSaveClicked={handleSave} onCancelClicked={rs.fn()} />;
        const {rerender} = render(dialog(false));
        rerender(dialog(true));
        const input = screen.getByPlaceholderText<HTMLInputElement>("Enter snippet name");
        expect(input.value).toBe("One");

        fireEvent.change(input, {target: {value: "Two"}});
        await act(async () => void fireEvent.click(screen.getByText("Save")));

        expect(AlertStore.Instance.showInteractiveAlert).toHaveBeenCalledWith("Are you sure to overwrite the existing snippet Two?");
        expect(snippetStore.activeSnippetName).toBe("One");
        expect(handleSave.mock.calls).toEqual(saves);
    });
});
