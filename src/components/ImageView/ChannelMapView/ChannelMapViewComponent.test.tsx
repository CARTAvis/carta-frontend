import {rs} from "@rstest/core";
import {render, screen} from "@testing-library/react";

import {ImageType} from "enums";
import {AppStore} from "stores";

import {ChannelMapViewComponent} from "./ChannelMapViewComponent";

rs.mock("../BeamProfileOverlay/BeamProfileOverlayComponent", () => ({BeamProfileOverlayComponent: () => null}));
rs.mock("../Colorbar/ColorbarComponent", () => ({ColorbarComponent: () => null}));
rs.mock("../CursorOverlay/CursorOverlayComponent", () => ({CursorOverlayComponent: ({currentStokes}: {currentStokes: string}) => <div>{currentStokes}</div>}));
rs.mock("../Overlay/OverlayComponent", () => ({OverlayComponent: () => null}));
rs.mock("../RasterView/RasterViewComponent", () => ({RasterViewComponent: () => null}));
rs.mock("../RegionView/RegionViewComponent", () => ({RegionViewComponent: () => null}));
rs.mock("../Toolbar/ToolbarComponent", () => ({ToolbarComponent: () => null}));
rs.mock("./ChannelMapLabelComponent", () => ({ChannelMapLabelComponent: () => null}));

test("names the polarization of the displayed channel map frame, not of the active image", () => {
    const frame = {
        pixelValueDecimals: () => 5,
        channelMapOuterOverlayStore: {padding: {left: 0, right: 0, top: 0, bottom: 0}, viewWidth: 100, viewHeight: 100, renderWidth: 100, renderHeight: 100},
        channelMapInnerOverlayStore: {padding: {left: 0, right: 0, top: 0, bottom: 0}, viewWidth: 50, viewHeight: 50, renderWidth: 50, renderHeight: 50},
        overlayBeamSettings: {channelMapMode: 0},
        overlayScaleBarSettings: {channelMapMode: 0},
        frameInfo: {fileInfoExtended: {depth: 4}},
        cursorInfo: {isInsideImage: true},
        cursorValue: {value: 0},
        isCursorValueCurrent: true,
        requiredPolarizationInfo: "Stokes Q",
        chosen: {channel: 0, stokes: 0},
        requiredUnit: "Jy/beam",
        isPreview: false
    };
    rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
        activeFrame: {requiredPolarizationInfo: "Stokes I"},
        activeLayer: 0,
        updateActiveLayer: rs.fn(),
        setActiveImage: rs.fn(),
        preferenceStore: {isDragPanning: false},
        overlaySettings: {isVisible: false, colorbar: {isVisible: false}},
        channelMapStore: {
            displayedFrame: frame,
            displayedImage: {type: ImageType.FRAME, store: frame},
            channelArray: [0],
            numColumns: 1,
            numRows: 1,
            pixelHighlightValue: NaN,
            setPixelHighlightValue: rs.fn()
        }
    } as unknown as AppStore);

    render(<ChannelMapViewComponent isDocked={true} />);

    expect(screen.getByText("Stokes Q")).toBeInTheDocument();
    rs.restoreAllMocks();
});
