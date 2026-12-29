import {rs} from "@rstest/core";
import {render, screen} from "@testing-library/react";

import {CursorInfoVisibility, ImageType} from "enums";
import {AppStore} from "stores";

import {ImagePanelComponent} from "./ImagePanelComponent";

rs.mock("../BeamProfileOverlay/BeamProfileOverlayComponent", () => ({BeamProfileOverlayComponent: () => null}));
rs.mock("../CatalogView/CatalogViewGLComponent", () => ({CatalogViewGLComponent: () => null}));
rs.mock("../Colorbar/ColorbarComponent", () => ({ColorbarComponent: () => null}));
rs.mock("../ContourView/ContourViewComponent", () => ({ContourViewComponent: () => null}));
rs.mock("../CursorOverlay/CursorOverlayComponent", () => ({CursorOverlayComponent: ({currentStokes}: {currentStokes: string}) => <div>{currentStokes}</div>}));
rs.mock("../Overlay/OverlayComponent", () => ({OverlayComponent: () => null}));
rs.mock("../RasterView/RasterViewComponent", () => ({RasterViewComponent: () => null}));
rs.mock("../RegionView/RegionViewComponent", () => ({RegionViewComponent: () => null}));
rs.mock("../Toolbar/ToolbarComponent", () => ({ToolbarComponent: () => null}));
rs.mock("../VectorOverlayView/VectorOverlayView", () => ({VectorOverlayViewComponent: () => null}));

test("names the polarization of the image under the cursor, not of the active image", () => {
    const frame = {
        pixelValueDecimals: () => 5,
        isRenderable: true,
        overlayStore: {viewWidth: 10, viewHeight: 10, padding: {}},
        cursorInfo: {isInsideImage: true},
        requiredPolarizationInfo: "Stokes Q",
        regionSet: {},
        overlayScaleBarSettings: {isVisible: false}
    };
    rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
        activeFrame: {requiredPolarizationInfo: "Stokes I"},
        isAstReady: true,
        preferenceStore: {isDragPanning: false},
        animatorStore: {isAnimationActive: false},
        isActiveImage: () => false,
        previewFrames: new Map(),
        overlaySettings: {isVisible: false, colorbar: {isVisible: false}},
        imageViewConfigStore: {imagesPerPage: 2, cursorInfoVisible: CursorInfoVisibility.Always}
    } as unknown as AppStore);

    render(<ImagePanelComponent docked={true} image={{type: ImageType.FRAME, store: frame} as any} row={0} column={0} />);

    expect(screen.getByText("Stokes Q")).toBeInTheDocument();
    rs.restoreAllMocks();
});
