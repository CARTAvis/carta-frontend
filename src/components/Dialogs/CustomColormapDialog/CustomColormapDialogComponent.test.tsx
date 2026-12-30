import {rs} from "@rstest/core";
import {fireEvent, render, screen} from "@testing-library/react";
import {runInAction} from "mobx";

import {DialogId, PreferenceKeys} from "enums";
import {ApiService} from "services";
import {AppStore} from "stores";

import {CustomColormapDialogComponent} from "./CustomColormapDialogComponent";

describe("CustomColormapDialogComponent", () => {
    const {preferenceStore, dialogStore} = AppStore.Instance;
    const saved = () => preferenceStore.preferences.get(PreferenceKeys.RENDER_CONFIG_CUSTOM_COLORMAPS);

    beforeEach(() => {
        rs.spyOn(ApiService.Instance, "setPreference").mockResolvedValue(true);
        dialogStore.showDialog(DialogId.CustomColormap);
        render(<CustomColormapDialogComponent />);
    });

    afterEach(() => {
        dialogStore.hideDialog(DialogId.CustomColormap);
        runInAction(() => preferenceStore.preferences.delete(PreferenceKeys.RENDER_CONFIG_CUSTOM_COLORMAPS));
        rs.restoreAllMocks();
    });

    const enter = (testId: string, value: string) => {
        const input = screen.getByTestId<HTMLInputElement>(testId);
        fireEvent.change(input, {target: {value}});
        fireEvent.blur(input);
        return input;
    };

    test("adds, changes and deletes colormaps", () => {
        fireEvent.click(screen.getByTestId("custom-colormap-add"));
        expect(saved()).toEqual([{name: "custom 1", start: "#000000", end: "#ffffff"}]);
        enter("custom-colormap-name", " paper ");
        enter("custom-colormap-steps", "8");
        fireEvent.change(screen.getByTestId("custom-colormap-midtones"), {target: {value: "2.2"}});
        fireEvent.click(screen.getByRole("button", {name: "Favorite paper"}));
        const paper = {name: "paper", start: "#000000", end: "#ffffff", gamma: 2.2, numSteps: 8, favorite: true};
        expect(saved()).toEqual([paper]);

        // The new one is selected.
        fireEvent.click(screen.getByTestId("custom-colormap-add"));
        enter("custom-colormap-steps", "4");
        const second = {name: "custom 2", start: "#000000", end: "#ffffff", numSteps: 4};
        expect(saved()).toEqual([paper, second]);
        fireEvent.click(screen.getByRole("button", {name: "Delete paper"}));
        expect(saved()).toEqual([second]);
    });

    test("puts back an empty name and a name of another colormap", () => {
        fireEvent.click(screen.getByTestId("custom-colormap-add"));
        fireEvent.click(screen.getByTestId("custom-colormap-add"));
        expect(enter("custom-colormap-name", "custom 1").value).toBe("custom 2");
        expect(enter("custom-colormap-name", " ").value).toBe("custom 2");
        expect(preferenceStore.customColormaps.map(({name}) => name)).toEqual(["custom 1", "custom 2"]);
    });
});
