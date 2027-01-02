import {rs} from "@rstest/core";

import {AppToaster} from "components/Shared";
import {ApiService} from "services";
import {SnippetStore} from "stores";

describe("SnippetStore", () => {
    const run = (code: string, parameters = {}) => SnippetStore.Instance.executeSnippet({code, frontendVersion: "", snippetVersion: 1}, parameters);

    test("a snippet reads its parameters, and can declare its own", async () => {
        const result: {value?: unknown} = {};
        (window as any).result = result;

        expect(await run("window.result.value = parameters.a; // comment", {a: 1})).toBe(true);
        expect(result.value).toBe(1);
        expect(await run("const parameters = {a: 2}; window.result.value = await parameters.a; return;", {a: 1})).toBe(true);
        expect(result.value).toBe(2);
        delete (window as any).result;
    });

    test("a snippet that only compiles as the body of a function still runs", async () => {
        expect(await run("'use strict'; var a = 1; function a2() {} var a2;")).toBe(true);
    });

    test.each(["", "const parameters = {}; "])("a snippet keeps its strict mode (%p)", async declaration => {
        (window as any).result = {};
        expect(await run(`"use strict"; ${declaration}window.result.isStrict = (function () { return this === undefined; })();`)).toBe(true);
        expect((window as any).result.isStrict).toBe(true);
        delete (window as any).result;
    });

    test("a snippet that a link runs shows a warning when it fails", async () => {
        const {snippets, executeSnippetByName} = SnippetStore.Instance;
        const show = rs.spyOn(AppToaster, "show").mockImplementation((() => "") as any);
        rs.spyOn(console, "warn").mockImplementation(() => {});
        const snippet = {frontendVersion: "", snippetVersion: 1, categories: []};
        snippets.set("works", {...snippet, code: ""});
        snippets.set("fails", {...snippet, code: "throw new Error('mistake');"});
        expect(await executeSnippetByName("works")).toBe(true);
        expect(show).not.toHaveBeenCalled();
        expect(await executeSnippetByName("fails")).toBe(false);
        expect(show).toHaveBeenCalledTimes(1);
        rs.restoreAllMocks();
    });

    test("deleting the user's copy of a site snippet brings back the site's", async () => {
        const {snippets, deleteSnippet} = SnippetStore.Instance;
        const site = {code: "site", frontendVersion: "", snippetVersion: 1, categories: [], siteScoped: true};
        rs.spyOn(ApiService.Instance, "clearSnippet").mockResolvedValue(true);
        rs.spyOn(ApiService.Instance, "getSnippets").mockResolvedValue(new Map([["both", site]]));
        for (const name of ["both", "own"]) {
            snippets.set(name, {...site, code: "own", siteScoped: undefined});
            expect(await deleteSnippet(name, true)).toBe(true);
        }
        expect(snippets.get("both")).toEqual(site);
        expect(snippets.has("own")).toBe(false);
        rs.restoreAllMocks();
    });
});
