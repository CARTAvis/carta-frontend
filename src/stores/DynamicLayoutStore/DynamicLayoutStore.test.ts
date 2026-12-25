import {rs} from "@rstest/core";

const MOCK_APP_STORE = rs.hoisted(() => ({
    layoutStore: {applyLayout: rs.fn(), layoutExists: rs.fn((name: string) => name === "3D Cube"), hasPopoutWidget: false},
    preferenceStore: {isDynamicLayoutEnabled: true}
}));

rs.mock("stores", () => ({AppStore: {Instance: MOCK_APP_STORE}, PreferenceStore: {Instance: MOCK_APP_STORE.preferenceStore}}));
rs.mock("components/Shared", () => ({AppToaster: {show: rs.fn()}, ErrorToast: rs.fn()}));

import {runInAction} from "mobx";

import {DynamicLayoutStore} from "./DynamicLayoutStore";

describe("applyMatchedLayout", () => {
    const {layoutStore, preferenceStore} = MOCK_APP_STORE;
    const dynamicLayoutStore = DynamicLayoutStore.Instance;
    const setLayoutName = (name: string | null) =>
        runInAction(() => {
            dynamicLayoutStore.dynamicLayoutName = name;
        });

    beforeEach(() => {
        rs.clearAllMocks();
        layoutStore.hasPopoutWidget = false;
        preferenceStore.isDynamicLayoutEnabled = true;
        setLayoutName("3D Cube");
    });

    test("applies the matched layout", () => {
        dynamicLayoutStore.applyMatchedLayout();
        expect(layoutStore.applyLayout).toHaveBeenCalledExactlyOnceWith("3D Cube");
    });

    test("keeps the layout while a widget is popped out", () => {
        layoutStore.hasPopoutWidget = true;
        dynamicLayoutStore.applyMatchedLayout();
        expect(layoutStore.applyLayout).not.toHaveBeenCalled();
    });

    test("keeps the layout when dynamic layout is off or no saved layout matches", () => {
        preferenceStore.isDynamicLayoutEnabled = false;
        dynamicLayoutStore.applyMatchedLayout();
        preferenceStore.isDynamicLayoutEnabled = true;
        for (const name of [null, "Initial Layout"]) {
            setLayoutName(name);
            dynamicLayoutStore.applyMatchedLayout();
        }
        expect(layoutStore.applyLayout).not.toHaveBeenCalled();
    });
});
