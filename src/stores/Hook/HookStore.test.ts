import {rs} from "@rstest/core";

import {LogStore} from "stores/LogStore/LogStore";

import {HookStore} from "./HookStore";

describe("HookStore core", () => {
    let store: HookStore;

    beforeEach(() => {
        store = HookStore.Instance;
        store.clear();
        rs.restoreAllMocks();
    });

    test("set registers a hook discoverable via has/list", () => {
        const handler = rs.fn();
        store.set("a", "fileLoaded", handler);
        expect(store.has("a")).toBe(true);
        expect(store.list()).toEqual([{id: "a", event: "fileLoaded", options: undefined}]);
    });

    test("trigger dispatches only to hooks registered for that event", () => {
        const onLoad = rs.fn();
        const onClose = rs.fn();
        store.set("load", "fileLoaded", onLoad);
        store.set("close", "fileClosed", onClose);

        store.trigger("fileLoaded", {fileId: 7});

        expect(onLoad).toHaveBeenCalledTimes(1);
        expect(onLoad).toHaveBeenCalledWith({fileId: 7});
        expect(onClose).not.toHaveBeenCalled();
    });

    test("a handler that sets its own hook again runs once per event", () => {
        let calls = 0;
        const register = () =>
            store.set("self", "fileLoaded", () => {
                if (++calls < 10) {
                    register();
                }
            });
        register();

        store.trigger("fileLoaded");
        expect(calls).toBe(1);
    });

    test("re-set with same id replaces the prior handler", () => {
        const first = rs.fn();
        const second = rs.fn();
        store.set("x", "fileLoaded", first);
        store.set("x", "fileLoaded", second);

        store.trigger("fileLoaded", {});

        expect(first).not.toHaveBeenCalled();
        expect(second).toHaveBeenCalledTimes(1);
        expect(store.list()).toHaveLength(1);
    });

    test("delete and clear remove hooks", () => {
        store.set("a", "fileLoaded", rs.fn());
        store.set("b", "fileClosed", rs.fn());
        store.delete("a");
        expect(store.has("a")).toBe(false);
        expect(store.has("b")).toBe(true);
        store.clear();
        expect(store.list()).toHaveLength(0);
    });

    test("a throwing handler is isolated; other hooks still fire and nothing throws", () => {
        const errorSpy = rs.spyOn(LogStore.Instance, "addError").mockImplementation(() => {});
        rs.spyOn(console, "error").mockImplementation(() => {});
        const boom = rs.fn(() => {
            throw new Error("boom");
        });
        const ok = rs.fn();
        store.set("boom", "fileLoaded", boom);
        store.set("ok", "fileLoaded", ok);

        expect(() => store.trigger("fileLoaded", {})).not.toThrow();
        expect(ok).toHaveBeenCalledTimes(1);
        expect(errorSpy).toHaveBeenCalled();
    });

    test("a rejecting async handler is isolated and logged", async () => {
        const errorSpy = rs.spyOn(LogStore.Instance, "addError").mockImplementation(() => {});
        rs.spyOn(console, "error").mockImplementation(() => {});
        store.set("reject", "fileLoaded", async () => {
            throw new Error("async boom");
        });

        store.trigger("fileLoaded", {});
        await Promise.resolve();
        await Promise.resolve();

        expect(errorSpy).toHaveBeenCalled();
    });
});

describe("HookStore rate-control", () => {
    let store: HookStore;

    beforeEach(() => {
        rs.useFakeTimers();
        store = HookStore.Instance;
        store.clear();
        rs.restoreAllMocks();
    });

    afterEach(() => {
        rs.runOnlyPendingTimers();
        rs.useRealTimers();
    });

    test("debounce coalesces rapid triggers into a single trailing call with the latest payload", () => {
        const handler = rs.fn();
        store.set("d", "cursorMoved", handler, {debounce: 200});

        store.trigger("cursorMoved", {n: 1});
        store.trigger("cursorMoved", {n: 2});
        store.trigger("cursorMoved", {n: 3});
        expect(handler).not.toHaveBeenCalled(); // lodash debounce default leading:false

        rs.advanceTimersByTime(200);
        expect(handler).toHaveBeenCalledTimes(1);
        expect(handler).toHaveBeenCalledWith({n: 3});
    });

    test("throttle fires leading immediately then trailing after the window", () => {
        const handler = rs.fn();
        store.set("t", "zoomChanged", handler, {throttle: {wait: 100}});

        store.trigger("zoomChanged", {z: 1}); // leading
        expect(handler).toHaveBeenCalledTimes(1);
        store.trigger("zoomChanged", {z: 2});
        store.trigger("zoomChanged", {z: 3});
        rs.advanceTimersByTime(100); // trailing
        expect(handler).toHaveBeenCalledTimes(2);
        expect(handler).toHaveBeenLastCalledWith({z: 3});
    });

    test("debounce with leading:true fires immediately", () => {
        const handler = rs.fn();
        store.set("dl", "panChanged", handler, {debounce: {wait: 50, leading: true, trailing: false}});
        store.trigger("panChanged", {});
        expect(handler).toHaveBeenCalledTimes(1);
        rs.advanceTimersByTime(50);
        expect(handler).toHaveBeenCalledTimes(1); // trailing disabled
    });

    test("delete cancels a pending debounced call", () => {
        const handler = rs.fn();
        store.set("d", "cursorMoved", handler, {debounce: 200});
        store.trigger("cursorMoved", {});
        store.delete("d");
        rs.advanceTimersByTime(500);
        expect(handler).not.toHaveBeenCalled();
    });

    test("re-set cancels the previous wrapper's pending timer", () => {
        const first = rs.fn();
        const second = rs.fn();
        store.set("d", "cursorMoved", first, {debounce: 200});
        store.trigger("cursorMoved", {});
        store.set("d", "cursorMoved", second, {debounce: 200});
        rs.advanceTimersByTime(500);
        expect(first).not.toHaveBeenCalled();
        expect(second).not.toHaveBeenCalled(); // second was never triggered
    });

    test("supplying both debounce and throttle warns and uses debounce", () => {
        const warnSpy = rs.spyOn(console, "warn").mockImplementation(() => {});
        const handler = rs.fn();
        store.set("both", "cursorMoved", handler, {debounce: 100, throttle: 100});
        expect(warnSpy).toHaveBeenCalled();

        store.trigger("cursorMoved", {});
        expect(handler).not.toHaveBeenCalled(); // debounce: no leading call
        rs.advanceTimersByTime(100);
        expect(handler).toHaveBeenCalledTimes(1);
    });

    test("warns about an event that does not exist, such as a typo", () => {
        const warn = rs.spyOn(console, "warn").mockImplementation(() => {});
        HookStore.Instance.set("ok", "fileLoaded", () => {});
        expect(warn).not.toHaveBeenCalled();
        HookStore.Instance.set("typo", "fileLoadedd", () => {});
        expect(warn).toHaveBeenCalledWith(expect.stringContaining("fileLoadedd"));
    });
});
