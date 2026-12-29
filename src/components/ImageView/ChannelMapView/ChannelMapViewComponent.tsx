import * as React from "react";
import {NonIdealState} from "@blueprintjs/core";
import classNames from "classnames";
import {observer} from "mobx-react";

import {BeamOverlayMode, ImageType} from "enums";
import {type CursorInfo, type Point2D} from "models";
import {AppStore, type FrameStore} from "stores";
import {getChannelMapCell} from "utilities";

import {BeamProfileOverlayComponent} from "../BeamProfileOverlay/BeamProfileOverlayComponent";
import {ColorbarComponent} from "../Colorbar/ColorbarComponent";
import {ContourViewComponent} from "../ContourView/ContourViewComponent";
import {CursorInfoSpace} from "../CursorOverlay/CursorInfoSpace";
import {CursorOverlayComponent} from "../CursorOverlay/CursorOverlayComponent";
import {OverlayComponent} from "../Overlay/OverlayComponent";
import {RasterViewComponent} from "../RasterView/RasterViewComponent";
import {RegionViewComponent} from "../RegionView/RegionViewComponent";
import {ScaleBarOverlayComponent} from "../ScaleBarOverlay/ScaleBarOverlayComponent";
import {ToolbarComponent} from "../Toolbar/ToolbarComponent";
import {VectorOverlayViewComponent} from "../VectorOverlayView/VectorOverlayView";

import {ChannelMapLabelComponent} from "./ChannelMapLabelComponent";

export class ChannelMapViewComponentProps {
    isDocked: boolean;
}

export const ChannelMapViewComponent: React.FC<ChannelMapViewComponentProps> = observer((props: ChannelMapViewComponentProps) => {
    const regionViewRef = React.useRef<RegionViewComponent | null>(null);
    const appStore = AppStore.Instance;
    const channelMapStore = appStore.channelMapStore;
    const frame = channelMapStore.displayedFrame;
    const image = channelMapStore.displayedImage;
    const overlaySettings = appStore.overlaySettings;
    const isColorBlending = image?.type === ImageType.COLOR_BLENDING;

    const [isImageToolbarVisible, setImageToolbarVisible] = React.useState(false);
    const [cursorInfoSpace] = React.useState(() => new CursorInfoSpace());

    if (!frame) {
        return <NonIdealState icon={"folder-open"} title={"No file loaded"} description={"Load a file using the menu"} />;
    }

    const outerPadding = frame.channelMapOuterOverlayStore.padding;
    const outerViewWidth = frame.channelMapOuterOverlayStore.viewWidth;
    const outerViewHeight = frame.channelMapOuterOverlayStore.viewHeight;
    const outerRenderWidth = frame.channelMapOuterOverlayStore.renderWidth;
    const outerRenderHeight = frame.channelMapOuterOverlayStore.renderHeight;

    const innerRenderWidth = frame.channelMapInnerOverlayStore.renderWidth;
    const innerRenderHeight = frame.channelMapInnerOverlayStore.renderHeight;
    const gapX = frame.channelMapInnerOverlayStore.gapX;
    const gapY = frame.channelMapInnerOverlayStore.gapY;

    const channelMapLayout = {
        numColumns: channelMapStore.numColumns,
        outerPadding,
        tileWidth: innerRenderWidth,
        tileHeight: innerRenderHeight,
        gapX,
        gapY
    };
    const lastRow = getChannelMapCell(channelMapStore.channelArray.length - 1, channelMapLayout).row;
    const shouldShowBeamForAllChannels = frame.shouldShowBeamForAllChannels;

    const onMouseEnter = () => {
        setImageToolbarVisible(true);
    };

    const onMouseLeave = () => {
        setImageToolbarVisible(false);
    };

    const onRegionViewZoom = (frame: FrameStore, zoom: number | Point2D) => {
        if (frame) {
            regionViewRef?.current?.stageZoomToPoint(frame.renderWidth / 2, frame.renderHeight / 2, zoom);
        }
    };

    const fitZoomFrameAndRegion = (frame: FrameStore) => {
        if (frame) {
            const zoom = frame.fitZoom();
            if (zoom) {
                onRegionViewZoom(frame, zoom);
            }
        }
    };

    const onClickToCenter = (frame: FrameStore, cursorInfo: CursorInfo) => {
        frame?.setCenter(cursorInfo.posImageSpace.x, cursorInfo.posImageSpace.y);
    };

    if (!image) {
        return <NonIdealState icon={"folder-open"} title={"No image available"} description={"No image data to display"} />;
    }

    const overlayComponents = channelMapStore.channelArray.map((channel, index) => {
        const {column, row, left, top} = getChannelMapCell(index, channelMapLayout);
        const coveredTop = cursorInfoSpace.inPanel(top - outerPadding.top);
        const isBottomLeftChannel = column === 0 && (row === channelMapStore.numRows - 1 || row === lastRow);
        // As in the normal view, a color blending has no beam and no scale bar.
        const isBeamShown = !isColorBlending && (shouldShowBeamForAllChannels || frame.overlayBeamSettings.channelMapMode === BeamOverlayMode.AllPanels || isBottomLeftChannel);
        const isScaleBarShown = !isColorBlending && (frame.overlayScaleBarSettings.channelMapMode === BeamOverlayMode.AllPanels || isBottomLeftChannel);

        return (
            channel < frame?.frameInfo.fileInfoExtended.depth && (
                <div
                    key={index}
                    onClick={() => {
                        frame.setChannel(channel);
                        appStore.setActiveImage(image);
                    }}
                    style={{top}}
                >
                    {frame?.frameInfo.fileInfoExtended.depth > 1 && (
                        <ChannelMapLabelComponent
                            image={{
                                type: ImageType.FRAME,
                                store: frame
                            }}
                            overlaySettings={overlaySettings}
                            top={top}
                            left={left}
                            width={innerRenderWidth}
                            height={innerRenderHeight}
                            isDocked={props.isDocked}
                            channel={channel}
                            isHighlighted={channel === frame.requiredChannel}
                        />
                    )}
                    <RegionViewComponent
                        key={`region-view-component-${index}`}
                        frame={frame}
                        width={innerRenderWidth}
                        height={innerRenderHeight}
                        top={top}
                        left={left}
                        onClickToCenter={cursorInfo => onClickToCenter(frame, cursorInfo)}
                        dragPanningEnabled={appStore.preferenceStore.isDragPanning}
                        docked={props.isDocked}
                        overlays={{padding: 10, isBeamShown, isScaleBarShown, channel, coveredTop}}
                    />
                    {isBeamShown && <BeamProfileOverlayComponent frame={frame} channel={channel} top={top} left={left} docked={props.isDocked} padding={10} coveredTop={coveredTop} />}
                    {isScaleBarShown && <ScaleBarOverlayComponent frame={frame} top={top} left={left} docked={props.isDocked} padding={10} coveredTop={coveredTop} />}
                </div>
            )
        );
    });

    return (
        <div
            id="image-panel-0-0"
            className="image-panel-div"
            key={"channel-map"}
            style={{
                width: outerViewWidth,
                height: outerViewHeight
            }}
            onMouseOver={onMouseEnter}
            onMouseLeave={onMouseLeave}
        >
            <ChannelMapInnerOverlayComponent frame={frame} docked={props.isDocked} />
            <ContourViewComponent frame={frame} docked={props.isDocked} row={0} column={0} isChannelMap={true} />
            <VectorOverlayViewComponent frame={frame} docked={props.isDocked} row={0} column={0} isChannelMap={true} />
            {overlayComponents}
            {(!isColorBlending || image.store.isRasterVisible) && (
                <RasterViewComponent
                    key={"raster-view-component-channel-map"}
                    image={image}
                    isDocked={props.isDocked}
                    pixelHighlightValue={channelMapStore.pixelHighlightValue}
                    row={0}
                    column={0}
                    renderWidth={outerRenderWidth}
                    renderHeight={outerRenderHeight}
                    channel={channelMapStore.channelArray}
                />
            )}
            {!isColorBlending && (
                <CursorOverlayComponent
                    cursorInfo={frame.cursorInfo}
                    cursorValue={frame.cursorInfo?.isInsideImage ? (frame.cursorValue?.value ?? 0) : 0}
                    decimals={frame.pixelValueDecimals(frame.cursorValue?.value ?? 0)}
                    isValueCurrent={frame.isCursorValueCurrent}
                    spectralInfo={frame.spectralInfo}
                    width={outerViewWidth}
                    left={outerPadding.left}
                    right={outerPadding.right}
                    isDocked={props.isDocked}
                    unit={frame.shownUnit}
                    top={outerPadding.top}
                    currentStokes={frame.requiredPolarizationInfo}
                    hasCursorValueToPercentage={frame.requiredUnit === "%"}
                    isPreview={frame.isPreview}
                    isVisible={isImageToolbarVisible}
                    onSizeChanged={cursorInfoSpace.setSize}
                />
            )}
            <ToolbarComponent
                isDocked={props.isDocked}
                isVisible={isImageToolbarVisible}
                frame={frame}
                activeLayer={AppStore.Instance.activeLayer}
                onActiveLayerChange={AppStore.Instance.updateActiveLayer}
                onRegionViewZoom={zoom => onRegionViewZoom(frame, zoom)}
                onZoomToFit={() => fitZoomFrameAndRegion(frame)}
            />
            {overlaySettings.colorbar.isVisible && !isColorBlending && <ColorbarComponent frame={frame} onCursorHoverValueChanged={channelMapStore.setPixelHighlightValue} />}
            <OverlayComponent key={`overlay-view-component-outer`} image={image} overlaySettings={overlaySettings} overlayStore={frame.channelMapOuterOverlayStore} isDocked={props.isDocked} isUnscaled={true} />
        </div>
    );
});

const ChannelMapInnerOverlayComponent = observer(({frame, docked: isDocked}: {frame: FrameStore; docked: boolean}) => {
    const appStore = AppStore.Instance;
    const overlaySettings = appStore.overlaySettings;
    const channelMapStore = appStore.channelMapStore;

    const outerPadding = frame.channelMapOuterOverlayStore.padding;
    const innerPadding = frame.channelMapInnerOverlayStore.padding;
    const innerViewWidth = frame.channelMapInnerOverlayStore.viewWidth;
    const innerViewHeight = frame.channelMapInnerOverlayStore.viewHeight;
    const innerRenderWidth = frame.channelMapInnerOverlayStore.renderWidth;
    const innerRenderHeight = frame.channelMapInnerOverlayStore.renderHeight;
    const gapX = frame.channelMapInnerOverlayStore.gapX;
    const gapY = frame.channelMapInnerOverlayStore.gapY;

    const channelMapLayout = {
        numColumns: channelMapStore.numColumns,
        outerPadding,
        tileWidth: innerRenderWidth,
        tileHeight: innerRenderHeight,
        gapX,
        gapY
    };
    const lastCell = getChannelMapCell(channelMapStore.channelArray.length - 1, channelMapLayout);
    const {row: lastRow, column: columnOfLastFrame} = lastCell;

    const canvasRef = React.useRef<Map<number, {overlayType: "left" | "bottom" | "inner"; node: HTMLCanvasElement}> | null>(null);
    const getCanvasRefMap = (): Map<number, {overlayType: "left" | "bottom" | "inner"; node: HTMLCanvasElement}> => {
        if (!canvasRef.current) {
            canvasRef.current = new Map();
        }
        return canvasRef.current;
    };

    const draw = sourceCanvas => {
        if (!sourceCanvas) {
            return;
        }

        const sourceWidth = sourceCanvas.width;
        const sourceHeight = sourceCanvas.height;
        const pixelRatio = AppStore.Instance.pixelRatio;
        // when border > 1, include the area of the border
        const extraBorderWidth = overlaySettings.border.width - 1;
        // when the padding is x.5, exclude a smaller area (x instead of x.5) when redrawing
        const innerPaddingLeft = Math.floor(innerPadding.left * pixelRatio - extraBorderWidth);
        const innerPaddingBottom = Math.floor(innerPadding.bottom * pixelRatio - extraBorderWidth);

        channelMapStore.channelArray.forEach((channel, index) => {
            const canvasRefObject = getCanvasRefMap().get(index);
            if (!canvasRefObject) {
                return;
            }

            const {overlayType, node: destCanvas} = canvasRefObject;
            const ctx = destCanvas?.getContext("2d");
            if (!ctx) {
                return;
            }

            destCanvas.width = sourceWidth;
            destCanvas.height = sourceHeight;
            ctx.clearRect(0, 0, destCanvas.width, destCanvas.height);
            ctx.imageSmoothingEnabled = false;

            let x = 0;
            const y = 0;
            let w = sourceWidth,
                h = sourceHeight;
            if (overlayType === "left") {
                h -= innerPaddingBottom;
            } else if (overlayType === "bottom") {
                x += innerPaddingLeft;
                w -= innerPaddingLeft;
            } else if (overlayType === "inner") {
                x += innerPaddingLeft;
                w -= innerPaddingLeft;
                h -= innerPaddingBottom;
            }
            ctx.drawImage(sourceCanvas, x, y, w, h, x, y, w, h);
        });
    };

    const className = classNames("overlay-canvas", {docked: isDocked});

    return (
        <>
            {channelMapStore.channelArray.map((channel, index) => {
                const {column, row, left: cellLeft, top: cellTop} = getChannelMapCell(index, channelMapLayout);

                let overlayType: "corner" | "left" | "bottom" | "inner";
                if (column === 0 && (row === channelMapStore.numRows - 1 || row === lastRow)) {
                    overlayType = "corner";
                } else if (column === 0) {
                    overlayType = "left";
                } else if (row === channelMapStore.numRows - 1 || row === lastRow || (row === lastRow - 1 && column > columnOfLastFrame)) {
                    overlayType = "bottom";
                } else {
                    overlayType = "inner";
                }

                const left = cellLeft - innerPadding.left;
                const top = cellTop - innerPadding.top;

                return overlayType !== "corner" ? (
                    <canvas
                        className={className}
                        key={index}
                        ref={node => {
                            const map = getCanvasRefMap();
                            if (node) {
                                map.set(index, {overlayType, node});
                            } else {
                                map.delete(index);
                            }
                        }}
                        style={{left, top, width: innerViewWidth, height: innerViewHeight}}
                    />
                ) : null;
            })}
            <OverlayComponent
                image={{
                    type: ImageType.FRAME,
                    store: frame
                }}
                overlaySettings={overlaySettings}
                overlayStore={frame.channelMapInnerOverlayStore}
                top={lastCell.top - innerPadding.top}
                isDocked={isDocked}
                channelMapDrawFunction={draw}
            />
        </>
    );
});
