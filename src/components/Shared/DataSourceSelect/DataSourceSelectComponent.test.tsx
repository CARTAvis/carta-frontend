import {rs} from "@rstest/core";
import {fireEvent, render, screen} from "@testing-library/react";

const MOCK_FRAMES = new Map<number, {frameInfo: {fileId: number}; filename: string}>([
    [10, {frameInfo: {fileId: 10}, filename: "a.fits"}],
    [20, {frameInfo: {fileId: 20}, filename: "b.fits"}]
]);

const MOCK_APP_STORE = {
    frameNames: [
        {label: "0: a.fits", value: 10},
        {label: "1: b.fits", value: 20}
    ],
    getFrame: rs.fn((fileId: number) => MOCK_FRAMES.get(fileId))
};

rs.mock("stores", () => ({
    AppStore: {
        // eslint-disable-next-line @typescript-eslint/naming-convention
        get Instance() {
            return MOCK_APP_STORE;
        }
    }
}));

import {DataSourceSelectComponent} from "./DataSourceSelectComponent";

describe("DataSourceSelectComponent", () => {
    beforeEach(() => {
        MOCK_APP_STORE.getFrame.mockClear();
    });

    it("renders options as index: filename in image-list order with the matching value selected", () => {
        render(<DataSourceSelectComponent value={20} onSelect={rs.fn()} data-testid="data-source-select" />);

        const select = screen.getByTestId("data-source-select") as HTMLSelectElement;
        const options = Array.from(select.options);

        expect(options.map(option => option.textContent)).toEqual(["0: a.fits", "1: b.fits"]);
        expect(options.map(option => option.value)).toEqual(["10", "20"]);
        expect(select.value).toBe("20");
    });

    it("calls onSelect with the FrameStore returned by getFrame on change", () => {
        const onSelect = rs.fn();
        render(<DataSourceSelectComponent value={10} onSelect={onSelect} data-testid="data-source-select" />);

        fireEvent.change(screen.getByTestId("data-source-select"), {target: {value: "20"}});

        expect(MOCK_APP_STORE.getFrame).toHaveBeenCalledWith(20);
        expect(onSelect).toHaveBeenCalledWith(MOCK_FRAMES.get(20));
    });

    it("prepends extraOptions before frameNames", () => {
        render(<DataSourceSelectComponent value={-1} onSelect={rs.fn()} extraOptions={[{label: "preview.fits", value: -1}]} data-testid="data-source-select" />);

        const select = screen.getByTestId("data-source-select") as HTMLSelectElement;
        expect(Array.from(select.options).map(option => option.textContent)).toEqual(["preview.fits", "0: a.fits", "1: b.fits"]);
        expect(select.value).toBe("-1");
    });

    it("disables the select when disabled is true", () => {
        render(<DataSourceSelectComponent value={10} onSelect={rs.fn()} disabled={true} data-testid="data-source-select" />);

        expect(screen.getByTestId("data-source-select")).toBeDisabled();
    });
});
