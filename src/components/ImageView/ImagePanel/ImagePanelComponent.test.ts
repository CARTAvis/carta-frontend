import {rs} from "@rstest/core";

import {ImageType} from "enums";
import {Zoom} from "models/Zoom/Zoom";
import {AppStore, type FrameStore} from "stores";

import {ImagePanelComponent} from "./ImagePanelComponent";

describe("ImagePanelComponent batch loading", () => {
    afterEach(() => {
        rs.restoreAllMocks();
    });

    it("fits the reference but leaves fitting a matched image to the user", () => {
        rs.spyOn(AppStore, "Instance", "get").mockReturnValue({isLoadingMultipleFiles: true, preferenceStore: {zoomMode: Zoom.FIT}} as unknown as AppStore);
        const reference = {fitZoom: rs.fn()};
        const secondary = {fitZoom: rs.fn(), spatialReference: reference};
        const panel = (frame: typeof reference) => new ImagePanelComponent({docked: true, row: 0, column: 0, image: {type: ImageType.FRAME, store: frame as unknown as FrameStore}});

        panel(reference).componentDidUpdate();
        expect(reference.fitZoom).toHaveBeenCalledOnce();

        const matchedPanel = panel(secondary);
        matchedPanel.componentDidUpdate();
        expect(secondary.fitZoom).not.toHaveBeenCalled();

        matchedPanel.fitZoomFrameAndRegion();
        expect(secondary.fitZoom).toHaveBeenCalledOnce();
    });
});
