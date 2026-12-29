import * as React from "react";
import classNames from "classnames";
import {action, makeObservable, observable} from "mobx";
import {observer} from "mobx-react";
import {type Subscription} from "rxjs";
import tinycolor from "tinycolor2";

import {ImageType} from "enums";
import {type FrameView, type ImageItem, type Point2D, TileCoordinate} from "models";
import {NO_CHANNEL, PreviewWebGLService, type RasterTile, TILE_SIZE, TileService, TileWebGLService} from "services";
import {AppStore} from "stores";
import type {ColorBlendingStore} from "stores/ColorBlendingStore/ColorBlendingStore";
import {type FrameStore} from "stores/Frame";
import {add2D, copyToFP32Texture, createFP32Texture, getColorForTheme, getOwnerWindow, GetRequiredTiles, GL2, LayerToMip, multiply2D, NUM_TEXTURE_COLOR_MAPS, smoothStep} from "utilities";

import {getPanelOffset} from "../ChannelMapView/panelViewport";

import "./RasterViewComponent.scss";

export class RasterViewComponentProps {
    isDocked: boolean;
    image: ImageItem;
    pixelHighlightValue: number;
    row: number;
    column: number;
    renderWidth?: number;
    renderHeight?: number;
    channel?: number[];
}

/** What the raster shader draws. It has the same numbers. */
enum PixelSelection {
    /** The colors of the values, and the NaN color */
    All = 0,
    /** Black for the pixels with a value, and nothing for the others */
    WithValue = 1,
    /** The NaN color, and nothing for the pixels with a value */
    NaN = 2,
    /** The colors of the values, and black for NaN */
    NaNAsBlack = 3,
    /** Black for NaN, and nothing for the pixels with a value */
    BlackForNaN = 4
}

@observer
export class RasterViewComponent extends React.Component<RasterViewComponentProps> {
    private sub: Subscription;
    private canvas: HTMLCanvasElement;
    private gl: WebGL2RenderingContext;
    /** The animation frame that waits to draw the canvas, and the window that gives it. */
    private pendingFrame: {id: number; window: Window} | undefined;
    private static readonly Float32Max = 3.402823466e38;

    @observable private channels: number[] | undefined;
    @observable private image: ImageItem | undefined;
    @observable private imageStore: FrameStore | undefined;

    constructor(props: RasterViewComponentProps) {
        super(props);
        makeObservable(this);

        // Initialize observable properties
        this.channels = props.channel;
        this.image = props.image;
        this.imageStore = props.image?.store as FrameStore;
    }

    componentDidMount() {
        const isPreview = this.image?.type === ImageType.PV_PREVIEW;
        const gl = isPreview ? PreviewWebGLService.Instance.gl : TileWebGLService.Instance.gl;
        if (!gl) {
            return;
        }
        this.gl = gl;
        if (!isPreview) {
            if (this.canvas) {
                this.updateCanvas();
            }
        }

        this.sub = TileService.Instance.tileStream.subscribe(tileMessage => {
            // The layers of a color blending have other channels in a channel map. The stream has only those that a map or an image shows.
            if (this.channels || !AppStore.Instance.channelMapStore.isChannelMapEnabled || this.imageStore?.isPreview) {
                this.scheduleCanvasUpdate();
            }
        });
    }

    @action componentDidUpdate(prevProps: RasterViewComponentProps) {
        // Update observable properties when props change
        if (prevProps.channel !== this.props.channel) {
            this.channels = this.props.channel;
        }
        if (prevProps.image !== this.props.image) {
            this.image = this.props.image;
            this.imageStore = this.props.image?.store as FrameStore;
        }

        this.scheduleCanvasUpdate();
    }

    componentWillUnmount(): void {
        if (this.sub) {
            this.sub.unsubscribe();
        }
        this.cancelCanvasUpdate();
    }

    private cancelCanvasUpdate() {
        this.pendingFrame?.window.cancelAnimationFrame(this.pendingFrame.id);
        this.pendingFrame = undefined;
    }

    private scheduleCanvasUpdate = () => {
        // The canvas moves to another window when the image viewer is popped out or put back. The window
        // it left may be hidden or closed, and never give the frame.
        const ownerWindow = getOwnerWindow(this.canvas);
        if (this.pendingFrame?.window === ownerWindow) {
            return;
        }
        this.cancelCanvasUpdate();
        const id = ownerWindow.requestAnimationFrame(() => {
            this.pendingFrame = undefined;
            this.updateCanvas();
        });
        this.pendingFrame = {id, window: ownerWindow};
    };

    private renderMultipleCanvas = (frame: FrameStore, shouldKeepPixels: boolean) => {
        const channels = AppStore.Instance.channelMapStore.channelsOf(frame);
        this.gl.clear(shouldKeepPixels ? GL2.DEPTH_BUFFER_BIT : GL2.COLOR_BUFFER_BIT | GL2.DEPTH_BUFFER_BIT);

        if (!channels.length) {
            return;
        }

        channels.forEach((channel, index) => {
            if (channel === NO_CHANNEL) {
                return;
            }
            const {x, y} = getPanelOffset(frame, index, this.gl.canvas.height);
            this.renderCanvas(frame, x, y, Math.floor(frame.renderWidth), Math.floor(frame.renderHeight), channel, shouldKeepPixels);
        });
    };

    private updateCanvas = () => {
        AppStore.Instance.setCanvasUpdated();

        const image = this.props.image;
        const baseFrame = this.props.image?.type === ImageType.COLOR_BLENDING ? this.props.image?.store?.baseFrame : this.props.image?.store;

        if (!baseFrame) {
            return;
        }

        const tileRenderService = baseFrame.isPreview ? PreviewWebGLService.Instance : TileWebGLService.Instance;
        const renderWidth = this.props.renderWidth || baseFrame.renderWidth;
        const renderHeight = this.props.renderHeight || baseFrame.renderHeight;
        const canvas = this.canvas;
        const numImageColumns = AppStore.Instance.imageViewConfigStore.numImageColumns;
        const numImageRows = AppStore.Instance.imageViewConfigStore.numImageRows;
        const channel = this.props.channel;

        if (!canvas || !this.gl) {
            return;
        }

        if (!tileRenderService.cmapTexture) {
            return;
        }

        if (baseFrame) {
            this.updateCanvasSize(baseFrame, renderWidth, renderHeight, numImageColumns, numImageRows);
        }

        const pixelRatio = AppStore.Instance.pixelRatio;
        const column = this.props.column;
        const row = this.props.row;
        const xOffset = column * renderWidth * pixelRatio;
        const yOffset = this.gl.canvas.height - renderHeight * (row + 1) * pixelRatio;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
            return;
        }

        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        const render = (frame: FrameStore, selection: PixelSelection, shouldKeepPixels = false): boolean => {
            const histStokesIndex = frame.renderConfig.stokesIndex;
            const histChannel = frame.renderConfig.histChannel;
            // The histogram of a channel is set when the frame of the channel is complete. Until then, the canvas keeps the last picture.
            const isReady = (frame.channel === histChannel || frame.isPreview || AppStore.Instance.channelMapStore.isChannelMapEnabled) && (frame.stokes === histStokesIndex || frame.polarizations.indexOf(frame.stokes) === histStokesIndex);
            if (isReady) {
                this.updateUniforms(frame, Math.floor(frame.renderWidth), Math.floor(frame.renderHeight), this.props.pixelHighlightValue, selection);
                this.setBlending(selection);
                if (channel && isFinite((channel as number[]).length)) {
                    this.renderMultipleCanvas(frame, shouldKeepPixels);
                } else {
                    this.renderCanvas(frame, xOffset, yOffset, renderWidth, renderHeight, frame.channel, shouldKeepPixels);
                }
                this.gl.disable(GL2.BLEND);
            }
            return isReady;
        };
        const copy = () => ctx.drawImage(this.gl.canvas, column * w, row * h, w, h, 0, 0, w, h);

        if (image?.type === ImageType.COLOR_BLENDING) {
            this.drawColorBlending(ctx, image.store, render, copy, tinycolor(AppStore.Instance.imageViewConfigStore.nanColor).getAlpha());
        } else {
            render(baseFrame, PixelSelection.All);
            copy();
        }
    };

    /** Sets how the pixels of a layer change those that are already in the shared canvas. */
    private setBlending(selection: PixelSelection) {
        if (selection === PixelSelection.WithValue) {
            // Removes what is there
            this.gl.enable(GL2.BLEND);
            this.gl.blendEquation(GL2.FUNC_ADD);
            this.gl.blendFunc(GL2.ZERO, GL2.ONE_MINUS_SRC_ALPHA);
        } else if (selection === PixelSelection.NaN || selection === PixelSelection.BlackForNaN) {
            // The same color from several layers stays the same.
            this.gl.enable(GL2.BLEND);
            this.gl.blendEquation(GL2.MAX);
        } else {
            this.gl.disable(GL2.BLEND);
        }
    }

    /**
     * Adds up the layers. A pixel without a value adds nothing, and has the NaN color only where no visible layer has a value.
     *
     * Copies from the shared canvas are slow. So the places without a value in all layers are found in the shared canvas, and copied once.
     */
    private drawColorBlending(ctx: CanvasRenderingContext2D, {frames, alpha}: ColorBlendingStore, render: (frame: FrameStore, selection: PixelSelection, shouldKeepPixels?: boolean) => boolean, copy: () => void, nanAlpha: number) {
        const layers: FrameStore[] = [];
        ctx.globalCompositeOperation = "lighter";
        frames.forEach((frame, index) => {
            const opacity = alpha[index];
            // Black adds no color, and keeps the background from shining through a layer that is not opaque.
            if (frame && opacity > 0 && render(frame, PixelSelection.NaNAsBlack)) {
                layers.push(frame);
                ctx.globalAlpha = opacity;
                copy();
            }
        });
        ctx.globalAlpha = 1;

        const drawWhereAllAreNaN = (selection: PixelSelection, operation: GlobalCompositeOperation) => {
            layers.forEach((frame, index) => render(frame, selection, index > 0));
            layers.forEach(frame => render(frame, PixelSelection.WithValue, true));
            ctx.globalCompositeOperation = operation;
            copy();
        };
        if (layers.length) {
            if (nanAlpha < 1) {
                // The black must not be behind a color that is not opaque.
                drawWhereAllAreNaN(PixelSelection.BlackForNaN, "destination-out");
            }
            if (nanAlpha > 0) {
                drawWhereAllAreNaN(PixelSelection.NaN, "source-over");
            }
        }
        ctx.globalCompositeOperation = "source-over";
    }

    private updateCanvasSize(frame: FrameStore, renderWidth: number, renderHeight: number, numImageColumns: number, numImageRows: number) {
        const webGLService = frame.isPreview ? PreviewWebGLService.Instance : TileWebGLService.Instance;
        if (!frame) {
            return;
        }

        const appStore = AppStore.Instance;
        const requiredWidth = Math.max(1, renderWidth * appStore.pixelRatio);
        const requiredHeight = Math.max(1, renderHeight * appStore.pixelRatio);

        const gl = webGLService.gl;
        if (!gl) {
            return;
        }

        // Resize and clear the canvas if needed
        if (frame?.isRenderable && (this.canvas.width !== requiredWidth || this.canvas.height !== requiredHeight)) {
            this.canvas.width = requiredWidth;
            this.canvas.height = requiredHeight;
        }
        // Resize and clear the shared WebGL canvas if required
        webGLService.setCanvasSize(requiredWidth * numImageColumns, requiredHeight * numImageRows);

        if (gl.drawingBufferWidth !== gl.canvas.width || gl.drawingBufferHeight !== gl.canvas.height) {
            appStore.decreaseImageRatio();
        } else if (appStore.isImageViewTooLarge) {
            appStore.setIsImageViewTooLarge(false);
        }
    }

    private updateUniforms(frame: FrameStore, renderWidth: number, renderHeight: number, pixelHighlightValue: number, selection: PixelSelection) {
        const appStore = AppStore.Instance;
        const webGLService = frame.isPreview ? PreviewWebGLService.Instance : TileWebGLService.Instance;
        const shaderUniforms = webGLService.shaderUniforms;
        const tileRenderService = webGLService;
        const renderConfig = frame.renderConfig;

        if (renderConfig && shaderUniforms) {
            if (renderConfig.colorMapIndex === -1) {
                tileRenderService.setCustomGradientUniforms(renderConfig.customColormapHexEnd, renderConfig.customColormapHexStart);
            } else if (renderConfig.colorMapIndex >= NUM_TEXTURE_COLOR_MAPS && renderConfig.monoColormapHex) {
                tileRenderService.setCustomGradientUniforms(renderConfig.monoColormapHex);
            }
            this.gl.uniform1i(shaderUniforms.PixelSelection, selection);
            this.gl.uniform1f(shaderUniforms.MinVal, renderConfig.scaleMinVal);
            this.gl.uniform1f(shaderUniforms.MaxVal, renderConfig.scaleMaxVal);
            this.gl.uniform1i(shaderUniforms.CmapIndex, renderConfig.colorMapIndex);
            this.gl.uniform1i(shaderUniforms.ScaleType, renderConfig.scaling);
            this.gl.uniform1i(shaderUniforms.Inverted, renderConfig.isInverted ? 1 : 0);
            this.gl.uniform1i(shaderUniforms.NumColors, renderConfig.numColors);
            this.gl.uniform1f(shaderUniforms.Bias, renderConfig.bias);
            this.gl.uniform1f(shaderUniforms.Contrast, renderConfig.contrast);
            this.gl.uniform1i(shaderUniforms.UseSmoothedBiasContrast, appStore.imageViewConfigStore.shouldUseSmoothedBiasContrast ? 1 : 0);
            this.gl.uniform1f(shaderUniforms.Gamma, renderConfig.gamma);
            this.gl.uniform1f(shaderUniforms.Alpha, renderConfig.alpha);
            this.gl.uniform1f(shaderUniforms.CanvasWidth, renderWidth * appStore.pixelRatio);
            this.gl.uniform1f(shaderUniforms.CanvasHeight, renderHeight * appStore.pixelRatio);

            const nanColor = tinycolor(appStore.imageViewConfigStore.nanColor);
            if (nanColor.isValid()) {
                const rgba = nanColor.toRgb();
                this.gl.uniform4f(shaderUniforms.NaNColor, rgba.r / 255, rgba.g / 255, rgba.b / 255, rgba.a);
            }

            const pixelGridColor = tinycolor(getColorForTheme(appStore.imageViewConfigStore.pixelGridColor));
            if (pixelGridColor.isValid()) {
                const rgba = pixelGridColor.toRgb();
                this.gl.uniform4f(shaderUniforms.PixelGridColor, rgba.r / 255, rgba.g / 255, rgba.b / 255, rgba.a);
            } else {
                this.gl.uniform4f(shaderUniforms.PixelGridColor, 0, 0, 0, 0);
            }

            if (isFinite(pixelHighlightValue) && !appStore.isExportingImage) {
                this.gl.uniform1f(shaderUniforms.PixelHighlightVal, pixelHighlightValue);
            } else {
                this.gl.uniform1f(shaderUniforms.PixelHighlightVal, -RasterViewComponent.Float32Max);
            }
        }
    }

    private renderCanvas(frame: FrameStore, xOffset: number, yOffset: number, renderWidth: number, renderHeight: number, channel: number, shouldKeepPixels = false) {
        if (frame?.isRenderable) {
            const appStore = AppStore.Instance;
            const pixelRatio = devicePixelRatio * appStore.imageRatio;

            this.gl.viewport(xOffset, yOffset, renderWidth * pixelRatio, renderHeight * pixelRatio);
            this.gl.enable(GL2.DEPTH_TEST);

            // Clear a scissored rectangle limited to the current frame
            this.gl.enable(GL2.SCISSOR_TEST);
            this.gl.scissor(xOffset, yOffset, renderWidth * pixelRatio, renderHeight * pixelRatio);
            this.gl.clear(shouldKeepPixels ? GL2.DEPTH_BUFFER_BIT : GL2.COLOR_BUFFER_BIT | GL2.DEPTH_BUFFER_BIT);
            this.gl.disable(GL2.SCISSOR_TEST);

            // Skip rendering if frame is hidden
            if (frame.renderConfig.isVisible) {
                if (this.props.image?.type === ImageType.PV_PREVIEW) {
                    this.renderSingleTileCanvas(frame);
                } else {
                    this.renderTiledCanvas(frame, channel);
                }
            }
        }
    }

    private renderSingleTileCanvas(frame: FrameStore) {
        // For PV preview render
        const rasterData = frame.previewPVRasterData;
        const rasterTile = {data: rasterData, width: frame.frameInfo.fileInfoExtended.width, height: frame.frameInfo.fileInfoExtended.height, textureCoordinate: 0};
        const tile = {x: 0, y: 0, layer: 0} as TileCoordinate;

        this.renderTile(frame, tile, rasterTile, 1);
    }

    private renderTiledCanvas(frame: FrameStore, channel: number) {
        const imageSize = {x: frame.frameInfo.fileInfoExtended.width, y: frame.frameInfo.fileInfoExtended.height};
        const boundedView: FrameView = {
            xMin: Math.max(-0.5, frame.requiredFrameView.xMin),
            xMax: Math.min(frame.requiredFrameView.xMax, imageSize.x - 0.5),
            yMin: Math.max(-0.5, frame.requiredFrameView.yMin),
            yMax: Math.min(frame.requiredFrameView.yMax, imageSize.y - 0.5),
            mip: frame.requiredFrameView.mip
        };

        this.gl.activeTexture(GL2.TEXTURE0);

        const requiredTiles = GetRequiredTiles(boundedView, imageSize, {x: TILE_SIZE, y: TILE_SIZE});
        // Special case when zoomed out
        if (requiredTiles.length === 1 && requiredTiles[0].layer === 0) {
            const mip = LayerToMip(0, imageSize, {x: TILE_SIZE, y: TILE_SIZE});
            this.renderTiles(frame, requiredTiles, channel, mip, false, 3, true);
        } else {
            this.renderTiles(frame, requiredTiles, channel, boundedView.mip, false, 3, true);
        }
    }

    private renderTiles(frame: FrameStore, tiles: TileCoordinate[], channel: number, mip: number, shouldPeek: boolean = false, numPlaceholderLayersHighRes: number, shouldRenderLowRes: boolean) {
        const tileService = TileService.Instance;
        if (!tileService) {
            return;
        }

        const placeholderTileMap = new Map<number, boolean>();
        const highResPlaceholders: TileCoordinate[] = [];

        for (const tile of tiles) {
            const encodedCoordinate = TileCoordinate.encodeCoordinate(tile);
            const rasterTile = tileService.getTile(encodedCoordinate, {fileId: frame.frameInfo.fileId, channel, stokes: frame.stokes}, shouldPeek);
            if (rasterTile) {
                this.renderTile(frame, tile, rasterTile, mip);
            } else {
                // Add high-res placeholders
                if (numPlaceholderLayersHighRes > 0 && mip >= 2) {
                    highResPlaceholders.push({
                        layer: tile.layer + 1,
                        x: tile.x * 2,
                        y: tile.y * 2
                    } as TileCoordinate);
                    highResPlaceholders.push({
                        layer: tile.layer + 1,
                        x: tile.x * 2 + 1,
                        y: tile.y * 2
                    } as TileCoordinate);
                    highResPlaceholders.push({
                        layer: tile.layer + 1,
                        x: tile.x * 2,
                        y: tile.y * 2 + 1
                    } as TileCoordinate);
                    highResPlaceholders.push({
                        layer: tile.layer + 1,
                        x: tile.x * 2 + 1,
                        y: tile.y * 2 + 1
                    } as TileCoordinate);
                }

                // Add low-res placeholders
                if (tile.layer > 0 && shouldRenderLowRes) {
                    const lowResTile = {
                        layer: tile.layer - 1,
                        x: Math.floor(tile.x / 2.0),
                        y: Math.floor(tile.y / 2.0)
                    };
                    placeholderTileMap.set(TileCoordinate.encodeCoordinate(lowResTile), true);
                }
            }
        }

        // Render remaining placeholders
        if (numPlaceholderLayersHighRes > 0 && highResPlaceholders.length) {
            this.renderTiles(frame, highResPlaceholders, channel, mip / 2, true, numPlaceholderLayersHighRes - 1, false);
        }
        if (shouldRenderLowRes) {
            const placeholderTileList: TileCoordinate[] = [];
            placeholderTileMap.forEach((isPlaceholder, encodedTile) => placeholderTileList.push(TileCoordinate.decode(encodedTile)));
            if (placeholderTileList.length) {
                this.renderTiles(frame, placeholderTileList, channel, mip * 2, true, 0, true);
            }
        }
    }

    private renderTile(frame: FrameStore, tile: TileCoordinate, rasterTile: RasterTile, mip: number) {
        const appStore = AppStore.Instance;
        const webGLService = frame.isPreview ? PreviewWebGLService.Instance : TileWebGLService.Instance;
        const tileService = TileService.Instance;
        const isTileBasedRender = this.props.image?.type !== ImageType.PV_PREVIEW;
        const shaderUniforms = webGLService.shaderUniforms;

        if (!rasterTile) {
            return;
        }

        if (rasterTile.data && isTileBasedRender) {
            tileService.uploadTileToGPU(rasterTile);
            delete rasterTile.data;
        }

        let previewTexture: WebGLTexture | null = null;
        if (!isTileBasedRender && rasterTile.width != null && rasterTile.height != null && rasterTile.width * rasterTile.height === rasterTile.data?.length) {
            previewTexture = createFP32Texture(this.gl, rasterTile.width, rasterTile.height, GL2.TEXTURE0);
            if (previewTexture && rasterTile.data) {
                copyToFP32Texture(this.gl, previewTexture, rasterTile.data, GL2.TEXTURE0, rasterTile.width, rasterTile.height, 0, 0);
                this.gl.bindTexture(GL2.TEXTURE_2D, previewTexture);
                this.gl.texParameteri(GL2.TEXTURE_2D, GL2.TEXTURE_MIN_FILTER, GL2.NEAREST);
                this.gl.texParameteri(GL2.TEXTURE_2D, GL2.TEXTURE_MAG_FILTER, GL2.NEAREST);
                this.gl.uniform2f(shaderUniforms.TileTextureOffset, 0, 0);
                this.gl.uniform2f(shaderUniforms.TileTextureSize, rasterTile.width, rasterTile.height);
            }
        } else {
            const textureParameters = tileService?.getTileTextureParameters(rasterTile);
            if (textureParameters) {
                this.gl.bindTexture(GL2.TEXTURE_2D, textureParameters.texture);
                this.gl.texParameteri(GL2.TEXTURE_2D, GL2.TEXTURE_MIN_FILTER, GL2.NEAREST);
                this.gl.texParameteri(GL2.TEXTURE_2D, GL2.TEXTURE_MAG_FILTER, GL2.NEAREST);
                this.gl.uniform2f(shaderUniforms.TileTextureOffset, textureParameters.offset.x, textureParameters.offset.y);
                this.gl.uniform2f(shaderUniforms.TileTextureSize, TILE_SIZE, TILE_SIZE);
            }
        }

        const spatialRef = frame.spatialReference || frame;
        const full = spatialRef.requiredFrameView;

        const tileSizeAdjusted = mip * TILE_SIZE;
        const tileImageView: FrameView = {
            xMin: tile.x * tileSizeAdjusted,
            yMin: tile.y * tileSizeAdjusted,
            xMax: (tile.x + 1) * tileSizeAdjusted,
            yMax: (tile.y + 1) * tileSizeAdjusted,
            mip: 1
        };
        let bottomLeft = {x: tileImageView.xMin - full.xMin - 0.5, y: tileImageView.yMin - full.yMin - 0.5};
        const tileScaling = {x: mip * spatialRef.effectiveZoomLevel.x, y: mip * spatialRef.effectiveZoomLevel.y};

        if (frame.spatialReference && frame.spatialTransform) {
            bottomLeft = add2D(bottomLeft, frame.spatialTransform.translation);
            // set origin of rotation to image center
            const rotationOriginImageSpace: Point2D = add2D(frame.spatialTransform.origin, frame.spatialTransform.translation);
            const rotationOriginCanvasSpace: Point2D = {
                x: spatialRef.effectiveZoomLevel.x * (rotationOriginImageSpace.x - full.xMin),
                y: spatialRef.effectiveZoomLevel.y * (rotationOriginImageSpace.y - full.yMin)
            };
            this.gl.uniform2f(shaderUniforms.RotationOrigin, rotationOriginCanvasSpace.x, rotationOriginCanvasSpace.y);
            this.gl.uniform1f(shaderUniforms.RotationAngle, -frame.spatialTransform.rotation);
            this.gl.uniform1f(shaderUniforms.ScaleAdjustment, frame.spatialTransform.scale);
        } else {
            this.gl.uniform2f(shaderUniforms.RotationOrigin, 0, 0);
            this.gl.uniform1f(shaderUniforms.RotationAngle, 0);
            this.gl.uniform1f(shaderUniforms.ScaleAdjustment, 1);
        }

        let zoom;
        let zoomFactor = 1.0;
        let aspectRatio = 1.0;
        if (frame.spatialReference && frame.spatialTransform) {
            zoomFactor = frame.spatialTransform.scale;
            zoom = (frame.spatialReference.zoomLevel / appStore.pixelRatio) * zoomFactor;
        } else {
            aspectRatio = frame.aspectRatio;
            zoom = frame.zoomLevel / appStore.pixelRatio;
        }

        const pixelGridZoomLow = 6.0;
        const pixelGridZoomHigh = 12.0;

        if (zoom >= pixelGridZoomLow && mip === 1 && appStore.imageViewConfigStore.isPixelGridVisible) {
            const cutoff = 0.5 / zoom;
            const opacity = 0.25 * smoothStep(zoom, pixelGridZoomLow, pixelGridZoomHigh);
            this.gl.uniform1f(shaderUniforms.PixelGridCutoff, cutoff);
            this.gl.uniform1f(shaderUniforms.PixelGridOpacity, opacity);
        } else {
            this.gl.uniform1f(shaderUniforms.PixelGridOpacity, 0);
        }
        this.gl.uniform1f(shaderUniforms.PixelAspectRatio, aspectRatio);
        // take zoom level into account to convert from image space to canvas space
        bottomLeft = multiply2D(bottomLeft, spatialRef.effectiveZoomLevel);
        this.gl.uniform2f(shaderUniforms.TileSize, rasterTile.width ?? 0, rasterTile.height ?? 0);
        this.gl.uniform2f(shaderUniforms.TileOffset, bottomLeft.x, bottomLeft.y);
        this.gl.uniform2f(shaderUniforms.TileScaling, tileScaling.x, tileScaling.y);
        this.gl.drawArrays(GL2.TRIANGLE_STRIP, 0, 4);
        // Every redraw of a PV preview makes a new texture. Free it now, rather than when the browser collects garbage.
        this.gl.deleteTexture(previewTexture);
    }

    private getRef = ref => {
        this.canvas = ref;
    };

    render() {
        // dummy values to trigger React's componentDidUpdate()
        /* eslint-disable @typescript-eslint/no-unused-vars */
        const appStore = AppStore.Instance;
        const baseFrame = this.props.image?.type === ImageType.COLOR_BLENDING ? this.props.image?.store?.baseFrame : this.props.image?.store;

        const frames = this.props.image?.type === ImageType.COLOR_BLENDING ? this.props.image?.store?.frames : [this.props.image?.store];
        for (const frame of frames) {
            if (frame) {
                const spatialReference = frame.spatialReference || frame;
                const frameView = spatialReference.requiredFrameView;
                const currentView = spatialReference.currentFrameView;
                const colorMapping = {
                    min: frame.renderConfig.scaleMinVal,
                    max: frame.renderConfig.scaleMaxVal,
                    colorMap: frame.renderConfig.colorMapIndex,
                    customHex: frame.renderConfig.customColormapHexEnd,
                    customStartHex: frame.renderConfig.customColormapHexStart,
                    contrast: frame.renderConfig.contrast,
                    bias: frame.renderConfig.bias,
                    useSmoothedBiasContrast: appStore.imageViewConfigStore.shouldUseSmoothedBiasContrast,
                    scaling: frame.renderConfig.scaling,
                    gamma: frame.renderConfig.gamma,
                    alpha: frame.renderConfig.alpha,
                    inverted: frame.renderConfig.isInverted,
                    numColors: frame.renderConfig.numColors,
                    visibility: frame.renderConfig.isVisible,
                    nanColorHex: appStore.imageViewConfigStore.nanColor,
                    pixelGridVisible: appStore.imageViewConfigStore.isPixelGridVisible,
                    pixelGridColor: getColorForTheme(appStore.imageViewConfigStore.pixelGridColor),
                    axisZoomX: spatialReference.axisZoomLevel.x,
                    axisZoomY: spatialReference.axisZoomLevel.y
                };
                const ratio = appStore.imageRatio;
                const channels = this.props.channel && appStore.channelMapStore.channelsOf(frame);
            }
        }
        if (this.props.image?.type === ImageType.COLOR_BLENDING) {
            const alpha = this.props.image?.store?.alpha;
        }
        /* eslint-enable @typescript-eslint/no-unused-vars */

        if (!baseFrame) {
            return null;
        }

        const padding = baseFrame.overlayStore.padding;
        const className = classNames(`raster-div`, {docked: this.props.isDocked});

        return (
            <div className={className} style={{top: 0, left: 0}}>
                <canvas
                    className={`raster-canvas`}
                    id="raster-canvas"
                    ref={this.getRef}
                    style={{
                        top: padding.top,
                        left: padding.left,
                        width: baseFrame?.isRenderable ? this.props.renderWidth || baseFrame.renderWidth || 1 : 1,
                        height: baseFrame?.isRenderable ? this.props.renderHeight || baseFrame.renderHeight || 1 : 1
                    }}
                />
            </div>
        );
    }
}
