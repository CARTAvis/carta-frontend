import * as React from "react";
import classNames from "classnames";
import {observer} from "mobx-react";

import {VectorOverlaySource} from "enums";
import {VectorOverlayWebGLService} from "services";
import {AppStore} from "stores";
import {type FrameStore, type VectorOverlayStore} from "stores/Frame";
import {COLOR_MAPS_ALL, GL2, requestElementFrame, rotate2D, scale2D, subtract2D} from "utilities";

import {getPanelOffset} from "../ChannelMapView/panelViewport";

import "./VectorOverlayView.scss";

export interface VectorOverlayViewComponentProps {
    docked: boolean;
    frame: FrameStore;
    row: number;
    column: number;
    /** Draws all panels of the channel map, not the channel that the image shows. */
    isChannelMap?: boolean;
}

@observer
export class VectorOverlayViewComponent extends React.Component<VectorOverlayViewComponentProps> {
    private canvas: HTMLCanvasElement;
    private gl: WebGL2RenderingContext;
    private vectorOverlayWebGLService: VectorOverlayWebGLService;

    componentDidMount() {
        this.vectorOverlayWebGLService = VectorOverlayWebGLService.Instance;
        const gl = this.vectorOverlayWebGLService.gl;
        if (!gl) {
            return;
        }
        this.gl = gl;
        if (this.canvas) {
            this.updateCanvas();
        }
    }

    componentDidUpdate() {
        const appStore = AppStore.Instance;

        appStore.resetImageRatio();

        const baseFrame = this.props.frame;
        const vectorOverlayFrames = appStore.vectorOverlayFrames?.get(baseFrame);
        // The panels of a channel map are drawn as their vectors come.
        if (this.props.isChannelMap || vectorOverlayFrames?.every(f => f?.vectorOverlayStore?.isComplete)) {
            requestElementFrame(this.canvas, this.updateCanvas);
        }
    }

    /** The size of the canvas, in CSS pixels */
    private get size() {
        return this.props.isChannelMap ? this.props.frame.channelMapOuterOverlayStore : this.props.frame;
    }

    private resizeAndClearCanvas() {
        const frame = this.props.frame;
        if (!frame) {
            return;
        }

        const appStore = AppStore.Instance;
        const {renderWidth, renderHeight} = this.size;
        const requiredWidth = Math.max(1, renderWidth * appStore.pixelRatio);
        const requiredHeight = Math.max(1, renderHeight * appStore.pixelRatio);

        // Resize and clear the canvas if needed
        if (frame?.isRenderable && (this.canvas.width !== requiredWidth || this.canvas.height !== requiredHeight)) {
            this.canvas.width = requiredWidth;
            this.canvas.height = requiredHeight;
        }
        const {numImageColumns, numImageRows} = appStore.imageViewConfigStore;
        const [numColumns, numRows] = this.props.isChannelMap ? [1, 1] : [numImageColumns, numImageRows];
        // Resize and clear the shared WebGL canvas if required
        this.vectorOverlayWebGLService.setCanvasSize(requiredWidth * numColumns, requiredHeight * numRows);

        // Resize canvas if necessary
        if (this.canvas.width !== requiredWidth || this.canvas.height !== requiredHeight) {
            this.canvas.width = requiredWidth;
            this.canvas.height = requiredHeight;
        }
        // Otherwise just clear it
        const xOffset = this.props.column * renderWidth * appStore.pixelRatio;
        // y-axis is inverted
        const yOffset = (numRows - 1 - this.props.row) * renderHeight * appStore.pixelRatio;
        this.gl.viewport(xOffset, yOffset, renderWidth * appStore.pixelRatio, renderHeight * appStore.pixelRatio);
        this.gl.clearColor(0, 0, 0, 0);
        // Clear a scissored rectangle limited to the current frame
        this.gl.enable(GL2.SCISSOR_TEST);
        this.gl.scissor(xOffset, yOffset, renderWidth * appStore.pixelRatio, renderHeight * appStore.pixelRatio);
        const clearMask = GL2.COLOR_BUFFER_BIT | GL2.DEPTH_BUFFER_BIT | GL2.STENCIL_BUFFER_BIT;
        this.gl.clear(clearMask);
        this.gl.disable(GL2.SCISSOR_TEST);
    }

    private updateCanvas = () => {
        const appStore = AppStore.Instance;
        const baseFrame = this.props.frame;
        if (baseFrame && this.canvas && this.gl && this.vectorOverlayWebGLService.shaderUniforms) {
            appStore.setCanvasUpdated();

            const vectorOverlayFrames = appStore.vectorOverlayFrames.get(baseFrame);
            this.resizeAndClearCanvas();
            if (this.props.isChannelMap) {
                this.renderPanels(baseFrame);
            } else if (vectorOverlayFrames) {
                // Render back-to-front to preserve ordering
                for (let i = vectorOverlayFrames.length - 1; i >= 0; --i) {
                    this.renderFrameVectorOverlay(vectorOverlayFrames[i], baseFrame, vectorOverlayFrames[i].vectorOverlayStore);
                }
            }
            // draw in 2d canvas
            const ctx = this.canvas.getContext("2d");
            if (!ctx) {
                return;
            }
            const w = this.canvas.width;
            const h = this.canvas.height;
            ctx.clearRect(0, 0, w, h);
            ctx.drawImage(this.gl.canvas, this.props.column * w, this.props.row * h, w, h, 0, 0, w, h);
        }
    };

    private renderPanels(baseFrame: FrameStore) {
        const {channelMapStore, pixelRatio} = AppStore.Instance;
        const frames = channelMapStore.vectorOverlayFrames;
        channelMapStore.channelArray.forEach((_channel, index) => {
            const {x, y} = getPanelOffset(baseFrame, index, this.gl.canvas.height);
            this.gl.viewport(x, y, baseFrame.renderWidth * pixelRatio, baseFrame.renderHeight * pixelRatio);
            // Render back-to-front to preserve ordering
            for (let i = frames.length - 1; i >= 0; --i) {
                const lines = frames[i].mapLines.vectorsOf(channelMapStore.channelsOf(frames[i])[index]);
                if (lines) {
                    this.renderFrameVectorOverlay(frames[i], baseFrame, lines);
                }
            }
        });
    }

    private renderFrameVectorOverlay = (frame: FrameStore, baseFrame: FrameStore, store: VectorOverlayStore) => {
        const shaderUniforms = this.vectorOverlayWebGLService.shaderUniforms;
        const appStore = AppStore.Instance;
        const isActive = frame === baseFrame;

        if (baseFrame.spatialReference && baseFrame.spatialTransform) {
            const baseRequiredView = baseFrame.spatialReference.requiredFrameView;

            const rangeScale = {
                x: 1.0 / (baseRequiredView.xMax - baseRequiredView.xMin),
                y: 1.0 / (baseRequiredView.yMax - baseRequiredView.yMin)
            };

            // Instead of rotating and scaling about an origin on the GPU (float32), we take this out of the shader, and perform beforehand (float64, and consistent)
            const originAdjustedOffset = subtract2D(baseFrame.spatialTransform.origin, scale2D(rotate2D(baseFrame.spatialTransform.origin, baseFrame.spatialTransform.rotation), baseFrame.spatialTransform.scale));

            const rangeOffset = {
                x: (baseFrame.spatialTransform.translation.x - baseRequiredView.xMin + originAdjustedOffset.x) * rangeScale.x,
                y: (baseFrame.spatialTransform.translation.y - baseRequiredView.yMin + originAdjustedOffset.y) * rangeScale.y
            };

            this.gl.uniform2f(shaderUniforms.RangeScale, rangeScale.x, rangeScale.y);
            this.gl.uniform2f(shaderUniforms.RangeOffset, rangeOffset.x, rangeOffset.y);
            this.gl.uniform1f(shaderUniforms.RotationAngle, -baseFrame.spatialTransform.rotation);
            this.gl.uniform1f(shaderUniforms.ScaleAdjustment, baseFrame.spatialTransform.scale);
        } else {
            const baseRequiredView = baseFrame.requiredFrameView;
            const rangeScale = {
                x: 1.0 / (baseRequiredView.xMax - baseRequiredView.xMin),
                y: 1.0 / (baseRequiredView.yMax - baseRequiredView.yMin)
            };

            const rangeOffset = {
                x: -baseRequiredView.xMin * rangeScale.x,
                y: -baseRequiredView.yMin * rangeScale.y
            };

            this.gl.uniform2f(shaderUniforms.RangeOffset, rangeOffset.x, rangeOffset.y);
            this.gl.uniform2f(shaderUniforms.RangeScale, rangeScale.x, rangeScale.y);
            this.gl.uniform1f(shaderUniforms.RotationAngle, 0.0);
            this.gl.uniform1f(shaderUniforms.ScaleAdjustment, 1.0);
        }

        const zoomFrame = baseFrame.spatialReference ?? baseFrame;
        const effectiveZoomLevel = zoomFrame.effectiveZoomLevel;
        this.gl.uniform2f(shaderUniforms.ZoomLevel, effectiveZoomLevel.x, effectiveZoomLevel.y);
        this.gl.uniform1f(shaderUniforms.PixelRatio, frame.aspectRatio);

        if (isActive) {
            this.gl.uniform1i(shaderUniforms.ControlMapEnabled, 0);
            this.gl.uniform1i(shaderUniforms.ControlMapTexture, 0);
        } else {
            const controlMap = frame.getControlMap(baseFrame);
            if (controlMap) {
                this.gl.uniform1i(shaderUniforms.ControlMapEnabled, 1);
                this.gl.uniform2f(shaderUniforms.ControlMapMin, controlMap.minPoint.x, controlMap.minPoint.y);
                this.gl.uniform2f(shaderUniforms.ControlMapMax, controlMap.maxPoint.x, controlMap.maxPoint.y);
                this.gl.uniform2f(shaderUniforms.ControlMapSize, controlMap.width, controlMap.height);
            } else {
                console.error("Could not generate control map for vector overlay");
            }
            this.gl.activeTexture(GL2.TEXTURE1);
            this.gl.bindTexture(GL2.TEXTURE_2D, controlMap.getTextureX(this.gl));
            this.gl.uniform1i(shaderUniforms.ControlMapTexture, 1);
        }

        this.gl.uniform1i(shaderUniforms.DataTexture, 0);
        this.gl.uniform1f(shaderUniforms.CanvasSpaceLineWidth, appStore.pixelRatio * frame.vectorOverlayConfig.thickness);
        // In screen pixels, as the line width, so that the vectors have the same size in the panels of matched images
        this.gl.uniform1f(shaderUniforms.FeatherWidth, appStore.pixelRatio);
        if (isFinite(frame.vectorOverlayConfig.rotationOffset)) {
            this.gl.uniform1f(shaderUniforms.RotationOffset, (frame.vectorOverlayConfig.rotationOffset * Math.PI) / 180.0);
        } else {
            this.gl.uniform1f(shaderUniforms.RotationOffset, 0);
        }

        const {min: intensityMin, max: intensityMax} = frame.vectorIntensityRange;

        if (frame.vectorOverlayConfig.angularSource === VectorOverlaySource.None) {
            this.gl.uniform1f(shaderUniforms.IntensityMin, intensityMin ?? 0);
            this.gl.uniform1f(shaderUniforms.IntensityMax, intensityMax ?? 1);
            this.gl.uniform1f(shaderUniforms.LengthMin, frame.vectorOverlayConfig.lengthMin * appStore.pixelRatio);
            this.gl.uniform1f(shaderUniforms.LengthMax, frame.vectorOverlayConfig.lengthMax * appStore.pixelRatio);
            this.gl.uniform1i(shaderUniforms.IntensityPlot, 1);
        } else if (frame.vectorOverlayConfig.intensitySource === VectorOverlaySource.None) {
            this.gl.uniform1f(shaderUniforms.IntensityMin, 0);
            this.gl.uniform1f(shaderUniforms.IntensityMax, 1);
            this.gl.uniform1f(shaderUniforms.LengthMin, frame.vectorOverlayConfig.lengthMax * appStore.pixelRatio);
            this.gl.uniform1f(shaderUniforms.LengthMax, frame.vectorOverlayConfig.lengthMax * appStore.pixelRatio);
            this.gl.uniform1i(shaderUniforms.IntensityPlot, 0);
        } else {
            this.gl.uniform1f(shaderUniforms.IntensityMin, intensityMin ?? 0);
            this.gl.uniform1f(shaderUniforms.IntensityMax, intensityMax ?? 1);
            this.gl.uniform1f(shaderUniforms.LengthMin, frame.vectorOverlayConfig.lengthMin * appStore.pixelRatio);
            this.gl.uniform1f(shaderUniforms.LengthMax, frame.vectorOverlayConfig.lengthMax * appStore.pixelRatio);
            this.gl.uniform1i(shaderUniforms.IntensityPlot, 0);
        }

        this.gl.uniform1i(shaderUniforms.CmapEnabled, frame.vectorOverlayConfig.isColormapEnabled ? 1 : 0);
        this.gl.uniform1i(shaderUniforms.CmapInverted, frame.vectorOverlayConfig.isColormapInverted ? 1 : 0);
        if (frame.vectorOverlayConfig.isColormapEnabled) {
            this.gl.uniform1i(shaderUniforms.CmapIndex, COLOR_MAPS_ALL.indexOf(frame.vectorOverlayConfig.colormap));
            this.gl.uniform1f(shaderUniforms.Bias, frame.vectorOverlayConfig.colormapBias);
            this.gl.uniform1f(shaderUniforms.Contrast, frame.vectorOverlayConfig.colormapContrast);
        } else {
            const color = frame.vectorOverlayConfig.color;
            if (color) {
                this.gl.uniform4f(shaderUniforms.LineColor, color.r / 255.0, color.g / 255.0, color.b / 255.0, color.a || 1.0);
            } else {
                this.gl.uniform4f(shaderUniforms.LineColor, 1, 1, 1, 1);
            }
        }

        if (store.tiles) {
            for (const tile of store.tiles) {
                this.gl.activeTexture(GL2.TEXTURE0);
                this.gl.bindTexture(GL2.TEXTURE_2D, tile.texture);
                this.gl.drawArrays(GL2.TRIANGLES, 0, tile.numVertices * 6);
            }
        }
    };

    private getRef = ref => {
        this.canvas = ref;
    };

    render() {
        // dummy values to trigger React's componentDidUpdate()
        /* eslint-disable @typescript-eslint/no-unused-vars */
        const appStore = AppStore.Instance;
        const cmapTexture = VectorOverlayWebGLService.Instance.cmapTexture;
        const baseFrame = this.props.frame;
        if (baseFrame) {
            const view = baseFrame.requiredFrameView;
        }

        const {isChannelMap} = this.props;
        const overlayFrames = isChannelMap ? appStore.channelMapStore.vectorOverlayFrames : appStore.vectorOverlayFrames.get(baseFrame);
        if (overlayFrames) {
            for (const frame of overlayFrames) {
                const config = frame.vectorOverlayConfig;
                const {angularSource, intensitySource, thickness, rotationOffset, color, colormapBias, colormapContrast, isColormapEnabled, isColormapInverted, colormap, lengthMin, lengthMax, isVisible} = config;
                const intensityRange = frame.vectorIntensityRange;

                const stores = isChannelMap ? appStore.channelMapStore.channelsOf(frame).map(channel => frame.mapLines.vectorsOf(channel)) : [frame.vectorOverlayStore];
                stores.forEach(store =>
                    store?.tiles?.forEach(t => {
                        const numVertices = t.numVertices;
                    })
                );
            }
        }
        /* eslint-enable @typescript-eslint/no-unused-vars */

        const padding = (this.props.isChannelMap ? baseFrame.channelMapOuterOverlayStore : baseFrame.overlayStore).padding;
        const {renderWidth, renderHeight} = this.size;
        const className = classNames("vector-overlay-div", {docked: this.props.docked});

        return (
            <div className={className}>
                <canvas
                    id="vector-overlay-canvas"
                    className="vector-overlay-canvas"
                    ref={this.getRef}
                    style={{
                        top: padding.top,
                        left: padding.left,
                        width: renderWidth || 1,
                        height: renderHeight || 1
                    }}
                />
            </div>
        );
    }
}
