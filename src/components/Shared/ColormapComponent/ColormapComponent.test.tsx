import {Classes} from "@blueprintjs/core";
import {rs} from "@rstest/core";
import {act, fireEvent, render, screen} from "@testing-library/react";
import {runInAction} from "mobx";

import {PreferenceKeys} from "enums";
import {ApiService} from "services";
import {PreferenceStore} from "stores";

import {ColormapBlock, ColormapComponent} from "./ColormapComponent";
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
        for (const title of ["Perceptually uniform", "Sequential", "Diverging", "Rainbow and others", "Qualitative", "Cyclic"]) {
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

    test("are first in the menu, and not again in their groups", () => {
        save(["twilight", "gray", "unknown", "viridis"]);
        render(<ColormapComponent selectedColormap="inferno" inverted={false} onColormapSelect={rs.fn()} isAngle={true} />);
        fireEvent.click(screen.getByTestId("colormap-dropdown"));
        expect(screen.getByRole("heading", {name: "Favorites"})).toBeInTheDocument();
        expect(names().slice(0, 5)).toEqual(["viridis", "gray", "twilight", "twilight_shifted", "hsv"]);
        expect(names().filter(name => name === "gray")).toHaveLength(1);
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

test("a search finds colormaps by a part of their name, and shows only the titles of their groups", () => {
    const onColormapSelect = rs.fn();
    render(<ColormapComponent selectedColormap="inferno" inverted={false} onColormapSelect={onColormapSelect} enableAdditionalColor={true} />);
    fireEvent.click(screen.getByTestId("colormap-dropdown"));
    const search = screen.getByRole("combobox");
    fireEvent.change(search, {target: {value: " YLO"}});
    expect(screen.getAllByRole("menuitem").map(item => item.textContent)).toEqual(["YlOrBr", "YlOrRd"]);
    expect(screen.getAllByRole("heading").map(title => title.textContent)).toEqual(["Sequential"]);
    expect(screen.queryByText("Color panel")).not.toBeInTheDocument();
    fireEvent.change(search, {target: {value: "nothing"}});
    expect(screen.getByText("No results")).toBeInTheDocument();
    fireEvent.change(search, {target: {value: "ylorr"}});
    fireEvent.click(screen.getByText("YlOrRd"));
    expect(onColormapSelect.mock.calls[0][0]).toBe("YlOrRd");
});

test("a colormap with steps shows them, if there is room", () => {
    const steps = (numColors: number, colormap = "viridis") => {
        const {container, unmount} = render(<ColormapBlock colormap={colormap} inverted={true} numColors={numColors} />);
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
