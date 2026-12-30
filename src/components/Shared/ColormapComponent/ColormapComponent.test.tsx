import type * as React from "react";
import {Classes} from "@blueprintjs/core";
import {rs} from "@rstest/core";
import {act, fireEvent, render, screen} from "@testing-library/react";
import {runInAction} from "mobx";

import {PreferenceKeys} from "enums";
import {ApiService} from "services";
import {PreferenceStore} from "stores";

import {ColormapBlock, ColormapComponent} from "./ColormapComponent";
import {CustomColormapComponent} from "./CustomColormapComponent";
import {FavoriteColormapsComponent} from "./FavoriteColormapsComponent";

describe("ColormapComponent hover preview", () => {
    beforeEach(() => {
        rs.useFakeTimers();
    });

    afterEach(() => {
        rs.clearAllTimers();
        rs.useRealTimers();
    });

    test("reports the colormap under the pointer", () => {
        const onColormapHover = rs.fn();
        const onDropdownOpenChange = rs.fn();
        render(<ColormapComponent selectedColormap="inferno" inverted={false} onColormapSelect={rs.fn()} onColormapHover={onColormapHover} onDropdownOpenChange={onDropdownOpenChange} />);

        fireEvent.click(screen.getByTestId("colormap-dropdown"));
        fireEvent.mouseEnter(screen.getByText("viridis"));

        expect(onDropdownOpenChange).toHaveBeenCalledWith(true);
        expect(onColormapHover).toHaveBeenLastCalledWith("viridis");
    });

    test("does not move the keyboard active item when hovering", () => {
        render(<ColormapComponent selectedColormap="inferno" inverted={false} onColormapSelect={rs.fn()} onColormapHover={rs.fn()} />);

        fireEvent.click(screen.getByTestId("colormap-dropdown"));

        const selectedItem = screen.getByRole("menuitem", {name: "inferno"});
        const hoveredItem = screen.getByRole("menuitem", {name: "viridis"});

        expect(selectedItem).toHaveClass(Classes.ACTIVE);
        fireEvent.mouseEnter(hoveredItem);

        expect(selectedItem).toHaveClass(Classes.ACTIVE);
        expect(hoveredItem).not.toHaveClass(Classes.ACTIVE);
    });

    test("does not preview another colormap when the menu opens or its parent is drawn again", () => {
        const onColormapHover = rs.fn();
        const menu = () => <ColormapComponent selectedColormap="inferno" inverted={false} onColormapSelect={rs.fn()} onColormapHover={onColormapHover} isAngle={true} />;
        const {rerender} = render(menu());

        fireEvent.click(screen.getByTestId("colormap-dropdown"));
        rerender(menu());

        expect(onColormapHover.mock.calls.filter(([colormap]) => colormap !== "inferno")).toEqual([]);
    });
});

test("does not preview a colormap when the groups change their order while the menu is closed", () => {
    const onColormapHover = rs.fn();
    const menu = (isAngle: boolean) => <ColormapComponent selectedColormap="inferno" inverted={false} onColormapSelect={rs.fn()} onColormapHover={onColormapHover} isAngle={isAngle} />;
    const {rerender} = render(menu(false));

    rerender(menu(true));

    expect(onColormapHover).not.toHaveBeenCalled();
});

describe("ColormapComponent groups", () => {
    const namesOf = (props: {isAngle?: boolean; enableAdditionalColor?: boolean}) => {
        const {unmount} = render(<ColormapComponent selectedColormap="inferno" inverted={false} onColormapSelect={rs.fn()} {...props} />);
        fireEvent.click(screen.getByTestId("colormap-dropdown"));
        expect(screen.getByText("Cyclic")).toBeInTheDocument();
        const names = screen.getAllByRole("menuitem").map(item => item.textContent);
        unmount();
        return names;
    };

    test("has the cyclic colormaps last, and first for angles", () => {
        const names = namesOf({});
        expect(names.slice(-3)).toEqual(["twilight", "twilight_shifted", "hsv"]);
        expect(names.slice(0, 5)).toEqual(["cividis", "inferno", "magma", "plasma", "viridis"]);
        expect(names).toContain("turbo");

        const forAngles = namesOf({isAngle: true});
        expect(forAngles.slice(0, 3)).toEqual(["twilight", "twilight_shifted", "hsv"]);
        expect(forAngles.slice().sort()).toEqual(names.slice().sort());
    });

    test("has a title for each group", () => {
        render(<ColormapComponent selectedColormap="inferno" inverted={false} onColormapSelect={rs.fn()} />);
        fireEvent.click(screen.getByTestId("colormap-dropdown"));
        for (const title of ["Perceptually uniform", "Sequential", "Diverging", "Miscellaneous", "Qualitative", "Cyclic"]) {
            expect(screen.getByRole("heading", {name: title})).toBeInTheDocument();
        }
    });

    test("has the colors after the cyclic colormaps", () => {
        const names = namesOf({enableAdditionalColor: true});
        expect(names.indexOf("Red")).toBeGreaterThan(names.indexOf("hsv"));
    });
});

describe("favorite colormaps", () => {
    const {preferences} = PreferenceStore.Instance;
    const save = (value: unknown) => runInAction(() => preferences.set(PreferenceKeys.RENDER_CONFIG_FAVORITE_COLORMAPS, value));
    const names = () => screen.getAllByRole("menuitem").map(item => item.textContent);

    afterEach(() => {
        runInAction(() => preferences.delete(PreferenceKeys.RENDER_CONFIG_FAVORITE_COLORMAPS));
        rs.restoreAllMocks();
    });

    test("are first in the menu, and also in their groups", () => {
        save(["twilight", "gray", "unknown", "viridis"]);
        const [onColormapSelect, onColormapHover] = [rs.fn(), rs.fn()];
        render(<ColormapComponent selectedColormap="inferno" inverted={false} onColormapSelect={onColormapSelect} onColormapHover={onColormapHover} isAngle={true} />);
        fireEvent.click(screen.getByTestId("colormap-dropdown"));
        expect(screen.getByRole("heading", {name: "Favorites"})).toBeInTheDocument();
        expect(names().slice(0, 5)).toEqual(["viridis", "gray", "twilight", "twilight", "twilight_shifted"]);
        for (const item of screen.getAllByText("gray")) {
            fireEvent.mouseEnter(item.closest("a")!);
            expect(onColormapHover).toHaveBeenLastCalledWith("gray");
            onColormapHover.mockClear();
        }
        expect(screen.getAllByText("gray")).toHaveLength(2);
        fireEvent.click(screen.getAllByText("gray")[0]);
        expect(onColormapSelect).toHaveBeenCalledWith("gray");
    });

    test("does not preview a colormap when the favorites change", () => {
        const onColormapHover = rs.fn();
        render(<ColormapComponent selectedColormap="inferno" inverted={false} onColormapSelect={rs.fn()} onColormapHover={onColormapHover} />);
        act(() => save(["gray"]));
        expect(onColormapHover).not.toHaveBeenCalled();
    });

    test("are chosen with ticks in a menu that stays open", () => {
        const setPreference = rs.spyOn(ApiService.Instance, "setPreference").mockResolvedValue(true);
        render(<FavoriteColormapsComponent />);
        const dropdown = screen.getByTestId("favorite-colormaps-dropdown");
        expect(dropdown).toHaveTextContent("None");
        fireEvent.click(dropdown);
        const item = (name: string) => screen.getByRole("menuitemcheckbox", {name: new RegExp(`${name}$`)});
        fireEvent.click(item("viridis"));
        fireEvent.click(item("cividis"));
        expect(setPreference).toHaveBeenLastCalledWith(PreferenceKeys.RENDER_CONFIG_FAVORITE_COLORMAPS, ["cividis", "viridis"]);
        expect(dropdown).toHaveTextContent("2 selected");
        expect(item("viridis")).toHaveAttribute("aria-checked", "true");
        fireEvent.click(item("viridis"));
        expect(item("viridis")).toHaveAttribute("aria-checked", "false");
        expect(dropdown).toHaveTextContent("1 selected");
    });
});

describe("favorites with settings", () => {
    const {preferences} = PreferenceStore.Instance;
    const gray = {colormap: "gray", inverted: true, numSteps: 8};
    const styles = {current: gray, onSelect: rs.fn(), onHover: rs.fn()};
    const open = () => {
        render(<ColormapComponent selectedColormap="gray" inverted={true} numSteps={8} onColormapSelect={rs.fn()} styles={styles} />);
        fireEvent.click(screen.getByTestId("colormap-dropdown"));
    };
    const saved = () => preferences.get(PreferenceKeys.RENDER_CONFIG_FAVORITE_COLORMAPS);

    beforeEach(() => {
        rs.spyOn(ApiService.Instance, "setPreference").mockResolvedValue(true);
    });

    afterEach(() => {
        runInAction(() => preferences.delete(PreferenceKeys.RENDER_CONFIG_FAVORITE_COLORMAPS));
        rs.restoreAllMocks();
    });

    test("are added from the image, chosen and removed in the menu", () => {
        runInAction(() => preferences.set(PreferenceKeys.RENDER_CONFIG_FAVORITE_COLORMAPS, ["viridis"]));
        open();
        fireEvent.click(screen.getByText("Add to favorites"));
        expect(saved()).toEqual(["viridis", gray]);
        expect(screen.queryByText("Add to favorites")).not.toBeInTheDocument();

        const item = screen.getByText("gray, inverted, 8 steps");
        fireEvent.mouseEnter(item.closest("a")!);
        expect(styles.onHover).toHaveBeenLastCalledWith(gray);
        fireEvent.click(screen.getAllByRole("button", {name: "Remove from favorites"})[1]);
        expect(saved()).toEqual(["viridis"]);
        expect(styles.onSelect).not.toHaveBeenCalled();

        fireEvent.click(screen.getByText("Add to favorites"));
        fireEvent.click(screen.getByText("gray, inverted, 8 steps"));
        expect(styles.onSelect).toHaveBeenCalledWith(gray);
    });

    test("are only in the menu of an image", () => {
        runInAction(() => preferences.set(PreferenceKeys.RENDER_CONFIG_FAVORITE_COLORMAPS, [gray]));
        render(<ColormapComponent selectedColormap="gray" inverted={false} onColormapSelect={rs.fn()} />);
        fireEvent.click(screen.getByTestId("colormap-dropdown"));
        expect(screen.queryByText("Favorites")).not.toBeInTheDocument();
    });

    test("are removed in the preferences, without a change of the others", () => {
        runInAction(() => preferences.set(PreferenceKeys.RENDER_CONFIG_FAVORITE_COLORMAPS, ["viridis", gray, {colormap: "unknown"}]));
        render(<FavoriteColormapsComponent />);
        const dropdown = screen.getByTestId("favorite-colormaps-dropdown");
        expect(dropdown).toHaveTextContent("2 selected");
        fireEvent.click(dropdown);
        fireEvent.click(screen.getByRole("menuitemcheckbox", {name: /cividis$/}));
        expect(saved()).toEqual(["cividis", "viridis", gray]);
        fireEvent.click(screen.getByRole("menuitemcheckbox", {name: /gray, inverted, 8 steps$/}));
        expect(saved()).toEqual(["cividis", "viridis"]);
    });
});

test("a favorite without settings also leaves the favorites with the cross", () => {
    const {preferences} = PreferenceStore.Instance;
    rs.spyOn(ApiService.Instance, "setPreference").mockResolvedValue(true);
    runInAction(() => preferences.set(PreferenceKeys.RENDER_CONFIG_FAVORITE_COLORMAPS, ["inferno"]));
    render(<ColormapComponent selectedColormap="inferno" inverted={false} onColormapSelect={rs.fn()} />);
    fireEvent.click(screen.getByTestId("colormap-dropdown"));
    expect(screen.getAllByRole("menuitem")[0]).toHaveTextContent("inferno");
    fireEvent.click(screen.getByRole("button", {name: "Remove from favorites"}));
    expect(PreferenceStore.Instance.favoriteColormaps).toEqual([]);
    expect(screen.queryByText("Favorites")).not.toBeInTheDocument();
    expect(screen.getAllByText("inferno")).toHaveLength(1);
    runInAction(() => preferences.delete(PreferenceKeys.RENDER_CONFIG_FAVORITE_COLORMAPS));
    rs.restoreAllMocks();
});

describe("custom colormaps of the user", () => {
    const {preferences} = PreferenceStore.Instance;
    const velocity = {name: "velocity", start: "#0000ff", middle: "#ffffff", end: "#ff0000"};
    const paper = {name: "paper", start: "#ffffff", end: "#000000", gamma: 2.2, numSteps: 8, favorite: true};
    const names = () => screen.getAllByRole("menuitem").map(item => item.textContent);
    const open = (props: Partial<React.ComponentProps<typeof ColormapComponent>> = {}) => {
        render(<ColormapComponent selectedColormap="gray" inverted={false} onColormapSelect={rs.fn()} enableAdditionalColor={true} {...props} />);
        fireEvent.click(screen.getByTestId("colormap-dropdown"));
    };

    beforeEach(() => {
        rs.spyOn(ApiService.Instance, "setPreference").mockResolvedValue(true);
        runInAction(() => preferences.set(PreferenceKeys.RENDER_CONFIG_CUSTOM_COLORMAPS, [velocity, paper, {name: "wrong", start: "x", end: "#fff"}, velocity]));
    });

    afterEach(() => {
        runInAction(() => preferences.delete(PreferenceKeys.RENDER_CONFIG_CUSTOM_COLORMAPS));
        rs.restoreAllMocks();
    });

    test("are at the end of the menu, and the favorites at its start", () => {
        const onCustomSelect = rs.fn();
        open({onCustomSelect});
        expect(names()[0]).toBe("paper");
        expect(names().slice(-3)).toEqual(["velocity", "paper", "Add custom..."]);
        fireEvent.click(screen.getByText("velocity"));
        expect(onCustomSelect).toHaveBeenCalledWith(velocity);
    });

    test("leave the favorites with the cross", () => {
        open();
        // Only the item in the favorites has the cross.
        fireEvent.click(screen.getByRole("button", {name: "Remove from favorites"}));
        expect(names()[0]).not.toBe("paper");
        expect(names().slice(-3)).toEqual(["velocity", "paper", "Add custom..."]);
        expect(PreferenceStore.Instance.customColormaps[1].favorite).toBeUndefined();
    });

    test("have an item for colors that are not in the list", () => {
        open({selectedColormap: "custom", custom: {start: "#000000", end: "#00ff00"}});
        expect(names().slice(-4)).toEqual(["custom", "velocity", "paper", "Add custom..."]);
    });

    test("have no such item for the colors of the list", () => {
        open({selectedColormap: "custom", custom: {start: "#0000FF", middle: "#ffffff", end: "#ff0000", gamma: 1}});
        expect(names().slice(-3)).toEqual(["velocity", "paper", "Add custom..."]);
        expect(names()).not.toContain("custom");
    });

    test("are not in the menus without colors of their own, such as that of the contours", () => {
        open({enableAdditionalColor: false});
        expect(names()).not.toContain("paper");
        expect(names()).not.toContain("Add custom...");
    });

    test("get a favorite with a tick in the preferences", () => {
        render(<FavoriteColormapsComponent />);
        const dropdown = screen.getByTestId("favorite-colormaps-dropdown");
        expect(dropdown).toHaveTextContent("1 selected");
        fireEvent.click(dropdown);
        fireEvent.click(screen.getByRole("menuitemcheckbox", {name: /velocity$/}));
        expect(dropdown).toHaveTextContent("2 selected");
        expect(PreferenceStore.Instance.customColormaps.map(custom => custom.favorite)).toEqual([true, true]);
    });
});

test("the middle color starts as the color that is there, and can be removed", () => {
    const onChange = rs.fn();
    const custom = {start: "#000000", end: "#ffffff", gamma: 2.2};
    const {rerender} = render(<CustomColormapComponent custom={custom} onChange={onChange} />);
    fireEvent.click(screen.getByTestId("custom-colormap-add-middle"));
    expect(onChange).toHaveBeenLastCalledWith({...custom, middle: "#bababa"});
    rerender(<CustomColormapComponent custom={{...custom, middle: "#bababa"}} onChange={onChange} />);
    fireEvent.click(screen.getByRole("button", {name: "Remove the middle color"}));
    expect(onChange).toHaveBeenLastCalledWith({...custom, middle: ""});
    fireEvent.change(screen.getByTestId("custom-colormap-midtones"), {target: {value: "1"}});
    expect(onChange).toHaveBeenLastCalledWith({...custom, middle: "#bababa", gamma: 1});
});

test("a search finds colormaps by a part of their name, and shows only the titles of their groups", () => {
    const onColormapSelect = rs.fn();
    render(<ColormapComponent selectedColormap="inferno" inverted={false} onColormapSelect={onColormapSelect} enableAdditionalColor={true} />);
    fireEvent.click(screen.getByTestId("colormap-dropdown"));
    const search = screen.getByRole("combobox");
    fireEvent.change(search, {target: {value: " YLO"}});
    expect(screen.getAllByRole("menuitem").map(item => item.textContent)).toEqual(["YlOrBr", "YlOrRd"]);
    expect(screen.getAllByRole("heading").map(title => title.textContent)).toEqual(["Sequential"]);
    expect(screen.queryByText("Add custom...")).not.toBeInTheDocument();
    fireEvent.change(search, {target: {value: "nothing"}});
    expect(screen.getByText("No results")).toBeInTheDocument();
    fireEvent.change(search, {target: {value: "ylorr"}});
    fireEvent.click(screen.getByText("YlOrRd"));
    expect(onColormapSelect.mock.calls[0][0]).toBe("YlOrRd");
});

test("a colormap with steps shows them, if there is room", () => {
    const steps = (numSteps: number, colormap = "viridis") => {
        const {container, unmount} = render(<ColormapBlock colormap={colormap} inverted={true} numSteps={numSteps} />);
        const places = [...container.firstElementChild!.children].map(step => (step as HTMLElement).style.backgroundPosition.split("% ")[0]);
        expect((container.firstElementChild as HTMLElement).style.transform).toBe("scaleX(-1)");
        unmount();
        return places;
    };
    expect(steps(3)).toEqual(["0", "50", "100"]);
    expect(steps(2, "Red")).toEqual(["0", "100"]);
    expect(steps(0)).toEqual([]);
    expect(steps(64)).toEqual([]);
});
