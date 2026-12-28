import {type Mock, rs} from "@rstest/core";
import * as AST from "ast_wrapper";
import {runInAction} from "mobx";

import {AppStore, type FrameInfo, FrameStore} from "stores";

import {restoreWorkspaceZoom} from "./AppStore";

function openImage(fileId: number, width: number) {
    const fileInfoExtended = {dimensions: 2, axesNumbers: {spatialX: 1, spatialY: 2}, width, height: width, depth: 1, stokes: 1, headerEntries: []};
    const frame = new FrameStore({fileId, directory: "", hdu: "", fileInfo: {name: `${fileId}.fits`}, fileInfoExtended, fileFeatureFlags: 0, renderMode: 0, beamTable: [], lelExpr: false, generated: false} as unknown as FrameInfo);
    AppStore.Instance.imageViewConfigStore.addFrame(frame);
    return frame;
}

// Matches two images whose pixels have the same coordinates.
function matchImages(matched: FrameStore, reference: FrameStore) {
    (AST.transformPoint as Mock).mockImplementation((_transform, x, y) => ({x, y}));
    runInAction(() => {
        matched.spatialReference = reference;
        matched.spatialTransformAST = 1;
    });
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
        appStore.frames.forEach(frame => frame.dispose());
        appStore.imageViewConfigStore.removeAllImages();
        rs.mocked(AST.transformPoint).mockReset().mockReturnValue({x: 0, y: 0});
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

    test("keeps a zoom that was set before the first size, such as by a script", () => {
        const frame = openImage(0, 100);
        frame.setZoom(3);

        appStore.setImageViewDimensions(900, 700);

        expect(frame.zoomLevel).toBe(3);
    });

    test("keeps the zoom of a workspace", () => {
        const frame = openImage(0, 100);
        runInAction(() => restoreWorkspaceZoom(frame, {zoomLevel: 3}));

        appStore.setImageViewDimensions(900, 700);

        expect(frame.zoomLevel).toBe(3);
    });

    test("fits the reference when no matched image was fitted", () => {
        const [reference, matched] = [openImage(0, 100), openImage(1, 400)];
        matchImages(matched, reference);

        appStore.setImageViewDimensions(900, 700);

        expect(reference.zoomLevel).toBeCloseTo((Math.min(reference.renderWidth, reference.renderHeight) * appStore.pixelRatio) / 100);
    });

    test("fits the matched image that was fitted last", () => {
        const [reference, matched] = [openImage(0, 100), openImage(1, 400)];
        matchImages(matched, reference);
        // Such as with the fit button of the matched image.
        matched.fitZoom();

        appStore.setImageViewDimensions(900, 700);

        expect(reference.zoomLevel).toBeCloseTo((Math.min(reference.renderWidth, reference.renderHeight) * appStore.pixelRatio) / 400);
    });

    test("keeps the zoom when the size changes later", () => {
        const frame = openImage(0, 100);
        appStore.setImageViewDimensions(900, 700);
        const zoom = frame.zoomLevel;

        appStore.setImageViewDimensions(600, 500);

        expect(frame.zoomLevel).toBe(zoom);
    });
});
