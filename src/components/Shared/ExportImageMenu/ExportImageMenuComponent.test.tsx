import {PopoverNext} from "@blueprintjs/core";
import {type MockInstance, rs} from "@rstest/core";
import {act, fireEvent, render, screen} from "@testing-library/react";

import {AppStore} from "stores";

import {ExportImageMenuComponent} from "./ExportImageMenuComponent";

describe("ExportImageMenuComponent", () => {
    let mockExportImage: MockInstance<AppStore["exportImage"]>;
    let mockExportSvgImage: MockInstance<AppStore["exportSvgImage"]>;
    let mockExportPdfImage: MockInstance<AppStore["exportPdfImage"]>;

    beforeEach(() => {
        mockExportImage = rs.spyOn(AppStore.Instance, "exportImage").mockResolvedValue(undefined);
        mockExportSvgImage = rs.spyOn(AppStore.Instance, "exportSvgImage").mockResolvedValue(undefined);
        mockExportPdfImage = rs.spyOn(AppStore.Instance, "exportPdfImage").mockResolvedValue(undefined);
    });

    afterEach(() => {
        act(() => AppStore.Instance.setIsExportingImage(false));
        rs.restoreAllMocks();
    });

    test("disables the export buttons while exporting", () => {
        render(<ExportImageMenuComponent />);
        act(() => AppStore.Instance.setIsExportingImage(true));
        for (const button of screen.getAllByRole("button")) {
            expect(button).toBeDisabled();
            fireEvent.click(button);
        }
        expect(mockExportImage).not.toHaveBeenCalled();
        expect(mockExportSvgImage).not.toHaveBeenCalled();
        expect(mockExportPdfImage).not.toHaveBeenCalled();
        act(() => AppStore.Instance.setIsExportingImage(false));
        screen.getAllByRole("button").forEach(button => expect(button).toBeEnabled());
    });

    test("renders resolution radios and a button for each format", () => {
        render(<ExportImageMenuComponent />);

        expect(screen.getByRole("heading", {name: "Resolution"})).toBeInTheDocument();

        const radios = screen.getAllByRole("radio");
        expect(radios).toHaveLength(3);
        expect(radios[0]).toBeChecked();
        expect(screen.getAllByRole("button").map(button => button.textContent)).toEqual(["PNG", "SVG", "PDF"]);
    });

    test("calls the export of the clicked format with the chosen resolution", () => {
        render(<ExportImageMenuComponent />);
        const exports = [
            ["PNG", mockExportImage],
            ["SVG", mockExportSvgImage],
            ["PDF", mockExportPdfImage]
        ] as const;
        for (const [name, mockExport] of exports) {
            fireEvent.click(screen.getByRole("button", {name}));
            expect(mockExport.mock.calls).toEqual([[1]]);
        }
        fireEvent.click(screen.getByRole("radio", {name: "400%"}));
        for (const [name, mockExport] of exports) {
            fireEvent.click(screen.getByRole("button", {name}));
            expect(mockExport.mock.calls).toEqual([[1], [4]]);
        }
    });

    test.each(["PNG", "SVG", "PDF"])("closes the popover when %s export is clicked, but not when a resolution is chosen", name => {
        const onInteraction = rs.fn();
        render(
            <PopoverNext content={<ExportImageMenuComponent />} isOpen={true} onInteraction={onInteraction} usePortal={false}>
                <button>target</button>
            </PopoverNext>
        );

        fireEvent.click(screen.getByRole("radio", {name: "200%"}));
        expect(onInteraction).not.toHaveBeenCalled();

        fireEvent.click(screen.getByRole("button", {name}));
        expect(onInteraction).toHaveBeenCalledWith(false, expect.anything());
    });
});
