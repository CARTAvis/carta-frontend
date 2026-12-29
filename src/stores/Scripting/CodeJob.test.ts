import {rs} from "@rstest/core";

import {type AppStore, ScriptingStore} from "stores";

function errorOf(call: () => unknown): unknown {
    try {
        call();
    } catch (err) {
        return err;
    }
    return undefined;
}

describe("code jobs", () => {
    const createStore = (isCodeSnippetsEnabled = true) => new ScriptingStore({preferenceStore: {isCodeSnippetsEnabled}} as unknown as AppStore);

    test("run the code and give its result", async () => {
        const store = createStore();
        expect(await store.startCode("const x = await Promise.resolve([1, NaN]); return {x};", {waitMs: 1000})).toMatchObject({kind: "code", status: "done", progress: 1, result: {x: [1, null]}});
        expect(await store.startCode("1 + 1;", {waitMs: 1000})).toMatchObject({status: "done", result: null});
    });

    test("fail with the error of the code, or when the result cannot be JSON", async () => {
        const store = createStore();
        expect(await store.startCode("await null; throw new RangeError('too far');", {waitMs: 1000})).toMatchObject({status: "failed", code: "code_failed", error: "RangeError: too far"});
        expect(await store.startCode("return {f: () => 1};", {waitMs: 1000})).toMatchObject({status: "failed", code: "invalid_result", errorCode: "ERROR_UNSUPPORTED", error: expect.stringContaining("result.f is a function")});
    });

    test("run nothing when code snippets are off, or when the code cannot be read", () => {
        const spy = rs.fn();
        Object.assign(globalThis, {spyOfCodeJob: spy});
        expect(errorOf(() => createStore(false).startCode("spyOfCodeJob()"))).toMatchObject({reason: "code_disabled"});
        expect(errorOf(() => createStore().startCode("spyOfCodeJob(); return ("))).toMatchObject({reason: "invalid_code", message: expect.stringContaining("SyntaxError")});
        expect(errorOf(() => createStore().startCode(" "))).toMatchObject({reason: "invalid_code"});
        expect(spy).not.toHaveBeenCalled();
    });

    test("drop the result of a cancelled job", async () => {
        const store = createStore();
        const {id} = await store.startCode("await new Promise(resolve => setTimeout(resolve, 10)); return 1;");
        store.cancelJob(id);
        await new Promise(resolve => setTimeout(resolve, 30));
        expect(store.getJob(id)).toMatchObject({status: "cancelled", result: null});
    });
});
