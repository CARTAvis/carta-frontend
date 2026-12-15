import {PopoverNext} from "@blueprintjs/core";
import {type MockInstance, rs} from "@rstest/core";
import {act, fireEvent, render, screen} from "@testing-library/react";

import {PreferenceKeys, VectorGraphicFormat} from "enums";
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

    test.each([VectorGraphicFormat.SVG, VectorGraphicFormat.PDF])("disables PNG and %s export buttons while exporting", format => {
        AppStore.Instance.preferenceStore.preferences.set(PreferenceKeys.RENDER_CONFIG_VECTOR_GRAPHIC_FORMAT, format);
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
        act(() => AppStore.Instance.preferenceStore.preferences.delete(PreferenceKeys.RENDER_CONFIG_VECTOR_GRAPHIC_FORMAT));
    });

    test("renders resolution radios and PNG/PDF buttons by default", () => {
        render(<ExportImageMenuComponent />);

        expect(screen.getByRole("heading", {name: "Resolution"})).toBeInTheDocument();

        const radios = screen.getAllByRole("radio");
        expect(radios).toHaveLength(3);
        expect(radios[0]).toBeChecked();
        expect(screen.getAllByRole("button")).toHaveLength(2);
        expect(screen.getByRole("button", {name: "PNG"})).toBeInTheDocument();
        expect(screen.getByRole("button", {name: "PDF"})).toBeInTheDocument();
        expect(screen.queryByRole("button", {name: "SVG"})).not.toBeInTheDocument();
    });

    test("calls the selected PDF export method when clicked", () => {
        render(<ExportImageMenuComponent />);
        const pngButton = screen.getByRole("button", {name: "PNG"});
        const pdfButton = screen.getByRole("button", {name: "PDF"});

        fireEvent.click(pngButton);
        expect(mockExportImage).toHaveBeenCalledWith(1);
        fireEvent.click(pdfButton);
        expect(mockExportPdfImage).toHaveBeenCalledWith(1);

        fireEvent.click(screen.getByRole("radio", {name: "400%"}));
        fireEvent.click(pngButton);
        fireEvent.click(pdfButton);
        expect(mockExportImage).toHaveBeenCalledWith(4);
        expect(mockExportPdfImage).toHaveBeenCalledWith(4);
    });

    test("renders and calls the selected SVG export method", () => {
        AppStore.Instance.preferenceStore.preferences.set(PreferenceKeys.RENDER_CONFIG_VECTOR_GRAPHIC_FORMAT, VectorGraphicFormat.SVG);
        render(<ExportImageMenuComponent />);

        expect(screen.getByRole("button", {name: "PNG"})).toBeInTheDocument();
        expect(screen.getByRole("button", {name: "SVG"})).toBeInTheDocument();
        expect(screen.queryByRole("button", {name: "PDF"})).not.toBeInTheDocument();

        fireEvent.click(screen.getByRole("button", {name: "SVG"}));
        expect(mockExportSvgImage).toHaveBeenCalledWith(1);
        act(() => {
            AppStore.Instance.preferenceStore.preferences.delete(PreferenceKeys.RENDER_CONFIG_VECTOR_GRAPHIC_FORMAT);
        });
    });

    test.each([
        ["PNG", VectorGraphicFormat.PDF],
        ["SVG", VectorGraphicFormat.SVG],
        ["PDF", VectorGraphicFormat.PDF]
    ])("closes the popover when %s export is clicked, but not when a resolution is chosen", (name, format) => {
        AppStore.Instance.preferenceStore.preferences.set(PreferenceKeys.RENDER_CONFIG_VECTOR_GRAPHIC_FORMAT, format);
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
        act(() => AppStore.Instance.preferenceStore.preferences.delete(PreferenceKeys.RENDER_CONFIG_VECTOR_GRAPHIC_FORMAT));
    });
});
