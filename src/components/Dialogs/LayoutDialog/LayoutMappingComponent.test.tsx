import {rs} from "@rstest/core";
import {act, fireEvent, render, screen} from "@testing-library/react";
import {configure, flowResult, runInAction} from "mobx";
import {Observer} from "mobx-react";

import {PreferenceKeys} from "enums";
import {ApiService} from "services";
import {AppStore, type FrameStore, INITIAL_LAYOUT_ITEM} from "stores";

import {LayoutMappingComponent} from "./LayoutDialogComponent";

configure({safeDescriptors: false});

const CTYPE = "XY,XY";

describe("LayoutMappingComponent", () => {
    const appStore = AppStore.Instance;
    const {alertStore, dynamicLayoutStore, layoutStore, preferenceStore} = appStore;

    const activeFrame = {
        get dynamicLayout() {
            return {ctype: CTYPE, layoutName: preferenceStore.existLayoutMapping[CTYPE] ?? INITIAL_LAYOUT_ITEM};
        }
    } as FrameStore;

    const setState = (layoutNames: string[], mapping: {[key: string]: string}) =>
        runInAction(() => {
            layoutStore["layouts"] = Object.fromEntries(layoutNames.map(name => [name, {}]));
            preferenceStore.preferences.set(PreferenceKeys.LAYOUT_DYNAMIC_LAYOUT, mapping);
        });

    /** Gives the component its props in the way that the dialogs do. */
    const renderDialog = () =>
        act(async () => void render(<Observer>{() => <LayoutMappingComponent orderedLayoutNames={layoutStore.orderedLayoutNames} existLayoutMapping={preferenceStore.existLayoutMapping} activeFrame={activeFrame} />}</Observer>));

    beforeEach(() => {
        rs.spyOn(ApiService.Instance, "setPreference").mockResolvedValue(true);
        rs.spyOn(layoutStore, "applyLayout").mockReturnValue(true);
    });

    afterEach(() => {
        rs.restoreAllMocks();
    });

    test("shows a layout that is saved for the data type while the dialog is open", async () => {
        setState(["Named"], {});
        await renderDialog();
        expect(screen.getByRole("combobox")).toHaveValue(INITIAL_LAYOUT_ITEM);

        await act(async () => void (await flowResult(dynamicLayoutStore.saveLayoutMapping("Named", CTYPE))));

        expect(screen.getByRole("combobox")).toHaveValue("Named");
    });

    test("shows the new name of a renamed layout", async () => {
        setState(["Named"], {[CTYPE]: "Named"});
        await renderDialog();

        await act(async () =>
            runInAction(() => {
                layoutStore["layouts"] = {Renamed: {}};
                dynamicLayoutStore.modifyLayoutMapping("Named", "Renamed");
            })
        );

        expect(screen.getByRole("combobox")).toHaveValue("Renamed");
    });

    test("shows the layout that the user selects", async () => {
        setState(["Named", "Other"], {[CTYPE]: "Named"});
        await renderDialog();

        await act(async () => void fireEvent.change(screen.getByRole("combobox"), {target: {value: "Other"}}));

        expect(preferenceStore.existLayoutMapping).toEqual({[CTYPE]: "Other"});
        expect(screen.getByRole("combobox")).toHaveValue("Other");
    });

    test.each([
        {isConfirmed: false, shown: "Named"},
        {isConfirmed: true, shown: INITIAL_LAYOUT_ITEM}
    ])("changes to the initial layout only when the user confirms it (confirmed: $isConfirmed)", async ({isConfirmed, shown}) => {
        rs.spyOn(alertStore, "showInteractiveAlert").mockResolvedValue(isConfirmed);
        setState(["Named"], {[CTYPE]: "Named"});
        await renderDialog();

        await act(async () => void fireEvent.change(screen.getByRole("combobox"), {target: {value: INITIAL_LAYOUT_ITEM}}));

        expect(alertStore.showInteractiveAlert).toHaveBeenCalledTimes(1);
        expect(screen.getByRole("combobox")).toHaveValue(shown);
    });
});
