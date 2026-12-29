import {AppStore} from "stores";
import {type FrameStore} from "stores/Frame";

/** Returns the lower left corner of a panel of the channel map on a WebGL canvas of the given height, in its pixels. */
export function getPanelOffset(frame: FrameStore, index: number, canvasHeight: number): {x: number; y: number} {
    const {channelMapStore, pixelRatio} = AppStore.Instance;
    const {renderWidth, renderHeight, gapX, gapY} = frame.channelMapInnerOverlayStore;
    const column = index % channelMapStore.numColumns;
    const row = Math.floor(index / channelMapStore.numColumns);
    return {x: Math.round((renderWidth + gapX) * column * pixelRatio), y: Math.round(canvasHeight - ((renderHeight + gapY) * (row + 1) - gapY) * pixelRatio)};
}
