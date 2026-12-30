import * as React from "react";
import classNames from "classnames";
import {observer} from "mobx-react";
import tinycolor from "tinycolor2";

import {canvasToTransformedImagePos} from "components/ImageView/RegionView/shared";
import {CatalogDisplayMode, CatalogOverlayShape, CatalogTextureType, ImageViewLayer} from "enums";
import {CatalogWebGLService} from "services";
import {AppStore, CatalogStore} from "stores";
import {type FrameStore} from "stores/Frame";
import {closestCatalogIndexToCursor, COLOR_MAPS_ALL, GL2, requestElementFrame, rotate2D, scale2D, subtract2D} from "utilities";

import "./CatalogViewGLComponent.scss";

export interface CatalogViewGLComponentProps {
    docked: boolean;
    frame: FrameStore;
}

@observer
export class CatalogViewGLComponent extends React.Component<CatalogViewGLComponentProps> {
    private canvas: HTMLCanvasElement;
    private gl: WebGL2RenderingContext;
    private catalogWebGLService: CatalogWebGLService;

    componentDidMount() {
        this.catalogWebGLService = CatalogWebGLService.Instance;
        const gl = this.catalogWebGLService.gl;
        if (!gl) {
            console.error("Failed to get WebGL2 context");
            return;
        }
        this.gl = gl;
        if (this.canvas) {
            this.updateCanvas();
        }
    }

    componentDidUpdate() {
        AppStore.Instance.resetImageRatio();
        requestElementFrame(this.canvas, this.updateCanvas);
    }

    private getRef = ref => {
        this.canvas = ref;
    };

    render() {
        // dummy values to trigger React's componentDidUpdate()
        /* eslint-disable @typescript-eslint/no-unused-vars */
        const appStore = AppStore.Instance;
        const cmapTexture = CatalogWebGLService.Instance.cmapTexture;
        const baseFrame = this.props.frame;
        if (baseFrame) {
            const view = baseFrame.requiredFrameView;
        }

        const catalogStore = appStore.catalogStore;
        const catalogFileIds = catalogStore.visibleCatalogFiles.get(baseFrame);
        catalogStore.catalogGLData.forEach((catalog, fileId) => {
            const catalogDisplayStore = catalogStore.getCatalogDisplayStore(fileId);
            if (!catalogDisplayStore) {
                return;
            }
            const numVertices = catalogStore.catalogCounts.get(fileId);
            const numSelectedVertices = catalogStore.catalogProfileStores.get(fileId)?.selectedPointIndices.length;
            const shouldShowSelectedData = catalogDisplayStore.isShowingSelectedData;
            const color = catalogDisplayStore.catalogColor;
            const selectedColor = catalogDisplayStore.highlightColor;
            const pointSize = catalogDisplayStore.catalogSize;
            const catalogSourceRadiusType = catalogDisplayStore.catalogSourceRadiusType;
            const shape = catalogDisplayStore.catalogShape;
            const thickness = catalogDisplayStore.thickness;
            const displayMode = catalogDisplayStore.catalogDisplayMode;
            // size
            const sizeMapColumn = catalogDisplayStore.sizeMapColumn;
            const sizeMaxArea = catalogDisplayStore.sizeMax.area;
            const sizeMinArea = catalogDisplayStore.sizeMin.area;
            const sizeMaxDiameter = catalogDisplayStore.sizeMax.diameter;
            const sizeMinDiameter = catalogDisplayStore.sizeMin.diameter;
            const sizeColumnMaxClipd = catalogDisplayStore.sizeColumnMax.clipd;
            const sizeColumnMinClipd = catalogDisplayStore.sizeColumnMin.clipd;
            const hasSizeArea = catalogDisplayStore.isSizeAreaMode;
            const sizeScalingType = catalogDisplayStore.sizeScalingType;
            const sizeScalingParameter = catalogDisplayStore.sizeScalingParameter;
            const isImagePixelSize = catalogDisplayStore.isImagePixelSize;
            const isAngularSize = catalogDisplayStore.isAngularSize;
            const canvassizeUnit = catalogDisplayStore.canvasSizeUnit;
            const worldSizeUnit = catalogDisplayStore.worldSizeUnit;
            // size minor
            const sizeMinorMapColumn = catalogDisplayStore.sizeMinorMapColumn;
            const sizeMinorColumnMaxClipd = catalogDisplayStore.sizeMinorColumnMax.clipd;
            const sizeMinorColumnMinClipd = catalogDisplayStore.sizeMinorColumnMin.clipd;
            const hasSizeMinorArea = catalogDisplayStore.isSizeMinorAreaMode;
            const sizeMinorScalingType = catalogDisplayStore.sizeMinorScalingType;
            const sizeMinorScalingParameter = catalogDisplayStore.sizeMinorScalingParameter;
            // color
            const colorMapColumn = catalogDisplayStore.colorMapColumn;
            const colorMap = catalogDisplayStore.colorMap;
            const colorScalingType = catalogDisplayStore.colorScalingType;
            const colorScalingParameter = catalogDisplayStore.colorScalingParameter;
            const isColorMapInverted = catalogDisplayStore.isInvertedColorMap;
            const colorColumnMaxClipd = catalogDisplayStore.colorColumnMax.clipd;
            const colorColumnMinClipd = catalogDisplayStore.colorColumnMin.clipd;
            // orientation
            const orientationMapColumn = catalogDisplayStore.orientationMapColumn;
            const orientationScalingType = catalogDisplayStore.orientationScalingType;
            const orientationScalingParameter = catalogDisplayStore.orientationScalingParameter;
            const angleMax = catalogDisplayStore.angleMax;
            const angleMin = catalogDisplayStore.angleMin;
            const orientationMaxClipd = catalogDisplayStore.orientationMax.clipd;
            const orientationMinClipd = catalogDisplayStore.orientationMin.clipd;
        });
        /* eslint-enable @typescript-eslint/no-unused-vars */

        const padding = baseFrame.overlayStore.padding;
        const className = classNames("catalog-div", {docked: this.props.docked, active: appStore.activeLayer === ImageViewLayer.Catalog});

        return (
            <div className={className}>
                <canvas
                    id="catalog-canvas"
                    className="catalog-canvas"
                    ref={this.getRef}
                    onClick={evn => this.onClick(evn)}
                    onDoubleClick={this.onDoubleClick}
                    style={{
                        top: padding.top,
                        left: padding.left,
                        width: baseFrame ? baseFrame.renderWidth || 1 : 1,
                        height: baseFrame ? baseFrame.renderHeight || 1 : 1
                    }}
                />
            </div>
        );
    }

    private resizeAndClearCanvas() {
        const frame = this.props.frame;
        if (!frame) {
            return;
        }

        const reqWidth = Math.round(Math.max(1, frame.renderWidth * AppStore.Instance.pixelRatio));
        const reqHeight = Math.round(Math.max(1, frame.renderHeight * AppStore.Instance.pixelRatio));
        // Resize canvas if necessary
        if (this.canvas.width !== reqWidth || this.canvas.height !== reqHeight) {
            this.canvas.width = reqWidth;
            this.canvas.height = reqHeight;
            this.catalogWebGLService.setCanvasSize(reqWidth, reqHeight);
        }
        // Otherwise just clear it
        this.gl.clearColor(0, 0, 0, 0);
        const clearMask = GL2.COLOR_BUFFER_BIT | GL2.DEPTH_BUFFER_BIT | GL2.STENCIL_BUFFER_BIT;
        this.gl.clear(clearMask);
    }

    private updateCanvas = () => {
        const baseFrame = this.props.frame;

        if (baseFrame && this.canvas && this.gl && this.catalogWebGLService.shaderUniforms) {
            this.resizeAndClearCanvas();
            this.renderCatalog();
            // draw in 2d canvas
            const ctx = this.canvas.getContext("2d");
            if (ctx) {
                ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
                ctx.drawImage(this.gl.canvas, 0, 0, this.canvas.width, this.canvas.height);
            }
        }
    };

    private renderCatalog() {
        const catalogStore = CatalogStore.Instance;
        // For alpha blending (soft lines)
        this.gl.enable(GL2.BLEND);
        this.gl.blendFunc(GL2.SRC_ALPHA, GL2.ONE_MINUS_SRC_ALPHA);
        // depth test
        this.gl.enable(GL2.DEPTH_TEST);
        this.gl.depthFunc(GL2.LEQUAL);
        this.gl.clear(GL2.COLOR_BUFFER_BIT | GL2.DEPTH_BUFFER_BIT);
        const shaderUniforms = this.catalogWebGLService.shaderUniforms;
        let rangeScale = {x: 1.0, y: 1.0};
        let rangeOffset = {x: 0.0, y: 0.0};
        let rotationAngle = 0.0;
        let scaleAdjustment = 1.0;
        const destinationFrame = this.props.frame;
        catalogStore.visibleCatalogFiles.get(destinationFrame)?.forEach(fileId => {
            const catalog = catalogStore.catalogGLData.get(fileId);
            const catalogDisplayStore = catalogStore.getCatalogDisplayStore(fileId);
            const count = catalogStore.catalogCounts.get(fileId);
            if (catalog && catalogDisplayStore && count && count > 0) {
                const frame = catalogStore.frameOf(fileId);
                const isActive = frame === destinationFrame;

                if (!catalogDisplayStore.isSourceSizeDefined) {
                    return;
                }

                const shape = catalogDisplayStore.shapeSettings;
                if (!shape) {
                    return;
                }
                const featherWidth = (shape.featherWidth ?? 0) * AppStore.Instance.pixelRatio;
                const lineThickness = catalogDisplayStore.thickness * (shape.thicknessBase ?? 1) * AppStore.Instance.pixelRatio;
                const color = tinycolor(catalogDisplayStore.catalogColor).toRgb();
                const selectedSourceColor = tinycolor(catalogDisplayStore.highlightColor).toRgb();
                const pointSize = catalogDisplayStore.isImagePixelSize ? catalogDisplayStore.catalogSize : catalogDisplayStore.catalogSize + (shape.diameterBase ?? 0);
                this.gl.uniform1f(shaderUniforms.LineThickness, lineThickness);
                this.gl.uniform1i(shaderUniforms.ShowSelectedSource, catalogDisplayStore.isShowingSelectedData ? 1.0 : 0.0);
                // frameView
                let sourceFrame = frame;
                if (!isActive) {
                    sourceFrame = destinationFrame;
                }
                if (!sourceFrame) {
                    return;
                }
                const zoomFrame = sourceFrame.spatialReference ?? sourceFrame;
                const effectiveZoomLevel = zoomFrame.effectiveZoomLevel;
                const frameAspectRatio = sourceFrame.spatialReference?.aspectRatio ?? sourceFrame.aspectRatio;
                if (sourceFrame.spatialReference) {
                    const baseRequiredView = sourceFrame.spatialReference.requiredFrameView;
                    if (!sourceFrame.spatialTransform) {
                        return;
                    }
                    const originAdjustedOffset = subtract2D(sourceFrame.spatialTransform.origin, scale2D(rotate2D(sourceFrame.spatialTransform.origin, sourceFrame.spatialTransform.rotation), sourceFrame.spatialTransform.scale));

                    rangeScale = {
                        x: 1.0 / (baseRequiredView.xMax - baseRequiredView.xMin),
                        y: 1.0 / (baseRequiredView.yMax - baseRequiredView.yMin)
                    };

                    rangeOffset = {
                        x: (sourceFrame.spatialTransform.translation.x - baseRequiredView.xMin + originAdjustedOffset.x) * rangeScale.x,
                        y: (sourceFrame.spatialTransform.translation.y - baseRequiredView.yMin + originAdjustedOffset.y) * rangeScale.y
                    };
                    rotationAngle = -sourceFrame.spatialTransform.rotation;
                    scaleAdjustment = sourceFrame.spatialTransform.scale;
                } else {
                    const baseRequiredView = sourceFrame.requiredFrameView;
                    rangeScale = {
                        x: 1.0 / (baseRequiredView.xMax - baseRequiredView.xMin),
                        y: 1.0 / (baseRequiredView.yMax - baseRequiredView.yMin)
                    };

                    rangeOffset = {
                        x: -baseRequiredView.xMin * rangeScale.x,
                        y: -baseRequiredView.yMin * rangeScale.y
                    };
                    rotationAngle = 0.0;
                    scaleAdjustment = 1.0;
                }

                this.gl.uniform2f(shaderUniforms.RangeOffset, rangeOffset.x, rangeOffset.y);
                this.gl.uniform2f(shaderUniforms.RangeScale, rangeScale.x, rangeScale.y);
                this.gl.uniform1f(shaderUniforms.ScaleAdjustment, scaleAdjustment);
                this.gl.uniform1f(shaderUniforms.RotationAngle, rotationAngle);
                this.gl.uniform2f(shaderUniforms.ZoomLevel, effectiveZoomLevel.x, effectiveZoomLevel.y);
                this.gl.uniform1f(shaderUniforms.PixelRatio, frameAspectRatio);

                // size
                const isAngularSizeMode = catalogDisplayStore.catalogDisplayMode === CatalogDisplayMode.WORLD;
                this.gl.uniform1i(shaderUniforms.SizeMajorMapEnabled, 0);
                this.gl.uniform1i(shaderUniforms.AreaMode, catalogDisplayStore.isSizeAreaMode ? 1 : 0);
                const sizeTexture = this.catalogWebGLService.getDataTexture(fileId, CatalogTextureType.Size);
                this.gl.uniform1i(shaderUniforms.IsImagePixelSize, catalogDisplayStore.isImagePixelSize ? 1 : 0);
                this.gl.uniform1i(shaderUniforms.IsAngularSizeMode, isAngularSizeMode ? 1 : 0);
                if (isAngularSizeMode && !sizeTexture) {
                    return;
                }
                if (!catalogDisplayStore.isSizeMapDisabled && sizeTexture) {
                    this.gl.uniform1i(shaderUniforms.SizeMajorMapEnabled, 1);
                    this.gl.activeTexture(GL2.TEXTURE3);
                    this.gl.bindTexture(GL2.TEXTURE_2D, sizeTexture);
                    this.gl.uniform1i(shaderUniforms.SizeTexture, 3);
                }

                // color
                this.gl.uniform1i(shaderUniforms.CmapEnabled, 0);
                const colorTexture = this.catalogWebGLService.getDataTexture(fileId, CatalogTextureType.Color);
                if (!catalogDisplayStore.isColorMapDisabled && colorTexture) {
                    this.gl.uniform1i(shaderUniforms.CmapEnabled, 1);
                    this.gl.uniform1i(shaderUniforms.CmapIndex, COLOR_MAPS_ALL.indexOf(catalogDisplayStore.colorMap));
                    this.gl.activeTexture(GL2.TEXTURE4);
                    this.gl.bindTexture(GL2.TEXTURE_2D, colorTexture);
                    this.gl.uniform1i(shaderUniforms.ColorTexture, 4);
                }

                this.gl.uniform1f(shaderUniforms.FeatherWidth, featherWidth);

                // orientation
                this.gl.uniform1i(shaderUniforms.OmapEnabled, 0);
                const orientationTexture = this.catalogWebGLService.getDataTexture(fileId, CatalogTextureType.Orientation);
                if (!catalogDisplayStore.isOrientationMapDisabled && orientationTexture) {
                    this.gl.uniform1i(shaderUniforms.OmapEnabled, 1);
                    this.gl.activeTexture(GL2.TEXTURE5);
                    this.gl.bindTexture(GL2.TEXTURE_2D, orientationTexture);
                    this.gl.uniform1i(shaderUniforms.OrientationTexture, 5);
                }

                // selected source
                // Bound whether or not this catalog has a selection: leaving the one integer sampler
                // on the default unit, alongside a float texture, makes the draw fail for the
                // overlay as a whole. A catalog restored from a workspace has no selection texture
                // until something makes one, which is how the overlay came back invisible.
                const selectedSource = this.catalogWebGLService.getDataTexture(fileId, CatalogTextureType.SelectedSource) ?? this.catalogWebGLService.emptySelectedSourceTexture;
                this.gl.activeTexture(GL2.TEXTURE6);
                this.gl.bindTexture(GL2.TEXTURE_2D, selectedSource ?? null);
                this.gl.uniform1i(shaderUniforms.SelectedSourceTexture, 6);

                // size minor
                this.gl.uniform1i(shaderUniforms.SizeMinorMapEnabled, 0);
                this.gl.uniform1i(shaderUniforms.AreaModeMinor, catalogDisplayStore.isSizeMinorAreaMode ? 1 : 0);
                const sizeMinorTexture = this.catalogWebGLService.getDataTexture(fileId, CatalogTextureType.SizeMinor);
                if (isAngularSizeMode && !catalogDisplayStore.isSizeMinorMapDisabled && catalogDisplayStore.catalogShape === CatalogOverlayShape.ELLIPSE_LINED && !sizeMinorTexture) {
                    return;
                }
                if (!catalogDisplayStore.isSizeMinorMapDisabled && sizeMinorTexture && catalogDisplayStore.catalogShape === CatalogOverlayShape.ELLIPSE_LINED) {
                    this.gl.uniform1i(shaderUniforms.SizeMinorMapEnabled, 1);
                    this.gl.activeTexture(GL2.TEXTURE7);
                    this.gl.bindTexture(GL2.TEXTURE_2D, sizeMinorTexture);
                    this.gl.uniform1i(shaderUniforms.SizeMinorTexture, 7);
                }

                // position
                if (isActive) {
                    this.gl.uniform1i(shaderUniforms.ControlMapEnabled, 0);
                    this.gl.uniform1i(shaderUniforms.ControlMapTexture, 0);
                } else {
                    if (!frame) {
                        return;
                    }
                    const controlMap = frame.getCatalogControlMap(destinationFrame);
                    if (controlMap) {
                        controlMap.updateCatalogBoundary();
                        this.gl.uniform1i(shaderUniforms.ControlMapEnabled, 1);
                        this.gl.uniform2f(shaderUniforms.ControlMapMin, controlMap.minPoint.x, controlMap.minPoint.y);
                        this.gl.uniform2f(shaderUniforms.ControlMapMax, controlMap.maxPoint.x, controlMap.maxPoint.y);
                        this.gl.uniform2f(shaderUniforms.ControlMapSize, controlMap.width, controlMap.height);
                    } else {
                        console.error("Could not generate control map for catalog overlays");
                    }
                    this.gl.activeTexture(GL2.TEXTURE1);
                    this.gl.bindTexture(GL2.TEXTURE_2D, controlMap.getTextureX(this.gl));
                    this.gl.uniform1i(shaderUniforms.ControlMapTexture, 1);
                }

                const hasSources = this.catalogWebGLService.updatePositionTexture(fileId);
                const positionTexture = this.catalogWebGLService.getDataTexture(fileId, CatalogTextureType.Position);
                if (positionTexture) {
                    this.gl.activeTexture(GL2.TEXTURE2);
                    this.gl.bindTexture(GL2.TEXTURE_2D, positionTexture);
                    this.gl.uniform1i(shaderUniforms.PositionTexture, 2);
                }

                if (hasSources) {
                    this.gl.uniform3f(shaderUniforms.PointColor, color.r / 255.0, color.g / 255.0, color.b / 255.0);
                    this.gl.uniform3f(shaderUniforms.SelectedSourceColor, selectedSourceColor.r / 255.0, selectedSourceColor.g / 255.0, selectedSourceColor.b / 255.0);
                    this.gl.uniform1i(shaderUniforms.ShapeType, catalogDisplayStore.catalogShape);
                    this.gl.uniform1f(shaderUniforms.PointSize, catalogDisplayStore.isImagePixelSize ? pointSize : pointSize * AppStore.Instance.pixelRatio);
                    this.gl.drawArrays(GL2.TRIANGLES, 0, count * 6);
                    this.gl.finish();
                }
            }
        });
    }

    private onClick = event => {
        const clickEvent = event.nativeEvent;
        const catalogStore = CatalogStore.Instance;

        const selectedPoint: {fileId: number | undefined; minIndex: number | undefined; minDistanceSquared: number} = {fileId: undefined, minIndex: undefined, minDistanceSquared: Number.MAX_VALUE};
        catalogStore.visibleCatalogFiles.get(this.props.frame)?.forEach(fileId => {
            const catalog = catalogStore.catalogGLData.get(fileId);
            const count = catalogStore.catalogCounts.get(fileId);
            const frame = catalogStore.frameOf(fileId);
            if (!catalog || !count || !frame) {
                return;
            }
            const catalogDisplayStore = catalogStore.getCatalogDisplayStore(fileId);
            if (!catalogDisplayStore?.isSourceSizeDefined) {
                return;
            }
            const cursorPosImageSpace = canvasToTransformedImagePos(clickEvent.offsetX, clickEvent.offsetY, frame, frame.renderWidth, frame.renderHeight);
            const zoomLevelY = (frame.spatialReference ?? frame).effectiveZoomLevel?.y;
            const closestPoint = closestCatalogIndexToCursor(cursorPosImageSpace, catalog.x.subarray(0, count), catalog.y.subarray(0, count), catalogDisplayStore.getPlottedSourcePredicate(zoomLevelY));
            if (closestPoint.minDistanceSquared < selectedPoint.minDistanceSquared) {
                selectedPoint.minIndex = closestPoint.minIndex;
                selectedPoint.minDistanceSquared = closestPoint.minDistanceSquared;
                selectedPoint.fileId = fileId;
            }
        });

        if (selectedPoint.fileId !== undefined && selectedPoint.minIndex !== undefined) {
            const catalogProfileStore = catalogStore.catalogProfileStores.get(selectedPoint.fileId);
            if (catalogProfileStore) {
                const catalogDisplayStore = catalogStore.getCatalogDisplayStore(selectedPoint.fileId);
                catalogStore.widgetBindings.showInTable(selectedPoint.fileId);
                const matched = catalogProfileStore.rows.getOriginIndices([selectedPoint.minIndex]);
                catalogProfileStore.setSelectedPointIndices(matched, false);
                catalogDisplayStore?.requestCatalogTableAutoScroll();
            }
        }
    };

    private onDoubleClick() {
        const catalogStore = CatalogStore.Instance;
        if (catalogStore?.catalogGLData?.size) {
            catalogStore.catalogProfileStores?.forEach(profileStore => {
                profileStore.setSelectedPointIndices([], false);
            });
        }
    }
}
