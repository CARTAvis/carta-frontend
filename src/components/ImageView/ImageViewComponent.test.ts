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
    const refPanel = {frame: {spatialReference: null, fitZoom: rs.fn()}, fitZoomFrameAndRegion: rs.fn()};
    const matchedPanel = {frame: {spatialReference: refPanel.frame}, fitZoomFrameAndRegion: rs.fn()};
    const view = new ImageViewComponent({docked: true, id: "image-view-0"} as any);
    (view as any).imagePanelRefs = [refPanel, matchedPanel];

    try {
        view.onResize(800, 600);
        expect(refPanel.fitZoomFrameAndRegion).toHaveBeenCalledOnce();
        expect(refPanel.frame.fitZoom).not.toHaveBeenCalled();
        expect(matchedPanel.fitZoomFrameAndRegion).not.toHaveBeenCalled();
    } finally {
        view.componentWillUnmount();
        rs.restoreAllMocks();
    }
});

test("fits an off-page spatial reference once on initial resize when only matched panels are visible", () => {
    const setImageViewDimensions = rs.fn();
    rs.spyOn(AppStore, "Instance", "get").mockReturnValue({
        fullViewWidth: 1,
        fullViewHeight: 1,
        preferenceStore: {zoomMode: Zoom.FIT},
        imageViewConfigStore: {visibleFrames: []},
        setImageViewDimensions
    } as unknown as AppStore);
    const refFrame = {spatialReference: null, fitZoom: rs.fn()};
    const matchedPanel1 = {frame: {spatialReference: refFrame}, fitZoomFrameAndRegion: rs.fn()};
    const matchedPanel2 = {frame: {spatialReference: refFrame}, fitZoomFrameAndRegion: rs.fn()};
    const view = new ImageViewComponent({docked: true, id: "image-view-0"} as any);
    (view as any).imagePanelRefs = [matchedPanel1, matchedPanel2];

    try {
        view.onResize(800, 600);
        expect(refFrame.fitZoom).toHaveBeenCalledOnce();
        expect(matchedPanel1.fitZoomFrameAndRegion).not.toHaveBeenCalled();
        expect(matchedPanel2.fitZoomFrameAndRegion).not.toHaveBeenCalled();
    } finally {
        view.componentWillUnmount();
        rs.restoreAllMocks();
    }
});
