import * as React from "react";
import classNames from "classnames";
import {observer} from "mobx-react";
import type {Point2D} from "models";
import {merge, type Subscription} from "rxjs";

import {ContourDashMode} from "enums";
import {ContourWebGLService} from "services";
import {AnimatorStore, AppStore} from "stores";
import {type ContourStore, type FrameStore} from "stores/Frame";
import {ceilToPower, COLOR_MAPS_ALL, GL2, requestElementFrame, rotate2D, scale2D, subtract2D} from "utilities";

import {getPanelOffset} from "../ChannelMapView/panelViewport";

import "./ContourViewComponent.scss";

export interface ContourViewComponentProps {
    docked: boolean;
    frame: FrameStore;
    row: number;
    column: number;
    /** Draws all panels of the channel map, not the channel that the image shows. */
    isChannelMap?: boolean;
}

export function getContourZoomParameters(effectiveZoomLevel: Point2D, frameAspectRatio: number, transformScale: number = 1) {
    return {
        pixelAspectRatio: frameAspectRatio * (effectiveZoomLevel.x / effectiveZoomLevel.y),
        zoomY: effectiveZoomLevel.y * transformScale
    };
}

// Half the dash period at zoom 1 on a standard-density display.
const CONTOUR_DASH_LENGTH = 8;

/** Half the shader's dash period in image pixels. Export zoom already scales the rendered dashes. */
export function getContourDashLength(zoomLevel: number, devicePixelRatio: number, imageRatio: number = 1): number {
    const screenZoomLevel = zoomLevel / imageRatio;
    return devicePixelRatio * CONTOUR_DASH_LENGTH * ceilToPower(1 / screenZoomLevel, 3);
}

@observer
export class ContourViewComponent extends React.Component<ContourViewComponentProps> {
    private canvas: HTMLCanvasElement;
    private gl: WebGL2RenderingContext;
    private contourWebGLService: ContourWebGLService;
    private contourSubscription: Subscription | undefined;
    private updateCanvasFrame: number | undefined;

    componentDidMount() {
        this.contourWebGLService = ContourWebGLService.Instance;
        const gl = this.contourWebGLService.gl;
        if (!gl) {
            console.error("Failed to get WebGL2 context");
            return;
        }
        this.gl = gl;
        const {backendService, tileService} = AppStore.Instance;
        this.triggerUpdate();
        if (this.canvas) {
            this.contourSubscription = merge(backendService.contourStream, tileService.frameStream).subscribe(this.triggerUpdate);
        }
    }

    componentWillUnmount() {
        this.contourSubscription?.unsubscribe();
        if (this.updateCanvasFrame !== undefined) {
            cancelAnimationFrame(this.updateCanvasFrame);
            this.updateCanvasFrame = undefined;
        }
    }

    componentDidUpdate() {
        AppStore.Instance.resetImageRatio();
        this.triggerUpdate();
    }

    private triggerUpdate = () => {
        const animatorStore = AnimatorStore.Instance;
        const contourFrames = AppStore.Instance.contourFrames.get(this.props.frame);
        const isReady = !animatorStore.isServerAnimationActive || contourFrames?.every(frame => frame?.contourProgress === 1);
        // The lines of a channel map come in many messages. Draw them once for each picture of the screen.
        if (isReady && this.updateCanvasFrame === undefined) {
            this.updateCanvasFrame = requestElementFrame(this.canvas, () => {
                this.updateCanvasFrame = undefined;
                this.updateCanvas();
            });
        }
    };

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
        this.contourWebGLService.setCanvasSize(requiredWidth * numColumns, requiredHeight * numRows);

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
        if (baseFrame && this.canvas && this.gl && this.contourWebGLService.shaderUniforms) {
            appStore.setCanvasUpdated();

            const contourFrames = appStore.contourFrames.get(baseFrame);
            this.resizeAndClearCanvas();
            if (this.props.isChannelMap) {
                this.renderPanels(baseFrame);
            } else if (contourFrames) {
                // Render back-to-front to preserve ordering
                for (let i = contourFrames.length - 1; i >= 0; --i) {
                    this.renderFrameContours(contourFrames[i], baseFrame, contourFrames[i].contourStores);
                }
            }
            // draw in 2d canvas
            const ctx = this.canvas.getContext("2d");
            if (ctx) {
                const w = this.canvas.width;
                const h = this.canvas.height;
                ctx.clearRect(0, 0, w, h);
                ctx.drawImage(this.gl.canvas, this.props.column * w, this.props.row * h, w, h, 0, 0, w, h);
            }
        }
    };

    private renderPanels(baseFrame: FrameStore) {
        const {channelMapStore, pixelRatio} = AppStore.Instance;
        const frames = channelMapStore.contourFrames;
        channelMapStore.channelArray.forEach((_channel, index) => {
            const {x, y} = getPanelOffset(baseFrame, index, this.gl.canvas.height);
            this.gl.viewport(x, y, baseFrame.renderWidth * pixelRatio, baseFrame.renderHeight * pixelRatio);
            // Render back-to-front to preserve ordering
            for (let i = frames.length - 1; i >= 0; --i) {
                const lines = frames[i].mapLines.contoursOf(channelMapStore.channelsOf(frames[i])[index]);
                if (lines?.size) {
                    this.renderFrameContours(frames[i], baseFrame, lines);
                }
            }
        });
    }

    private renderFrameContours = (frame: FrameStore, baseFrame: FrameStore, contourStores: ReadonlyMap<number, ContourStore>) => {
        const isActive = frame === baseFrame;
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
        }

        const appStore = AppStore.Instance;
        const zoomFrame = baseFrame.spatialReference ?? baseFrame;
        const contourZoom = getContourZoomParameters(zoomFrame.effectiveZoomLevel, frame.aspectRatio, transformScale);
        const lineThickness = (appStore.pixelRatio * frame.contourConfig.thickness) / contourZoom.zoomY;

        if (isActive) {
            this.gl.uniform1i(this.contourWebGLService.shaderUniforms.ControlMapEnabled, 0);
            this.gl.uniform1i(this.contourWebGLService.shaderUniforms.ControlMapTexture, 0);
        } else {
            const controlMap = frame.getControlMap(baseFrame);
            if (controlMap) {
                this.gl.uniform1i(this.contourWebGLService.shaderUniforms.ControlMapEnabled, 1);
                this.gl.uniform2f(this.contourWebGLService.shaderUniforms.ControlMapMin, controlMap.minPoint.x, controlMap.minPoint.y);
                this.gl.uniform2f(this.contourWebGLService.shaderUniforms.ControlMapMax, controlMap.maxPoint.x, controlMap.maxPoint.y);
                this.gl.uniform2f(this.contourWebGLService.shaderUniforms.ControlMapSize, controlMap.width, controlMap.height);
            } else {
                console.error("Could not generate control map for contours");
            }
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

        if (contourStores.size) {
            const levels: number[] = [];
            contourStores.forEach((v, level) => levels.push(level));
            const minVal = Math.min(...levels);
            const maxVal = Math.max(...levels);

            const color = frame.contourConfig.color;
            if (color) {
                this.gl.uniform4f(this.contourWebGLService.shaderUniforms.LineColor, color.r / 255.0, color.g / 255.0, color.b / 255.0, color.a || 1.0);
            } else {
                this.gl.uniform4f(this.contourWebGLService.shaderUniforms.LineColor, 1, 1, 1, 1);
            }

            const dashMode = frame.contourConfig.dashMode;
            const dashLength = dashMode === ContourDashMode.None ? 0 : getContourDashLength(zoomFrame.zoomLevel, appStore.devicePixelRatio, appStore.imageRatio);
            contourStores.forEach((contourStore, level) => {
                if (frame.contourConfig.isColormapEnabled) {
                    let levelFraction: number;
                    if (minVal !== maxVal) {
                        levelFraction = (level - minVal) / (maxVal - minVal);
                    } else {
                        levelFraction = 1.0;
                    }
                    this.gl.uniform1f(this.contourWebGLService.shaderUniforms.CmapValue, levelFraction);
                }

                const isDashed = dashMode === ContourDashMode.Dashed || (dashMode === ContourDashMode.NegativeOnly && level < 0);
                this.gl.uniform1f(this.contourWebGLService.shaderUniforms.DashLength, isDashed ? dashLength : 0);

                // Update buffers
                for (let i = 0; i < contourStore.chunkCount; i++) {
                    contourStore.bindBuffer(i);
                    const numVertices = contourStore.numGeneratedVertices[i];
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

        const {isChannelMap} = this.props;
        const contourFrames = isChannelMap ? appStore.channelMapStore.contourFrames : appStore.contourFrames.get(baseFrame);
        if (contourFrames) {
            for (const frame of contourFrames) {
                const config = frame.contourConfig;
                const thickness = config.thickness;
                const color = config.isColormapEnabled ? config.colormap : config.color;
                const isInverted = config.isColormapInverted;
                const dashMode = config.dashMode;
                const bias = config.colormapBias;
                const contrast = config.colormapContrast;
                const storesOfChannels = isChannelMap ? appStore.channelMapStore.channelsOf(frame).map(channel => frame.mapLines.contoursOf(channel)) : [frame.contourStores];
                storesOfChannels.forEach(stores =>
                    stores.forEach(contourStore => {
                        const numVertices = contourStore.vertexCount;
                    })
                );
            }
        }
        /* eslint-enable @typescript-eslint/no-unused-vars */

        const padding = (this.props.isChannelMap ? baseFrame.channelMapOuterOverlayStore : baseFrame.overlayStore).padding;
        const {renderWidth, renderHeight} = this.size;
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
                        width: renderWidth || 1,
                        height: renderHeight || 1
                    }}
                />
            </div>
        );
    }
}
