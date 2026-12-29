import {Classes} from "@blueprintjs/core";
import {rs} from "@rstest/core";
import {fireEvent, render, screen} from "@testing-library/react";

import {ColormapComponent} from "./ColormapComponent";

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
        expect(screen.getByText("Cyclic, for angles")).toBeInTheDocument();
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
        for (const title of ["Perceptually uniform", "Sequential", "Diverging, around a middle value", "Rainbow and others", "Cyclic, for angles"]) {
            expect(screen.getByRole("heading", {name: title})).toBeInTheDocument();
        }
    });

    test("has the colors after the cyclic colormaps", () => {
        const names = namesOf({enableAdditionalColor: true});
        expect(names.indexOf("Red")).toBeGreaterThan(names.indexOf("hsv"));
    });
});
