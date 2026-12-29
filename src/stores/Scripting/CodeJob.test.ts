import {observable} from "mobx";

import {type AppStore, ScriptingStore} from "stores";

/** Lets the pending promise callbacks run. */
function settle() {
    return new Promise(resolve => setTimeout(resolve));
}

describe("code jobs", () => {
    let store: ScriptingStore;
    const globals = globalThis as unknown as Record<string, unknown>;

    beforeEach(() => {
        store = new ScriptingStore({} as AppStore);
    });

    afterEach(() => {
        delete globals.codeJobValue;
    });

    const run = (code: string) => store.startCode(code, {waitMs: 1000});

    test("give what the code returns", async () => {
        const state = await run("await Promise.resolve(); return {sum: 1 + 2, list: [1, 'a', true]};");
        expect(state).toEqual(expect.objectContaining({kind: "code", status: "done", progress: 1, result: {sum: 3, list: [1, "a", true]}, error: null}));
        expect(store.getJob(state.id)).toEqual(state);
    });

    test("give null when the code returns nothing", async () => {
        expect(await run("1 + 1;")).toEqual(expect.objectContaining({status: "done", result: null}));
    });

    test("give a result that is plain JSON", async () => {
        globals.codeJobValue = observable({map: new Map([[5, {x: 1}]]), list: [1, 2]});
        const state = await run("return {nan: NaN, infinite: -Infinity, data: new Float32Array([1, NaN]), missing: undefined, store: codeJobValue};");
        expect(state.result).toEqual({nan: null, infinite: null, data: [1, null], store: {map: {5: {x: 1}}, list: [1, 2]}});
        expect(JSON.parse(JSON.stringify(state.result))).toEqual(state.result);
    });

    test("allow the same object twice, but not an object that contains itself", async () => {
        expect((await run("const point = {x: 1}; return [point, point];")).result).toEqual([{x: 1}, {x: 1}]);
        const state = await run("const item = {}; item.self = item; return {item};");
        expect(state).toEqual(expect.objectContaining({status: "failed", code: "invalid_result", result: null}));
        expect(state.error).toContain("contains itself at item.self");
    });

    test("fail with a clear reason when the code returns something that is not data", async () => {
        const state = await run("class Frame {} return {frames: [new Frame()]};");
        expect(state).toEqual(expect.objectContaining({status: "failed", code: "invalid_result"}));
        expect(state.error).toContain("an object that is not plain data, like a store or an image, at frames[0]");
        expect((await run("return () => 1;")).error).toContain("a function");
    });

    test("fail with the message of an error that the code throws", async () => {
        expect(await run("throw new TypeError('no such image');")).toEqual(expect.objectContaining({status: "failed", code: "code_failed", error: "TypeError: no such image"}));
        expect(await run("missingName;")).toEqual(expect.objectContaining({status: "failed", code: "code_failed", error: expect.stringContaining("missingName")}));
    });

    test("refuse code with a syntax error, before anything runs", () => {
        expect(() => store.startCode("globalThis.codeJobValue = 1; return (;")).toThrow("[invalid_code] SyntaxError");
        expect(globals.codeJobValue).toBeUndefined();
        expect(() => store.startCode("  ")).toThrow("[invalid_code]");
        expect(store.listJobs()).toEqual([]);
    });

    test("run without waiting, and drop the result when they are cancelled", async () => {
        let finish: (value: number) => void = () => {};
        globals.codeJobValue = new Promise<number>(resolve => (finish = resolve));
        const state = await store.startCode("return await codeJobValue;");
        expect(state).toEqual(expect.objectContaining({status: "running", progress: 0}));
        store.cancelJob(state.id);
        finish(7);
        await settle();
        expect(store.getJob(state.id)).toEqual(expect.objectContaining({status: "cancelled", result: null}));
    });

    test("are described", () => {
        expect(store.describe().methods.startCode).toEqual({params: ["code", "options"], job: true});
    });
});
