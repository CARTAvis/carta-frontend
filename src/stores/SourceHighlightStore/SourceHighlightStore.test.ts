import {SourceHighlightStore} from "stores";

describe("SourceHighlightStore", () => {
    const store = SourceHighlightStore.Instance;

    test("limits the boxes per area to a whole number in the valid range", () => {
        expect([store.isBoxLimitEnabled, store.maxBoxesPerArea]).toEqual([true, 3]);
        store.setMaxBoxesPerArea(7.6);
        expect(store.maxBoxesPerArea).toBe(8);
        store.setMaxBoxesPerArea(NaN);
        expect(store.maxBoxesPerArea).toBe(8);
        store.setMaxBoxesPerArea(0);
        expect(store.maxBoxesPerArea).toBe(1);
        store.setMaxBoxesPerArea(1000);
        expect(store.maxBoxesPerArea).toBe(100);
    });

    test("shows all sources only with the highest contrast", () => {
        expect(store.isShowingAllSources).toBe(false);
        store.setMaxContrast(0.99);
        expect(store.isShowingAllSources).toBe(false);
        store.setMaxContrast(1);
        expect(store.isShowingAllSources).toBe(true);
    });
});
