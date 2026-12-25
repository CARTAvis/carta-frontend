import {rs} from "@rstest/core";
import {flowResult} from "mobx";

import {AppStore} from "stores";

import {LayoutDialogComponent} from "./LayoutDialogComponent";

describe("LayoutDialogComponent", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    test.each(["Named", "Named ", " Named"])("asks before it replaces a layout with the name '%s'", async name => {
        const layoutStore = {setLayoutToBeSaved: rs.fn(), layoutExists: (layoutName: string) => layoutName === "Named", saveLayout: rs.fn()};
        const showInteractiveAlert = rs.fn().mockResolvedValue(false);
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({layoutStore, dynamicLayoutStore: {}, alertStore: {showInteractiveAlert}} as unknown as AppStore);
        const component = new LayoutDialogComponent({});
        component["handleInput"]({currentTarget: {value: name}} as React.ChangeEvent<HTMLInputElement>);

        await flowResult(component["saveLayout"]());

        expect(showInteractiveAlert).toHaveBeenCalledWith("Are you sure to overwrite the existing layout Named?");
        expect(layoutStore.saveLayout).not.toHaveBeenCalled();
    });
});
