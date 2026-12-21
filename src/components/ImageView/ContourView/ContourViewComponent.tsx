import * as React from "react";
import classNames from "classnames";
import {observer} from "mobx-react";
import type {Point2D} from "models";
import {type Subscription} from "rxjs";

import {ContourDashMode} from "enums";
import {ContourWebGLService} from "services";
import {AnimatorStore, AppStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {ceilToPower, COLOR_MAPS_ALL, GL2, rotate2D, scale2D, subtract2D, transformChannelToFrame} from "utilities";

import "./ContourViewComponent.scss";

export interface ContourViewComponentProps {
    docked: boolean;
    frame: FrameStore;
    row: number;
    column: number;
    renderWidth?: number;
    renderHeight?: number;
    channel?: number[];
}

/**
 * The channel whose contours the normal view draws for an image: the channel on screen, when the image holds its
 * contours, and during playback only when they are complete. Otherwise nothing, so that contours never appear on the
 * raster of another channel or Stokes.
 */
export function normalViewContourChannel(frame: Pick<FrameStore, "channel" | "hasCurrentContours" | "contourProgress">, isAnimating: boolean): number | undefined {
    if (!frame.hasCurrentContours || (isAnimating && frame.contourProgress !== 1)) {
        return undefined;
    }
    return frame.channel;
}

export function getContourZoomParameters(effectiveZoomLevel: Point2D, frameAspectRatio: number, transformScale: number = 1) {
    return {
        pixelAspectRatio: frameAspectRatio * (effectiveZoomLevel.x / effectiveZoomLevel.y),
        zoomY: effectiveZoomLevel.y * transformScale
    };
}

@observer
export class ContourViewComponent extends React.Component<ContourViewComponentProps> {
    private canvas: HTMLCanvasElement;
    private gl: WebGL2RenderingContext;
    private contourWebGLService: ContourWebGLService;
    private contourSubscription?: Subscription;
    private updateCanvasFrame?: number;

    componentDidMount() {
        this.contourWebGLService = ContourWebGLService.Instance;
        const gl = this.contourWebGLService.gl;
        if (!gl) {
            console.error("Failed to get WebGL2 context");
            return;
        }
        this.gl = gl;
        const contourStream = AppStore.Instance.backendService.contourStream;
        this.triggerUpdate();
        if (this.canvas) {
            this.contourSubscription = contourStream.subscribe(this.triggerUpdate);
        }
    }

    componentDidUpdate() {
        AppStore.Instance.resetImageRatio();
        this.triggerUpdate();
    }

    componentWillUnmount() {
        this.contourSubscription?.unsubscribe();
        if (this.updateCanvasFrame !== undefined) {
            cancelAnimationFrame(this.updateCanvasFrame);
            this.updateCanvasFrame = undefined;
        }
    }

    private triggerUpdate = () => {
        if (this.updateCanvasFrame !== undefined) {
            return;
        }
        const animatorStore = AnimatorStore.Instance;
        const appStore = AppStore.Instance;
        const contourFrames = appStore.contourFrames.get(this.props.frame);
        if (!animatorStore.isServerAnimationStreaming || contourFrames?.some(frame => !frame.hasCurrentContours) || appStore.contourRequestStore.areContoursComplete(this.props.frame)) {
            this.updateCanvasFrame = requestAnimationFrame(() => {
                this.updateCanvasFrame = undefined;
                this.updateCanvas();
            });
        }
    };

    private resizeAndClearCanvas() {
        const frame = this.props.frame;
        if (!frame) {
            return;
        }

        const appStore = AppStore.Instance;
        const requiredWidth = Math.max(1, frame.renderWidth * appStore.pixelRatio);
        const requiredHeight = Math.max(1, frame.renderHeight * appStore.pixelRatio);

        // Resize and clear the canvas if needed
        if (frame?.isRenderable && (this.canvas.width !== requiredWidth || this.canvas.height !== requiredHeight)) {
            this.canvas.width = requiredWidth;
            this.canvas.height = requiredHeight;
        }
        // Resize and clear the shared WebGL canvas if required
        this.contourWebGLService.setCanvasSize(requiredWidth * appStore.imageViewConfigStore.numImageColumns, requiredHeight * appStore.imageViewConfigStore.numImageRows);

        // Resize canvas if necessary
        if (this.canvas.width !== requiredWidth || this.canvas.height !== requiredHeight) {
            this.canvas.width = requiredWidth;
            this.canvas.height = requiredHeight;
        }
        // Otherwise just clear it
        const xOffset = this.props.column * frame.renderWidth * appStore.pixelRatio;
        // y-axis is inverted
        const yOffset = (appStore.imageViewConfigStore.numImageRows - 1 - this.props.row) * frame.renderHeight * appStore.pixelRatio;
        this.gl.viewport(xOffset, yOffset, frame.renderWidth * appStore.pixelRatio, frame.renderHeight * appStore.pixelRatio);
        this.gl.clearColor(0, 0, 0, 0);
        // Clear a scissored rectangle limited to the current frame
        this.gl.enable(GL2.SCISSOR_TEST);
        this.gl.scissor(xOffset, yOffset, frame.renderWidth * appStore.pixelRatio, frame.renderHeight * appStore.pixelRatio);
        const clearMask = GL2.COLOR_BUFFER_BIT | GL2.DEPTH_BUFFER_BIT | GL2.STENCIL_BUFFER_BIT;
        this.gl.clear(clearMask);
        this.gl.disable(GL2.SCISSOR_TEST);
    }

    private updateCanvas = () => {
        const appStore = AppStore.Instance;
        const baseFrame = this.props.frame;
        if (baseFrame && this.canvas && this.gl && this.contourWebGLService.shaderUniforms) {
            appStore.setCanvasUpdated();

            const contourFrames = appStore.contourFrames.get(baseFrame);
            if (contourFrames) {
                if (this.props.channel && appStore.channelMapStore.isChannelMapEnabled) {
                    this.updateChannelMapCanvas(baseFrame, contourFrames, this.props.channel);
                } else {
                    this.resizeAndClearCanvas();
                    // Render back-to-front to preserve ordering
                    for (let i = contourFrames.length - 1; i >= 0; --i) {
                        const frame = contourFrames[i];
                        const channel = normalViewContourChannel(frame, AnimatorStore.Instance.isServerAnimationStreaming);
                        if (channel !== undefined) {
                            this.renderFrameContours(frame, baseFrame, channel);
                        }
                    }
                    this.copyGLToCanvas();
                }
            }
        }
    };

    private updateChannelMapCanvas(baseFrame: FrameStore, contourFrames: FrameStore[], channels: number[]) {
        const appStore = AppStore.Instance;
        const pixelRatio = appStore.pixelRatio;
        const width = Math.max(1, (this.props.renderWidth ?? baseFrame.channelMapOuterOverlayStore.renderWidth) * pixelRatio);
        const height = Math.max(1, (this.props.renderHeight ?? baseFrame.channelMapOuterOverlayStore.renderHeight) * pixelRatio);

        if (this.canvas.width !== width || this.canvas.height !== height) {
            this.canvas.width = width;
            this.canvas.height = height;
        }
        this.contourWebGLService.setCanvasSize(width, height);
        this.gl.viewport(0, 0, width, height);
        this.gl.clearColor(0, 0, 0, 0);
        this.gl.disable(GL2.SCISSOR_TEST);
        const clearMask = GL2.COLOR_BUFFER_BIT | GL2.DEPTH_BUFFER_BIT | GL2.STENCIL_BUFFER_BIT;
        this.gl.clear(clearMask);

        const channelMapStore = appStore.channelMapStore;
        const innerWidth = baseFrame.channelMapInnerOverlayStore.renderWidth;
        const innerHeight = baseFrame.channelMapInnerOverlayStore.renderHeight;
        const gapX = baseFrame.channelMapInnerOverlayStore.gapX;
        const gapY = baseFrame.channelMapInnerOverlayStore.gapY;

        channels.forEach((channel, index) => {
            const column = index % channelMapStore.numColumns;
            const row = Math.floor(index / channelMapStore.numColumns);
            const xOffset = Math.round((innerWidth + gapX) * column * pixelRatio);
            const yOffset = Math.round(height - ((innerHeight + gapY) * (row + 1) - gapY) * pixelRatio);
            const cellWidth = Math.round(innerWidth * pixelRatio);
            const cellHeight = Math.round(innerHeight * pixelRatio);

            this.gl.viewport(xOffset, yOffset, cellWidth, cellHeight);
            this.gl.enable(GL2.SCISSOR_TEST);
            this.gl.scissor(xOffset, yOffset, cellWidth, cellHeight);
            this.gl.clear(clearMask);
            this.gl.disable(GL2.SCISSOR_TEST);

            for (let i = contourFrames.length - 1; i >= 0; --i) {
                const contourFrame = contourFrames[i];
                const contourChannel = transformChannelToFrame(baseFrame, contourFrame, channel, appStore.spectralMatchingType);
                // Contours of other Stokes or settings wait until the current ones replace them.
                if (appStore.contourRequestStore.isChannelCurrent(contourFrame, contourChannel)) {
                    this.renderFrameContours(contourFrame, baseFrame, contourChannel);
                }
            }
        });
        this.copyGLToCanvas();
    }

    private copyGLToCanvas() {
        const ctx = this.canvas.getContext("2d");
        if (ctx) {
            const w = this.canvas.width;
            const h = this.canvas.height;
            ctx.clearRect(0, 0, w, h);
            ctx.drawImage(this.gl.canvas, this.props.column * w, this.props.row * h, w, h, 0, 0, w, h);
        }
    }

    private renderFrameContours = (frame: FrameStore, baseFrame: FrameStore, channel: number) => {
        const isActive = frame === baseFrame;
        let dashFactor: number;
        let transformScale = 1;

        if (baseFrame.spatialReference) {
            const baseRequiredView = baseFrame.spatialReference.requiredFrameView;

            const rangeScale = {
                x: 1.0 / (baseRequiredView.xMax - baseRequiredView.xMin),
                y: 1.0 / (baseRequiredView.yMax - baseRequiredView.yMin)
            };

            if (!baseFrame.spatialTransform) {
                return;
            }

            // Instead of rotating and scaling about an origin on the GPU (float32), we take this out of the shader, and perform beforehand (float64, and consistent)
            const originAdjustedOffset = subtract2D(baseFrame.spatialTransform.origin, scale2D(rotate2D(baseFrame.spatialTransform.origin, baseFrame.spatialTransform.rotation), baseFrame.spatialTransform.scale));

            const rangeOffset = {
                x: (baseFrame.spatialTransform.translation.x - baseRequiredView.xMin + originAdjustedOffset.x) * rangeScale.x,
                y: (baseFrame.spatialTransform.translation.y - baseRequiredView.yMin + originAdjustedOffset.y) * rangeScale.y
            };

            this.gl.uniform2f(this.contourWebGLService.shaderUniforms.RangeScale, rangeScale.x, rangeScale.y);
            this.gl.uniform2f(this.contourWebGLService.shaderUniforms.RangeOffset, rangeOffset.x, rangeOffset.y);
            this.gl.uniform1f(this.contourWebGLService.shaderUniforms.RotationAngle, -baseFrame.spatialTransform.rotation);
            this.gl.uniform1f(this.contourWebGLService.shaderUniforms.ScaleAdjustment, baseFrame.spatialTransform.scale);

            transformScale = baseFrame.spatialTransform.scale;
            dashFactor = ceilToPower(1.0 / baseFrame.spatialReference.zoomLevel, 3.0);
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

            this.gl.uniform2f(this.contourWebGLService.shaderUniforms.RangeOffset, rangeOffset.x, rangeOffset.y);
            this.gl.uniform2f(this.contourWebGLService.shaderUniforms.RangeScale, rangeScale.x, rangeScale.y);
            this.gl.uniform1f(this.contourWebGLService.shaderUniforms.RotationAngle, 0.0);
            this.gl.uniform1f(this.contourWebGLService.shaderUniforms.ScaleAdjustment, 1.0);

            dashFactor = ceilToPower(1.0 / baseFrame.zoomLevel, 3.0);
        }

        const zoomFrame = baseFrame.spatialReference ?? baseFrame;
        const contourZoom = getContourZoomParameters(zoomFrame.effectiveZoomLevel, frame.aspectRatio, transformScale);
        const lineThickness = (AppStore.Instance.pixelRatio * frame.contourConfig.thickness) / contourZoom.zoomY;

        if (isActive) {
            this.gl.uniform1i(this.contourWebGLService.shaderUniforms.ControlMapEnabled, 0);
            this.gl.uniform1i(this.contourWebGLService.shaderUniforms.ControlMapTexture, 0);
        } else {
            const controlMap = frame.getControlMap(baseFrame);
            if (!controlMap) {
                console.error("Could not generate control map for contours");
                return;
            }
            this.gl.uniform1i(this.contourWebGLService.shaderUniforms.ControlMapEnabled, 1);
            this.gl.uniform2f(this.contourWebGLService.shaderUniforms.ControlMapMin, controlMap.minPoint.x, controlMap.minPoint.y);
            this.gl.uniform2f(this.contourWebGLService.shaderUniforms.ControlMapMax, controlMap.maxPoint.x, controlMap.maxPoint.y);
            this.gl.uniform2f(this.contourWebGLService.shaderUniforms.ControlMapSize, controlMap.width, controlMap.height);
            this.gl.activeTexture(GL2.TEXTURE1);
            this.gl.bindTexture(GL2.TEXTURE_2D, controlMap.getTextureX(this.gl));
            this.gl.uniform1i(this.contourWebGLService.shaderUniforms.ControlMapTexture, 1);
        }

        this.gl.uniform1f(this.contourWebGLService.shaderUniforms.LineThickness, lineThickness);
        this.gl.uniform1f(this.contourWebGLService.shaderUniforms.PixelRatio, contourZoom.pixelAspectRatio);
        this.gl.uniform1i(this.contourWebGLService.shaderUniforms.CmapEnabled, frame.contourConfig.isColormapEnabled ? 1 : 0);
        this.gl.uniform1i(this.contourWebGLService.shaderUniforms.CmapInverted, frame.contourConfig.isColormapInverted ? 1 : 0);
        if (frame.contourConfig.isColormapEnabled) {
            this.gl.uniform1i(this.contourWebGLService.shaderUniforms.CmapIndex, COLOR_MAPS_ALL.indexOf(frame.contourConfig.colormap));
            this.gl.uniform1f(this.contourWebGLService.shaderUniforms.Bias, frame.contourConfig.colormapBias);
            this.gl.uniform1f(this.contourWebGLService.shaderUniforms.Contrast, frame.contourConfig.colormapContrast);
        }

        if (frame.contourStores) {
            const levels: number[] = [];
            frame.contourStores.forEach((v, level) => levels.push(level));
            const minVal = Math.min(...levels);
            const maxVal = Math.max(...levels);

            const color = frame.contourConfig.color;
            if (color) {
                this.gl.uniform4f(this.contourWebGLService.shaderUniforms.LineColor, color.r / 255.0, color.g / 255.0, color.b / 255.0, color.a || 1.0);
            } else {
                this.gl.uniform4f(this.contourWebGLService.shaderUniforms.LineColor, 1, 1, 1, 1);
            }

            frame.contourStores.forEach((contourStore, level) => {
                if (frame.contourConfig.isColormapEnabled) {
                    let levelFraction: number;
                    if (minVal !== maxVal) {
                        levelFraction = (level - minVal) / (maxVal - minVal);
                    } else {
                        levelFraction = 1.0;
                    }
                    this.gl.uniform1f(this.contourWebGLService.shaderUniforms.CmapValue, levelFraction);
                }

                // Dash length in canvas pixels
                const dashMode = frame.contourConfig.dashMode;
                const dashLength = dashMode === ContourDashMode.Dashed || (dashMode === ContourDashMode.NegativeOnly && level < 0) ? 8 : 0;
                this.gl.uniform1f(this.contourWebGLService.shaderUniforms.DashLength, AppStore.Instance.pixelRatio * dashLength * dashFactor);

                // Update buffers
                const numGeneratedVertices = contourStore.numGeneratedVertices[channel] ?? [];
                for (let i = 0; i < (contourStore.chunkCount[channel] ?? 0); i++) {
                    contourStore.bindBuffer(channel, i);
                    const numVertices = numGeneratedVertices[i];
                    if (!numVertices) {
                        continue;
                    }
                    this.gl.vertexAttribPointer(this.contourWebGLService.vertexPositionAttribute, 3, GL2.FLOAT, false, 16, 0);
                    this.gl.vertexAttribPointer(this.contourWebGLService.vertexNormalAttribute, 2, GL2.SHORT, false, 16, 12);
                    this.gl.drawArrays(GL2.TRIANGLE_STRIP, 0, numVertices);
                }
            });
        }
    };

    private getRef = ref => {
        this.canvas = ref;
    };

    render() {
        // dummy values to trigger React's componentDidUpdate()
        /* eslint-disable @typescript-eslint/no-unused-vars */
        const appStore = AppStore.Instance;
        const baseFrame = this.props.frame;
        if (baseFrame) {
            const view = baseFrame.requiredFrameView;
        }

        const isServerAnimationStreaming = AnimatorStore.Instance.isServerAnimationStreaming;
        const contourFrames = appStore.contourFrames.get(baseFrame);
        if (contourFrames) {
            for (const frame of contourFrames) {
                const hasCurrentContours = frame.hasCurrentContours;
                const contourProgress = frame.contourProgress;
                const config = frame.contourConfig;
                const thickness = config.thickness;
                const color = config.isColormapEnabled ? config.colormap : config.color;
                const isInverted = config.isColormapInverted;
                const dashMode = config.dashMode;
                const bias = config.colormapBias;
                const contrast = config.colormapContrast;
                frame.contourStores.forEach(contourStore => {
                    Object.values(contourStore.vertexCount).forEach(numVertices => numVertices);
                });
            }
        }
        /* eslint-enable @typescript-eslint/no-unused-vars */

        const padding = baseFrame.overlayStore.padding;
        const className = classNames("contour-div", {docked: this.props.docked});

        return (
            <div className={className}>
                <canvas
                    id="contour-canvas"
                    className="contour-canvas"
                    ref={this.getRef}
                    style={{
                        top: padding.top,
                        left: padding.left,
                        width: baseFrame ? this.props.renderWidth || baseFrame.renderWidth || 1 : 1,
                        height: baseFrame ? this.props.renderHeight || baseFrame.renderHeight || 1 : 1
                    }}
                />
            </div>
        );
    }
}
