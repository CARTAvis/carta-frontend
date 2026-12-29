import {getBeamPlotProps} from "components/ImageView/BeamProfileOverlay/BeamProfileOverlayComponent";
import {getContourDashLength} from "components/ImageView/ContourView/ContourViewComponent";
import {AstFonts} from "components/Shared";
import {BeamOverlayMode, BeamType, ContourDashMode, ImageType, VectorOverlaySource} from "enums";
import {type ImageViewItem, type Point2D} from "models";
import {AppStore, type CatalogDisplayStore, type OverlayColorbarSettings, type OverlaySettings, type Padding} from "stores";
import {type FrameStore} from "stores/Frame";
import {clamp, getChannelMapCell, getColorForTheme} from "utilities";
import {getColorbarStagePosition} from "utilities/colorbarLayout";

import {renderAstOverlayToSvg} from "./astSvgExport";
import {type BeamPlotProps as BeamSvgProps, renderBeamToSvg} from "./beamSvgExport";
import {buildCatalogSvg, type CatalogMappedArrays} from "./catalogLayerSvgExport";
import {renderColorbarToSvg} from "./colorbarSvgExport";
import {renderContoursToSvg} from "./contourSvgExport";
import {findElementInAllDocuments, getChannelMapLabelBounds} from "./imageExportDom";
import {createImageToCanvasMapper, createOverlayPointTransform, getDestinationFrameView} from "./imageViewSvgGeometry";
import {canShowTextInPdf} from "./pdfFont";
import {renderRegionsToSvg} from "./regionSvgExport";
import {renderScaleBarToSvg} from "./scaleBarSvgExport";
import {sampleSvgColormapColor} from "./svgColor";
import {alignSvgTextBaselines, buildSvgDocument, createSvgElement, createSvgText, createSvgUse, embedRasterAsSvgImage, namespaceSvgIds, preserveSvgTextSpaces, svgGroupFromLayer} from "./svgExport";
import {renderVectorOverlayToSvg} from "./vectorOverlaySvgExport";

export function getImageViewSvg(backgroundColor: string = "rgba(255, 255, 255, 0)", isPdfExport = false): SVGSVGElement | null {
    const appStore = AppStore.Instance;
    const config = appStore.imageViewConfigStore;
    const catalogMappedArrays = new WeakMap<CatalogDisplayStore, CatalogMappedArrays>();

    const totalWidth = Math.floor(appStore.fullViewWidth * appStore.pixelRatio);
    const totalHeight = Math.floor(appStore.fullViewHeight * appStore.pixelRatio);
    const svgDoc = buildSvgDocument(totalWidth, totalHeight, backgroundColor);

    config.visibleImages.forEach((image, index) => {
        const frame = image?.type === ImageType.COLOR_BLENDING ? image.store?.baseFrame : image?.store;
        if (!frame) {
            return;
        }
        const column = index % config.numImageColumns;
        const row = Math.floor(index / config.numImageColumns);
        const viewHeight = (appStore.channelMapStore.isChannelMapEnabled ? frame.channelMapOuterOverlayStore.viewHeight : frame.overlayStore.viewHeight) * appStore.pixelRatio;
        const panelSvg = getPanelSvg(column, row, viewHeight, image, catalogMappedArrays, isPdfExport);
        if (panelSvg) {
            const offsetX = frame.overlayStore.viewWidth * column * appStore.pixelRatio;
            const offsetY = frame.overlayStore.viewHeight * row * appStore.pixelRatio;
            if (offsetX !== 0 || offsetY !== 0) {
                panelSvg.setAttribute("transform", `translate(${offsetX},${offsetY})`);
            }
            namespaceSvgIds(panelSvg, `panel-${column}-${row}`);
            svgDoc.appendChild(panelSvg);
        }
    });
    alignSvgTextBaselines(svgDoc);
    preserveSvgTextSpaces(svgDoc);

    return svgDoc;
}

function rgbColorToCss(color: {r: number; g: number; b: number; a?: number} | undefined): string {
    if (!color) {
        return "rgba(255, 255, 255, 1)";
    }

    return `rgba(${color.r}, ${color.g}, ${color.b}, ${color.a ?? 1})`;
}

function getContourStrokeWidth(sourceFrame: FrameStore, pixelRatio: number): number {
    return pixelRatio * sourceFrame.contourConfig.thickness;
}

/** Returns the dash length in export pixels, or 0 for a solid line. The contour shader measures dashes in pixels of the image that the contours belong to. */
function getDashLength(destinationFrame: FrameStore, contourFrame: FrameStore, dashMode: ContourDashMode, level: number): number {
    if (dashMode !== ContourDashMode.Dashed && !(dashMode === ContourDashMode.NegativeOnly && level < 0)) {
        return 0;
    }
    const {zoomLevel} = destinationFrame.spatialReference ?? destinationFrame;
    const contourScale = contourFrame.spatialReference ? (contourFrame.spatialTransform?.scale ?? 1) : 1;
    return getContourDashLength(zoomLevel, devicePixelRatio, AppStore.Instance.imageRatio) * zoomLevel * contourScale;
}

function getContourStrokeColor(frame: FrameStore, level: number, minLevel: number, maxLevel: number): string {
    const fallbackColor = rgbColorToCss(frame.contourConfig.color);
    if (!frame.contourConfig.isColormapEnabled) {
        return fallbackColor;
    }

    const fraction = minLevel === maxLevel ? 1 : (level - minLevel) / (maxLevel - minLevel);

    return sampleSvgColormapColor(frame.contourConfig.colormap, fraction, frame.contourConfig.colormapBias, frame.contourConfig.colormapContrast, fallbackColor, frame.contourConfig.isColormapInverted);
}

function createVectorStyleResolver(sourceFrame: FrameStore, destinationFrame: FrameStore, pixelRatio: number) {
    const config = sourceFrame.vectorOverlayConfig;
    const {angularSource, intensitySource, isColormapEnabled, colormap, colormapBias, colormapContrast, isColormapInverted} = config;
    const intensityMin = intensitySource === VectorOverlaySource.None ? 0 : isFinite(config.intensityMin ?? NaN) ? config.intensityMin : sourceFrame.vectorIntensityRange.min;
    const intensityMax = intensitySource === VectorOverlaySource.None ? 1 : isFinite(config.intensityMax ?? NaN) ? config.intensityMax : sourceFrame.vectorIntensityRange.max;
    const hasIntensityRange = isFinite(intensityMin ?? NaN) && isFinite(intensityMax ?? NaN) && intensityMin !== intensityMax;
    const minIntensity = intensityMin ?? 0;
    const intensityRange = (intensityMax ?? minIntensity) - minIntensity;
    const lengthMin = config.lengthMin * pixelRatio;
    const lengthMax = config.lengthMax * pixelRatio;
    const rotationOffset = isFinite(config.rotationOffset) ? config.rotationOffset : 0;
    const zoomFrame = destinationFrame.spatialReference ?? destinationFrame;
    const zoom = zoomFrame.effectiveZoomLevel ?? {x: zoomFrame.zoomLevel, y: zoomFrame.zoomLevel};
    const scaleX = zoom.x * (sourceFrame.aspectRatio ?? 1);
    const scaleY = zoom.y;
    const fallbackColor = rgbColorToCss(config.color);

    return {
        getLength: (intensity: number): number => {
            if (intensitySource === VectorOverlaySource.None || !hasIntensityRange) return lengthMax;
            const scaledIntensity = clamp((intensity - minIntensity) / intensityRange, 0, 1);
            return lengthMin + (lengthMax - lengthMin) * scaledIntensity;
        },
        getAngle: (angleDegrees: number): number => {
            const angle = angularSource === VectorOverlaySource.None ? 0 : ((-angleDegrees - rotationOffset) * Math.PI) / 180;
            // The shader maps the center, then normalizes this screen-space direction.
            return Math.atan2(Math.cos(angle) * scaleY, -Math.sin(angle) * scaleX);
        },
        getColor: (intensity: number): string => {
            if (!isColormapEnabled) return fallbackColor;
            const fraction = hasIntensityRange ? (intensity - minIntensity) / intensityRange : 1;
            return sampleSvgColormapColor(colormap, fraction, colormapBias, colormapContrast, fallbackColor, isColormapInverted);
        }
    };
}

/** Draws a kind of lines in all cells of a channel map. */
function buildChannelMapLinesSvg(name: string, frame: FrameStore, pixelRatio: number, build: (frame: FrameStore, padding: Pick<Padding, "left" | "top">, pixelRatio: number, cellIndex: number) => SVGGElement | null): SVGGElement | null {
    // The screen draws the lines of all cells on one canvas, where each cell begins at a whole pixel. See `getPanelOffset`.
    const {padding, renderHeight} = frame.channelMapOuterOverlayStore;
    const canvasHeight = Math.floor(renderHeight * pixelRatio);
    const cellHeight = frame.channelMapInnerOverlayStore.renderHeight * pixelRatio;
    const placeOf = ({left, top}: {left: number; top: number}) => ({
        x: padding.left * pixelRatio + Math.round((left - padding.left) * pixelRatio),
        y: padding.top * pixelRatio + canvasHeight - Math.round(canvasHeight - (top - padding.top) * pixelRatio - cellHeight) - cellHeight
    });
    return drawInChannelMapCells(
        svgGroupFromLayer(`channel-map-${name}`),
        frame,
        `${name}-cell-clip`,
        true,
        pixelRatio,
        (cell, _channel, index) => {
            const lines = build(frame, {left: 0, top: 0}, pixelRatio, index);
            if (lines) {
                cell.appendChild(lines);
            }
        },
        placeOf
    );
}

/** @param cellIndex - The cell of the channel map to draw. Without it, the channel that the images show is drawn. */
function buildContoursSvg(frame: FrameStore, padding: Pick<Padding, "left" | "top">, pixelRatio: number, cellIndex?: number): SVGGElement | null {
    const {channelMapStore} = AppStore.Instance;
    const contourFrames = AppStore.Instance.contourFrames.get(frame);
    const frameView = getDestinationFrameView(frame);
    if (!contourFrames?.length || !frameView) {
        return null;
    }

    const layerWidth = frame.renderWidth * pixelRatio;
    const layerHeight = frame.renderHeight * pixelRatio;
    const toCanvasPoint = createImageToCanvasMapper(frameView, layerWidth, layerHeight);
    const group = svgGroupFromLayer("contours");

    for (let frameIndex = contourFrames.length - 1; frameIndex >= 0; --frameIndex) {
        const contourFrame = contourFrames[frameIndex];
        const contourStores = cellIndex === undefined ? contourFrame.contourStores : contourFrame.mapLines.contoursOf(channelMapStore.channelsOf(contourFrame)[cellIndex]);
        if (!contourFrame.contourConfig.isVisible || !contourStores.size) {
            continue;
        }
        const transformPoint = createOverlayPointTransform(contourFrame, frame);

        let minLevel = Infinity;
        let maxLevel = -Infinity;
        contourStores.forEach((_, level) => {
            minLevel = Math.min(minLevel, level);
            maxLevel = Math.max(maxLevel, level);
        });
        contourStores.forEach((contourStore, level) => {
            const lineWidth = getContourStrokeWidth(contourFrame, pixelRatio);
            const bounds =
                contourFrame === frame && !frame.spatialReference
                    ? {
                          xMin: frameView.xMin,
                          xMax: frameView.xMax,
                          yMin: frameView.yMin,
                          yMax: frameView.yMax,
                          marginX: ((contourFrame.contourConfig.thickness * pixelRatio + 1) * (frameView.xMax - frameView.xMin)) / layerWidth,
                          marginY: ((contourFrame.contourConfig.thickness * pixelRatio + 1) * (frameView.yMax - frameView.yMin)) / layerHeight
                      }
                    : undefined;
            const contourSvg = renderContoursToSvg(
                contourStore.getExportChunks(),
                getContourStrokeColor(contourFrame, level, minLevel, maxLevel),
                lineWidth,
                getDashLength(frame, contourFrame, contourFrame.contourConfig.dashMode, level),
                padding.left * pixelRatio,
                padding.top * pixelRatio,
                point => {
                    // Match vertex_shader_contours: server contour coordinates are pixel-edge based.
                    point.x -= 0.5;
                    point.y -= 0.5;
                    const transformed = transformPoint(point);
                    return transformed ? toCanvasPoint(transformed) : null;
                },
                bounds,
                {width: layerWidth, height: layerHeight, margin: lineWidth / 2 + 1}
            );
            group.appendChild(contourSvg);
        });
    }

    return group.childNodes.length ? group : null;
}

function buildVectorOverlaySvg(frame: FrameStore, padding: Pick<Padding, "left" | "top">, pixelRatio: number, cellIndex?: number): SVGGElement | null {
    const {channelMapStore} = AppStore.Instance;
    const vectorOverlayFrames = AppStore.Instance.vectorOverlayFrames.get(frame);
    const frameView = getDestinationFrameView(frame);
    if (!vectorOverlayFrames?.length || !frameView) {
        return null;
    }

    const layerWidth = frame.renderWidth * pixelRatio;
    const layerHeight = frame.renderHeight * pixelRatio;
    const toCanvasPoint = createImageToCanvasMapper(frameView, layerWidth, layerHeight);
    const group = svgGroupFromLayer("vector-overlays");

    for (let frameIndex = vectorOverlayFrames.length - 1; frameIndex >= 0; --frameIndex) {
        const vectorFrame = vectorOverlayFrames[frameIndex];
        const store = cellIndex === undefined ? vectorFrame.vectorOverlayStore : vectorFrame.mapLines.vectorsOf(channelMapStore.channelsOf(vectorFrame)[cellIndex]);
        if (!vectorFrame.vectorOverlayConfig.isVisible || !store?.tiles?.length) {
            continue;
        }

        const exportPositions: number[] = [];
        const strokeColors: string[] = [];
        const transformPoint = createOverlayPointTransform(vectorFrame, frame);
        const style = createVectorStyleResolver(vectorFrame, frame, pixelRatio);
        const lineWidth = pixelRatio * vectorFrame.vectorOverlayConfig.thickness;
        const isIntensityPlot = vectorFrame.vectorOverlayConfig.angularSource === VectorOverlaySource.None;
        const centerScratch = {x: 0, y: 0};
        store.tiles.forEach(tile => {
            const vertexData = store.getExportVertexData(tile);
            for (let vectorIndex = 0; vectorIndex < tile.numVertices; vectorIndex++) {
                const offset = vectorIndex * 4;
                centerScratch.x = vertexData[offset];
                centerScratch.y = vertexData[offset + 1];
                const intensity = vertexData[offset + 2];
                const rawAngleDegrees = vertexData[offset + 3];
                const lineLength = style.getLength(intensity);
                if (!isFinite(lineLength) || lineLength <= 0) {
                    continue;
                }

                const transformedCenter = transformPoint(centerScratch);
                if (!transformedCenter) {
                    continue;
                }
                const canvasCenter = toCanvasPoint(transformedCenter);
                const angle = style.getAngle(rawAngleDegrees);
                if (!isFinite(canvasCenter.x) || !isFinite(canvasCenter.y) || !isFinite(angle)) continue;
                // Retain edge-crossing geometry, including the stroke width and the pixel that the shader adds.
                // Allow for rounding when SVG coordinates are serialized.
                const halfWidth = (isIntensityPlot ? lineLength / 2 : (Math.abs(Math.cos(angle)) * lineLength) / 2 + lineWidth / 2) + pixelRatio + 0.01;
                const halfHeight = (isIntensityPlot ? lineLength / 2 : (Math.abs(Math.sin(angle)) * lineLength) / 2 + lineWidth / 2) + pixelRatio + 0.01;
                if (canvasCenter.x + halfWidth < 0 || canvasCenter.x - halfWidth > layerWidth || canvasCenter.y + halfHeight < 0 || canvasCenter.y - halfHeight > layerHeight) continue;
                exportPositions.push(canvasCenter.x, canvasCenter.y, lineLength, angle);
                strokeColors.push(style.getColor(intensity));
            }
        });

        if (exportPositions.length) {
            const vectorSvg = renderVectorOverlayToSvg(exportPositions, exportPositions.length / 4, 1, lineWidth, strokeColors, padding.left * pixelRatio, padding.top * pixelRatio, isIntensityPlot, pixelRatio);
            group.appendChild(vectorSvg);
        }
    }

    return group.childNodes.length ? group : null;
}

function getFrameChannelMapLayout(frame: FrameStore) {
    const inner = frame.channelMapInnerOverlayStore;
    return {
        numColumns: AppStore.Instance.channelMapStore.numColumns,
        outerPadding: frame.channelMapOuterOverlayStore.padding,
        tileWidth: inner.renderWidth,
        tileHeight: inner.renderHeight,
        gapX: inner.gapX,
        gapY: inner.gapY
    };
}

function buildChannelMapAstSvg(frame: FrameStore, image: ImageViewItem, overlaySettings: OverlaySettings, pixelRatio: number): SVGGElement | null {
    const source = renderAstOverlayToSvg(frame.channelMapInnerOverlayStore, image, overlaySettings, pixelRatio);
    if (!source) {
        return null;
    }

    const channelMapStore = AppStore.Instance.channelMapStore;
    const overlayStore = frame.channelMapInnerOverlayStore;
    const innerPadding = overlayStore.padding;
    const channelMapLayout = getFrameChannelMapLayout(frame);
    const lastCell = getChannelMapCell(channelMapStore.channelArray.length - 1, channelMapLayout);
    const {row: lastRow, column: columnOfLastFrame} = lastCell;
    const group = svgGroupFromLayer("channel-map-coordinate-overlays");
    const sourceId = `channel-map-coordinate-source-${frame.frameInfo.fileId}`;
    source.setAttribute("id", sourceId);
    const defs = createSvgElement("defs", {});
    defs.appendChild(source);
    group.appendChild(defs);

    // Crop and place each cell as `ChannelMapViewComponent` copies it: the
    // crop is in whole canvas pixels, and the browser puts each cell canvas at
    // a whole CSS pixel.
    const extraBorderWidth = overlaySettings.border.width - 1;
    const innerPaddingLeft = Math.floor(innerPadding.left * pixelRatio - extraBorderWidth);
    const innerPaddingBottom = Math.floor(innerPadding.bottom * pixelRatio - extraBorderWidth);
    channelMapStore.channelArray.forEach((channel, index) => {
        if (channel >= frame.frameInfo.fileInfoExtended.depth) {
            return;
        }

        const {column, row, left, top} = getChannelMapCell(index, channelMapLayout);
        const isBottom = row === channelMapStore.numRows - 1 || row === lastRow || (row === lastRow - 1 && column > columnOfLastFrame);
        const cropLeft = column === 0 ? 0 : innerPaddingLeft;
        const cropBottom = isBottom ? 0 : innerPaddingBottom;
        const x = Math.round(left - innerPadding.left) * pixelRatio + cropLeft;
        const y = Math.round(top - innerPadding.top) * pixelRatio;
        const width = overlayStore.viewWidth * pixelRatio - cropLeft;
        const height = overlayStore.viewHeight * pixelRatio - cropBottom;
        const viewport = createSvgElement("svg", {x, y, width, height, viewBox: `${cropLeft} 0 ${width} ${height}`, overflow: "hidden"});
        viewport.appendChild(createSvgUse(sourceId));
        group.appendChild(viewport);
    });

    return group.querySelector("use") ? group : null;
}

function containsUnsupportedPdfText(layer: SVGElement | null): boolean {
    return Boolean(layer && [...layer.querySelectorAll("text")].some(text => !canShowTextInPdf(text.textContent ?? "")));
}

function appendRasterizedCanvases(panel: HTMLElement, canvasSelector: string, wrapperSelector: string, pixelRatio: number, target: SVGGElement): boolean {
    const canvases = [...panel.querySelectorAll<HTMLCanvasElement>(canvasSelector)];
    if (!canvases.length) return false;
    canvases.forEach(canvas => {
        const wrapper = canvas.closest<HTMLElement>(wrapperSelector);
        const left = wrapper?.offsetLeft ?? canvas.offsetLeft;
        const top = wrapper?.offsetTop ?? canvas.offsetTop;
        target.appendChild(embedRasterAsSvgImage(canvas, left * pixelRatio, top * pixelRatio, canvas.width, canvas.height));
    });
    return true;
}

export function getPanelSvg(column: number, row: number, viewHeight: number, image: ImageViewItem, catalogMappedArrays = new WeakMap<CatalogDisplayStore, CatalogMappedArrays>(), isPdfExport = false): SVGGElement | null {
    const panelElement = findElementInAllDocuments(`image-panel-${column}-${row}`);
    if (!panelElement) {
        return null;
    }

    const appStore = AppStore.Instance;
    const pixelRatio = appStore.pixelRatio;
    const isColorBlending = image?.type === ImageType.COLOR_BLENDING;
    const colorBlendingStore = image?.type === ImageType.COLOR_BLENDING ? image.store : null;
    const frame = image?.type === ImageType.COLOR_BLENDING ? image.store?.baseFrame : image?.store;
    if (!frame) {
        return null;
    }

    const isChannelMap = appStore.channelMapStore.isChannelMapEnabled;
    const padding = (isChannelMap ? frame.channelMapOuterOverlayStore : frame.overlayStore).padding;

    const panelGroup = svgGroupFromLayer(`panel-${column}-${row}`);
    const defs = createSvgElement("defs", {});
    const clipIds = new Map<string, string>();
    const appendClippedLayer = (layer: SVGGElement | null, name: string, bounds?: {x: number; y: number; width: number; height: number}) => {
        if (!layer) return;
        if (bounds) {
            const key = `${bounds.x},${bounds.y},${bounds.width},${bounds.height}`;
            let clipId = clipIds.get(key);
            if (!clipId) {
                clipId = `${name}-clip-${column}-${row}`;
                const clip = createSvgElement("clipPath", {id: clipId});
                clip.appendChild(createSvgElement("rect", bounds));
                defs.appendChild(clip);
                clipIds.set(key, clipId);
            }
            layer.setAttribute("clip-path", `url(#${clipId})`);
        }
        panelGroup.appendChild(layer);
    };

    // 1. Raster — embed as PNG <image>
    const rasterCanvas = colorBlendingStore?.isRasterVisible === false ? null : (panelElement.querySelector(".raster-canvas") as HTMLCanvasElement);
    const rasterBounds = {x: padding.left * pixelRatio, y: padding.top * pixelRatio, width: rasterCanvas?.width ?? frame.renderWidth * pixelRatio, height: rasterCanvas?.height ?? frame.renderHeight * pixelRatio};
    const localBounds = {...rasterBounds, x: 0, y: 0};
    if (rasterCanvas) {
        const rasterImage = embedRasterAsSvgImage(rasterCanvas, padding.left * pixelRatio, padding.top * pixelRatio, rasterCanvas.width, rasterCanvas.height);
        panelGroup.appendChild(rasterImage);
    }

    // 2. AST overlay — keep the coordinate grid beneath contours and vectors.
    // The screen draws no grid, ticks or labels when the overlay is hidden.
    const isAstVisible = appStore.overlaySettings.isVisible;
    const channelMapAstSvg = isChannelMap && isAstVisible ? buildChannelMapAstSvg(frame, image, appStore.overlaySettings, pixelRatio) : null;
    const astSvg = isAstVisible ? renderAstOverlayToSvg(isChannelMap ? frame.channelMapOuterOverlayStore : frame.overlayStore, image, appStore.overlaySettings, pixelRatio, isChannelMap) : null;
    if (isPdfExport && (containsUnsupportedPdfText(channelMapAstSvg) || containsUnsupportedPdfText(astSvg)) && appendRasterizedCanvases(panelElement, ".overlay-canvas", ".overlay-canvas", pixelRatio, panelGroup)) {
        // Keep AST labels with glyphs outside the PDF base fonts readable with the viewer's font fallback.
    } else {
        if (channelMapAstSvg) panelGroup.appendChild(channelMapAstSvg);
        appendClippedLayer(astSvg, "ast", {x: 0, y: 0, width: (isChannelMap ? frame.channelMapOuterOverlayStore : frame.overlayStore).viewWidth * pixelRatio, height: viewHeight});
    }

    // 3. Beam — vector SVG from store data
    // A channel map clips each cell's beam in `buildBeamsSvg`.
    const beamGroup = isColorBlending ? null : buildBeamsSvg(frame, padding, pixelRatio);
    appendClippedLayer(beamGroup, "beam", isChannelMap ? undefined : {x: 0, y: 0, width: frame.renderWidth * pixelRatio, height: frame.renderHeight * pixelRatio});

    // The scale bar has the place of the beam, as on the screen.
    const scaleBars = isColorBlending ? null : buildScaleBarsSvg(frame, padding, pixelRatio);
    if (isPdfExport && containsUnsupportedPdfText(scaleBars) && appendRasterizedCanvases(panelElement, ".scale-bar-stage canvas", ".scale-bar-stage", pixelRatio, panelGroup)) {
        // Keep a label with other letters readable.
    } else {
        appendClippedLayer(scaleBars, "scale-bar", isChannelMap ? undefined : localBounds);
    }

    // 4. Contour — vector SVG from store data
    const buildLines = (name: string, build: typeof buildContoursSvg) => (isChannelMap ? buildChannelMapLinesSvg(name, frame, pixelRatio, build) : build(frame, padding, pixelRatio));
    const contoursSvg = colorBlendingStore?.isContourVisible === false ? null : buildLines("contours", buildContoursSvg);
    appendClippedLayer(contoursSvg, "contour", isChannelMap ? undefined : rasterBounds);

    // 5. Vector overlay — vector SVG from store data
    const vectorOverlaySvg = colorBlendingStore?.isVectorOverlayVisible === false ? null : buildLines("vectors", buildVectorOverlaySvg);
    appendClippedLayer(vectorOverlaySvg, "vector", isChannelMap ? undefined : rasterBounds);

    // 6. Catalog — vector SVG from store data. The screen draws the catalog
    // above contours and vectors and below regions, as does the PNG.
    const catalogSvg = isChannelMap ? null : buildCatalogSvg(frame, padding, pixelRatio, catalogMappedArrays);
    appendClippedLayer(catalogSvg, "catalog", localBounds);

    // 7. Colorbar — vector SVG from store data
    const colorbarSettings = appStore.overlaySettings.colorbar;
    if (!isColorBlending && colorbarSettings.isVisible && frame.renderConfig?.colorscaleArray?.length) {
        const colorbarSvg = buildColorbarSvg(frame, colorbarSettings, viewHeight, padding, pixelRatio, rasterCanvas?.width, rasterCanvas?.height);
        if (isPdfExport && containsUnsupportedPdfText(colorbarSvg) && appendRasterizedCanvases(panelElement, ".colorbar-stage canvas", ".colorbar-stage", pixelRatio, panelGroup)) {
            // Keep Unicode colorbar labels readable with the viewer's font fallback.
        } else if (colorbarSvg) {
            panelGroup.appendChild(colorbarSvg);
        }
    }

    // 8. Channel map labels — SVG text
    const channelMapLabelArray = panelElement.querySelectorAll(".channel-map-label-span") as NodeListOf<HTMLSpanElement>;
    if (channelMapLabelArray?.length) {
        const labelGroup = buildChannelMapLabelsSvg(channelMapLabelArray, pixelRatio);
        panelGroup.appendChild(labelGroup);
    }

    // 9. Regions — vector SVG from store data
    const regionsSvg = buildRegionsSvg(frame, padding, pixelRatio);
    if (isPdfExport && containsUnsupportedPdfText(regionsSvg) && appendRasterizedCanvases(panelElement, ".region-stage canvas", ".region-stage", pixelRatio, panelGroup)) {
        // Keep the rest of the image vector-based while these labels use the viewer's font fallback.
    } else {
        appendClippedLayer(regionsSvg, "regions", isChannelMap ? undefined : localBounds);
    }

    // Definitions are document-scoped; collect layer resources without changing draw order.
    panelGroup.querySelectorAll("defs").forEach(layerDefs => {
        while (layerDefs.firstChild) defs.appendChild(layerDefs.firstChild);
        layerDefs.remove();
    });
    if (defs.childNodes.length) panelGroup.prepend(defs);

    return panelGroup;
}

function buildColorbarSvg(frame: FrameStore, colorbarSettings: OverlayColorbarSettings, viewHeight: number, padding: Padding, pixelRatio: number, rasterWidth?: number, rasterHeight?: number): SVGGElement | null {
    const colorbarStore = frame.colorbarStore;
    if (!colorbarStore) {
        return null;
    }

    const appStore = AppStore.Instance;
    const colorscaleArray = frame.renderConfig.colorscaleArray;
    const positions = colorbarStore.positions ?? [];
    const texts = colorbarStore.texts ?? [];
    const isVertical = colorbarSettings.position === "right";

    let barWidth = colorbarSettings.width * pixelRatio;
    const offset = colorbarSettings.offset * pixelRatio;

    let barX: number, barY: number, barHeight: number;
    const imageWidth = rasterWidth ?? frame.renderWidth * pixelRatio;
    const imageHeight = rasterHeight ?? frame.renderHeight * pixelRatio;
    const stagePosition = getColorbarStagePosition({
        position: colorbarSettings.position,
        viewHeight: viewHeight / pixelRatio,
        renderWidth: imageWidth / pixelRatio,
        padding,
        stageWidth: colorbarSettings.stageWidth,
        hoverInfoHeight: appStore.overlaySettings.colorbarHoverInfoHeight,
        isTitleVisible: Boolean(appStore.overlaySettings.title?.isShown)
    });

    if (isVertical) {
        barX = stagePosition.left * pixelRatio + offset;
        barY = (stagePosition.top + padding.top) * pixelRatio;
        barHeight = imageHeight;
    } else {
        barX = (stagePosition.left + padding.left) * pixelRatio;
        barHeight = barWidth;
        if (colorbarSettings.position === "top") {
            barY = (stagePosition.top + colorbarSettings.stageWidth - colorbarSettings.offset - colorbarSettings.width) * pixelRatio;
        } else {
            barY = (stagePosition.top + colorbarSettings.offset) * pixelRatio;
        }
        barWidth = imageWidth;
    }

    const baseColor = colorbarSettings.hasCustomColor ? colorbarSettings.color : appStore.overlaySettings.global.color;
    const resolveColor = (hasCustomColor: boolean, color: string) => getColorForTheme(hasCustomColor ? color : baseColor);
    const numberFont = AstFonts[colorbarSettings.numberFont] ?? AstFonts[0];
    const labelFont = AstFonts[colorbarSettings.labelFont] ?? AstFonts[0];

    // Scale tick positions to SVG coordinates
    const scaledPositions = positions.map((p: number) => p * pixelRatio);
    // `ColorbarComponent` moves a tick of 1 px or less to the middle of a screen pixel.
    const isThinTick = colorbarSettings.tickWidth * appStore.imageRatio <= 1;
    const tickLinePositions = positions.map((p: number) => (isThinTick ? Math.floor(p) + 0.5 / devicePixelRatio : p) * pixelRatio);

    const frameUnit = frame.shownUnit || "arbitrary units";
    const labelText = colorbarSettings.isLabelVisible ? (colorbarSettings.hasLabelCustomText ? (frame.colorbarLabelCustomText ?? "") : frameUnit) : "";

    return renderColorbarToSvg({
        colorscaleArray,
        isStepped: frame.renderConfig.numColors > 0,
        position: colorbarSettings.position,
        bar: {
            x: barX,
            y: barY,
            width: isVertical ? barWidth : imageWidth,
            height: isVertical ? barHeight : colorbarSettings.width * pixelRatio,
            gradientVisible: colorbarSettings.isGradientVisible
        },
        ticks: {
            positions: scaledPositions,
            linePositions: tickLinePositions,
            texts,
            visible: colorbarSettings.isTickVisible,
            color: resolveColor(colorbarSettings.hasTickCustomColor, colorbarSettings.tickColor),
            width: colorbarSettings.tickWidth * appStore.imageRatio,
            length: colorbarSettings.tickLen * pixelRatio
        },
        numbers: {
            visible: colorbarSettings.isNumberVisible,
            fontFamily: numberFont.family,
            fontSize: colorbarSettings.numberFontSize * pixelRatio,
            fontStyle: numberFont.style,
            fontWeight: numberFont.weight,
            color: resolveColor(colorbarSettings.hasNumberCustomColor, colorbarSettings.numberColor),
            rotation: colorbarSettings.numberRotation,
            gap: colorbarSettings.textGap * pixelRatio,
            width: colorbarSettings.numberWidth * pixelRatio
        },
        label: {
            text: labelText,
            fontFamily: labelFont.family,
            fontSize: colorbarSettings.labelFontSize * pixelRatio,
            fontStyle: labelFont.style,
            fontWeight: labelFont.weight,
            color: resolveColor(colorbarSettings.hasLabelCustomColor, colorbarSettings.labelColor),
            rotation: colorbarSettings.labelRotation
        },
        border: {
            visible: colorbarSettings.isBorderVisible,
            color: resolveColor(colorbarSettings.hasBorderCustomColor, colorbarSettings.borderColor),
            width: colorbarSettings.borderWidth * appStore.imageRatio
        }
    });
}

/** The space between a beam or a scale bar and the edges of its panel, as in the panels on the screen */
const CORNER_PADDING = 10;

function getBeamSvgProps(frame: FrameStore, basePosition?: Point2D, channel?: number, isOverlaid: boolean = false): BeamSvgProps | null {
    const plot = getBeamPlotProps(frame, CORNER_PADDING, channel, basePosition, 0, isOverlaid);
    return (
        plot && {
            position: plot.position,
            scale: {x: plot.scale.x / plot.scale.y, y: 1},
            semiMajor: plot.a * plot.scale.y,
            semiMinor: plot.b * plot.scale.y,
            rotationDegrees: (plot.theta * 180) / Math.PI,
            color: plot.color,
            axisColor: plot.axisColor,
            strokeWidth: plot.strokeWidth,
            isFilled: plot.type === BeamType.Solid
        }
    );
}

/** Adds the beam of `frame` and the beams of its contour frames, at the place of the first beam. */
function appendBeams(target: SVGGElement, frame: FrameStore, contourFrames: FrameStore[] | undefined, pixelRatio: number, channel?: number) {
    const basePlot = getBeamSvgProps(frame, undefined, channel);
    if (basePlot) {
        target.appendChild(renderBeamToSvg(basePlot, pixelRatio));
    }
    contourFrames?.forEach(contourFrame => {
        const plotProps = getBeamSvgProps(contourFrame, basePlot?.position, undefined, true);
        if (plotProps) {
            target.appendChild(renderBeamToSvg(plotProps, pixelRatio));
        }
    });
}

function buildBeamsSvg(frame: FrameStore, padding: Padding, pixelRatio: number): SVGGElement | null {
    const appStore = AppStore.Instance;
    const contourFrames = appStore.contourFrames.get(frame)?.filter(f => f !== frame && f.hasVisibleBeam);
    const channelMapStore = appStore.channelMapStore;
    if (!channelMapStore.isChannelMapEnabled && !frame.hasVisibleBeam && !contourFrames?.length) {
        return null;
    }

    const group = svgGroupFromLayer("beams");
    if (!channelMapStore.isChannelMapEnabled) {
        group.setAttribute("transform", `translate(${padding.left * pixelRatio},${padding.top * pixelRatio})`);
        appendBeams(group, frame, contourFrames, pixelRatio);
        return group.childNodes.length ? group : null;
    }

    const isInAllCells = frame.shouldShowBeamForAllChannels || frame.overlayBeamSettings?.channelMapMode === BeamOverlayMode.AllPanels;
    return drawInChannelMapCells(group, frame, "beam-cell-clip", isInAllCells, pixelRatio, (cell, channel) => appendBeams(cell, frame, contourFrames, pixelRatio, channel));
}

function buildScaleBarsSvg(frame: FrameStore, padding: Padding, pixelRatio: number): SVGGElement | null {
    const scaleBar = renderScaleBarToSvg(frame, CORNER_PADDING, pixelRatio);
    if (!scaleBar) {
        return null;
    }
    const group = svgGroupFromLayer("scale-bars");
    if (!AppStore.Instance.channelMapStore.isChannelMapEnabled) {
        group.setAttribute("transform", `translate(${padding.left * pixelRatio},${padding.top * pixelRatio})`);
        group.appendChild(scaleBar);
        return group;
    }
    const isInAllCells = frame.overlayScaleBarSettings.channelMapMode === BeamOverlayMode.AllPanels;
    return drawInChannelMapCells(group, frame, "scale-bar-cell-clip", isInAllCells, pixelRatio, cell => cell.appendChild(scaleBar.cloneNode(true)));
}

/** Draws in the cells that `ChannelMapViewComponent` draws in, and clips each drawing to its cell. */
function drawInChannelMapCells(
    group: SVGGElement,
    frame: FrameStore,
    clipId: string,
    isInAllCells: boolean,
    pixelRatio: number,
    draw: (cell: SVGGElement, channel: number, index: number) => void,
    placeOf = ({left, top}: {left: number; top: number}) => ({x: left * pixelRatio, y: top * pixelRatio})
): SVGGElement | null {
    const {channelMapStore} = AppStore.Instance;
    const inner = frame.channelMapInnerOverlayStore;
    const channelMapLayout = getFrameChannelMapLayout(frame);
    const lastRow = getChannelMapCell(channelMapStore.channelArray.length - 1, channelMapLayout).row;
    const defs = createSvgElement("defs", {});
    const clip = createSvgElement("clipPath", {id: clipId});
    clip.appendChild(createSvgElement("rect", {x: 0, y: 0, width: inner.renderWidth * pixelRatio, height: inner.renderHeight * pixelRatio}));
    defs.appendChild(clip);
    group.appendChild(defs);
    channelMapStore.channelArray.forEach((channel, index) => {
        if (channel >= frame.frameInfo.fileInfoExtended.depth) return;
        const {column, row, left, top} = getChannelMapCell(index, channelMapLayout);
        const isBottomLeft = column === 0 && (row === channelMapStore.numRows - 1 || row === lastRow);
        if (!isInAllCells && !isBottomLeft) return;
        const {x, y} = placeOf({left, top});
        const cell = createSvgElement("g", {transform: `translate(${x},${y})`, "clip-path": `url(#${clipId})`}) as SVGGElement;
        draw(cell, channel, index);
        if (cell.childNodes.length) group.appendChild(cell);
    });

    return group.childNodes.length > 1 ? group : null;
}

function buildChannelMapLabelsSvg(channelMapLabelArray: NodeListOf<HTMLSpanElement>, pixelRatio: number): SVGGElement {
    const group = svgGroupFromLayer("channel-map-labels");

    const defs = createSvgElement("defs", {});
    group.appendChild(defs);
    for (const [index, channelMapLabel] of channelMapLabelArray.entries()) {
        const id = `channel-label-clip-${index}`;
        const clip = createSvgElement("clipPath", {id});
        clip.appendChild(createSvgElement("rect", getChannelMapLabelBounds(channelMapLabel, pixelRatio)));
        defs.appendChild(clip);
        const label = createSvgElement("g", {"clip-path": `url(#${id})`});
        group.appendChild(label);
        const style = getComputedStyle(channelMapLabel);
        const offsetLeft = (channelMapLabel.offsetLeft + parseFloat(style.paddingLeft)) * pixelRatio;
        const offsetTop = (channelMapLabel.offsetTop + parseFloat(style.paddingTop)) * pixelRatio;

        const fontSize = parseFloat(style.fontSize) * pixelRatio;
        const fontFamily = style.fontFamily;
        const fontWeight = style.fontWeight;
        const fontStyle = style.fontStyle;
        const color = style.color;

        const divElementArray = channelMapLabel.querySelectorAll("div");
        let line = 1;
        const lineHeight = parseFloat(style.lineHeight) * pixelRatio;

        for (const divElement of divElementArray) {
            if (divElement.textContent) {
                const textEl = createSvgText(divElement.textContent, offsetLeft, offsetTop + lineHeight * line, {
                    fill: color,
                    "font-family": fontFamily,
                    "font-weight": fontWeight,
                    "font-style": fontStyle,
                    "font-size": fontSize,
                    "dominant-baseline": "text-after-edge"
                });
                label.appendChild(textEl);
                line++;
            }
        }
    }

    return group;
}

function buildRegionsSvg(frame: FrameStore, padding: Padding, pixelRatio: number): SVGGElement | null {
    const regions = frame.regionSet?.regionsAndAnnotationsForRender;
    if (!regions?.length) {
        return null;
    }

    const frameView = frame.spatialReference ? frame.spatialReference.requiredFrameView : frame.requiredFrameView;
    if (!frameView) {
        return null;
    }

    if (AppStore.Instance.channelMapStore.isChannelMapEnabled) {
        const channelMap = AppStore.Instance.channelMapStore;
        const channelMapLayout = getFrameChannelMapLayout(frame);
        const group = svgGroupFromLayer("channel-map-regions");
        const source = renderRegionsToSvg(regions, frameView, channelMapLayout.tileWidth * pixelRatio, channelMapLayout.tileHeight * pixelRatio, 0, 0, {frame, pixelRatio});
        if (!source.childNodes.length) return null;
        source.id = `channel-map-region-source-${frame.frameInfo.fileId}`;
        const defs = createSvgElement("defs", {});
        defs.appendChild(source);
        group.appendChild(defs);
        channelMap.channelArray.forEach((channel, index) => {
            if (channel >= frame.frameInfo.fileInfoExtended.depth) return;
            const {left, top} = getChannelMapCell(index, channelMapLayout);
            const viewport = createSvgElement("svg", {x: left * pixelRatio, y: top * pixelRatio, width: channelMapLayout.tileWidth * pixelRatio, height: channelMapLayout.tileHeight * pixelRatio, overflow: "hidden"});
            viewport.appendChild(createSvgUse(source.id));
            group.appendChild(viewport);
        });
        return group.querySelector("use") ? group : null;
    }
    const group = renderRegionsToSvg(regions, frameView, frame.renderWidth * pixelRatio, frame.renderHeight * pixelRatio, padding.left * pixelRatio, padding.top * pixelRatio, {frame, pixelRatio});
    return group.childNodes.length ? group : null;
}
