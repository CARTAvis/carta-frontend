import {rs} from "@rstest/core";
import {fireEvent, render, screen} from "@testing-library/react";

const MOCK_FRAMES = new Map<number, {id: number; isPreview: boolean; filename: string}>([
    [10, {id: 10, isPreview: false, filename: "a.fits"}],
    [20, {id: 20, isPreview: false, filename: "b.fits"}]
]);

const MOCK_APP_STORE = {
    frameNames: [
        {label: "0: a.fits", value: 10},
        {label: "1: b.fits", value: 20}
    ],
    getFrame: rs.fn((fileId: number) => MOCK_FRAMES.get(fileId)),
    activeImage: null as {type: number; store: {baseFrame: {id: number}}} | null
};

rs.mock("stores", () => ({
    AppStore: {
        // eslint-disable-next-line @typescript-eslint/naming-convention
        get Instance() {
            return MOCK_APP_STORE;
        }
    }
}));

import {ImageType} from "enums";

import {DataSourceSelectComponent} from "./DataSourceSelectComponent";

describe("DataSourceSelectComponent", () => {
    beforeEach(() => {
        MOCK_APP_STORE.getFrame.mockClear();
        MOCK_APP_STORE.activeImage = null;
    });

    it("renders options as index: filename in image-list order with the matching value selected", () => {
        render(<DataSourceSelectComponent frame={MOCK_FRAMES.get(20)} onSelect={rs.fn()} data-testid="data-source-select" />);

        const select = screen.getByTestId("data-source-select") as HTMLSelectElement;
        const options = Array.from(select.options);

        expect(options.map(option => option.textContent)).toEqual(["0: a.fits", "1: b.fits"]);
        expect(options.map(option => option.value)).toEqual(["10", "20"]);
        expect(select.value).toBe("20");
    });

    it("calls onSelect with the FrameStore returned by getFrame on change", () => {
        const onSelect = rs.fn();
        render(<DataSourceSelectComponent frame={MOCK_FRAMES.get(10)} onSelect={onSelect} data-testid="data-source-select" />);

        fireEvent.change(screen.getByTestId("data-source-select"), {target: {value: "20"}});

        expect(MOCK_APP_STORE.getFrame).toHaveBeenCalledWith(20);
        expect(onSelect).toHaveBeenCalledWith(MOCK_FRAMES.get(20));
    });

    it("shows a PV preview outside the image list and lets the user switch back to a loaded image", () => {
        const preview = {id: -2, filename: "preview.fits", isPreview: true};
        const onSelect = rs.fn();
        const {rerender} = render(<DataSourceSelectComponent frame={preview} onSelect={onSelect} data-testid="data-source-select" />);
        const select = screen.getByTestId("data-source-select") as HTMLSelectElement;
        expect(select.value).toBe("-2");
        expect(select.selectedOptions[0].textContent).toBe("preview.fits");

        fireEvent.change(select, {target: {value: "20"}});
        expect(onSelect).toHaveBeenCalledWith(MOCK_FRAMES.get(20));
        rerender(<DataSourceSelectComponent frame={MOCK_FRAMES.get(20)} onSelect={onSelect} data-testid="data-source-select" />);
        expect(select.value).toBe("20");
        expect(select.options).toHaveLength(2);
    });

    it("lets the user pick the base image of the active color blended image", () => {
        MOCK_APP_STORE.activeImage = {type: ImageType.COLOR_BLENDING, store: {baseFrame: {id: 10}}};
        const onSelect = rs.fn();
        render(<DataSourceSelectComponent frame={MOCK_FRAMES.get(10)} onSelect={onSelect} data-testid="data-source-select" />);
        const select = screen.getByTestId("data-source-select") as HTMLSelectElement;

        expect(select.selectedOptions[0].textContent).toBe("0: a.fits");
        // The base image must not be the selected option, or picking it sends no change event.
        expect(select.value).not.toBe("10");
        fireEvent.change(select, {target: {value: "10"}});
        expect(onSelect).toHaveBeenCalledWith(MOCK_FRAMES.get(10));
    });

    it("disables the select when disabled is true", () => {
        render(<DataSourceSelectComponent frame={MOCK_FRAMES.get(10)} onSelect={rs.fn()} disabled={true} data-testid="data-source-select" />);

        expect(screen.getByTestId("data-source-select")).toBeDisabled();
    });
});
