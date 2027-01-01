import {rs} from "@rstest/core";
import {flowResult} from "mobx";

import {UserDataExistsError} from "models/Workspace";
import {AppStore} from "stores";

import {LayoutDialogComponent} from "./LayoutDialogComponent";

describe("LayoutDialogComponent", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("keeps the submitted data type and ignores another save while the request is pending", async () => {
        const layoutStore = {setLayoutToBeSaved: rs.fn(), layoutExists: () => false, saveLayout: rs.fn().mockResolvedValue(true)};
        const dynamicLayoutStore = {saveLayoutMapping: rs.fn()};
        const activeFrame = {dynamicLayout: {ctype: "XY,XY"}};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({layoutStore, dynamicLayoutStore, activeFrame} as unknown as AppStore);
        const component = new LayoutDialogComponent({});
        component["handleInput"]({currentTarget: {value: "New"}} as React.ChangeEvent<HTMLInputElement>);
        component["toggleSaveDynamicLayoutEnable"]();

        const pending = flowResult(component["saveLayout"]());
        activeFrame.dynamicLayout.ctype = "XY,XY,Z";
        await flowResult(component["saveLayout"]());
        await pending;

        expect(layoutStore.saveLayout).toHaveBeenCalledTimes(1);
        expect(dynamicLayoutStore.saveLayoutMapping.mock.calls).toEqual([["New", "XY,XY"]]);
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

    test.each([true, false])("asks before it replaces a layout that another window has saved since (%s)", async isConfirmed => {
        const saveLayout = rs.fn(async (canOverwrite: boolean) => {
            if (!canOverwrite) {
                throw new UserDataExistsError("layout", "New");
            }
            return true;
        });
        const showInteractiveAlert = rs.fn().mockResolvedValue(isConfirmed);
        const layoutStore = {setLayoutToBeSaved: rs.fn(), layoutExists: () => false, saveLayout};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({layoutStore, dynamicLayoutStore: {}, alertStore: {showInteractiveAlert}} as unknown as AppStore);
        const component = new LayoutDialogComponent({});
        component["handleInput"]({currentTarget: {value: "New"}} as React.ChangeEvent<HTMLInputElement>);

        await flowResult(component["saveLayout"]());

        expect(showInteractiveAlert.mock.calls).toEqual([['A layout named "New" already exists. Saving replaces it.']]);
        expect(saveLayout.mock.calls).toEqual(isConfirmed ? [[false], [true]] : [[false]]);
    });

    test.each([
        {name: "New", isSaved: true},
        {name: "New", isSaved: false},
        {name: "Named", isSaved: true},
        {name: "Named", isSaved: false}
    ])("maps the data type to layout $name only when the layout is saved (saved: $isSaved)", async ({name, isSaved}) => {
        const layoutStore = {setLayoutToBeSaved: rs.fn(), layoutExists: (layoutName: string) => layoutName === "Named", saveLayout: rs.fn().mockResolvedValue(isSaved)};
        const dynamicLayoutStore = {saveLayoutMapping: rs.fn()};
        const alertStore = {showInteractiveAlert: rs.fn().mockResolvedValue(true)};
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({layoutStore, dynamicLayoutStore, alertStore, activeFrame: {dynamicLayout: {ctype: "XY,XY"}}} as unknown as AppStore);
        const component = new LayoutDialogComponent({});
        component["handleInput"]({currentTarget: {value: name}} as React.ChangeEvent<HTMLInputElement>);
        component["toggleSaveDynamicLayoutEnable"]();

        await flowResult(component["saveLayout"]());

        expect(layoutStore.saveLayout).toHaveBeenCalledTimes(1);
        expect(dynamicLayoutStore.saveLayoutMapping.mock.calls).toEqual(isSaved ? [[name, "XY,XY"]] : []);
    });
});
