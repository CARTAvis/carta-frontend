import {runInAction} from "mobx";

import {AppStore, type FrameInfo, FrameStore} from "stores";

function openImage(fileId: number, width: number) {
    const fileInfoExtended = {dimensions: 2, axesNumbers: {spatialX: 1, spatialY: 2}, width, height: width, depth: 1, stokes: 1, headerEntries: []};
    const frame = new FrameStore({fileId, directory: "", hdu: "", fileInfo: {name: `${fileId}.fits`}, fileInfoExtended, fileFeatureFlags: 0, renderMode: 0, beamTable: [], lelExpr: false, generated: false} as unknown as FrameInfo);
    AppStore.Instance.imageViewConfigStore.addFrame(frame);
    return frame;
}

describe("AppStore.setImageViewDimensions", () => {
    const appStore = AppStore.Instance;

    // As in a background tab, the images are open before the image view has a size.
    beforeEach(() => {
        runInAction(() => {
            appStore.fullViewWidth = 1;
            appStore.fullViewHeight = 1;
        });
    });

    afterEach(() => {
        appStore.imageViewConfigStore.removeAllImages();
    });

    test("fits the open images when the image view gets its first size", () => {
        const [small, large] = [openImage(0, 100), openImage(1, 400)];
        expect(small.zoomLevel).toBeCloseTo(appStore.pixelRatio / 100);

        appStore.setImageViewDimensions(900, 700);

        expect(small.renderHeight).toBeGreaterThan(500);
        for (const frame of [small, large]) {
            const zoom = (Math.min(frame.renderWidth, frame.renderHeight) * appStore.pixelRatio) / frame.frameInfo.fileInfoExtended.width;
            expect(frame.zoomLevel).toBeCloseTo(zoom);
            expect(frame.axisZoomLevel).toEqual({x: frame.zoomLevel, y: frame.zoomLevel});
        }
    });

    test("keeps a zoom that was set before the first size, such as by a workspace", () => {
        const frame = openImage(0, 100);
        frame.setZoom(3);

        appStore.setImageViewDimensions(900, 700);

        expect(frame.zoomLevel).toBe(3);
    });

    test("leaves the zoom of a matched image to its reference", () => {
        const [reference, matched] = [openImage(0, 100), openImage(1, 400)];
        runInAction(() => (matched.spatialReference = reference));
        const zoom = matched.zoomLevel;

        appStore.setImageViewDimensions(900, 700);

        expect(matched.zoomLevel).toBe(zoom);
        expect(reference.isZoomedToFit).toBe(true);
    });

    test("keeps the zoom when the size changes later", () => {
        const frame = openImage(0, 100);
        appStore.setImageViewDimensions(900, 700);
        const zoom = frame.zoomLevel;

        appStore.setImageViewDimensions(600, 500);

        expect(frame.zoomLevel).toBe(zoom);
    });
});
