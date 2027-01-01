import {rs} from "@rstest/core";

import {PresetLayout} from "models/Layout/PresetLayout";
import {type AppStore, ScriptingStore} from "stores";

describe("layouts for scripts", () => {
    function createSession({saved = ["Mine"], canStore = true} = {}) {
        const names = [...PresetLayout.PRESETS, ...saved];
        const layoutStore = {
            currentLayoutName: "Default",
            orderedLayoutNames: names,
            numSavedLayouts: saved.length,
            hasPopoutWidget: false,
            layoutExists: (name: string) => names.includes(name),
            applyLayout: rs.fn(() => true),
            setLayoutToBeSaved: rs.fn(),
            saveLayout: rs.fn(async (_canOverwrite: boolean) => canStore),
            removeLayout: rs.fn(async () => canStore)
        };
        return {layoutStore, store: new ScriptingStore({layoutStore} as unknown as AppStore)};
    }

    test("list and apply", () => {
        const {store, layoutStore} = createSession();
        expect(store.listLayouts()).toMatchObject({
            current: "Default",
            layouts: expect.arrayContaining([
                {name: "Cube View", isPreset: true},
                {name: "Mine", isPreset: false}
            ])
        });
        store.applyLayout("Cube View");
        expect(layoutStore.applyLayout).toHaveBeenCalledWith("Cube View");
        expect(() => store.applyLayout("Yours")).toThrow(expect.objectContaining({reason: "unknown_layout", parameter: "name"}));
    });

    test("save a new layout, and replace one only when asked", async () => {
        const {store, layoutStore} = createSession();
        await store.saveLayout("New one");
        expect(layoutStore.setLayoutToBeSaved).toHaveBeenLastCalledWith("New one");
        await expect(store.saveLayout("Mine")).rejects.toMatchObject({reason: "layout_exists", parameter: "name"});
        await store.saveLayout("Mine", {canOverwrite: true});
        expect(layoutStore.saveLayout).toHaveBeenCalledTimes(2);
        for (const name of ["", " ", "a/b", "Default"]) {
            await expect(store.saveLayout(name, {canOverwrite: true})).rejects.toMatchObject({reason: "invalid_name", parameter: "name"});
        }
        layoutStore.hasPopoutWidget = true;
        await expect(store.saveLayout("Other")).rejects.toMatchObject({reason: "save_blocked"});
        const full = createSession({saved: Array.from({length: 10}, (_, i) => `Layout ${i}`)});
        await expect(full.store.saveLayout("One more")).rejects.toMatchObject({reason: "save_blocked"});
        await full.store.saveLayout("Layout 3", {canOverwrite: true});
    });

    test("do not replace a layout that another window has saved since", async () => {
        const {store, layoutStore} = createSession();
        layoutStore.saveLayout.mockRejectedValue(new Error('A layout named "New" already exists.'));
        await expect(store.saveLayout("New")).rejects.toMatchObject({reason: "layout_exists", parameter: "name"});
        expect(layoutStore.saveLayout).toHaveBeenCalledWith(false);
    });

    test("delete a saved layout only", async () => {
        const {store, layoutStore} = createSession();
        await store.deleteLayout("Mine");
        expect(layoutStore.removeLayout).toHaveBeenCalledWith("Mine");
        await expect(store.deleteLayout("Default")).rejects.toMatchObject({reason: "invalid_name"});
        await expect(store.deleteLayout("Yours")).rejects.toMatchObject({reason: "unknown_layout"});
    });

    test("tell when the storage fails", async () => {
        const {store} = createSession({canStore: false});
        await expect(store.saveLayout("New")).rejects.toMatchObject({reason: "storage_failed"});
        await expect(store.deleteLayout("Mine")).rejects.toMatchObject({reason: "storage_failed"});
    });
});
