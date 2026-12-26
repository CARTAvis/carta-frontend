import {rs} from "@rstest/core";

import {Zoom} from "models/Zoom/Zoom";
import {AppStore} from "stores";

import {ImageViewComponent} from "./ImageViewComponent";

test("auto-fits only reference and unmatched panels on initial resize", () => {
    const setImageViewDimensions = rs.fn();
    rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
        fullViewWidth: 1,
        fullViewHeight: 1,
        preferenceStore: {zoomMode: Zoom.FIT},
        imageViewConfigStore: {visibleFrames: []},
        setImageViewDimensions
    } as unknown as AppStore);
    const refPanel = {frame: {spatialReference: null}, fitZoomFrameAndRegion: rs.fn()};
    const matchedPanel = {frame: {spatialReference: refPanel.frame}, fitZoomFrameAndRegion: rs.fn()};
    const view = new ImageViewComponent({docked: true, id: "image-view-0"} as any);
    (view as any).imagePanelRefs = [refPanel, matchedPanel];

    try {
        view.onResize(800, 600);
        expect(refPanel.fitZoomFrameAndRegion).toHaveBeenCalledOnce();
        expect(matchedPanel.fitZoomFrameAndRegion).not.toHaveBeenCalled();
    } finally {
        view.componentWillUnmount();
        rs.restoreAllMocks();
    }
});
