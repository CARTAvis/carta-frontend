import * as AST from "ast_wrapper";

import {ImageType} from "enums";
import {type ImageViewItem} from "models";
import {type OverlaySettings, type OverlayStore} from "stores";
import {configureAstOverlayWcs, getAstOverlayStyle, plotAstOverlay} from "utilities/ast/overlay";

import {createSvgCanvas} from "./svgCanvas";

/** Draws the coordinate grid, labels, ticks, title and border as SVG. The code that draws them on the screen draws on an SVG canvas here. */
export function renderAstOverlayToSvg(overlayStore: OverlayStore, image: ImageViewItem, overlaySettings: OverlaySettings, pixelRatio: number, isUnscaled = false): SVGGElement | null {
    const frame = image.type === ImageType.COLOR_BLENDING ? image.store.baseFrame : image.store;
    if (!frame) {
        return null;
    }

    const wcsInfoSelected = frame.isOffsetCoord ? frame.wcsInfoOffset : frame.wcsInfo;
    const wcsInfo = frame.spatialReference ? frame.transformedWcsInfo : wcsInfoSelected;
    const padding = overlayStore.padding;
    const zoomFrame = frame.spatialReference ?? frame;
    const zoomX = zoomFrame.effectiveZoomLevel.x;
    const zoomY = zoomFrame.effectiveZoomLevel.y;
    const zoomRatio = isFinite(zoomX) && isFinite(zoomY) && zoomY > 0 ? zoomX / zoomY : 1;
    const effectiveAspectRatio = zoomRatio * frame.aspectRatio;
    const frameView = isUnscaled
        ? {
              xMin: padding.left * pixelRatio,
              xMax: (overlayStore.viewWidth - padding.right) * pixelRatio,
              yMin: effectiveAspectRatio * padding.bottom * pixelRatio,
              yMax: (effectiveAspectRatio * overlayStore.viewHeight - padding.top) * pixelRatio
          }
        : frame.spatialReference
          ? frame.spatialReference.requiredFrameView
          : frame.requiredFrameView;

    if (!wcsInfo || !frameView) {
        return null;
    }

    const viewWidth = overlayStore.viewWidth * pixelRatio;
    const viewHeight = overlayStore.viewHeight * pixelRatio;

    const {canvas, group} = createSvgCanvas(viewWidth, viewHeight);
    AST.setCanvas(canvas);

    let tempWcsInfo: AST.FrameSet | null = null;
    try {
        tempWcsInfo = AST.copy(wcsInfo);
        if (!tempWcsInfo) {
            throw new Error("Could not copy the coordinate system for export.");
        }

        configureAstOverlayWcs(tempWcsInfo, frame, overlaySettings, effectiveAspectRatio);

        const plotWcs = tempWcsInfo;
        const plot = (style: string) =>
            AST.plot(
                plotWcs,
                frameView.xMin,
                frameView.xMax,
                frameView.yMin / effectiveAspectRatio,
                frameView.yMax / effectiveAspectRatio,
                viewWidth,
                viewHeight,
                padding.left * pixelRatio,
                padding.right * pixelRatio,
                padding.top * pixelRatio,
                padding.bottom * pixelRatio,
                style
            );
        const status = plotAstOverlay(plot, getAstOverlayStyle(overlayStore.styleString(frame), frame, overlaySettings, image.store));
        if (status) throw new Error(AST.getLastErrorMessage() || "Could not draw the coordinate grid.");
    } finally {
        // Clean up AST objects even if an exception occurred
        if (tempWcsInfo) {
            AST.deleteObject(tempWcsInfo);
        }
        AST.clearLastErrorMessage();
    }

    group.setAttribute("id", "ast-overlay");
    return group;
}
