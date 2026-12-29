import * as React from "react";
import classNames from "classnames";
import {observer} from "mobx-react";

import {AppStore, type FrameSourceHighlight, type FrameStore, SourceHighlightStore} from "stores";
import {getColorForTheme} from "utilities";

import {imageToCanvasPos} from "../RegionView/shared";

import "./SourceHighlightComponent.scss";

/** The smallest width of a box and the width of its line, in pixels of the screen. */
const MIN_BOX_SIZE = 12;
const LINE_WIDTH = 1.5;
/** The width of a box relative to the full width at half maximum of the source. */
const BOX_SCALE = 2;
/** The distance of the label from the edges of the image. It leaves room for the cursor information at the top. */
const LABEL_LEFT = 8;
const LABEL_TOP = 28;

interface SourceHighlightComponentProps {
    frame: FrameStore;
    isDocked: boolean;
}

export function getSourceHighlightLabel(highlight: FrameSourceHighlight): string {
    const store = SourceHighlightStore.Instance;
    if (store.isPaused) {
        return "Source highlighting is paused";
    }
    if (!highlight.isZoomSufficient) {
        return `Zoom in to ${store.minZoom}x or more to highlight sources`;
    }
    if (highlight.hasFailed) {
        return "Source detection failed";
    }
    if (!highlight.isDetected) {
        return "Detecting sources...";
    }
    const total = highlight.selectedCount;
    const kind = store.isShowingAllSources ? "" : "hard-to-see ";
    const shown = highlight.visibleHighlights.length;
    if (!total) {
        return `No ${kind}sources found`;
    }
    const totalText = `${total.toLocaleString("en-US")} ${kind}${total === 1 ? "source" : "sources"}`;
    return shown < total ? `Showing ${shown.toLocaleString("en-US")} of ${totalText}` : totalText;
}

/** Draws a box around the sources that are hard to see in the raster image, and a label with their number. */
@observer
export class SourceHighlightComponent extends React.Component<SourceHighlightComponentProps> {
    private readonly canvasRef = React.createRef<HTMLCanvasElement>();

    componentDidMount() {
        this.updateCanvas();
    }

    componentDidUpdate() {
        this.updateCanvas();
    }

    private get highlight(): FrameSourceHighlight | undefined {
        return SourceHighlightStore.Instance.getHighlight(this.props.frame);
    }

    private get isShown(): boolean {
        return !SourceHighlightStore.Instance.isPaused;
    }

    /** The boxes in pixels of the screen, relative to the image. */
    private getBoxes(): {x: number; y: number; size: number}[] {
        const {frame} = this.props;
        const highlight = this.highlight;
        if (!highlight || !this.isShown) {
            return [];
        }
        const transform = frame.spatialReference ? frame.spatialTransform : null;
        const view = frame.spatialReference && transform ? frame.spatialReference.requiredFrameView : frame.requiredFrameView;
        const imagePixelSize = highlight.zoom / AppStore.Instance.devicePixelRatio;
        return highlight.visibleHighlights.map(source => {
            const position = transform ? transform.transformCoordinate(source, true) : source;
            const {x, y} = imageToCanvasPos(position.x, position.y, view, frame.renderWidth, frame.renderHeight);
            return {x, y, size: Math.max(MIN_BOX_SIZE, source.size * BOX_SCALE * imagePixelSize)};
        });
    }

    private updateCanvas() {
        const canvas = this.canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx) {
            return;
        }
        const {pixelRatio} = AppStore.Instance;
        const {renderWidth, renderHeight} = this.props.frame;
        // This also clears the canvas
        canvas.width = Math.max(1, renderWidth * pixelRatio);
        canvas.height = Math.max(1, renderHeight * pixelRatio);
        ctx.scale(pixelRatio, pixelRatio);
        ctx.lineWidth = LINE_WIDTH;
        ctx.strokeStyle = getColorForTheme(SourceHighlightStore.Instance.color);
        // One path for all boxes is much faster to draw when there are thousands of them
        ctx.beginPath();
        for (const {x, y, size} of this.getBoxes()) {
            ctx.rect(x - size / 2, y - size / 2, size, size);
        }
        ctx.stroke();
    }

    render() {
        const {frame, isDocked} = this.props;
        const highlight = this.highlight;
        if (!highlight) {
            return null;
        }

        // The canvas is drawn after rendering, so what it needs is read here to draw it again on a change
        this.getBoxes();
        void AppStore.Instance.pixelRatio;
        getColorForTheme(SourceHighlightStore.Instance.color);

        const {padding} = frame.overlayStore;
        return (
            <div className={classNames("source-highlight-div", {docked: isDocked})}>
                <canvas ref={this.canvasRef} className="source-highlight-canvas" style={{left: padding.left, top: padding.top, width: frame.renderWidth || 1, height: frame.renderHeight || 1}} />
                <span className="source-highlight-label" style={{left: padding.left + LABEL_LEFT, top: padding.top + LABEL_TOP}} data-testid="source-highlight-label">
                    {getSourceHighlightLabel(highlight)}
                </span>
            </div>
        );
    }
}
