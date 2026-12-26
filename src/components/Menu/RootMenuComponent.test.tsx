import type {ReactElement} from "react";
import {rs} from "@rstest/core";
import {configure, runInAction} from "mobx";
import type {Snippet} from "models";

import {AppStore, SnippetStore} from "stores";

import {RootMenuComponent} from "./RootMenuComponent";

configure({safeDescriptors: false});

describe("RootMenuComponent snippets menu", () => {
    const snippetStore = SnippetStore.Instance;

    afterEach(() => {
        rs.restoreAllMocks();
        snippetStore.setDefaultSnippets();
    });

    /** The names in the menu. A folder is an object with the names in it. */
    function namesOf(items: ReactElement<any>[]): unknown[] {
        return items.map(({props}) => (props.children?.length ? {[props.text]: namesOf(props.children)} : props.text));
    }

    test.each([[["Tools", "Zoom", "Pan"]], [["Zoom", "Pan", "Tools"]]])("shows a snippet and a folder of the same name, added in the order %s", names => {
        rs.spyOn(AppStore.Instance.preferenceStore, "areCodeSnippetsShown", "get").mockReturnValue(true);
        const makeSnippet = (categories: string[]): Snippet => ({code: "", categories, snippetVersion: 1, frontendVersion: "v6.0.0"});
        const snippets = {Tools: makeSnippet([]), Zoom: makeSnippet(["Tools"]), Pan: makeSnippet(["Tools", "Tools/Zoom"])};
        runInAction(() => snippetStore.snippets.replace(names.map(name => [name, snippets[name]])));

        const menu = new RootMenuComponent({}).snippetsMenu as ReactElement<any>;
        const items: ReactElement<any>[] = menu.props.children[0];

        expect(namesOf(items)).toEqual([{Tools: [{Zoom: ["Pan"]}, "Pan", "Zoom"]}, "Tools"]);
        expect(new Set(items.map(item => item.key)).size).toBe(items.length);
    });
});
