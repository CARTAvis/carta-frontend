import {observable} from "mobx";

import {asyncFunctionOf, toPlainJson} from "./code";

class Store {
    name = "store";
}

describe("toPlainJson", () => {
    test("keeps JSON values, and turns other holders of values into them", () => {
        expect(toPlainJson(undefined)).toBeNull();
        expect(toPlainJson({a: [1, NaN, "x", true, null], b: undefined, c: {d: Infinity}})).toEqual({a: [1, null, "x", true, null], c: {d: null}});
        expect(
            toPlainJson({
                map: new Map([[1, "one"]]),
                set: new Set([1, 2]),
                typed: new Float32Array([0.5, NaN]),
                date: new Date(0)
            })
        ).toEqual({map: {1: "one"}, set: [1, 2], typed: [0.5, null], date: "1970-01-01T00:00:00.000Z"});
        expect(toPlainJson({object: observable({list: [1]}), map: observable.map([["a", 1]])})).toEqual({object: {list: [1]}, map: {a: 1}});
    });

    test("names the path of a value that cannot be JSON", () => {
        expect(() => toPlainJson({images: [1, new Store()]})).toThrow("result.images[1] is a Store");
        expect(() => toPlainJson({"a b": () => 1})).toThrow('result["a b"] is a function');
        const loop: Record<string, unknown> = {};
        loop.self = {loop};
        expect(() => toPlainJson(loop)).toThrow("result.self.loop holds itself");
        // The same object twice is no loop.
        const shared = {a: 1};
        expect(toPlainJson([shared, shared])).toEqual([{a: 1}, {a: 1}]);
    });
});

test("asyncFunctionOf runs code with await, and refuses code that cannot be read", async () => {
    expect(await asyncFunctionOf("const x = await Promise.resolve(2); return x + 1;")()).toBe(3);
    expect(() => asyncFunctionOf("return (")).toThrow(SyntaxError);
});
