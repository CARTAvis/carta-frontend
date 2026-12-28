import {rs} from "@rstest/core";
import {configure, flowResult} from "mobx";

import {AppStore} from "stores";

configure({safeDescriptors: false});

describe("DynamicLayoutStore.saveLayoutMapping", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    test.each([
        {isAlertVisible: false, alerts: 1},
        {isAlertVisible: true, alerts: 0}
    ])("never maps a layout that does not exist (another alert is shown: $isAlertVisible)", async ({isAlertVisible, alerts}) => {
        const {dynamicLayoutStore} = AppStore.Instance;
        const alertStore = {isAlertVisible, showAlert: rs.fn()};
        const preferenceStore = {existLayoutMapping: {"XY,XY": "Named"}, setPreference: rs.fn()};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({alertStore, preferenceStore, layoutStore: {layoutExists: () => false}} as unknown as AppStore);

        await flowResult(dynamicLayoutStore.saveLayoutMapping("Missing", "XY,XY"));

        expect(preferenceStore.existLayoutMapping).toEqual({"XY,XY": "Named"});
        expect(preferenceStore.setPreference).not.toHaveBeenCalled();
        expect(alertStore.showAlert).toHaveBeenCalledTimes(alerts);
    });
});
